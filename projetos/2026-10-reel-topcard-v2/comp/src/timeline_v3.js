(function () {
  const WORDS = {{WORDS}};
  const VD = {{VDUR}};
  const tl = gsap.timeline({ paused: true });
  const P = (s) => document.querySelector(s);
  const norm = (w) => w.toLowerCase().replace(/[.,!?…]+$/g, "");
  // âncora: início da 1ª ocorrência de `w` a partir de `after` (s) — os tempos seguem a fala, não números fixos
  const find = (w, after) => { const x = WORDS.find((k) => k.s >= after - 0.001 && norm(k.w).split(" ").includes(w)); if (!x) throw new Error("âncora " + w); return x; };
  const W = (w, after = 0) => find(w, after).s;
  const E = (w, after = 0) => find(w, after).e;
  const A = {};
  A.meu = W("meu"); A.top = W("topcard"); A.n23 = W("23"); A.nen = W("nenhuma"); A.ind = W("individual"); A.todas = W("todas");
  A.sabe1 = W("sabe", A.todas); A.prova = W("prova"); A.gostou = W("gostou"); A.mirror = W("você", A.prova + 0.5);
  A.fala = W("fala", A.gostou); A.ela2 = W("ela", W("vem"));
  A.lim = W("limite"); A.din = W("dinheiro"); A.prz = W("prazo"); A.porque = W("porque", A.prz);
  A.eai = W("e", W("vende")); A.seu = W("seu"); A.vaipassar = W("vai", W("ou")); A.mas = W("mas", W("vendeu"));
  A.outro = W("outro"); A.esse = W("esse"); A.marca = W("marca"); A.aprazo = W("prazo", W("vendeu", A.marca));
  A.quem = W("quem"); A.limite2 = W("limite", A.quem); A.ela3 = W("ela", W("mesmo")); A.evoce = W("e", W("pagar"));
  A.dia = W("dia"); A.dev = W("devendo"); A.comp = W("compra", A.dev); A.sumiu = W("sumiu"); A.esabe = W("e", A.sumiu + 0.3);
  A.dez = W("10"); A.essaH = W("essa", A.dez); A.agora = W("agora", A.essaH); A.mao = E("mão"); A.ela4 = W("ela", A.mao);
  A.pedido = W("pedido"); A.cartao = W("cartão", A.pedido); A.essaF = W("essa", W("pegar")); A.outro2 = W("outro", A.essaF);
  A.final2 = W("final", A.essaF); A.se = W("se", A.final2); A.pode = W("pode", W("custo"));
  window.__A = A;

  // ---------- LEGENDAS ----------
  const HIDE = [[0, A.meu - 0.05], [A.nen - 0.4, A.ind + 0.6], [A.porque, A.eai - 0.05], [A.outro - 0.3, A.marca - 1.5],
                [A.ela3 - 0.05, A.evoce - 0.05], [A.agora - 0.15, A.mao + 0.2], [A.ela4 - 0.05, A.essaF - 0.05], [VD, 999]];
  const KEY = new Set(["história", "topcard", "individual", "todas", "gostou", "separar", "prazo", "sacola", "final", "marca", "segurança",
                       "dia", "devendo", "sumiu", "noite", "tamanho", "acabou", "novidade", "custo", "chamar"]);
  const hidden = (t) => HIDE.some(([a, b]) => t >= a - 0.01 && t < b);
  const clean = (w) => w.replace(/[.,!?…]+$/g, "");
  const chunks = []; let cur = null;
  WORDS.forEach((w, i) => {
    if (hidden(w.s)) { cur = null; return; }
    const prev = WORDS[i - 1];
    const brk = !cur || cur.words.length >= 3 || /[,.?!]$/.test(prev ? prev.w : "") || (prev && w.s - prev.e > 0.35);
    if (brk) { cur = { words: [] }; chunks.push(cur); }
    cur.words.push(w);
  });
  for (let i = 0; i < chunks.length - 1; i++) {
    const c = chunks[i], n = chunks[i + 1];
    const endsSentence = /[.?!…]$/.test(c.words[c.words.length - 1].w);
    if (!endsSentence && n.words[0].s - c.words[0].s < 0.5 && c.words.length + n.words.length <= 4 && !HIDE.some(([h]) => h > c.words[0].s && h <= n.words[0].s)) {
      c.words = c.words.concat(n.words); chunks.splice(i + 1, 1); i--;
    }
  }
  for (let i = 1; i < chunks.length; i++) {
    const p = chunks[i - 1], c = chunks[i], n = chunks[i + 1];
    const short = n && n.words[0].s - c.words[0].s < 0.5;
    if (short && /[.?!…]$/.test(c.words[c.words.length - 1].w) && !/[.?!…]$/.test(p.words[p.words.length - 1].w) &&
        p.words.length + c.words.length <= 4 && c.words[0].s - p.words[p.words.length - 1].e < 0.35) {
      p.words = p.words.concat(c.words); chunks.splice(i, 1); i--;
    }
  }
  const capsEl = P("#caps");
  chunks.forEach((c, ci) => {
    const el = document.createElement("div"); el.className = "chunk";
    c.words.forEach((w) => { const s = document.createElement("span"); const t = clean(w.w);
      s.className = "cw" + (KEY.has(t.toLowerCase()) ? " k" : ""); s.textContent = t; el.appendChild(s); });
    capsEl.appendChild(el);
    const start = c.words[0].s, nxt = chunks[ci + 1];
    let end = c.words[c.words.length - 1].e + 0.5;
    if (nxt && nxt.words[0].s < end + 0.6) end = nxt.words[0].s;
    const hz = HIDE.find(([a]) => a > start); if (hz && end > hz[0]) end = hz[0];
    const tIn = Math.max(0, start - 0.04);
    const dIn = Math.max(0.06, Math.min(0.2, (end - tIn) * 0.4));
    const tOut = Math.max(tIn + dIn, end - 0.12);
    const dOut = Math.max(0.04, Math.min(0.1, end - tOut));
    tl.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: dIn, ease: "power2.out", immediateRender: false }, tIn);
    tl.fromTo(el, { opacity: 1, y: 0 }, { opacity: 0, y: -8, duration: dOut, ease: "power1.in", immediateRender: false }, tOut);
  });

  // ---------- helpers ----------
  const scene = (sel, t0, t1) => { tl.set(sel, { opacity: 1 }, t0); if (t1) tl.set(sel, { opacity: 0 }, t1); };
  const rise = (sel, t, d = 0.3) => tl.fromTo(sel, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: d, ease: "power3.out", immediateRender: false }, t);
  const pop = (sel, t0, t1, s = 1.6) => { tl.fromTo(sel, { opacity: 0, y: -24, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: `back.out(${s})`, immediateRender: false }, t0);
    if (t1) tl.to(sel, { opacity: 0, y: -16, duration: 0.16, ease: "power2.in" }, t1 - 0.16); };
  const out = (sel, t) => tl.set(sel, { opacity: 0 }, t);
  const plate = (id, t0, t1, a, b, c) => {
    scene("#plate", t0, t1); scene(id, t0, t1);
    tl.fromTo(id + " .block", { scale: 1.07 }, { scale: 1, duration: 0.32, ease: "power2.out", immediateRender: false }, t0);
    tl.fromTo(id + " .block", { scale: 1 }, { scale: 1.035, duration: t1 - t0 - 0.32, ease: "none", immediateRender: false }, t0 + 0.32);
    rise(a, t0, 0.24); rise(b, t0 + 0.3); tl.fromTo(c, { opacity: 0, x: -1080 }, { opacity: 1, x: 0, duration: 0.24, ease: "power3.out", immediateRender: false }, t0 + 0.75);
  };

  // ---------- CÂMERA: punch-in nas pausas reais da fala (onde há corte), alternando aberto/fechado ----------
  const NOZOOM = [[A.outro - 0.6, A.marca], [A.agora - 0.4, A.mao + 0.3], [A.ela4 - 0.1, A.essaF], [A.porque, A.eai], [A.ela3, A.evoce]];
  tl.fromTo(".zoom", { scale: 1 }, { scale: 1.06, duration: A.meu - 0.1, ease: "none", immediateRender: false }, 0);
  let alt = 0, last = -9;
  WORDS.forEach((w, i) => {
    if (!i || w.s - WORDS[i - 1].e < 0.18 || w.s - last < 1.2) return;
    if (NOZOOM.some(([a, b]) => w.s > a && w.s < b)) return;
    const S = alt++ % 2 ? 1.12 : 1.0;
    tl.fromTo(".zoom", { scale: S * 1.07 }, { scale: S, duration: 0.32, ease: "power2.out", immediateRender: false }, w.s - 0.05);
    last = w.s;
  });
  tl.set(".zoom", { scale: 1 }, A.outro - 0.6);
  tl.set(".zoom", { scale: 1 }, A.agora - 0.4);
  tl.set(".zoom", { transformOrigin: "820px 1260px" }, A.esse - 0.25);
  tl.fromTo(".zoom", { scale: 1, y: 0 }, { scale: 1.35, y: -120, duration: 0.4, ease: "power3.out", immediateRender: false }, A.esse - 0.25);
  tl.to(".zoom", { scale: 1, y: 0, duration: 0.4, ease: "power3.inOut" }, A.esse + 1.05);
  tl.set(".zoom", { transformOrigin: "600px 860px" }, A.marca - 0.1);

  function split(t0, t1) {
    tl.set(".zoom", { scale: 1 }, t0);
    tl.fromTo(".cam", { scale: 1, y: 0, clipPath: "inset(0px round 0px)" },
      { scale: 0.5, y: 420, clipPath: "inset(0px round 72px)", duration: 0.55, ease: "power3.inOut", immediateRender: false }, t0);
    tl.fromTo("#camShadow", { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, t0 + 0.3);
    tl.set(".cam", { scale: 1, y: 0, clipPath: "inset(0px round 0px)" }, t1);
    tl.set("#camShadow", { opacity: 0 }, t1);
  }

  // ---------- COR ----------
  tl.fromTo("#dim", { opacity: 0 }, { opacity: 0.38, duration: 0.25, immediateRender: false }, A.nen - 0.35); tl.set("#dim", { opacity: 0 }, A.ind + 0.6);
  tl.set("#desat", { opacity: 0.38 }, A.eai - 0.08); tl.set("#dim", { opacity: 0.06 }, A.eai - 0.08);
  tl.set("#desat", { opacity: 0 }, A.mas - 0.08); tl.set("#dim", { opacity: 0 }, A.mas - 0.08);

  // ---------- CENAS ----------
  const hk = ["uma", "história", "que", "você", "já", "sabe"].map((w) => W(w));
  hk.forEach((t, i) => tl.fromTo(`#hook span:nth-child(${i + 1})`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out", immediateRender: false }, i ? t - 0.04 : 0));
  tl.set("#hook span:nth-child(1)", { opacity: 1 }, 0);
  tl.to("#hook", { opacity: 0, duration: 0.14 }, A.meu - 0.16);
  tl.fromTo("#tcCorner", { opacity: 0, rotationY: -540, scale: 0.6, transformPerspective: 1200 },
    { opacity: 1, rotationY: 0, scale: 1, duration: 0.9, ease: "power3.out", immediateRender: false }, A.top - 0.06);
  tl.to("#tcCorner", { rotationY: 14, duration: 1.0, ease: "sine.inOut" }, A.top + 0.84);
  tl.to("#tcCorner", { opacity: 0, scale: 0.85, duration: 0.18 }, A.n23 - 0.2);
  tl.fromTo("#n23", { opacity: 0, rotationY: -75, x: 80, transformPerspective: 1000 }, { opacity: 1, rotationY: -12, x: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, A.n23 - 0.04);
  tl.to("#n23", { rotationY: 8, duration: 1.0, ease: "sine.inOut" }, A.n23 + 0.46);
  out("#n23", W("e", A.n23) - 0.05);
  tl.fromTo("#nen", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, A.nen - 0.04);
  tl.fromTo("#nen .b", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(1.6)", immediateRender: false }, A.ind - 0.15);
  out("#nen", A.ind + 0.6);
  ["#ch1", "#ch2", "#ch3", "#ch4", "#ch5"].forEach((s, i) => pop(s, A.todas - 0.5 + i * 0.09, A.sabe1 - 0.05, 1.8));
  tl.fromTo("#mGlint", { opacity: 0, scale: 0.3, rotation: -40 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.35, ease: "back.out(2)", immediateRender: false }, A.gostou - 0.04);
  out("#mGlint", A.gostou + 0.6);
  tl.set("#bub .bx", { scaleX: 0 }, A.fala - 0.2);
  tl.fromTo("#bub", { opacity: 0, scale: 0.7, rotationX: 18, transformPerspective: 1400 }, { opacity: 1, scale: 1, rotationX: 0, duration: 0.42, ease: "back.out(1.5)", immediateRender: false }, A.fala);
  out("#bub", A.ela2 - 0.05);
  [["#x1", A.lim], ["#x2", A.din], ["#x3", A.prz]].forEach(([s, t]) => {
    pop(s, t - 0.3, A.porque, 1.6);
    tl.fromTo(s + " .sl", { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: "power2.out", immediateRender: false }, t + 0.12);
  });
  plate("#scP", A.porque, A.eai - 0.05, "#pS", "#pB", "#pC");
  pop("#cal", A.seu - 0.04, A.vaipassar - 0.3, 1.5);
  ["#pg1", "#pg2", "#pg3", "#pg4"].forEach((s, i) => tl.fromTo(s, { rotationX: 0 }, { rotationX: 110, duration: 0.22, ease: "power2.in", immediateRender: false }, A.seu + 0.3 + i * 0.22));
  tl.fromTo("#bwOF", { opacity: 0, scale: 1.14, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.34, ease: "power3.out", immediateRender: false }, A.outro - 0.12);
  out("#bwOF", A.esse - 0.25); out("#pcam", A.esse - 0.25);
  tl.fromTo("#seal", { opacity: 0, scale: 0.4, rotation: -12 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.42, ease: "back.out(2)", immediateRender: false }, A.aprazo - 0.04);
  out("#seal", A.quem - 0.05);
  pop("#lim", A.quem + 0.2, A.ela3 - 0.05, 1.4);
  tl.fromTo("#limF", { scaleX: 0 }, { scaleX: 0.82, duration: 0.9, ease: "power3.out", immediateRender: false }, A.limite2);
  plate("#scH", A.ela3 - 0.05, A.evoce - 0.05, "#hS", "#hB", "#hC");
  pop("#d1", A.dia - 0.04, A.esabe - 0.05); pop("#d2", A.dev - 0.04, A.esabe - 0.05); pop("#d3", A.comp - 0.04, A.esabe - 0.05); pop("#d4", A.sumiu - 0.04, A.esabe - 0.05);
  pop("#clk", A.dez - 0.04, A.essaH - 0.05, 1.8);
  // celular sobre a palma: rastreio medido no bruto (tempos relativos ao "Agora" da tomada)
  const R = 1.07 / 1.05, a0 = A.agora;
  const PALM = [[-0.14, 280, 1500], [0.06, 260, 1500], [0.26, 220, 1435], [0.66, 220, 1440], [1.06, 230, 1450], [1.46, 230, 1440],
                [1.66, 210, 1480], [2.26, 225, 1480], [2.46, 225, 1480]].map(([d, x, y]) => [a0 + d * R, x, y]);
  tl.set("#palmPh", { x: PALM[0][1] - 125, y: PALM[0][2] - 590 }, a0 - 0.4); tl.set("#palmGlow", { x: PALM[0][1], y: PALM[0][2] - 40 }, a0 - 0.4);
  for (let i = 1; i < PALM.length; i++) {
    const [t, x, y] = PALM[i], d = t - PALM[i - 1][0];
    tl.to("#palmPh", { x: x - 125, y: y - 590, duration: d, ease: "sine.inOut" }, PALM[i - 1][0]);
    tl.to("#palmGlow", { x: x, y: y - 40, duration: d, ease: "sine.inOut" }, PALM[i - 1][0]);
  }
  tl.fromTo("#palmPh", { opacity: 0, scale: 0.2, rotation: -8 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, a0);
  tl.fromTo("#palmGlow", { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, a0 - 0.04);
  tl.to("#palmPh", { rotation: 3, duration: 2.0, ease: "sine.inOut" }, a0 + 0.5);
  tl.fromTo("#pphImg", { y: 0 }, { y: -110, duration: 2.2, ease: "sine.inOut", immediateRender: false }, a0 + 0.26);
  tl.to(["#palmPh", "#palmGlow"], { opacity: 0, scale: 0.6, duration: 0.15, ease: "power2.in" }, PALM[PALM.length - 1][0]);
  split(A.ela4 - 0.05, A.essaF - 0.05);
  tl.fromTo("#ph", { opacity: 0, y: 160, rotationY: 28, rotationX: 10 }, { opacity: 1, y: 0, rotationY: 12, rotationX: 4, duration: 0.6, ease: "power3.out", immediateRender: false }, A.ela4 + 0.07);
  tl.to("#ph", { rotationY: -10, duration: 4.4, ease: "sine.inOut" }, A.ela4 + 0.7);
  tl.fromTo("#phImg", { y: 0 }, { y: -160, duration: 4.4, ease: "sine.inOut", immediateRender: false }, A.ela4 + 0.7);
  tl.fromTo("#notif", { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.4)", immediateRender: false }, A.pedido - 0.04);
  tl.to("#notif", { opacity: 0, y: -40, duration: 0.2 }, A.cartao + 0.6);
  tl.fromTo("#miniCard", { opacity: 0, x: 120, rotation: 14 }, { opacity: 1, x: 0, rotation: -6, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, A.cartao - 0.04);
  out("#ph", A.essaF - 0.05); out("#miniCard", A.essaF - 0.05);
  tl.set("#bub .bx", { scaleX: 0 }, A.essaF - 0.06); tl.set("#chk", { opacity: 0 }, A.essaF - 0.06);
  tl.fromTo("#bub", { opacity: 0, scale: 0.7, rotationX: 18, transformPerspective: 1400 }, { opacity: 1, scale: 1, rotationX: 0, duration: 0.42, ease: "back.out(1.5)", immediateRender: false }, A.essaF);
  tl.fromTo("#bub .bx", { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: "power2.out", stagger: 0.16, immediateRender: false }, A.outro2 - 0.3);
  tl.fromTo("#chk", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.36, ease: "back.out(2.2)", immediateRender: false }, A.final2);
  out("#bub", A.se - 0.05);
  pop("#cta", A.pode - 0.04, VD, 1.6);
  scene("#plate", VD); scene("#scEnd", VD);
  tl.fromTo("#tcEnd", { opacity: 0, rotationY: -540, scale: 0.6 }, { opacity: 1, rotationY: 0, scale: 1, duration: 1.0, ease: "power3.out", immediateRender: false }, VD + 0.02);
  tl.to("#tcEnd", { rotationY: 10, duration: 1.0, ease: "sine.inOut" }, VD + 1.02);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
