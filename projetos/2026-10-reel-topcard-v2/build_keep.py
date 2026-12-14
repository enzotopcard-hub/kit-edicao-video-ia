"""keep.json do v2: frases escolhidas (tempos do bruto), sempre a última tentativa limpa."""
import json
words = json.load(open("words.json", encoding="utf8"))
def ov(lst): return [{"w": a, "s": b, "e": c} for a, b, c in lst]
# retranscrições isoladas (o Whisper colou tentativas nesses trechos)
vir = ov([("Mas",60.04,60.18),("e",60.18,60.38),("se",60.38,60.46),("eu",60.46,60.5),("te",60.5,60.54),("falar",60.54,60.84),("que",60.84,61.44),
  ("essa",61.44,61.58),("história",61.58,61.86),("pode",61.86,62.14),("ter",62.14,62.36),("outro",62.36,62.64),("final.",62.64,63.0)])
vit = ov([("E",136.29,136.4),("sabe",136.4,136.58),("aquela",136.58,136.76),("cliente",136.76,137.2),("que",137.2,137.38),("vê",137.38,137.54),
  ("os",137.54,137.66),("seus",137.66,137.76),("stories",137.76,138.06),("10",138.06,138.4),("horas",138.4,138.68),("da",138.68,138.8),
  ("noite",138.8,139.02),("e",139.02,139.26),("te",139.26,139.36),("pergunta",139.36,139.74),("se",139.74,139.92),("você",139.92,140.12),
  ("ainda",140.12,140.26),("tem",140.26,140.4),("o",140.4,140.48),("tamanho?",140.48,140.74)])
fim = ov([("Se",183.84,183.98),("você",183.98,184.12),("acredita",184.12,184.54),("que",184.54,184.64),("as",184.64,184.82),("suas",184.82,184.96),
  ("clientes",184.96,185.5),("merecem",185.5,186.0),("essa",186.0,186.16),("novidade",186.16,186.72),("de",186.72,187.22),
  ("fidelização",187.22,187.84),("e",187.84,188.32),("vendas,",188.32,188.78)])
cham = ov([("Pode",175.6,176.02),("me",176.02,176.18),("chamar.",176.18,176.6)])
drop = [(59.0, 63.6), (130.0, 141.1), (175.0, 194.1)]
words = [w for w in words if not any(a <= w["s"] < b for a, b in drop)]
fim2 = [w for w in json.load(open("words.json", encoding="utf8")) if 188.9 <= w["s"] < 192.8]   # "entre em contato… sem custo."
words = sorted(words + vir + vit + fim + fim2 + cham, key=lambda w: w["s"])

R = [(0.0, 2.64), (5.36, 9.86), (10.04, 14.64), (15.14, 19.42), (21.46, 23.86), (24.08, 31.26),
     (35.24, 44.18), (46.54, 51.64), (52.46, 57.10), (60.04, 63.0), (66.44, 69.30), (69.74, 72.28), (72.46, 76.16),
     (86.78, 91.92), (92.20, 95.32), (95.66, 103.14), (136.29, 140.74), (141.20, 142.08),
     (142.46, 145.34), (145.82, 151.68), (154.64, 157.42), (183.84, 188.78), (188.94, 192.72), (175.60, 176.60)]
keep, kept = [], []
for a, b in R:
    ws = [w for w in words if w["s"] >= a - 0.05 and w["e"] <= b + 0.12]
    assert ws, (a, b)
    seg = [ws[0]]
    for w in ws[1:]:
        if w["s"] - seg[-1]["e"] > 0.30:
            keep.append([round(seg[0]["s"] - 0.07, 3), round(seg[-1]["e"] + 0.08, 3)]); seg = []
        seg.append(w)
    keep.append([round(seg[0]["s"] - 0.07, 3), round(seg[-1]["e"] + 0.08, 3)])
    kept.append(" ".join(w["w"] for w in ws))
keep[0][0] = 0.0
keep[-1][1] = 178.6      # "Pode me chamar." + ~2 s olhando para a câmera em silêncio
json.dump(keep, open("keep.json", "w"), indent=0)
tot = sum(e - s for s, e in keep)
print(len(keep), "trechos", f"{tot:.1f}s bruto -> ~{tot/1.07:.1f}s a 1.07x")
print("\n".join(kept))
