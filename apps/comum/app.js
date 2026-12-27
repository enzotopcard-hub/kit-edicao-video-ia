// Casca do editor: foto, histórico, toque, painel. As ferramentas vivem em ferramentas.js
const $ = (s, r = document) => r.querySelector(s);
const el = (t, a = {}, ...f) => { const e = document.createElement(t); for (const k in a) { const v = a[k]; if (v == null || (v === false && !k.startsWith('aria-'))) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true && !k.startsWith('aria-') ? '' : v); } e.append(...f.flat().filter(x => x != null && x !== false)); return e; };
const ico = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.classList.add('ic'); s.innerHTML = ICONES[n] || ICONES.circle; return s; };
const A = { B: null, V: cv(2, 2), an: {}, hist: [], fut: [], s: null, z: 1, px: 0, py: 0, ini: null, sujo: false };
const T = { map: {}, reg(...t) { for (const x of t) this.map[x.id] = x; } };
let toastT; function aviso(t, ms = 3200) { const e = $('#aviso'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms); }
const espera = { on(t, f) { $('#espera').hidden = false; $('#esperaT').textContent = t; $('#esperaB').style.width = f == null ? '100%' : Math.round(f * 100) + '%'; $('#esperaP').textContent = f == null || f >= 1 ? '' : Math.round(f * 100) + '%'; }, off() { $('#espera').hidden = true; } };
IA.aviso((t, f) => espera.on(t[0].toUpperCase() + t.slice(1), f));
let ocupado = false;
async function comEspera(t, f) { if (ocupado) return null; ocupado = true; espera.on(t); await new Promise(r => setTimeout(r, 40)); try { return await f(); } catch (e) { console.error(e); if (e.message !== 'cancelado') aviso(e.falha || 'Não deu certo: ' + e.message); return null; } finally { ocupado = false; espera.off(); } }
// análise por IA sob demanda, guardada junto com a foto
async function cru(k, quieto) {
  if (k in A.an) return A.an[k]; const B = A.B, an = A.an, rot = { rosto: 'Lendo o rosto', poses: 'Lendo o corpo', partes: 'Separando pele, cabelo e fundo', objeto: 'Recortando' }[k];
  const r = await comEspera(rot, async () => { try { return { v: await IA[k](B) }; } catch (e) { e.falha = 'A leitura automática não carregou aqui. Use o pincel manual.'; throw e; } }); if (!r) return null;
  let v = r.v; if ((k === 'rosto' || k === 'poses') && !v.length) v = null; an[k] = v; return v;
}
// já devolve só o que é da pessoa escolhida; ferramentas "so" recebem tudo e são limitadas na pintura
async function precisa(k, quieto) {
  const v = await cru(k === 'pose' ? 'poses' : k, quieto), g = A.s?.t.so ? null : escolhida(), fala = t => { if (!quieto) aviso(t); return null; };
  if (k === 'rosto') return g ? (g.f >= 0 ? [v[g.f]] : fala('O rosto dessa pessoa não aparece bem na foto.')) : v || fala('Não encontrei um rosto nesta foto.');
  if (k === 'pose') return (g ? v?.[g.p] : v?.[0]) || fala('Não encontrei o corpo. Use “Moldar” com o dedo.');
  if (k === 'objeto') return g?.m || v; if (g?.m) return parteDe(g); if (k === 'partes' && v && !v.achou) fala('Não encontrei uma pessoa na foto.'); return v;
}
async function mascPele() { const p = await precisa('partes'); return p?.achou ? p.pele : peleCor(A.B); }

