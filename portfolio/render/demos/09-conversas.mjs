export const grupo = "Gerado do zero · telas e conversas";

const trilha = (d) => `<audio id="tri" src="assets/batida.wav" data-start="0" data-duration="${d}" data-track-index="8" data-volume="0.55"></audio>`;
const BOLHA = `.msg{position:absolute;max-width:720px;padding:26px 34px;border-radius:40px;font-size:46px;line-height:1.25;opacity:0;box-shadow:0 10px 30px rgba(0,0,0,.12)}.msg.e{left:60px;background:#fff;color:#111;border-bottom-left-radius:10px}.msg.d{right:60px;background:#2563eb;color:#fff;border-bottom-right-radius:10px}.msg small{display:block;font-size:28px;opacity:.6;margin-top:6px;text-align:right}.dig{position:absolute;left:60px;background:#fff;border-radius:40px;padding:30px 36px;display:flex;gap:12px;opacity:0}.dig i{width:18px;height:18px;border-radius:50%;background:#9ca3af}`;

export default [
  {
    id: "conv-mensagens", dur: 7, titulo: "Conversa por mensagens",
    desc: "Bolhas de mensagem chegando uma a uma, com \"digitando\" antes de cada resposta.",
    fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:#e9eef5}#topo{position:absolute;left:0;right:0;top:0;height:220px;background:#fff;display:flex;align-items:flex-end;gap:24px;padding:0 50px 30px;box-shadow:0 2px 0 rgba(0,0,0,.06)}#topo i{width:96px;height:96px;border-radius:50%;background:linear-gradient(135deg,#60a5fa,#2563eb)}#topo b{font-size:46px}#topo span{display:block;font-size:30px;color:#16a34a;font-weight:600}${BOLHA}`,
    html: `<div id="bg"></div><div id="topo"><i></i><div><b>Atendimento</b><span>online</span></div></div>
      <div class="msg e" id="m1" style="top:330px">Oi! Vi o anúncio, ainda tem vaga?<small>10:41</small></div>
      <div class="dig" id="d1" style="top:540px"><i></i><i></i><i></i></div>
      <div class="msg d" id="m2" style="top:540px">Tem sim! Quer que eu te mande os horários?<small>10:41</small></div>
      <div class="msg e" id="m3" style="top:800px">Quero!<small>10:42</small></div>
      <div class="dig" id="d2" style="top:960px"><i></i><i></i><i></i></div>
      <div class="msg d" id="m4" style="top:960px">Seg a sex, das 8h às 18h. Te espero!<small>10:42</small></div>${trilha(7)}`,
    js() {
      function pop(s, a) { tl.fromTo(s, { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(2)" }, a); }
      function digita(s, a, f) { tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.15 }, a); tl.fromTo(s + " i", { y: 0 }, { y: -10, duration: 0.2, stagger: 0.1, yoyo: true, repeat: 3 }, a); tl.set(s, { opacity: 0 }, f); }
      pop("#m1", 0.4); digita("#d1", 1.2, 2.4); pop("#m2", 2.4); pop("#m3", 3.6); digita("#d2", 4.3, 5.4); pop("#m4", 5.4);
    },
    efeitos: [{ nome: "Conversa por mensagens", de: 0, ate: 7, prompt: "Encena uma conversa por mensagens genérica (sem marca de aplicativo): cabeçalho com avatar e \"online\", bolhas brancas à esquerda e azuis à direita com horário, cada uma entrando com pop; antes de cada resposta aparecem os três pontinhos de \"digitando\". Som de pop por mensagem. O texto da conversa é o que eu mandar." }],
  },
  {
    id: "conv-ia", dur: 7.5, titulo: "Pergunta para a IA",
    desc: "Pergunta digitada, brilho de \"pensando\" e resposta surgindo palavra por palavra.",
    fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:#f8f7f4}#pg{position:absolute;right:60px;top:280px;max-width:760px;background:#ece9e2;border-radius:36px;padding:28px 36px;font-size:46px;color:#1f1f1f;opacity:0}#pen{position:absolute;left:60px;top:520px;font-size:40px;font-weight:600;background:linear-gradient(90deg,#9ca3af 0%,#111 50%,#9ca3af 100%) 0 0/200% 100%;-webkit-background-clip:text;color:transparent;opacity:0}#rs{position:absolute;left:60px;right:60px;top:600px;font-size:48px;line-height:1.45;color:#1f1f1f}#rs span{opacity:0}#rs b{font-weight:700}#cx{position:absolute;left:50px;right:50px;bottom:200px;height:140px;border-radius:70px;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.1);display:flex;align-items:center;padding:0 40px;font-size:44px;color:#111}#cx i{display:inline-block;width:4px;height:50px;background:#111;margin-left:4px}#env{position:absolute;right:76px;bottom:226px;width:88px;height:88px;border-radius:50%;background:#111}`,
    html: `<div id="bg"></div><div id="pg">Me dá 3 ideias de vídeo para uma cafeteria</div><div id="pen">Pensando…</div><div id="rs"></div><div id="cx"><span id="cxt"></span><i id="cur"></i></div><div id="env"></div>${trilha(7.5)}`,
    js() {
      var q = "Me dá 3 ideias de vídeo para uma cafeteria", o = { n: 0 };
      tl.fromTo(o, { n: 0 }, { n: q.length, duration: 1.5, ease: "none", onUpdate: function () { document.getElementById("cxt").textContent = q.slice(0, Math.round(o.n)); } }, 0.2);
      tl.fromTo("#cur", { opacity: 1 }, { opacity: 0, duration: 0.3, yoyo: true, repeat: 6, ease: "steps(1)" }, 0);
      tl.to("#env", { scale: 0.85, duration: 0.08, yoyo: true, repeat: 1 }, 1.8);
      tl.set("#cxt", { textContent: "" }, 1.95);
      tl.fromTo("#pg", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 1.95);
      tl.fromTo("#pen", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 2.3);
      tl.fromTo("#pen", { backgroundPositionX: "100%" }, { backgroundPositionX: "-100%", duration: 0.7, repeat: 1, ease: "none" }, 2.3);
      tl.set("#pen", { opacity: 0 }, 3.3);
      var txt = "<b>1.</b> Bastidores da torra, do grão à xícara. <b>2.</b> Um dia no balcão em 30 segundos. <b>3.</b> O cliente escolhe e a gente prepara ao vivo.";
      var partes = txt.split(" "), rs = document.getElementById("rs");
      partes.forEach(function (p, i) { add("<span id=\"r" + i + "\">" + p + " </span>", rs); tl.set("#r" + i, { opacity: 1 }, 3.35 + i * 0.1); });
    },
    efeitos: [{ nome: "Pergunta para a IA", de: 0, ate: 7.5, prompt: "Encena uma pergunta para uma IA (interface genérica, sem marca): pergunta digitada letra a letra na caixa de texto, toque no botão de enviar, a pergunta sobe numa bolha, aparece \"Pensando…\" com brilho correndo e a resposta surge palavra por palavra (1 a cada 0,1 s). Texto da pergunta e da resposta: o que eu mandar." }],
  },
  {
    id: "conv-notas", dur: 6.5, titulo: "Lista nas notas",
    desc: "Bloco de notas com itens sendo escritos e marcados, e um risco à mão no destaque.",
    fundo: "claro",
    css: `#bg{position:absolute;inset:0;background:#fffdf5}#bg:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 99px,#e7e2cf 99px 101px);top:260px}#nt{position:absolute;left:80px;top:150px;font-weight:800;font-size:84px;color:#111}#nd{position:absolute;left:80px;top:250px;font-size:34px;color:#a16207;font-weight:600}.it{position:absolute;left:80px;display:flex;align-items:center;gap:28px;font-size:56px;color:#111}.it b{width:58px;height:58px;border-radius:50%;border:5px solid #d4d4d4;display:grid;place-items:center}.it b svg{opacity:0}.it span{overflow:hidden;white-space:nowrap;display:inline-block}#sub{position:absolute;left:180px;top:0;width:520px;height:60px}`,
    html: `<div id="bg"></div><div id="nt">Para gravar hoje</div><div id="nd">sexta · ideias</div>
      <div class="it" id="i1" style="top:420px"><b><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></b><span>Gancho nos 3 primeiros segundos</span></div>
      <div class="it" id="i2" style="top:520px"><b><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></b><span>Legenda grande e limpa</span></div>
      <div class="it" id="i3" style="top:620px"><b><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></b><span>Chamada no final</span></div>
      <svg id="sub" style="top:690px" viewBox="0 0 520 60"><path id="sb" d="M10 30 C 120 10, 300 50, 510 22" fill="none" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/></svg>${trilha(6.5)}`,
    js() {
      tl.fromTo("#nt,#nd", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 0.1);
      [0.6, 1.8, 3.0].forEach(function (a, i) {
        var s = "#i" + (i + 1);
        tl.fromTo(s + " span", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "steps(24)" }, a);
        tl.fromTo(s + " b", { opacity: 0 }, { opacity: 1, duration: 0.1 }, a);
        tl.to(s + " b", { borderColor: "#ca8a04", duration: 0.1 }, a + 0.9);
        tl.set(s + " svg", { opacity: 1 }, a + 0.95);
      });
      tl.fromTo("#sb", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.4 }, 4.3);
    },
    efeitos: [{ nome: "Lista nas notas", de: 0, ate: 6.5, prompt: "Mostra uma lista sendo escrita num bloco de notas genérico: título grande, data em âmbar, cada item digitado (steps) e marcado com check âmbar logo depois; no fim, um risco vermelho à mão sublinha o item mais importante. Itens: os que eu mandar." }],
  },
  {
    id: "conv-perguntas", seg: "P2", dur: 6, titulo: "Perguntas por cima da fala",
    desc: "Mensagens do público aparecem dos lados enquanto a pessoa responde.",
    css: BOLHA + `.msg{font-size:40px;max-width:600px;padding:22px 30px}`,
    html: `<div class="msg e" id="q1" style="top:200px">Qual faculdade eu faço?</div><div class="msg d" id="q2" style="top:360px">E se eu quiser um ofício?</div><div class="msg e" id="q3" style="top:520px">Como escolher o caminho?</div>`,
    js() {
      [["#q1", t("colleges", 0, 2.6) - 0.3], ["#q2", t("trades", 0, 4.6) - 0.3], ["#q3", 0.6]].sort(function (a, b) { return a[1] - b[1]; }).forEach(function (p) {
        tl.fromTo(p[0], { opacity: 0, x: p[0] === "#q2" ? 80 : -80 }, { opacity: 1, x: 0, duration: 0.3, ease: "back.out(1.8)" }, p[1]);
      });
      legSimples(1580);
    },
    efeitos: [{ nome: "Perguntas por cima da fala", de: 0.6, ate: 6, prompt: "Põe as perguntas do público como bolhas de mensagem entrando dos lados (brancas à esquerda, azuis à direita) na parte de cima da tela, cada uma na palavra da fala que a responde, sem cobrir o rosto." }, { nome: "Legenda simples", de: 0, ate: 6, prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." }],
  },
];
