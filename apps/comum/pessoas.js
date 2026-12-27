// Quem editar: acha as pessoas da foto, separa uma da outra e limita a edição à escolhida.
// A.an.gente = { l: [{ f: rosto, p: postura, m: máscara }] }   A.quem = índice da pessoa, -1 = todos
A.quem = -1;
const escolhida = () => A.quem >= 0 ? A.an.gente?.l[A.quem] : null;
const varias = () => (A.an.gente?.l.length || 0) > 1;
const ponta = g => g.f >= 0 ? A.an.rosto[g.f][1] : g.p >= 0 ? A.an.poses[g.p][0] : g.c;

// leve = só rosto e postura; completo = também procura quem os detectores não viram, usando a máscara de pessoas
async function acha(leve) {
  const an = A.an, B = A.B; if (an.gente && (leve || !an.gente.leve)) return an.gente; const R0 = await cru('rosto', true), P0 = await cru('poses', true); if (an !== A.an || (!('rosto' in an) && !('poses' in an))) return null;
  const W = B.width, H = B.height, d = (a, b) => Math.hypot((a[0] - b[0]) * W, (a[1] - b[1]) * H), larg = r => d(r[234], r[454]), alto = p => Math.max(d(p[7], p[8]), d(p[11], p[12]) * .42, 1), R = [], P = [], l = [];
  const poeR = r => { if (R.some(o => d(o[1], r[1]) < Math.max(larg(o), larg(r)) * .5)) return; const f = R.push(r) - 1, g = l.find(g => g.f < 0 && g.p >= 0 && d(P[g.p][0], r[1]) < larg(r) * .7); if (g) g.f = f; else l.push({ f, p: -1 }); };
  const poeP = p => { if ((p[0][2] ?? 1) < .3 && (p[11][2] ?? 1) < .5) return; if (P.some(q => d(p[0], q[0]) < Math.max(alto(q), alto(p)) * .6 || (d(p[11], q[11]) + d(p[12], q[12])) < d(q[11], q[12]) * .8)) return; const i = P.push(p) - 1, g = l.find(g => g.p < 0 && g.f >= 0 && d(R[g.f][1], p[0]) < larg(R[g.f]) * .7); if (g) g.p = i; else l.push({ f: -1, p: i }); };
  R0?.forEach(poeR); P0?.forEach(poeP);
  // procura de novo num pedaço ampliado da foto (coordenadas em pixels)
  const pedaco = async (x0, y0, w, h, comPose) => { x0 = lim(x0, 0, W - 2); y0 = lim(y0, 0, H - 2); w = Math.min(w, W - x0); h = Math.min(h, H - y0); if (w < 24 || h < 24) return; const e = 640 / Math.max(w, h), c = cv(w * e, h * e); cx2(c).drawImage(B, x0, y0, w, h, 0, 0, c.width, c.height); const M = l => l.map(([x, y, v]) => { const q = [(x0 + x * w) / W, (y0 + y * h) / H]; if (v != null) q.push(v); return q; }); await comEspera('Procurando pessoas', async () => { if (comPose) for (const p of await IA.poses(c)) poeP(M(p)); for (const r of await IA.rosto(c)) poeR(M(r)); }); };
  if (!an.demo) {
    let U = null; if (!leve) { U = await cru('partes', true); if (an !== A.an) return null; }
    if (U?.achou) { const cs = grupos(U.pessoa), k = W / 200; for (const c of cs) { // colunas do grupo que nenhuma pessoa encontrada ocupa
      const oc = new Uint8Array(200); for (const g of l) { const p = g.p >= 0 ? P[g.p] : null, r = g.f >= 0 ? R[g.f] : null, xs = p ? [11, 12, 23, 24].map(i => p[i][0]) : [r[234][0], r[454][0]], m = r ? larg(r) * .35 / W : alto(p) * .3 / W; for (let x = Math.max(0, (Math.min(...xs) - m) * 200 | 0); x <= Math.min(199, (Math.max(...xs) + m) * 200); x++) oc[x] = 1; }
      let a = -1; for (let x = c.x0; x <= c.x1 + 1; x++) { const livre = x <= c.x1 && !oc[x]; if (livre && a < 0) a = x; if (!livre && a >= 0) { const w = x - a; if (w > Math.max(5, (c.y1 - c.y0) * .1)) { const m = Math.max(w * .25, 4); await pedaco((a - m) * k, (c.y0 - 4) * k, (w + m * 2) * k, (c.y1 - c.y0 + 8) * k, true); if (an !== A.an) return null; } a = -1; } } } 
      // gente encostada: olha também cada lado do grupo e as cabeças (cabelo e rosto) que sobraram
      for (const c of cs) { const w = c.x1 - c.x0, h = c.y1 - c.y0; if (w > h * .55) for (const [a, b] of [[-.04, .6], [.44, .6], [.2, .6]]) { await pedaco((c.x0 + w * a) * k, (c.y0 - h * .05) * k, w * b * k, Math.min(h * 1.1, w * 1.3) * k, true); if (an !== A.an) return null; } }
      // grupo sem ninguém reconhecido (de costas, cortado na borda): vira uma pessoa mesmo assim
      const mx = Math.max(...cs.map(c => c.n)); for (const c of cs) if (c.n > mx * .2 && !l.some(g => { const q = g.f >= 0 ? R[g.f][1] : P[g.p][0]; return q[0] * 200 >= c.x0 - 3 && q[0] * 200 <= c.x1 + 3 && q[1] * H / k >= c.y0 - 8 && q[1] * H / k <= c.y1; })) l.push({ f: -1, p: -1, c: [c.cx / 200, (c.y0 + 8) * k / H], gr: c.px }); }
    // rosto pequeno em foto de corpo inteiro
    for (const g of [...l]) if (g.f < 0 && g.p >= 0) { const n = P[g.p][0], t = alto(P[g.p]) * 3.4; await pedaco(n[0] * W - t / 2, n[1] * H - t / 2, t, t, false); if (an !== A.an) return null; }
  }
  an.rosto = R.length ? R : null; an.poses = P.length ? P : null; const q = g => g.f >= 0 ? R[g.f][1][0] : g.p >= 0 ? P[g.p][0][0] : g.c[0]; l.sort((a, b) => q(a) - q(b)); return an.gente = { l, leve: !!leve };
}
// manchas separadas da máscara de pessoas, em grade de 200 colunas
function grupos(U) { const W = 200, H = Math.round(200 * U.height / U.width), a = alfa(U, W, H), v = new Uint8Array(W * H), o = []; for (let s = 0; s < W * H; s++) { if (v[s] || a[s] < 128) continue; const f = [s]; v[s] = 1; let x0 = W, x1 = 0, y0 = H, y1 = 0, X = 0; for (let z = 0; z < f.length; z++) { const i = f[z], y = i / W | 0, x = i - y * W; X += x; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); for (const [j, ok] of [[i - 1, x > 0], [i + 1, x < W - 1], [i - W, y > 0], [i + W, y < H - 1]]) if (ok && !v[j] && a[j] >= 128) { v[j] = 1; f.push(j); } } if (f.length > W * H * .006) o.push({ x0, x1, y0, y1, n: f.length, cx: X / f.length, px: { W, H, f } }); } return o; }

