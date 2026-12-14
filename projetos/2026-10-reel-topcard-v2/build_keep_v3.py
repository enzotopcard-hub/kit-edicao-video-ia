"""keep.json v3: bordas de corte procuradas no SILÊNCIO real do áudio (não no tempo do Whisper, que chega cedo).
Requer src16k.raw (mono 16 kHz float32 do src.mp4)."""
import json, numpy as np
SR = 16000
a = np.fromfile("src16k.raw", np.float32)
def db(t, d=0.03):
    x = a[max(0, int(t * SR)):int((t + d) * SR)]
    return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9) if len(x) else -99
NOISE = np.percentile([db(t, 0.05) for t in np.arange(0, len(a) / SR - 0.1, 0.05)], 10)
QUIET = NOISE + 7          # abaixo disso conta como silêncio

def snap_start(t, limit):
    """recua do início da 1ª palavra até achar 60 ms de silêncio (sem passar de limit)"""
    x = t
    while x > limit:
        if all(db(x - k * 0.02) < QUIET for k in range(3)): return round(x - 0.02, 3)
        x -= 0.01
    return round(limit, 3)

def snap_end(t, limit):
    """avança do fim da última palavra até achar 80 ms de silêncio (sem passar de limit)"""
    x = t
    while x < limit:
        if all(db(x + k * 0.02) < QUIET for k in range(4)): return round(x + 0.05, 3)
        x += 0.01
    return round(limit, 3)

words = json.load(open("words.json", encoding="utf8"))
def ov(lst): return [{"w": w, "s": s, "e": e} for w, s, e in lst]
vir = ov([("Mas",60.04,60.18),("e",60.18,60.38),("se",60.38,60.46),("eu",60.46,60.5),("te",60.5,60.54),("falar",60.54,60.84),("que",60.84,61.44),
  ("essa",61.44,61.58),("história",61.58,61.86),("pode",61.86,62.14),("ter",62.14,62.36),("outro",62.36,62.64),("final.",62.64,63.0)])
vit = ov([("E",136.29,136.4),("sabe",136.4,136.58),("aquela",136.58,136.76),("cliente",136.76,137.2),("que",137.2,137.38),("vê",137.38,137.54),
  ("os",137.54,137.66),("seus",137.66,137.76),("stories",137.76,138.06),("10",138.06,138.4),("horas",138.4,138.68),("da",138.68,138.8),
  ("noite",138.8,139.02),("e",139.02,139.26),("te",139.26,139.36),("pergunta",139.36,139.74),("se",139.74,139.92),("você",139.92,140.12),
  ("ainda",140.12,140.26),("tem",140.26,140.4),("o",140.4,140.48),("tamanho?",140.48,140.74)])
words = [w for w in words if not (59.0 <= w["s"] < 63.6 or 130.0 <= w["s"] < 141.1)] + vir + vit
words.sort(key=lambda w: w["s"])

# frases mantidas (bruto). Fechamento = tirada COMPLETA de 2:43,8 a 2:57,0 (fecha com "Pode me chamar" na mesma tomada)
R = [(0.0, 2.64), (5.36, 9.86), (10.04, 14.64), (15.14, 19.42), (21.46, 23.86), (24.08, 31.26), (35.24, 44.18), (46.54, 51.64),
     (52.46, 57.10), (60.04, 63.0), (66.44, 69.30), (69.74, 72.28), (72.46, 76.16), (86.78, 91.92), (92.20, 95.32), (95.66, 103.14),
     (136.29, 140.74), (141.20, 142.08), (142.46, 145.34), (145.82, 151.68), (154.64, 157.42), (163.84, 176.60)]
GAP = 0.45                 # pausa interna maior que isso vira corte
segs = []
for a0, b0 in R:
    ws = [w for w in words if w["s"] >= a0 - 0.05 and w["e"] <= b0 + 0.12]
    cur = [ws[0]]
    for w in ws[1:]:
        if w["s"] - cur[-1]["e"] > GAP: segs.append(cur); cur = []
        cur.append(w)
    segs.append(cur)
keep = []
for i, sg in enumerate(segs):
    prev_end = segs[i - 1][-1]["e"] if i else 0.0
    nxt_start = segs[i + 1][0]["s"] if i + 1 < len(segs) else 999
    s0 = sg[0]["s"]; e0 = sg[-1]["e"]
    lim_s = max(s0 - 0.45, prev_end + 0.05) if abs(prev_end - s0) < 2 else s0 - 0.45
    lim_e = min(e0 + 0.7, nxt_start - 0.05) if abs(nxt_start - e0) < 2 else e0 + 0.7
    keep.append([snap_start(s0, max(0, lim_s)), snap_end(e0, lim_e)])
keep[0][0] = 0.0
keep[-1][1] = 176.95       # depois de "Pode me chamar", ~0,4 s ainda olhando a câmera (antes de fechar os olhos)

# verificação: nenhuma borda em cima de fala
bad = [(i, s, e, round(db(s, .04)), round(db(e - .04, .04))) for i, (s, e) in enumerate(keep) if db(s, .04) > NOISE + 12 or db(e - .04, .04) > NOISE + 12]
json.dump(keep, open("keep.json", "w"), indent=0)
tot = sum(e - s for s, e in keep)
print(f"ruído {NOISE:.1f} dB · {len(keep)} trechos · {tot:.1f}s bruto -> ~{tot/1.05:.1f}s a 1.05x")
print("bordas em cima de som:", bad if bad else "nenhuma")

# 2ª passada: silêncios internos > 0,40 s viram corte (o Whisper estica palavras e esconde pausas)
def frames(s, e, step=0.02):
    return [(t, db(t, step)) for t in np.arange(s, e, step)]
out = []
for s, e in keep:
    cur = s; run = None
    for t, v in frames(s, e):
        if v < QUIET:
            run = t if run is None else run
        else:
            if run is not None and t - run > 0.40:
                out.append([cur, round(run + 0.12, 3)]); cur = round(t - 0.10, 3)
            run = None
    out.append([cur, e])
keep = out
bad = [(i, s, e) for i, (s, e) in enumerate(keep) if db(s, .04) > NOISE + 12 or db(e - .04, .04) > NOISE + 12]
json.dump(keep, open("keep.json", "w"), indent=0)
tot = sum(e - s for s, e in keep)
print(f"após pausas internas: {len(keep)} trechos · ~{tot/1.05:.1f}s a 1.05x · bordas em som: {bad if bad else 'nenhuma'}")
print("fim:", " ".join(f"{t:.2f}:{v:.0f}" for t, v in frames(176.4, 177.05, 0.05)))

