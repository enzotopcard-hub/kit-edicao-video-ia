import json, os, subprocess, shutil

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "segredos")
FR = json.load(open(os.path.join(BASE, "roteiro_frases.json"), encoding="utf-8"))
GAP, LEAD, TAIL = 0.3, 0.35, 0.45


def dur(i):
    p = os.path.join(BASE, "audio", "frases", i + ".wav")
    if os.path.exists(p):
        d = float(subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).decode().strip())
        return d, True
    return len(FR[i]) / 14.0, False


SCENES = {
    "s0": ["i1"],
    "s1": ["s1a", "s1b", "s1c"], "s2": ["s2a", "s2b", "s2c"], "s3": ["s3a", "s3b", "s3c"],
    "s4": ["s4a", "s4b", "s4c"], "s5": ["s5a", "s5b", "s5c"], "s6": ["s6a", "s6b", "s6c"],
    "s7": ["s7a", "s7b", "s7c"], "s8": ["f1", "f2", "f3"],
}
EXTRA = {"s8": 1.6}
st, sd, real = {}, {}, True
sdur, sstart = {}, {}
t = 0.0
for sc, ids in SCENES.items():
    cur = LEAD
    for i in ids:
        d, ok = dur(i)
        real = real and ok
        st[i], sd[i] = cur, d
        cur += d + GAP
    sdur[sc] = round(cur - GAP + TAIL + EXTRA.get(sc, 0), 2)
    sstart[sc] = round(t, 2)
    t += sdur[sc]
TOTAL = round(t, 2)
print("audio real:", real, "total:", TOTAL, sdur)


PAL = json.load(open(os.path.join(BASE, "palavras.json"), encoding="utf-8")) if os.path.exists(os.path.join(BASE, "palavras.json")) else {}


def word_at(i, w):
    """tempo (na cena) em que a palavra w comeca, pela posicao dela na frase"""
    nz = lambda s: "".join(c for c in s.lower() if c.isalnum())
    ws = PAL.get(i, [])
    alvo = [nz(x) for x in w.split()]
    for a in range(len(ws)):
        if [nz(x[0]) for x in ws[a:a + len(alvo)]] == alvo:
            return st[i] + ws[a][1] - 0.08
    print("  (estimado)", i, w)
    txt = FR[i]
    k = txt.lower().find(w.lower())
    if k < 0:
        raise SystemExit(f"palavra '{w}' nao esta em {i}")
    # 4% de folga no comeco e no fim do arquivo (silencio)
    return st[i] + sd[i] * (0.04 + 0.92 * k / len(txt)) - 0.1


import re


def fill(js, sid):
    js = re.sub(r"@(\w+)~([^@]+)@", lambda m: "%.2f" % word_at(m.group(1), m.group(2)), js)
    for i in SCENES[sid]:
        js = js.replace("@" + i + "@", "%.2f" % st[i]).replace("@d_" + i + "@", "%.2f" % sd[i])
    return js.replace("@END@", "%.2f" % sdur[sid])


CSS = """
:root{--cream:#F5EFE6;--ink:#3E4095;--deep:#2A2B6B;--green:#00A859;--lime:#ACD04A;--pale:#E3EDBE;--soft:#E4E4F2}
*{margin:0;padding:0;box-sizing:border-box}
#root{position:absolute;inset:0;background:var(--cream);font-family:Inter,sans-serif;overflow:hidden;color:var(--ink)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(62,64,149,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(62,64,149,.07) 2px,transparent 2px);background-size:60px 60px}
.hl{position:absolute;left:90px;width:900px;top:290px;font-size:84px;font-weight:800;line-height:1.05;letter-spacing:-0.025em;color:var(--ink)}
.acc{font-family:'Playfair Display',serif;font-style:italic;font-weight:700;color:var(--green);letter-spacing:-0.01em}
.card{position:absolute;background:#fff;border-radius:44px;box-shadow:0 34px 60px rgba(42,43,107,.18),0 6px 16px rgba(42,43,107,.10)}
.dk{background:var(--ink);color:#fff}
.pk{background:var(--lime);color:var(--deep)}
.gn{background:var(--green);color:#fff}
.lab{font-size:32px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.6}
.big{font-weight:800;letter-spacing:-0.03em}
.ctr{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.row{display:flex;align-items:center;justify-content:space-between}
.tag{position:absolute;left:90px;top:160px;height:84px;padding:0 40px;border-radius:42px;background:var(--ink);color:var(--lime);font-size:36px;font-weight:800;letter-spacing:.1em;display:flex;align-items:center}
.logo{position:absolute;left:860px;top:132px;width:130px;height:130px}
.dots{position:absolute;left:0;width:1080px;top:1690px;display:flex;justify-content:center;gap:22px}
.dots i{width:26px;height:26px;border-radius:13px;background:rgba(62,64,149,.18)}
.dots i.on{background:var(--ink)}
.dots i.cur{width:78px;background:var(--green)}
.q{width:76px;height:76px;border-radius:38px;background:var(--soft);color:var(--ink);font-size:48px;font-weight:800;display:flex;align-items:center;justify-content:center}
.num{width:96px;height:96px;border-radius:48px;font-size:50px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none}
"""


