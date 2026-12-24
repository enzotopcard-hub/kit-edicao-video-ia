/* Servidor do Recanto das Flores: entrega o app (iPhone e navegador), o instalador do Android e junta os dados de todos
   os aparelhos num banco Postgres.
   Variáveis: DATABASE_URL (banco), ACESSO (código que cada aparelho digita uma vez), PORT (padrão 3000). */
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createHash, timingSafeEqual } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import pg from 'pg';

const { DATABASE_URL, ACESSO, PORT = 3000, PASTA = './publico' } = process.env;
if (!DATABASE_URL || !ACESSO || ACESSO.length < 4) { console.error('Faltam DATABASE_URL e ACESSO (4 letras ou mais).'); process.exit(1); }
const banco = new pg.Pool({ connectionString: DATABASE_URL, max: 5, connectionTimeoutMillis: 5000 });
banco.on('error', x => console.error('banco:', x.message));

const COLS = new Set(['pedidos', 'flores', 'config']);
const erro = (cod, m) => Object.assign(Error(m), { cod });

/* ---------- banco ---------- */
// rev cresce a cada gravação; cada aparelho pede "o que mudou depois da rev X". A trava deixa uma gravação por vez,
// para nenhuma rev aparecer fora de ordem.
const transacao = async fn => {
  const c = await banco.connect();
  try {
    await c.query('begin'); await c.query('select pg_advisory_xact_lock(1027)');
    const r = await fn(c); await c.query('commit'); return r;
  } catch (x) { await c.query('rollback').catch(() => {}); throw x; } finally { c.release(); }
};
const prepara = () => transacao(async c => {
  await c.query(`create sequence if not exists doc_rev;
    create table if not exists doc(col text not null, id text not null, dados jsonb, mod bigint not null, rev bigint not null, primary key(col, id));
    create index if not exists doc_por_rev on doc(rev)`);
  if ((await c.query('select 1 from doc limit 1')).rowCount) return;
  const ini = JSON.parse(await readFile(PASTA + '/inicio.json', 'utf8'));
  // o número da próxima nota anda separado dos outros ajustes, para um não apagar o outro
  const { proximaNota = 1, ...geral } = ini.config.geral; ini.config = { geral, numero: { proximaNota } };
  for (const col of COLS) for (const [id, d] of Object.entries(ini[col] || {}))
    await c.query(`insert into doc values($1,$2,$3,0,nextval('doc_rev'))`, [col, id, JSON.stringify(d)]);
});
const DOC = 'col, id, dados, mod::float8 as mod';

const junta = ({ desde, mudancas }) => {
  if (!Number.isSafeInteger(desde) || desde < 0 || !Array.isArray(mudancas) || mudancas.length > 5000) throw erro(400, 'pedido inválido');
  for (const m of mudancas)
    if (!m || !COLS.has(m.col) || typeof m.id !== 'string' || !m.id || m.id.length > 64 || !Number.isSafeInteger(m.mod) || m.mod < 0 ||
      !(m.dados === null || (typeof m.dados === 'object' && !Array.isArray(m.dados) && JSON.stringify(m.dados).length < 65536))) throw erro(400, 'mudança inválida');
  return transacao(async c => {
    const agora = Date.now(), recusadas = [];
    for (const m of mudancas) {
      // vale a alteração mais nova; relógio adiantado não ganha para sempre
      const r = await c.query(`insert into doc values($1,$2,$3,$4,nextval('doc_rev')) on conflict(col, id) do update
        set dados = excluded.dados, mod = excluded.mod, rev = excluded.rev where excluded.mod >= doc.mod`,
      [m.col, m.id, m.dados && JSON.stringify(m.dados), Math.min(m.mod, agora + 1000)]);
      if (!r.rowCount) recusadas.push((await c.query(`select ${DOC} from doc where col=$1 and id=$2`, [m.col, m.id])).rows[0]);
    }
    const docs = (await c.query(`select ${DOC} from doc where rev > $1 order by rev`, [desde])).rows;
    const rev = (await c.query('select coalesce(max(rev),0)::float8 as r from doc')).rows[0].r;
    return { rev, agora, docs: docs.concat(recusadas) };
  });
};
// número de nota único mesmo com dois aparelhos gerando ao mesmo tempo
const reservaNota = () => transacao(async c => {
  const g = (await c.query(`select dados from doc where col='config' and id='numero'`)).rows[0]?.dados || {};
  const usados = new Set((await c.query(`select dados->>'nota' as n from doc where col='pedidos' and dados ? 'nota'`)).rows.map(x => x.n));
  let nota = Math.max(1, parseInt(g.proximaNota) || 1); while (usados.has(String(nota))) nota++;
  await c.query(`insert into doc values('config','numero',$1,$2,nextval('doc_rev')) on conflict(col, id) do update
    set dados = excluded.dados, mod = greatest(excluded.mod, doc.mod), rev = excluded.rev`, [JSON.stringify({ proximaNota: nota + 1 }), Date.now()]);
  return { nota };
});