// Cada pixel de pessoa vai para quem está mais perto, caminhando pelo corpo e evitando cruzar bordas de cor
function separa(foto, U, l) {
  const e = 420 / Math.max(foto.width, foto.height), W = Math.round(foto.width * e), H = Math.round(foto.height * e), N = W * H, a = alfa(U, W, H), I = cx2(copia(foto, W, H), 1).getImageData(0, 0, W, H).data, dono = new Int8Array(N).fill(-1), D = new Float32Array(N).fill(1e9), c = cv(W, H), x = cx2(c, 1);
  const semente = (k, faz, forca) => { x.clearRect(0, 0, W, H); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; faz(x); const d = x.getImageData(0, 0, W, H).data; for (let i = 0; i < N; i++) if (d[i * 4 + 3] > 128 && a[i] > 60 && (forca || dono[i] < 0)) { dono[i] = k; D[i] = 0; } };
  const q = p => [p[0] * W, p[1] * H], R = g => g.f >= 0 ? A.an.rosto[g.f] : null, lr = r => dist(q(r[234]), q(r[454]));
  l.forEach((g, k) => { if (g.gr) { const { W: w, H: h, f } = g.gr; semente(k, x => { for (const i of f) x.fillRect(i % w * W / w, (i / w | 0) * H / h, W / w + 1, H / h + 1); }); return; } const p = g.p >= 0 ? A.an.poses[g.p] : null, r = R(g); if (p) { const o = dist(q(p[11]), q(p[12])), t = Math.max(2, (r ? lr(r) : o * .5) * .22); semente(k, x => { x.lineWidth = t; const L = (...s) => { x.beginPath(); for (const i of s) x.lineTo(...(typeof i === 'number' ? q(p[i]) : i)); x.stroke(); }; const mo = meio(q(p[11]), q(p[12])), mq = meio(q(p[23]), q(p[24])); L(11, 12); L(mo, mq); L(q(p[0]), mo); for (const s of [[23, 25, 27], [24, 26, 28], [11, 13, 15], [12, 14, 16]]) { const v = s.filter(i => (p[i][2] ?? 1) > .6); if (v.length > 1 && v[0] === s[0]) L(...v); } }); } else if (r) semente(k, x => { const w = lr(r), b = q(r[152]); x.lineWidth = w * .3; x.beginPath(); x.moveTo(...b); x.lineTo(b[0], b[1] + w * 1.6); x.stroke(); }); });
  l.forEach((g, k) => { const r = R(g); if (r) semente(k, x => { const o = LM.oval.map(i => q(r[i])), m = centro(o); curva(x, o.map(([u, v]) => [m[0] + (u - m[0]) * 1.02, m[1] + (v - m[1]) * (v < m[1] ? 1.22 : 1)])); x.fill(); }, true); else if (g.p >= 0) { const p = A.an.poses[g.p]; semente(k, x => { x.beginPath(); x.arc(...q(p[0]), dist(q(p[7]), q(p[8])) * .5 + 1, 0, 7); x.fill(); }, true); } });
  // fila por faixas de custo
  const F = [], poeF = (i, v) => { (F[v * 4 | 0] ||= []).push(i); }; for (let i = 0; i < N; i++) if (dono[i] >= 0) poeF(i, 0); const V = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4], [-1, 1, 1.4], [1, -1, 1.4], [-1, -1, 1.4]];
  for (let b = 0; b < F.length; b++) { const f = F[b]; if (!f) continue; for (let z = 0; z < f.length; z++) { const i = f[z], d0 = D[i]; if ((d0 * 4 | 0) < b) continue; const y = i / W | 0, x_ = i - y * W; for (const [dx, dy, s] of V) { const u = x_ + dx, v = y + dy; if (u < 0 || v < 0 || u >= W || v >= H) continue; const j = v * W + u, cor = (Math.abs(I[i * 4] - I[j * 4]) + Math.abs(I[i * 4 + 1] - I[j * 4 + 1]) + Math.abs(I[i * 4 + 2] - I[j * 4 + 2])) / 40, n = d0 + s * (1 + cor * 3 + (a[j] < 60 ? 12 : 0)); if (n < D[j]) { D[j] = n; dono[j] = dono[i]; poeF(j, n); } } } F[b] = null; }
  return l.map((_, k) => { const m = new Float32Array(N); for (let i = 0; i < N; i++) m[i] = dono[i] === k ? 1 : 0; const r = copia(refina(foto, m, W, H, 640, .004), U.width, U.height), g = cx2(r); g.globalCompositeOperation = 'destination-in'; g.drawImage(U, 0, 0); return r; });
}
async function mascaras() {
  const G = await acha(), an = A.an; if (!G) return null; if (G.l.every(g => g.m)) return G; const U = await cru('partes', true); if (an !== A.an || !U?.achou) return G;
  const n = G.l.filter(g => !g.m); await comEspera('Separando as pessoas', async () => { const r = G.l.length > 1 ? separa(A.B, U.pessoa, G.l) : [U.pessoa]; G.l.forEach((g, i) => { if (n.includes(g)) g.m = r[i]; g.gr = null; }); }); return G;
}
async function escolhe(i) { if (i >= 0) { const G = await mascaras(); if (!G?.l[i]) i = -1; else if (!G.l[i].m) { aviso('Não consegui separar essa pessoa sozinho. Marque com o dedo em “Escolher pessoa”.'); i = -1; } } A.quem = i; rotulo(); return i; }
const maior = () => { let k = 0, m = -1; A.an.gente.l.forEach((g, i) => { let v = 0; if (g.m) { const a = alfa(g.m, 60, 60); for (const q of a) v += q; } if (v > m) { m = v; k = i; } }); return k; };
const parteDe = g => g.pt ||= (() => { const U = A.an.partes, r = { achou: true, pessoa: g.m }; for (const k of ['cabelo', 'pele', 'roupa']) { if (!U?.[k]) { r[k] = cv(8, 8); continue; } const c = r[k] = copia(U[k]), x = cx2(c); x.globalCompositeOperation = 'destination-in'; x.drawImage(g.m, 0, 0, c.width, c.height); } return r; })();
const quemEsta = (x, y) => { let k = -1, m = 60; A.an.gente?.l.forEach((g, i) => { if (!g.m) return; const c = cv(1, 1); cx2(c, 1).drawImage(g.m, x * g.m.width - .5, y * g.m.height - .5, 1, 1, 0, 0, 1, 1); const a = cx2(c, 1).getImageData(0, 0, 1, 1).data[3]; if (a > m) { m = a; k = i; } }); return k; };
// só a pessoa escolhida recebe o que a ferramenta pintou
function limita() { const g = escolhida(), V = A.V; if (!g?.m || V.width !== A.B.width || V.height !== A.B.height) return; const x = cx2(V); x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.imageSmoothingQuality = 'high'; x.drawImage(g.m, 0, 0, V.width, V.height); x.globalCompositeOperation = 'destination-over'; x.drawImage(A.B, 0, 0); x.globalCompositeOperation = 'source-over'; }