/* ---------- histórico ---------- */
async function guarda() { return { b: await paraBlob(A.B, temAlfa(A.B) ? 'image/png' : 'image/jpeg', .97), an: A.an, w: A.B.width, h: A.B.height }; }
async function troca(c, an) { const g = guarda(); if (A.B) GL.solta(A.B); const ant = A.B; A.hist.push(g); if (A.hist.length > 25) A.hist.shift(); A.fut = []; await g.catch(() => A.hist.pop()); A.B = c; if (an) A.an = an; A.sujo = true; ajusta(ant && (ant.width !== c.width || ant.height !== c.height)); pintaV(); botoes(); }
async function volta(de, pa) {
  if (A.s) { const f = A.s.pilha.pop(); if (f) { f(); A.s.re(); botoes(); } return; }
  if (!de.length || ocupado) return; ocupado = true; try { const g = guarda(), h = await de.pop(); pa.push(g); await g; const i = await lerBlob(h.b); GL.solta(A.B); A.B = copiaImg(i, h.w, h.h); A.an = h.an; ajusta(true); pintaV(); } finally { ocupado = false; botoes(); } if (A.quem >= 0) await escolhe(A.quem); rotulo();
}
function botoes() { const d = $('#desfaz'), r = $('#refaz'); d.disabled = A.s ? !A.s.pilha.length : !A.hist.length; r.disabled = !!A.s || !A.fut.length; }
function carrega(c, an) { if (A.s) fecha(); A.B = c; A.ini = c; A.an = an || {}; A.hist = []; A.fut = []; A.sujo = false; A.z = 1; A.px = A.py = 0; A.quem = -1; rotulo(); document.body.dataset.tela = 'editor'; ajusta(true); pintaV(); botoes(); }
async function abreArquivo(f, max) { if (!f) return null; return comEspera('Abrindo a foto', () => abreFoto(f, max).catch(() => { const e = new Error('formato'); e.falha = 'Não consegui abrir esse arquivo. Use JPG, PNG ou WebP.'; throw e; })); }
const pedeFoto = (cb, varias) => { const i = el('input', { type: 'file', accept: 'image/*', multiple: varias, style: 'display:none', onchange: () => { cb(varias ? [...i.files] : i.files[0]); i.remove(); } }); document.body.append(i); i.click(); };

/* ---------- vista ---------- */
const palco = () => $('#palco');
let enc = 1; // escala de encaixe
function ajusta(zera) { const p = palco().getBoundingClientRect(), V = A.V; if (zera) { A.z = 1; A.px = A.py = 0; } const w = V.width, h = V.height; if (!w || !p.width) return; enc = Math.min((p.width - 20) / w, (p.height - 20) / h); const e = enc * A.z; V.style.width = w + 'px'; V.style.height = h + 'px'; V.style.transform = `translate(${p.width / 2 + A.px - w * e / 2}px,${p.height / 2 + A.py - h * e / 2}px) scale(${e})`; const O = $('#guia'), d = Math.min(2, devicePixelRatio || 1); if (O.width !== Math.round(p.width * d) || O.height !== Math.round(p.height * d)) { O.width = p.width * d; O.height = p.height * d; } desenhaGuia(); }
const paraTela = (x, y) => { const p = palco(), e = enc * A.z; return [p.clientWidth / 2 + A.px + (x - A.V.width / 2) * e, p.clientHeight / 2 + A.py + (y - A.V.height / 2) * e]; };
const paraImg = (x, y) => { const p = palco(), e = enc * A.z; return [(x - p.clientWidth / 2 - A.px) / e + A.V.width / 2, (y - p.clientHeight / 2 - A.py) / e + A.V.height / 2]; };
function poe(c) { const V = A.V, m = V.width !== c.width || V.height !== c.height; if (m) { V.width = c.width; V.height = c.height; } const x = cx2(V); x.globalAlpha = 1; x.globalCompositeOperation = 'copy'; x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-over'; if (m) ajusta(); return x; }
function pintaV() { if (!A.B) return; if (A.s) { A.s.pinta(); if (A.s.t.so) limita(); pintaCamadas(A.s); } else poe(A.B); ajusta(); }
let qd = 0; const re = () => { if (!qd) qd = requestAnimationFrame(() => { qd = 0; try { pintaV(); } catch (e) { console.error(e); aviso('Erro ao desenhar: ' + e.message); } }); };
let ringue = null;
function desenhaGuia() {
  const O = $('#guia'), x = cx2(O), d = Math.min(2, devicePixelRatio || 1); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, O.width, O.height); x.scale(d, d); const s = A.s; if (!s || A.comp) return;
  s.guia?.(x); const c = s.cam[s.sel]; if (c) { const [a, b] = paraTela(c.x, c.y), e = enc * A.z * c.s, w = c.c.width * e / 2 + 6, h = c.c.height * e / 2 + 6; x.save(); x.translate(a, b); x.rotate(c.r); x.lineWidth = 1.5; x.strokeStyle = '#fff'; x.shadowColor = '#000'; x.shadowBlur = 3; x.strokeRect(-w, -h, w * 2, h * 2); x.shadowBlur = 0; for (const [i, j, t] of [[w, h, 'g'], [-w, -h, 'x']]) { x.fillStyle = '#fff'; x.beginPath(); x.arc(i, j, 13, 0, 7); x.fill(); x.strokeStyle = '#222'; x.lineWidth = 2; x.beginPath(); if (t === 'x') { x.moveTo(i - 4, j - 4); x.lineTo(i + 4, j + 4); x.moveTo(i + 4, j - 4); x.lineTo(i - 4, j + 4); } else { x.moveTo(i - 5, j - 5); x.lineTo(i + 5, j + 5); x.moveTo(i + 5, j); x.lineTo(i + 5, j + 5); x.lineTo(i, j + 5); x.moveTo(i - 5, j); x.lineTo(i - 5, j - 5); x.lineTo(i, j - 5); } x.stroke(); } x.restore(); }
  if (ringue) { const [a, b, r] = ringue; x.lineWidth = 1.5; x.strokeStyle = '#000'; x.globalAlpha = .5; x.beginPath(); x.arc(a, b, r + 1, 0, 7); x.stroke(); x.globalAlpha = 1; x.strokeStyle = '#fff'; x.beginPath(); x.arc(a, b, r, 0, 7); x.stroke(); if (ringue[3]) { const L = 52, lx = a < 150 && b < 170 ? palco().clientWidth - L - 10 : L + 10, ly = L + 10, [ix, iy] = paraImg(a, b), k = L / (enc * A.z * 2); x.save(); x.beginPath(); x.arc(lx, ly, L, 0, 7); x.fillStyle = '#888'; x.fill(); x.clip(); x.drawImage(A.V, ix - k, iy - k, k * 2, k * 2, lx - L, ly - L, L * 2, L * 2); x.restore(); x.lineWidth = 3; x.beginPath(); x.arc(lx, ly, L, 0, 7); x.stroke(); x.lineWidth = 1.5; x.beginPath(); x.arc(lx, ly, Math.min(L - 3, r * 2), 0, 7); x.stroke(); } }
}

