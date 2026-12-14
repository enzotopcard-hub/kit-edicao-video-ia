import { cena, CANVAS } from "./05-3d.mjs";
export const grupo = "Gerado do zero · 2D animado";

const trilha = (d) => `<audio id="tri" src="assets/batida.wav" data-start="0" data-duration="${d}" data-track-index="8" data-volume="0.7"></audio>`;
const T = " Trilha: batida simples gerada.";

export default [
  {
    id: "g2-rosca", dur: 6, titulo: "Infográfico de rosca",
    desc: "Gráfico de rosca que se desenha fatia por fatia, com a porcentagem contando no meio.",
    fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:#fafaf9}#rs{position:absolute;left:190px;top:470px;width:700px;height:700px}#ct{position:absolute;left:190px;top:470px;width:700px;height:700px;display:flex;flex-direction:column;align-items:center;justify-content:center}#ct b{font-weight:900;font-size:170px;letter-spacing:-.05em;color:#111}#ct span{font-size:40px;color:#6b7280;font-weight:600}#tt{position:absolute;left:80px;top:160px;font-weight:800;font-size:86px;letter-spacing:-.04em;color:#111;line-height:1}#tt small{display:block;font-size:34px;color:#9ca3af;font-weight:600;letter-spacing:0;margin-top:14px}.lg{position:absolute;left:120px;display:flex;align-items:center;gap:20px;font-size:44px;font-weight:600;color:#111;opacity:0}.lg i{width:36px;height:36px;border-radius:10px}`,
    html: `<div id="bg"></div><div id="tt">Para onde vai<br>o tempo<small>dados de exemplo</small></div><svg id="rs" viewBox="0 0 700 700" style="transform:rotate(-90deg)"><circle cx="350" cy="350" r="270" fill="none" stroke="#e7e5e4" stroke-width="90"/><circle id="f1" cx="350" cy="350" r="270" fill="none" stroke="#2563eb" stroke-width="90"/><circle id="f2" cx="350" cy="350" r="270" fill="none" stroke="#f59e0b" stroke-width="90"/><circle id="f3" cx="350" cy="350" r="270" fill="none" stroke="#10b981" stroke-width="90"/></svg><div id="ct"><b id="pc">0%</b><span>gravando</span></div>
      <div class="lg" id="l1" style="top:1300px"><i style="background:#2563eb"></i>Gravar · 55%</div><div class="lg" id="l2" style="top:1380px"><i style="background:#f59e0b"></i>Editar · 30%</div><div class="lg" id="l3" style="top:1460px"><i style="background:#10b981"></i>Publicar · 15%</div>${trilha(6)}`,
    js() {
      var fat = [[0, 55], [55, 85], [85, 100]], o = { p: 0 };
      fat.forEach(function (f, i) { tl.fromTo("#f" + (i + 1), { drawSVG: f[0] + "% " + f[0] + "%" }, { drawSVG: f[0] + "% " + f[1] + "%", duration: 0.7, ease: "power2.inOut" }, 0.5 + i * 0.7); tl.fromTo("#l" + (i + 1), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.3 }, 0.7 + i * 0.7); });
      tl.fromTo(o, { p: 0 }, { p: 55, duration: 0.7, ease: "power2.inOut", onUpdate: function () { document.getElementById("pc").textContent = Math.round(o.p) + "%"; } }, 0.5);
      tl.fromTo("#tt", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4 }, 0.1);
      tl.fromTo("#rs", { scale: 0.85 }, { scale: 1, duration: 0.6, ease: "back.out(1.6)" }, 0.2);
    },
    efeitos: [{ nome: "Infográfico de rosca", de: 0.4, ate: 6, prompt: "Faz um infográfico de rosca: anel cinza de fundo, cada fatia na cor dela se desenhando em sequência (drawSVG, 0,7 s cada), a porcentagem principal contando no centro e a legenda de cada fatia entrando junto. Só com os números que eu passar." + T }],
  },
  {
    id: "g2-rota", dur: 6.5, titulo: "Mapa com rota",
    desc: "Mapa em pontinhos, rota tracejada se desenhando e um marcador viajando de A até B.",
    fundo: "escuro",
    css: `#bg{position:absolute;inset:0;background:#0b1220}#mp{position:absolute;left:0;top:300px;width:1080px;height:1300px}.lb{position:absolute;background:#fff;color:#0b1220;font-weight:700;font-size:40px;padding:10px 24px;border-radius:30px;opacity:0}#tt{position:absolute;left:80px;top:150px;color:#fff;font-weight:800;font-size:90px;letter-spacing:-.04em;line-height:1}#tt span{display:block;font-family:Fraunces;font-style:italic;font-weight:600;color:#38bdf8;font-size:76px}`,
    html: `<div id="bg"></div><div id="tt">Do ponto A<span>ao ponto B</span></div><svg id="mp" viewBox="0 0 1080 1300"><g id="pts" fill="#2f5487"></g><path id="rota" d="M220 1050 C 300 800, 560 900, 600 640 S 820 320, 860 260" fill="none" stroke="#38bdf8" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 22"/><circle cx="220" cy="1050" r="22" fill="#38bdf8"/><circle id="fimp" cx="860" cy="260" r="22" fill="#f43f5e"/><circle id="anel" cx="860" cy="260" r="22" fill="none" stroke="#f43f5e" stroke-width="6"/><g id="mk"><circle r="30" fill="#fff"/><circle r="14" fill="#0b1220"/></g></svg><div class="lb" id="la" style="left:150px;top:1400px">Ponto A</div><div class="lb" id="lb" style="left:760px;top:470px">Ponto B</div>${trilha(6.5)}`,
    js() {
      var g = document.getElementById("pts");
      for (var y = 0; y < 26; y++) for (var x = 0; x < 22; x++) { var nx = x / 22, ny = y / 26; var n = Math.sin(nx * 7.1 + ny * 3.3) + Math.cos(ny * 9.2 - nx * 2.1); if (n > 0.2) { var c = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c.setAttribute("cx", 30 + x * 48); c.setAttribute("cy", 30 + y * 48); c.setAttribute("r", 9); g.appendChild(c); } }
      var p = document.getElementById("rota"), L = p.getTotalLength(), o = { f: 0 };
      tl.fromTo("#pts", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0);
      tl.fromTo("#la", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 0.4);
      tl.fromTo("#rota", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.6, ease: "power1.inOut" }, 0.8);
      tl.fromTo(o, { f: 0 }, { f: 1, duration: 2.6, ease: "power1.inOut", onUpdate: function () { var q = p.getPointAtLength(o.f * L); document.getElementById("mk").setAttribute("transform", "translate(" + q.x + "," + q.y + ")"); } }, 0.8);
      tl.fromTo("#anel", { attr: { r: 22 }, opacity: 1 }, { attr: { r: 90 }, opacity: 0, duration: 0.9, repeat: 2 }, 3.4);
      tl.fromTo("#lb", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 3.4);
      tl.fromTo("#mp", { scale: 1 }, { scale: 1.12, transformOrigin: "80% 20%", duration: D, ease: "sine.inOut" }, 0);
    },
    efeitos: [{ nome: "Mapa com rota", de: 0, ate: 6.5, prompt: "Faz um mapa com rota: fundo escuro com o mapa em pontinhos, rota tracejada azul se desenhando de A até B em 2,6 s com um marcador branco viajando na ponta, ondas de pulso no destino e rótulos em pílula; zoom lento para o destino." + T }],
  },
  {
    id: "g2-vinheta", dur: 5.5, titulo: "Vinheta de canal",
    desc: "Abertura curta de canal: faixas de cor, nome do canal e botão de seguir sendo tocado.",
    css: `.fx{position:absolute;left:-100px;right:-100px;height:420px;transform:rotate(-12deg)}#vn{position:absolute;left:0;right:0;top:760px;text-align:center;font-weight:900;font-size:140px;letter-spacing:-.06em;color:#fff;line-height:.9}#vn span{display:block;overflow:hidden}#vn i{display:block;font-style:normal}#bt{position:absolute;left:300px;top:1200px;width:480px;height:130px;border-radius:65px;background:#ef4444;color:#fff;font-weight:800;font-size:50px;display:grid;place-items:center;opacity:0}#bt.ok{background:#27272a}#cur{position:absolute;left:640px;top:1280px;width:70px;height:70px;opacity:0}`,
    html: `<div style="position:absolute;inset:0;background:#18181b"></div><div class="fx" id="x1" style="top:300px;background:#facc15"></div><div class="fx" id="x2" style="top:700px;background:#ef4444"></div><div class="fx" id="x3" style="top:1100px;background:#3b82f6"></div><div id="vn"><span><i id="n1">NOME DO</i></span><span><i id="n2">CANAL</i></span></div><div id="bt"><span id="btt">Seguir</span></div><svg id="cur" viewBox="0 0 24 24"><path d="M4 2l16 10-7 1.5L9.5 21z" fill="#fff" stroke="#111" stroke-width="1.5"/></svg>${trilha(5.5)}`,
    js() {
      ["#x1", "#x2", "#x3"].forEach(function (s, i) { tl.fromTo(s, { xPercent: i % 2 ? 120 : -120 }, { xPercent: 0, duration: 0.45, ease: "power4.out" }, i * 0.12); tl.to(s, { xPercent: i % 2 ? -120 : 120, duration: 0.45, ease: "power4.in" }, 1.0 + i * 0.08); });
      tl.fromTo("#n1", { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "power4.out" }, 1.3);
      tl.fromTo("#n2", { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "power4.out" }, 1.42);
      tl.fromTo("#bt", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, 2.1);
      tl.fromTo("#cur", { opacity: 0, x: 200, y: 200 }, { opacity: 1, x: 0, y: 0, duration: 0.5, ease: "power2.out" }, 2.6);
      tl.to("#bt", { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1 }, 3.2);
      tl.set("#btt", { textContent: "Seguindo" }, 3.3);
      tl.set("#bt", { className: "ok" }, 3.3);
    },
    efeitos: [{ nome: "Vinheta de canal", de: 0, ate: 5.5, prompt: "Faz uma vinheta de abertura de canal (5 s): três faixas diagonais nas cores da marca cruzam a tela e saem, o nome do canal sobe por máscara em Geist 900, e um botão de seguir aparece e é tocado pelo cursor, mudando para \"Seguindo\"." + T }],
  },
  {
    id: "g2-anatomia", dur: 6.5, titulo: "Manual técnico (anatomia)",
    desc: "O objeto desmontado em peças, como num manual, com linhas de chamada numeradas.",
    fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:#f5f1e6}#bg:after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(30,64,175,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(30,64,175,.08) 1px,transparent 1px);background-size:40px 40px}#an{position:absolute;left:90px;top:330px;width:900px;height:1200px}.ch{position:absolute;font-family:"JetBrains Mono",monospace;font-size:34px;color:#1e3a8a;opacity:0}.ch b{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;border:3px solid #1e3a8a;margin-right:14px;font-size:28px}#tt{position:absolute;left:90px;top:150px;font-family:"JetBrains Mono",monospace;font-size:46px;color:#1e3a8a;letter-spacing:.06em}`,
    html: `<div id="bg"></div><div id="tt">FIG. A · XÍCARA</div><svg id="an" viewBox="0 0 900 1200" fill="#fffdf7" stroke="#1e3a8a" stroke-width="5" stroke-linejoin="round"><g id="p1"><ellipse cx="420" cy="230" rx="250" ry="50"/><ellipse cx="420" cy="215" rx="250" ry="50"/></g><g id="p2"><path d="M190 420 L650 420 L610 820 Q600 870 550 870 L290 870 Q240 870 230 820 Z"/><ellipse cx="420" cy="420" rx="230" ry="44"/></g><g id="p3"><path d="M700 520 C 820 520, 820 720, 680 720" fill="none" stroke-width="40" stroke="#1e3a8a"/><path d="M700 520 C 820 520, 820 720, 680 720" fill="none" stroke-width="28" stroke="#fffdf7"/></g><g id="p4"><ellipse cx="420" cy="1040" rx="330" ry="70"/><ellipse cx="420" cy="1025" rx="330" ry="70"/></g><g fill="none" stroke-dasharray="10 10" stroke-width="3"><path id="d1" d="M420 290 L420 370"/><path id="d2" d="M420 890 L420 950"/><path id="d3" d="M650 620 L690 620"/></g></svg>
      <div class="ch" id="c1" style="left:620px;top:420px"><b>1</b>tampa</div><div class="ch" id="c2" style="left:90px;top:960px"><b>2</b>corpo</div><div class="ch" id="c3" style="left:770px;top:1060px"><b>3</b>alça</div><div class="ch" id="c4" style="left:640px;top:1470px"><b>4</b>pires</div>${trilha(6.5)}`,
    js() {
      tl.fromTo("#p1", { y: 380 }, { y: 0, duration: 0.8, ease: "power3.inOut" }, 0.5);
      tl.fromTo("#p4", { y: -200 }, { y: 0, duration: 0.8, ease: "power3.inOut" }, 0.5);
      tl.fromTo("#p3", { x: -80 }, { x: 0, duration: 0.8, ease: "power3.inOut" }, 0.5);
      tl.fromTo("#d1,#d2,#d3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.4 }, 1.3);
      ["#c1", "#c2", "#c3", "#c4"].forEach(function (s, i) { tl.fromTo(s, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3 }, 1.6 + i * 0.35); });
      tl.fromTo("#an", { rotation: -2 }, { rotation: 1, duration: D, ease: "sine.inOut" }, 0);
    },
    efeitos: [{ nome: "Manual técnico (anatomia)", de: 0.5, ate: 6.5, prompt: "Faz no estilo manual técnico: papel creme com grade azul clara, o objeto desenhado em traço azul se desmontando em peças (cada peça desliza para fora em 0,8 s), guias tracejadas entre as peças e chamadas numeradas em círculo com o nome de cada peça em fonte mono." + T }],
  },
  {
    id: "g3-texto", grupo: "Gerado do zero · 3D", dur: 6, titulo: "Texto 3D",
    desc: "Título com espessura de verdade, girando com luz passando pela face.",
    fundo: "escuro",
    css: `#bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#312e81,#0b0a1a 70%)}#w{position:absolute;left:0;right:0;top:700px;height:500px;perspective:1500px}#tx{position:absolute;left:0;right:0;top:0;height:500px;transform-style:preserve-3d}#tx div{position:absolute;left:0;right:0;text-align:center;font-weight:900;font-size:230px;letter-spacing:-.06em;line-height:500px}#fr{background:linear-gradient(100deg,#fde68a 0%,#fff 40%,#f59e0b 55%,#fde68a 100%);background-size:300% 100%;-webkit-background-clip:text;color:transparent}#sub{position:absolute;left:0;right:0;top:1230px;text-align:center;font-family:Fraunces;font-style:italic;font-weight:600;font-size:76px;color:#c7d2fe;opacity:0}`,
    html: `<div id="bg"></div><div id="w"><div id="tx"></div></div><div id="sub">em três dimensões</div>${trilha(6)}`,
    js() {
      var c = document.getElementById("tx");
      for (var i = 24; i >= 1; i--) add('<div style="transform:translateZ(' + (-i * 3) + 'px);color:hsl(36,90%,' + (18 + (24 - i) * 1.2).toFixed(0) + '%)">MARCA</div>', c);
      add('<div id="fr">MARCA</div>', c);
      tl.fromTo("#tx", { rotationY: -80, rotationX: 30, scale: 0.4, opacity: 0 }, { rotationY: 20, rotationX: -10, scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }, 0.2);
      tl.to("#tx", { rotationY: -20, rotationX: 8, duration: 3.5, ease: "sine.inOut" }, 1.4);
      tl.fromTo("#fr", { backgroundPositionX: "100%" }, { backgroundPositionX: "0%", duration: 1.6, ease: "power1.inOut" }, 1.4);
      tl.fromTo("#sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 1.6);
    },
    efeitos: [{ nome: "Texto 3D", de: 0.2, ate: 6, prompt: "Faz um título em 3D com espessura (camadas empilhadas em profundidade, laterais mais escuras), entrando girando de -80 graus e balançando devagar, com um brilho dourado correndo pela face; fundo escuro em degradê e subtítulo em Fraunces itálica." + T }],
  },
  {
    id: "g3-terreno", grupo: "Gerado do zero · 3D", dur: 6, titulo: "Voo sobre terreno de linhas",
    desc: "Terreno 3D em malha de linhas neon, câmera voando baixo em direção a um sol.",
    fundo: "escuro", three: true,
    css: `#bg{position:absolute;inset:0;background:linear-gradient(#0c0420 0%,#2a0b4a 45%,#7a1d5c 60%,#0c0420 61%)}#sol{position:absolute;left:290px;top:560px;width:500px;height:500px;border-radius:50%;background:linear-gradient(#fde047,#f97316 60%,#db2777);overflow:hidden}#sol:after{content:"";position:absolute;left:0;right:0;top:55%;bottom:0;background:repeating-linear-gradient(transparent 0 26px,#3b0d52 26px 40px)}#gl{z-index:1}#tt{position:absolute;left:0;right:0;top:240px;text-align:center;font-weight:900;font-size:120px;letter-spacing:.1em;color:#fff;text-shadow:0 0 20px #f0abfc,0 0 50px #db2777;z-index:2;opacity:0}`,
    html: `<div id="bg"></div><div id="sol"></div>${CANVAS}<div id="tt">ESTRADA</div>${trilha(6)}`,
    js: cena(`
      sc.environment = null;
      cam.position.set(0, 1.3, 6); cam.lookAt(0, 1.0, -20);
      const W = 40, Dp = 80, sx = 40, sz = 80;
      const geo = new THREE.PlaneGeometry(W, Dp, sx, sz); geo.rotateX(-Math.PI / 2);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const borda = Math.min(1, Math.abs(x) / 6); p.setY(i, borda * borda * (1.2 + Math.sin(x * 0.7 + z * 0.4) * 0.9 + Math.cos(z * 0.9) * 0.6)); }
      geo.computeVertexNormals();
      const malha = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x0c0420 })); sc.add(malha);
      const linhas = new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: 0xf472b6 })); linhas.position.y = 0.01; sc.add(linhas);
      const viagem = { z: 0 };
      tl.fromTo(viagem, { z: 0 }, { z: 2 * (Dp / sz) * 6, duration: D, ease: "none" }, 0);
      antes = () => { const zz = viagem.z % (Dp / sz * 2); malha.position.z = linhas.position.z = zz; };
      tl.fromTo("#tt", { opacity: 0, letterSpacing: "0.4em" }, { opacity: 1, letterSpacing: "0.1em", duration: 1, ease: "power3.out" }, 0.8);
    `),
    efeitos: [{ nome: "Voo sobre terreno de linhas", de: 0, ate: 6, prompt: "Faz um voo sobre terreno 3D em malha de linhas neon rosa (three.js, wireframe), estrada plana no meio e morros nas laterais, câmera baixa andando em loop para frente, céu em degradê roxo com sol listrado no horizonte e título com brilho neon." + T }],
  },
  {
    id: "g3-barras", grupo: "Gerado do zero · 3D", dur: 6, titulo: "Gráfico de barras 3D",
    desc: "Barras 3D sobem uma a uma num palco claro, com a câmera girando em volta.",
    three: true, fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:linear-gradient(#f8fafc,#e2e8f0)}#gl{z-index:1}#tb{position:absolute;left:80px;top:170px;z-index:2;color:#0f172a;opacity:0}#tb b{display:block;font-weight:800;font-size:92px;letter-spacing:-.04em;line-height:1}#tb span{font-size:40px;color:#64748b}`,
    html: `<div id="bg"></div>${CANVAS}<div id="tb"><b>Crescimento</b><span>dados de exemplo</span></div>${trilha(6)}`,
    js: cena(`
      r.toneMapping = THREE.NoToneMapping; sc.environmentIntensity = 0.5; sc.add(new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.9));
      cam.position.set(7, 6, 11); cam.lookAt(0, 1.5, 0);
      const base = new THREE.Mesh(new RoundedBoxGeometry(8, 0.3, 3.4, 4, 0.12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 })); base.position.y = -0.15; sc.add(base);
      const hs = [1.2, 1.9, 2.4, 3.3, 4.6], cores = [0x93c5fd, 0x60a5fa, 0x3b82f6, 0x2563eb, 0x1d4ed8];
      hs.forEach((h, i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(1.1, h, 1.1, 3, 0.1), new THREE.MeshStandardMaterial({ color: cores[i], roughness: 0.35, metalness: 0.1 })); m.geometry.translate(0, h / 2, 0); m.position.set(-3 + i * 1.5, 0, 0); m.scale.y = 0.001; sc.add(m); tl.to(m.scale, { y: 1, duration: 0.6, ease: "back.out(1.4)" }, 0.6 + i * 0.3); });
      const ang = { a: 0 };
      tl.fromTo(ang, { a: 0.55 }, { a: -0.35, duration: D, ease: "sine.inOut" }, 0);
      antes = () => { cam.position.set(13 * Math.sin(ang.a), 6, 13 * Math.cos(ang.a)); cam.lookAt(0, 1.8, 0); };
      tl.fromTo("#tb", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 0.3);
    `),
    efeitos: [{ nome: "Gráfico de barras 3D", de: 0, ate: 6, prompt: "Faz um gráfico de barras em 3D (three.js): base branca, barras arredondadas em tons de azul subindo uma a uma com quique, câmera girando devagar em volta, título no alto. Só com os números que eu passar." + T }],
  },
];