/* ---------- interface ---------- */
function carinha(g) { const c = cv(72, 72), W = A.B.width, H = A.B.height; let t, p; if (g.f >= 0) { const r = A.an.rosto[g.f]; t = Math.max((r[454][0] - r[234][0]) * W, (r[152][1] - r[10][1]) * H) * 1.5; p = meio(r[10], r[152], .45); } else if (g.p >= 0) { const q = A.an.poses[g.p]; t = Math.max(dist([q[11][0] * W, q[11][1] * H], [q[12][0] * W, q[12][1] * H]) * 1.1, W * .05); p = q[0]; } else { p = g.c; t = W * .16; } t = Math.abs(t); cx2(c).drawImage(A.B, p[0] * W - t / 2, p[1] * H - t / 2, t, t, 0, 0, 72, 72); return c; }
function fitaGente(f, todos = true) { return ui.fita([...(todos ? [{ id: -1, n: 'Todos', ic: 'users' }] : []), ...A.an.gente.l.map((g, i) => ({ id: i, n: 'Pessoa ' + (i + 1), c: carinha(g) }))], A.quem, v => f(+v), 'quem'); }
function rotulo() { const b = $('#pessoa'); if (!b) return; const g = escolhida(); b.replaceChildren(g ? carinha(g) : ico('users'), g ? `Só a pessoa ${A.quem + 1}` : varias() ? 'Todos' : 'Escolher pessoa'); b.setAttribute('aria-label', g ? `Editando só a pessoa ${A.quem + 1}. Trocar` : 'Escolher quem editar'); }
// faixa no topo da ferramenta
function barraQuem(s) {
  s.quem?.remove(); s.quem = null; const t = s.t; if (!t.so && !t.gente) return; let e;
  if (varias()) { e = fitaGente(v => { trocaQuem(s, v); }, !t.um); s.fitaQuem = e; } else if (!A.an.gente && t.so) e = ui.botoes(['Editar só uma pessoa', async () => { const G = await mascaras(); if (A.s !== s) return; if (!G) return; if (G.l.length < 2) { aviso(G.l.length ? 'Só encontrei uma pessoa. Se há mais, feche e use “Escolher pessoa” para marcar com o dedo.' : 'Não encontrei pessoas. Feche e use “Escolher pessoa” para marcar com o dedo.', 5000); return; } barraQuem(s); aviso('Toque na pessoa que você quer editar.'); }, 'users']); else return; s.quem = e; s.P.prepend(e);
}
async function trocaQuem(s, v) {
  if (v === A.quem || A.s !== s) return; const antes = A.quem; await escolhe(v); if (A.s !== s) return; s.fitaQuem?.marca(A.quem); if (A.quem === antes) return; s.troca?.(); if (s.t.so) { re(); return; }
  // corpo e rosto têm preparo próprio de cada pessoa: guarda o que já foi feito e reabre
  const novo = A.quem; if (s.mexeu && antes >= 0) { A.quem = antes; await confirma(); await escolhe(novo); } else fecha(); abre(s.t.id);
}

