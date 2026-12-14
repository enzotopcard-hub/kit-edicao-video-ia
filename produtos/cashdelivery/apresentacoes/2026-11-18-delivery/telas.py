"""Gera as telas ilustrativas de delivery (PNG) usadas nas apresentações."""
import base64
import os

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "pacote-claude-design", "assets", "telas")
FONTS = os.path.abspath(os.path.join(HERE, "..", "..", "videos", "2026-11-17-lojas-e-representantes", "ref", "fonts"))
os.makedirs(OUT, exist_ok=True)


def b64(path):
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode()


SYM = "data:image/png;base64," + b64(os.path.join(HERE, "pacote-claude-design", "assets", "simbolo-cashdelivery.png"))
FF = "".join(
    f"@font-face{{font-family:Geist;src:url(data:font/woff2;base64,{b64(os.path.join(FONTS, n))});font-weight:{w}}}"
    for n, w in (("Geist-Medium.woff2", "500"), ("Geist-SemiBold.woff2", "600"), ("Geist-Bold.woff2", "700 900"))
)
CSS = FF + """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:2340px;background:#f1f1f3;font-family:Geist,sans-serif;color:#1d1d1f;overflow:hidden}
.top{background:#2E2E2E;color:#fff;padding:110px 54px 44px}
.row{display:flex;align-items:center;gap:24px}
.y{color:#F8C02C}
.search{display:flex;margin-top:38px;height:112px;border-radius:24px;overflow:hidden;background:#454545;align-items:center;padding-left:38px;font-size:38px;color:#c9c9cc;position:relative}
.search b{position:absolute;right:0;top:0;width:128px;height:112px;background:#F8C02C}
.sec{font-size:46px;font-weight:700;padding:44px 54px 24px}
.cats{display:flex;justify-content:space-between;padding:0 44px 36px;background:#fff}
.cat{width:150px;text-align:center;font-size:30px;font-weight:600;color:#55555a}
.cat div{height:128px;display:flex;align-items:center;justify-content:center}
.card{display:flex;align-items:center;gap:34px;background:#fff;margin:0 40px 26px;padding:28px;border-radius:36px;box-shadow:0 8px 26px rgba(0,0,0,.07)}
.th{width:190px;height:190px;border-radius:30px;display:flex;align-items:center;justify-content:center;flex:none}
.n{font-size:46px;font-weight:700}
.m{font-size:32px;color:#77777c;margin-top:6px}
.tag{display:inline-block;margin-top:14px;background:#4CB050;color:#fff;font-size:28px;font-weight:700;padding:8px 22px;border-radius:30px}
.nav{position:absolute;left:0;right:0;bottom:0;height:190px;background:#2E2E2E;color:#bbb;display:flex;justify-content:space-around;align-items:center;font-size:30px;font-weight:600}
.nav .on{color:#F8C02C}
.bar{position:absolute;left:40px;right:40px;bottom:64px;height:150px;border-radius:34px;background:#F8C02C;color:#2E2E2E;font-size:50px;font-weight:700;display:flex;align-items:center;justify-content:center}
.box{background:#fff;margin:0 40px 28px;padding:38px 42px;border-radius:36px;box-shadow:0 8px 26px rgba(0,0,0,.06)}
.lab{font-size:30px;font-weight:700;letter-spacing:.08em;color:#77777c;text-transform:uppercase;margin-bottom:20px}
.ln{display:flex;justify-content:space-between;font-size:40px;font-weight:600;padding:12px 0}
.pay{display:flex;gap:20px}
.pay div{flex:1;height:124px;border-radius:26px;border:4px solid #e2e2e6;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:700}
.pay .on{border-color:#F8C02C;background:#fff4d2}
"""

