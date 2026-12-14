export const grupo = "Edição · corte e enquadramento";

const L = (de, ate) => ({ nome: "Legenda simples", de, ate, prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." });

// Corte seco: trechos mantidos do professor (tempo no arquivo base), sem as pausas entre eles.
const CORTES = [[37.02, 37.62], [38.44, 39.1], [40.0, 42.62], [42.84, 44.55], [44.8, 45.98]];
function corteHtml() {
  let t = 0, v = "", a = "";
  CORTES.forEach(([s, e], i) => {
    const d = +(e - s).toFixed(2);
    v += `<div class="zoom" style="transform:scale(${i % 2 ? 1.1 : 1})"><video id="v${i}" class="clip" src="assets/base-professor.mp4" data-media-start="${s}" data-start="${t.toFixed(2)}" data-duration="${d}" data-track-index="1" muted playsinline></video></div>`;
    a += `<audio id="a${i}" src="assets/base-professor.mp4" data-media-start="${s}" data-start="${t.toFixed(2)}" data-duration="${d}" data-track-index="9" data-volume="1"></audio>`;
    t += d;
  });
  return { v, a, total: +t.toFixed(2) };
}
const C = corteHtml();

export default [
  {
    id: "ed-corte-seco", dur: C.total, titulo: "Corte seco sem pausas",
    desc: "Pausas, respiros e hesitações cortados medindo a onda do áudio, com zoom alternado em cada emenda.",
    css: `#tlb{position:absolute;left:60px;right:60px;bottom:140px;height:70px;display:flex;gap:8px}#tlb b{border-radius:10px;background:#22c55e}#tlb i{border-radius:10px;background:repeating-linear-gradient(45deg,#ef4444 0 10px,#b91c1c 10px 20px);opacity:.9}#tg{position:absolute;left:0;right:0;bottom:240px;text-align:center}#tg span{background:#111;color:#fff;font-weight:700;font-size:40px;padding:10px 26px;border-radius:30px}#tg em{font-style:normal;color:#ef4444}`,
    html: `<div id="cam" class="cam">${C.v}</div><div id="tg"><span>pausas cortadas: <em id="pz">0,0 s</em></span></div><div id="tlb"><b style="flex:.6"></b><i style="flex:.82"></i><b style="flex:.66"></b><i style="flex:.9"></i><b style="flex:2.62"></b><i style="flex:.22"></i><b style="flex:1.71"></b><i style="flex:.25"></i><b style="flex:1.18"></b></div>${C.a}`,
    audio: false,
    js() {
      var o = { s: 0 };
      [[0.6, 0.82], [1.26, 1.72], [3.88, 1.94], [5.59, 2.19]].forEach(function (p) {
        tl.fromTo(o, { s: o.s }, { s: p[1], duration: 0.2, onUpdate: function () { document.getElementById("pz").textContent = o.s.toFixed(1).replace(".", ",") + " s"; } }, p[0]);
        o.s = p[1];
      });
    },
    efeitos: [
      { nome: "Corte seco", de: 0, ate: C.total, prompt: "Corta as pausas, respiros e hesitações deste vídeo pelo silêncio real do áudio (energia abaixo do piso de ruído), não pelo tempo do Whisper; pausas finais de no máximo 0,2 s, fade de 10 ms em cada emenda, sem cortar nenhuma palavra. Me mostra antes o roteiro de corte com o que sai." },
      { nome: "Zoom alternado no corte", de: 0, ate: C.total, prompt: "Em cada emenda do corte, alterna a escala da câmera entre 1,00 e 1,10 centralizada no rosto, para esconder o pulo do corte." },
    ],
  },
  {
    id: "ed-punch", seg: "P1", dur: 7, titulo: "Punch-in na palavra",
    desc: "Zoom rápido no rosto nas palavras de ênfase, voltando em seguida.",
    js() {
      [["love", 0], ["passions", 0], ["helping", 4.5]].forEach(function (p) {
        var a = t(p[0], p[1], 1);
        tl.fromTo("#zoom", { scale: 1 }, { scale: 1.28, duration: 0.12, ease: "power3.out" }, a - 0.04);
        tl.to("#zoom", { scale: 1, duration: 0.25, ease: "power2.inOut" }, a + 0.9);
      });
      legSimples(1560);
    },
    efeitos: [{ nome: "Punch-in na palavra", de: 0, ate: 7, prompt: "Faz punch-in nas palavras de ênfase: zoom rápido de 1,0 para ~1,28 em 0,12 s centralizado no rosto, segura ~0,9 s e volta suave. Ancora cada zoom na palavra exata da transcrição." }, L(0, 7)],
  },
  {
    id: "ed-camera-viva", seg: "C2", dur: 7.5, titulo: "Câmera viva",
    desc: "Movimento lento e contínuo de câmera em cima de uma gravação parada.",
    js() {
      tl.fromTo("#zoom", { scale: 1.02, x: -20, y: 10, rotation: -0.6 }, { scale: 1.16, x: 25, y: -15, rotation: 0.6, duration: D, ease: "sine.inOut" }, 0);
      legSimples(1560);
    },
    efeitos: [{ nome: "Câmera viva", de: 0, ate: 7.5, prompt: "Dá vida a uma gravação de câmera parada: push-in lento de 1,02 para 1,16 com leve deriva lateral e rotação de ±0,6 grau ao longo do trecho (sine.inOut), sempre com o rosto dentro do quadro." }, L(0, 7.5)],
  },
  {
    id: "ed-moldura", seg: "P3", dur: 6.6, titulo: "Moldura",
    desc: "A pessoa vira um cartão arredondado sobre fundo de cor, com título em cima.",
    fundo: "claro",
    css: `#cam{clip-path:inset(0 round 0)}#bg{position:absolute;inset:0;background:#ffd84d;opacity:0}#tt{position:absolute;left:0;right:0;top:170px;text-align:center;color:#111;opacity:0}#tt b{display:block;font-weight:700;font-size:84px;letter-spacing:-.03em}#tt i{font-family:Fraunces;font-weight:600;font-size:100px}`,
    html: ({ camada }) => `<div id="bg"></div>${camada("")}<div id="tt"><b>O que eles querem</b><i>fazer da vida</i></div>`,
    js() {
      var a = 0.6;
      tl.fromTo("#bg", { opacity: 0 }, { opacity: 1, duration: 0.01 }, a);
      tl.fromTo("#cam", { scale: 1, y: 0, clipPath: "inset(0px 0px 0px 0px round 0px)" }, { scale: 0.72, y: 230, clipPath: "inset(120px 60px 120px 60px round 70px)", duration: 0.5, ease: "power3.inOut" }, a);
      tl.fromTo("#tt", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.35 }, a + 0.35);
      tl.to("#cam", { scale: 1, y: 0, clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 0.45, ease: "power3.inOut" }, a + 4.2);
      tl.to("#tt", { opacity: 0, duration: 0.2 }, a + 4.1);
      tl.to("#bg", { opacity: 0, duration: 0.01 }, a + 4.65);
      legSimples(1640);
    },
    efeitos: [{ nome: "Moldura", de: 0.6, ate: 5.3, prompt: "Põe a pessoa numa moldura: a tela cheia encolhe para um cartão com cantos de 70 px sobre fundo amarelo #ffd84d (clip-path animado, 0,5 s), com o título em cima (Geist 700 + Fraunces itálica); depois volta para tela cheia. Rosto inteiro dentro da moldura." }, L(0, 6.6)],
  },
  {
    id: "ed-tela-dividida", seg: "C1", dur: 7.5, titulo: "Tela dividida",
    desc: "Metade de cima mostra o assunto, metade de baixo a pessoa.",
    css: `#cam{transform-origin:540px 1440px}#top{position:absolute;left:0;top:0;width:1080px;height:960px;overflow:hidden;opacity:0}#top img{width:100%;height:100%;object-fit:cover}#lin{position:absolute;left:0;right:0;top:952px;height:16px;background:#fff;opacity:0}`,
    html: ({ camada }) => `${camada("")}<div id="top"><img id="ti" src="assets/america-do-sul.jpg"></div><div id="lin"></div>`,
    js() {
      var a = t("space", 0, 3) - 0.2;
      tl.fromTo("#zoom", { y: 0 }, { y: 520, duration: 0.4, ease: "power3.inOut" }, a);
      tl.fromTo("#top", { opacity: 0, y: -80 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, a);
      tl.fromTo("#lin", { opacity: 0 }, { opacity: 1, duration: 0.2 }, a + 0.2);
      tl.fromTo("#ti", { scale: 1.25 }, { scale: 1.05, duration: 3.5, ease: "none" }, a);
      legSimples(1700);
    },
    efeitos: [{ nome: "Tela dividida", de: 3, ate: 7.5, prompt: "No trecho em que ela fala do assunto, divide a tela: imagem na metade de cima (1080x960, preenchendo sem distorcer, com zoom lento) e a pessoa na metade de baixo, enquadrada pelo rosto, com uma linha branca separando. A imagem desce e a câmera desce juntas em 0,4 s." }, L(0, 7.5)],
  },
  {
    id: "ed-antes-depois", seg: "P2", dur: 6, titulo: "Antes × depois",
    desc: "Cortina que passa revelando a versão editada em cima da gravação crua.",
    css: `#raw{position:absolute;inset:0;filter:saturate(.55) brightness(.85) contrast(.9)}#raw video{position:absolute;left:-120px;top:-60px;width:1320px;height:2040px;object-fit:cover}#ed{position:absolute;inset:0;clip-path:inset(0 0 0 100%)}#ed video{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover;filter:saturate(1.15) contrast(1.06) brightness(1.04)}#hd{position:absolute;top:0;bottom:0;width:8px;background:#fff;left:1080px;box-shadow:0 0 30px rgba(0,0,0,.4)}.rot{position:absolute;top:120px;font-weight:700;font-size:42px;background:rgba(0,0,0,.6);padding:10px 24px;border-radius:24px}#r1{left:60px}#r2{right:60px}`,
    html: ({ dur }) => `<div id="raw"><video id="v" class="clip" src="assets/base-professor.mp4" data-media-start="30.98" data-start="0" data-duration="${dur}" data-track-index="1" muted playsinline></video></div><div id="ed"><video id="v2" class="clip" src="assets/base-professor.mp4" data-media-start="30.98" data-start="0" data-duration="${dur}" data-track-index="2" muted playsinline></video><div class="ls" id="ll" style="top:1500px;opacity:1">ESCOLHER O CAMINHO</div></div><div id="hd"></div><div class="rot" id="r1">ANTES</div><div class="rot" id="r2">DEPOIS</div>`,
    js() {
      var o = { p: 100 };
      tl.fromTo(o, { p: 100 }, { p: 0, duration: 2.2, ease: "power2.inOut", onUpdate: function () { document.getElementById("ed").style.clipPath = "inset(0 0 0 " + o.p + "%)"; document.getElementById("hd").style.left = (o.p * 10.8 - 4) + "px"; } }, 0.8);
      tl.to(o, { p: 50, duration: 1.2, ease: "power2.inOut", onUpdate: function () { document.getElementById("ed").style.clipPath = "inset(0 0 0 " + o.p + "%)"; document.getElementById("hd").style.left = (o.p * 10.8 - 4) + "px"; } }, 3.6);
    },
    efeitos: [{ nome: "Antes × depois com cortina", de: 0.8, ate: 6, prompt: "Faz um antes × depois com cortina: a gravação crua de um lado e a versão editada (cor tratada, enquadrada, legendada) do outro, no mesmo momento e na mesma escala; uma linha branca passa revelando o depois e para no meio. Rótulos literais \"ANTES\" e \"DEPOIS\"." }],
  },
  {
    id: "ed-prova", seg: "P6", dur: 6.4, titulo: "Prova na tela com borrão",
    desc: "Print do sistema em destaque com rótulo, dado privado borrado e a pessoa num canto.",
    fundo: "claro",
    css: `#pv{position:absolute;left:60px;right:60px;top:210px;height:1150px;background:#fff;border-radius:40px;box-shadow:0 30px 80px rgba(0,0,0,.2);overflow:hidden;color:#111;opacity:0}#pv .hd{background:#0f172a;color:#fff;padding:28px 36px;font-weight:700;font-size:40px}#pv .rw{display:flex;justify-content:space-between;padding:26px 36px;border-bottom:2px solid #eef0f3;font-size:40px}#pv .rw b{font-weight:700}#pv .bl{filter:blur(12px)}#pv .rw.on{background:#fef9c3}#lb{position:absolute;left:60px;top:90px;background:#16a34a;color:#fff;font-weight:800;font-size:34px;padding:10px 22px;border-radius:14px;opacity:0;z-index:3}#cam{clip-path:inset(0 round 0)}`,
    html: ({ camada }) => `${camada("")}<div id="pv"><div class="hd">Painel · dados de exemplo</div>
      <div class="rw"><span class="bl">Mariana Souza Lima</span><b>12,5 anos</b></div>
      <div class="rw"><span class="bl">(11) 9 8765-4321</span><b>3 turmas</b></div>
      <div class="rw on" id="rw3"><span>Total de alunos</span><b>1.240</b></div>
      <div class="rw"><span class="bl">contato@exemplo.com</span><b>ativo</b></div>
      <div class="rw"><span>Disciplinas</span><b>5</b></div></div><div id="lb">PROVA · print do sistema</div>`,
    js() {
      var a = 0.5;
      tl.fromTo("#cam", { scale: 1, x: 0, y: 0, clipPath: "circle(1400px at 540px 800px)" }, { scale: 0.45, x: 310, y: 672, clipPath: "circle(300px at 540px 800px)", duration: 0.5, ease: "power3.inOut" }, a);
      tl.fromTo("#pv", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4 }, a + 0.2);
      tl.fromTo("#lb", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.25 }, a + 0.6);
      tl.fromTo("#pv", { scale: 1, transformOrigin: "50% 40%" }, { scale: 1.12, duration: 0.6, ease: "power2.inOut" }, a + 2);
    },
    efeitos: [
      { nome: "Prova na tela", de: 0.5, ate: 6.4, prompt: "Mostra a prova na tela: o print grande em destaque, com rótulo literal (\"PROVA · print do sistema\"), zoom na linha que importa e a pessoa num círculo pequeno no canto continuando a falar. A prova inteira à vista e legível no celular." },
      { nome: "Borrão em dado privado", de: 0.7, ate: 6.4, prompt: "Borra os dados privados que aparecem no print (nome, telefone, e-mail) com desfoque forte só nas caixas desses campos, do começo ao fim do trecho em que aparecem." },
    ],
  },
  {
    id: "ed-aula", seg: "P7", dur: 7, titulo: "Aula com tela e câmera",
    desc: "A tela da aula em destaque e a câmera da pessoa num círculo no canto.",
    fundo: "escuro",
    css: `#sl{position:absolute;left:40px;right:40px;top:300px;height:1000px;background:#fff;border-radius:30px;color:#111;padding:70px 64px;box-shadow:0 30px 80px rgba(0,0,0,.5)}#sl small{font-size:34px;color:#0071e3;font-weight:700}#sl h2{font-size:84px;letter-spacing:-.03em;margin:10px 0 40px}#sl li{list-style:none;font-size:52px;font-weight:600;padding:16px 0 16px 56px;position:relative;opacity:0}#sl li:before{content:"";position:absolute;left:0;top:34px;width:24px;height:24px;border-radius:50%;background:#0071e3}#cam{clip-path:circle(0px at 830px 1530px)}#rg{position:absolute;left:640px;top:1340px;width:380px;height:380px;border-radius:50%;border:10px solid #0071e3}`,
    html: ({ camada }) => `<div id="sl"><small>AULA 3</small><h2>Para onde vai o marketing</h2><ul><li id="l1">Jornalismo e escrita</li><li id="l2">Marketing digital</li><li id="l3">Tecnologia e negócios</li></ul></div>${camada("")}<div id="rg"></div>`,
    js() {
      gsap.set("#zoom", { scale: 0.42, x: 300, y: 640 });
      tl.fromTo("#cam", { clipPath: "circle(0px at 830px 1530px)" }, { clipPath: "circle(180px at 830px 1530px)", duration: 0.4, ease: "back.out(1.6)" }, 0.1);
      tl.fromTo("#rg", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(1.6)" }, 0.1);
      [["journalism", 1], ["digital", 3], ["technology", 5]].forEach(function (p, i) { tl.fromTo("#l" + (i + 1), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.25 }, t(p[0], 0, p[1])); });
    },
    efeitos: [{ nome: "Aula com tela e câmera", de: 0, ate: 7, prompt: "Monta a aula com a tela gravada (ou o slide) em destaque e a minha câmera num círculo com borda azul no canto de baixo; os tópicos do slide aparecem um a um na palavra em que eu falo deles." }],
  },
  {
    id: "ed-podcast", dur: 7, titulo: "Corte de podcast",
    desc: "Dois falantes, troca de câmera a cada fala e nome de quem fala.",
    css: `.lt{position:absolute;left:60px;top:1350px;opacity:0}.lt b{display:inline-block;background:#fff;color:#111;font-weight:800;font-size:46px;padding:12px 26px;border-radius:14px 14px 14px 0}.lt span{display:block;width:fit-content;background:#ff3d7f;color:#fff;font-weight:600;font-size:32px;padding:8px 20px;border-radius:0 0 12px 12px}#tagp{position:absolute;left:60px;top:110px;font-weight:800;font-size:34px;background:rgba(0,0,0,.55);padding:10px 22px;border-radius:30px}#tagp i{display:inline-block;width:20px;height:20px;border-radius:50%;background:#ff3b30;margin-right:12px}`,
    html: `<div class="zoom"><video id="v" class="clip" src="assets/base-professor.mp4" data-media-start="27.0" data-start="0" data-duration="3.6" data-track-index="1" muted playsinline></video></div><div class="zoom"><video id="v2" class="clip" src="assets/base-cientista.mp4" data-media-start="10.1" data-start="3.6" data-duration="3.4" data-track-index="1" muted playsinline></video></div><audio id="a1" src="assets/base-professor.mp4" data-media-start="27.0" data-start="0" data-duration="3.6" data-track-index="9" data-volume="1"></audio><audio id="a2" src="assets/base-cientista.mp4" data-media-start="10.1" data-start="3.6" data-duration="3.4" data-track-index="9" data-volume="1"></audio>
      <div class="lt" id="n1"><b>Glen Caruso</b><span>professor</span></div><div class="lt" id="n2"><b>Lesley Ott</b><span>cientista do clima</span></div><div id="tagp"><i></i>EP. 12 · CONVERSA</div>`,
    js() {
      tl.fromTo("#n1", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.3 }, 0.3);
      tl.to("#n1", { opacity: 0, duration: 0.15 }, 3.4);
      tl.fromTo("#n2", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.3 }, 3.8);
    },
    efeitos: [{ nome: "Corte de podcast", de: 0, ate: 7, prompt: "Faz um corte de podcast vertical: troca de câmera para quem está falando (pelo áudio de cada um), nome e função de cada pessoa numa etiqueta na primeira vez que ela aparece, e o selo do episódio no canto. Legenda com a cor de cada falante se eu pedir." }],
  },
  {
    id: "ed-nome", seg: "P9", dur: 6.4, titulo: "Nome e cargo",
    desc: "Identificação animada de quem fala, entrando em camadas.",
    css: `#lw{position:absolute;left:70px;top:1330px}#lw .br{position:absolute;left:0;top:0;width:14px;height:170px;background:#FFC400;transform-origin:50% 0}#lw .nm{margin-left:40px;overflow:hidden}#lw .nm b{display:block;font-weight:800;font-size:76px;letter-spacing:-.02em;text-shadow:0 4px 20px rgba(0,0,0,.5)}#lw .nm span{display:block;font-weight:500;font-size:42px;color:#f1f1f1;text-shadow:0 4px 20px rgba(0,0,0,.5)}`,
    html: `<div id="lw"><div class="br"></div><div class="nm"><b id="nb">Glen Caruso</b><span id="ns">Professor · Lake Lure Classical Academy</span></div></div>`,
    js() {
      tl.fromTo("#lw .br", { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "power3.out" }, 0.4);
      tl.fromTo("#nb", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, 0.55);
      tl.fromTo("#ns", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, 0.7);
      tl.to("#lw", { opacity: 0, x: -40, duration: 0.3 }, 4.6);
    },
    efeitos: [{ nome: "Nome e cargo", de: 0.4, ate: 4.9, prompt: "Põe a identificação de quem fala no terço de baixo: barra vertical amarela que cresce, nome em Geist 800 e cargo embaixo, cada linha subindo por dentro de uma máscara em 0,35 s; fica uns 4 s e sai para a esquerda." }],
  },
  {
    id: "ed-produto", dur: 7, seg: "C3", video: false, titulo: "Produto a partir de fotos",
    desc: "Fotos paradas do produto viram vídeo com movimento, texto e transições.",
    fundo: "claro",
    css: `.ph{position:absolute;inset:0;overflow:hidden;opacity:0}.ph img{width:100%;height:100%;object-fit:cover}.cap{position:absolute;left:70px;right:70px;bottom:260px;color:#fff;opacity:0;text-shadow:0 6px 30px rgba(0,0,0,.6)}.cap b{display:block;font-weight:700;font-size:96px;letter-spacing:-.03em;line-height:1}.cap i{font-family:Fraunces;font-weight:600;font-size:110px}#prc{position:absolute;right:70px;top:140px;background:#fff;color:#111;border-radius:40px;padding:20px 34px;font-weight:800;font-size:50px;opacity:0}`,
    html: `<div class="ph" id="f1"><img id="i1" src="assets/cafe.jpg"></div><div class="ph" id="f2"><img id="i2" src="assets/cafe2.jpg"></div><div class="ph" id="f3"><img id="i3" src="assets/mesa.jpg"></div>
      <div class="cap" id="c1"><b>Torra da casa</b><i>todo dia</i></div><div class="cap" id="c2"><b>Feito para</b><i>a sua pausa</i></div><div class="cap" id="c3"><b>Peça já o seu</b><i>pelo app</i></div><div id="prc">a partir de R$ 9,90</div>`,
    js() {
      var cut = [0, 2.3, 4.6];
      cut.forEach(function (a, i) {
        var n = i + 1;
        tl.fromTo("#f" + n, { opacity: 0 }, { opacity: 1, duration: i ? 0.25 : 0.01 }, a);
        tl.fromTo("#i" + n, { scale: 1.25, x: i % 2 ? 40 : -40 }, { scale: 1.05, x: 0, duration: 2.6, ease: "none" }, a);
        tl.fromTo("#c" + n, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35 }, a + 0.25);
        if (i < 2) tl.to("#c" + n, { opacity: 0, duration: 0.15 }, cut[i + 1] - 0.1);
      });
      tl.fromTo("#prc", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 4.9);
    },
    efeitos: [{ nome: "Produto a partir de fotos", de: 0, ate: 7, prompt: "Transforma estas fotos do produto num vídeo vertical: cada foto com zoom lento e deriva lateral (Ken Burns), troca com fade de 0,25 s, uma frase curta por foto (Geist 700 + Fraunces itálica) e o preço numa pílula branca no fim. Usa a narração/trilha que eu mandar." }],
  },
  {
    id: "ed-broll", seg: "C2", dur: 7.5, titulo: "Imagens de apoio (B-roll)",
    desc: "A voz continua enquanto entram imagens do que está sendo dito.",
    css: `#br1,#br2{position:absolute;inset:0;overflow:hidden;opacity:0}#br1 video,#br2 img{width:100%;height:100%;object-fit:cover}`,
    html: ({ dur }) => `<div id="br1"><video id="vb" class="clip" src="assets/terra.mp4" data-media-start="1" data-start="0.4" data-duration="3" data-track-index="2" muted playsinline></video></div><div id="br2"><img id="bi" src="assets/terra-apollo17.jpg"></div>`,
    js() {
      tl.fromTo("#br1", { opacity: 0 }, { opacity: 1, duration: 0.01 }, t("Earth", 0, 0.9) - 0.05);
      tl.to("#br1", { opacity: 0, duration: 0.01 }, 3.2);
      tl.fromTo("#br2", { opacity: 0 }, { opacity: 1, duration: 0.01 }, t("Earth", 5, 7.1) - 0.05);
      tl.fromTo("#bi", { scale: 1.6 }, { scale: 1.2, duration: 2, ease: "none" }, 7.1 - 0.05);
      legSimples(1560);
    },
    efeitos: [{ nome: "Imagens de apoio (B-roll)", de: 0.8, ate: 7.5, prompt: "Cobre os trechos em que eu cito algo com imagens de apoio (B-roll) enquanto a minha voz continua: corte seco para a imagem na palavra que a chama, de 2 a 3 s, e volta para mim. Busca imagens livres de direitos e me mostra antes." }, L(0, 7.5)],
  },
  {
    id: "ed-resposta", seg: "PA", dur: 7.5, titulo: "Resposta a comentário",
    desc: "O comentário do seguidor aparece em cima e a pessoa responde.",
    css: `#rc{position:absolute;left:60px;right:60px;top:110px;display:flex;gap:22px;background:#fff;color:#111;border-radius:36px;padding:26px 30px;box-shadow:0 20px 60px rgba(0,0,0,.35);opacity:0;transform-origin:50% 0}#rc .av{width:90px;height:90px;border-radius:50%;background:linear-gradient(135deg,#fdba74,#f43f5e);flex:none}#rc small{display:block;font-size:30px;color:#6e6e73;font-weight:600}#rc b{display:block;font-size:44px;line-height:1.2}#rc em{font-style:normal;color:#0071e3}`,
    html: `<div id="rc"><div class="av"></div><div><small>Respondendo a <em>@aluna.curiosa</em></small><b>Há quanto tempo você dá aula?</b></div></div>`,
    js() {
      tl.fromTo("#rc", { opacity: 0, scale: 0.8, y: -40 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.8)" }, 0.05);
      tl.to("#rc", { scale: 0.78, y: -20, duration: 0.4, ease: "power2.inOut" }, 3.2);
      legSimples(1560);
    },
    efeitos: [{ nome: "Resposta a comentário", de: 0, ate: 7.5, prompt: "Faz o vídeo de resposta a comentário: o comentário do seguidor num cartão branco no alto (avatar, \"Respondendo a @perfil\" e a pergunta), entra com quique no primeiro quadro e depois encolhe para o canto enquanto eu respondo." }, L(0, 7.5)],
  },
  {
    id: "ed-diagrama", seg: "C3", dur: 5.8, titulo: "Diagrama que cresce",
    desc: "Um esquema que ganha uma peça a cada palavra citada, até fechar o ciclo.",
    css: `#dg{position:absolute;left:40px;right:40px;top:100px;height:860px;background:rgba(255,255,255,.95);border-radius:40px;opacity:0}#dg svg{width:100%;height:100%}.nd{opacity:0}`,
    html: `<div id="dg"><svg viewBox="0 0 1000 900"><g fill="none" stroke="#0071e3" stroke-width="8" stroke-linecap="round"><path id="e1" d="M330 300 Q 500 200 670 300"/><path id="e2" d="M720 400 Q 720 560 600 640"/><path id="e3" d="M400 640 Q 280 560 280 400"/></g>
      <g class="nd" id="n1"><circle cx="260" cy="330" r="100" fill="#e0f2fe"/><text x="260" y="345" text-anchor="middle" font-family="Geist" font-weight="700" font-size="46" fill="#0f172a">Ar</text></g>
      <g class="nd" id="n2"><circle cx="740" cy="330" r="100" fill="#e0f2fe"/><text x="740" y="345" text-anchor="middle" font-family="Geist" font-weight="700" font-size="44" fill="#0f172a">Nuvens</text></g>
      <g class="nd" id="n3"><circle cx="500" cy="700" r="110" fill="#e0f2fe"/><text x="500" y="715" text-anchor="middle" font-family="Geist" font-weight="700" font-size="44" fill="#0f172a">Oceano</text></g>
      <g class="nd" id="n4"><text x="500" y="470" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="600" font-size="64" fill="#0071e3">tudo ligado</text></g></svg></div>`,
    js() {
      var ts = [t("air", 0, 1), t("clouds", 0, 2), t("ocean", 0, 3), t("connected", 0, 4.6)];
      gsap.set("#zoom", { y: 600 });
      tl.fromTo("#dg", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.3 }, ts[0] - 0.5);
      tl.fromTo("#n1", { opacity: 0, scale: 0.5, transformOrigin: "260px 330px" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, ts[0]);
      tl.fromTo("#e1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.35 }, ts[1] - 0.3);
      tl.fromTo("#n2", { opacity: 0, scale: 0.5, transformOrigin: "740px 330px" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, ts[1]);
      tl.fromTo("#e2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.35 }, ts[2] - 0.3);
      tl.fromTo("#n3", { opacity: 0, scale: 0.5, transformOrigin: "500px 700px" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, ts[2]);
      tl.fromTo("#e3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.35 }, ts[3] - 0.4);
      tl.fromTo("#n4", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ts[3]);
      legSimples(1640);
    },
    efeitos: [{ nome: "Diagrama que cresce", de: 0.5, ate: 5.8, prompt: "Monta um diagrama que cresce com a fala: cada conceito vira um círculo que entra com quique na palavra dele, as setas se desenham ligando um ao outro e no fim aparece a conclusão no meio em Fraunces itálica. Cartão claro na parte de cima, eu embaixo." }, L(0, 5.8)],
  },
];