T.reg({
  id: 'pessoa', nome: 'Quem editar', ic: 'users', async abre(s) {
    s.usou = false; const ini = A.quem; const G = await mascaras() || (A.an.gente = { l: [] }); if (A.s !== s) return; if (A.quem >= 0 && !G.l[A.quem]) A.quem = -1; let pm = null, novo = false; const box = el('div', { style: 'display:grid;gap:8px' }), nota = ui.nota(''); s.sai = () => { if (!s.final) A.quem = ini; rotulo(); };
    s.pinta = () => { const x = poe(s.B), g = pm ? { m: pm.c } : escolhida(); if (!g?.m) return; const c = cv(s.W / 2, s.H / 2), y = cx2(c); y.fillStyle = 'rgba(8,10,14,.62)'; y.fillRect(0, 0, c.width, c.height); y.globalCompositeOperation = 'destination-out'; y.drawImage(g.m, 0, 0, c.width, c.height); x.drawImage(c, 0, 0, s.W, s.H); };
    const fixa = () => { if (!pm) return; const m = copia(pm.c), vazio = pm.vazio, U = A.an.partes; pm = null; s.pincel = null; s.pilha.length = 0; if (vazio) return; if (U?.achou) { const x = cx2(m); x.globalCompositeOperation = 'destination-in'; x.drawImage(U.pessoa, 0, 0, m.width, m.height); } const a = alfa(m, 100, 100); let X = 0, Y = 0, n = 0, topo = 100; for (let i = 0; i < 1e4; i++) if (a[i] > 90) { X += i % 100; Y += i / 100 | 0; n++; topo = Math.min(topo, i / 100 | 0); } if (n < 4) { aviso('Essa marcação ficou pequena demais.'); return; }
      let g = novo ? { f: -1, p: -1 } : G.l[A.quem]; g.m = m; g.pt = null; g.c = [X / n / 100, (topo + 8) / 100]; if (novo) A.quem = G.l.push(g) - 1; for (const o of G.l) if (o !== g && o.m) { const c = copia(o.m), x = cx2(c); x.globalCompositeOperation = 'destination-out'; x.drawImage(m, 0, 0, c.width, c.height); o.m = c; o.pt = null; }
      const livre = (k, L, i0) => { if (g[k] >= 0 || !L) return; const i = L.findIndex((r, i) => !G.l.some(o => o[k] === i) && quemEsta(...r[i0]) === A.quem); if (i >= 0) g[k] = i; }; livre('f', A.an.rosto, 1); livre('p', A.an.poses, 0); novo = false; };
    const pinta_ = n => { novo = n; pm = pincelMasc(s, { base: n ? null : G.l[A.quem].m, tam: 40, dur: 60, pinta: 'É esta pessoa', apaga: 'Não é' }); s.pincel.on = true; most(); re(); };
    const most = () => { const g = escolhida(); if (pm) { nota.textContent = novo ? 'Pinte por cima da pessoa. Não precisa ser perfeito.' : 'Pinte o que faltou ou apague o que sobrou.'; box.replaceChildren(pm.ui, ui.botoes(['Pronto', () => { fixa(); most(); re(); }, 'check', 'forte'])); return; }
      nota.textContent = !G.l.length ? 'Não encontrei ninguém sozinho. Marque a pessoa com o dedo.' : g ? `As próximas edições valem só para a pessoa ${A.quem + 1}.` : 'Toque em quem você quer editar, na foto ou aqui embaixo.'; box.replaceChildren(G.l.length ? fitaGente(async v => { await escolhe(v); most(); re(); }) : '', ui.botoes(g && ['Corrigir com o dedo', () => pinta_(false), 'brush'], ['Marcar outra pessoa', () => pinta_(true), 'plus'])); };
    s.toque = async (x, y) => { if (pm) return; const k = quemEsta(x, y); if (k >= 0) { await escolhe(k); most(); re(); } }; s.antes = () => { fixa(); }; s.P.append(nota, box); most();
  }
});
