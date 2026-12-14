export const grupo = "Gerado do zero · 3D";

const L = (de, ate) => ({ nome: "Legenda simples", de, ate, prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." });
export const CANVAS = `<canvas id="gl" width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>`;

// Base comum: renderer transparente, luz de estúdio e câmera; redesenha a cada atualização da linha do tempo.
export const cena = (corpo, extra = "") => `
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/RoundedBoxGeometry.js";
const cv = document.getElementById("gl");
const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
r.setPixelRatio(1); r.setSize(1080, 1920, false);
r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
const sc = new THREE.Scene();
const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
let cam = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.1, 200); cam.position.set(0, 0, 12);
const luz = new THREE.DirectionalLight(0xffffff, 2.2); luz.position.set(3, 5, 6); sc.add(luz);
let rnd = 7; const aleat = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
let antes = () => {};
${corpo}
const desenha = () => { antes(); r.render(sc, cam); };
tl.eventCallback("onUpdate", desenha); desenha();
${extra}
`;

export default [
  {
    id: "3d-objeto", seg: "P5", dur: 6.5, titulo: "Objeto 3D girando",
    desc: "Um objeto 3D de verdade (aqui, um cartão) entra girando na frente da pessoa, com reflexo de estúdio.",
    three: true,
    html: CANVAS,
    js: cena(`
      const g = new THREE.Group(); sc.add(g);
      const corpo = new THREE.Mesh(new RoundedBoxGeometry(3.4, 2.15, 0.1, 6, 0.04), new THREE.MeshPhysicalMaterial({ color: 0x0b3d91, metalness: 0.45, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08 }));
      g.add(corpo);
      const chip = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.42, 0.03, 4, 0.06), new THREE.MeshStandardMaterial({ color: 0xd8b25a, metalness: 1, roughness: 0.25 }));
      chip.position.set(-1.05, 0.25, 0.06); g.add(chip);
      const faixa = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.12, 0.02, 2, 0.03), new THREE.MeshStandardMaterial({ color: 0xe8eefc, metalness: 0.2, roughness: 0.4 }));
      faixa.position.set(-0.3, -0.55, 0.06); g.add(faixa);
      const brilho = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.55, 0.02, 2, 0.12), new THREE.MeshStandardMaterial({ color: 0x60a5fa, metalness: 0.6, roughness: 0.2 }));
      brilho.position.set(1.05, 0.55, 0.06); g.add(brilho);
      g.position.set(0, -1.45, 0);
      const a = Math.max(0.2, t("money", 0, 0.7) - 0.15);
      tl.fromTo(g.scale, { x: 0.01, y: 0.01, z: 0.01 }, { x: 0.78, y: 0.78, z: 0.78, duration: 0.6, ease: "back.out(1.6)" }, a);
      tl.fromTo(g.rotation, { y: -Math.PI * 1.6, x: 0.6, z: -0.2 }, { y: 0.35, x: -0.18, z: 0.05, duration: 1.2, ease: "power3.out" }, a);
      tl.to(g.rotation, { y: -0.35, x: -0.05, duration: 3, ease: "sine.inOut" }, a + 1.2);
      tl.to(g.position, { y: -1.25, duration: 3, ease: "sine.inOut" }, a + 1.2);
      tl.to(g.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 0.35, ease: "back.in(1.6)" }, a + 4.4);
      legSimples(1620);
    `),
    efeitos: [{ nome: "Objeto 3D girando", de: 0.5, ate: 5.6, prompt: "Põe um objeto 3D de verdade (three.js) na frente da pessoa: o produto (ex.: o cartão) em material brilhante com reflexo de estúdio (RoomEnvironment), entra girando 1,6 volta e crescendo com quique em 1,2 s na palavra que o cita, flutua girando de leve e sai encolhendo. Fundo transparente sobre o vídeo, sem cobrir o rosto." }, L(0, 6.5)],
  },
  {
    id: "3d-explodida", seg: "C3", video: false, dur: 5.8, titulo: "Vista explodida 3D",
    desc: "Camadas de um objeto 3D se separam e cada uma ganha um nome na palavra certa.",
    fundo: "escuro",
    three: true,
    css: `.ex{position:absolute;right:50px;font-weight:700;font-size:46px;color:#fff;opacity:0;white-space:nowrap}.ex:before{content:"";display:inline-block;width:60px;height:3px;background:#7dd3fc;vertical-align:middle;margin-right:16px}#tt3{position:absolute;left:0;right:0;top:170px;text-align:center;font-family:Fraunces;font-style:italic;font-weight:600;font-size:96px;color:#fff}`,
    html: `${CANVAS}<div id="tt3">um sistema só</div><div class="ex" id="x0">Terra</div><div class="ex" id="x1">Oceano</div><div class="ex" id="x2">Nuvens</div><div class="ex" id="x3">Ar</div>`,
    js: cena(`
      cam.position.set(6, 6, 16.5); cam.lookAt(0.9, 0.3, 0);
      const cores = [0x16a34a, 0x0ea5e9, 0xe2e8f0, 0x93c5fd];
      const g = new THREE.Group(); sc.add(g);
      const placas = cores.map((c, i) => {
        const m = new THREE.Mesh(new RoundedBoxGeometry(3.2, 0.22, 2.4, 5, 0.1), new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, metalness: 0.1, clearcoat: 0.6, transparent: i > 1, opacity: i > 1 ? 0.82 : 1 }));
        m.position.y = i * 0.24; g.add(m); return m;
      });
      const alvo = [-1.9, -0.6, 0.7, 2.0];
      tl.fromTo(g.rotation, { y: -0.5 }, { y: 0.5, duration: D, ease: "none" }, 0);
      placas.forEach((m, i) => tl.to(m.position, { y: alvo[i], duration: 0.9, ease: "power3.inOut" }, 0.5));
      const ts = [t("connected", 0, 5.3), t("ocean", 0, 4.1), t("clouds", 0, 3.3), t("air", 0, 1.9)];
      ts.forEach((a, i) => tl.fromTo("#x" + i, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.25 }, a));
      tl.fromTo("#tt3", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4 }, 0.2);
      const v = new THREE.Vector3();
      antes = () => { placas.forEach((m, i) => { m.getWorldPosition(v); v.project(cam); const el = document.getElementById("x" + i); el.style.top = ((1 - v.y) / 2 * 1920 - 30) + "px"; }); };
      legSimples(1650);
    `),
    efeitos: [{ nome: "Vista explodida 3D", de: 0.5, ate: 5.8, prompt: "Faz uma vista explodida em 3D (three.js): as camadas do objeto empilhadas se separam na vertical em 0,9 s enquanto o conjunto gira devagar; cada camada ganha um rótulo com traço que acompanha a posição dela na tela, aparecendo na palavra em que é citada." }, L(0, 5.8)],
  },
  {
    id: "3d-globo", seg: "C2", video: false, dur: 7.5, titulo: "Globo 3D com órbitas",
    desc: "Globo em linhas com satélites orbitando, no tempo da narração.",
    fundo: "escuro",
    three: true,
    css: `#gt{position:absolute;left:0;right:0;top:220px;text-align:center;color:#fff;opacity:0}#gt b{display:block;font-weight:800;font-size:110px;letter-spacing:-.04em;line-height:1}#gt span{font-family:Fraunces;font-style:italic;font-weight:600;font-size:80px;color:#7dd3fc}`,
    html: `${CANVAS}<div id="gt"><b>Décadas</b><span>de observação</span></div>`,
    js: cena(`
      cam.position.set(0, -0.6, 13);
      const terra = new THREE.Group(); sc.add(terra); terra.position.y = -0.7; terra.rotation.z = 0.35; const esc0 = 0.68;
      terra.add(new THREE.Mesh(new THREE.SphereGeometry(2.0, 48, 32), new THREE.MeshStandardMaterial({ color: 0x0b2a5b, roughness: 0.6, metalness: 0.1, emissive: 0x0a2350, emissiveIntensity: 0.6 })));
      const linhaM = new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.9 });
      for (let la = -60; la <= 60; la += 30) { const rr = 2.02 * Math.cos(la * Math.PI / 180), y = 2.02 * Math.sin(la * Math.PI / 180); const p = []; for (let k = 0; k <= 64; k++) { const a = k / 64 * Math.PI * 2; p.push(new THREE.Vector3(rr * Math.cos(a), y, rr * Math.sin(a))); } terra.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), linhaM)); }
      for (let lo = 0; lo < 180; lo += 30) { const p = []; for (let k = 0; k <= 64; k++) { const a = k / 64 * Math.PI * 2; p.push(new THREE.Vector3(2.02 * Math.cos(a) * Math.cos(lo * Math.PI / 180), 2.02 * Math.sin(a), 2.02 * Math.cos(a) * Math.sin(lo * Math.PI / 180))); } terra.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), linhaM)); }
      const pts = []; for (let i = 0; i < 160; i++) { const u = aleat() * 2 - 1, a = aleat() * Math.PI * 2, s = Math.sqrt(1 - u * u); pts.push(2.03 * s * Math.cos(a), 2.03 * u, 2.03 * s * Math.sin(a)); }
      const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      terra.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xa7f3d0, size: 0.06 })));
      const est = []; for (let i = 0; i < 300; i++) est.push((aleat() - 0.5) * 60, (aleat() - 0.5) * 80, -20 - aleat() * 20);
      const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.Float32BufferAttribute(est, 3));
      sc.add(new THREE.Points(eg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.7 })));
      const sats = [[2.1, 0.4, 0], [2.4, -0.7, 2], [1.85, 1.2, 4]].map(([raio, incl, fase]) => {
        const piv = new THREE.Group(); piv.rotation.x = incl; piv.position.y = -0.7; sc.add(piv);
        const s = new THREE.Group(); s.position.x = raio; piv.add(s);
        s.add(new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.22, 0.3, 2, 0.04), new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: 0.8, roughness: 0.3 })));
        const pn = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.22), new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.6, roughness: 0.3 })); s.add(pn);
        const anel = []; for (let k = 0; k <= 96; k++) { const a = k / 96 * Math.PI * 2; anel.push(new THREE.Vector3(raio * Math.cos(a), 0, raio * Math.sin(a))); }
        piv.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(anel), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 })));
        tl.fromTo(piv.rotation, { y: fase }, { y: fase + Math.PI * 1.2, duration: D, ease: "none" }, 0);
        return piv;
      });
      tl.fromTo(terra.rotation, { y: 0 }, { y: 1.4, duration: D, ease: "none" }, 0);
      tl.fromTo(terra.scale, { x: 0.4, y: 0.4, z: 0.4 }, { x: esc0, y: esc0, z: esc0, duration: 1.2, ease: "power3.out" }, 0);
      const a = t("decades", 0, 3.6) - 0.1;
      tl.fromTo("#gt", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4 }, a);
      legSimples(1650);
    `),
    efeitos: [
      { nome: "Globo 3D com órbitas", de: 0, ate: 7.5, prompt: "Faz um globo 3D (three.js) em linhas de latitude e longitude azul-claras com pontinhos acesos na superfície, girando devagar sobre fundo de estrelas, com 3 satélites (corpo metálico e painel solar) orbitando em anéis inclinados. Tudo determinístico, sem aleatório sem semente." },
      { nome: "Título com duas fontes", de: 3.4, ate: 7.5, prompt: "Título no alto em duas fontes: palavra principal em Geist 800 ~110 px e o complemento em Fraunces itálica azul-clara, entrando subindo na palavra falada." },
      L(0, 7.5),
    ],
  },
  {
    id: "3d-cubos", seg: "C4", video: false, dur: 7, titulo: "Grade de cubos em onda",
    desc: "Centenas de cubos 3D formando uma onda que reage à narração.",
    fundo: "claro",
    three: true,
    css: `#ct3{position:absolute;left:70px;right:70px;top:190px;color:#0f172a;opacity:0}#ct3 b{display:block;font-weight:800;font-size:104px;letter-spacing:-.04em;line-height:1}#ct3 span{font-family:Fraunces;font-style:italic;font-weight:600;font-size:92px;color:#ea580c}`,
    html: `${CANVAS}<div id="ct3"><b>Mudanças</b><span>e extremos</span></div>`,
    js: cena(`
      cam.position.set(9, 11, 14); cam.lookAt(0, -1.5, 0); r.toneMapping = THREE.NoToneMapping; sc.environmentIntensity = 0.3; sc.add(new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.7));
      const N = 14, M = 22, n = N * M;
      const geo = new RoundedBoxGeometry(0.42, 1, 0.42, 2, 0.06);
      const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, metalness: 0.05 });
      const im = new THREE.InstancedMesh(geo, mat, n); sc.add(im);
      const cor = new THREE.Color(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), esc = new THREE.Vector3();
      const sc0 = new THREE.Color(0xcbd5e1), sc1 = new THREE.Color(0xea580c);
      const amp = { a: 0.2 };
      tl.to(amp, { a: 1.8, duration: 1.4, ease: "power2.inOut" }, t("extremes", 0, 2.4) - 0.6);
      antes = () => {
        const tt = tl.time();
        for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
          const k = i * M + j, x = (i - N / 2) * 0.5, z = (j - M / 2) * 0.5, d = Math.sqrt(x * x + z * z);
          const h = 0.25 + amp.a * (0.5 + 0.5 * Math.sin(d * 1.3 - tt * 3.2));
          pos.set(x, h / 2 - 2, z); esc.set(1, h, 1); m4.compose(pos, q, esc); im.setMatrixAt(k, m4);
          cor.copy(sc0).lerp(sc1, Math.min(1, (h - 0.25) / 2)); im.setColorAt(k, cor);
        }
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      };
      tl.fromTo("#ct3", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4 }, t("changes", 0, 1.8) - 0.1);
      legSimples(1650);
    `),
    efeitos: [
      { nome: "Grade de cubos em onda", de: 0, ate: 7, prompt: "Faz um fundo 3D de grade de cubos (three.js, InstancedMesh, ~300 cubos arredondados) vista de cima em diagonal, formando uma onda que sai do centro; a altura e a cor (de cinza-claro para laranja) aumentam na palavra de tensão da fala." },
      L(0, 7),
    ],
  },
  {
    id: "3d-numero", seg: "PA", dur: 7.5, titulo: "Número 3D",
    desc: "O número falado vira um bloco 3D com espessura, que gira e para de frente.",
    css: `#n3w{position:absolute;left:0;right:0;top:1000px;height:400px;perspective:1600px}#n3{position:absolute;left:0;right:0;top:0;height:400px;transform-style:preserve-3d;opacity:0}#n3 div{position:absolute;left:0;right:0;text-align:center;font-family:Anton;font-size:340px;line-height:400px}#n3l{position:absolute;left:0;right:0;top:1420px;text-align:center;opacity:0}#n3l span{display:inline-block;font-weight:800;font-size:48px;background:#fff;color:#111;border-radius:16px;padding:8px 26px}`,
    html: `<div id="n3w"><div id="n3"></div></div><div id="n3l"><span>anos dando aula</span></div>`,
    js() {
      var c = document.getElementById("n3");
      for (var i = 18; i >= 0; i--) {
        var l = i === 0 ? 98 : 30 + (18 - i) * 1.6;
        add('<div style="transform:translateZ(' + (-i * 3) + 'px);color:hsl(44,100%,' + l.toFixed(0) + '%)' + (i === 0 ? ';color:#FFC400;text-shadow:0 0 1px #000' : "") + '">12,5</div>', c);
      }
      var a = t("12", 0, 1.6) - 0.15;
      tl.fromTo("#n3", { opacity: 0, rotationY: -110, rotationX: 25, scale: 0.6 }, { opacity: 1, rotationY: 18, rotationX: -8, scale: 1, duration: 1, ease: "power3.out" }, a);
      tl.to("#n3", { rotationY: -14, rotationX: 6, duration: 2.6, ease: "sine.inOut" }, a + 1);
      tl.fromTo("#n3l", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, a + 0.6);
      tl.to("#n3,#n3l", { opacity: 0, duration: 0.25 }, a + 3.8);
      legSimples(1620);
    },
    efeitos: [{ nome: "Número 3D", de: 1.4, ate: 5.5, prompt: "Quando ele falar o número, transforma em número 3D com espessura (camadas empilhadas em profundidade, frente amarela #FFC400 e laterais mais escuras), entrando girando de -110 graus e parando quase de frente com balanço leve; rótulo branco embaixo. Só número falado." }, L(0, 7.5)],
  },
];
