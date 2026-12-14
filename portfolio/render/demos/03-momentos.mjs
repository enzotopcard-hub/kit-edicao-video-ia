export const grupo = "Edição · animações nos momentos fortes";

const L = { nome: "Legenda simples", prompt: "Legenda simples embaixo (Montserrat 800 caixa alta com contorno preto), blocos de até 3 palavras." };
const leg = (dur) => ({ ...L, de: 0, ate: dur });

export default [
  {
    id: "anim-rotulo", seg: "P8", dur: 6.4, titulo: "Rótulo em cima da cabeça",
    desc: "Etiqueta com nome e função que aparece em cima da pessoa e aponta para ela.",
    css: `#rt{position:absolute;left:0;right:0;top:120px;text-align:center;opacity:0}#rt .p{display:inline-block;background:#fff;color:#111;border-radius:60px;padding:22px 44px;font-weight:700;font-size:52px;box-shadow:0 20px 50px rgba(0,0,0,.3)}#rt .p small{display:block;font-weight:500;font-size:32px;color:#6e6e73}#rt .s{width:0;height:0;margin:0 auto;border:22px solid transparent;border-top:26px solid #fff}`,
    html: `<div id="rt"><div class="p">Glen Caruso<small>professor de inglês e marketing</small></div><div class="s"></div></div>`,
    js() {
      var a = t("teacher", 0, 1.3) - 0.4;
      tl.fromTo("#rt", { opacity: 0, y: -40, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(2)" }, a);
      tl.to("#rt", { opacity: 0, y: -30, duration: 0.25 }, a + 3.6);
      legSimples(1560);
    },
    efeitos: [{ nome: "Rótulo em cima da cabeça", de: 0.9, ate: 4.9, prompt: "Põe um rótulo em cima da cabeça quando ele se apresenta: pílula branca com o nome em Geist 700 ~52 px e a função em cinza embaixo, com uma setinha apontando para a pessoa; entra descendo com quique leve (0,35 s), fica uns 3,5 s e sai subindo. Sem cobrir o rosto." }, leg(6.4)],
  },
  {
    id: "anim-carimbo", seg: "P6", dur: 6.4, titulo: "Carimbo",
    desc: "Carimbo que bate na tela na palavra de decisão, girado e com tremor.",
    css: `#cb{position:absolute;left:250px;top:1080px;width:580px;text-align:center;border:16px solid #e8251a;color:#e8251a;border-radius:24px;font-family:Anton;font-size:120px;line-height:1.1;padding:10px 0;opacity:0;mix-blend-mode:normal;background:rgba(255,255,255,.08)}#cb small{display:block;font-family:Mont;font-weight:800;font-size:38px;letter-spacing:.06em}`,
    html: `<div id="cb">APROVADO<small>12,5 ANOS DE SALA</small></div>`,
    js() {
      var a = t("years", 0, 2.6) + 0.1;
      tl.fromTo("#cb", { opacity: 0, scale: 1.6, rotation: -8 }, { opacity: 1, scale: 1.05, rotation: -8, duration: 0.14, ease: "power4.in" }, a);
      tl.to("#cb", { scale: 1, duration: 0.06 }, a + 0.14);
      tl.fromTo("#cam", { x: 0, y: 0 }, { x: 8, y: -6, duration: 0.04, yoyo: true, repeat: 3 }, a + 0.14);
      tl.to("#cb", { opacity: 0, duration: 0.2 }, a + 2.6);
      legSimples(1560);
    },
    efeitos: [{ nome: "Carimbo", de: 2.7, ate: 5.4, prompt: "Põe um carimbo na palavra de decisão: texto em caixa alta (Anton ~120 px) dentro de um retângulo de borda grossa vermelha #e8251a, girado -8 graus; entra com escala 1,6 → 1,05 → 1,0 em 0,2 s e a câmera treme 3 vezes. Som de impacto seco no quadro em que bate." }, leg(6.4)],
  },
  {
    id: "anim-lista-check", seg: "PL", dur: 8, titulo: "Lista com check",
    desc: "Cada item entra na palavra dele e o check se desenha em seguida.",
    css: `#lc{left:90px;right:90px;top:1000px;padding:34px 40px}#lc h4{font-size:36px;font-weight:600;color:#6e6e73;margin-bottom:12px}.it{display:flex;align-items:center;gap:26px;padding:12px 0;font-size:56px;font-weight:700;opacity:0}.it svg{width:64px;height:64px;flex:none}`,
    html: `<div class="card" id="lc"><h4>O que um bom trabalho dá</h4>
      <div class="it" id="i1"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#16a34a" stroke-width="6"/><path d="M19 33l9 9 17-19" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>Realização</div>
      <div class="it" id="i2"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#16a34a" stroke-width="6"/><path d="M19 33l9 9 17-19" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>Paixão</div>
      <div class="it" id="i3"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#16a34a" stroke-width="6"/><path d="M19 33l9 9 17-19" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>Uma vida boa</div></div>`,
    js() {
      var ts = [t("fulfillment", 0, 3), t("passion", 0, 4), t("money", 0, 6)];
      tl.fromTo("#lc", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, ts[0] - 0.5);
      ts.forEach(function (a, i) {
        var s = "#i" + (i + 1);
        tl.fromTo(s, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.2, ease: "power2.out" }, a - 0.05);
        tl.fromTo(s + " circle", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.2 }, a + 0.05);
        tl.fromTo(s + " path", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.15 }, a + 0.25);
      });
      tl.to("#lc", { opacity: 0, duration: 0.25 }, Math.min(D - 0.3, ts[2] + 1.6));
      legSimples(1620);
    },
    efeitos: [{ nome: "Lista com check", de: 2.5, ate: 8, prompt: "Quando ele enumerar, monta uma lista com check: cartão branco com cantos de 36 px; cada item entra deslizando 40 px da esquerda na palavra dele, o círculo verde do check se desenha em 0,2 s e depois o check. Um pop por item. Cartão abaixo do rosto, legenda mais embaixo." }, leg(8)],
  },
  {
    id: "anim-lista-riscada", seg: "P2", dur: 6, titulo: "Lista riscada",
    desc: "Opções aparecem e vão sendo riscadas à medida que são descartadas.",
    css: `#lr{left:110px;right:110px;top:1040px;padding:30px 40px}.r{position:relative;font-size:58px;font-weight:700;padding:10px 0;opacity:0}.r i{position:absolute;left:-6px;right:-6px;top:52%;height:9px;background:#e8251a;border-radius:5px;transform-origin:0 50%}`,
    html: `<div class="card" id="lr"><div class="r" id="r1">Faculdade cara<i></i></div><div class="r" id="r2">Curso sem saída<i></i></div><div class="r" id="r3" style="color:#16a34a">O caminho certo</div></div>`,
    js() {
      var a = t("colleges", 0, 2.6), b = t("trades", 0, 4.6);
      tl.fromTo("#lr", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.6);
      tl.fromTo("#r1", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.8);
      tl.fromTo("#r2", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 1.1);
      tl.fromTo("#r1 i", { scaleX: 0 }, { scaleX: 1, duration: 0.25, ease: "power2.out" }, a);
      tl.to("#r1", { color: "#9a9a9f", duration: 0.2 }, a + 0.1);
      tl.fromTo("#r2 i", { scaleX: 0 }, { scaleX: 1, duration: 0.25, ease: "power2.out" }, b);
      tl.to("#r2", { color: "#9a9a9f", duration: 0.2 }, b + 0.1);
      tl.fromTo("#r3", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.25 }, b + 0.45);
      tl.to("#lr", { opacity: 0, duration: 0.2 }, D - 0.3);
      legSimples(1620);
    },
    efeitos: [{ nome: "Lista riscada", de: 0.6, ate: 6, prompt: "Monta uma lista riscada: cartão branco com as opções que ele descarta; cada uma recebe um risco vermelho que corre da esquerda para a direita em 0,25 s na palavra em que é descartada e fica cinza; no fim entra a opção certa em verde." }, leg(6)],
  },
  {
    id: "anim-passos", seg: "P1", dur: 7, titulo: "Passo a passo",
    desc: "Pílula de passo que desce do alto; o número troca a cada etapa.",
    css: `.ps{position:absolute;left:0;right:0;top:150px;text-align:center;opacity:0}.ps span{display:inline-flex;align-items:center;gap:20px;background:#111;color:#fff;border-radius:60px;padding:18px 40px 18px 18px;font-weight:700;font-size:46px;box-shadow:0 16px 40px rgba(0,0,0,.35)}.ps b{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;background:#FFC400;color:#111;font-size:44px}`,
    html: `<div class="ps" id="p1"><span><b>1</b>PASSO 1 · Ajudar</span></div><div class="ps" id="p2"><span><b>2</b>PASSO 2 · Achar a paixão</span></div><div class="ps" id="p3"><span><b>3</b>PASSO 3 · Direcionar</span></div>`,
    js() {
      var ts = [t("first", 0, 0.5), t("find", 0, 3.5), t("helping", 4.5, 5.6)];
      ts.forEach(function (a, i) {
        var s = "#p" + (i + 1);
        tl.fromTo(s, { opacity: 0, y: -80 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(1.6)" }, a);
        if (i < 2) tl.to(s, { opacity: 0, y: -40, duration: 0.18 }, ts[i + 1] - 0.18);
      });
      tl.to("#p3", { opacity: 0, duration: 0.2 }, D - 0.3);
      legSimples(1560);
    },
    efeitos: [{ nome: "Passo a passo", de: 0.4, ate: 7, prompt: "Mostra um passo a passo: pílula preta \"PASSO 1 · NOME DO PASSO\" com o número num círculo amarelo, desce do alto com quique leve na palavra que abre cada passo; a pílula anterior sobe e some. Som de swish curto em cada troca." }, leg(7)],
  },
  {
    id: "anim-contador", seg: "PA", dur: 7.5, titulo: "Número contando",
    desc: "O número falado conta do zero até o valor, com o rótulo embaixo.",
    css: `#ct{position:absolute;left:0;right:0;top:1000px;text-align:center;opacity:0}#ct .n{font-family:Geist;font-weight:900;font-size:260px;letter-spacing:-.05em;line-height:1;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.5)}#ct .l{display:inline-block;margin-top:6px;font-weight:700;font-size:46px;background:#FFC400;color:#111;border-radius:16px;padding:8px 24px}`,
    html: `<div id="ct"><div class="n" id="num">0</div><div class="l">anos dando aula</div></div>`,
    js() {
      var a = t("12", 0, 1.6) - 0.1, o = { v: 0 };
      tl.fromTo("#ct", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, a);
      tl.fromTo(o, { v: 0 }, { v: 12.5, duration: 0.9, ease: "power3.out", onUpdate: function () { document.getElementById("num").textContent = o.v >= 12.49 ? "12,5" : Math.floor(o.v); } }, a);
      tl.to("#ct", { opacity: 0, duration: 0.25 }, a + 3.2);
      legSimples(1620);
    },
    efeitos: [{ nome: "Número contando", de: 1.4, ate: 4.9, prompt: "Quando ele falar um número, mostra o número contando de 0 até o valor em 0,9 s (ease-out), Geist 900 ~260 px branco, com o rótulo numa etiqueta amarela embaixo. Escreve o número já formatado (\"12,5\"). Só número que foi falado." }, leg(7.5)],
  },
  {
    id: "anim-notificacao", seg: "P5", dur: 6, titulo: "Notificação",
    desc: "Notificação de celular que desce do topo quando algo \"chega\".",
    css: `#nt{position:absolute;left:60px;right:60px;top:80px;display:flex;gap:26px;align-items:center;padding:28px 32px;border-radius:44px;background:rgba(245,245,247,.94);color:#111;box-shadow:0 20px 60px rgba(0,0,0,.35)}#nt .ic{width:96px;height:96px;border-radius:24px;background:linear-gradient(135deg,#22c55e,#16a34a);display:grid;place-items:center;flex:none}#nt b{display:block;font-size:42px}#nt span{font-size:38px;color:#3a3a3c}#nt em{position:absolute;right:34px;top:30px;font-style:normal;font-size:30px;color:#8e8e93}`,
    html: `<div id="nt"><div class="ic"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><div><b>Nova aluna</b><span>"Quero entrar na sua turma!"</span></div><em>agora</em></div>`,
    js() {
      var a = t("money", 0, 0.6);
      tl.fromTo("#nt", { y: -320 }, { y: 0, duration: 0.35, ease: "power3.out" }, a);
      tl.to("#nt", { y: -320, duration: 0.3, ease: "power2.in" }, a + 2.2);
      legSimples(1560);
    },
    efeitos: [{ nome: "Notificação", de: 0.5, ate: 3.4, prompt: "Põe uma notificação de celular genérica (sem marca): ícone redondo, título em negrito e uma linha de texto, cartão claro com cantos de 44 px; desce do topo em 0,35 s, fica 1,5 a 2 s e sobe. Som de ding. Nunca com valor em dinheiro." }, leg(6)],
  },
  {
    id: "anim-polaroide", seg: "C1", dur: 7.5, titulo: "Foto em polaroide",
    desc: "A imagem do assunto entra como polaroide presa com fita, girando de leve.",
    css: `#pl{position:absolute;left:250px;top:930px;width:580px;background:#fff;padding:26px 26px 90px;box-shadow:0 30px 70px rgba(0,0,0,.4);opacity:0}#pl img{width:100%;height:500px;object-fit:cover;display:block}#pl p{position:absolute;left:0;right:0;bottom:20px;text-align:center;font-family:Caveat;font-weight:700;font-size:60px;color:#222}#pl i{position:absolute;left:200px;top:-26px;width:180px;height:56px;background:rgba(255,240,180,.85);transform:rotate(-4deg)}`,
    html: `<div id="pl"><i></i><img src="assets/terra-apollo17.jpg"><p>o nosso planeta</p></div>`,
    js() {
      var a = t("space", 0, 3.2) - 0.1;
      tl.fromTo("#pl", { opacity: 0, y: 260, rotation: 14 }, { opacity: 1, y: 0, rotation: -5, duration: 0.45, ease: "power3.out" }, a);
      tl.to("#pl", { rotation: -3, duration: 2.5, ease: "sine.inOut" }, a + 0.45);
      tl.to("#pl", { opacity: 0, y: 200, duration: 0.3, ease: "power2.in" }, a + 3.3);
      legSimples(1650);
    },
    efeitos: [{ nome: "Foto em polaroide", de: 3, ate: 7, prompt: "Quando ela citar o assunto, mostra uma foto dele como polaroide: moldura branca com borda maior embaixo, legenda escrita à mão (Caveat) e um pedaço de fita adesiva em cima; entra subindo e girando de 14 para -5 graus em 0,45 s e balança devagar." }, leg(7.5)],
  },
  {
    id: "anim-hud", seg: "P7", dur: 7, titulo: "Editando ao vivo",
    desc: "Painel de edição por cima: gravando, timecode, guias de enquadramento e marcas de corte.",
    css: `.cn{position:absolute;width:110px;height:110px;border:7px solid #fff;opacity:.9}#c1{left:60px;top:200px;border-right:0;border-bottom:0}#c2{right:60px;top:200px;border-left:0;border-bottom:0}#c3{left:60px;bottom:330px;border-right:0;border-top:0}#c4{right:60px;bottom:330px;border-left:0;border-top:0}#rec{position:absolute;left:90px;top:110px;display:flex;align-items:center;gap:16px;font-family:"JetBrains Mono",monospace;font-weight:700;font-size:40px}#rec i{width:28px;height:28px;border-radius:50%;background:#ff3b30}#tc{position:absolute;right:90px;top:110px;font-family:"JetBrains Mono",monospace;font-size:40px}#wave{position:absolute;left:60px;right:60px;bottom:120px;height:120px;display:flex;align-items:center;gap:6px}#wave b{flex:1;background:rgba(255,255,255,.85);border-radius:3px}#cut{position:absolute;left:0;right:0;top:860px;text-align:center;opacity:0}#cut span{background:#FFC400;color:#111;font-family:"JetBrains Mono",monospace;font-weight:700;font-size:44px;padding:10px 24px;border-radius:10px}#ph{position:absolute;bottom:105px;left:60px;width:6px;height:150px;background:#ff3b30}`,
    html: `<div class="cn" id="c1"></div><div class="cn" id="c2"></div><div class="cn" id="c3"></div><div class="cn" id="c4"></div><div id="rec"><i></i>REC</div><div id="tc">00:00:00:00</div><div id="wave"></div><div id="ph"></div><div id="cut"><span>✂ CORTE · −0,4 s</span></div>`,
    js() {
      var wv = document.getElementById("wave");
      for (var i = 0; i < 60; i++) { var h = 20 + Math.abs(Math.sin(i * 1.7) * 60 + Math.sin(i * 0.43) * 40); add('<b style="height:' + h.toFixed(0) + 'px"></b>', wv); }
      tl.fromTo("#rec i", { opacity: 1 }, { opacity: 0.15, duration: 0.5, yoyo: true, repeat: Math.floor(D / 0.5) - 1, ease: "steps(1)" }, 0);
      var o = { f: 0 };
      tl.fromTo(o, { f: 0 }, { f: D * 30, duration: D, ease: "none", onUpdate: function () { var f = Math.floor(o.f), s = Math.floor(f / 30); document.getElementById("tc").textContent = "00:00:" + String(s).padStart(2, "0") + ":" + String(f % 30).padStart(2, "0"); } }, 0);
      tl.fromTo("#ph", { x: 0 }, { x: 954, duration: D, ease: "none" }, 0);
      [2.2, 4.6].forEach(function (a) {
        tl.fromTo("#cut", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.15 }, a);
        tl.to("#cut", { opacity: 0, duration: 0.15 }, a + 0.9);
        tl.fromTo("#zoom", { scale: 1 }, { scale: 1.08, duration: 0.01 }, a);
        tl.to("#zoom", { scale: 1, duration: 0.01 }, a + 2.3);
      });
      legSimples(1380);
    },
    efeitos: [{ nome: "Painel editando ao vivo", de: 0, ate: 7, prompt: "Faz o estilo Reel \"editado ao vivo\": cantos de enquadramento brancos, \"REC\" piscando em vermelho, timecode correndo (JetBrains Mono), forma de onda embaixo com cursor vermelho andando e uma etiqueta amarela \"✂ CORTE\" a cada corte, com zoom de 8% no corte." }, leg(7)],
  },
  {
    id: "anim-cartao-final", seg: "PA", dur: 7.5, titulo: "Cartão final com botão",
    desc: "Fechamento com frase-tese, @ do perfil e botão que é tocado.",
    css: `#cf{position:absolute;inset:0;background:#f5f5f7;opacity:0}#cf .tx{position:absolute;left:0;right:0;top:620px;text-align:center;color:#1d1d1f}#cf .a{font-weight:600;font-size:96px;letter-spacing:-.03em}#cf .b{font-family:Fraunces;font-style:italic;font-weight:600;font-size:130px;line-height:1.05}#cf .h{font-size:44px;color:#6e6e73;margin-top:30px}#bt{position:absolute;left:220px;top:1220px;width:640px;height:150px;border-radius:75px;background:#0071e3;color:#fff;display:grid;place-items:center;font-weight:700;font-size:56px}#dedo{position:absolute;left:660px;top:1290px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,.7);border:6px solid #fff;opacity:0}`,
    html: `<div id="cf"><div class="tx"><div class="a">Ensinar é</div><div class="b">abrir caminho.</div><div class="h">@seuperfil</div></div><div id="bt">Seguir para mais</div><div id="dedo"></div></div>`,
    js() {
      var a = D - 3.2;
      tl.fromTo("#cf", { opacity: 0 }, { opacity: 1, duration: 0.3 }, a);
      tl.fromTo("#cf .tx", { y: 40 }, { y: 0, duration: 0.4, ease: "power3.out" }, a);
      tl.fromTo("#bt", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" }, a + 0.5);
      tl.fromTo("#dedo", { opacity: 0, x: 80, y: 80 }, { opacity: 1, x: 0, y: 0, duration: 0.35 }, a + 1.2);
      tl.to("#bt", { scale: 0.94, duration: 0.08, yoyo: true, repeat: 1 }, a + 1.6);
      tl.to("#dedo", { scale: 0.85, duration: 0.08, yoyo: true, repeat: 1 }, a + 1.6);
      legSimples(1560, 3, a);
    },
    efeitos: [{ nome: "Cartão final com botão", de: 4.3, ate: 7.5, prompt: "Fecha com um cartão final: fundo claro #f5f5f7, frase-tese em Geist 600 com a segunda parte em Fraunces itálica, @ do perfil em cinza e um botão azul arredondado que é \"tocado\" por um dedo (círculo) com clique. Máximo 1,2 s depois da última palavra, no total uns 2 a 3 s." }, leg(4.3)],
  },
  {
    id: "anim-lettering", seg: "P1", dur: 7, titulo: "Lettering com ordem de leitura",
    desc: "Frase montada letra por letra: o principal grande primeiro, depois o apoio.",
    css: `#lt{position:absolute;left:0;right:0;top:980px;text-align:center}#lt .ap{font-family:Geist;font-weight:600;font-size:64px;color:#fff;opacity:0;text-shadow:0 4px 20px rgba(0,0,0,.5)}#lt .pr{font-family:Anton;font-size:230px;line-height:.95;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.45)}#lt .pr span{display:inline-block;opacity:0}#lt .ch{display:inline-block;margin-top:10px;font-family:Fraunces;font-style:italic;font-weight:600;font-size:80px;color:#FFC400;opacity:0}`,
    html: `<div id="lt"><div class="ap" id="ap">o que eu mais amo é</div><div class="pr" id="pr"></div><div class="ch" id="ch">os alunos.</div></div>`,
    js() {
      var p = document.getElementById("pr");
      "AJUDAR".split("").forEach(function (c, i) { add('<span id="lt' + i + '">' + c + "</span>", p); });
      var a = t("helping", 0, 1.2) - 0.15;
      tl.fromTo("#ap", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, a - 0.6);
      for (var i = 0; i < 6; i++) tl.fromTo("#lt" + i, { opacity: 0, y: 60, scale: 1.3 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power3.out" }, a + i * 0.05);
      tl.fromTo("#ch", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, t("students", 0, 2.4));
      tl.to("#lt", { opacity: 0, duration: 0.25 }, t("students", 0, 2.4) + 1.6);
      legSimples(1600);
    },
    efeitos: [{ nome: "Lettering com ordem de leitura", de: 0.5, ate: 4.4, prompt: "Faz um lettering com ordem de leitura: a palavra principal enorme (Anton ~230 px) montada letra por letra no tempo da fala, o apoio menor em Geist antes dela e a chamada em Fraunces itálica amarela depois. O principal é o maior e o de mais contraste; depois de completo fica pelo menos 1 s." }, leg(7)],
  },
  {
    id: "anim-impacto", seg: "PL", dur: 8, titulo: "Palavra de impacto",
    desc: "Uma palavra curta e forte explode no centro, com tremor.",
    css: `#pi{position:absolute;left:0;right:0;top:420px;text-align:center;font-family:Anton;font-size:240px;color:#fff;-webkit-text-stroke:18px #000;paint-order:stroke fill;opacity:0}`,
    html: `<div id="pi">PAIXÃO</div>`,
    js() {
      var a = t("passion", 0, 4) - 0.08;
      tl.fromTo("#pi", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.08, duration: 0.18, ease: "power3.out" }, a);
      tl.to("#pi", { scale: 1, duration: 0.12 }, a + 0.18);
      tl.fromTo("#pi", { x: 0 }, { x: 6, duration: 0.03, yoyo: true, repeat: 5 }, a + 0.3);
      tl.to("#pi", { opacity: 0, scale: 1.15, duration: 0.2 }, a + 1.6);
      tl.fromTo("#zoom", { scale: 1 }, { scale: 1.12, duration: 0.18, ease: "power3.out" }, a);
      tl.to("#zoom", { scale: 1, duration: 0.3 }, a + 1.6);
      legSimples(1560);
    },
    efeitos: [{ nome: "Palavra de impacto", de: 3.9, ate: 5.8, prompt: "Na palavra forte, faz uma palavra de impacto: Anton caixa alta ~240 px no centro da parte de cima, escala 0,6 → 1,08 → 1,0 em 0,3 s, tremor de 6 px por 3 quadros e punch-in de 12% na câmera ao mesmo tempo. Som de impacto grave." }, leg(8)],
  },
  {
    id: "anim-destaque", seg: "C2", dur: 7, titulo: "Destaque desenhado",
    desc: "Círculo e seta desenhados à mão em volta do que importa na tela, com anotação.",
    css: `#ds{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible}#dl{position:absolute;right:50px;top:110px;text-align:right;line-height:.95;font-family:Caveat;font-weight:700;font-size:70px;color:#FFE14D;transform:rotate(-6deg);opacity:0;text-shadow:0 3px 10px rgba(0,0,0,.5)}`,
    html: `<svg id="ds" viewBox="0 0 1080 1920"><path id="cc" d="M560 250 C 380 240, 300 420, 330 600 C 360 790, 560 870, 700 780 C 820 700, 830 420, 740 320 C 690 265, 610 245, 540 262" fill="none" stroke="#FFE14D" stroke-width="12" stroke-linecap="round"/><path id="ar" d="M930 300 C 880 330, 830 360, 790 400 M790 400 l 12 -42 M790 400 l 44 -6" fill="none" stroke="#FFE14D" stroke-width="12" stroke-linecap="round"/></svg><div id="dl">quem fala:<br>cientista da NASA</div>`,
    js() {
      var a = t("fleet", 0, 1.2);
      tl.fromTo("#cc", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.45, ease: "power1.inOut" }, a);
      tl.fromTo("#ar", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.3 }, a + 0.45);
      tl.fromTo("#dl", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.2 }, a + 0.6);
      tl.to("#ds,#dl", { opacity: 0, duration: 0.25 }, a + 3);
      legSimples(1640);
    },
    efeitos: [{ nome: "Destaque desenhado", de: 0.9, ate: 4.5, prompt: "Desenha um destaque à mão em volta do que importa (o que eu aponto, um detalhe, quem fala): círculo irregular e seta com traço de 12 px na cor de destaque, desenhados progressivamente em 0,4 s, mais uma anotação curta em letra de mão (Caveat). Usa um quadro do vídeo para achar o ponto. Som de rabisco." }, leg(7)],
  },
  {
    id: "anim-comentario", seg: "P5", dur: 6, titulo: "Comentário sendo digitado",
    desc: "Caixa de comentário em que a chamada é digitada letra por letra.",
    css: `#cm{position:absolute;left:70px;right:70px;top:1080px;display:flex;align-items:center;gap:22px;background:#fff;border-radius:60px;padding:22px 22px 22px 40px;box-shadow:0 20px 60px rgba(0,0,0,.35);opacity:0}#cm .tx{flex:1;font-size:50px;color:#111;font-weight:600;white-space:nowrap;overflow:hidden}#cm .tx i{display:inline-block;width:4px;height:52px;background:#0071e3;vertical-align:-8px;margin-left:4px}#cm .b{width:100px;height:100px;border-radius:50%;background:#0071e3;display:grid;place-items:center;flex:none}#av{width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,#f9a8d4,#a78bfa);flex:none}`,
    html: `<div id="cm"><div id="av"></div><div class="tx"><span id="cx"></span><i id="cur"></i></div><div class="b"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></div></div>`,
    js() {
      var txt = "Comenta AULA que eu te mando", a = 2.2, o = { n: 0 };
      tl.fromTo("#cm", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, a - 0.4);
      tl.fromTo(o, { n: 0 }, { n: txt.length, duration: txt.length * 0.05, ease: "none", onUpdate: function () { document.getElementById("cx").textContent = txt.slice(0, Math.round(o.n)); } }, a);
      tl.fromTo("#cm .b", { scale: 1 }, { scale: 1.18, duration: 0.12, yoyo: true, repeat: 3 }, a + txt.length * 0.05 + 0.1);
      tl.fromTo("#cur", { opacity: 1 }, { opacity: 0, duration: 0.3, yoyo: true, repeat: 9, ease: "steps(1)" }, a);
      legSimples(1560);
    },
    efeitos: [{ nome: "Comentário sendo digitado", de: 1.8, ate: 6, prompt: "Na chamada final, mostra uma caixa de comentário genérica (sem marca de rede social) com avatar redondo; o texto \"Comenta PALAVRA que eu te mando\" é digitado letra por letra (1 letra a cada 0,05 s) com cursor piscando, e o botão de enviar pulsa no fim. Som de teclado e um clique." }, leg(6)],
  },
  {
    id: "anim-barra", seg: "C2", dur: 7, titulo: "Barra enchendo",
    desc: "Barra arredondada que enche com o rótulo em cima.",
    css: `#bp{left:90px;right:90px;top:1060px;padding:36px 40px}#bp .r{display:flex;justify-content:space-between;font-weight:700;font-size:46px;margin-bottom:22px}#bp .r b{color:#0071e3}#bp .tr{height:46px;border-radius:23px;background:#e5e5ea;overflow:hidden}#bp .fi{height:100%;width:100%;border-radius:23px;background:linear-gradient(90deg,#34c3ff,#0071e3);transform-origin:0 50%}`,
    html: `<div class="card" id="bp"><div class="r"><span>Décadas de dados</span><b id="pc">0%</b></div><div class="tr"><div class="fi" id="fi"></div></div></div>`,
    js() {
      var a = t("decades", 0, 3.6) - 0.3, o = { p: 0 };
      tl.fromTo("#bp", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, a - 0.3);
      tl.fromTo("#fi", { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power2.inOut" }, a);
      tl.fromTo(o, { p: 0 }, { p: 100, duration: 1, ease: "power2.inOut", onUpdate: function () { document.getElementById("pc").textContent = Math.round(o.p) + "%"; } }, a);
      tl.to("#bp", { opacity: 0, duration: 0.25 }, a + 2.6);
      legSimples(1640);
    },
    efeitos: [{ nome: "Barra enchendo", de: 3, ate: 6.2, prompt: "Mostra uma barra de progresso: cartão branco com rótulo à esquerda e porcentagem à direita, barra arredondada que enche de 0 a 100% em 1 s com degradê azul, porcentagem contando junto. Som de whoosh subindo." }, leg(7)],
  },
  {
    id: "anim-grafico-barras", seg: "C3", dur: 5.8, titulo: "Gráfico de barras",
    desc: "Barras que crescem, uma em cada palavra citada.",
    css: `#gb{left:90px;right:90px;top:960px;padding:36px 40px 30px}#gb h4{font-size:40px;font-weight:700;margin-bottom:20px}#gb .bs{display:flex;align-items:flex-end;gap:40px;height:330px;border-bottom:4px solid #d1d1d6}#gb .c{flex:1;text-align:center}#gb .c i{display:block;border-radius:18px 18px 0 0;transform-origin:50% 100%}#gb .lb{display:flex;gap:40px;margin-top:14px}#gb .lb span{flex:1;text-align:center;font-size:38px;font-weight:600;color:#3a3a3c}`,
    html: `<div class="card" id="gb"><h4>Tudo está ligado</h4><div class="bs"><div class="c"><i id="g1" style="height:200px;background:#93c5fd"></i></div><div class="c"><i id="g2" style="height:270px;background:#60a5fa"></i></div><div class="c"><i id="g3" style="height:320px;background:#0071e3"></i></div></div><div class="lb"><span>Ar</span><span>Nuvens</span><span>Oceano</span></div></div>`,
    js() {
      var ts = [t("air", 0, 1), t("clouds", 0, 2), t("ocean", 0, 3)];
      tl.fromTo("#gb", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, ts[0] - 0.5);
      ts.forEach(function (a, i) { tl.fromTo("#g" + (i + 1), { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "back.out(1.4)" }, a); });
      tl.to("#gb", { opacity: 0, duration: 0.25 }, D - 0.35);
      legSimples(1640);
    },
    efeitos: [{ nome: "Gráfico de barras", de: 0.5, ate: 5.8, prompt: "Mostra um gráfico de barras simples: cartão branco com título, 3 barras arredondadas em tons de azul que crescem de baixo para cima com leve quique, cada uma na palavra que a cita, rótulos curtos embaixo. Só números que foram falados." }, leg(5.8)],
  },
  {
    id: "anim-grafico-linha", seg: "C4", dur: 7, titulo: "Gráfico de linha",
    desc: "Linha que se desenha subindo, com pontos que acendem.",
    css: `#gl{left:90px;right:90px;top:960px;padding:34px 40px}#gl h4{font-size:40px;font-weight:700;margin-bottom:10px}#gl svg{width:100%;height:340px;overflow:visible}`,
    html: `<div class="card" id="gl"><h4>Eventos extremos</h4><svg viewBox="0 0 820 340"><path d="M0 330H820" stroke="#d1d1d6" stroke-width="4"/><path id="ln" d="M10 300 L150 280 L290 290 L430 230 L570 170 L710 80 L810 30" fill="none" stroke="#e8251a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g id="dots" fill="#fff" stroke="#e8251a" stroke-width="7"><circle cx="430" cy="230" r="14"/><circle cx="570" cy="170" r="14"/><circle cx="710" cy="80" r="14"/><circle cx="810" cy="30" r="18"/></g></svg></div>`,
    js() {
      var a = t("changes", 0, 2) - 0.3;
      tl.fromTo("#gl", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, a - 0.4);
      tl.fromTo("#ln", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.4, ease: "power1.inOut" }, a);
      document.querySelectorAll("#dots circle").forEach(function (c, i) { tl.fromTo(c, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.2, ease: "back.out(3)" }, a + 0.7 + i * 0.22); });
      tl.to("#gl", { opacity: 0, duration: 0.25 }, D - 0.4);
      legSimples(1640);
    },
    efeitos: [{ nome: "Gráfico de linha", de: 1.3, ate: 7, prompt: "Mostra um gráfico de linha: cartão branco com título, linha vermelha grossa que se desenha da esquerda para a direita subindo em 1,4 s, com pontos brancos de borda vermelha que acendem em sequência. Sem eixo numérico se nenhum número foi falado." }, leg(7)],
  },
  {
    id: "anim-preco", seg: "P5", dur: 6, titulo: "Etiqueta de preço",
    desc: "Etiqueta presa por um fio que entra balançando com o preço.",
    css: `#et{position:absolute;left:620px;top:900px;width:380px;transform-origin:190px -160px;opacity:0}#et .f{position:absolute;left:188px;top:-160px;width:4px;height:170px;background:#d4d4d8}#et .c{position:relative;background:#FFC400;color:#111;border-radius:30px 30px 30px 30px;padding:40px 20px 30px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35)}#et .c:before{content:"";position:absolute;left:170px;top:16px;width:40px;height:40px;border-radius:50%;background:#111}#et small{display:block;font-weight:700;font-size:34px;margin-top:24px}#et b{display:block;font-family:Anton;font-size:120px;line-height:1}#et s{font-size:34px;color:#5b4a00}`,
    html: `<div id="et"><div class="f"></div><div class="c"><small>Preço de exemplo</small><b>R$ 97</b><s>de R$ 197</s></div></div>`,
    js() {
      var a = 1.0;
      tl.fromTo("#et", { opacity: 0, y: -500, rotation: 0 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, a);
      tl.fromTo("#et", { rotation: 12 }, { rotation: 0, duration: 1.8, ease: "elastic.out(1.2,0.3)" }, a + 0.3);
      tl.to("#et", { opacity: 0, y: -400, duration: 0.3, ease: "power2.in" }, a + 3.6);
      legSimples(1560);
    },
    efeitos: [{ nome: "Etiqueta de preço", de: 1, ate: 4.9, prompt: "Mostra uma etiqueta de preço pendurada por um fio: cartão amarelo com furo, nome do produto, preço grande em Anton e o preço antigo riscado; desce do topo e balança (elástico) até parar. Só com o preço que eu passar." }, leg(6)],
  },
  {
    id: "anim-selo", seg: "P6", dur: 6.4, titulo: "Selo de garantia",
    desc: "Selo redondo que gira e para, com o texto em volta.",
    css: `#sl{position:absolute;left:680px;top:1000px;width:320px;height:320px;opacity:0}#sl svg{width:100%;height:100%}`,
    html: `<div id="sl"><svg viewBox="0 0 320 320"><defs><path id="cr" d="M160 160 m-118 0 a118 118 0 1 1 236 0 a118 118 0 1 1 -236 0"/></defs><g id="sg"><circle cx="160" cy="160" r="152" fill="#16a34a"/><circle cx="160" cy="160" r="138" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 8"/><text font-family="Mont" font-weight="800" font-size="30" fill="#fff" letter-spacing="5"><textPath href="#cr">GARANTIA · SATISFAÇÃO · GARANTIA ·</textPath></text></g><text x="160" y="178" text-anchor="middle" font-family="Anton" font-size="96" fill="#fff">7</text><text x="160" y="222" text-anchor="middle" font-family="Mont" font-weight="800" font-size="30" fill="#fff">DIAS</text></svg></div>`,
    js() {
      var a = 1.2;
      tl.fromTo("#sl", { opacity: 0, scale: 0.3, rotation: -90 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.8)" }, a);
      tl.fromTo("#sg", { rotation: 0, transformOrigin: "160px 160px" }, { rotation: 120, duration: 4, ease: "none" }, a);
      tl.to("#sl", { opacity: 0, scale: 0.6, duration: 0.25 }, a + 4);
      legSimples(1560);
    },
    efeitos: [{ nome: "Selo de garantia", de: 1.2, ate: 5.4, prompt: "Põe um selo de garantia redondo verde: texto em volta do círculo, número de dias grande no meio, borda tracejada; entra girando de -90 graus com quique e o anel continua girando devagar. Só com a garantia que eu informar." }, leg(6.4)],
  },
];