/* ---------- camadas (texto, tatuagem, adesivo...) ---------- */
function pintaCamadas(s) {
  if (!s.cam.length) return; const x = cx2(A.V); for (const c of s.cam) { let f = c.c; const D = (g, k) => { g.save(); g.translate(c.x, c.y); g.rotate(c.r); g.scale(c.s * (c.esp ? -1 : 1), c.s); g.imageSmoothingQuality = 'high'; g.drawImage(f, -f.width / 2, -f.height / 2); g.restore(); };
    x.save(); x.globalAlpha = c.a ?? 1; x.globalCompositeOperation = c.modo || 'source-over'; if (c.masc) { const t = cv(A.V.width, A.V.height), g = cx2(t); D(g); g.globalCompositeOperation = 'destination-in'; g.drawImage(c.masc, 0, 0, t.width, t.height); x.drawImage(t, 0, 0); } else D(x); x.restore(); }
}
function novaCamada(s, c) { const f = Math.min(A.V.width, A.V.height); c = { x: A.V.width / 2, y: A.V.height / 2, r: 0, a: 1, ...c }; c.s ??= f * .5 / Math.max(c.c.width, c.c.height); s.cam.push(c); s.sel = s.cam.length - 1; s.pilha.push(() => { const i = s.cam.indexOf(c); if (i >= 0) s.cam.splice(i, 1); s.sel = s.cam.length - 1; s.aoSel?.(); }); s.aoSel?.(); re(); botoes(); return c; }
function tocaCamada(s, tx, ty) {
  for (let i = s.cam.length - 1; i >= 0; i--) { const c = s.cam[i], [a, b] = paraTela(c.x, c.y), dx = tx - a, dy = ty - b, k = Math.cos(-c.r), n = Math.sin(-c.r), u = dx * k - dy * n, v = dx * n + dy * k, e = enc * A.z * c.s, w = c.c.width * e / 2 + 6, h = c.c.height * e / 2 + 6; if (i === s.sel) { if (Math.hypot(u - w, v - h) < 26) return [i, 'g']; if (Math.hypot(u + w, v + h) < 26) return [i, 'x']; } if (Math.abs(u) < Math.max(w, 24) && Math.abs(v) < Math.max(h, 24)) return [i, 'm']; } return null;
}

