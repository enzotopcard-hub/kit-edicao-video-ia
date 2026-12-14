"""Monta keep.json a partir das frases escolhidas (tempos do bruto) e das palavras do Whisper.
Pausas internas > 0,30 s viram corte; margem 0,07 s antes e 0,08 s depois de cada trecho."""
import json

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
     (145.42, 151.48), (152.18, 164.60)]
keep, kept_words = [], []
for a, b in R:
    ws = [w for w in words if w["s"] >= a - 0.05 and w["e"] <= b + 0.12]
    seg = [ws[0]]
    for w in ws[1:]:
        if w["s"] - seg[-1]["e"] > 0.30:
            keep.append([round(seg[0]["s"] - 0.07, 3), round(seg[-1]["e"] + 0.08, 3)]); seg = []
        seg.append(w)
    keep.append([round(seg[0]["s"] - 0.07, 3), round(seg[-1]["e"] + 0.08, 3)])
    kept_words += [w["w"] for w in ws]
keep[0][0] = 0.0
keep[-1][1] = 165.0          # olhar final em silêncio até ele esticar o braço
json.dump(keep, open("keep.json", "w"), indent=0)
tot = sum(e - s for s, e in keep)
print(len(keep), "trechos", f"{tot:.1f}s bruto -> ~{tot/1.07:.1f}s a 1.07x")
print(" ".join(kept_words))
