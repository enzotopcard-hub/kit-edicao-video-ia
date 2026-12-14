"""keep.json v3 do 1º vídeo (HDR): bordas de corte procuradas no SILÊNCIO real do áudio (não no tempo do Whisper, que chega cedo).
Requer src16k.raw (mono 16 kHz float32 do src_sdr.mp4)."""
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
# trecho 110,7–140 do Whisper completo veio vazio/errado: troca pela retranscrição isolada (clip A)
clipA = [("e",112.72,112.84),("o",112.84,112.92),("melhor,",112.92,113.16),("imagina",113.56,114.3),("ela",114.3,114.46),
 ("ver",114.46,114.64),("um",114.64,114.76),("story",114.76,115.04),("seu",115.04,115.38),("às",115.38,115.66),("10",115.66,115.9),
 ("da",115.9,116.06),("noite.",116.06,116.38),("Agora,",116.88,117.36),("ela",117.46,117.66),("pode",117.66,117.88),
 ("comprar",117.88,118.16),("aqui,",118.16,118.4),("na",118.6,118.9),("palma",118.9,119.28),("da",119.28,119.38),("mão,",119.38,119.62),
 ("com",119.8,120.08),("a",120.08,120.16),("vitrine",120.16,120.52),("digital",120.52,120.98),("do",120.98,121.18),("WantCash.",121.18,121.74),
 ("Você",127.94,128.42),("acorda",128.42,128.9),("e",128.9,129.04),("a",129.04,129.1),("venda",129.1,129.26),("já",129.26,129.4),
 ("tá",129.4,129.52),("feita.",129.52,129.86),("Ela",130.0,130.16),("pagou",130.16,130.4),("no",130.4,130.48),("cartão",130.48,130.74),
 ("da",130.74,130.86),("sua",130.86,131.06),("loja",131.06,131.5),("sem",131.5,132.14),("precisar",132.14,132.52),("falar",132.52,132.74),
 ("com",132.74,132.86),("você.",132.86,133.22),
 ("Essa",139.98,140.54),("é",140.54,141.0),("a",141.0,141.12),("história",141.12,141.3),("que",141.3,141.4),("você",141.4,141.56),
 ("já",141.56,141.78),("conhece",141.78,142.38),("com",142.38,142.66),("outro",142.66,142.94),("final.",142.94,143.32)]
# "Quem libera o limite…" foi gravado 2x e o Whisper colou as duas: fica só a 2ª (retranscrição isolada; início pelo VAD)
clipB = [("Quem",92.08,92.24),("libera",92.24,92.58),("o",92.58,92.62),("limite",92.62,92.92),("é",92.92,93.24),("você,",93.24,93.56),
 ("porque",93.82,93.98),("afinal",93.98,94.36),("ninguém",94.36,94.72),("conhece",94.72,95.28),("sua",95.28,95.4),("cliente",95.4,95.76),
 ("melhor",95.76,95.98),("do",95.98,96.16),("que",96.16,96.24),("você.",96.24,96.54)]
words = [w for w in words if not (110.7 <= w["s"] < 143.4) and not (85.5 <= w["s"] < 97.0)] + [{"w": a, "s": b, "e": c} for a, b, c in clipA + clipB]
words.sort(key=lambda w: w["s"])

# frases mantidas (tempos do bruto) — sempre a última tentativa limpa
R = [(0.0, 2.45), (2.68, 7.32), (7.48, 11.62), (12.64, 16.96), (18.18, 22.40), (22.64, 25.00), (25.72, 27.40),
     (46.38, 55.20), (56.14, 62.50), (62.74, 66.90), (66.80, 69.95), (77.72, 80.56), (80.90, 85.60),
     (92.08, 96.56), (97.14, 100.20), (100.46, 110.65), (113.56, 121.74), (127.94, 133.22), (139.98, 143.32),
     (152.18, 164.60)]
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
keep[-1][1] = 165.0        # olhar final até ele esticar o braço (2:45,0)

# verificação: nenhuma borda em cima de fala
bad = [(i, s, e, round(db(s, .04)), round(db(e - .04, .04))) for i, (s, e) in enumerate(keep) if db(s, .04) > NOISE + 12 or db(e - .04, .04) > NOISE + 12]
json.dump(keep, open("keep.json", "w"), indent=0)
tot = sum(e - s for s, e in keep)
print(f"ruído {NOISE:.1f} dB · {len(keep)} trechos · {tot:.1f}s bruto -> ~{tot/1.07:.1f}s a 1.07x")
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
print(f"após pausas internas: {len(keep)} trechos · ~{tot/1.07:.1f}s a 1.07x · bordas em som: {bad if bad else 'nenhuma'}")
print("fim:", " ".join(f"{t:.2f}:{v:.0f}" for t, v in frames(164.4, 165.05, 0.05)))