BURGER = '<svg viewBox="0 0 100 100" width="{w}"><path d="M14 44C16 22 84 22 86 44Z" fill="#E9A23B"/><rect x="11" y="47" width="78" height="9" rx="4" fill="#67B346"/><rect x="13" y="57" width="74" height="12" rx="6" fill="#6B3B21"/><path d="M15 71H85C84 84 16 84 15 71Z" fill="#E9A23B"/></svg>'
PIZZA = '<svg viewBox="0 0 100 100" width="{w}"><path d="M50 90 12 24C36 10 64 10 88 24Z" fill="#F2C14E"/><path d="M12 24C36 10 64 10 88 24L82 34C60 22 40 22 18 34Z" fill="#C98532"/><circle cx="42" cy="42" r="8" fill="#C8402F"/><circle cx="62" cy="48" r="8" fill="#C8402F"/><circle cx="50" cy="66" r="7" fill="#C8402F"/></svg>'
ACAI = '<svg viewBox="0 0 100 100" width="{w}"><path d="M16 42H84C82 72 66 86 50 86S18 72 16 42Z" fill="#fff" stroke="#ddd" stroke-width="3"/><ellipse cx="50" cy="42" rx="35" ry="15" fill="#54245F"/><circle cx="38" cy="38" r="6" fill="#F4D35E"/><circle cx="58" cy="36" r="6" fill="#D94F70"/></svg>'
MARMITA = '<svg viewBox="0 0 100 100" width="{w}"><rect x="12" y="30" width="76" height="48" rx="9" fill="#d7d9dc"/><rect x="20" y="37" width="28" height="33" rx="5" fill="#fff"/><rect x="52" y="37" width="28" height="15" rx="4" fill="#7A4A25"/><rect x="52" y="55" width="28" height="15" rx="4" fill="#67B346"/></svg>'
SODA = '<svg viewBox="0 0 100 100" width="{w}"><path d="M28 28H72L66 88H34Z" fill="#D8483B"/><rect x="24" y="20" width="52" height="10" rx="4" fill="#eee"/><path d="M54 20 62 5" stroke="#999" stroke-width="5"/></svg>'
FRIES = '<svg viewBox="0 0 100 100" width="{w}"><g fill="#F2C14E"><rect x="28" y="16" width="9" height="42"/><rect x="41" y="10" width="9" height="48"/><rect x="54" y="14" width="9" height="44"/><rect x="66" y="20" width="9" height="38"/></g><path d="M24 42C40 52 60 52 78 42L70 90H32Z" fill="#D8483B"/></svg>'
DOCE = '<svg viewBox="0 0 100 100" width="{w}"><circle cx="50" cy="52" r="34" fill="#7A4A25"/><circle cx="50" cy="52" r="12" fill="#f1f1f3"/><path d="M22 44C32 24 68 24 78 44" stroke="#F3A6BC" stroke-width="13" fill="none" stroke-linecap="round"/></svg>'


def ic(svg, w):
    return svg.format(w=w)


TOP = f'<div class="row"><img src="{SYM}" style="height:62px"><div style="font-size:44px;font-weight:700">CashDelivery</div></div>'


def nav(active):
    items = "".join(f'<span class="{"on" if n == active else ""}">{n}</span>' for n in ("Início", "Pedidos", "Movimentações", "Perfil"))
    return f'<div class="nav">{items}</div>'


def store(name, cat, svg, bg, hi=False):
    outline = "outline:6px solid #F8C02C" if hi else ""
    return f'<div class="card" style="{outline}"><div class="th" style="background:{bg}">{ic(svg, 136)}</div><div><div class="n">{name}</div><div class="m">{cat} · aberto</div><div class="tag">CASHBACK</div></div></div>'


def prod(name, desc, price, svg, bg):
    return (f'<div class="card"><div class="th" style="background:{bg}">{ic(svg, 136)}</div><div style="flex:1"><div class="n">{name}</div><div class="m">{desc}</div></div>'
            f'<div style="text-align:right"><div style="font-size:42px;font-weight:700;color:#3f9a43">{price}</div><div style="width:82px;height:82px;margin:16px 0 0 auto;border-radius:41px;background:#F8C02C;font-size:58px;font-weight:700;display:flex;align-items:center;justify-content:center">+</div></div></div>')


def step(title, sub, state):
    color = {"ok": "#4CB050", "now": "#F8C02C", "no": "#d6d6da"}[state]
    mark = "✓" if state == "ok" else ""
    ink = "#a0a0a5" if state == "no" else "#1d1d1f"
    return (f'<div style="display:flex;gap:40px;min-height:230px"><div style="width:92px;height:92px;border-radius:46px;background:{color};color:#fff;font-size:54px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none">{mark}</div>'
            f'<div><div class="n" style="font-size:52px;color:{ink}">{title}</div><div class="m">{sub}</div></div></div>')


CATS = (("Lanches", BURGER), ("Pizza", PIZZA), ("Açaí", ACAI), ("Marmita", MARMITA), ("Bebidas", SODA), ("Doces", DOCE))
INICIO = (f'<div class="top">{TOP}<div class="search">Busque lanche, pizza, açaí…<b></b></div></div><div class="sec" style="background:#fff">Categorias</div><div class="cats">'
          + "".join(f'<div class="cat"><div>{ic(s, 104)}</div>{n}</div>' for n, s in CATS)
          + '</div><div class="sec">Lojas perto de você</div>'
          + store("Sua lanchonete", "Lanches", BURGER, "#2E2E2E", True) + store("Pizzaria", "Pizza", PIZZA, "#fff2d6")
          + store("Açaí", "Açaí e sorvetes", ACAI, "#efe2f3") + store("Marmitaria", "Marmita", MARMITA, "#e8efe3") + nav("Início"))
