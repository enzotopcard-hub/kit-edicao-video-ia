"""Monta a versão de iPhone em saida-iphone/ a partir da mesma tela do Android."""
import hashlib, pathlib, shutil
b = pathlib.Path(__file__).parent; o = b.parent / 'saida-iphone'; shutil.rmtree(o, ignore_errors=True); o.mkdir()
s = (b.parent / 'assets/index.html').read_text()
def troca(a, n):
    global s
    assert s.count(a) == 1, a
    s = s.replace(a, n)
troca('<meta name="viewport" content="width=device-width,initial-scale=1">', '''<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex"><meta name="theme-color" content="#c3e3da">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Recanto"><meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/icone-180.png"><link rel="icon" href="/icone-180.png">''')
troca('</style>', '''body{padding-top:env(safe-area-inset-top,0px)}dialog>header{padding-top:max(12px,env(safe-area-inset-top,0px))}dialog>footer{padding-bottom:max(12px,env(safe-area-inset-bottom,0px))}
input[type=date]{-webkit-appearance:none;appearance:none;text-align:left}button,summary{-webkit-tap-highlight-color:transparent}
#dica{margin:0 16px 8px;padding:12px 14px;border-radius:12px;background:var(--card);display:flex;gap:12px;align-items:center}#dica button{flex:none}
/* nota aberta no Bluefy: só ela e o botão */
.so-nota #nt .row,.so-nota #nt>header button{display:none}
/* espaço para o selo da hospedagem, que fica preso no canto de baixo */
body:has(#hf-watermark) #base{padding-bottom:max(48px,env(safe-area-inset-bottom,0px))}body:has(#hf-watermark) .week .novo{bottom:118px}body:has(#hf-watermark) #toast{bottom:126px}
</style>''')
ini = (b.parent / 'assets/inicio.json').read_text().replace('<', '\\u003c')
troca('<script>\n/* qrcode-generator', '<script type="application/json" id="inicio">' + ini + '</script>\n<script>\n' + (b / 'ponte.js').read_text() + '</script>\n<script>\n/* qrcode-generator')
(o / 'index.html').write_text(s)
v = hashlib.sha256((s + (b / 'manifest.webmanifest').read_text()).encode()).hexdigest()[:10]
(o / 'sw.js').write_text((b / 'sw.js').read_text().replace('__VERSAO__', v))
for f in ('manifest.webmanifest', 'icone-180.png', 'icone-512.png'): shutil.copy(b / f, o / f)
print('pronto', o, v)
