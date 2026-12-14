import json, os, re, subprocess, shutil, glob

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "clube")
FR = json.load(open(os.path.join(BASE, "roteiro_frases.json"), encoding="utf-8"))
GAP, LEAD, TAIL = 0.2, 0.3, 0.4
ATEMPO = float(os.environ.get("ATEMPO", "1.0"))

def dur(i):
    p = os.path.join(BASE, os.environ.get("AUDIODIR", "audio/frases"), i + ".wav")
    if os.path.exists(p):
        d = float(subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).decode().strip())
        return d / ATEMPO, True
    return len(FR[i]) / 14.0, False

SCENES = {
    "s1": ["c1a"], "s2": ["c2a", "c2b"], "s3": ["c3a", "c3b"], "s4": ["c4a", "c4b"],
    "s5": ["c5a", "c5b"], "s6": ["c6a", "c6b", "c6c"], "s7": ["c7a", "c7b", "c7c", "c7d", "c7e"],
}
EXTRA = {"s1": 0.3, "s7": 0.5}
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
sdur["s8"], sstart["s8"] = 4.0, round(t, 2)
TOTAL = round(t + 4.0, 2)
print("audio real:", real, "total:", TOTAL, sdur)

# ---------------------------------------------------------------- shared CSS / helpers
CSS = """
:root{--cream:#F5EFE6;--wine:#4A1F3D;--rose:#F48FC0;--rose2:#D9559A;--ink:#2B1226;--green:#2FB67A}
*{margin:0;padding:0;box-sizing:border-box}
#root{position:absolute;inset:0;background:var(--cream);font-family:Inter,sans-serif;overflow:hidden;color:var(--wine)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(74,31,61,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(74,31,61,.07) 2px,transparent 2px);background-size:60px 60px}
.hl{position:absolute;left:90px;width:900px;top:190px;font-size:88px;font-weight:800;line-height:1.04;letter-spacing:-0.025em;color:var(--wine)}
.acc{font-family:'Playfair Display',serif;font-style:italic;font-weight:700;color:var(--rose2);letter-spacing:-0.01em}
.card{position:absolute;background:#fff;border-radius:44px;box-shadow:0 34px 60px rgba(74,31,61,.18),0 6px 16px rgba(74,31,61,.10)}
.dk{background:var(--wine);color:var(--rose)}
.pk{background:var(--rose);color:var(--wine)}
.gn{background:var(--green);color:#fff}
.lab{font-size:34px;font-weight:600;opacity:.65}
.big{font-weight:800;letter-spacing:-0.03em}
.ctr{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
img.cardimg{position:absolute;border-radius:44px;box-shadow:0 40px 70px rgba(74,31,61,.30),0 8px 18px rgba(74,31,61,.18)}
"""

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
const OUT=(sel,at,v={{}})=>tl.to(sel,Object.assign({{opacity:0,y:-30,duration:.4,ease:'power2.in'}},v),at);
{js}
tl.fromTo(".grid",{{backgroundPosition:"0px 0px"}},{{backgroundPosition:"0px -180px",duration:30,ease:"none"}},0);
window.__timelines["{sid}"] = tl;
</script>
</template>"""

def fill(js, sid):
    for i in SCENES[sid]:
        js = js.replace("@" + i + "@", "%.2f" % st[i]).replace("@d_" + i + "@", "%.2f" % sd[i])
    js = js.replace("@END@", "%.2f" % sdur[sid])
    return js

MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"]
BAG = '<svg viewBox="0 0 64 64" width="86" height="86"><path d="M14 22h36l-3 34H17z" fill="#4A1F3D"/><path d="M23 22v-4a9 9 0 0 1 18 0v4" fill="none" stroke="#4A1F3D" stroke-width="5" stroke-linecap="round"/></svg>'
CHECK = '<svg viewBox="0 0 64 64" width="70" height="70"><circle cx="32" cy="32" r="30" fill="%s"/><path d="M18 33l10 10 19-21" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>'

# ---------------------------------------------------------------- S1
tiles = ""
for k in range(12):
    r, c = divmod(k, 3)
    x, y = 90 + c * 320, 560 + r * 260
    tiles += f'<div class="card ctr mo" id="m{k+1}" style="left:{x}px;top:{y}px;width:290px;height:230px;border-radius:36px"><div class="lab" style="font-size:40px;opacity:.55">{MONTHS[k]}</div><div class="bag" style="opacity:0;height:90px">{BAG}</div></div>'
s1_body = f"""<div class="hl" id="h1a">Cliente que compra <span class="acc">de vez em quando</span></div>
<div class="hl" id="h1b" style="opacity:0">Mulheres que voltam <span class="acc">o ano inteiro</span></div>{tiles}"""
s1_js = """
tl.fromTo('#h1a',{y:40,opacity:1},{y:0,duration:.7,ease:'power3.out'},0);
tl.fromTo('.mo',{opacity:0,y:60,scale:.9},{opacity:1,y:0,scale:1,duration:.5,stagger:.07,ease:'back.out(1.4)'},0.7);
const lit=(n,at,col)=>{tl.to('#m'+n,{backgroundColor:col||'#F48FC0',duration:.4},at);tl.to('#m'+n+' .bag',{opacity:1,duration:.4},at);tl.to('#m'+n+' .lab',{opacity:1,duration:.3},at);};
const d=@d_c1a@, s=@c1a@;
lit(1,s+d*0.15); lit(5,s+d*0.30); lit(10,s+d*0.45);
tl.to('#h1a',{opacity:0,y:-30,duration:.4,ease:'power2.in'},s+d*0.62);
tl.fromTo('#h1b',{opacity:0,y:50},{opacity:1,y:0,duration:.7,ease:'power3.out'},s+d*0.66);
for(let k=1;k<=12;k++){ if([1,5,10].indexOf(k)<0) lit(k,s+d*0.68+k*0.12); }
"""

# ---------------------------------------------------------------- S2
s2_body = """<div class="hl" id="h2">Apresentamos o <span class="acc">Clube Magabi</span></div>
<img class="cardimg" id="cimg" src="assets/cartao.png" style="left:90px;top:560px;width:900px;height:631px">
<div class="card pk ctr" id="p1" style="left:90px;top:1300px;width:900px;height:130px;border-radius:65px"><div class="big" style="font-size:50px">Compras programadas</div></div>
<div class="card dk ctr" id="p2" style="left:90px;top:1450px;width:900px;height:130px;border-radius:65px"><div class="big" style="font-size:50px">Fidelização que as clientes amam</div></div>"""
s2_js = """
IN('#h2',0.2);
tl.fromTo('#cimg',{opacity:0,y:140,rotation:-7,scale:.8},{opacity:1,y:0,rotation:-3,scale:1,duration:1.1,ease:'power3.out'},0.5);
tl.to('#cimg',{y:-18,rotation:-1.5,duration:2.6,ease:'sine.inOut',yoyo:true,repeat:2},1.8);
IN('#p1',@c2b@+0.2,{ease:'back.out(1.5)'}); IN('#p2',@c2b@+2.6,{ease:'back.out(1.5)'});
"""

# ---------------------------------------------------------------- S3
par = ""
for k in range(12):
    r, c = divmod(k, 4)
    x, y = 90 + c * 230, 900 + r * 150
    par += f'<div class="card ctr pa" id="pa{k+1}" style="left:{x}px;top:{y}px;width:210px;height:130px;border-radius:30px"><div style="font-size:28px;font-weight:600;opacity:.7">Parcela {k+1}</div><div class="big" style="font-size:40px">R$ 100</div></div>'
s3_body = f"""<div class="hl" id="h3">Ela escolhe <span class="acc">quanto pagar por mês</span></div>
<div class="card ctr" id="plan" style="left:90px;top:540px;width:900px;height:310px"><div class="lab">Plano mensal da cliente</div><div class="big" style="font-size:150px;line-height:1.05;color:#D9559A">R$ 100</div><div class="lab">por mês, durante 12 meses</div></div>
{par}
<div class="card dk" id="top" style="left:90px;top:1400px;width:900px;height:210px"><img src="assets/cartao.png" style="position:absolute;left:34px;top:34px;width:210px;height:147px;border-radius:18px"><div style="position:absolute;left:280px;top:28px;right:30px"><div style="font-size:30px;opacity:.8">Registro e controle</div><div class="big" style="font-size:58px;color:#fff;line-height:1.05">TOPCARD</div><div style="font-size:30px;opacity:.9">12 parcelas no Cartão Magabi</div></div></div>"""
s3_js = """
IN('#h3',0.2);
IN('#plan',@c3a@+0.3,{ease:'back.out(1.3)'});
tl.fromTo('.pa',{opacity:0,y:50,scale:.85},{opacity:1,y:0,scale:1,duration:.45,stagger:.28,ease:'back.out(1.5)'},@c3b@);
tl.to('.pa',{backgroundColor:'#F48FC0',duration:.25,stagger:.08},@c3b@+3.6);
IN('#top',@c3b@+3.4,{ease:'back.out(1.3)'});
"""

# ---------------------------------------------------------------- S4
mc = ""
for k in range(3):
    mc += f'<div class="card ctr mm" id="mm{k+1}" style="left:{90+k*320}px;top:540px;width:260px;height:250px;border-radius:36px"><div class="lab" style="font-size:32px">Mês {k+1}</div><div class="big" style="font-size:54px">R$ 100</div><div class="ck" id="ck{k+1}" style="height:60px;margin-top:8px">{CHECK % "#F48FC0"}</div></div>'
s4_body = f"""<div class="hl" id="h4">3ª parcela paga: <span class="acc">compra liberada</span></div>
{mc}
<div class="card dk ctr" id="sal" style="left:90px;top:840px;width:900px;height:230px"><div style="font-size:36px;opacity:.85">Saldo acumulado</div><div class="big" style="font-size:120px;color:#fff;line-height:1.05" id="saln">R$ 100</div></div>
<div class="card gn ctr" id="ban" style="left:90px;top:1110px;width:900px;height:160px;border-radius:50px"><div class="big" style="font-size:44px;line-height:1.1;padding:0 30px">3ª PARCELA PAGA<br>COMPRA LIBERADA!</div></div>
<div class="card pk ctr" id="dsc" style="left:90px;top:1330px;width:900px;height:290px"><div class="big" style="font-size:150px;line-height:1;color:#4A1F3D">20%</div><div class="big" style="font-size:54px">DE DESCONTO</div><div style="font-size:30px;font-weight:600;opacity:.8">nos produtos participantes</div></div>"""
s4_js = """
IN('#h4',0.2);
const a=@c4a@, b=@c4b@;
IN('#mm1',a+0.4,{ease:'back.out(1.4)'}); IN('#mm2',a+1.6,{ease:'back.out(1.4)'}); IN('#mm3',a+2.8,{ease:'back.out(1.4)'});
IN('#sal',a+0.6);
const n={v:100};
tl.to(n,{v:200,duration:.6,onUpdate:()=>{document.querySelector('#saln').textContent='R$ '+Math.round(n.v)}},a+1.7);
tl.to(n,{v:300,duration:.6,onUpdate:()=>{document.querySelector('#saln').textContent='R$ '+Math.round(n.v)}},a+2.9);
tl.to('#mm3',{backgroundColor:'#2FB67A',color:'#fff',duration:.4},a+3.4);
tl.to('#mm3 .ck svg circle',{attr:{fill:'#ffffff'},duration:.3},a+3.4);
tl.to('#mm3 .ck svg path',{attr:{stroke:'#2FB67A'},duration:.3},a+3.4);
IN('#ban',a+3.6,{ease:'back.out(1.6)'});
IN('#dsc',b+0.3,{ease:'back.out(1.5)'});
tl.to('#dsc',{scale:1.04,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},b+1.4);
"""

# ---------------------------------------------------------------- S5
cal = ""
for k in range(12):
    r, c = divmod(k, 6)
    x, y = 90 + c * 152, 530 + r * 150
    cal += f'<div class="card ctr cl" id="cl{k+1}" style="left:{x}px;top:{y}px;width:140px;height:130px;border-radius:26px"><div style="font-size:28px;font-weight:600;opacity:.7">Mês</div><div class="big" style="font-size:48px">{k+1}</div></div>'
s5_body = f"""<div class="hl" id="h5">Controle <span class="acc">inteligente</span></div>
{cal}
<div class="card" id="ai" style="left:90px;top:860px;width:900px;height:330px">
<div class="pk ctr" style="position:absolute;left:36px;top:36px;width:120px;height:120px;border-radius:60px;font-size:52px;font-weight:800">IA</div>
<div style="position:absolute;left:190px;top:44px;font-size:44px;font-weight:800">Conferindo os pagamentos</div>
<div id="scan" style="position:absolute;left:190px;top:112px;width:660px;height:18px;border-radius:9px;background:#EFD9E6"><div id="scanf" style="width:0;height:100%;border-radius:9px;background:#D9559A"></div></div>
<div id="r1" style="position:absolute;left:44px;top:190px;font-size:36px;font-weight:700">✓ Parcelas pagas</div><div id="r2" style="position:absolute;left:44px;top:250px;font-size:36px;font-weight:700">✓ Saldo atualizado</div>
</div>
<div class="card" id="wa" style="left:90px;top:1260px;width:900px;height:340px;background:#fff">
<div class="dk ctr" style="position:absolute;left:36px;top:36px;width:90px;height:90px;border-radius:45px;font-size:44px;font-weight:800">M</div>
<div style="position:absolute;left:150px;top:40px;font-size:36px;font-weight:800">Magabi</div><div style="position:absolute;left:150px;top:86px;font-size:28px;opacity:.55">WhatsApp</div>
<div style="position:absolute;left:36px;top:156px;width:828px;height:150px;border-radius:28px;background:#DCF8C6;color:#1c3a24;font-size:40px;font-weight:600;padding:22px 28px;line-height:1.2">Seu saldo está liberado para uma nova compra. Venha escolher suas peças!</div>
</div>"""
s5_js = """
IN('#h5',0.2);
const a=@c5a@, b=@c5b@;
tl.fromTo('.cl',{opacity:0,y:40,scale:.9},{opacity:1,y:0,scale:1,duration:.4,stagger:.05,ease:'back.out(1.4)'},a);
IN('#ai',a+1.0);
tl.to('#scanf',{width:'100%',duration:@d_c5a@*0.55,ease:'none'},a+1.2);
tl.fromTo('#r1',{opacity:0,x:-20},{opacity:1,x:0,duration:.4},a+2.4); tl.fromTo('#r2',{opacity:0,x:-20},{opacity:1,x:0,duration:.4},a+3.6);
[3,6,9,12].forEach((m,i)=>{ tl.to('#cl'+m,{backgroundColor:'#F48FC0',scale:1.12,duration:.35,ease:'back.out(2)'},a+2.0+i*0.9); });
IN('#wa',b+0.3,{ease:'back.out(1.3)'});
"""

# ---------------------------------------------------------------- S6
s6_body = """<div class="hl" id="h6">A cliente compra <span class="acc">com o que já pagou</span></div>
<div class="card" id="sb" style="left:90px;top:560px;width:900px;height:330px">
<div class="lab" style="position:absolute;left:44px;top:34px">Saldo acumulado</div>
<div class="big" id="sbn" style="position:absolute;left:44px;top:84px;font-size:110px;color:#D9559A">R$ 300</div>
<div style="position:absolute;left:44px;top:236px;width:812px;height:34px;border-radius:17px;background:#EFD9E6"><div id="sbf" style="width:100%;height:100%;border-radius:17px;background:#D9559A"></div></div>
<div id="used" class="pk ctr" style="position:absolute;right:44px;top:50px;width:300px;height:80px;border-radius:40px;font-size:30px;font-weight:800;opacity:0">valor utilizado</div>
</div>
<div class="card dk ctr bn" id="b1" style="left:90px;top:960px;width:900px;height:190px"><div class="big" style="font-size:64px;color:#fff">MAIS VISITAS</div></div>
<div class="card dk ctr bn" id="b2" style="left:90px;top:1180px;width:900px;height:190px"><div class="big" style="font-size:64px;color:#fff">MAIS FIDELIZAÇÃO</div></div>
<div class="card pk ctr bn" id="b3" style="left:90px;top:1400px;width:900px;height:210px"><div class="big" style="font-size:54px;line-height:1.05;padding:0 40px">MAIS OPORTUNIDADES DE VENDAS</div></div>"""
s6_js = """
IN('#h6',0.2);
IN('#sb',@c6a@+0.2);
tl.to('#sbf',{width:'30%',duration:1.0,ease:'power2.inOut'},@c6b@+0.1);
tl.to('#sbn',{opacity:.6,duration:.4},@c6b@+0.1);
tl.fromTo('#used',{opacity:0,y:20},{opacity:1,y:0,duration:.4},@c6b@+0.1);
const c=@c6c@;
IN('#b1',c+0.2,{ease:'back.out(1.5)'}); IN('#b2',c+1.5,{ease:'back.out(1.5)'}); IN('#b3',c+2.8,{ease:'back.out(1.5)'});
"""

# ---------------------------------------------------------------- S7 real store photos in frames
CAPS = ["Mais que roupas", "Se olha no espelho", "Ainda mais bonita", "Confiante", "Especial", "Parte desses momentos", "O ano inteiro"]
photos = ""
for n, cp in enumerate(CAPS, 1):
    photos += (f'<div class="card ph" id="ph{n}" style="left:190px;top:400px;width:700px;height:1000px;border-radius:40px;padding:22px;opacity:0">'
               f'<img src="assets/foto{n}.jpg" style="width:656px;height:956px;object-fit:cover;object-position:center 18%;border-radius:22px;display:block"></div>'
               f'<div class="card dk ctr cp" id="cp{n}" style="left:140px;top:1340px;width:800px;height:120px;border-radius:60px;opacity:0"><div class="big" style="font-size:50px;color:#fff">{cp}</div></div>')

s7_body = f"""<div class="hl" id="h7a" style="opacity:0;top:180px;font-size:80px">Mais que clientes, <span class="acc">mulheres que escolhem voltar</span></div>
{photos}
<img class="cardimg" id="c7img" src="assets/cartao.png" style="left:90px;top:620px;width:900px;height:631px;opacity:0">
<div class="card pk ctr" id="c7t" style="left:90px;top:1290px;width:900px;height:170px;border-radius:50px;opacity:0"><div class="big" style="font-size:84px;line-height:1">CLUBE MAGABI</div></div>"""
s7_js = """
const a=@c7a@, b=@c7b@, c=@c7c@, d=@c7d@, e=@c7e@;
const ROT=[-2,2,-2,2,-2,2,-2];
let prev=0;
const show=(n,at)=>{
  if(prev){tl.to(['#ph'+prev,'#cp'+prev],{opacity:0,x:-90,duration:.4,ease:'power2.in'},at);}
  tl.fromTo('#ph'+n,{opacity:0,x:90,rotation:ROT[n-1]*2.5},{opacity:1,x:0,rotation:ROT[n-1],duration:.7,ease:'power3.out'},at+(prev?0.15:0));
  tl.fromTo('#cp'+n,{opacity:0,y:40,scale:.94},{opacity:1,y:0,scale:1,duration:.6,ease:'back.out(1.5)'},at+0.45+(prev?0.15:0));
  prev=n;
};
show(1,0.3);
const D=@d_c7b@, E=@d_c7c@;
show(2,b+0.1); show(3,b+D*0.28); show(4,b+D*0.52); show(5,b+D*0.74);
show(6,c-0.05); show(7,c+E*0.5);
tl.to(['#ph7','#cp7'],{opacity:0,y:-40,duration:.5,ease:'power2.in'},d-0.2);
tl.fromTo('#c7img',{opacity:0,y:120,rotation:-6,scale:.85},{opacity:1,y:0,rotation:-2,scale:1,duration:1.0,ease:'power3.out'},d+0.1);
IN('#c7t',d+0.6,{ease:'back.out(1.5)'});
tl.to('#c7img',{y:-14,duration:2.2,ease:'sine.inOut',yoyo:true,repeat:1},d+1.4);
tl.to(['#c7img','#c7t'],{y:-60,opacity:.0,duration:.5,ease:'power2.in'},e-0.1);
tl.fromTo('#h7a',{opacity:0,y:50},{opacity:1,y:0,duration:.8,ease:'power3.out'},e);
tl.fromTo('#c7img',{opacity:0,y:100,rotation:-2,scale:.9},{opacity:1,y:0,rotation:-2,scale:.95,duration:.9,ease:'power3.out'},e+0.4);
"""

# ---------------------------------------------------------------- S8 final screen
s8_body = """<img class="cardimg" id="f1" src="assets/cartao.png" style="left:90px;top:300px;width:900px;height:631px">
<div class="big" id="f2" style="position:absolute;left:90px;width:900px;top:1010px;font-size:112px;line-height:1;text-align:center;color:#4A1F3D">CLUBE MAGABI</div>
<div id="f3" style="position:absolute;left:110px;width:860px;top:1160px;font-size:46px;font-weight:700;line-height:1.25;text-align:center">Mais que vender roupas. É estar presente nos <span class="acc">melhores momentos</span> de cada cliente.</div>
<div id="f4" style="position:absolute;left:110px;width:860px;top:1420px;font-size:38px;font-weight:600;line-height:1.3;text-align:center;opacity:.8">Uma nova forma de fidelizar.<br>Uma nova razão para voltar.</div>"""
s8_js = """
tl.fromTo('#f1',{opacity:0,y:100,scale:.9,rotation:-4},{opacity:1,y:0,scale:1,rotation:-2,duration:.8,ease:'power3.out'},0.05);
IN('#f2',0.4); IN('#f3',0.7); IN('#f4',1.2);
tl.to('#f1',{y:-14,duration:2,ease:'sine.inOut',yoyo:true,repeat:1},1.4);
"""

parts = {"s1": (s1_body, s1_js), "s2": (s2_body, s2_js), "s3": (s3_body, s3_js), "s4": (s4_body, s4_js),
         "s5": (s5_body, s5_js), "s6": (s6_body, s6_js), "s7": (s7_body, s7_js), "s8": (s8_body, s8_js)}
os.makedirs(os.path.join(OUT, "compositions"), exist_ok=True)
for sid, (b, j) in parts.items():
    if sid != "s8":
        j = fill(j, sid)
    open(os.path.join(OUT, "compositions", sid + ".html"), "w", encoding="utf-8").write(scene(sid, b, j))

# ---------------------------------------------------------------- index
hosts, auds = "", ""
for n, sid in enumerate(parts, 1):
    hosts += f'<div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{sstart[sid]}" data-duration="{sdur[sid]}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>\n'
k = 10
os.makedirs(os.path.join(OUT, "assets", "audio"), exist_ok=True)
for sid, ids in SCENES.items():
    for i in ids:
        src = os.path.join(BASE, os.environ.get("AUDIODIR", "audio/frases"), i + ".wav")
        if os.path.exists(src):
            dst = os.path.join(OUT, "assets", "audio", i + ".wav")
            if ATEMPO != 1.0:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-filter:a", f"atempo={ATEMPO}", dst], check=True)
            else:
                shutil.copy(src, dst)
            auds += f'<audio id="a_{i}" src="assets/audio/{i}.wav" data-start="{round(sstart[sid]+st[i],2)}" data-duration="{round(sd[i],2)}" data-track-index="{k}" data-volume="1"></audio>\n'
            k += 1
if os.path.exists(os.path.join(OUT, "assets", "musica.wav")):
    auds += f'<audio id="music" src="assets/musica.wav" data-start="0" data-duration="{TOTAL}" data-track-index="30" data-volume="0.22" data-fade-in="1.5" data-fade-out="3"></audio>\n'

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
print("built")
