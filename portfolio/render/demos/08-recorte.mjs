export const grupo = "Edição · recorte da pessoa";

const L = (de, ate) => ({ nome: "Legenda simples", de, ate, prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." });
const pessoa = (arq, dur, estilo = "") => `<div id="pw" style="position:absolute;inset:0;${estilo}"><video id="vp" class="clip" src="assets/${arq}" data-media-start="0" data-start="0" data-duration="${dur}" data-track-index="3" muted playsinline style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover"></video></div>`;
const RECORTE = "Recorta a pessoa do fundo com o modelo local (hyperframes remove-background → WebM com transparência) e usa o recorte como camada separada.";

export default [
  {
    id: "rec-texto-atras", seg: "P3", dur: 6.6, titulo: "Texto atrás da pessoa",
    desc: "Palavra gigante entre o fundo e a pessoa: a cabeça passa na frente do texto.",
    css: `#ta{position:absolute;left:0;right:0;top:260px;text-align:center;font-family:Anton;font-size:330px;line-height:.86;color:#fff;letter-spacing:-.01em}#ta span{display:block;opacity:0}#ta span+span{color:#FFC400}`,
    html: ({ camada, dur }) => `${camada("")}<div id="ta"><span id="ta1">O QUE</span><span id="ta2">VEM DEPOIS</span></div>${pessoa("pessoa-prof.webm", dur)}`,
    js() {
      tl.fromTo("#ta1", { opacity: 0, y: 120 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.3);
      tl.fromTo("#ta2", { opacity: 0, y: 120 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.55);
      tl.to("#ta", { y: -60, duration: 5, ease: "none" }, 0.9);
      legSimples(1600);
    },
    efeitos: [{ nome: "Texto atrás da pessoa", de: 0.3, ate: 6.6, prompt: "Põe texto atrás da pessoa: " + RECORTE + " Ordem das camadas: vídeo original, texto gigante (Anton ~330 px, segunda linha amarela) no alto da tela, e o recorte da pessoa por cima, para a cabeça passar na frente das letras. O texto sobe devagar." }, L(0, 6.6)],
  },
  {
    id: "rec-contorno", seg: "P3", video: false, dur: 6.6, titulo: "Pessoa adesivo",
    desc: "A pessoa recortada com borda branca, como figurinha, sobre um fundo de cor.",
    css: `#fa{position:absolute;inset:0;background:#ff5a36}#fa:after{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(255,255,255,.22) 26%,transparent 29%) 0 0/40px 40px}#pw{filter:drop-shadow(8px 0 0 #fff) drop-shadow(-8px 0 0 #fff) drop-shadow(0 8px 0 #fff) drop-shadow(0 -8px 0 #fff) drop-shadow(0 26px 30px rgba(0,0,0,.35));transform-origin:540px 1500px}#ad{position:absolute;left:60px;top:150px;font-family:Bangers;font-size:150px;line-height:.9;color:#fff;text-shadow:6px 6px 0 #111;transform:rotate(-5deg);opacity:0}#ad2{position:absolute;right:70px;top:1150px;background:#111;color:#fff;font-weight:800;font-size:48px;padding:14px 28px;border-radius:40px;transform:rotate(4deg);opacity:0}`,
    html: ({ dur }) => `<div id="fa"></div><div id="ad">ORIENTAR<br>O FUTURO</div>${pessoa("pessoa-prof.webm", dur, "top:220px")}<div id="ad2">professor</div>`,
    js() {
      tl.fromTo("#pw", { scale: 0.3, rotation: -14, opacity: 0 }, { scale: 0.86, rotation: 3, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }, 0.1);
      tl.to("#pw", { rotation: -2, duration: 3, ease: "sine.inOut" }, 0.6);
      tl.fromTo("#ad", { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 0.5);
      tl.fromTo("#ad2", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 1.2);
      legSimples(1700);
    },
    efeitos: [{ nome: "Pessoa adesivo", de: 0.1, ate: 6.6, prompt: "Transforma a pessoa em adesivo: " + RECORTE + " Borda branca de 8 px em volta (drop-shadow nos 4 lados) e sombra suave, sobre fundo de cor sólida com bolinhas; entra girando e crescendo com quique, título em Bangers com sombra chapada e uma pílula preta de apoio." }, L(0, 6.6)],
  },
  {
    id: "rec-troca-fundo", seg: "C1", video: false, dur: 7.5, titulo: "Troca de fundo",
    desc: "A pessoa sai da sala e aparece na frente de outra cena, sem tela verde.",
    css: `#fd{position:absolute;inset:0;overflow:hidden}#fd video{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover;filter:brightness(.8) saturate(1.1)}#ori{position:absolute;inset:0}#ori video{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover}#pw{filter:drop-shadow(0 0 40px rgba(120,180,255,.35)) brightness(1.03)}#cor{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,30,80,.35),transparent 50%);pointer-events:none}`,
    html: ({ dur }) => `<div id="fd"><video id="vf" class="clip" src="assets/terra.mp4" data-media-start="0" data-start="0" data-duration="${dur}" data-track-index="1" muted playsinline></video></div><div id="ori"><video id="vo" class="clip" src="assets/base-cientista.mp4" data-media-start="10.1" data-start="0" data-duration="${dur}" data-track-index="2" muted playsinline></video></div>${pessoa("pessoa-cient.webm", dur)}<div id="cor"></div>`,
    js() {
      var a = t("space", 0, 3) - 0.1;
      tl.fromTo("#ori", { clipPath: "inset(0% 0 0 0)" }, { clipPath: "inset(100% 0 0 0)", duration: 0.6, ease: "power3.inOut" }, a);
      tl.fromTo("#cor", { opacity: 0 }, { opacity: 1, duration: 0.6 }, a);
      tl.fromTo("#vf", { scale: 1.3 }, { scale: 1.1, duration: D, ease: "none" }, 0);
      legSimples(1600);
    },
    efeitos: [{ nome: "Troca de fundo", de: 2.9, ate: 7.5, prompt: "Troca o fundo sem tela verde: " + RECORTE + " Na palavra que puxa o assunto, uma cortina tira o fundo original de baixo para cima e revela a nova cena (vídeo ou imagem) atrás da pessoa; ajusta a cor da pessoa com um leve brilho na borda e degradê embaixo para casar com o fundo." }, L(0, 7.5)],
  },
  {
    id: "rec-telao", seg: "C1", video: false, dur: 7.5, titulo: "Telão atrás",
    desc: "A pessoa num estúdio escuro, com um telão em perspectiva mostrando imagens atrás dela.",
    fundo: "escuro",
    css: `#est{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 35%,#1e293b,#020617 70%)}#tw{position:absolute;left:0;right:0;top:120px;height:1000px;perspective:1400px}#tel{position:absolute;left:90px;top:80px;width:900px;height:620px;border-radius:24px;overflow:hidden;transform:rotateY(-14deg);box-shadow:0 0 120px rgba(56,189,248,.45),0 0 0 10px #0f172a}#tel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}#tel:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 5px)}#chao{position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(#0b1224,#020617)}#refl{position:absolute;left:180px;right:180px;top:1290px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(56,189,248,.35),transparent 70%)}#pw{transform-origin:540px 1920px}`,
    html: ({ dur }) => `<div id="est"></div><div id="tw"><div id="tel"><img id="t1" src="assets/terra-apollo17.jpg"><img id="t2" src="assets/america-do-sul.jpg"></div></div><div id="chao"></div><div id="refl"></div>${pessoa("pessoa-cient.webm", dur, "top:330px")}`,
    js() {
      gsap.set("#pw", { scale: 0.86 });
      tl.fromTo("#tel", { opacity: 0, rotationY: -40 }, { opacity: 1, rotationY: -14, duration: 0.7, ease: "power3.out" }, 0.2);
      tl.fromTo("#t1", { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.5);
      var a = t("observing", 0, 5.8) - 0.2;
      tl.to("#t1", { opacity: 0, duration: 0.3 }, a);
      tl.fromTo("#t2", { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 0.5 }, a);
      legSimples(1650);
    },
    efeitos: [{ nome: "Telão atrás", de: 0.2, ate: 7.5, prompt: "Põe a pessoa num estúdio com telão: " + RECORTE + " Fundo azul-escuro, telão grande atrás em perspectiva (rotateY -14°) com brilho azul e linhas de varredura, trocando de imagem na palavra que cita cada uma; reflexo de luz no chão e a pessoa na frente." }, L(0, 7.5)],
  },
  {
    id: "rec-planos", seg: "C1", video: false, dur: 7.5, titulo: "Planos em profundidade (2.5D)",
    desc: "Fundo, texto e pessoa em camadas que se movem em velocidades diferentes.",
    fundo: "escuro",
    css: `#p0{position:absolute;inset:-80px;overflow:hidden}#p0 img{width:100%;height:100%;object-fit:cover;filter:brightness(.75)}#p1{position:absolute;left:0;right:0;top:300px;text-align:center;font-family:Anton;font-size:250px;line-height:.88;color:#fff;opacity:0;text-shadow:0 20px 60px rgba(0,0,0,.4)}#pw{transform-origin:540px 1200px}`,
    html: ({ dur }) => `<div id="p0"><img src="assets/terra-apollo17.jpg"></div><div id="p1">NOSSO<br>PLANETA</div>${pessoa("pessoa-cient.webm", dur)}`,
    js() {
      tl.fromTo("#p0", { scale: 1.0, x: 30 }, { scale: 1.08, x: -30, duration: D, ease: "sine.inOut" }, 0);
      tl.fromTo("#p1", { scale: 0.9, x: 50 }, { scale: 1.15, x: -50, duration: D, ease: "sine.inOut" }, 0);
      tl.fromTo("#pw", { scale: 1.0, x: 80 }, { scale: 1.22, x: -80, duration: D, ease: "sine.inOut" }, 0);
      tl.fromTo("#p1", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.4);
      legSimples(1650);
    },
    efeitos: [{ nome: "Planos em profundidade (2.5D)", de: 0, ate: 7.5, prompt: "Monta planos em profundidade (2.5D): " + RECORTE + " Três camadas — fundo, título gigante e pessoa — com o mesmo movimento de câmera mas intensidades diferentes (fundo 1,00→1,08, texto 0,9→1,15, pessoa 1,00→1,22 com deriva lateral oposta), criando paralaxe." }, L(0, 7.5)],
  },
];
