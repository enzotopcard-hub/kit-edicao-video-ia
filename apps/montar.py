#!/usr/bin/env python3
"""Monta apps/<app> em uma pasta publicável. Uso: montar.py <pasta-dos-modelos> <saida>"""
import shutil, sys
from pathlib import Path
R = Path(__file__).parent; IA, OUT = Path(sys.argv[1]), Path(sys.argv[2])
VISAO = ['vision_bundle.mjs', 'vision_wasm_internal.js', 'vision_wasm_internal.wasm', 'selfie_multiclass.tflite', 'face_landmarker.task', 'pose_landmarker.task']
ORT = ['ort.wasm.min.js', 'ort-wasm-simd-threaded.mjs', 'ort-wasm-simd-threaded.wasm', 'u2netp.onnx', 'migan.onnx', 'realesr.onnx']
JS = ['icones.js', 'motor.js', 'demo.js', 'ia.js', 'app.js', 'ferramentas.js', 'pessoas.js']
APPS = {
 'silhueta': dict(ia=VISAO, topo='<h1>Silhueta</h1><button class="bt" id="abrir">Abrir</button>', extra=''),
 'lume': dict(ia=VISAO + ORT, topo='<button class="icb" id="casa" aria-label="Início"></button><h1>Lume</h1>', extra='''<div id="inicio"><div><h1>Lume</h1><div id="capa"><canvas id="capaC"></canvas><button class="bt forte" id="capaB">Abrir uma foto</button></div><div class="linha"><button class="bt" id="exemplo" style="background:#f5f4ee;color:#0c2526">Testar com o exemplo</button><button class="bt" id="continua" style="background:#f5f4ee;color:#0c2526" hidden>Voltar à edição</button></div><div id="acoes"></div><small>As fotos ficam no seu aparelho. A pessoa da capa é um desenho de exemplo.</small></div></div>
<div id="modo"><header id="modoTopo"><button class="icb" id="modoX" aria-label="Voltar ao início"></button><h2 id="modoN"></h2><button class="bt forte" id="modoOk">Continuar</button></header><div id="modoV"></div><div id="modoP"></div></div>'''),
}
corpo = (R / 'comum/corpo.html').read_text()
for n, a in APPS.items():
    d = OUT / n; (d / 'ia').mkdir(parents=True, exist_ok=True)
    h = (R / n / 'pagina.html').read_text().replace('@@CORPO@@', corpo.replace('@@TOPO@@', a['topo']).replace('@@EXTRA@@', a['extra'])).replace('@@SCRIPTS@@', '\n'.join(f'<script src="{j}"></script>' for j in JS))
    (d / 'index.html').write_text(h); shutil.copy(R / 'comum/base.css', d)
    for j in JS: shutil.copy(R / 'comum' / j, d)
    if (R / n / 'modos.js').exists(): shutil.copy(R / n / 'modos.js', d)
    for f in a['ia']:
        if not (d / 'ia' / f).exists(): shutil.copy(IA / f, d / 'ia')
print('ok')