def CHECK(col="#00A859", size=76, stroke="#fff"):
    return (f'<svg viewBox="0 0 64 64" width="{size}" height="{size}"><circle cx="32" cy="32" r="30" fill="{col}"/>'
            f'<path d="M18 33l10 10 19-21" fill="none" stroke="{stroke}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def XIS(col="#B9B9C9", size=76):
    return (f'<svg viewBox="0 0 64 64" width="{size}" height="{size}"><circle cx="32" cy="32" r="30" fill="{col}"/>'
            f'<path d="M21 21l22 22M43 21L21 43" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>')


def chrome(n):
    dots = "".join('<i class="%s"></i>' % ("cur" if k == n else "on" if k < n else "") for k in range(1, 8))
    return (f'<div class="tag" id="tag">SEGREDO {n}</div><img class="logo" src="assets/logo.png">'
            f'<div class="dots">{dots}</div>')


def scene(sid, body, js, css=""):
    return f"""<template>
<style>{CSS}{css}</style>
<div id="root" data-composition-id="{sid}" data-width="1080" data-height="1920">
<div class="grid"></div>
{body}
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
const IN=(sel,at,v={{}})=>tl.fromTo(sel,{{opacity:0,y:50,scale:.96}},Object.assign({{opacity:1,y:0,scale:1,duration:.7,ease:'power3.out'}},v),at);
const POP=(sel,at,v={{}})=>tl.fromTo(sel,{{opacity:0,scale:.4}},Object.assign({{opacity:1,scale:1,duration:.45,ease:'back.out(2.2)'}},v),at);
const OUT=(sel,at,v={{}})=>tl.to(sel,Object.assign({{opacity:0,y:-30,duration:.4,ease:'power2.in'}},v),at);
const HEAD=()=>{{tl.fromTo('#tag',{{opacity:0,x:-40}},{{opacity:1,x:0,duration:.5,ease:'power3.out'}},0.05);tl.fromTo('.hl',{{opacity:0,y:50}},{{opacity:1,y:0,duration:.7,ease:'power3.out'}},0.2);}};
{js}
tl.fromTo(".grid",{{backgroundPosition:"0px 0px"}},{{backgroundPosition:"0px -180px",duration:30,ease:"none"}},0);
window.__timelines["{sid}"] = tl;
</script>
</template>"""


# ---------------------------------------------------------------- S0 abertura
tiles = "".join(
    f'<div class="card ctr n7 {"gn" if k == 7 else "dk"}" style="left:{95 + (k - 1) * 130}px;top:1190px;width:110px;height:140px;border-radius:30px"><div class="big" style="font-size:72px">{k}</div></div>'
    for k in range(1, 8))
s0_body = f"""<img id="lg" src="assets/logo.png" style="position:absolute;left:370px;top:220px;width:340px;height:340px">
<div class="hl" id="h0" style="top:640px;text-align:center;font-size:92px">Os <span style="color:var(--green)">7 segredos</span> do crediário próprio que <span class="acc">dá lucro</span></div>
{tiles}"""
s0_js = """
tl.fromTo('#lg',{opacity:1,scale:.85,y:20},{opacity:1,scale:1,y:0,duration:.8,ease:'back.out(1.6)'},0.05);
tl.fromTo('#h0',{opacity:0,y:60},{opacity:1,y:0,duration:.8,ease:'power3.out'},@i1~separei@);
tl.fromTo('.n7',{opacity:0,y:70,scale:.7},{opacity:1,y:0,scale:1,duration:.45,stagger:.13,ease:'back.out(1.8)'},@i1~sete@);
tl.to('.n7',{y:-16,duration:.35,stagger:.07,yoyo:true,repeat:1,ease:'sine.inOut'},@i1~lucro@);
"""

# ---------------------------------------------------------------- S1 crediario nao e fiado
ROWS1 = ["A receber", "Dívida antiga", "Inadimplência"]
fi = "".join(f'<div class="row" style="height:108px;border-top:2px solid #ECEAF3"><div style="font-size:46px;font-weight:700">{r}</div><div class="q" id="q{k}">?</div></div>' for k, r in enumerate(ROWS1, 1))
cr = "".join(f'<div class="row" style="height:108px;border-top:2px solid rgba(255,255,255,.16)"><div style="font-size:46px;font-weight:700">{r}</div><div id="k{k}" style="height:76px">{CHECK()}</div></div>' for k, r in enumerate(ROWS1, 1))
s1_body = chrome(1) + f"""<div class="hl">Crediário não é <span class="acc">fiado</span></div>
<div class="card" id="fi" style="left:90px;top:560px;width:900px;height:450px;padding:36px 50px"><div class="lab" style="height:66px">Fiado</div>{fi}</div>
<div class="card dk" id="cr" style="left:90px;top:1050px;width:900px;height:570px;padding:36px 50px"><div class="lab" style="height:66px;color:var(--lime);opacity:1">Crediário</div>{cr}
<div class="pk ctr" id="clk" style="position:absolute;left:50px;right:50px;bottom:36px;height:96px;border-radius:48px"><div class="big" style="font-size:44px">em 2 ou 3 cliques</div></div></div>"""
s1_js = """
HEAD();
IN('#fi',@s1b@);
POP('#q1',@s1b~receber@); POP('#q2',@s1b~antiga@); POP('#q3',@s1b~inadimplência@);
tl.to('#fi',{opacity:.45,duration:.5},@s1c@);
IN('#cr',@s1c@,{ease:'back.out(1.3)'});
POP('#k1',@s1c~tudo@); POP('#k2',@s1c~tudo@+0.3); POP('#k3',@s1c~tudo@+0.6);
POP('#clk',@s1c~dois@,{ease:'back.out(1.6)'});
"""

# ---------------------------------------------------------------- S2 inadimplencia comeca no balcao
pg = "".join(f'<div class="pg" id="pg{k}" style="height:84px">{CHECK(size=84)}</div>' for k in range(1, 7))
s2_body = chrome(2) + f"""<div class="hl">A inadimplência começa <span class="acc">no balcão</span></div>
<div class="card" id="cli" style="left:90px;top:660px;width:900px;height:500px;padding:40px 50px">
<div class="lab">Limite do cliente definido por</div>
<div class="row" id="hist" style="margin-top:30px;height:120px;border-radius:60px;background:var(--soft);padding:0 22px 0 44px"><div class="big" style="font-size:46px">Histórico de pagamento</div><div id="hk" style="height:76px">{CHECK()}</div></div>
<div class="row" id="ami" style="margin-top:24px;height:120px;border-radius:60px;background:var(--soft);padding:0 22px 0 44px"><div class="big" id="amit" style="font-size:46px;position:relative">Amizade<div id="risco" style="position:absolute;left:-8px;top:50%;height:6px;width:0;background:var(--ink);border-radius:3px"></div></div><div id="ax" style="height:76px">{XIS()}</div></div>
<div class="row" style="margin-top:34px;padding:0 20px">{pg}</div>
</div>
<div class="card dk ctr" id="lc" style="left:90px;top:1200px;width:900px;height:200px"><div class="big" style="font-size:60px;line-height:1.1">Limite certo<br><span style="color:var(--lime)">para o cliente certo</span></div></div>
<div class="card gn ctr" id="ev" style="left:90px;top:1440px;width:900px;height:170px;border-radius:60px"><div class="big" style="font-size:46px;line-height:1.1">Dívida evitada antes de nascer</div></div>"""
s2_js = """
HEAD();
IN('#cli',@s2b@);
tl.fromTo('#hist',{opacity:0,x:-40},{opacity:1,x:0,duration:.5},@s2b~limite@);
POP('#hk',@s2b~histórico@+0.4);
tl.fromTo('.pg',{opacity:0,scale:.3},{opacity:1,scale:1,duration:.35,stagger:.12,ease:'back.out(2)'},@s2b~histórico@+0.5);
tl.to('#hist',{backgroundColor:'#E3EDBE',duration:.4},@s2b~histórico@+0.4);
tl.fromTo('#ami',{opacity:0,x:-40},{opacity:1,x:0,duration:.5},@s2b~e não@);
POP('#ax',@s2b~amizade@);
tl.to('#risco',{width:'108%',duration:.4,ease:'power2.out'},@s2b~amizade@);
tl.to('#ami',{opacity:.5,duration:.4},@s2b~amizade@+0.4);
IN('#lc',@s2c@,{ease:'back.out(1.4)'});
IN('#ev',@s2c~evita@,{ease:'back.out(1.6)'});
"""

# ---------------------------------------------------------------- S3 cobranca com dia e regra
STEPS = [("Lembrete", "antes do vencimento"), ("Aviso", "no atraso"), ("Boleto", "pronto")]
stp = "".join(
    f'<div class="card" id="st{k}" style="left:90px;top:{560 + (k - 1) * 205}px;width:900px;height:180px;display:flex;align-items:center;padding:0 44px;gap:36px">'
    f'<div class="num {"gn" if k == 3 else "dk"}">{k}</div><div><div class="big" style="font-size:58px;line-height:1.05">{a}</div><div style="font-size:36px;font-weight:600;opacity:.7">{b}</div></div></div>'
    for k, (a, b) in enumerate(STEPS, 1))
s3_body = chrome(3) + f"""<div class="hl">Cobrança com <span class="acc">dia e regra</span></div>
{stp}
<div class="card dk" id="res" style="left:90px;top:1190px;width:900px;height:420px;padding:40px 50px">
<div class="lab" style="color:var(--lime);opacity:1">Quem cobra com método</div>
<div id="r1"><div class="big" style="font-size:46px;margin-top:26px">Recebe mais</div>
<div style="margin-top:12px;height:40px;border-radius:20px;background:rgba(255,255,255,.16)"><div id="b1" style="width:30%;height:100%;border-radius:20px;background:var(--green)"></div></div></div>
<div id="r2"><div class="big" style="font-size:46px;margin-top:30px">Desgasta menos o cliente</div>
<div style="margin-top:12px;height:40px;border-radius:20px;background:rgba(255,255,255,.16)"><div id="b2" style="width:85%;height:100%;border-radius:20px;background:var(--lime)"></div></div></div>
</div>"""
s3_js = """
HEAD();
IN('#st1',@s3b@,{ease:'back.out(1.4)'}); IN('#st2',@s3b~aviso@,{ease:'back.out(1.4)'}); IN('#st3',@s3b~e boleto@,{ease:'back.out(1.4)'});
IN('#res',@s3c@);
tl.fromTo('#r1',{opacity:0},{opacity:1,duration:.4},@s3c~recebe@);
tl.to('#b1',{width:'94%',duration:1.1,ease:'power2.out'},@s3c~recebe@);
tl.fromTo('#r2',{opacity:0},{opacity:1,duration:.4},@s3c~e desgasta@);
tl.to('#b2',{width:'24%',duration:1.1,ease:'power2.inOut'},@s3c~e desgasta@+0.2);
"""

# ---------------------------------------------------------------- S4 divida antiga ainda e dinheiro
lines = "".join(f'<div style="height:58px;border-bottom:3px solid #D9CFA8;display:flex;align-items:center;gap:30px"><div style="height:16px;width:{w}px;border-radius:8px;background:#B8AE8A"></div><div style="margin-left:auto;height:16px;width:{v}px;border-radius:8px;background:#B8AE8A"></div></div>'
                for w, v in [(330, 120), (270, 90), (380, 140), (300, 110), (350, 100)])
s4_body = chrome(4) + f"""<div class="hl">Dívida antiga ainda é <span class="acc">dinheiro</span></div>
<div class="card" id="cad" style="left:90px;top:660px;width:900px;height:470px;background:#FBF4D9;padding:36px 50px 36px 90px">
<div style="position:absolute;left:58px;top:0;bottom:0;width:4px;background:#E7A9A0"></div>
<div class="lab" style="color:#6B6238;opacity:1">Caderno de anos atrás</div>{lines}
<div class="gn ctr" id="selo" style="position:absolute;right:50px;bottom:50px;width:390px;height:130px;border-radius:26px;border:6px solid #fff;transform:rotate(-8deg)"><div class="big" style="font-size:54px;letter-spacing:.02em">TEM VALOR</div></div>
</div>
<div class="card dk ctr" id="ren" style="left:90px;top:1170px;width:900px;height:160px;border-radius:60px"><div class="big" style="font-size:54px">Renegociação organizada</div></div>
<div class="card gn ctr" id="cx" style="left:90px;top:1370px;width:435px;height:250px"><div style="font-size:34px;font-weight:700;opacity:.9">O dinheiro</div><div class="big" style="font-size:52px;line-height:1.05">volta para<br>o caixa</div></div>
<div class="card pk ctr" id="vc" style="left:555px;top:1370px;width:435px;height:250px"><div style="font-size:34px;font-weight:700;opacity:.9">O cliente</div><div class="big" style="font-size:52px;line-height:1.05">volta a<br>comprar</div></div>"""
s4_js = """
HEAD();
IN('#cad',@s4b@);
tl.fromTo('#selo',{opacity:0,scale:2.2,rotation:-20},{opacity:1,scale:1,rotation:-8,duration:.4,ease:'power3.in'},@s4b~valor@-0.2);
IN('#ren',@s4c@,{ease:'back.out(1.4)'});
IN('#cx',@s4c~parte@+0.3,{ease:'back.out(1.5)'});
IN('#vc',@s4c~e o cliente@+0.2,{ease:'back.out(1.5)'});
"""

# ---------------------------------------------------------------- S5 cartao com a sua marca fideliza
s5_body = chrome(5) + f"""<div class="hl">Cartão com a sua marca <span class="acc">fideliza</span></div>
<div id="bc" style="position:absolute;left:150px;top:680px;width:780px;height:480px;border-radius:44px;background:linear-gradient(135deg,#4B4DB0 0%,#2A2B6B 70%);box-shadow:0 44px 70px rgba(42,43,107,.35),0 8px 18px rgba(42,43,107,.2);color:#fff;overflow:hidden">
<div style="position:absolute;right:-110px;top:-110px;width:380px;height:380px;border-radius:190px;background:rgba(172,208,74,.22)"></div>
<div style="position:absolute;left:54px;top:50px;font-size:30px;font-weight:700;letter-spacing:.12em;opacity:.8">CARTÃO DA</div>
<div class="big" style="position:absolute;left:54px;top:92px;font-size:84px;color:var(--lime)">SUA LOJA</div>
<div style="position:absolute;left:54px;top:240px;width:120px;height:90px;border-radius:16px;background:linear-gradient(135deg,#F2D98A,#C9A64B)"></div>
<div style="position:absolute;left:54px;bottom:50px;font-size:44px;font-weight:600;letter-spacing:.16em;opacity:.85">•••• •••• •••• ••••</div>
</div>
<div class="card pk ctr" id="lem" style="left:90px;top:1220px;width:900px;height:130px;border-radius:65px"><div class="big" style="font-size:50px">Lembra de você primeiro</div></div>
<div class="card gn ctr" id="voce" style="left:90px;top:1390px;width:435px;height:230px;gap:8px">{CHECK(col="#fff", stroke="#00A859", size=84)}<div class="big" style="font-size:44px;line-height:1.05">Compra com você</div></div>
<div class="card ctr" id="conc" style="left:555px;top:1390px;width:435px;height:230px;gap:8px">{XIS(size=84)}<div class="big" style="font-size:44px;line-height:1.05;color:#8C8CA6">No concorrente</div></div>"""
s5_js = """
HEAD();
tl.fromTo('#bc',{opacity:0,y:160,rotation:-10,scale:.8},{opacity:1,y:0,rotation:-4,scale:1,duration:1.0,ease:'power3.out'},@s5a~cartão@);
tl.to('#bc',{y:-16,rotation:-2,duration:2.4,ease:'sine.inOut',yoyo:true,repeat:5},@s5a~cartão@+1.1);
IN('#lem',@s5b~lembra@,{ease:'back.out(1.5)'});
IN('#voce',@s5c~comprar@,{ease:'back.out(1.5)'});
IN('#conc',@s5c~não no@,{ease:'back.out(1.5)'});
tl.to('#conc',{opacity:.55,duration:.4},@s5c~não no@+0.9);
"""

# ---------------------------------------------------------------- S6 bom pagador merece limite maior
pk6 = "".join(f'<div class="p6" style="height:92px">{CHECK(size=92)}</div>' for k in range(6))
bars = "".join(f'<div class="tb" style="width:70px;height:{h}px;border-radius:14px 14px 0 0;background:{"var(--lime)" if k == 3 else "rgba(255,255,255,.45)"};transform-origin:50% 100%"></div>' for k, h in enumerate([50, 78, 106, 140]))
s6_body = chrome(6) + f"""<div class="hl">Bom pagador merece <span class="acc">limite maior</span></div>
<div class="card" id="pay" style="left:90px;top:660px;width:900px;height:250px;padding:36px 50px"><div class="lab">Paga em dia</div><div class="row" style="margin-top:30px">{pk6}</div></div>
<div class="card" id="lim" style="left:90px;top:950px;width:900px;height:270px;padding:36px 50px">
<div class="row"><div class="lab">Limite disponível</div><div class="gn ctr" id="up" style="height:70px;padding:0 34px;border-radius:35px"><div class="big" style="font-size:34px">LIMITE MAIOR</div></div></div>
<div style="margin-top:44px;height:64px;border-radius:32px;background:var(--soft)"><div id="lb" style="width:34%;height:100%;border-radius:32px;background:var(--green)"></div></div></div>
<div class="card pk ctr" id="cm" style="left:90px;top:1260px;width:900px;height:130px;border-radius:65px"><div class="big" style="font-size:48px">Compra mais em cada visita</div></div>
<div class="card dk" id="tk" style="left:90px;top:1430px;width:900px;height:190px;padding:0 50px;display:flex;align-items:center;justify-content:space-between"><div><div class="lab" style="color:var(--lime);opacity:1">Aumenta o</div><div class="big" style="font-size:66px;line-height:1.05">Ticket médio</div></div><div style="display:flex;align-items:flex-end;gap:16px;height:140px">{bars}</div></div>"""
s6_js = """
HEAD();
IN('#pay',@s6a~pagador@);
tl.fromTo('.p6',{opacity:0,scale:.3},{opacity:1,scale:1,duration:.35,stagger:.14,ease:'back.out(2)'},@s6a~pagador@+0.3);
IN('#lim',@s6a~limite@);
tl.to('#lb',{width:'92%',duration:1.3,ease:'power2.out'},@s6a~limite@+0.5);
POP('#up',@s6a~maior@+0.2);
IN('#cm',@s6b~compra mais@,{ease:'back.out(1.5)'});
IN('#tk',@s6c@,{ease:'back.out(1.3)'});
tl.fromTo('.tb',{scaleY:0},{scaleY:1,duration:.5,stagger:.16,ease:'back.out(1.6)'},@s6c~aumenta@-0.3);
"""

# ---------------------------------------------------------------- S7 carteira de clientes e um ativo
I_P = '<svg viewBox="0 0 64 64" width="96" height="96"><circle cx="32" cy="22" r="13" fill="#3E4095"/><path d="M8 60c0-14 11-22 24-22s24 8 24 22z" fill="#3E4095"/></svg>'
I_M = '<svg viewBox="0 0 64 64" width="96" height="96"><circle cx="32" cy="32" r="29" fill="#3E4095"/><text x="32" y="43" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="28" fill="#fff">R$</text></svg>'
QS = [("Quem<br>compra", I_P), ("Quanto<br>gasta", I_M), ("Como<br>paga", CHECK(col="#3E4095", size=96))]
qs = "".join(f'<div class="card ctr" id="qc{k}" style="left:{90 + (k - 1) * 310}px;top:660px;width:280px;height:330px;gap:18px">{ic}<div class="big" style="font-size:46px;line-height:1.05">{tx}</div></div>' for k, (tx, ic) in enumerate(QS, 1))
s7_body = chrome(7) + f"""<div class="hl">Sua carteira de clientes é <span class="acc">um ativo</span></div>
{qs}
<div class="card pk ctr" id="camp" style="left:90px;top:1030px;width:900px;height:260px"><div class="big" style="font-size:64px;line-height:1.05">Campanhas e ofertas</div><div style="font-size:38px;font-weight:700;margin-top:10px">para seus melhores clientes</div></div>
<div class="card dk ctr" id="rec" style="left:90px;top:1330px;width:900px;height:290px"><div style="font-size:40px;font-weight:700;opacity:.9">Carteira organizada vira</div><div class="big" id="rn" style="font-size:104px;line-height:1.05;color:var(--lime)">receita nova</div></div>"""
s7_js = """
HEAD();
IN('#qc1',@s7b~quem compra@,{ease:'back.out(1.5)'}); IN('#qc2',@s7b~quanto@,{ease:'back.out(1.5)'}); IN('#qc3',@s7b~e como@,{ease:'back.out(1.5)'});
IN('#camp',@s7b~campanhas@,{ease:'back.out(1.4)'});
IN('#rec',@s7c@,{ease:'back.out(1.3)'});
tl.fromTo('#rn',{scale:.7,opacity:0},{scale:1,opacity:1,duration:.5,ease:'back.out(2)'},@s7c~receita@);
"""

# ---------------------------------------------------------------- S8 fechamento
TIT = ["Crediário não é fiado", "A inadimplência começa no balcão", "Cobrança com dia e regra", "Dívida antiga ainda é dinheiro",
       "Cartão com a sua marca fideliza", "Bom pagador merece limite maior", "Sua carteira de clientes é um ativo"]
lst = "".join(
    f'<div class="card li" style="left:90px;top:{560 + k * 150}px;width:900px;height:126px;border-radius:63px;display:flex;align-items:center;padding:0 18px;gap:26px">'
    f'<div class="num dk" style="width:90px;height:90px;font-size:46px">{k + 1}</div><div class="big" style="font-size:40px">{tx}</div></div>'
    for k, tx in enumerate(TIT))
s8_body = f"""<img class="logo" id="lgs" src="assets/logo.png">
<div class="hl" id="h8a" style="top:250px">Vender no crediário é um <span class="acc">ótimo negócio</span></div>
<div class="card dk ctr" id="adm" style="left:90px;top:760px;width:900px;height:170px;border-radius:60px"><div class="big" style="font-size:50px">desde que <span style="color:var(--lime)">bem administrado</span></div></div>
<div class="hl" id="h8b" style="top:250px;opacity:0;font-size:76px">Como aplicar cada ponto <span class="acc">na sua loja</span></div>
{lst}
<img id="lgf" src="assets/logo.png" style="position:absolute;left:310px;top:330px;width:460px;height:460px;opacity:0">
<div id="pl" style="position:absolute;left:90px;width:900px;top:850px;text-align:center;opacity:0"><div class="big" style="font-size:64px">Cartão Topcard</div><div class="acc" style="font-size:120px;line-height:1.05">Private Label</div></div>
<div class="card gn ctr" id="ate" style="left:240px;top:1250px;width:600px;height:190px;border-radius:95px;opacity:0"><div class="big" style="font-size:96px">Até lá!</div></div>"""
s8_js = """
tl.fromTo('#lgs',{opacity:0},{opacity:1,duration:.4},0.05);
tl.fromTo('#h8a',{opacity:0,y:50},{opacity:1,y:0,duration:.7,ease:'power3.out'},@f1~vender@-0.2);
IN('#adm',@f1~desde@,{ease:'back.out(1.5)'});
OUT('#h8a',@f2@-0.15); OUT('#adm',@f2@-0.1);
tl.fromTo('#h8b',{opacity:0,y:50},{opacity:1,y:0,duration:.7,ease:'power3.out'},@f2@+0.3);
tl.fromTo('.li',{opacity:0,x:-80},{opacity:1,x:0,duration:.5,stagger:.2,ease:'power3.out'},@f2~como aplicar@);
const z=@f2~com o cartão@;
tl.to(['.li','#h8b','#lgs'],{opacity:0,y:-40,duration:.4,stagger:.02,ease:'power2.in'},z-0.3);
tl.fromTo('#lgf',{opacity:0,scale:.6,y:60},{opacity:1,scale:1,y:0,duration:.8,ease:'back.out(1.6)'},z+0.1);
tl.fromTo('#pl',{opacity:0,y:50},{opacity:1,y:0,duration:.7,ease:'power3.out'},@f2~topcard@);
tl.fromTo('#ate',{opacity:0,scale:.5},{opacity:1,scale:1,duration:.5,ease:'back.out(2)'},@f3@);
tl.to('#lgf',{y:-14,duration:1.6,ease:'sine.inOut',yoyo:true,repeat:1},@f3@+0.3);
"""

parts = {"s0": (s0_body, s0_js), "s1": (s1_body, s1_js), "s2": (s2_body, s2_js), "s3": (s3_body, s3_js),
         "s4": (s4_body, s4_js), "s5": (s5_body, s5_js), "s6": (s6_body, s6_js), "s7": (s7_body, s7_js),
         "s8": (s8_body, s8_js)}
os.makedirs(os.path.join(OUT, "compositions"), exist_ok=True)
os.makedirs(os.path.join(OUT, "assets", "audio"), exist_ok=True)
shutil.copy(os.path.join(BASE, "ref", "logo-topcard.png"), os.path.join(OUT, "assets", "logo.png"))
for sid, (b, j) in parts.items():
    open(os.path.join(OUT, "compositions", sid + ".html"), "w", encoding="utf-8").write(scene(sid, b, fill(j, sid)))

hosts, auds = "", ""
for sid in parts:
    hosts += f'<div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{sstart[sid]}" data-duration="{sdur[sid]}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>\n'
k = 10
for sid, ids in SCENES.items():
    for i in ids:
        src = os.path.join(BASE, "audio", "frases", i + ".wav")
        if os.path.exists(src):
            shutil.copy(src, os.path.join(OUT, "assets", "audio", i + ".wav"))
            auds += f'<audio id="a_{i}" src="assets/audio/{i}.wav" data-start="{round(sstart[sid] + st[i], 2)}" data-duration="{round(sd[i], 2)}" data-track-index="{k}" data-volume="1"></audio>\n'
            k += 1
if os.path.exists(os.path.join(OUT, "assets", "musica.wav")):
    auds += f'<audio id="music" src="assets/musica.wav" data-start="0" data-duration="{TOTAL}" data-track-index="60" data-volume="0.2" data-fade-in="1.5" data-fade-out="3"></audio>\n'

index = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>*{{margin:0;padding:0}}html,body{{margin:0;width:1080px;height:1920px;overflow:hidden;background:#F5EFE6}}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
{hosts}{auds}</div>
<script>
window.__timelines = window.__timelines || {{}};
const tl = gsap.timeline({{ paused: true }});
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body>
</html>"""
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(index)
for f in ("hyperframes.json", "package.json"):
    if not os.path.exists(os.path.join(OUT, f)):
        shutil.copy(os.path.join(BASE, "..", "magabi", "clube", f), os.path.join(OUT, f))
if not os.path.exists(os.path.join(OUT, "meta.json")):
    json.dump({"id": "segredos", "name": "segredos"}, open(os.path.join(OUT, "meta.json"), "w"))
open(os.path.join(BASE, "tempos.json"), "w").write(json.dumps({"total": TOTAL, "sstart": sstart, "sdur": sdur}))
print("built")
