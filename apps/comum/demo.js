// Personagem ilustrado de exemplo, com pontos e máscaras conhecidos (funciona sem baixar IA).
const LM = {
  oval: [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109],
  olhoD: [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7], olhoE: [263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249],
  sobD: [70, 63, 105, 66, 107, 55, 65, 52, 53, 46], sobE: [300, 293, 334, 296, 336, 285, 295, 282, 283, 276],
  labio: [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185], boca: [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 415, 310, 311, 312, 13, 82, 81, 80, 191]
};
function curva(x, p, fecha = true) { const n = p.length; x.beginPath(); if (fecha) { let a = [(p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2]; x.moveTo(...a); for (let i = 0; i < n; i++) { const b = p[(i + 1) % n]; x.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + b[0]) / 2, (p[i][1] + b[1]) / 2); } x.closePath(); } else { x.moveTo(...p[0]); for (let i = 1; i < n - 1; i++)x.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); x.lineTo(...p[n - 1]); } }
function rostoDemo() {
  const R = Array.from({ length: 478 }, () => [0, 0]), arco = (l, cx, cy, a, b, s) => l.forEach((k, i) => { const t = i / l.length * Math.PI * 2; R[k] = [cx - s * Math.cos(t) * a, cy - Math.sin(t) * b]; });
  LM.oval.forEach((k, i) => { const t = i / 36 * Math.PI * 2, y = -Math.cos(t); R[k] = [Math.sin(t) * (y > 0 ? 1 - .2 * y * y : 1), y]; });
  arco(LM.olhoD, -.42, -.1, .2, .085, 1); arco(LM.olhoE, .42, -.1, .2, .085, -1);
  LM.sobD.forEach((k, i) => R[k] = i < 5 ? [-.68 + i * .11, -.3 - Math.sin((i + 1) / 5 * 2.4) * .06] : [-.24 - (i - 5) * .11, -.265 - Math.sin((9 - i + 1) / 5 * 2.4) * .055]); LM.sobE.forEach((k, i) => { const q = R[LM.sobD[i]]; R[k] = [-q[0], q[1]]; });
  const bo = (l, w, hb, ht, cy) => l.forEach((k, i) => { if (i <= 10) { const u = i / 5 - 1; R[k] = [u * w, cy + (1 - u * u) * hb]; } else { const u = 1 - (i - 10) / 5; R[k] = [u * w, cy - (1 - u * u) * ht * (i === 15 ? .82 : 1)]; } }); bo(LM.labio, .33, .15, .1, .52); bo(LM.boca, .26, .035, .012, .525);
  Object.assign(R, { 1: [0, .2], 4: [0, .2], 5: [0, .12], 195: [0, .04], 197: [0, -.04], 6: [0, -.12], 129: [-.17, .24], 358: [.17, .24], 98: [-.11, .28], 327: [.11, .28], 50: [-.58, .2], 280: [.58, .2], 205: [-.47, .3], 425: [.47, .3], 117: [-.44, .06], 346: [.44, .06], 468: [-.42, -.1], 473: [.42, -.1], 469: [-.35, -.1], 474: [.49, -.1], 168: [0, -.2], 9: [0, -.35], 151: [0, -.6] });
  return R;
}
const DEMO = (() => {
  const F = { cx: 600, cy: 338, w: 76, h: 100 }, r = rostoDemo().map(([x, y]) => [F.cx + x * F.w, F.cy + y * F.h]);
  const P = { ombroD: [492, 540], ombroE: [708, 540], cotD: [452, 716], cotE: [752, 712], punD: [470, 870], punE: [790, 852], quaD: [540, 860], quaE: [660, 860], joD: [528, 1130], joE: [680, 1128], torD: [520, 1392], torE: [700, 1390] };
  const pose = Array.from({ length: 33 }, () => [600, 340]); Object.assign(pose, { 0: r[1], 7: [676, 330], 8: [524, 330], 11: P.ombroE, 12: P.ombroD, 13: P.cotE, 14: P.cotD, 15: P.punE, 16: P.punD, 23: P.quaE, 24: P.quaD, 25: P.joE, 26: P.joD, 27: P.torE, 28: P.torD });
  function cena(x, W, H, modo) { // modo: 0 colorido, 'pele','cabelo','roupa','pessoa'
    const on = k => !modo || modo === k || modo === 'pessoa', C = (k, c) => { x.fillStyle = x.strokeStyle = modo ? (on(k) ? '#fff' : 'rgba(0,0,0,0)') : c; return on(k); }, G = (a, b, x0, y0, x1, y1) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
    // apaga o que está por baixo na máscara quando outra parte cobre
    const pinta = (k, c, f) => { if (modo && !on(k)) { x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = x.strokeStyle = '#000'; f(); x.restore(); } else { C(k, c); f(); } };
    const osso = (pts, ls) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], p = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(p), ny = Math.cos(p); x.beginPath(); x.moveTo(a[0] + nx * ls[i], a[1] + ny * ls[i]); x.lineTo(b[0] + nx * ls[i + 1], b[1] + ny * ls[i + 1]); x.lineTo(b[0] - nx * ls[i + 1], b[1] - ny * ls[i + 1]); x.lineTo(a[0] - nx * ls[i], a[1] - ny * ls[i]); x.fill(); x.beginPath(); x.arc(a[0], a[1], ls[i], 0, 7); x.arc(b[0], b[1], ls[i + 1], 0, 7); x.fill(); } };
    if (!modo) {
      x.fillStyle = G('#8fcbe0', '#f6dcc0', 0, 0, 0, 1000); x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(940, 250, 92, 0, 7); x.fill();
      x.fillStyle = '#e9b79a'; x.beginPath(); x.moveTo(0, 900); x.quadraticCurveTo(260, 640, 520, 860); x.quadraticCurveTo(800, 700, 1200, 880); x.lineTo(1200, 1100); x.lineTo(0, 1100); x.fill();
      x.fillStyle = '#4f9aa3'; x.fillRect(0, 930, W, 250); x.fillStyle = '#7cbcc0'; for (let i = 0; i < 16; i++)x.fillRect((i * 211) % 1100, 950 + i * 13, 90 + (i * 37) % 120, 4);
      x.fillStyle = G('#efcf9c', '#d9a970', 0, 1150, 0, 1600); x.fillRect(0, 1160, W, 440);
      // guarda-sol e bola (alvos para o apagador)
      x.strokeStyle = '#7a4b33'; x.lineWidth = 12; x.beginPath(); x.moveTo(1010, 1330); x.lineTo(990, 860); x.stroke(); x.fillStyle = '#d2453d'; x.beginPath(); x.moveTo(810, 900); x.quadraticCurveTo(990, 720, 1170, 900); x.fill(); x.fillStyle = '#fbeedd'; x.beginPath(); x.moveTo(930, 900); x.quadraticCurveTo(990, 740, 1050, 900); x.fill();
      x.fillStyle = '#fbeedd'; x.beginPath(); x.arc(230, 1370, 66, 0, 7); x.fill(); x.fillStyle = '#e8803f'; x.beginPath(); x.arc(230, 1370, 66, -.9, .5); x.lineTo(230, 1370); x.fill(); x.beginPath(); x.arc(230, 1370, 66, 2.1, 3.5); x.lineTo(230, 1370); x.fill();
      x.fillStyle = 'rgba(110,60,30,.28)'; x.beginPath(); x.ellipse(640, 1482, 250, 26, 0, 0, 7); x.fill();
    }
    const pe = '#c98a62', somb = '#b07149', cab = '#3a221c';
    pinta('cabelo', cab, () => { curva(x, [[600, 206], [700, 232], [722, 330], [716, 450], [742, 560], [676, 588], [600, 560], [524, 588], [458, 560], [484, 450], [478, 330], [500, 232]]); x.fill(); });
    pinta('pele', pe, () => { osso([P.quaD, P.joD, P.torD], [66, 42, 25]); osso([P.quaE, P.joE, P.torE], [66, 42, 25]); osso([P.ombroD, P.cotD, P.punD], [35, 27, 19]); osso([P.ombroE, P.cotE, P.punE], [35, 27, 19]); osso([[600, 420], [600, 520]], [36, 46]); for (const [a, b] of [[466, 902], [800, 882]]) { x.beginPath(); x.ellipse(a, b, 21, 36, a < 600 ? .1 : -.25, 0, 7); x.fill(); } });
    pinta('roupa', '#f4f1ea', () => { for (const [a, b, s] of [[506, 1436, -1], [716, 1434, 1]]) { x.beginPath(); x.moveTo(a - 30, b - 44); x.lineTo(a + 32, b - 44); x.quadraticCurveTo(a + 40 + s * 18, b + 16, a + 40 + s * 22, b + 40); x.lineTo(a - 40 + s * 22, b + 40); x.quadraticCurveTo(a - 40, b, a - 30, b - 44); x.fill(); } });
    pinta('roupa', '#2c5a63', () => { curva(x, [[516, 800], [684, 800], [724, 880], [740, 1010], [628, 1016], [602, 930], [576, 1016], [464, 1010], [476, 880]]); x.fill(); });
    pinta('roupa', '#e8674a', () => { curva(x, [[540, 494], [600, 536], [660, 494], [724, 510], [776, 640], [706, 664], [690, 640], [676, 740], [692, 846], [600, 862], [508, 846], [524, 740], [510, 640], [494, 664], [424, 640], [476, 510]]); x.fill(); });
    if (!modo) { x.strokeStyle = 'rgba(90,20,20,.22)'; x.lineWidth = 7; x.lineCap = 'round'; for (const p of [[[690, 640], [676, 740], [688, 830]], [[510, 640], [524, 740], [512, 830]], [[560, 760], [600, 775], [650, 758]]]) { curva(x, p, false); x.stroke(); } x.fillStyle = 'rgba(80,40,20,.18)'; x.beginPath(); x.ellipse(600, 452, 40, 22, 0, 0, 7); x.fill(); }
    pinta('pele', pe, () => { curva(x, LM.oval.map(i => r[i])); x.fill(); for (const e of [523, 677]) { x.beginPath(); x.ellipse(e, 336, 12, 21, 0, 0, 7); x.fill(); } });
    if (!modo) {
      const el = (i, a, b, c, rot = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(r[i][0], r[i][1], a, b, rot, 0, 7); x.fill(); };
      el(50, 15, 10, 'rgba(214,110,84,.35)'); el(280, 15, 10, 'rgba(214,110,84,.35)'); el(117, 15, 5, 'rgba(110,60,60,.3)'); el(346, 15, 5, 'rgba(110,60,60,.3)');
      for (const [a, b, c] of [[566, 404, 3.4], [640, 382, 2.8], [580, 268, 3], [628, 420, 2.4]]) { x.fillStyle = '#9d4f3c'; x.beginPath(); x.arc(a, b, c, 0, 7); x.fill(); }
      for (const [l, q] of [[LM.olhoD, 468], [LM.olhoE, 473]]) { const p = l.map(i => r[i]); x.save(); curva(x, p); x.fillStyle = '#f3ebe3'; x.fill(); x.clip(); el(q, 7, 7.5, '#6a4527'); el(q, 3.2, 3.4, '#1d120c'); x.fillStyle = '#fff'; x.beginPath(); x.arc(r[q][0] + 2.4, r[q][1] - 2.6, 1.5, 0, 7); x.fill(); x.restore(); x.strokeStyle = '#33201a'; x.lineWidth = 2.6; curva(x, p.slice(0, 9), false); x.stroke(); }
      x.fillStyle = '#442a20'; for (const l of [LM.sobD, LM.sobE]) { curva(x, l.map(i => r[i])); x.fill(); }
      x.strokeStyle = somb; x.lineWidth = 3; x.lineCap = 'round'; curva(x, [[596, 330], [592, 354], [588, 362], [600, 368], [612, 362]], false); x.stroke();
      curva(x, LM.labio.map(i => r[i])); x.fillStyle = '#b65f50'; x.fill(); curva(x, LM.boca.map(i => r[i])); x.fillStyle = '#e9ddbf'; x.fill();
    }
    pinta('cabelo', cab, () => { curva(x, [[506, 336], [500, 268], [540, 222], [600, 210], [664, 222], [700, 270], [694, 340], [676, 290], [630, 262], [580, 262], [528, 292]]); x.fill(); });
    if (!modo) { x.strokeStyle = 'rgba(160,100,70,.45)'; x.lineWidth = 5; for (const p of [[[540, 240], [600, 222], [660, 244]], [[494, 420], [486, 490], [476, 550]], [[708, 420], [716, 490], [726, 550]]]) { curva(x, p, false); x.stroke(); } }
  }
  return {
    faz(busto) {
      const W = 1200, H = busto ? 1500 : 1600, e = busto ? 2.35 : 1, ox = busto ? 600 - 600 / e : 0, oy = busto ? 130 : 0, T = ([a, b]) => [(a - ox) * e / W, (b - oy) * e / H];
      const f = m => { const c = cv(W, H), x = cx2(c); x.scale(e, e); x.translate(-ox, -oy); cena(x, 1200, 1600, m); return c; }, mm = m => copia(f(m), W / 2, H / 2);
      const pes = mm('pessoa'); return { c: f(0), an: { demo: true, rosto: [r.map(T)], poses: [pose.map(T)], partes: { achou: true, pessoa: pes, cabelo: mm('cabelo'), pele: mm('pele'), roupa: mm('roupa') }, objeto: pes } };
    }
  };
})();
