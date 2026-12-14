import json, os, sys, soundfile as sf
from kokoro_onnx import Kokoro
V = sys.argv[1] if len(sys.argv) > 1 else 'pf_dora'
SPEED = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
only = sys.argv[3:]
R = json.load(open('roteiro_frases.json', encoding='utf-8'))
k = Kokoro('kokoro/kokoro-v1.0.onnx', 'kokoro/voices-v1.0.bin')
out = f'audio/kokoro_{V}'; os.makedirs(out, exist_ok=True)
for i, t in R.items():
    if only and i not in only: continue
    t = t.replace('Maga-bí', 'Magabí')
    s, sr = k.create(t, voice=V, speed=SPEED, lang='pt-br')
    sf.write(f'{out}/{i}.wav', s, sr); print(i, round(len(s)/sr, 2), flush=True)
