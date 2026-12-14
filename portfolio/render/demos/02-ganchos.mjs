export const grupo = "Edição · ganchos";

const legenda = "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto).";

export default [
  {
    id: "gancho-manchete", seg: "P1", dur: 6, titulo: "Gancho manchete",
    desc: "Título grande nos primeiros segundos; a segunda linha na cor de destaque.",
    css: `#h{position:absolute;left:60px;right:60px;top:250px;text-align:center;font-family:Anton;font-size:118px;line-height:1.02;color:#fff;-webkit-text-stroke:16px #000;paint-order:stroke fill}#h div{opacity:0}#h .b{color:#FFC400}`,
    html: `<div id="h"><div class="a" id="h1">O ERRO QUE TRAVA</div><div class="b" id="h2">SEUS VÍDEOS</div></div>`,
    js() {
      tl.fromTo("#h1", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)" }, 0);
      tl.fromTo("#h2", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)" }, 0.25);
      tl.to("#h div", { opacity: 0, duration: 0.15 }, 3);
      legSimples(1560);
    },
    efeitos: [
      { nome: "Gancho manchete", de: 0, ate: 3.2, prompt: "Gancho escrito estilo Manchete nos primeiros 3 segundos: Anton caixa alta ~118 px com contorno preto grosso, 2 linhas no alto da tela (y 250–600); a segunda linha na cor de destaque #FFC400; cada linha entra crescendo de 90% a 100% em 0,18 s, a segunda 0,25 s depois. Texto do gancho tirado da própria fala, até 8 palavras." },
      { nome: "Legenda simples", de: 0, ate: 6, prompt: legenda },
    ],
  },
  {
    id: "gancho-tarjas", seg: "P3", dur: 6, titulo: "Gancho em tarjas",
    desc: "Cada linha numa tarja sólida, levemente inclinadas, entrando de lado.",
    css: `.tj{position:absolute;left:90px;font-family:Mont;font-weight:900;font-size:78px;padding:10px 30px;opacity:0}#t1{top:300px;background:#fff;color:#111;transform:rotate(-3deg)}#t2{top:420px;left:150px;background:#ff3d7f;color:#fff;transform:rotate(2deg)}`,
    html: `<div class="tj" id="t1">3 COISAS QUE</div><div class="tj" id="t2">NINGUÉM TE CONTA</div>`,
    js() {
      tl.fromTo("#t1", { opacity: 0, x: -300 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out" }, 0);
      tl.fromTo("#t2", { opacity: 0, x: 300 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out" }, 0.2);
      tl.to(".tj", { opacity: 0, duration: 0.15 }, 3);
      legSimples(1560);
    },
    efeitos: [
      { nome: "Gancho em tarjas", de: 0, ate: 3.2, prompt: "Gancho escrito estilo Tarjas: cada linha numa tarja sólida (uma branca com texto preto, outra na cor de destaque com texto branco), Montserrat 900 ~78 px, inclinadas -3 e +2 graus; a primeira desliza da esquerda e a segunda da direita em 0,3 s. Fica até 3 s." },
      { nome: "Legenda simples", de: 0, ate: 6, prompt: legenda },
    ],
  },
  {
    id: "gancho-balao", seg: "C1", dur: 6.5, titulo: "Gancho balão",
    desc: "Balão de conversa como se fosse a pergunta de alguém do público.",
    css: `#bl{position:absolute;left:110px;right:110px;top:260px;background:#fff;color:#111;border-radius:48px;padding:34px 44px;font-family:Geist;font-weight:700;font-size:58px;line-height:1.15;box-shadow:0 24px 60px rgba(0,0,0,.35);opacity:0;transform-origin:120px 100%}#bl small{display:block;font-weight:500;font-size:34px;color:#6e6e73;margin-bottom:10px}#bl:after{content:"";position:absolute;left:90px;bottom:-34px;border:24px solid transparent;border-top:36px solid #fff;border-left-width:6px}`,
    html: `<div id="bl"><small>Pergunta do público</small>O que a NASA faz além de olhar pro espaço?</div>`,
    js() {
      tl.fromTo("#bl", { opacity: 0, scale: 0.6, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.8)" }, 0.1);
      tl.to("#bl", { opacity: 0, y: -30, duration: 0.2 }, 3.4);
      legSimples(1560);
    },
    efeitos: [
      { nome: "Gancho balão", de: 0, ate: 3.6, prompt: "Gancho escrito estilo Balão: balão branco de conversa com rabinho embaixo, texto escuro Geist 700 ~58 px, com a linha pequena \"Pergunta do público\" em cinza em cima; entra crescendo de 60% com leve quique (back.out) e sai subindo depois de ~3 s." },
      { nome: "Legenda simples", de: 0, ate: 6.5, prompt: legenda },
    ],
  },
  {
    id: "gancho-marcatexto", seg: "P5", dur: 6, titulo: "Gancho marca-texto",
    desc: "Texto escuro sobre faixas de marca-texto que se pintam da esquerda para a direita.",
    css: `.mk{position:absolute;left:90px;font-family:Mont;font-weight:900;font-size:80px;color:#111;padding:6px 22px}.mk i{position:absolute;inset:8px 0 4px 0;background:#c6ff3d;transform-origin:0 50%;z-index:-1;border-radius:6px}.mk span{position:relative;opacity:0}#m1{top:300px}#m2{top:410px}.mkw{position:absolute;inset:0;z-index:1}`,
    html: `<div class="mkw"><div class="mk" id="m1"><i></i><span>VIVER BEM COM</span></div><div class="mk" id="m2"><i></i><span>O QUE VOCÊ AMA</span></div></div>`,
    js() {
      ["#m1", "#m2"].forEach(function (s, i) {
        tl.fromTo(s + " i", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, 0.05 + i * 0.3);
        tl.fromTo(s + " span", { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.15 + i * 0.3);
      });
      tl.to(".mk", { opacity: 0, duration: 0.15 }, 3);
      legSimples(1560);
    },
    efeitos: [
      { nome: "Gancho marca-texto", de: 0, ate: 3.2, prompt: "Gancho escrito estilo Marca-texto: texto preto Montserrat 900 ~80 px sobre faixas de marca-texto na cor de destaque (verde-limão #c6ff3d) que se pintam da esquerda para a direita em 0,35 s, uma linha depois da outra." },
      { nome: "Legenda simples", de: 0, ate: 6, prompt: legenda },
    ],
  },
  {
    id: "gancho-vidro", seg: "C4", dur: 6.5, titulo: "Gancho vidro escuro",
    desc: "Painel escuro translúcido com texto branco e um traço na cor de destaque.",
    css: `#vg{position:absolute;left:90px;right:90px;top:260px;background:rgba(10,10,14,.62);border:1px solid rgba(255,255,255,.18);border-radius:40px;padding:40px 46px;opacity:0}#vg b{display:block;font-weight:700;font-size:66px;line-height:1.1;letter-spacing:-.02em}#vg i{display:block;width:120px;height:8px;border-radius:4px;background:#3da5ff;margin-bottom:24px;transform-origin:0 50%}`,
    html: `<div id="vg"><i></i><b>O que os satélites mostram da Terra</b></div>`,
    js() {
      tl.fromTo("#vg", { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, 0.05);
      tl.fromTo("#vg i", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out" }, 0.3);
      tl.to("#vg", { opacity: 0, duration: 0.2 }, 3.3);
      legSimples(1560);
    },
    efeitos: [
      { nome: "Gancho vidro escuro", de: 0, ate: 3.5, prompt: "Gancho escrito estilo Vidro escuro: painel escuro translúcido (preto 62%, borda branca 18%, cantos 40 px) no alto da tela, texto branco Geist 700 ~66 px e um traço curto na cor de destaque (azul #3da5ff) que se desenha em cima do texto. Entra descendo 40 px em 0,35 s." },
      { nome: "Legenda simples", de: 0, ate: 6.5, prompt: legenda },
    ],
  },
  {
    id: "gancho-lote", seg: "P8", dur: 6.3, titulo: "Lote de ganchos",
    desc: "O mesmo vídeo com três ganchos diferentes, para testar qual prende mais.",
    css: `.vs{position:absolute;left:60px;right:60px;top:250px;text-align:center;opacity:0}.vs small{display:inline-block;font-family:Geist;font-weight:700;font-size:34px;background:#fff;color:#111;border-radius:30px;padding:8px 22px;margin-bottom:22px}.vs b{display:block;font-family:Anton;font-size:104px;line-height:1.02;-webkit-text-stroke:14px #000;paint-order:stroke fill}.vs b em{font-style:normal;color:#FFC400}`,
    html: `<div class="vs" id="v1"><small>Versão A</small><b>QUEM É ESSE <em>PROFESSOR?</em></b></div><div class="vs" id="v2"><small>Versão B</small><b>12 ANOS EM <em>SALA DE AULA</em></b></div><div class="vs" id="v3"><small>Versão C</small><b>O QUE ELE <em>ENSINA</em></b></div>`,
    js() {
      ["#v1", "#v2", "#v3"].forEach(function (s, i) {
        tl.fromTo(s, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" }, i * 2.1);
        tl.to(s, { opacity: 0, duration: 0.12 }, i * 2.1 + 1.95);
      });
      legSimples(1560);
    },
    efeitos: [
      { nome: "Lote de ganchos", de: 0, ate: 6.3, prompt: "Faz um lote de ganchos: o mesmo corte com 3 ganchos escritos diferentes (versões A, B e C), tirados da fala, no estilo Manchete (Anton caixa alta com contorno, palavra final na cor de destaque). Entrega um arquivo por versão para eu testar qual prende mais." },
      { nome: "Legenda simples", de: 0, ate: 6.3, prompt: legenda },
    ],
  },
];
