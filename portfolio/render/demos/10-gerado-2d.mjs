export const grupo = "Gerado do zero · 2D animado";

const trilha = (d) => `<audio id="tri" src="assets/batida.wav" data-start="0" data-duration="${d}" data-track-index="8" data-volume="0.7"></audio>`;
const T = " Trilha: batida simples gerada.";
const V = " Narração: a voz que eu mandar (ou locução gerada), com legenda simples embaixo.";
const L = (de, ate) => ({ nome: "Legenda simples", de, ate, prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." });

export default [
  {
    id: "g2-logo", dur: 6, titulo: "Abertura de logo",
    desc: "Formas geométricas se juntam, viram o símbolo da marca e o nome entra com um brilho passando.",
    fundo: "escuro",
    css: `#lg{position:absolute;left:290px;top:560px;width:500px;height:500px}#nm{position:absolute;left:0;right:0;top:1130px;text-align:center;font-weight:900;font-size:120px;letter-spacing:-.05em;color:#fff;overflow:hidden}#nm span{display:inline-block}#nm i{position:absolute;top:0;bottom:0;width:160px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);left:-200px}#sl{position:absolute;left:0;right:0;top:1290px;text-align:center;font-family:Fraunces;font-style:italic;font-size:58px;color:#a1a1aa;opacity:0}`,
    html: `<svg id="lg" viewBox="0 0 500 500"><circle id="a1" cx="250" cy="250" r="90" fill="#ffc400"/><rect id="a2" x="160" y="160" width="180" height="180" rx="30" fill="#3b82f6"/><path id="a3" d="M250 120 L380 360 L120 360Z" fill="#f43f5e"/><circle id="anel" cx="250" cy="250" r="220" fill="none" stroke="#fff" stroke-width="10"/></svg><div id="nm"><span id="nmt">SUA MARCA</span><i id="br"></i></div><div id="sl">a frase da sua marca</div>${trilha(6)}`,
    js() {
      tl.fromTo("#a1", { x: -500, y: -400, scale: 0.4, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }, 0);
      tl.fromTo("#a2", { x: 500, y: -300, rotation: 90, scale: 0.4, transformOrigin: "50% 50%" }, { x: 0, y: 0, rotation: 45, scale: 1, duration: 0.7, ease: "power3.out" }, 0.1);
      tl.fromTo("#a3", { x: 0, y: 600, scale: 0.4, transformOrigin: "50% 60%" }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }, 0.2);
      tl.to("#a2", { scale: 0.62, rotation: 45, duration: 0.4, ease: "back.inOut(2)" }, 1);
      tl.to("#a3", { scale: 0.5, duration: 0.4, ease: "back.inOut(2)" }, 1);
      tl.to("#a1", { scale: 1.6, duration: 0.4, ease: "back.inOut(2)" }, 1);
      tl.fromTo("#anel", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7, ease: "power2.inOut" }, 1.1);
      tl.fromTo("#lg", { rotation: 0 }, { rotation: 360, duration: 1.2, ease: "power3.inOut" }, 0.9);
      tl.fromTo("#nmt", { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: "power4.out" }, 1.8);
      tl.fromTo("#br", { left: -200 }, { left: 1100, duration: 0.8, ease: "power2.inOut" }, 2.4);
      tl.fromTo("#sl", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 2.6);
    },
    efeitos: [{ nome: "Abertura de logo", de: 0, ate: 6, prompt: "Faz uma abertura de logo: 3 formas geométricas nas cores da marca entram de fora da tela, se juntam e giram uma volta formando o símbolo, um anel se desenha em volta, o nome sobe por uma máscara e um brilho atravessa o nome; a frase da marca entra embaixo em Fraunces itálica." + T }],
  },
  {
    id: "g2-explicador", seg: "P1", video: false, dur: 7, titulo: "Explicador com personagem",
    desc: "Personagem em vetor chapado encenando a fala, com ícones que surgem em cada ideia.",
    css: `#bg{position:absolute;inset:0;background:#fef3c7}#chao{position:absolute;left:0;right:0;top:1360px;bottom:0;background:#fcd34d}#pr{position:absolute;left:180px;top:720px;width:460px;height:700px}.ic{position:absolute;width:190px;height:190px;border-radius:50%;display:grid;place-items:center;box-shadow:0 14px 30px rgba(120,60,0,.18)}.ic svg{width:100px;height:100px}#tt{position:absolute;left:70px;right:70px;top:170px;font-weight:800;font-size:84px;letter-spacing:-.04em;color:#78350f;line-height:1}`,
    html: `<div id="bg"></div><div id="chao"></div><div id="tt">Ajudar o aluno<br>a achar o caminho</div>
      <svg id="pr" viewBox="0 0 460 700"><g id="corpo"><rect x="160" y="250" width="140" height="230" rx="60" fill="#2563eb"/><rect id="pe1" x="170" y="460" width="44" height="200" rx="22" fill="#1e3a8a"/><rect id="pe2" x="246" y="460" width="44" height="200" rx="22" fill="#1e3a8a"/><g id="braco" style="transform-origin:290px 280px"><rect x="270" y="270" width="40" height="170" rx="20" fill="#2563eb"/></g><rect x="150" y="270" width="40" height="170" rx="20" fill="#2563eb"/><circle cx="230" cy="170" r="88" fill="#fbbf9a"/><path d="M150 150 C 160 70, 300 60, 312 150 C 290 110, 180 110, 150 150Z" fill="#3f2a1d"/><circle cx="200" cy="175" r="9" fill="#1f2937"/><circle cx="262" cy="175" r="9" fill="#1f2937"/><path id="boca" d="M205 215 Q231 235 257 215" fill="none" stroke="#1f2937" stroke-width="7" stroke-linecap="round"/></g></svg>
      <div class="ic" id="c1" style="left:690px;top:640px;background:#fff"><svg viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg></div>
      <div class="ic" id="c2" style="left:760px;top:900px;background:#fff"><svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></div>
      <div class="ic" id="c3" style="left:690px;top:1160px;background:#fff"><svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></div>`,
    js() {
      tl.fromTo("#pr", { x: -600 }, { x: 0, duration: 1, ease: "power2.out" }, 0);
      tl.fromTo("#pe1", { rotation: -12, transformOrigin: "50% 0%" }, { rotation: 12, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0);
      tl.fromTo("#pe2", { rotation: 12, transformOrigin: "50% 0%" }, { rotation: -12, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0);
      tl.fromTo("#tt", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.4 }, 0.3);
      tl.fromTo("#braco", { rotation: 0 }, { rotation: -130, duration: 0.4, ease: "back.out(2)" }, t("love", 0, 1.7));
      [["#c1", t("helping", 0, 1.9)], ["#c2", t("find", 0, 4.6)], ["#c3", t("helping", 5.5, 6.4) - 0.2]].forEach(function (p) { tl.fromTo(p[0], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.4)" }, p[1]); });
      tl.to("#boca", { attr: { d: "M200 210 Q231 250 262 210" }, duration: 0.2 }, 1.9);
      legSimples(1600);
    },
    efeitos: [{ nome: "Personagem em vetor", de: 0, ate: 7, prompt: "Faz um explicador em vetor chapado: personagem simples (formas arredondadas, 4 a 5 cores, sem degradê) entra andando, aponta e sorri no tempo da fala; um ícone em círculo branco salta com quique a cada ideia; título no alto em Geist 800 marrom sobre fundo creme." + V }, L(0, 7)],
  },
  {
    id: "g2-giz-luminoso", seg: "P5", video: false, dur: 7, titulo: "Giz luminoso",
    desc: "Desenhos em traço de luz num fundo escuro e a frase acendendo palavra por palavra.",
    fundo: "escuro",
    css: `#bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#151a24,#06070a 70%)}#gs{position:absolute;left:0;top:180px;width:1080px;height:1100px;filter:drop-shadow(0 0 6px #ffd76a) drop-shadow(0 0 18px rgba(255,200,80,.6))}#fr{position:absolute;left:70px;right:70px;top:1320px;text-align:center;font-family:Caveat;font-weight:700;font-size:100px;line-height:1.05}#fr span{color:rgba(255,255,255,.14);transition:none}`,
    html: `<div id="bg"></div><svg id="gs" viewBox="0 0 1080 1100" fill="none" stroke="#fff3c4" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
      <path id="h1" d="M300 700 L300 420 L480 300 L660 420 L660 700 Z M420 700 L420 560 L540 560 L540 700"/>
      <path id="h2" d="M720 380 C 720 300, 860 300, 860 380 C 860 430, 820 450, 815 500 L765 500 C 760 450, 720 430, 720 380 Z M770 540 L810 540"/>
      <path id="h3" d="M180 820 C 330 780, 520 860, 700 800 S 900 780, 940 800"/>
      <path id="h4" d="M790 250 L790 200 M720 280 L690 250 M860 280 L890 250"/></svg>
      <div id="fr"><span id="f0">uma </span><span id="f1">vida </span><span id="f2">boa</span></div>`,
    js() {
      tl.fromTo("#h1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.6, ease: "power1.inOut" }, 0.2);
      tl.fromTo("#h3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.8 }, 1.4);
      tl.fromTo("#h2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.9 }, t("live", 0, 2.4) - 0.6);
      tl.fromTo("#h4", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.3 }, t("good", 0, 2.7) + 0.2);
      [["#f0", t("a", 2, 2.6)], ["#f1", t("live", 0, 2.4)], ["#f2", t("good", 0, 2.7)]].forEach(function (p) { tl.to(p[0], { color: "#ffe38a", textShadow: "0 0 18px rgba(255,200,80,.9)", duration: 0.15 }, p[1]); });
      tl.to("#gs", { scale: 1.06, duration: D, ease: "none" }, 0);
    },
    efeitos: [
      { nome: "Traço de giz luminoso", de: 0.2, ate: 7, prompt: "Desenha a ideia em giz luminoso: traços creme com brilho dourado (drop-shadow duplo) sobre fundo quase preto, cada desenho se fazendo em 0,8 a 1,6 s (drawSVG) no tempo da fala, com zoom lento no conjunto." + V },
      { nome: "Frase acendendo", de: 2.3, ate: 7, prompt: "Escreve a frase-chave em letra de mão (Caveat ~100 px) apagada e acende cada palavra (cor dourada + brilho) no instante em que ela é falada." },
    ],
  },
  {
    id: "g2-carvao", seg: "P4", video: false, dur: 7.4, titulo: "Traço de luz sobre carvão",
    desc: "Papel escuro de carvão e desenhos em traço claro, um desenho por ideia.",
    css: `#bg{position:absolute;inset:0;background:#1d1c1a}#bg:after{content:"";position:absolute;inset:0;opacity:.5;background:repeating-linear-gradient(80deg,rgba(255,255,255,.025) 0 2px,transparent 2px 6px),repeating-linear-gradient(-30deg,rgba(0,0,0,.25) 0 3px,transparent 3px 9px)}#cv{position:absolute;left:0;top:160px;width:1080px;height:1300px;filter:url(#rug)}.ct{position:absolute;font-family:Caveat;font-weight:700;font-size:74px;color:#ece6d8;opacity:0}`,
    html: `<div id="bg"></div><svg width="0" height="0" style="position:absolute"><filter id="rug"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></svg>
      <svg id="cv" viewBox="0 0 1080 1300" fill="none" stroke="#ece6d8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
      <path id="k1" d="M140 1000 L340 1000 L340 860 L540 860 L540 720 L740 720 L740 580 L940 580"/>
      <path id="k2" d="M820 560 L820 440 C 820 400, 880 400, 880 440 L880 560 M790 470 L910 470 M850 380 m-28 0 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0"/>
      <path id="k3" d="M250 380 C 250 260, 420 260, 420 380 C 420 440, 380 470, 375 530 L295 530 C 290 470, 250 440, 250 380 Z M300 575 L370 575"/>
      <path id="k4" d="M335 240 L335 190 M240 290 L205 255 M430 290 L465 255"/></svg>
      <div class="ct" id="t1" style="left:140px;top:1180px">que trabalho?</div><div class="ct" id="t2" style="left:600px;top:900px">realização</div>`,
    js() {
      tl.fromTo("#k3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.1, ease: "power1.inOut" }, t("Figuring", 0, 1.2));
      tl.fromTo("#k4", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.3 }, t("Figuring", 0, 1.2) + 1.1);
      tl.fromTo("#t1", { opacity: 0 }, { opacity: 1, duration: 0.3 }, t("jobs", 0, 2.8));
      tl.fromTo("#k1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.4, ease: "power1.inOut" }, t("give", 0, 4.2) - 0.6);
      tl.fromTo("#k2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 }, t("fulfillment", 0, 5.6) - 0.3);
      tl.fromTo("#t2", { opacity: 0 }, { opacity: 1, duration: 0.3 }, t("fulfillment", 0, 5.6));
      legSimples(1600);
    },
    efeitos: [{ nome: "Traço de luz sobre carvão", de: 1.2, ate: 7.4, prompt: "Faz no estilo traço de luz sobre carvão: fundo de papel carvão escuro com textura, desenhos-metáfora em traço creme levemente tremido (filtro de deslocamento), um desenho por ideia se fazendo no tempo da fala, e uma palavra escrita à mão ao lado de cada um." + V }, L(0, 7.4)],
  },
  {
    id: "g2-linhas", seg: "C3", video: false, dur: 5.8, titulo: "Linha e ponto",
    desc: "Fundo preto, um traço branco fino e um ponto que atravessa o vídeo desenhando cada ideia.",
    fundo: "escuro",
    css: `#bg{position:absolute;inset:0;background:#000}#ln{position:absolute;left:0;top:0;width:1080px;height:1920px}.lb{position:absolute;font-weight:500;font-size:44px;color:#fff;letter-spacing:.06em;opacity:0}`,
    html: `<div id="bg"></div><svg id="ln" viewBox="0 0 1080 1920" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path id="trl" d="M-20 700 L200 700 C 260 700, 260 620, 320 620 C 380 620, 380 700, 440 700 C 500 700, 500 620, 560 620 L 560 620 C 600 560, 700 540, 720 600 C 800 570, 860 640, 820 690 L 600 690 C 560 690, 560 760, 600 800 C 680 880, 760 880, 840 800 C 900 740, 980 760, 1100 760"/><circle id="pt" r="16" fill="#fff" stroke="none"/></svg>
      <div class="lb" id="b1" style="left:230px;top:540px">AR</div><div class="lb" id="b2" style="left:640px;top:470px">NUVENS</div><div class="lb" id="b3" style="left:640px;top:900px">OCEANO</div>`,
    js() {
      var p = document.getElementById("trl"), L = p.getTotalLength(), o = { f: 0 };
      tl.fromTo("#trl", { drawSVG: "0%" }, { drawSVG: "100%", duration: D - 0.4, ease: "none" }, 0.2);
      tl.fromTo(o, { f: 0 }, { f: 1, duration: D - 0.4, ease: "none", onUpdate: function () { var q = p.getPointAtLength(o.f * L); var c = document.getElementById("pt"); c.setAttribute("cx", q.x); c.setAttribute("cy", q.y); } }, 0.2);
      [["#b1", t("air", 0, 1.9)], ["#b2", t("clouds", 0, 3.3)], ["#b3", t("ocean", 0, 4.1)]].forEach(function (b) { tl.fromTo(b[0], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3 }, b[1]); });
      legSimples(1600);
    },
    efeitos: [{ nome: "Linha e ponto", de: 0.2, ate: 5.8, prompt: "Faz no estilo linha e ponto: fundo preto, um único traço branco fino (3 px) que vai se desenhando pela tela formando as ideias em sequência, com um ponto branco na ponta do traço guiando o olhar, e rótulos espaçados em caixa alta aparecendo na palavra falada." + V }, L(0, 5.8)],
  },
  {
    id: "g2-fino", seg: "C1", video: false, dur: 7.8, titulo: "Traço finíssimo",
    desc: "O objeto real redesenhado em linhas finíssimas sobre o escuro, com cotas técnicas.",
    fundo: "escuro",
    css: `#bg{position:absolute;inset:0;background:#0a0a0b}#fn{position:absolute;left:90px;top:330px;width:900px;height:900px}.cota{position:absolute;font-family:"JetBrains Mono",monospace;font-size:30px;color:#9ca3af;opacity:0}#ti{position:absolute;left:90px;top:150px;font-weight:300;font-size:74px;letter-spacing:-.02em;color:#f4f4f5}`,
    html: `<div id="bg"></div><div id="ti">a Terra, de volta</div><svg id="fn" viewBox="0 0 900 900" fill="none" stroke="#e5e7eb" stroke-width="1.6"><circle id="e0" cx="450" cy="450" r="330"/><g id="mer"><ellipse cx="450" cy="450" rx="110" ry="330"/><ellipse cx="450" cy="450" rx="220" ry="330"/><ellipse cx="450" cy="450" rx="300" ry="330"/><line x1="450" y1="120" x2="450" y2="780"/></g><g id="par"><ellipse cx="450" cy="340" rx="312" ry="60"/><ellipse cx="450" cy="450" rx="330" ry="70"/><ellipse cx="450" cy="560" rx="312" ry="60"/><ellipse cx="450" cy="230" rx="240" ry="40"/><ellipse cx="450" cy="670" rx="240" ry="40"/></g><ellipse id="orb" cx="450" cy="450" rx="430" ry="120" stroke="#fbbf24" stroke-dasharray="4 8" transform="rotate(-20 450 450)"/><circle id="sat" cx="40" cy="450" r="9" fill="#fbbf24" stroke="none"/><path id="cl" d="M450 120 L450 40 M780 450 L870 450" stroke="#6b7280"/></svg><div class="cota" id="q1" style="left:560px;top:340px">órbita</div><div class="cota" id="q2" style="left:830px;top:740px">r = 1</div>`,
    js() {
      tl.fromTo("#e0", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.2, ease: "power1.inOut" }, 0.2);
      document.querySelectorAll("#mer *, #par *").forEach(function (el, i) { tl.fromTo(el, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.9, ease: "power1.inOut" }, 0.8 + i * 0.12); });
      tl.fromTo("#orb", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1 }, t("space", 0, 3) - 0.2);
      tl.fromTo("#cl", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.5 }, 3.4);
      tl.fromTo(".cota", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.2 }, 3.6);
      tl.fromTo("#mer", { scaleX: 1, transformOrigin: "450px 450px" }, { scaleX: -1, duration: 6, ease: "none" }, 1.5);
      tl.fromTo("#ti", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.1);
      legSimples(1600);
    },
    efeitos: [{ nome: "Traço finíssimo", de: 0.2, ate: 7.8, prompt: "Redesenha o objeto real em traço finíssimo (1,5 px) cinza-claro sobre fundo quase preto, como desenho técnico: contorno primeiro, depois as linhas internas uma a uma, um detalhe na cor de destaque e cotas em fonte mono; título fino no alto." + V }, L(0, 7.8)],
  },
  {
    id: "g2-linha-tempo", seg: "PA", video: false, dur: 8, titulo: "Linha do tempo",
    desc: "Trajetória contada numa linha que avança, com marcos acendendo na fala.",
    fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:#f8fafc}#tit{position:absolute;left:80px;top:170px;font-weight:800;font-size:88px;letter-spacing:-.04em;color:#0f172a;line-height:1}#tit span{display:block;font-family:Fraunces;font-style:italic;font-weight:600;color:#2563eb}#trilho{position:absolute;left:160px;top:560px;width:8px;height:900px;background:#e2e8f0;border-radius:4px}#prog{position:absolute;left:160px;top:560px;width:8px;height:900px;background:#2563eb;border-radius:4px;transform-origin:50% 0}.mc{position:absolute;left:132px;display:flex;align-items:center;gap:40px;opacity:0}.mc i{width:64px;height:64px;border-radius:50%;background:#fff;border:8px solid #2563eb;flex:none}.mc div{background:#fff;border-radius:28px;padding:26px 34px;box-shadow:0 14px 40px rgba(15,23,42,.1);width:680px}.mc b{display:block;font-size:52px;color:#0f172a;letter-spacing:-.02em}.mc small{font-size:34px;color:#64748b}`,
    html: `<div id="bg"></div><div id="tit">Trajetória<span>em sala de aula</span></div><div id="trilho"></div><div id="prog"></div>
      <div class="mc" id="m1" style="top:570px"><i></i><div><b>12,5 anos</b><small>dando aula</small></div></div>
      <div class="mc" id="m2" style="top:900px"><i></i><div><b>Ensino superior</b><small>deu aula na faculdade</small></div></div>
      <div class="mc" id="m3" style="top:1230px"><i></i><div><b>Universidade da Geórgia</b><small>em Athens</small></div></div>`,
    js() {
      var ts = [t("12", 0, 1.4), t("college", 0, 3.4), t("Georgia", 6, 7.6) - 0.6];
      tl.fromTo("#tit", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4 }, 0.1);
      tl.fromTo("#prog", { scaleY: 0 }, { scaleY: 1, duration: ts[2] - ts[0] + 0.5, ease: "none" }, ts[0]);
      ts.forEach(function (a, i) { tl.fromTo("#m" + (i + 1), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.35, ease: "back.out(1.6)" }, a); tl.fromTo("#m" + (i + 1) + " i", { scale: 0.4 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, a); });
      legSimples(1640);
    },
    efeitos: [{ nome: "Linha do tempo", de: 1.3, ate: 8, prompt: "Monta uma linha do tempo vertical: trilho cinza com a linha azul avançando, e cada marco (bolinha de borda azul + cartão branco com título e apoio) entrando de lado com quique na palavra em que é citado. Só marcos e números que foram falados." + V }, L(0, 8)],
  },
  {
    id: "g2-comparativo", seg: "P2", video: false, dur: 6, titulo: "Comparativo lado a lado",
    desc: "Duas colunas que se enchem item a item, com o vencedor destacado no fim.",
    css: `#ce,#cd{position:absolute;top:0;bottom:0;width:540px}#ce{left:0;background:#111827}#cd{left:540px;background:#facc15}.cab{position:absolute;top:220px;left:0;right:0;text-align:center;font-weight:800;font-size:78px;letter-spacing:-.03em}#ce .cab{color:#fff}#cd .cab{color:#111}.it{position:absolute;left:50px;right:50px;font-weight:600;font-size:46px;display:flex;gap:18px;align-items:center;opacity:0}#ce .it{color:#e5e7eb}#cd .it{color:#111}.it b{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;flex:none;font-size:34px}#ce .it b{background:#374151}#cd .it b{background:#111;color:#facc15}#vs{position:absolute;left:470px;top:520px;width:140px;height:140px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font-family:Anton;font-size:64px;box-shadow:0 10px 30px rgba(0,0,0,.3)}`,
    html: `<div id="ce"><div class="cab">Faculdade</div><div class="it" id="e1" style="top:760px"><b>–</b>Anos de estudo</div><div class="it" id="e2" style="top:880px"><b>–</b>Custo alto</div><div class="it" id="e3" style="top:1000px"><b>+</b>Diploma</div></div><div id="cd"><div class="cab">Ofício</div><div class="it" id="d1" style="top:760px"><b>+</b>Começa logo</div><div class="it" id="d2" style="top:880px"><b>+</b>Prática</div><div class="it" id="d3" style="top:1000px"><b>+</b>Demanda</div></div><div id="vs">VS</div>`,
    js() {
      tl.fromTo("#ce", { yPercent: -100 }, { yPercent: 0, duration: 0.5, ease: "power3.out" }, 0);
      tl.fromTo("#cd", { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "power3.out" }, 0);
      tl.fromTo("#vs", { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(2.5)" }, 0.45);
      var a = t("colleges", 0, 2.6), b = t("trades", 0, 4.6);
      ["#e1", "#e2", "#e3"].forEach(function (s, i) { tl.fromTo(s, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.25 }, a - 0.6 + i * 0.3); });
      ["#d1", "#d2", "#d3"].forEach(function (s, i) { tl.fromTo(s, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.25 }, b - 0.6 + i * 0.3); });
      legSimples(1600);
    },
    efeitos: [{ nome: "Comparativo lado a lado", de: 0, ate: 6, prompt: "Faz um comparativo lado a lado: tela dividida em duas colunas de cor (escura × amarela) que entram de cima e de baixo, selo \"VS\" girando no meio e os itens de cada lado entrando um a um na hora em que a fala cita cada opção." + V }, L(0, 6)],
  },
  {
    id: "g2-letreiro", seg: "P5", video: false, dur: 7, titulo: "Letreiro de frases",
    desc: "Cada frase vira um título gigante e o fundo troca de cor a cada ideia.",
    css: `.pl{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 70px;opacity:0}.pl b{font-weight:900;font-size:150px;line-height:.92;letter-spacing:-.06em}.pl span{display:block;font-family:Fraunces;font-style:italic;font-weight:600;font-size:110px;margin-top:20px}`,
    html: `<div class="pl" id="p1" style="background:#0f172a;color:#fff"><b>Ganhar<br>dinheiro</b><span style="color:#facc15">com sentido</span></div><div class="pl" id="p2" style="background:#facc15;color:#111"><b>Viver<br>uma vida</b><span>boa</span></div><div class="pl" id="p3" style="background:#f43f5e;color:#fff"><b>Ajudar<br>a decolar</b><span>de verdade</span></div>`,
    js() {
      var ts = [0, t("live", 0, 2.4) - 0.3, t("helping", 0, 6.1) - 0.6];
      ts.forEach(function (a, i) {
        var s = "#p" + (i + 1);
        tl.set(".pl", { opacity: 0 }, a); tl.set(s, { opacity: 1 }, a);
        tl.fromTo(s + " b", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power4.out" }, a);
        tl.fromTo(s + " span", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.3 }, a + 0.25);
      });
      legSimples(1600);
    },
    efeitos: [{ nome: "Letreiro de frases", de: 0, ate: 7, prompt: "Faz no estilo letreiro: cada frase da narração vira um título gigante (Geist 900 ~150 px, entrelinha apertada) com o complemento em Fraunces itálica, e o fundo troca de cor da marca em corte seco a cada ideia." + V }, L(0, 7)],
  },
  {
    id: "g2-cartoes-escuros", seg: "C2", video: false, dur: 7.5, titulo: "Cartões escuros na grade",
    desc: "Cartões escuros sobre uma grade creme, a palavra principal de cada um em destaque.",
    css: `#bg{position:absolute;inset:0;background-color:#f1ead9;background-image:linear-gradient(rgba(0,0,0,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(0,0,0,.06) 2px,transparent 2px);background-size:90px 90px}.ce{position:absolute;left:110px;width:860px;background:#141414;color:#f5f5f4;border-radius:34px;padding:44px 50px;box-shadow:0 30px 60px rgba(0,0,0,.25);opacity:0}.ce small{display:block;font-size:32px;color:#a8a29e;font-weight:600;margin-bottom:14px}.ce b{font-weight:700;font-size:72px;letter-spacing:-.03em;line-height:1.05}.ce b em{font-style:normal;color:#141414;background:#fbbf24;padding:0 14px;border-radius:12px}`,
    html: `<div id="bg"></div><div class="ce" id="e1" style="top:330px"><small>o que mudou</small><b>Uma <em>frota</em> de satélites</b></div><div class="ce" id="e2" style="top:740px"><small>por quanto tempo</small><b><em>Décadas</em> de observação</b></div><div class="ce" id="e3" style="top:1150px"><small>para quê</small><b>Entender a <em>Terra</em></b></div>`,
    js() {
      var ts = [t("fleet", 0, 0.4), t("decades", 0, 3.6), t("understand", 0, 6)];
      ts.forEach(function (a, i) { tl.fromTo("#e" + (i + 1), { opacity: 0, y: 80, rotation: i % 2 ? 2 : -2 }, { opacity: 1, y: 0, rotation: 0, duration: 0.45, ease: "back.out(1.5)" }, a - 0.1); });
      legSimples(1650);
    },
    efeitos: [{ nome: "Cartões escuros na grade", de: 0.3, ate: 7.5, prompt: "Faz no estilo cartões: fundo creme com grade fina, cartões escuros com cantos de 34 px empilhando de cima para baixo, cada um com rótulo cinza pequeno e frase grande em que a palavra principal tem tarja amarela; cada cartão sobe com quique na palavra dele." + V }, L(0, 7.5)],
  },
  {
    id: "g2-serigrafia", dur: 6, titulo: "Colagem serigrafada",
    desc: "Pôster serigrafado: recorte em retícula preto e branco, fundo de uma cor e etiqueta de papel rasgado.",
    css: `#bg{position:absolute;inset:0;background:#ff4f00}#rc{position:absolute;left:120px;top:380px;width:840px;height:1000px;clip-path:polygon(4% 2%,96% 0,100% 30%,97% 70%,100% 98%,60% 100%,3% 97%,0 60%);overflow:hidden;opacity:0}#rc img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(2.2) brightness(1.1)}#rc:after{content:"";position:absolute;inset:0;background:radial-gradient(circle,#000 30%,transparent 34%) 0 0/12px 12px;mix-blend-mode:screen;opacity:.55}#et{position:absolute;left:90px;top:1330px;background:#f5f0e1;padding:24px 40px;clip-path:polygon(0 8%,6% 0,20% 6%,40% 0,62% 7%,80% 0,100% 6%,98% 92%,82% 100%,60% 94%,40% 100%,18% 93%,2% 100%);transform:rotate(-3deg);opacity:0}#et b{font-family:Anton;font-size:110px;color:#111;line-height:1}#tt{position:absolute;left:80px;top:150px;font-family:Anton;font-size:180px;line-height:.85;color:#111;mix-blend-mode:multiply}#tt span{display:inline-block}#gr{position:absolute;inset:0;opacity:.25;background:repeating-radial-gradient(circle at 40% 30%,#000 0 1px,transparent 1px 4px);mix-blend-mode:multiply}`,
    html: `<div id="bg"></div><div id="tt"><span id="s1">ARTE</span><br><span id="s2">ANTIGA</span></div><div id="rc"><img id="ri" src="assets/busto.jpg"></div><div id="et"><b>EXPOSIÇÃO</b></div><div id="gr"></div>${trilha(6)}`,
    js() {
      tl.fromTo("#rc", { opacity: 0, rotation: -6, scale: 1.2 }, { opacity: 1, rotation: 2, scale: 1, duration: 0.35, ease: "steps(4)" }, 0.2);
      tl.fromTo("#ri", { scale: 1.25 }, { scale: 1.05, duration: D, ease: "none" }, 0);
      tl.fromTo("#s1", { y: -200 }, { y: 0, duration: 0.3, ease: "steps(3)" }, 0);
      tl.fromTo("#s2", { y: -200 }, { y: 0, duration: 0.3, ease: "steps(3)" }, 0.15);
      tl.fromTo("#et", { opacity: 0, x: -200 }, { opacity: 1, x: 0, duration: 0.3, ease: "steps(3)" }, 1);
      tl.to("#rc", { rotation: 0, duration: 0.25, repeat: Math.floor(D / 0.5), yoyo: true, ease: "steps(1)" }, 0.6);
    },
    efeitos: [{ nome: "Colagem serigrafada", de: 0, ate: 6, prompt: "Faz um pôster serigrafado: fundo de uma cor forte, recorte irregular da foto em preto e branco de alto contraste com retícula, título em Anton multiplicado sobre o fundo, etiqueta de papel rasgado com a chamada e grão de impressão; movimentos em degraus (stop motion)." + T }],
  },
  {
    id: "g2-compartilhar", dur: 6, titulo: "Revelação por compartilhamento",
    desc: "Um pop-up de compartilhamento chega no celular e entrega a oferta.",
    fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:linear-gradient(160deg,#c7d2fe,#fce7f3)}#cel{position:absolute;left:190px;top:240px;width:700px;height:1440px;border-radius:100px;background:#111;padding:22px;box-shadow:0 40px 90px rgba(30,30,80,.35)}#tela{position:relative;width:100%;height:100%;border-radius:80px;overflow:hidden;background:linear-gradient(170deg,#1e293b,#0f172a)}#hr{position:absolute;left:0;right:0;top:170px;text-align:center;color:#fff;font-weight:300;font-size:150px;letter-spacing:-.04em}#pop{position:absolute;left:40px;right:40px;top:560px;background:rgba(245,245,247,.96);border-radius:50px;padding:40px;text-align:center;color:#111}#pop .ic{width:140px;height:140px;border-radius:50%;margin:0 auto 24px;background:linear-gradient(135deg,#60a5fa,#2563eb);display:grid;place-items:center}#pop b{display:block;font-size:44px}#pop span{display:block;font-size:34px;color:#555;margin:10px 0 30px}#pop .bt{display:flex;gap:20px}#pop .bt div{flex:1;padding:26px 0;border-radius:30px;font-weight:700;font-size:38px;background:#e5e5ea}#pop .bt .ac{background:#2563eb;color:#fff}#of{position:absolute;inset:0;background:#facc15;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#111;opacity:0}#of b{font-family:Anton;font-size:180px;line-height:.9}#of span{font-weight:700;font-size:48px;margin-top:20px}`,
    html: `<div id="bg"></div><div id="cel"><div id="tela"><div id="hr">9:41</div><div id="pop"><div class="ic"><svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg></div><b>Alguém quer compartilhar</b><span>“cupom-de-boas-vindas.png”</span><div class="bt"><div>Recusar</div><div class="ac" id="ac">Aceitar</div></div></div><div id="of"><b>CUPOM<br>DE BOAS-<br>VINDAS</b><span>exemplo de oferta</span></div></div></div>${trilha(6)}`,
    js() {
      tl.fromTo("#cel", { y: 300, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 0);
      tl.fromTo("#pop", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.8)" }, 0.9);
      tl.to("#ac", { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1 }, 2.4);
      tl.fromTo("#of", { clipPath: "circle(0% at 70% 52%)", opacity: 1 }, { clipPath: "circle(150% at 70% 52%)", duration: 0.6, ease: "power3.in" }, 2.6);
      tl.fromTo("#of b", { scale: 0.7 }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, 3.1);
    },
    efeitos: [{ nome: "Revelação por compartilhamento", de: 0, ate: 6, prompt: "Faz a revelação por compartilhamento: celular genérico (sem marca) com o pop-up \"Alguém quer compartilhar\" e o nome do arquivo, toque em Aceitar e a oferta se abre em círculo a partir do botão, tomando a tela com título grande em Anton." + T }],
  },
  {
    id: "g2-transicoes", dur: 6, titulo: "Transições",
    desc: "Mostruário de transições entre cenas: cortina, círculo, deslize com desfoque e máscara de texto.",
    css: `.cn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:150px;letter-spacing:-.05em}.cn small{position:absolute;bottom:260px;left:0;right:0;text-align:center;font-weight:600;font-size:40px;letter-spacing:.1em;opacity:.7}`,
    html: `<div class="cn" id="c1" style="background:#0f172a;color:#fff">Cena 1</div><div class="cn" id="c2" style="background:#facc15;color:#111">Cena 2<small>ENTROU COM CORTINA</small></div><div class="cn" id="c3" style="background:#f43f5e;color:#fff">Cena 3<small>ENTROU COM CÍRCULO</small></div><div class="cn" id="c4" style="background:#22c55e;color:#052e16">Cena 4<small>ENTROU DESLIZANDO</small></div>${trilha(6)}`,
    js() {
      tl.fromTo("#c2", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power3.inOut" }, 1.2);
      tl.fromTo("#c3", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(120% at 50% 50%)", duration: 0.6, ease: "power3.in" }, 2.6);
      tl.fromTo("#c4", { xPercent: 100, filter: "blur(30px)" }, { xPercent: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out" }, 4.1);
      tl.to("#c3", { xPercent: -40, filter: "blur(20px)", duration: 0.5, ease: "power3.out" }, 4.1);
    },
    efeitos: [
      { nome: "Cortina", de: 1.2, ate: 1.7, prompt: "Transição cortina: a cena nova entra revelada da esquerda para a direita por clip-path em 0,5 s (power3.inOut), no tempo da batida." },
      { nome: "Círculo", de: 2.6, ate: 3.2, prompt: "Transição círculo: a cena nova abre num círculo a partir do centro (ou do ponto tocado) em 0,6 s, acelerando." },
      { nome: "Deslize com desfoque", de: 4.1, ate: 4.6, prompt: "Transição deslize com desfoque: a cena nova entra pela direita com desfoque de 30 px que some, e a anterior sai para a esquerda desfocando, em 0,5 s." },
    ],
  },
];