CARDAPIO = (f'<div class="top" style="padding-bottom:60px">{TOP}</div><div class="card" style="margin-top:-24px"><div class="th" style="background:#2E2E2E">{ic(BURGER, 136)}</div><div><div class="n" style="font-size:56px">Sua lanchonete</div><div class="m">Lanches · aberto</div><div class="tag">CASHBACK</div></div></div><div class="sec">Cardápio</div>'
            + prod("X-tudo", "O mais pedido", "R$ 40,00", BURGER, "#fff2d6") + prod("X-salada", "Pão, carne e salada", "R$ 32,00", BURGER, "#eef3e8")
            + prod("Batata frita", "Porção média", "R$ 22,00", FRIES, "#fff2d6") + prod("Refrigerante", "Lata 350 ml", "R$ 8,00", SODA, "#fbe5e2")
            + '<div class="bar">Ver pedido · R$ 40,00</div>')
PAGAMENTO = (f'<div class="top">{TOP}<div style="font-size:64px;font-weight:700;margin-top:44px">Finalizar pedido</div></div><div style="height:36px"></div>'
             '<div class="box"><div class="lab">Seu pedido</div><div class="ln"><span>1× X-tudo</span><span>R$ 40,00</span></div></div>'
             '<div class="box"><div class="lab">Entregar em</div><div style="font-size:40px;font-weight:600">Endereço do cliente</div><div class="m">Rua, número e bairro</div></div>'
             '<div class="box"><div class="lab">Forma de pagamento</div><div class="pay"><div>Dinheiro</div><div class="on">Pix</div><div>Cartão</div></div></div>'
             '<div class="box"><div class="ln" style="color:#3f9a43"><span>Cashback desta compra</span><span>✓ ativo</span></div><div class="ln" style="font-size:54px;font-weight:700;border-top:3px solid #eee;margin-top:18px;padding-top:28px"><span>Total</span><span>R$ 40,00</span></div></div>'
             '<div class="bar">Enviar pedido</div>')
ACOMPANHAR = (f'<div class="top">{TOP}<div style="font-size:64px;font-weight:700;margin-top:44px">Acompanhe seu pedido</div><div class="y" style="font-size:40px;font-weight:600;margin-top:10px">Sua lanchonete · Pedido #0427</div></div><div style="height:50px"></div><div class="box" style="padding:64px 54px 10px">'
              + step("Pedido recebido", "A loja já recebeu", "ok") + step("Em preparo", "Na cozinha", "ok") + step("Saiu para entrega", "Está a caminho", "now") + step("Entregue", "Bom apetite!", "no")
              + "</div>" + nav("Pedidos"))
DIV = '<div style="border-top:4px dashed #999;margin:34px 0"></div>'
CUPOM = ('<style>html,body{width:820px;height:1180px;background:transparent}</style>'
         '<div style="position:absolute;inset:24px 40px;background:#fff;padding:56px;font-family:Consolas,monospace;font-size:40px;font-weight:700;clip-path:polygon(0 0,100% 0,100% 98%,95% 100%,90% 98%,85% 100%,80% 98%,75% 100%,70% 98%,65% 100%,60% 98%,55% 100%,50% 98%,45% 100%,40% 98%,35% 100%,30% 98%,25% 100%,20% 98%,15% 100%,10% 98%,5% 100%,0 98%)">'
         '<div style="text-align:center;font-size:48px">SUA LANCHONETE</div><div style="text-align:center;font-size:32px;margin-top:8px">via CashDelivery</div>'
         + DIV + '<div style="font-size:54px">PEDIDO #0427</div>' + DIV + '<div>ITENS</div><div style="font-weight:400;margin-top:14px">1x X-tudo</div>'
         + DIV + '<div>ENDEREÇO</div><div style="font-weight:400;margin-top:14px;font-size:36px">Rua, número e bairro<br>do cliente</div>'
         + DIV + '<div>PAGAMENTO</div><div style="font-weight:400;margin-top:14px">Pix</div>'
         + DIV + '<div style="display:flex;justify-content:space-between;font-size:50px"><span>TOTAL</span><span>R$ 40,00</span></div></div>')

SCREENS = (("01-inicio-delivery", INICIO, 1080, 2340, False), ("02-cardapio", CARDAPIO, 1080, 2340, False), ("03-pagamento", PAGAMENTO, 1080, 2340, False),
           ("04-acompanhar-pedido", ACOMPANHAR, 1080, 2340, False), ("05-cupom-impresso", CUPOM, 820, 1180, True))

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    for name, html, w, h, transparent in SCREENS:
        page = browser.new_page(viewport={"width": w, "height": h})
        page.set_content(f"<!doctype html><meta charset=utf-8><style>{CSS}</style>{html}")
        page.wait_for_timeout(400)
        page.screenshot(path=os.path.join(OUT, name + ".png"), omit_background=transparent)
        page.close()
    browser.close()
print("ok")
