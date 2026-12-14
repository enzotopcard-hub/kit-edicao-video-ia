// Funções comuns a todas as amostras. Coordenadas em 1080x1920 (o #stage reduz pela metade).
window.__timelines = window.__timelines || {};
var R = document.getElementById("stage");
var tl = gsap.timeline({ paused: true });
if (window.DrawSVGPlugin) gsap.registerPlugin(DrawSVGPlugin);

function add(html, pai) {
  var t = document.createElement("template");
  t.innerHTML = html.trim();
  var n = t.content.firstElementChild;
  (pai || R).appendChild(n);
  return n;
}
function norm(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
function acha(txt, depois) { var k = norm(txt); return W.find(function (w) { return w.s >= (depois || 0) && norm(w.w) === k; }); }
// Agrupa palavras em blocos de legenda (até `max`, quebra em pontuação e pausa).
function blocos(max, pausa) {
  max = max || 3; pausa = pausa || 0.35;
  var out = [], cur = [];
  W.forEach(function (w, i) {
    cur.push(w);
    var nx = W[i + 1];
    if (/[.,!?;:]$/.test(w.w) || cur.length >= max || !nx || nx.s - w.e > pausa) {
      out.push({ ws: cur, s: cur[0].s, e: cur[cur.length - 1].e + 0.25 }); cur = [];
    }
  });
  for (var i = 0; i < out.length - 1; i++) out[i].e = Math.max(out[i].e, out[i + 1].s);
  out[out.length - 1].e = Math.min(D - 0.05, out[out.length - 1].e + 0.4);
  return out;
}
function limpa(w) { return w.replace(/^[^\wÀ-ÿ]+|[^\wÀ-ÿ%$]+$/g, ""); }
// Entrada e saída curtas, comuns.
function entra(alvo, t, de, dur) { tl.fromTo(alvo, Object.assign({ opacity: 0 }, de || {}), { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: dur || 0.3, ease: "power3.out" }, t); }
function sai(alvo, t, dur) { tl.to(alvo, { opacity: 0, duration: dur || 0.2, ease: "power2.in" }, t); }

// Legenda simples (branca, contorno) para as amostras que não são de legenda.
function legSimples(topo, max, ate) {
  var bs = blocos(max || 3).filter(function (b) { return !ate || b.s < ate; });
  bs.forEach(function (b, i) {
    var fim = i < bs.length - 1 ? bs[i + 1].s : Math.min(b.e, ate || D);
    var el = add('<div class="ls" style="top:' + (topo || 1560) + 'px">' + b.ws.map(function (w) { return limpa(w.w).toUpperCase(); }).join(" ") + "</div>");
    tl.set(el, { opacity: 1 }, b.s);
    tl.set(el, { opacity: 0 }, fim);
  });
}
function t(txt, depois, padrao) { var w = acha(txt, depois); return w ? w.s : padrao; }
function fimDe(txt, depois, padrao) { var w = acha(txt, depois); return w ? w.e : padrao; }
