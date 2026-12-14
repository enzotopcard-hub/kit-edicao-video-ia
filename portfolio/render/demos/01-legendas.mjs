export const grupo = "Edição · legendas";

// Motor de legenda: cria um bloco por grupo de palavras; `estilo` decide a aparência.
function legenda(cfg) {
  return "(" + function () {
    var C = __CFG__;
    var bs = blocos(C.max || 3, C.pausa || 0.35);
    bs.forEach(function (b, i) {
      var palavrasHtml = b.ws.map(function (w, j) {
        var t = limpa(w.w); if (C.caixa) t = t.toUpperCase();
        return '<span class="w" id="w' + i + '_' + j + '">' + t + '</span>';
      }).join(" ");
      var el = add('<div class="leg ' + (C.classe || "") + '" id="b' + i + '"><div class="in">' + palavrasHtml + "</div></div>");
      var inner = el.firstChild;
      var dIn = C.entrada || 0.16;
      var fim = i < bs.length - 1 ? bs[i + 1].s : b.e;
      if (C.modo === "escreve") {
        gsap.set(el, { opacity: 1 });
        b.ws.forEach(function (w, j) { tl.fromTo("#w" + i + "_" + j, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" }, w.s); });
        tl.to(el, { opacity: 0, duration: 0.07 }, fim - 0.07);
      } else {
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: dIn, ease: "power2.out" }, b.s);
        if (C.sobe) tl.fromTo(inner, { y: 26 }, { y: 0, duration: 0.3, ease: "power3.out" }, b.s);
        tl.to(el, { opacity: 0, duration: 0.07 }, fim - 0.07);
      }
      if (C.ativa) b.ws.forEach(function (w, j) {
        var sel = "#w" + i + "_" + j;
        tl.set(sel, C.ativa, w.s);
        if (!C.fica && j < b.ws.length - 1) tl.set(sel, C.inativa, b.ws[j + 1].s);
      });
      if (C.chave) {
        var k = b.ws.reduce(function (a, w, j) { return limpa(w.w).length > limpa(b.ws[a].w).length ? j : a; }, 0);
        if (limpa(b.ws[k].w).length >= 5) document.getElementById("w" + i + "_" + k).classList.add("chave");
      }
    });
  }.toString().replace("__CFG__", JSON.stringify(cfg)) + ")();";
}

const base = (seg, extra = "") => `.leg{position:absolute;left:70px;right:70px;top:1270px;text-align:center;opacity:0}.leg .w{margin:0 .07em}${extra}`;

export default [
  {
    id: "leg-apple", seg: "P1", dur: 7, titulo: "Apple minimalista",
    desc: "Blocos de até 3 palavras com fade suave; a palavra-chave em serifada itálica.",
    css: base() + `.leg .in{font-weight:600;font-size:66px;letter-spacing:-.02em;line-height:1.1;text-shadow:0 4px 24px rgba(0,0,0,.5)}.leg .chave{font-family:Fraunces;font-style:italic;font-weight:600;font-size:76px}`,
    js: legenda({ max: 3, sobe: true, chave: true }),
    efeitos: [{ nome: "Legenda Apple minimalista", de: 0, ate: 7, prompt: "Legenda estilo Apple minimalista: blocos de até 3 palavras que entram inteiros com fade de 0,16 s e sobem 26 px; Geist 600 66 px branca com sombra suave; a palavra mais importante do bloco em Fraunces itálica 76 px. Nada de animar palavra por palavra. Posição y ~1270 (fora do rosto)." }],
  },
  {
    id: "leg-impacto", seg: "P2", dur: 6, titulo: "Impacto",
    desc: "Caixa alta grossa com contorno preto; a palavra falada acende em amarelo.",
    css: base() + `.leg .in{font-family:Anton;font-size:104px;line-height:1.05;-webkit-text-stroke:14px #000;paint-order:stroke fill;color:#fff}`,
    js: legenda({ max: 2, caixa: true, entrada: 0.06, ativa: { color: "#FFC400" }, inativa: { color: "#fff" } }),
    efeitos: [{ nome: "Legenda Impacto", de: 0, ate: 6, prompt: "Legenda estilo Impacto: Anton caixa alta ~100 px, contorno preto grosso (~8 px), 1 a 2 palavras por vez; a palavra que está sendo falada muda para amarelo #FFC400 no tempo exato dela. Posição y ~1270." }],
  },
  {
    id: "leg-caixa", seg: "P3", dur: 6.5, titulo: "Caixa na palavra",
    desc: "Uma caixa colorida pula para trás de cada palavra no momento em que ela é dita.",
    css: base() + `.leg .in{font-family:Mont;font-weight:800;font-size:68px;line-height:1.35;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.45)}.leg .w{padding:2px 14px;border-radius:14px;margin:0}`,
    js: legenda({ max: 3, caixa: true, entrada: 0.08, ativa: { backgroundColor: "#FFC400", color: "#111", textShadow: "none" }, inativa: { backgroundColor: "rgba(0,0,0,0)", color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.45)" } }),
    efeitos: [{ nome: "Legenda caixa na palavra", de: 0, ate: 6.5, prompt: "Legenda estilo Caixa na palavra: Montserrat 800 ~68 px caixa alta, até 3 palavras; uma caixa arredondada na cor de destaque (#FFC400) fica atrás da palavra falada, com o texto dela em preto. A caixa pula de palavra em palavra no tempo da fala." }],
  },
  {
    id: "leg-gigante", seg: "P8", dur: 6.4, titulo: "Palavra gigante",
    desc: "Uma palavra por vez, enorme, com sombra deslocada na cor de destaque.",
    css: `.leg{position:absolute;left:30px;right:30px;top:1180px;text-align:center;opacity:0}.leg .in{font-family:Anton;font-size:200px;line-height:1;color:#fff;text-shadow:12px 12px 0 #ff3d7f}`,
    js: legenda({ max: 1, caixa: true, pausa: 0, entrada: 0.05, sobe: true }),
    efeitos: [{ nome: "Legenda palavra gigante", de: 0, ate: 6.4, prompt: "Legenda estilo Palavra gigante: uma palavra por vez em Anton caixa alta ~200 px, sombra chapada deslocada 12 px na cor de destaque (rosa #ff3d7f); cada palavra entra com um pulo curto de 0,3 s." }],
  },
  {
    id: "leg-pulso", seg: "C2", dur: 7, titulo: "Pulso",
    desc: "A palavra falada cresce 25% e muda de cor, as outras ficam paradas.",
    css: base() + `.leg .in{font-family:Mont;font-weight:800;font-size:64px;line-height:1.25;color:#fff;-webkit-text-stroke:5px #000;paint-order:stroke fill}.leg .w{display:inline-block}`,
    js: legenda({ max: 3, caixa: true, entrada: 0.08, ativa: { scale: 1.25, color: "#7CFFB2" }, inativa: { scale: 1, color: "#fff" } }),
    efeitos: [{ nome: "Legenda pulso", de: 0, ate: 7, prompt: "Legenda estilo Pulso: Montserrat 800 ~64 px caixa alta com contorno preto fino; a palavra falada fica 25% maior e colorida (verde #7CFFB2) só enquanto é dita." }],
  },
  {
    id: "leg-fita", seg: "P4", dur: 7, titulo: "Fita",
    desc: "Texto branco numa faixa preta inclinada, alinhada à esquerda.",
    css: `.leg{position:absolute;left:80px;top:1240px;opacity:0;transform:rotate(-4deg)}.leg .in{display:inline-block;font-family:Mont;font-weight:800;font-size:60px;color:#fff;background:#111;padding:14px 30px;box-shadow:10px 10px 0 #FFC400}`,
    js: legenda({ max: 4, caixa: true, entrada: 0.1 }),
    efeitos: [{ nome: "Legenda fita", de: 0, ate: 7, prompt: "Legenda estilo Fita: Montserrat 800 ~60 px caixa alta, texto branco numa faixa preta inclinada -4 graus, alinhada à esquerda, com sombra chapada na cor de destaque; até 4 palavras por faixa." }],
  },
  {
    id: "leg-papelaria", seg: "P5", dur: 7, titulo: "Papelaria",
    desc: "A frase vai se escrevendo palavra por palavra, com contorno escuro grosso.",
    css: base() + `.leg .in{font-family:Mont;font-weight:800;font-size:72px;line-height:1.15;color:#fff7d6;-webkit-text-stroke:12px #2b1d0e;paint-order:stroke fill}.leg .w{display:inline-block}`,
    js: legenda({ max: 4, caixa: true, modo: "escreve" }),
    efeitos: [{ nome: "Legenda papelaria", de: 0, ate: 7, prompt: "Legenda estilo Papelaria: Montserrat 800 ~72 px caixa alta, cor creme com contorno marrom-escuro grosso; a frase se escreve palavra por palavra no tempo da fala (cada palavra sobe 18 px e aparece em 0,12 s)." }],
  },
  {
    id: "leg-discreta", seg: "C1", dur: 7.5, titulo: "Discreta",
    desc: "Frase em até duas linhas sobre faixa escura translúcida, sem animação.",
    css: `.leg{position:absolute;left:110px;right:110px;top:1440px;text-align:center;opacity:0}.leg .in{display:inline-block;font-family:Mont;font-weight:600;font-size:46px;line-height:1.3;color:#fff;background:rgba(0,0,0,.55);padding:16px 28px;border-radius:18px}`,
    js: legenda({ max: 9, pausa: 0.5, entrada: 0.08 }),
    efeitos: [{ nome: "Legenda discreta", de: 0, ate: 7.5, prompt: "Legenda estilo Discreta: Montserrat 600 ~46 px, frase inteira em até 2 linhas sobre faixa escura translúcida (preto 55%) com cantos arredondados, sem animação, mais baixa na tela (y ~1440). Boa para aula, entrevista e vídeo longo." }],
  },
  {
    id: "leg-karaoke", seg: "C3", dur: 5.8, titulo: "Karaokê",
    desc: "A frase aparece inteira e a cor vai preenchendo conforme a fala.",
    css: base() + `.leg .in{font-family:Mont;font-weight:900;font-size:62px;line-height:1.2;color:rgba(255,255,255,.55);text-shadow:0 3px 14px rgba(0,0,0,.5)}`,
    js: legenda({ max: 5, caixa: true, entrada: 0.1, fica: true, ativa: { color: "#ffffff" }, inativa: {} }),
    efeitos: [{ nome: "Legenda karaokê", de: 0, ate: 5.8, prompt: "Legenda estilo Karaokê: Montserrat 900 ~62 px caixa alta, a frase (até 5 palavras) aparece inteira em branco 55% e cada palavra fica branca sólida quando é dita, e assim permanece até o bloco sair." }],
  },
];