/* ---------- toque ---------- */
function ligaToque() {
  const p = palco(), D = new Map(); let g = null; const pos = e => { const r = p.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  p.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || !A.B || document.body.dataset.tela !== 'editor') return; e.preventDefault(); try { p.setPointerCapture(e.pointerId); } catch { } const q = pos(e); D.set(e.pointerId, q); const s = A.s;
    if (D.size === 2) { if (g?.t === 'pincel') { s.pilha.pop()?.(); s.pincel.fim?.(true); re(); } const [a, b] = [...D.values()], c = s?.cam[s.sel]; g = { t: 'dois', c, d: Math.hypot(a[0] - b[0], a[1] - b[1]), an: Math.atan2(b[1] - a[1], b[0] - a[0]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], z: A.z, px: A.px, py: A.py, s: c?.s, r: c?.r }; ringue = null; return; }
    if (D.size > 2) return; const i = paraImg(...q);
    if (s) {
      const h = s.cam.length && tocaCamada(s, ...q); if (h) { if (h[1] === 'x') { const c = s.cam.splice(h[0], 1)[0]; s.sel = -1; s.pilha.push(() => { s.cam.push(c); s.aoSel?.(); }); s.aoSel?.(); re(); botoes(); g = null; return; } const mudou = s.sel !== h[0]; s.sel = h[0]; if (mudou) s.aoSel?.(); const c = s.cam[h[0]]; g = { t: h[1], c, q, x: c.x, y: c.y, s: c.s, r: c.r }; desenhaGuia(); return; }
      if (s.cam.length && s.sel >= 0 && !s.pincel) { s.sel = -1; s.aoSel?.(); desenhaGuia(); }
      if (s.arrasta?.ini(i, q)) { g = { t: 'arr' }; return; }
      if (s.pincel?.on !== false && s.pincel) { s.mexeu = true; s.pincel.ini?.(...i); g = { t: 'pincel', u: i }; s.pincel.vai(i[0], i[1], i[0], i[1], true); anel(q); re(); botoes(); return; }
    }
    if (s && (s.toque || ((s.t.so || s.t.gente) && varias()))) { g = { t: 'toque', q, i }; return; }
    if (!s) g = { t: 'pan', q, px: A.px, py: A.py }; // com ferramenta aberta, um dedo nunca move a foto
  });
  const anel = q => { const s = A.s; ringue = s?.pincel?.r ? [q[0], q[1], s.pincel.r() * enc * A.z, true] : null; };
  p.addEventListener('pointermove', e => {
    const q = pos(e); if (!D.has(e.pointerId)) { if (e.pointerType === 'mouse' && A.s?.pincel?.r && A.s.pincel.on !== false) { ringue = [q[0], q[1], A.s.pincel.r() * enc * A.z]; desenhaGuia(); } return; }
    D.set(e.pointerId, q); if (!g) return; const s = A.s;
    if (g.t === 'dois' && D.size >= 2) { const [a, b] = [...D.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (g.c) { g.c.s = g.s * d / g.d; g.c.r = g.r + an - g.an; re(); } else { const z = lim(g.z * d / g.d, 1, 12), k = z / g.z, cx = p.clientWidth / 2, cy = p.clientHeight / 2; A.z = z; A.px = m[0] - cx - (g.m[0] - cx - g.px) * k; A.py = m[1] - cy - (g.m[1] - cy - g.py) * k; if (z === 1) A.px = A.py = 0; ajusta(); } }
    else if (g.t === 'pan' && A.z > 1) { A.px = g.px + q[0] - g.q[0]; A.py = g.py + q[1] - g.q[1]; ajusta(); }
    else if (g.t === 'm') { const e2 = enc * A.z; g.c.x = g.x + (q[0] - g.q[0]) / e2; g.c.y = g.y + (q[1] - g.q[1]) / e2; re(); }
    else if (g.t === 'g') { const [a, b] = paraTela(g.c.x, g.c.y); g.c.s = Math.max(.01, g.s * Math.hypot(q[0] - a, q[1] - b) / Math.max(8, Math.hypot(g.q[0] - a, g.q[1] - b))); g.c.r = g.r + Math.atan2(q[1] - b, q[0] - a) - Math.atan2(g.q[1] - b, g.q[0] - a); re(); }
    else if (g.t === 'arr') { s.arrasta.vai(paraImg(...q), q); re(); }
    else if (g.t === 'pincel') { const i = paraImg(...q); s.pincel.vai(i[0], i[1], g.u[0], g.u[1]); g.u = i; anel(q); re(); }
  });
  const solta = e => { if (!D.delete(e.pointerId)) return; if (g?.t === 'pincel') { A.s?.pincel?.fim?.(); re(); } if (g?.t === 'arr') A.s?.arrasta.fim?.(); if (g?.t === 'toque' && A.s && Math.hypot(e.clientX - p.getBoundingClientRect().left - g.q[0], e.clientY - p.getBoundingClientRect().top - g.q[1]) < 12) { const s = A.s, a = g.i[0] / s.W, b = g.i[1] / s.H; if (s.toque) s.toque(a, b); else { const k = quemEsta(a, b); if (k >= 0) trocaQuem(s, k); } } if (D.size === 0) { g = null; ringue = null; desenhaGuia(); botoes(); } else if (D.size === 1) g = { t: 'nada' }; };
  p.addEventListener('touchmove', e => e.cancelable && e.preventDefault(), { passive: false }); p.addEventListener('pointerup', solta); p.addEventListener('pointercancel', solta);
  p.addEventListener('wheel', e => { if (!A.B) return; e.preventDefault(); const q = pos(e), z = lim(A.z * Math.exp(-e.deltaY * .0016), 1, 12), k = z / A.z, cx = p.clientWidth / 2, cy = p.clientHeight / 2; A.px = q[0] - cx - (q[0] - cx - A.px) * k; A.py = q[1] - cy - (q[1] - cy - A.py) * k; A.z = z; if (z === 1) A.px = A.py = 0; ajusta(); }, { passive: false });
  new ResizeObserver(() => ajusta()).observe(p);
}

