import { cena, CANVAS } from "./05-3d.mjs";
export const grupo = "Gerado do zero · 3D";

const trilha = (d) => `<audio id="tri" src="assets/batida.wav" data-start="0" data-duration="${d}" data-track-index="8" data-volume="0.7"></audio>`;
const T = " Trilha: batida simples gerada.";
const V = " Narração: a voz que eu mandar (ou locução gerada), com legenda simples embaixo.";
const L = (de, ate) => ({ nome: "Legenda simples", de, ate, prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." });

export default [
  {
    id: "g3-pleno", seg: "C1", video: false, dur: 7.8, titulo: "Grade que vira planeta",
    desc: "Começa num quadradinho 3D e a câmera recua até mostrar um planeta inteiro feito de cubos.",
    fundo: "escuro", three: true,
    css: `#pt{position:absolute;left:0;right:0;top:180px;text-align:center;color:#fff;opacity:0}#pt b{display:block;font-weight:800;font-size:96px;letter-spacing:-.04em}#pt span{font-family:Fraunces;font-style:italic;font-weight:600;font-size:80px;color:#86efac}`,
    html: `${CANVAS}<div id="pt"><b>Olhar de volta</b><span>para o nosso planeta</span></div>`,
    js: cena(`
      const R = 2.4, cubos = [];
      for (let i = 0; i < 900; i++) { const y = 1 - (i / 899) * 2, rr = Math.sqrt(1 - y * y), th = i * 2.39996; cubos.push(new THREE.Vector3(Math.cos(th) * rr * R, y * R, Math.sin(th) * rr * R)); }
      const im = new THREE.InstancedMesh(new RoundedBoxGeometry(0.16, 0.16, 0.16, 2, 0.03), new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.1 }), cubos.length); sc.add(im);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), cor = new THREE.Color(), up = new THREE.Vector3(0, 0, 1);
      const terra = new THREE.Color(0x22c55e), mar = new THREE.Color(0x1d4ed8);
      const c0 = new THREE.Vector3(0.24, 0, 2.9); cubos.sort((a, b) => a.distanceTo(c0) - b.distanceTo(c0));
      cubos.forEach((p, i) => { const n = Math.sin(p.x * 2.1) * Math.cos(p.y * 1.7) + Math.sin(p.z * 2.6); im.setColorAt(i, n > 0.35 ? terra : mar); });
      const g = { cresce: 0 };
      const grupo = new THREE.Group(); grupo.add(im); sc.add(grupo); grupo.rotation.z = 0.3;
      tl.fromTo(g, { cresce: 0 }, { cresce: 1, duration: 3, ease: "power2.inOut" }, 0.2);
      tl.fromTo(cam.position, { z: 1.1, y: -0.2 }, { z: 15.5, y: 0.2, duration: 4.5, ease: "power2.inOut" }, 0.2);
      tl.fromTo(grupo.rotation, { y: 0 }, { y: 1.6, duration: D, ease: "none" }, 0);
      antes = () => {
        const k = Math.round(g.cresce * cubos.length);
        cubos.forEach((p, i) => { const vis = i < k ? 1 : 0.0001; s.set(vis, vis, vis); q.setFromUnitVectors(up, p.clone().normalize()); m4.compose(p, q, s); im.setMatrixAt(i, m4); });
        im.instanceMatrix.needsUpdate = true; cam.lookAt(0, 0, 0);
      };
      cam.position.set(R * 0.1, 0, R + 0.5);
      tl.fromTo("#pt", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, t("observing", 0, 5.8) - 0.5);
      legSimples(1650);
    `),
    efeitos: [{ nome: "Grade que vira planeta", de: 0, ate: 7.8, prompt: "Faz no estilo grade em escala (three.js): quadradinhos 3D arredondados aparecendo em sequência numa espiral sobre uma esfera, a câmera começa colada num cubo e recua até mostrar o planeta inteiro feito de cubos (verde para terra, azul para mar), girando devagar; título no alto na palavra-chave." + V }, L(0, 7.8)],
  },
  {
    id: "g3-produto", dur: 6.5, titulo: "Produto 3D em estúdio",
    desc: "Um celular 3D gira num pedestal com luz de estúdio, mostrando a tela do app.",
    three: true, fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#ffffff,#e5e7eb 70%)}#gl{z-index:1}#pd{position:absolute;left:0;right:0;top:170px;text-align:center;color:#111;z-index:2;opacity:0}#pd b{display:block;font-weight:800;font-size:100px;letter-spacing:-.05em}#pd span{font-size:46px;color:#6b7280}`,
    html: `<div id="bg"></div>${CANVAS}<div id="pd"><b>Seu app.</b><span>na palma da mão</span></div>${trilha(6.5)}`,
    js: cena(`
      cam.position.set(0, 0.6, 13); cam.lookAt(0, -0.4, 0);
      const cel = new THREE.Group(); sc.add(cel);
      cel.add(new THREE.Mesh(new RoundedBoxGeometry(2.3, 4.7, 0.28, 8, 0.32), new THREE.MeshPhysicalMaterial({ color: 0x1f2937, metalness: 0.7, roughness: 0.25, clearcoat: 1 })));
      const cv2 = document.createElement("canvas"); cv2.width = 460; cv2.height = 940; const c = cv2.getContext("2d");
      const gr = c.createLinearGradient(0, 0, 460, 940); gr.addColorStop(0, "#2563eb"); gr.addColorStop(1, "#7dd3fc"); c.fillStyle = gr; c.fillRect(0, 0, 460, 940);
      c.fillStyle = "rgba(255,255,255,.95)"; [[40, 200, 380, 220], [40, 450, 180, 180], [240, 450, 180, 180], [40, 660, 380, 120]].forEach(r => { c.beginPath(); c.roundRect(r[0], r[1], r[2], r[3], 28); c.fill(); });
      c.fillStyle = "#fff"; c.fillRect(40, 90, 200, 26); c.fillRect(40, 132, 140, 18);
      const tela = new THREE.Mesh(new THREE.PlaneGeometry(2.08, 4.46), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv2) }));
      tela.material.map.colorSpace = THREE.SRGBColorSpace; tela.position.z = 0.145; cel.add(tela);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 0.5, 64), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 })); ped.position.y = -3.25; sc.add(ped);
      const sombra = new THREE.Mesh(new THREE.CircleGeometry(1.4, 48), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 })); sombra.rotation.x = -Math.PI / 2; sombra.position.y = -2.99; sc.add(sombra);
      cel.position.y = -0.4;
      tl.fromTo(cel.position, { y: 6 }, { y: -0.4, duration: 0.9, ease: "bounce.out" }, 0);
      tl.fromTo(cel.rotation, { y: -2.4, x: 0.2 }, { y: 0.5, x: -0.05, duration: 2, ease: "power3.out" }, 0.3);
      tl.to(cel.rotation, { y: -0.5, duration: 3.5, ease: "sine.inOut" }, 2.3);
      tl.to(cel.position, { y: -0.2, duration: 1.75, yoyo: true, repeat: 1, ease: "sine.inOut" }, 2.3);
      tl.fromTo("#pd", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, 1.4);
    `),
    efeitos: [{ nome: "Produto 3D em estúdio", de: 0, ate: 6.5, prompt: "Faz o produto em 3D num estúdio (three.js): o objeto (ex.: celular com a tela do app) cai quicando num pedestal branco com sombra, gira mostrando os lados com reflexo de estúdio e flutua devagar; fundo claro em degradê e título no alto." + T }],
  },
  {
    id: "g3-isometrico", dur: 6, titulo: "Cidade isométrica",
    desc: "Blocos 3D sobem do chão numa vista isométrica e formam um bairro em segundos.",
    three: true,
    css: `#bg{position:absolute;inset:0;background:#e0f2fe}#gl{z-index:1}#it{position:absolute;left:70px;top:170px;z-index:2;color:#0c4a6e;opacity:0}#it b{display:block;font-weight:800;font-size:96px;letter-spacing:-.04em;line-height:1}#it span{font-family:Fraunces;font-style:italic;font-weight:600;font-size:76px}`,
    html: `<div id="bg"></div>${CANVAS}<div id="it"><b>Cresce rápido</b><span>quadra a quadra</span></div>${trilha(6)}`,
    js: cena(`
      cam = new THREE.OrthographicCamera(-4.2, 4.2, 7.5, -7.5, 0.1, 100); r.toneMapping = THREE.NoToneMapping; sc.environmentIntensity = 0.35; luz.intensity = 2.6; sc.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 0.8));
      const base = new THREE.Mesh(new RoundedBoxGeometry(7.4, 0.4, 7.4, 4, 0.15), new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.8 })); base.position.y = -0.2; sc.add(base);
      const cores = [0xffffff, 0xfbbf24, 0xf87171, 0x60a5fa, 0xa78bfa];
      let k = 0;
      for (let i = -3; i <= 3; i += 1.5) for (let j = -3; j <= 3; j += 1.5) {
        if (Math.abs(i) < 0.1 && Math.abs(j) < 0.1) continue;
        const h = 0.6 + aleat() * 2.6;
        const m = new THREE.Mesh(new RoundedBoxGeometry(1.1, h, 1.1, 2, 0.08), new THREE.MeshStandardMaterial({ color: cores[k % 5], roughness: 0.6 }));
        m.position.set(i, h / 2, j); m.scale.y = 0.001; sc.add(m);
        tl.to(m.scale, { y: 1, duration: 0.45, ease: "back.out(1.8)" }, 0.3 + k * 0.09); k++;
      }
      const arv = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.2, 8), new THREE.MeshStandardMaterial({ color: 0x16a34a })); arv.position.set(0, 0.6, 0); sc.add(arv);
      tl.fromTo(arv.scale, { x: 0.01, y: 0.01, z: 0.01 }, { x: 1, y: 1, z: 1, duration: 0.5, ease: "back.out(2)" }, 2.8);
      const piv = { a: 0 };
      tl.fromTo(piv, { a: 0 }, { a: 0.9, duration: D, ease: "none" }, 0);
      antes = () => { cam.position.set(14 * Math.cos(piv.a + 0.785), 12, 14 * Math.sin(piv.a + 0.785)); cam.lookAt(0, 0.8, 0); };
      tl.fromTo("#it", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 0.6);
    `),
    efeitos: [{ nome: "Cidade isométrica", de: 0, ate: 6, prompt: "Faz uma cena isométrica 3D (câmera ortográfica, three.js): uma base verde e blocos arredondados em tons pastel subindo do chão em sequência com quique (um a cada 0,09 s) até formar um bairro, câmera girando devagar em volta; título no alto." + T }],
  },
  {
    id: "g3-particulas", seg: "C3", video: false, dur: 5.8, titulo: "Partículas que se transformam",
    desc: "Milhares de pontos 3D viram uma forma diferente a cada ideia: nuvem, esfera, onda.",
    fundo: "escuro", three: true,
    css: `.pr{position:absolute;left:0;right:0;top:200px;text-align:center;font-weight:800;font-size:110px;letter-spacing:-.04em;color:#fff;opacity:0}`,
    html: `${CANVAS}<div class="pr" id="r1">Ar</div><div class="pr" id="r2">Nuvens</div><div class="pr" id="r3">Oceano</div>`,
    js: cena(`
      const N = 5000, A = [], B = [], C = [];
      for (let i = 0; i < N; i++) {
        A.push((aleat() - 0.5) * 8, (aleat() - 0.5) * 12, (aleat() - 0.5) * 6);
        const u = aleat() * 2 - 1, th = aleat() * 6.283, s = Math.sqrt(1 - u * u), r = 2.4; B.push(r * s * Math.cos(th), r * u, r * s * Math.sin(th));
        const x = (i % 100) / 100 * 8 - 4, z = Math.floor(i / 100) / 50 * 6 - 3; C.push(x, Math.sin(x * 1.6) * 0.6 + Math.cos(z * 2) * 0.4 - 0.5, z);
      }
      const pos = new Float32Array(A); const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.075, transparent: true, opacity: 1 })); sc.add(pts);
      const est = { ab: 0, bc: 0 };
      const t1 = t("clouds", 0, 3.3), t2 = t("ocean", 0, 4.1);
      tl.fromTo(est, { ab: 0 }, { ab: 1, duration: 1, ease: "power3.inOut" }, t1 - 0.4);
      tl.fromTo(est, { bc: 0 }, { bc: 1, duration: 1, ease: "power3.inOut", immediateRender: false }, t2 - 0.2);
      tl.fromTo(pts.rotation, { y: 0 }, { y: 1.5, duration: D, ease: "none" }, 0);
      tl.fromTo(pts.material.color, { r: 0.49, g: 0.83, b: 0.99 }, { r: 1, g: 1, b: 1, duration: 1 }, t1 - 0.4);
      tl.to(pts.material.color, { r: 0.23, g: 0.51, b: 0.96, duration: 1 }, t2 - 0.2);
      antes = () => { for (let i = 0; i < N * 3; i++) { const ab = A[i] + (B[i] - A[i]) * est.ab; pos[i] = ab + (C[i] - ab) * est.bc; } geo.attributes.position.needsUpdate = true; };
      [["#r1", t("air", 0, 1.9), t1 - 0.4], ["#r2", t1, t2 - 0.2], ["#r3", t2, D]].forEach(p => { tl.fromTo(p[0], { opacity: 0 }, { opacity: 1, duration: 0.3 }, p[1]); tl.to(p[0], { opacity: 0, duration: 0.2 }, p[2] - 0.2); });
      legSimples(1650);
    `),
    efeitos: [{ nome: "Partículas que se transformam", de: 0, ate: 5.8, prompt: "Faz um campo de ~5.000 partículas 3D (three.js Points) sobre fundo escuro que se reorganiza numa forma diferente a cada ideia da fala (nuvem solta → esfera → onda), com troca de cor junto e rotação lenta; o nome de cada forma aparece no alto." + V }, L(0, 5.8)],
  },
  {
    id: "g3-colagem", seg: "C2", video: false, dur: 7.5, titulo: "Colagem com objeto 3D",
    desc: "Recortes de papel com foto real e um objeto 3D que sai de dentro da página.",
    three: true,
    css: `#pp{position:absolute;inset:0;background:#efe6d6}.rc{position:absolute;background:#fff;padding:14px;box-shadow:0 16px 36px rgba(60,40,20,.3)}.rc img{display:block;object-fit:cover}.ft{position:absolute;width:160px;height:48px;background:rgba(250,232,160,.85)}#furo{position:absolute;left:240px;top:760px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,#1f1a14 55%,#3a2f22 70%,transparent 72%);transform:scaleY(.35)}#gl{z-index:3}#ct{position:absolute;left:70px;top:130px;font-family:Anton;font-size:126px;line-height:1.1;color:#111;z-index:4}#ct em{display:inline-block;margin-top:14px;line-height:1.05;font-style:normal;background:#2563eb;color:#fff;padding:0 14px}`,
    html: `<div id="pp"></div><div class="rc" style="left:80px;top:470px;transform:rotate(-7deg)"><img src="assets/america-do-sul.jpg" style="width:330px;height:330px"><div class="ft" style="left:90px;top:-22px"></div></div><div class="rc" style="left:640px;top:520px;transform:rotate(6deg)"><img src="assets/mesa.jpg" style="width:330px;height:240px"><div class="ft" style="left:80px;top:-22px;transform:rotate(-4deg)"></div></div><div id="furo"></div>${CANVAS}<div id="ct">DÉCADAS<br><em>DE DADOS</em></div>`,
    js: cena(`
      cam.position.set(0, 0, 14);
      const tx = new THREE.TextureLoader().load("assets/terra-apollo17.jpg"); tx.colorSpace = THREE.SRGBColorSpace;
      const bola = new THREE.Mesh(new THREE.SphereGeometry(1.5, 64, 48), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7 })); sc.add(bola);
      const anel = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.05, 16, 120), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.6, roughness: 0.2 })); anel.rotation.x = 1.2; bola.add(anel);
      bola.position.y = -2.2;
      const a = t("fleet", 0, 0.4);
      tl.fromTo(bola.position, { y: -5.5, z: -3 }, { y: -0.4, z: 0.5, duration: 1.1, ease: "back.out(1.5)" }, a);
      tl.fromTo(bola.scale, { x: 0.3, y: 0.3, z: 0.3 }, { x: 1, y: 1, z: 1, duration: 1.1, ease: "back.out(1.5)" }, a);
      tl.fromTo(bola.rotation, { y: 0 }, { y: 3, duration: D, ease: "none" }, 0);
      tl.to(bola.position, { y: -0.1, duration: 2, yoyo: true, repeat: 2, ease: "sine.inOut" }, a + 1.1);
      tl.fromTo("#ct", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "steps(3)" }, t("decades", 0, 3.6) - 0.2);
      legSimples(1650);
    `),
    efeitos: [{ nome: "Colagem com objeto 3D", de: 0.4, ate: 7.5, prompt: "Faz colagem com objeto 3D: fundo de papel com fotos recortadas presas com fita e um buraco escuro no papel; de dentro dele sai um objeto 3D de verdade (three.js, ex.: a Terra com a foto real como textura e um anel) subindo com quique e girando; título em Anton com tarja." + V }, L(0, 7.5)],
  },
  {
    id: "g3-vidro", seg: "C2", video: false, dur: 7.5, titulo: "Vidro em profundidade",
    desc: "Painéis de vidro fosco em 3D, número contando e câmera que chega na palavra.",
    fundo: "escuro",
    css: `#bg{position:absolute;inset:0;background:radial-gradient(circle at 25% 25%,#2563eb 0,transparent 40%),radial-gradient(circle at 80% 70%,#db2777 0,transparent 40%),#0b1020}#esp{position:absolute;inset:0;perspective:1400px}#mundo{position:absolute;inset:0;transform-style:preserve-3d}.vd{position:absolute;border-radius:44px;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.28);backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);color:#fff;padding:44px;box-shadow:0 30px 60px rgba(0,0,0,.3)}.vd small{display:block;font-size:34px;opacity:.7;font-weight:600}.vd b{font-weight:800;font-size:150px;letter-spacing:-.05em;line-height:1}#v1{left:140px;top:520px;width:800px;height:460px;transform:translateZ(0)}#v2{left:90px;top:1080px;width:420px;height:300px;transform:translateZ(-300px)}#v3{left:560px;top:1060px;width:420px;height:330px;transform:translateZ(150px)}`,
    html: `<div id="bg"></div><div id="esp"><div id="mundo"><div class="vd" id="v2"><small>satélites</small><b style="font-size:90px">frota</b></div><div class="vd" id="v1"><small>anos de observação</small><b><span id="num">0</span>+</b></div><div class="vd" id="v3"><small>sistema</small><b style="font-size:84px">ligado</b></div></div></div>`,
    js() {
      var o = { n: 0 }, a = t("decades", 0, 3.6) - 0.2;
      tl.fromTo("#mundo", { rotationX: 25, rotationY: -30, z: -900 }, { rotationX: 8, rotationY: -10, z: -200, duration: 2.2, ease: "power3.out" }, 0);
      tl.to("#mundo", { rotationX: 0, rotationY: 0, z: 250, duration: 1.2, ease: "power3.inOut" }, a);
      tl.fromTo(o, { n: 0 }, { n: 40, duration: 1.2, ease: "power3.out", onUpdate: function () { document.getElementById("num").textContent = Math.round(o.n); } }, a);
      tl.to("#mundo", { rotationY: 12, z: 0, duration: 2.2, ease: "power2.inOut" }, a + 1.6);
      tl.fromTo(".vd", { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.15 }, 0.1);
      legSimples(1650);
    },
    efeitos: [
      { nome: "Vidro em profundidade", de: 0, ate: 7.5, prompt: "Faz no estilo vidro (smooth): painéis de vidro fosco (branco 12%, borda 28%, blur 30 px) em profundidades diferentes num espaço 3D (CSS perspective), sobre fundo escuro com manchas de cor; a câmera vem de longe inclinada e depois chega de frente no painel da palavra falada." + V },
      { nome: "Número contando", de: 3.4, ate: 4.8, prompt: "No painel principal, o número conta de 0 até o valor em 1,2 s enquanto a câmera chega nele. Só número que foi falado ou que eu passar." },
      L(0, 7.5),
    ],
  },
  {
    id: "g3-bonecos", seg: "P2", video: false, dur: 6, titulo: "Bonecos no palco",
    desc: "Bonecos 3D simples num palco escuro com holofote encenando a ideia: qual caminho seguir.",
    fundo: "escuro", three: true,
    css: `.pl{position:absolute;font-weight:700;font-size:46px;color:#fff;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.25);border-radius:30px;padding:10px 26px;opacity:0}`,
    html: `${CANVAS}<div class="pl" id="l1" style="left:120px;top:560px">faculdade</div><div class="pl" id="l2" style="right:120px;top:560px">ofício</div>`,
    js: cena(`
      cam.position.set(0, 4.5, 13); cam.lookAt(0, 0.2, 0);
      sc.environment = null; luz.intensity = 0.3;
      const spot = new THREE.SpotLight(0xfff1d6, 260, 30, 0.42, 0.5); spot.position.set(0, 10, 2); spot.target.position.set(0, 0, 0); sc.add(spot, spot.target);
      sc.add(new THREE.AmbientLight(0x6070a0, 0.35));
      const chao = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 0.3, 64), new THREE.MeshStandardMaterial({ color: 0x2a2a33, roughness: 0.8 })); chao.position.y = -0.15; sc.add(chao);
      const boneco = (cor) => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.5 });
        const corpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.9, 8, 16), m); corpo.position.y = 0.9; g.add(corpo);
        const cab = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 24), m); cab.position.y = 2.0; g.add(cab); return g; };
      const b = boneco(0xf8fafc); sc.add(b);
      const caminho = (x, cor) => { const p = new THREE.Mesh(new RoundedBoxGeometry(1.4, 0.12, 4, 2, 0.05), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.6, emissive: cor, emissiveIntensity: 0.15 })); p.position.set(x, 0.06, -2.2); p.rotation.y = x > 0 ? -0.5 : 0.5; sc.add(p); return p; };
      const e = caminho(-2.2, 0x60a5fa), d = caminho(2.2, 0xfacc15);
      e.scale.z = d.scale.z = 0.001;
      const a1 = t("colleges", 0, 2.6), a2 = t("trades", 0, 4.6);
      tl.fromTo(b.position, { y: 6 }, { y: 0, duration: 0.6, ease: "bounce.out" }, 0.1);
      tl.to(e.scale, { z: 1, duration: 0.5, ease: "power3.out" }, a1 - 0.3);
      tl.to(b.rotation, { y: 0.6, duration: 0.4, ease: "power2.inOut" }, a1 - 0.3);
      tl.to(d.scale, { z: 1, duration: 0.5, ease: "power3.out" }, a2 - 0.3);
      tl.to(b.rotation, { y: -0.6, duration: 0.4, ease: "power2.inOut" }, a2 - 0.3);
      tl.to(b.rotation, { y: 0, duration: 0.3 }, a2 + 0.6);
      tl.to(b.position, { y: 0.5, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, a2 + 0.9);
      tl.fromTo("#l1", { opacity: 0 }, { opacity: 1, duration: 0.3 }, a1);
      tl.fromTo("#l2", { opacity: 0 }, { opacity: 1, duration: 0.3 }, a2);
      legSimples(1600);
    `),
    efeitos: [{ nome: "Bonecos no palco", de: 0, ate: 6, prompt: "Encena a ideia com bonecos 3D simples (cápsula + esfera, three.js) num palco redondo escuro com um holofote de cima: o boneco cai no palco, olha para cada caminho que aparece aceso no chão na palavra que o cita, e pula no fim; rótulo de cada caminho em pílula de vidro." + V }, L(0, 6)],
  },
  {
    id: "g3-padrao", seg: "C4", video: false, dur: 7, titulo: "Peças acesas no escuro",
    desc: "Uma grade de peças 3D escuras em que só as que importam acendem, em onda.",
    fundo: "escuro", three: true,
    css: `#pt3{position:absolute;left:70px;top:170px;color:#fff;opacity:0}#pt3 b{display:block;font-weight:800;font-size:96px;letter-spacing:-.04em;line-height:1}#pt3 span{font-family:Fraunces;font-style:italic;font-weight:600;font-size:80px;color:#fb923c}`,
    html: `${CANVAS}<div id="pt3"><b>Extremos</b><span>que acendem</span></div>`,
    js: cena(`
      cam.position.set(0, 9, 11); cam.lookAt(0, 0, 0.5); sc.environment = null; luz.intensity = 0.6;
      sc.add(new THREE.AmbientLight(0x404660, 0.6));
      const N = 11, M = 15, pecas = [];
      const geo = new THREE.CylinderGeometry(0.34, 0.34, 0.5, 6);
      for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
        const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x1f2430, roughness: 0.5, metalness: 0.3, emissive: 0xff7a1a, emissiveIntensity: 0 }));
        m.position.set((i - N / 2) * 0.72 + (j % 2) * 0.36, 0, (j - M / 2) * 0.62); sc.add(m); pecas.push(m);
      }
      const onda = { r: 0 };
      tl.fromTo(onda, { r: 0 }, { r: 9, duration: 3, ease: "power1.inOut" }, t("extremes", 0, 2.4) - 0.8);
      antes = () => { pecas.forEach((m, k) => { const d = Math.hypot(m.position.x, m.position.z); const acesa = (k * 37 % 7 === 0) && d < onda.r; const v = acesa ? 1.6 : Math.max(0, 0.35 - Math.abs(d - onda.r)) * 2; m.material.emissiveIntensity = v; m.position.y = acesa ? 0.25 : 0; }); };
      tl.fromTo(cam.position, { x: -2 }, { x: 2, duration: D, ease: "sine.inOut", onUpdate: () => cam.lookAt(0, 0, 0.5) }, 0);
      tl.fromTo("#pt3", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, t("extremes", 0, 2.4));
      legSimples(1650);
    `),
    efeitos: [{ nome: "Peças acesas no escuro", de: 0, ate: 7, prompt: "Faz no estilo padrão escuro (three.js): grade de peças hexagonais escuras metálicas vista de cima em diagonal, uma onda de luz laranja passa a partir do centro e algumas peças ficam acesas e levantadas (as que importam); câmera deslizando devagar." + V }, L(0, 7)],
  },
  {
    id: "g3-massinha", dur: 6, titulo: "Massinha (stop motion)",
    desc: "Cena de massinha com formas fofas, luz de estúdio e movimento em quadros, como stop motion.",
    three: true,
    css: `#bg{position:absolute;inset:0;background:#fde2e4}#gl{z-index:1}#mt{position:absolute;left:0;right:0;top:170px;text-align:center;font-family:Bangers;font-size:130px;color:#7c2d12;z-index:2;opacity:0;letter-spacing:.02em}`,
    html: `<div id="bg"></div>${CANVAS}<div id="mt">BOM DIA!</div>${trilha(6)}`,
    js: cena(`
      cam.position.set(0, 2.5, 13); cam.lookAt(0, -0.6, 0);
      const massa = (geo, cor) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = 1 + 0.035 * Math.sin(x * 9 + y * 7) * Math.cos(z * 8 + x * 3); p.setXYZ(i, x * n, y * n, z * n); } geo.computeVertexNormals(); return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: cor, roughness: 0.95 })); };
      const chao = massa(new THREE.CylinderGeometry(4.2, 4.4, 0.6, 48, 4), 0x86efac); chao.position.y = -3; sc.add(chao);
      const xic = new THREE.Group(); sc.add(xic);
      const copo = massa(new THREE.CylinderGeometry(1.2, 0.95, 2, 40, 8), 0xf97316); xic.add(copo);
      const alca = massa(new THREE.TorusGeometry(0.55, 0.2, 16, 32), 0xf97316); alca.position.set(1.25, 0.1, 0); xic.add(alca);
      const cafe = massa(new THREE.CylinderGeometry(1.08, 1.08, 0.1, 40), 0x5b3a1e); cafe.position.y = 0.96; xic.add(cafe);
      const olho = (x) => { const g = new THREE.Group(); const b = massa(new THREE.SphereGeometry(0.22, 24, 16), 0xffffff); g.add(b); const p = massa(new THREE.SphereGeometry(0.1, 16, 12), 0x111111); p.position.z = 0.16; g.add(p); g.position.set(x, 0.2, 1.05); return g; };
      xic.add(olho(-0.38), olho(0.38));
      const sol = massa(new THREE.SphereGeometry(0.9, 32, 24), 0xfacc15); sol.position.set(-2.6, 4.2, -2); sc.add(sol);
      xic.position.y = -1.7;
      const st = "steps(8)";
      tl.fromTo(xic.position, { y: 4 }, { y: -1.7, duration: 0.6, ease: st }, 0.2);
      tl.fromTo(xic.scale, { y: 1 }, { y: 0.8, duration: 0.16, yoyo: true, repeat: 1, ease: "steps(2)" }, 0.8);
      tl.fromTo(xic.rotation, { y: -0.4 }, { y: 0.4, duration: 0.5, yoyo: true, repeat: 7, ease: "steps(4)" }, 1.2);
      tl.fromTo(sol.position, { y: 2 }, { y: 4.2, duration: 1.5, ease: "steps(10)" }, 0);
      tl.fromTo("#mt", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "steps(3)" }, 1.4);
    `),
    efeitos: [{ nome: "Massinha (stop motion)", de: 0, ate: 6, prompt: "Faz no estilo massinha (claymation) em three.js: formas fofas com superfície levemente irregular (deslocamento nos vértices) e material fosco, luz de estúdio suave, personagem simples com olhos; todo movimento em degraus (steps) como stop motion a ~12 quadros por segundo." + T }],
  },
];
