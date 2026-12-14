export const grupo = "Gerado do zero · anúncio";

const trilha = (d) => `<audio id="tri" src="assets/batida.wav" data-start="0" data-duration="${d}" data-track-index="8" data-volume="0.7"></audio>`;
const T = "Trilha: batida simples gerada (sem direitos de terceiros).";

export default [
  {
    id: "ad-popart", dur: 6, titulo: "Pop-art",
    desc: "Quadrinho com retícula, contorno grosso, explosão de \"NOVO!\" e cores primárias.",
    css: `#bg{position:absolute;inset:0;background:#ffd400}#bg:after{content:"";position:absolute;inset:0;background:radial-gradient(circle,#ff2d55 28%,transparent 31%) 0 0/34px 34px;opacity:.35}#qd{position:absolute;left:90px;top:330px;width:900px;height:900px;border:16px solid #111;background:#fff;overflow:hidden;box-shadow:24px 24px 0 #111}#qd img{width:100%;height:100%;object-fit:cover;filter:contrast(1.25) saturate(1.4)}#qd:after{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(0,0,0,.35) 22%,transparent 25%) 0 0/14px 14px;mix-blend-mode:multiply}#bs{position:absolute;left:600px;top:180px;width:420px;height:420px}#tx{position:absolute;left:70px;top:1330px;font-family:Bangers;font-size:170px;line-height:.9;color:#111;letter-spacing:.02em}#tx span{display:inline-block;background:#00a3ff;color:#fff;padding:0 20px;border:10px solid #111;transform:rotate(-2deg)}`,
    html: `<div id="bg"></div><div id="qd"><img id="qi" src="assets/cafe.jpg"></div><svg id="bs" viewBox="0 0 200 200"><polygon points="100,5 120,60 175,30 145,85 198,105 145,120 170,178 115,145 100,198 85,145 30,178 55,120 2,105 55,85 25,30 80,60" fill="#ff2d55" stroke="#111" stroke-width="6"/><text x="100" y="118" text-anchor="middle" font-family="Bangers" font-size="54" fill="#fff" stroke="#111" stroke-width="2">NOVO!</text></svg><div id="tx">CAFÉ<br><span>FRESQUINHO</span></div>${trilha(6)}`,
    js() {
      tl.fromTo("#qd", { scale: 0.4, rotation: -12, opacity: 0 }, { scale: 1, rotation: -2, opacity: 1, duration: 0.45, ease: "back.out(1.8)" }, 0);
      tl.fromTo("#qi", { scale: 1.3 }, { scale: 1.05, duration: D, ease: "none" }, 0);
      tl.fromTo("#bs", { scale: 0, rotation: -60, transformOrigin: "50% 50%" }, { scale: 1, rotation: 10, duration: 0.35, ease: "back.out(2.5)" }, 1);
      tl.to("#bs", { scale: 1.08, duration: 0.25, yoyo: true, repeat: 7, ease: "sine.inOut" }, 1.35);
      tl.fromTo("#tx", { y: 300, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }, 1.5);
    },
    efeitos: [{ nome: "Pop-art", de: 0, ate: 6, prompt: "Faz um anúncio em estilo pop-art: fundo amarelo com retícula rosa, foto do produto num quadro de quadrinho com contorno preto de 16 px e sombra chapada, explosão vermelha \"NOVO!\" pulsando, título em Bangers com palavra numa tarja azul inclinada. Entradas com quique. " + T }],
  },
  {
    id: "ad-suico", dur: 6, titulo: "Suíço (grade tipográfica)",
    desc: "Grade rígida, tipografia enorme alinhada à esquerda, fios finos e um círculo vermelho.",
    css: `#bg{position:absolute;inset:0;background:#f4f4f0}.fio{position:absolute;background:#111;height:3px;left:70px;right:70px;transform-origin:0 50%}#tc{position:absolute;left:70px;top:260px;font-family:InterV;font-weight:800;font-size:250px;letter-spacing:-.06em;line-height:.85;color:#111}#tc div{overflow:hidden}#tc span{display:block}#ci{position:absolute;left:610px;top:900px;width:400px;height:400px;border-radius:50%;background:#e30613}#im{position:absolute;left:70px;top:1000px;width:500px;height:500px;overflow:hidden}#im img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.2)}.lg{position:absolute;font-family:InterV;font-weight:600;font-size:34px;color:#111}`,
    html: `<div id="bg"></div><div class="fio" id="f1" style="top:220px"></div><div class="fio" id="f2" style="top:960px"></div><div class="fio" id="f3" style="top:1560px"></div><div id="tc"><div><span id="s1">Café</span></div><div><span id="s2">puro.</span></div></div><div id="ci"></div><div id="im"><img src="assets/cafe2.jpg"></div><div class="lg" style="left:70px;top:170px">Torra média</div><div class="lg" style="left:610px;top:1600px">Moído na hora<br>Todo dia</div>${trilha(6)}`,
    js() {
      ["#f1", "#f2", "#f3"].forEach(function (f, i) { tl.fromTo(f, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.inOut" }, i * 0.12); });
      tl.fromTo("#s1", { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "power4.out" }, 0.4);
      tl.fromTo("#s2", { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "power4.out" }, 0.55);
      tl.fromTo("#ci", { scale: 0 }, { scale: 1, duration: 0.6, ease: "power3.out" }, 1);
      tl.fromTo("#im", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "power3.inOut" }, 1.2);
      tl.fromTo(".lg", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.8);
      tl.to("#ci", { x: -40, duration: 3.5, ease: "sine.inOut" }, 2);
    },
    efeitos: [{ nome: "Suíço (grade tipográfica)", de: 0, ate: 6, prompt: "Faz um anúncio em estilo suíço: fundo off-white, grade rígida com fios pretos de 3 px que se desenham, título enorme em Inter 800 alinhado à esquerda saindo de máscara, foto em preto e branco revelada por cortina e um círculo vermelho #e30613. Textos pequenos alinhados à grade. " + T }],
  },
  {
    id: "ad-duotone", dur: 6, titulo: "Duotone",
    desc: "Foto em duas cores fortes, texto vertical gigante e cortes no ritmo da batida.",
    css: `.dt{position:absolute;inset:0;overflow:hidden;opacity:0}.dt img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.3)}.dt:before{content:"";position:absolute;inset:0;background:#ff6a3d;mix-blend-mode:multiply;z-index:1}.dt:after{content:"";position:absolute;inset:0;background:#1b1464;mix-blend-mode:lighten;z-index:2}#dv{position:absolute;left:40px;top:0;bottom:0;writing-mode:vertical-rl;transform:rotate(180deg);font-family:Anton;font-size:230px;color:#fff;line-height:1;mix-blend-mode:overlay;z-index:4}#dl{position:absolute;right:70px;bottom:220px;text-align:right;color:#fff;z-index:4;opacity:0}#dl b{display:block;font-weight:800;font-size:90px;letter-spacing:-.03em}#dl span{font-family:Fraunces;font-style:italic;font-size:70px}`,
    html: `<div class="dt" id="d1"><img id="di1" src="assets/cafe.jpg"></div><div class="dt" id="d2"><img id="di2" src="assets/cafe2.jpg"></div><div class="dt" id="d3"><img id="di3" src="assets/mesa.jpg"></div><div id="dv">MANHÃ</div><div id="dl"><b>Primeiro gole</b><span>do dia</span></div>${trilha(6)}`,
    js() {
      [0, 1, 2, 3, 4, 5].forEach(function (k) {
        var n = (k % 3) + 1, a = k;
        tl.set(".dt", { opacity: 0 }, a); tl.set("#d" + n, { opacity: 1 }, a);
        tl.fromTo("#di" + n, { scale: 1.25 }, { scale: 1.1, duration: 1, ease: "power2.out" }, a);
      });
      tl.fromTo("#dv", { yPercent: 30 }, { yPercent: -10, duration: D, ease: "none" }, 0);
      tl.fromTo("#dl", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.4 }, 2);
    },
    efeitos: [{ nome: "Duotone", de: 0, ate: 6, prompt: "Faz um anúncio em duotone: fotos em duas cores (laranja #ff6a3d nas sombras e azul-escuro #1b1464 nas luzes), uma troca seca a cada batida (1 s) com zoom curto, palavra gigante vertical em Anton com mesclagem overlay atravessando a tela e a chamada embaixo à direita. " + T }],
  },
  {
    id: "ad-chapado", dur: 6, titulo: "Vetor chapado",
    desc: "Ilustração em formas planas que se monta peça por peça, com cor sólida de fundo.",
    css: `#bg{position:absolute;inset:0;background:#2f6b4f}#vc{position:absolute;left:190px;top:420px;width:700px;height:800px}#vt{position:absolute;left:0;right:0;top:1300px;text-align:center;color:#fdf6e3;opacity:0}#vt b{display:block;font-weight:800;font-size:110px;letter-spacing:-.04em}#vt span{font-family:Fraunces;font-style:italic;font-size:76px;color:#f6c453}`,
    html: `<div id="bg"></div><svg id="vc" viewBox="0 0 700 800"><ellipse id="pv" cx="330" cy="700" rx="300" ry="50" fill="#245540"/><path id="xc" d="M120 300 L540 300 L500 680 Q490 720 450 720 L210 720 Q170 720 160 680 Z" fill="#fdf6e3"/><path id="al" d="M540 360 C 660 360, 660 560, 520 560" fill="none" stroke="#fdf6e3" stroke-width="42"/><rect id="fx" x="150" y="430" width="370" height="90" fill="#e4572e"/><ellipse id="tp" cx="330" cy="300" rx="210" ry="34" fill="#6b3e26"/><g fill="none" stroke="#fdf6e3" stroke-width="18" stroke-linecap="round" opacity=".9"><path id="v1" d="M260 230 C 230 180, 290 150, 260 90"/><path id="v2" d="M340 230 C 310 170, 370 140, 340 70"/><path id="v3" d="M420 230 C 390 180, 450 150, 420 90"/></g></svg><div id="vt"><b>Feito na hora</b><span>do jeito certo</span></div>${trilha(6)}`,
    js() {
      tl.fromTo("#bg", { backgroundColor: "#f6c453" }, { backgroundColor: "#2f6b4f", duration: 0.01 }, 0.6);
      tl.fromTo("#pv", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, 0);
      tl.fromTo("#xc", { y: 600, transformOrigin: "50% 100%" }, { y: 0, duration: 0.45, ease: "back.out(1.4)" }, 0.15);
      tl.fromTo("#al", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.35 }, 0.6);
      tl.fromTo("#fx", { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.35, ease: "power3.out" }, 0.8);
      tl.fromTo("#tp", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, 1);
      ["#v1", "#v2", "#v3"].forEach(function (v, i) { tl.fromTo(v, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.5 }, 1.3 + i * 0.12); tl.to(v, { y: -12, duration: 0.8, yoyo: true, repeat: 3, ease: "sine.inOut" }, 1.8 + i * 0.1); });
      tl.fromTo("#vt", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4 }, 1.9);
    },
    efeitos: [{ nome: "Vetor chapado", de: 0, ate: 6, prompt: "Faz um anúncio em vetor chapado: ilustração do produto em formas planas (SVG, 3 a 4 cores, sem degradê) que se monta peça por peça com quique, fundo de cor sólida que troca no primeiro corte, vapor/detalhes desenhados em traço, título Geist 800 com apoio em Fraunces itálica. " + T }],
  },
  {
    id: "ad-diorama", dur: 6, titulo: "Diorama de papel",
    desc: "Camadas de papel recortado com sombra, em profundidade, deslizando em paralaxe.",
    css: `#ceu{position:absolute;inset:0;background:linear-gradient(#ffe2c4,#ffc9a3)}.cp{position:absolute;left:-100px;width:1280px;filter:drop-shadow(0 -10px 14px rgba(90,40,10,.25))}#sol{position:absolute;left:640px;top:330px;width:240px;height:240px;border-radius:50%;background:#ff8a4c;filter:drop-shadow(0 8px 12px rgba(90,40,10,.25))}#xi{position:absolute;left:330px;top:1070px;width:420px}#dt{position:absolute;left:0;right:0;top:170px;text-align:center;color:#5a2d12}#dt b{display:block;font-family:Fraunces;font-weight:600;font-size:120px;line-height:1}#dt span{font-weight:700;font-size:46px;letter-spacing:.1em}`,
    html: `<div id="ceu"></div><div id="sol"></div>
      <svg class="cp" id="c1" style="top:820px" viewBox="0 0 1280 1100"><path d="M0 200 C 200 80, 380 220, 600 120 S 1000 60, 1280 180 V1100 H0Z" fill="#f4a261"/></svg>
      <svg class="cp" id="c2" style="top:1000px" viewBox="0 0 1280 1000"><path d="M0 220 C 250 120, 450 260, 700 160 S 1100 120, 1280 240 V1000 H0Z" fill="#e76f51"/></svg>
      <svg id="xi" viewBox="0 0 420 400"><path d="M60 80 H330 L305 330 Q300 360 270 360 H120 Q90 360 85 330 Z" fill="#fff7ee" style="filter:drop-shadow(0 10px 10px rgba(90,40,10,.3))"/><path d="M330 130 C 410 130, 410 270, 315 270" fill="none" stroke="#fff7ee" stroke-width="30"/><ellipse cx="195" cy="80" rx="135" ry="22" fill="#7a4a2a"/></svg>
      <svg class="cp" id="c3" style="top:1300px" viewBox="0 0 1280 800"><path d="M0 160 C 300 60, 520 200, 760 110 S 1120 80, 1280 160 V800 H0Z" fill="#9c4a2f"/></svg>
      <div id="dt"><b>Tarde boa</b><span>COMEÇA COM CAFÉ</span></div>${trilha(6)}`,
    js() {
      tl.fromTo("#c1", { x: 60, y: 120 }, { x: -40, y: 0, duration: D, ease: "power2.out" }, 0);
      tl.fromTo("#c2", { x: -80, y: 200 }, { x: 60, y: 0, duration: D, ease: "power2.out" }, 0);
      tl.fromTo("#c3", { x: 120, y: 260 }, { x: -90, y: 0, duration: D, ease: "power2.out" }, 0);
      tl.fromTo("#sol", { y: 200 }, { y: 0, duration: 2.5, ease: "power2.out" }, 0);
      tl.fromTo("#xi", { y: 400, rotation: -8 }, { y: 0, rotation: 0, duration: 0.8, ease: "back.out(1.4)" }, 0.8);
      tl.fromTo("#dt", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.5 }, 1.4);
    },
    efeitos: [{ nome: "Diorama de papel", de: 0, ate: 6, prompt: "Faz um anúncio em diorama de papel: 3 a 4 camadas de morros/recortes em tons quentes com sombra projetada, cada camada deslizando em velocidade diferente (paralaxe), sol subindo e o produto em papel entrando com quique no meio; título em Fraunces. " + T }],
  },
  {
    id: "ad-neon", dur: 6, titulo: "Linhas de neon (wireglow)",
    desc: "Contorno do produto desenhado em luz, sobre chão de grade em perspectiva.",
    fundo: "escuro",
    css: `#bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,#1a1033,#05040a 70%)}#chao{position:absolute;left:-540px;right:-540px;top:1250px;height:900px;transform:perspective(600px) rotateX(62deg);transform-origin:50% 0;background:repeating-linear-gradient(90deg,rgba(0,229,255,.5) 0 3px,transparent 3px 90px),repeating-linear-gradient(0deg,rgba(0,229,255,.5) 0 3px,transparent 3px 90px)}#wg{position:absolute;left:190px;top:460px;width:700px;height:760px;filter:drop-shadow(0 0 8px #00e5ff) drop-shadow(0 0 24px #00b3ff)}#wt{position:absolute;left:0;right:0;top:180px;text-align:center;font-weight:800;font-size:120px;letter-spacing:.08em;color:#e9fbff;text-shadow:0 0 10px #00e5ff,0 0 40px #00b3ff;opacity:0}`,
    html: `<div id="bg"></div><div id="chao"></div><svg id="wg" viewBox="0 0 700 760" fill="none" stroke="#bff6ff" stroke-width="6" stroke-linecap="round"><path id="w1" d="M130 230 L570 230 L530 650 Q520 690 480 690 L220 690 Q180 690 170 650 Z"/><path id="w2" d="M570 290 C 690 290, 690 500, 545 500"/><ellipse id="w3" cx="350" cy="230" rx="220" ry="36"/><path id="w4" d="M150 330 L550 330 M160 430 L540 430 M170 530 L530 530" stroke="#ff4fd8" stroke-width="4"/><path id="w5" d="M280 160 C 250 110, 310 80, 280 20 M420 160 C 390 110, 450 80, 420 20" stroke="#ff4fd8"/></svg><div id="wt">ESPRESSO</div>${trilha(6)}`,
    js() {
      tl.fromTo("#chao", { backgroundPositionY: "0px" }, { backgroundPositionY: "540px", duration: D, ease: "none" }, 0);
      tl.fromTo("#w1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, ease: "power1.inOut" }, 0.2);
      tl.fromTo("#w3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 }, 0.9);
      tl.fromTo("#w2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.5 }, 1.1);
      tl.fromTo("#w4", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 }, 1.5);
      tl.fromTo("#w5", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 }, 1.9);
      [2.4, 2.47, 2.55, 2.62].forEach(function (a, i) { tl.set("#wt", { opacity: i % 2 ? 0.2 : 1 }, a); });
      tl.set("#wt", { opacity: 1 }, 2.7);
    },
    efeitos: [{ nome: "Linhas de neon (wireglow)", de: 0, ate: 6, prompt: "Faz um anúncio em linhas de neon: fundo escuro, chão de grade ciano em perspectiva andando, contorno do produto desenhado em luz (drawSVG com brilho ciano e detalhes rosa) e o nome acendendo com piscadas. " + T }],
  },
  {
    id: "ad-riso", dur: 6, titulo: "Risografia",
    desc: "Duas tintas fora de registro (rosa e azul), granulado e tremor de impressão.",
    css: `#pp{position:absolute;inset:0;background:#f7f2e8}.ly{position:absolute;inset:0;mix-blend-mode:multiply}.ly .im{position:absolute;left:140px;top:520px;width:800px;height:800px;overflow:hidden;border-radius:50%}.ly img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.8) brightness(1.15)}#la .im:after,#lb .im:after{content:"";position:absolute;inset:0;mix-blend-mode:screen}#la .im:after{background:#ff48b0}#lb .im:after{background:#0078bf}.ly .tx{position:absolute;left:70px;top:170px;font-family:Anton;font-size:190px;line-height:.9}#la .tx{color:#ff48b0}#lb .tx{color:#0078bf}#gr{position:absolute;inset:0;opacity:.22;background:repeating-radial-gradient(circle at 20% 30%,#000 0 1px,transparent 1px 3px),repeating-radial-gradient(circle at 70% 60%,#000 0 1px,transparent 1px 5px);mix-blend-mode:multiply}#rb{position:absolute;left:70px;bottom:260px;font-family:Elite;font-size:50px;color:#0078bf}`,
    html: `<div id="pp"></div><div class="ly" id="la"><div class="im"><img src="assets/cafe2.jpg"></div><div class="tx">FEIRA<br>DO CAFÉ</div></div><div class="ly" id="lb"><div class="im"><img src="assets/cafe2.jpg"></div><div class="tx">FEIRA<br>DO CAFÉ</div></div><div id="rb">sábado · praça central · grátis</div><div id="gr"></div>${trilha(6)}`,
    js() {
      tl.fromTo("#la", { x: -60, y: 30, opacity: 0 }, { x: -8, y: 5, opacity: 1, duration: 0.5, ease: "power3.out" }, 0);
      tl.fromTo("#lb", { x: 60, y: -30, opacity: 0 }, { x: 8, y: -5, opacity: 1, duration: 0.5, ease: "power3.out" }, 0.15);
      tl.to("#la", { x: -14, duration: 0.18, repeat: Math.floor(D / 0.36), yoyo: true, ease: "steps(1)" }, 0.6);
      tl.fromTo("#rb", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "steps(3)" }, 1.2);
    },
    efeitos: [{ nome: "Risografia", de: 0, ate: 6, prompt: "Faz no estilo risografia: duas tintas (rosa #ff48b0 e azul #0078bf) em multiplicação sobre papel creme, a mesma imagem e o mesmo título nas duas cores levemente fora de registro, granulado de impressão e um tremor em degraus entre as camadas. " + T }],
  },
];