/* ---------- sessão de ferramenta ---------- */
async function abre(id) {
  const t = T.map[id]; if (!t || !A.B || ocupado) return; if (A.s) await confirma();
  const s = A.s = { t, B: A.B, W: A.B.width, H: A.B.height, cam: [], sel: -1, pilha: [], P: $('#ferr'), re, pinta() { poe(A.B); } };
  $('#painel').style.minHeight = ''; $('#ferrNome').textContent = t.nome; s.P.replaceChildren(); document.body.dataset.aberta = id; $('#painel').hidden = false; $('#barra').hidden = true;
  try { if (t.gente && !t.quem) { const G = await acha(t.leve); if (A.s !== s) return; if (G?.l.length > 1) { await mascaras(); if (A.s !== s) return; if (t.um && A.quem < 0) A.quem = maior(); } } await t.abre(s); if (A.s === s) barraQuem(s); } catch (e) { console.error(e); aviso('Não consegui abrir: ' + e.message); fecha(); return; } if (A.s === s) { s.P.scrollTop = 0; s.P.oninput = s.P.onclick = e => { if (!s.quem?.contains(e.target)) s.mexeu = true; }; const P = $('#painel'); P.style.minHeight = innerWidth < 860 ? P.offsetHeight + 'px' : ''; ajusta(); re(); botoes(); } // painel não encolhe, para a foto não pular
}
function fecha() { const s = A.s; A.s = null; ringue = null; s?.sai?.(); delete document.body.dataset.aberta; $('#painel').hidden = true; $('#barra').hidden = false; pintaV(); ajusta(true); botoes(); }
async function confirma() {
  const s = A.s; if (!s || ocupado) return; s.final = true; s.sel = -1; if (s.antes) { const r = await s.antes(); if (r === false) { s.final = false; return; } } pintaV(); const c = copia(A.V); let an = A.an;
  if (s.geo) { const { pt, cvf } = s.geo(); an = {}; for (const k in A.an) { const v = A.an[k]; if (k === 'demo') an.demo = v; else if (!v) an[k] = v; else if (k === 'rosto') an[k] = v.map(l => l.map(pt)); else if (k === 'poses') an[k] = v.map(l => l.map(p => { const q = pt(p); return p.length > 2 ? [q[0], q[1], p[2]] : q; })); else if (k === 'gente') an[k] = { l: v.l.map(g => ({ f: g.f, p: g.p, c: g.c && pt(g.c), m: g.m && cvf(g.m) })) }; else if (k === 'partes') { an[k] = { achou: v.achou }; for (const m of ['pessoa', 'cabelo', 'pele', 'roupa']) an[k][m] = cvf(v[m]); } else an[k] = cvf(v); } }
  if (s.limpaAn) an = {}; A.s = null; const usou = s.usou !== false; s.sai?.(); delete document.body.dataset.aberta; $('#painel').hidden = true; $('#barra').hidden = false; ringue = null; if (usou) await troca(c, an); else { pintaV(); botoes(); } ajusta(true); if (A.quem >= 0 && !A.an.gente) await escolhe(A.quem); rotulo();
}