/* ---------- acesso ---------- */
const h = t => createHash('sha256').update(t).digest(), CERTO = h(ACESSO.toLowerCase());
const erros = new Map(); setInterval(() => erros.clear(), 15 * 60e3).unref();
const confere = q => {
  const ip = String(q.headers['x-forwarded-for'] || q.socket.remoteAddress).split(',').pop().trim();
  if ((erros.get(ip) || 0) >= 20) throw erro(429, 'muitas tentativas');
  if (!timingSafeEqual(h(String(q.headers.authorization || '').replace(/^Bearer /, '').toLowerCase()), CERTO)) { erros.set(ip, (erros.get(ip) || 0) + 1); throw erro(401, 'código errado'); }
};
const corpo = async q => {
  const p = []; let n = 0;
  for await (const b of q) { if ((n += b.length) > 8e6) throw erro(413, 'grande demais'); p.push(b); }
  try { return JSON.parse(Buffer.concat(p)); } catch { throw erro(400, 'json inválido'); }
};

/* ---------- arquivos ---------- */
const HTML = 'text/html; charset=utf-8';
const ARQ = { '/': ['index.html', HTML, 'private, max-age=2592000'], '/android': ['android.html', HTML], '/sw.js': ['sw.js', 'text/javascript'],
  '/manifest.webmanifest': ['manifest.webmanifest', 'application/manifest+json'], '/icone-180.png': ['icone-180.png', 'image/png'], '/icone-512.png': ['icone-512.png', 'image/png'],
  '/recanto.apk': ['recanto.apk', 'application/vnd.android.package-archive'] };
const pronto = {};
for (const [u, [f, tipo, cache = 'no-cache']] of Object.entries(ARQ)) {
  const b = await readFile(PASTA + '/' + f), z = /html|javascript/.test(tipo) ? gzipSync(b) : null;
  pronto[u] = { b, z, cab: { 'content-type': tipo, 'cache-control': cache, ...(u.endsWith('.apk') ? { 'content-disposition': 'attachment; filename="recanto-das-flores.apk"' } : {}) } };
}
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; frame-ancestors 'none'; base-uri 'none'";

const responde = (r, cod, o) => { r.writeHead(cod, { 'content-type': 'application/json', 'cache-control': 'no-store' }); r.end(JSON.stringify(o)); };
const srv = http.createServer(async (q, r) => {
  const u = q.url.split('?')[0];
  r.setHeader('x-content-type-options', 'nosniff'); r.setHeader('referrer-policy', 'no-referrer');
  try {
    if (u.startsWith('/api/')) {
      // o app Android abre de dentro do aparelho (origem "null"); quem protege é o código, não a origem
      r.setHeader('access-control-allow-origin', '*'); r.setHeader('access-control-allow-headers', 'authorization, content-type'); r.setHeader('access-control-max-age', '86400');
      if (q.method === 'OPTIONS') { r.writeHead(204); return r.end(); }
      if (q.method !== 'POST') throw erro(405, 'use POST');
      confere(q);
      if (u === '/api/sinc') return responde(r, 200, await junta(await corpo(q)));
      if (u === '/api/nota') return responde(r, 200, await reservaNota());
      throw erro(404, 'não existe');
    }
    if (u === '/saude') { await banco.query('select 1'); return responde(r, 200, { ok: true }); }
    const a = pronto[u]; if (!a || !['GET', 'HEAD'].includes(q.method)) throw erro(404, 'não existe');
    const z = a.z && /\bgzip\b/.test(q.headers['accept-encoding'] || '') ? a.z : null, b = z || a.b;
    r.writeHead(200, { ...a.cab, 'content-length': b.length, 'content-security-policy': CSP, vary: 'accept-encoding', ...(z ? { 'content-encoding': 'gzip' } : {}) });
    r.end(q.method === 'HEAD' ? null : b);
  } catch (x) {
    if (!x.cod) console.error(u, x.message);
    if (r.headersSent) r.destroy(); else responde(r, x.cod || 500, { erro: x.cod ? x.message : 'falha no servidor' });
  }
});
for (let i = 1; ; i++) try { await prepara(); break; } catch (x) { console.error('esperando o banco:', x.message); if (i > 60) process.exit(1); await new Promise(f => setTimeout(f, 3000)); }
srv.listen(PORT, () => console.log('no ar na porta', PORT));
process.on('SIGTERM', () => { srv.close(() => banco.end().then(() => process.exit(0))); srv.closeIdleConnections(); });
