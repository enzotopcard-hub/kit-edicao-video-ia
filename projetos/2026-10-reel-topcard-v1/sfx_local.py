"""Efeitos sonoros sintetizados localmente (substitui a ElevenLabs quando não há acesso)."""
import numpy as np, wave
SR = 48000
rng = np.random.default_rng(7)
def t(d): return np.arange(int(SR * d)) / SR
def env(n, a, r): # ataque/decay exponencial
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-x / r)
def bandnoise(d, f0, f1, q=0.15):
    n = int(SR * d); X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR)
    out = np.zeros(n); seg = 24; L = n // seg
    for i in range(seg):  # varre a banda ao longo do tempo
        fc = f0 * (f1 / f0) ** (i / (seg - 1)); w = np.exp(-((np.log(f + 1) - np.log(fc)) ** 2) / (2 * q * 4))
        y = np.fft.irfft(X * w, n); win = np.zeros(n); win[i * L:(i + 1) * L + L] = np.hanning(min(2 * L, n - i * L))[:len(win[i * L:(i + 1) * L + L])]
        out += y * win
    return out
def tone(d, f, dec, h=(1,), a=0.002):
    x = t(d); s = sum(np.sin(2 * np.pi * f * (k + 1) * x) * (1 / (k + 1)) ** 1.2 * hk for k, hk in enumerate(h))
    return s * env(len(x), a, dec)
def save(name, y):
    y = y / (np.max(np.abs(y)) + 1e-9) * 10 ** (-3 / 20)
    fade = min(len(y), int(SR * 0.004)); y[-fade:] *= np.linspace(1, 0, fade)
    st = np.stack([y, y], 1); d = (st * 32767).astype(np.int16)
    with wave.open(f"sfxn/{name}.wav", "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
def bell(n, d): return np.sin(np.pi * np.linspace(0, 1, n)) ** d
w = bandnoise(0.6, 300, 3000); save("whoosh", w * bell(len(w), 1.5))
w = bandnoise(0.35, 1500, 6000, 0.1); save("swish", w * bell(len(w), 2.5))
x = t(0.12); save("pop", np.sin(2 * np.pi * (500 + 900 * np.exp(-x / 0.02)) * x) * env(len(x), 0.001, 0.035))
x = t(0.06); save("tick", np.sin(2 * np.pi * 2600 * x) * env(len(x), 0.0005, 0.008) + 0.3 * rng.standard_normal(len(x)) * env(len(x), 0.0002, 0.003))
x = t(0.7); save("thud", np.sin(2 * np.pi * (48 + 70 * np.exp(-x / 0.05)) * x) * env(len(x), 0.002, 0.18) + 0.15 * bandnoise(0.7, 200, 120) * env(len(x), 0.001, 0.05))
a = tone(1.0, 1318.5, 0.35, (1, .3, .15)); b = np.concatenate([np.zeros(int(SR * .11)), tone(0.89, 1975.5, 0.4, (1, .3, .15))]); m_ = min(len(a), len(b)); save("chime", a[:m_] + b[:m_])
N = int(SR * 1.2); fit = lambda y: np.pad(y, (0, max(0, N - len(y))))[:N]
sh = sum(fit(np.concatenate([np.zeros(int(SR * i * 0.07)), tone(1.2 - i * 0.07, f, 0.25, (1, .2))])) for i, f in enumerate([2637, 3136, 3520, 3951, 4699, 5274]))
save("shimmer", sh + 0.15 * fit(bandnoise(1.2, 6000, 9000, 0.1)) * bell(N, 2))
x = t(0.3); save("coin", sum(np.sin(2 * np.pi * f * x) * env(len(x), 0.0005, dd) for f, dd in [(2093, .12), (3520, .09), (5274, .06), (6400, .04)]))
x = t(0.35); sq = np.sign(np.sin(2 * np.pi * 140 * x)); save("error", (np.sin(2 * np.pi * 140 * x) + 0.35 * sq) * env(len(x), 0.004, 0.09) * (1 + 0.6 * (x > 0.16)) * np.where((x > 0.13) & (x < 0.17), 0.1, 1))
w = bandnoise(0.45, 400, 5000, 0.12); save("zoom", w * np.linspace(0.2, 1, len(w)) ** 2 * bell(len(w), 0.4))
w = bandnoise(0.4, 900, 4500, 0.12); save("send", w * bell(len(w), 2) + 0.4 * tone(0.4, 1760, 0.06))
w = bandnoise(0.32, 2500, 3500, 0.25); save("strike", w * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * t(0.32))) * bell(len(w), 0.6))

# extras deste vídeo (mesmas funções): whoosh grave do gancho, subida da virada, brilho curto, clique
x = t(0.9); w = bandnoise(0.9, 90, 700, 0.18); save("whooshlow", w * bell(len(w), 1.2) + 0.35 * np.sin(2 * np.pi * (40 + 25 * x) * x) * bell(len(x), 1.5))
w = bandnoise(1.0, 300, 6000, 0.12); save("rise", w * np.linspace(0.05, 1, len(w)) ** 1.6 * bell(len(w), 0.3))
M = int(SR * 0.8); fit8 = lambda y: np.pad(y, (0, max(0, M - len(y))))[:M]
save("sparkle", sum(fit8(np.concatenate([np.zeros(int(SR * i * 0.05)), tone(0.8 - i * 0.05, f, 0.12, (1, .2))])) for i, f in enumerate([3520, 4699, 3951, 5274])))
x = t(0.08); save("click", np.sin(2 * np.pi * 1400 * x) * env(len(x), 0.0005, 0.012) + 0.4 * rng.standard_normal(len(x)) * env(len(x), 0.0002, 0.004))
print("ok")