/* ---------- peças de interface ---------- */
let uid = 0;
const ui = {
  regua(d, p, f) { // d: {k,n,min,max,pas}
    const id = 'r' + (++uid) + d.k, mn = d.min ?? -100, mx = d.max ?? 100, z = d.zero ?? (mn < 0 ? 0 : mn), o = el('output', { for: id }), i = el('input', { type: 'range', id, min: mn, max: mx, step: d.pas ?? 1 }); const pe = v => { const a = (Math.min(v, z) - mn) / (mx - mn) * 100, b = (Math.max(v, z) - mn) / (mx - mn) * 100; i.style.setProperty('--a', a + '%'); i.style.setProperty('--b', b + '%'); o.textContent = d.fmt ? d.fmt(v) : (v > 0 && mn < 0 ? '+' : '') + v; };
    i.value = p[d.k] ?? z; pe(+i.value); i.addEventListener('input', () => { p[d.k] = +i.value; pe(+i.value); f?.(d.k); re(); }); const zera = () => { i.value = d.ini ?? z; i.dispatchEvent(new Event('input')); }; i.addEventListener('dblclick', zera);
    const e = el('div', { class: 'regua' }, el('label', { for: id, ondblclick: zera }, d.n), i, o); e.poe = v => { i.value = v; p[d.k] = v; pe(v); }; return e;
  },
  reguas: (l, p, f) => el('div', { class: 'reguas' }, l.map(d => ui.regua(d, p, f))),
  fita(itens, sel, f, cls = '') { // itens: {id,n,ic,c(canvas)}
    const e = el('div', { class: 'fita ' + cls, role: 'group' }); const marca = v => { for (const b of e.children) { const on = b.dataset.id === String(v); b.setAttribute('aria-pressed', on); } }; for (const i of itens) e.append(el('button', { type: 'button', 'data-id': i.id, onclick: ev => { if (f(i.id, i) !== false) marca(i.id); ev.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } }, i.c || (i.ic ? ico(i.ic) : null), el('span', {}, i.n))); marca(sel); e.marca = marca; return e;
  },
  segs: (itens, sel, f) => ui.fita(itens, sel, f, 'segs'),
  cores(l, sel, f) { const e = el('div', { class: 'cores', role: 'group' }); const marca = v => { for (const b of e.children) b.setAttribute?.('aria-pressed', b.dataset.c === v); }; for (const c of l) e.append(el('button', { type: 'button', 'data-c': c, 'aria-label': 'Cor ' + c, style: 'background:' + c, onclick: () => { marca(c); f(c); re(); } })); const i = el('input', { type: 'color', id: 'cor' + (++uid), 'aria-label': 'Outra cor', value: /^#.{6}$/.test(sel) ? sel : '#e05a47', oninput: () => { marca(''); f(i.value); re(); } }); e.append(i); marca(sel); return e; },
  botoes: (...l) => el('div', { class: 'linha' }, l.filter(Boolean).map(([n, f, ic, cl]) => el('button', { type: 'button', class: 'bt ' + (cl || ''), onclick: f }, ic ? ico(ic) : null, n))),
  nota: t => el('p', { class: 'nota' }, t),
  caixa(n, v, f) { const i = el('input', { type: 'checkbox', id: 'cx' + (++uid), onchange: () => { f(i.checked); re(); } }); i.checked = v; return el('label', { class: 'caixa', for: i.id }, i, n); }
};
const PALETA = ['#ffffff', '#111111', '#e23b3b', '#f08a2e', '#f5c93b', '#3f9b57', '#2f7fd1', '#7a4fc0', '#e570a5', '#8a5a3c', '#b9c2c7'];

/* ---------- salvar ---------- */
let baixar_ = null; const temBaixar = (async () => { try { baixar_ = await window.claude?.use?.('downloads'); } catch { } return baixar_; })();
async function salvaArq(nome, blob) {
  if (!baixar_) await Promise.race([temBaixar, new Promise(r => setTimeout(r, 2500))]);
  if (baixar_) { try { await baixar_.save({ filename: nome, data: blob }); aviso('Pronto, arquivo enviado para salvar.'); return true; } catch (e) { if (e.code === 'declined') return false; } }
  if (!blob.type.startsWith('image')) { aviso('Esta tela não deixa salvar esse arquivo. Abra o app pelo navegador.'); return false; }
  const u = URL.createObjectURL(blob); $('#verImg').src = u; $('#ver').hidden = false; $('#ver').dataset.u = u; return true;
}
function exporta() {
  const d = $('#exportar'), p = d.p || (d.p = { fmt: 'jpg', tam: 1, q: 95 }); const corpo = $('#exportarC'); const info = el('p', { class: 'nota' }), at = () => info.textContent = `Vai sair com ${Math.round(A.B.width * p.tam)} × ${Math.round(A.B.height * p.tam)} pixels, sem marca-d’água.`;
  corpo.replaceChildren(ui.segs([{ id: 'jpg', n: 'JPG' }, { id: 'png', n: 'PNG (fundo transparente)' }, { id: 'webp', n: 'WebP' }], p.fmt, v => { p.fmt = v; }), ui.segs([{ id: .5, n: 'Leve' }, { id: 1, n: 'Original' }, { id: 2, n: 'Dobro' }], p.tam, v => { p.tam = +v; at(); }), info, ui.botoes(['Salvar foto', async () => {
    const b = await comEspera('Preparando o arquivo', async () => { let c = p.tam === 1 ? A.B : copia(A.B, A.B.width * p.tam, A.B.height * p.tam); if (p.fmt === 'jpg' && temAlfa(c)) { const f = cv(c.width, c.height), x = cx2(f); x.fillStyle = '#fff'; x.fillRect(0, 0, f.width, f.height); x.drawImage(c, 0, 0); c = f; } return paraBlob(c, { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[p.fmt], .95); }); if (b) { d.hidden = true; const t = b.type === 'image/png' && p.fmt === 'webp' ? 'png' : p.fmt; await salvaArq(CFG.arquivo + '.' + t, b); A.sujo = false; }
  }, 'download', 'forte'])); at(); d.hidden = false;
}
function iniciaApp() {
  $('#palco').prepend(A.V); A.V.id = 'V'; ligaToque(); rotulo(); $('#pessoa').onclick = () => abre('pessoa'); $('#desfaz').onclick = () => volta(A.hist, A.fut); $('#refaz').onclick = () => volta(A.fut, A.hist); $('#ok').onclick = confirma; $('#nao').onclick = fecha; $('#salvar').onclick = async () => { if (A.s) await confirma(); exporta(); };
  document.querySelectorAll('[data-fecha]').forEach(b => b.onclick = () => { b.closest('.folha').hidden = true; });
  const c = $('#compara'), v = on => e => { e.preventDefault(); if (!A.B) return; A.comp = on; if (on) { const o = A.s ? A.B : A.ini; poe(o); ajusta(); } else pintaV(); desenhaGuia(); }; c.addEventListener('pointerdown', v(true)); for (const k of ['pointerup', 'pointerleave', 'pointercancel']) c.addEventListener(k, e => A.comp && v(false)(e)); c.addEventListener('keydown', e => { if (e.key === ' ' && !A.comp) v(true)(e); }); c.addEventListener('keyup', e => A.comp && v(false)(e));
  addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? volta(A.fut, A.hist) : volta(A.hist, A.fut); } if (e.key === 'Escape' && A.s) fecha(); if (e.key === 'Enter' && A.s && e.target.tagName !== 'BUTTON') confirma(); });
  const solta = async f => { if (!f?.type.startsWith('image/')) return; const c = await abreArquivo(f); if (c) carrega(c); }; addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); solta(e.dataTransfer.files[0]); }); addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])][0]; if (f) solta(f); });
}
