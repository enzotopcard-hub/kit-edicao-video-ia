export const grupo = "Gerado do zero · narrado sem rosto";

const L = (de, ate, topo = "") => ({ nome: "Legenda simples", de, ate, prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." + topo });

export default [
  {
    id: "narr-tipografia", seg: "C1", video: false, dur: 7.8, titulo: "Tipografia cinética",
    desc: "Só texto, grande, entrando no ritmo da fala; a palavra-chave muda de fonte e cor.",
    fundo: "escuro",
    css: `.kt{position:absolute;left:60px;right:60px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:0}.kt span{display:block;font-family:Anton;font-size:150px;line-height:1;color:#fff;text-transform:uppercase}.kt span.k{font-family:Fraunces;font-style:italic;font-weight:600;text-transform:none;font-size:170px;color:#FFC400}`,
    js() {
      var bs = blocos(3, 0.3);
      bs.forEach(function (b, i) {
        var lng = b.ws.reduce(function (a, w, j) { return limpa(w.w).length > limpa(b.ws[a].w).length ? j : a; }, 0);
        var el = add('<div class="kt">' + b.ws.map(function (w, j) { return '<span id="k' + i + "_" + j + '"' + (j === lng ? ' class="k"' : "") + ">" + limpa(w.w) + "</span>"; }).join("") + "</div>");
        var fim = i < bs.length - 1 ? bs[i + 1].s : D - 0.1;
        tl.set(el, { opacity: 1 }, b.s);
        b.ws.forEach(function (w, j) { tl.fromTo("#k" + i + "_" + j, { opacity: 0, y: 80, rotation: j % 2 ? 4 : -4 }, { opacity: 1, y: 0, rotation: 0, duration: 0.18, ease: "power3.out" }, w.s); });
        tl.set(el, { opacity: 0 }, fim);
      });
    },
    efeitos: [{ nome: "Tipografia cinética", de: 0, ate: 7.8, prompt: "Faz um vídeo de tipografia cinética só com a minha voz: fundo escuro, cada grupo de até 3 palavras no centro em Anton caixa alta ~150 px, palavra por palavra subindo 80 px com leve giro no tempo exato da fala; a palavra mais longa de cada grupo em Fraunces itálica amarela." }],
  },
  {
    id: "narr-giz", seg: "C2", video: false, dur: 7.5, titulo: "Quadro de giz",
    desc: "Desenho e escrita de giz num quadro, aparecendo enquanto a voz explica.",
    css: `#qd{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#2f4a3a,#1c2e24 70%,#13201a);}#qd:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.015) 0 3px,transparent 3px 9px)}#gz{position:absolute;left:0;top:0;width:1080px;height:1920px}.gz{position:absolute;font-family:Caveat;font-weight:700;color:#f4f1e8;opacity:0;text-shadow:0 0 2px rgba(255,255,255,.4)}#moldura{position:absolute;inset:0;border:34px solid #6b4a2b;box-shadow:inset 0 0 40px rgba(0,0,0,.6)}`,
    html: `<div id="qd"></div><svg id="gz" viewBox="0 0 1080 1920" fill="none" stroke="#f4f1e8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".92">
      <circle id="gz1" cx="540" cy="760" r="250"/><path id="gz2" d="M300 700 C 420 650, 660 650, 780 700 M300 830 C 420 880, 660 880, 780 830 M540 510 C 450 600, 450 920, 540 1010 M540 510 C 630 600, 630 920, 540 1010"/>
      <path id="gz3" d="M860 430 l60 -40 l40 60 l-60 40 z M920 420 l60 -60 M840 480 l-70 40"/><path id="gz4" d="M830 520 C 790 560, 760 590, 740 610 M740 610 l40 -5 M740 610 l5 -40"/>
      <path id="gz5" d="M260 1110 C 400 1135, 680 1135, 820 1110"/></svg>
      <div class="gz" id="gt1" style="left:120px;top:230px;font-size:110px">Olhar para trás</div><div class="gz" id="gt2" style="left:700px;top:300px;font-size:64px;transform:rotate(-8deg)">satélites</div><div class="gz" id="gt3" style="left:180px;top:1160px;font-size:96px">décadas de dados</div><div id="moldura"></div>`,
    js() {
      tl.fromTo("#gt1", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.05);
      tl.fromTo("#gz1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, ease: "power1.inOut" }, t("Earth", 0, 0.9) - 0.2);
      tl.fromTo("#gz2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.2, ease: "power1.inOut" }, t("Earth", 0, 0.9) + 0.6);
      tl.fromTo("#gz3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 }, t("satellites", 0, 1.3));
      tl.fromTo("#gz4", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.35 }, t("satellites", 0, 1.3) + 0.6);
      tl.fromTo("#gt2", { opacity: 0 }, { opacity: 1, duration: 0.3 }, t("satellites", 0, 1.3) + 0.5);
      tl.fromTo("#gt3", { opacity: 0 }, { opacity: 1, duration: 0.5 }, t("decades", 0, 3.6));
      tl.fromTo("#gz5", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.5 }, t("decades", 0, 3.6) + 0.5);
      legSimples(1580);
    },
    efeitos: [{ nome: "Quadro de giz", de: 0, ate: 7.5, prompt: "Faz um vídeo narrado no estilo quadro de giz: fundo verde-escuro com textura e moldura de madeira, desenhos simples em traço branco de giz que se desenham progressivamente (drawSVG) e anotações em letra de mão (Caveat) aparecendo na palavra que as cita." }, L(0, 7.5)],
  },
  {
    id: "narr-mapa", seg: "C1", video: false, dur: 7.8, titulo: "Fatos no mapa",
    desc: "Mapa que aproxima, alfinetes caindo e rótulos no ponto certo.",
    fundo: "escuro",
    css: `#mp{position:absolute;inset:0;overflow:hidden}#mp img{position:absolute;left:-300px;top:120px;width:1680px;height:1680px;object-fit:cover}.pin{position:absolute;width:0;height:0;opacity:0}.pin i{position:absolute;left:-26px;top:-78px;width:52px;height:52px;border-radius:50% 50% 50% 0;background:#ef4444;transform:rotate(-45deg);box-shadow:0 8px 20px rgba(0,0,0,.5)}.pin b{position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:5px solid #fca5a5;opacity:0}.pin span{position:absolute;left:40px;top:-96px;white-space:nowrap;background:#fff;color:#111;font-weight:700;font-size:38px;padding:8px 20px;border-radius:14px}#mt{position:absolute;left:70px;top:150px;color:#fff;opacity:0}#mt small{display:block;font-weight:600;font-size:36px;color:#93c5fd;letter-spacing:.08em}#mt b{font-weight:800;font-size:86px;letter-spacing:-.03em}`,
    html: `<div id="mp"><img id="mi" src="assets/america-do-sul.jpg"></div><div class="pin" id="pn1" style="left:610px;top:900px"><b></b><i></i><span>ponto A</span></div><div class="pin" id="pn2" style="left:470px;top:1180px"><b></b><i></i><span>ponto B</span></div><div class="pin" id="pn3" style="left:640px;top:1340px"><b></b><i></i><span>ponto C</span></div><div id="mt"><small>OBSERVANDO</small><b>o próprio planeta</b></div>`,
    js() {
      tl.fromTo("#mi", { scale: 0.75, x: 0, y: 0 }, { scale: 1.25, x: -40, y: -80, duration: D, ease: "sine.inOut" }, 0);
      tl.fromTo("#mt", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, t("observing", 0, 5.8) - 0.3);
      [2.2, 3.4, 4.6].forEach(function (a, i) {
        var s = "#pn" + (i + 1);
        tl.fromTo(s, { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.35, ease: "bounce.out" }, a);
        tl.fromTo(s + " b", { opacity: 0.9, scale: 0.2 }, { opacity: 0, scale: 1.4, duration: 0.9, ease: "power2.out" }, a + 0.3);
      });
      legSimples(1660);
    },
    efeitos: [{ nome: "Fatos no mapa", de: 0, ate: 7.8, prompt: "Faz um vídeo narrado em cima de um mapa: imagem do mapa aproximando devagar (scale 0,75 → 1,25), alfinetes vermelhos caindo com quique um a um com onda de pulso, cada um com rótulo branco; título no alto. Só lugares que eu citar." }, L(0, 7.8)],
  },
  {
    id: "narr-museu", seg: "P8", video: false, dur: 6.4, titulo: "Museu",
    desc: "Obras em molduras numa parede escura, com luz de cima e plaquinha de legenda.",
    css: `#pr{position:absolute;inset:0;background:radial-gradient(ellipse 600px 900px at 50% 30%,#3b3431,#1a1716 70%)}.ob{position:absolute;left:190px;top:300px;width:700px;opacity:0}.ob .fr{padding:34px;background:linear-gradient(135deg,#b08d57,#6b5330);box-shadow:0 40px 80px rgba(0,0,0,.7)}.ob img{display:block;width:100%;height:860px;object-fit:cover}.ob .pl{margin:56px auto 0;width:520px;background:#f5f1e8;color:#222;padding:22px 28px;box-shadow:0 10px 30px rgba(0,0,0,.5)}.ob .pl b{display:block;font-family:Fraunces;font-weight:600;font-size:42px}.ob .pl span{font-size:28px;color:#555}#luz{position:absolute;left:240px;top:0;width:600px;height:1300px;background:radial-gradient(ellipse at 50% 0%,rgba(255,240,210,.22),transparent 70%)}`,
    html: `<div id="pr"></div><div class="ob" id="o1"><div class="fr"><img id="oi1" src="assets/busto.jpg"></div><div class="pl"><b>Busto de Heródoto</b><span>mármore · acervo do MET (domínio público)</span></div></div><div class="ob" id="o2"><div class="fr"><img id="oi2" src="assets/pintura.jpg"></div><div class="pl"><b>Mona Lisa</b><span>Leonardo da Vinci · domínio público</span></div></div><div id="luz"></div>`,
    js() {
      tl.fromTo("#o1", { opacity: 0, x: 0 }, { opacity: 1, duration: 0.6 }, 0);
      tl.fromTo("#oi1", { scale: 1.15 }, { scale: 1, duration: 3.4, ease: "none" }, 0);
      tl.to("#o1", { x: -1100, duration: 0.7, ease: "power3.inOut" }, 3.1);
      tl.fromTo("#o2", { opacity: 1, x: 1100 }, { x: 0, duration: 0.7, ease: "power3.inOut" }, 3.1);
      tl.fromTo("#oi2", { scale: 1.2 }, { scale: 1.02, duration: 3.3, ease: "none" }, 3.1);
      legSimples(1700);
    },
    efeitos: [{ nome: "Museu", de: 0, ate: 6.4, prompt: "Faz um vídeo narrado no estilo museu: cada imagem numa moldura dourada numa parede escura, luz quente vindo de cima, plaquinha creme com título em Fraunces e a descrição embaixo; zoom lento em cada obra e travelling lateral de uma para a outra." }, L(0, 6.4)],
  },
  {
    id: "narr-pontilhismo", seg: "C2", video: false, dur: 7.5, titulo: "Pontilhismo",
    desc: "A imagem se forma com milhares de pontos que crescem a partir do centro.",
    fundo: "escuro",
    css: `#pc{position:absolute;left:0;top:240px;width:1080px;height:1080px}#src{display:none}#pt{position:absolute;left:0;right:0;top:1390px;text-align:center;font-family:Fraunces;font-style:italic;font-weight:600;font-size:96px;color:#fff;opacity:0}`,
    html: `<img id="src" src="assets/terra-apollo17.jpg"><canvas id="pc" width="1080" height="1080"></canvas><div id="pt">o nosso planeta</div>`,
    js() {
      var cv = document.getElementById("pc"), cx = cv.getContext("2d"), img = document.getElementById("src"), dados = null, P = 18;
      function amostra() {
        var o = document.createElement("canvas"); o.width = 60; o.height = 60; var c = o.getContext("2d");
        var s = Math.min(img.naturalWidth, img.naturalHeight); c.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 60, 60);
        dados = c.getImageData(0, 0, 60, 60).data;
      }
      var prog = { p: 0 };
      function desenha() {
        if (!dados) { if (img.complete && img.naturalWidth) amostra(); else return; }
        cx.clearRect(0, 0, 1080, 1080);
        for (var y = 0; y < 60; y++) for (var x = 0; x < 60; x++) {
          var k = (y * 60 + x) * 4, r = dados[k], g = dados[k + 1], b = dados[k + 2], l = (r + g + b) / 765;
          var d = Math.hypot(x - 30, y - 30) / 42, vis = Math.max(0, Math.min(1, (prog.p - d) * 4));
          if (vis <= 0 || l < 0.06) continue;
          cx.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
          cx.beginPath(); cx.arc(x * P + 9, y * P + 9, Math.max(1, 8.5 * Math.sqrt(l) * vis), 0, 6.283); cx.fill();
        }
      }
      tl.fromTo(prog, { p: 0 }, { p: 1.3, duration: 3, ease: "power1.inOut" }, 0.2);
      tl.fromTo("#pc", { scale: 1 }, { scale: 1.08, duration: D, ease: "none" }, 0);
      tl.fromTo("#pt", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, t("Earth", 5, 7) - 0.3);
      tl.eventCallback("onUpdate", desenha); desenha();
      legSimples(1650);
    },
    efeitos: [{ nome: "Pontilhismo", de: 0, ate: 7.5, prompt: "Transforma a imagem em pontilhismo: grade de 60×60 pontos com a cor de cada região e o tamanho pela luminosidade, desenhados num canvas e crescendo do centro para fora em 3 s; zoom lento no conjunto e uma frase em Fraunces itálica embaixo." }, L(0, 7.5)],
  },
  {
    id: "narr-tv", seg: "C3", video: false, dur: 5.8, titulo: "TV de tubo",
    desc: "Imagem dentro de uma TV antiga: linhas, desvio de cor, chiado e troca de canal.",
    fundo: "escuro",
    css: `#tv{position:absolute;left:70px;top:430px;width:940px;height:900px;border-radius:70px;background:linear-gradient(160deg,#5b4636,#2e2219);box-shadow:0 40px 90px rgba(0,0,0,.7);padding:60px}#tela{position:relative;width:100%;height:100%;border-radius:90px/70px;overflow:hidden;background:#000}#tela video,#tela img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(1.3) contrast(1.15)}#scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.35) 0 3px,transparent 3px 6px);mix-blend-mode:multiply}#vin{position:absolute;inset:0;box-shadow:inset 0 0 120px 40px rgba(0,0,0,.85)}#rgb{position:absolute;inset:0;mix-blend-mode:screen;opacity:.35}#ch{position:absolute;right:60px;top:40px;font-family:"Elite";font-size:64px;color:#7CFC8A;text-shadow:0 0 12px #7CFC8A}#ruido{position:absolute;inset:0;opacity:0;background:repeating-linear-gradient(90deg,#ddd 0 2px,#222 2px 5px,#999 5px 6px,#000 6px 9px)}`,
    html: `<div id="tv"><div id="tela"><video id="vt" class="clip" src="assets/terra.mp4" data-media-start="0" data-start="0" data-duration="5.8" data-track-index="2" muted playsinline></video><img id="ti2" src="assets/america-do-sul.jpg" style="opacity:0"><div id="rgb"></div><div id="scan"></div><div id="ruido"></div><div id="vin"></div><div id="ch">CANAL 3</div></div></div>`,
    js() {
      tl.fromTo("#tela", { scaleY: 0.01, filter: "brightness(4)" }, { scaleY: 1, filter: "brightness(1)", duration: 0.35, ease: "power3.out" }, 0);
      tl.fromTo("#scan", { y: 0 }, { y: 6, duration: 0.1, repeat: Math.floor(D / 0.1) - 1, ease: "none" }, 0);
      var a = t("clouds", 0, 3.3) - 0.2;
      tl.fromTo("#ruido", { opacity: 0 }, { opacity: 0.9, duration: 0.05 }, a);
      tl.fromTo("#ruido", { x: 0 }, { x: 40, duration: 0.05, repeat: 5, yoyo: true }, a);
      tl.to("#ruido", { opacity: 0, duration: 0.05 }, a + 0.3);
      tl.set("#ti2", { opacity: 1 }, a + 0.25);
      tl.set("#ch", { textContent: "CANAL 4" }, a + 0.25);
      tl.fromTo("#ti2", { scale: 1.3 }, { scale: 1.1, duration: 2.5, ease: "none" }, a + 0.25);
      legSimples(1580);
    },
    efeitos: [{ nome: "TV de tubo", de: 0, ate: 5.8, prompt: "Põe as imagens dentro de uma TV de tubo antiga: gabinete de madeira, tela curva com linhas de varredura correndo, vinheta forte, cor saturada, número do canal em verde no canto; liga com a tela abrindo na vertical e troca de imagem com 0,3 s de chiado e troca de canal." }, L(0, 5.8)],
  },
  {
    id: "narr-reticula", seg: "P3", video: false, dur: 6.6, titulo: "Impresso em retícula",
    desc: "Cara de cartaz impresso: retícula, duas cores e textura de papel.",
    css: `#pp{position:absolute;inset:0;background:#f3e9d7}#ri{position:absolute;left:90px;top:450px;width:900px;height:930px;overflow:hidden}#ri img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.6) brightness(1.1);mix-blend-mode:multiply}#ri:before{content:"";position:absolute;inset:0;background:#e6402e;mix-blend-mode:screen;z-index:2}#ri:after{content:"";position:absolute;inset:0;background:radial-gradient(circle,#1d2a5c 38%,transparent 42%) 0 0/16px 16px;mix-blend-mode:lighten;opacity:.85;z-index:3}#rt1{position:absolute;left:80px;top:120px;font-family:Anton;font-size:150px;line-height:.9;color:#1d2a5c;opacity:0}#rt2{position:absolute;left:90px;top:1420px;font-family:Elite;font-size:52px;color:#1d2a5c;opacity:0;width:900px}#grao{position:absolute;inset:0;opacity:.18;background:repeating-radial-gradient(circle at 30% 40%,#000 0 1px,transparent 1px 4px);mix-blend-mode:multiply}`,
    html: `<div id="pp"></div><div id="ri"><img id="rim" src="assets/busto.jpg"></div><div id="rt1">O FUTURO<br>DELES</div><div id="rt2">escola, faculdade ou um ofício — o que vem depois?</div><div id="grao"></div>`,
    js() {
      tl.fromTo("#ri", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4 }, 0.1);
      tl.fromTo("#rim", { scale: 1.2 }, { scale: 1.02, duration: D, ease: "none" }, 0);
      tl.fromTo("#rt1", { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.35, ease: "steps(4)" }, 0.5);
      tl.fromTo("#rt2", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.6);
      tl.fromTo("#ri", { x: 0 }, { x: 6, duration: 0.15, repeat: Math.floor(D / 0.3), yoyo: true, ease: "steps(1)" }, 0.5);
    },
    efeitos: [{ nome: "Impresso em retícula", de: 0, ate: 6.6, prompt: "Faz no estilo cartaz impresso: papel creme com grão, imagem em duas cores (vermelho e azul-marinho) com retícula de pontos, título em Anton azul-marinho e texto em fonte de máquina de escrever; movimento em degraus (steps) como se fosse quadro a quadro." }],
  },
  {
    id: "narr-neon", seg: "P5", video: false, dur: 6.5, titulo: "Letreiro neon",
    desc: "Frase em tubos de neon que acendem piscando numa parede escura.",
    css: `#pd{position:absolute;inset:0;background:linear-gradient(#141018,#0b0a0e);}#pd:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 58px,rgba(255,255,255,.035) 58px 62px),repeating-linear-gradient(90deg,transparent 0 118px,rgba(255,255,255,.03) 118px 122px)}.ne{position:absolute;left:0;right:0;text-align:center;opacity:.12}#ne1{top:560px;font-family:Caveat;font-weight:700;font-size:190px;color:#ffe4f3;text-shadow:0 0 8px #ff4fd8,0 0 24px #ff4fd8,0 0 60px #ff2bc2,0 0 120px #ff2bc2}#ne2{top:820px;font-family:Mont;font-weight:800;font-size:110px;letter-spacing:.12em;color:#e0fbff;text-shadow:0 0 8px #2be3ff,0 0 24px #2be3ff,0 0 60px #00b7ff,0 0 120px #00b7ff}#bri{position:absolute;left:140px;right:140px;top:520px;height:520px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,60,200,.18),transparent 70%);opacity:0}`,
    html: `<div id="pd"></div><div id="bri"></div><div class="ne" id="ne1">uma vida boa</div><div class="ne" id="ne2">FAÇA O QUE AMA</div>`,
    js() {
      var pisca = [[0.2, 1], [0.27, 0.15], [0.36, 1], [0.42, 0.2], [0.5, 1]];
      pisca.forEach(function (p) { tl.set("#ne1", { opacity: p[1] }, p[0] + 0.3); tl.set("#bri", { opacity: p[1] }, p[0] + 0.3); });
      pisca.forEach(function (p) { tl.set("#ne2", { opacity: p[1] }, p[0] + 1.4); });
      tl.set("#ne2", { opacity: 0.25 }, 3.9); tl.set("#ne2", { opacity: 1 }, 3.98);
      legSimples(1580);
    },
    efeitos: [{ nome: "Letreiro neon", de: 0, ate: 6.5, prompt: "Faz um letreiro neon: frase em tubos de luz (uma linha em letra cursiva rosa, outra em caixa alta azul) numa parede escura de tijolos, cada linha acendendo com piscadas irregulares e brilho que ilumina a parede; uma falha rápida no meio." }, L(0, 6.5)],
  },
  {
    id: "narr-interface", seg: "C2", video: false, dur: 7.5, titulo: "Interface na tela",
    desc: "Janelas de um sistema abrindo, cursor clicando e um painel se montando.",
    fundo: "claro",
    css: `#ds{position:absolute;inset:0;background:linear-gradient(160deg,#dbeafe,#f1f5f9)}.jn{position:absolute;background:#fff;border-radius:28px;box-shadow:0 30px 70px rgba(15,23,42,.2);overflow:hidden;opacity:0}.jn .bar{height:70px;background:#f1f5f9;display:flex;align-items:center;gap:14px;padding:0 26px;font-weight:600;font-size:30px;color:#475569}.jn .bar i{width:20px;height:20px;border-radius:50%;background:#cbd5e1}#j1{left:60px;top:260px;width:960px;height:720px}#j2{left:140px;top:1060px;width:800px;height:420px}.kp{display:flex;gap:24px;padding:30px}.kp div{flex:1;background:#f8fafc;border-radius:20px;padding:24px}.kp small{display:block;font-size:28px;color:#64748b;font-weight:600}.kp b{font-size:64px;color:#0f172a}#bars{display:flex;align-items:flex-end;gap:18px;height:300px;padding:0 30px}#bars i{flex:1;background:#3b82f6;border-radius:10px 10px 0 0;transform-origin:50% 100%}#cur{position:absolute;left:900px;top:1500px;width:60px;height:60px}#j2 p{padding:30px;font-size:40px;line-height:1.4;color:#0f172a}`,
    html: `<div id="ds"></div><div class="jn" id="j1"><div class="bar"><i></i><i></i><i></i>&nbsp; Observações</div><div class="kp"><div><small>Satélites</small><b>frota</b></div><div><small>Período</small><b>décadas</b></div></div><div id="bars"><i style="height:30%"></i><i style="height:45%"></i><i style="height:40%"></i><i style="height:60%"></i><i style="height:72%"></i><i style="height:85%"></i><i style="height:100%"></i></div></div><div class="jn" id="j2"><div class="bar"><i></i><i></i><i></i>&nbsp; Resumo</div><p id="rs">A Terra funciona como um sistema complexo e interligado.</p></div><svg id="cur" viewBox="0 0 24 24"><path d="M4 2l16 10-7 1.5L9.5 21z" fill="#0f172a" stroke="#fff" stroke-width="1.5"/></svg>`,
    js() {
      tl.fromTo("#j1", { opacity: 0, scale: 0.9, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, 0.3);
      document.querySelectorAll("#bars i").forEach(function (b, i) { tl.fromTo(b, { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "power2.out" }, t("decades", 0, 3.6) + i * 0.08); });
      tl.fromTo("#cur", { x: 0, y: 0 }, { x: -380, y: -380, duration: 0.8, ease: "power2.inOut" }, 4.6);
      tl.to("#cur", { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1 }, 5.4);
      tl.fromTo("#j2", { opacity: 0, scale: 0.9, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, 5.5);
      legSimples(1650);
    },
    efeitos: [{ nome: "Interface na tela", de: 0, ate: 7.5, prompt: "Faz um vídeo narrado com interface: janelas de sistema genéricas (sem marca) abrindo com quique sobre fundo claro, um painel com números e barras que crescem na palavra falada, e um cursor que anda e clica para abrir a próxima janela." }, L(0, 7.5)],
  },
  {
    id: "narr-colagem", seg: "C1", video: false, dur: 7.8, titulo: "Colagem de papel",
    desc: "Recortes de foto com borda branca, fita e anotações, em movimento quadro a quadro.",
    css: `#pa{position:absolute;inset:0;background:#efe6d6}#pa:after{content:"";position:absolute;inset:0;opacity:.25;background:repeating-linear-gradient(35deg,rgba(120,90,50,.08) 0 2px,transparent 2px 7px)}.rc{position:absolute;background:#fff;padding:16px;box-shadow:0 18px 40px rgba(60,40,20,.3);opacity:0}.rc img{display:block;object-fit:cover}.ft{position:absolute;width:170px;height:52px;background:rgba(250,232,160,.85)}.an{position:absolute;font-family:Caveat;font-weight:700;color:#1e3a8a;opacity:0}#ct{position:absolute;left:80px;top:120px;font-family:Anton;font-size:130px;line-height:1.08;color:#111;opacity:0}#ct em{font-style:normal;background:#ef4444;color:#fff;padding:0 16px}`,
    html: `<div id="pa"></div><div id="ct">OLHAR<br><em>PARA CASA</em></div>
      <div class="rc" id="r1" style="left:110px;top:520px;transform:rotate(-6deg)"><img src="assets/terra-apollo17.jpg" style="width:520px;height:520px"><div class="ft" style="left:170px;top:-26px;transform:rotate(4deg)"></div></div>
      <div class="rc" id="r2" style="left:560px;top:880px;transform:rotate(7deg)"><img src="assets/america-do-sul.jpg" style="width:420px;height:420px"><div class="ft" style="left:120px;top:-24px;transform:rotate(-5deg)"></div></div>
      <div class="rc" id="r3" style="left:170px;top:1230px;transform:rotate(-3deg)"><img src="assets/mesa.jpg" style="width:400px;height:260px"></div>
      <div class="an" id="a1" style="left:640px;top:560px;font-size:76px;transform:rotate(8deg)">a nossa casa ↓</div><div class="an" id="a2" style="left:640px;top:1360px;font-size:64px;transform:rotate(-4deg)">observar daqui</div>`,
    js() {
      tl.fromTo("#ct", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "steps(3)" }, 0.1);
      [["#r1", 0.6], ["#r2", t("space", 0, 3) ], ["#r3", t("observing", 0, 5.8) - 0.4]].forEach(function (p) {
        tl.fromTo(p[0], { opacity: 0, scale: 1.4, y: -60 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "steps(4)" }, p[1]);
      });
      tl.fromTo("#a1", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "steps(3)" }, 1.4);
      tl.fromTo("#a2", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "steps(3)" }, t("observing", 0, 5.8));
      tl.fromTo(".rc", { x: 0 }, { x: 3, duration: 0.25, repeat: Math.floor(D / 0.25), yoyo: true, ease: "steps(1)" }, 0);
      legSimples(1660);
    },
    efeitos: [{ nome: "Colagem de papel", de: 0, ate: 7.8, prompt: "Faz um vídeo narrado em colagem: fundo de papel kraft claro, fotos recortadas com borda branca e sombra, presas com fita adesiva, entrando em 4 quadros (steps) como stop motion, anotações à mão em azul e um título em Anton com faixa vermelha; tremor leve quadro a quadro." }, L(0, 7.8)],
  },
  {
    id: "narr-cartoes", seg: "P4", video: false, dur: 7.4, titulo: "Cartões empilhados",
    desc: "Cada ideia num cartão que vira e vai para o topo da pilha.",
    fundo: "claro",
    css: `#fd{position:absolute;inset:0;background:#fde68a}.cd{position:absolute;left:150px;top:560px;width:780px;height:860px;border-radius:50px;background:#fff;box-shadow:0 30px 70px rgba(120,80,0,.25);display:flex;flex-direction:column;justify-content:center;padding:70px;color:#111;opacity:0}.cd small{font-weight:700;font-size:38px;color:#b45309;letter-spacing:.06em}.cd b{font-weight:800;font-size:120px;letter-spacing:-.04em;line-height:1;margin-top:20px}.cd span{font-family:Fraunces;font-style:italic;font-weight:600;font-size:64px;color:#57534e;margin-top:30px}`,
    html: `<div id="fd"></div><div class="cd" id="cd1"><small>PERGUNTA 1</small><b>Escola ou faculdade?</b><span>o que vem depois</span></div><div class="cd" id="cd2"><small>PERGUNTA 2</small><b>Que trabalho?</b><span>o que dá sentido</span></div><div class="cd" id="cd3"><small>PERGUNTA 3</small><b>Realização</b><span>e paixão</span></div>`,
    js() {
      var ts = [0.1, t("Figuring", 0, 1.2), t("fulfillment", 0, 5.6) - 0.2];
      ts.forEach(function (a, i) {
        var s = "#cd" + (i + 1);
        tl.fromTo(s, { opacity: 0, y: 500, rotation: 10 - i * 8, rotationY: 0 }, { opacity: 1, y: -i * 20, rotation: -3 + i * 3, duration: 0.5, ease: "power3.out" }, a);
        if (i < 2) tl.to(s, { scale: 0.92, y: -80, opacity: 0.6, duration: 0.4 }, ts[i + 1]);
      });
      legSimples(1580);
    },
    efeitos: [{ nome: "Cartões empilhados", de: 0, ate: 7.4, prompt: "Faz um vídeo narrado em cartões: fundo amarelo, cada ideia num cartão branco de cantos 50 px (rótulo pequeno, título grande Geist 800 e apoio em Fraunces itálica) que sobe de baixo girando e empilha por cima do anterior, que recua e escurece." }, L(0, 7.4)],
  },
  {
    id: "narr-monolinha", seg: "C3", video: false, dur: 5.8, titulo: "Desenho de uma linha",
    desc: "Ícones desenhados num traço contínuo, um por palavra citada.",
    fundo: "claro",
    css: `#fm{position:absolute;inset:0;background:#fafaf9}#ml{position:absolute;left:0;top:200px;width:1080px;height:1200px}.ml{position:absolute;font-weight:700;font-size:52px;color:#0f172a;opacity:0}`,
    html: `<div id="fm"></div><svg id="ml" viewBox="0 0 1080 1200" fill="none" stroke="#0f172a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
      <path id="m1" d="M120 300 C 160 260, 200 340, 240 300 S 320 260, 360 300 M120 380 C 160 340, 200 420, 240 380 S 320 340, 360 380"/>
      <path id="m2" d="M620 360 C 560 360, 560 280, 630 280 C 640 210, 760 200, 780 270 C 850 260, 870 360, 800 360 Z"/>
      <path id="m3" d="M120 760 C 200 700, 260 820, 340 760 S 480 700, 560 760 S 700 820, 780 760 S 920 700, 960 760"/>
      <path id="m4" d="M240 300 C 400 500, 560 450, 700 360 M300 760 C 450 600, 620 580, 700 380" stroke="#ea580c" stroke-width="6" stroke-dasharray="1 0"/></svg>
      <div class="ml" id="l1" style="left:140px;top:640px">ar</div><div class="ml" id="l2" style="left:640px;top:600px">nuvens</div><div class="ml" id="l3" style="left:420px;top:1020px">oceano</div>`,
    js() {
      tl.fromTo("#m1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7 }, t("air", 0, 1.9) - 0.2);
      tl.fromTo("#l1", { opacity: 0 }, { opacity: 1, duration: 0.2 }, t("air", 0, 1.9));
      tl.fromTo("#m2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7 }, t("clouds", 0, 3.3) - 0.2);
      tl.fromTo("#l2", { opacity: 0 }, { opacity: 1, duration: 0.2 }, t("clouds", 0, 3.3));
      tl.fromTo("#m3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7 }, t("ocean", 0, 4.1) - 0.2);
      tl.fromTo("#l3", { opacity: 0 }, { opacity: 1, duration: 0.2 }, t("ocean", 0, 4.1));
      tl.fromTo("#m4", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 }, t("connected", 0, 5.3) - 0.3);
      legSimples(1580);
    },
    efeitos: [{ nome: "Desenho de uma linha", de: 1.7, ate: 5.8, prompt: "Faz no estilo monolinha: ícones simples desenhados num traço contínuo preto de 9 px sobre fundo off-white, cada um se desenhando (drawSVG) na palavra que o cita, com rótulo; no fim uma linha laranja liga tudo." }, L(0, 5.8)],
  },
];
