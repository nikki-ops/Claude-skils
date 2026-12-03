"""SFX for the 5.5 s «Мультфабрика» TG banner. numpy only. usage: python3 banner_sfx.py out.wav"""
import sys, wave
import numpy as np
SR = 48000; T = float(sys.argv[2]) if len(sys.argv) > 2 else 3.0
KN = [0, 0.5, 1.4, T - 0.4, T]; KO = [0, 0.95, 3.25, 4.75, 5.5]
def nt(o):  # original 5.5 s timeline -> new time
    for i in range(4):
        if o <= KO[i + 1]: return KN[i] + (o - KO[i]) / (KO[i + 1] - KO[i]) * (KN[i + 1] - KN[i])
    return T
N = int(SR * T); out = np.zeros(N); rng = np.random.default_rng(5)
def env(n, a=0.002, d=0.1): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def add(t0, s, g=1.0):
    i = int(nt(t0) * SR); j = min(N, i + len(s)); out[i:j] += s[:j - i] * g
noise = lambda n: rng.standard_normal(n)
def whoosh(d, lo, hi, rise=True):
    n = int(SR * d); x = bp(noise(n), lo, hi); e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    if rise: e *= np.linspace(0.4, 1, n)
    return x * e
def sweep(f0, f1, d, a=0.002, dec=0.08):
    n = int(SR * d); f = np.linspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR; return np.sin(ph) * env(n, a, dec)
def tick(f=3500): n = int(SR * 0.02); return (bp(noise(n), f * 0.6, f * 2) + 0.3 * np.sin(2 * np.pi * f * np.arange(n) / SR)) * env(n, 0.0005, 0.004)
def key_click(): n = int(SR * 0.03); return bp(noise(n), 1500, 7000) * env(n, 0.0005, 0.006) + 0.4 * bp(noise(n), 150, 600) * env(n, 0.001, 0.01)
def ding(f=1318):
    n = int(SR * 0.6); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for a, r, k in [(1, 1, 6), (0.4, 2, 9), (0.2, 3, 14)]) * np.minimum(1, t / 0.002)
add(0.0, whoosh(0.4, 400, 3000), 0.5)                     # card in
add(0.12, whoosh(0.45, 800, 6000), 0.45)                  # head flight
add(0.95, sweep(180, 620, 0.18, dec=0.06), 0.8)          # landing pop
add(0.95, bp(noise(int(SR * 0.1)), 60, 400) * env(int(SR * 0.1), 0.001, 0.03), 0.8)
for i in range(12): add(0.98 + i * 0.05, sweep(900 + i * 60, 1400 + i * 60, 0.05, dec=0.015), 0.25)   # logo letters
for i in range(28): add(1.6 + i * 0.034 + rng.random() * 0.006, key_click(), 0.5)                     # slogan typing
add(2.28, whoosh(0.3, 1200, 7000), 0.4); add(2.5, sweep(500, 900, 0.12, dec=0.04), 0.4)              # bar up
for i in range(12): add(2.6 + i * 0.05, key_click(), 0.4)                                              # query typing
add(3.25, ding(), 0.35)                                                                                # found
add(3.78, sweep(1200, 2200, 0.08, dec=0.03), 0.3)                                                      # wink
add(4.75, sweep(700, 160, 0.45, dec=0.25), 0.45); add(4.75, whoosh(0.4, 300, 2500, rise=False), 0.4)  # bar falls
add(5.1, whoosh(0.4, 300, 4000), 0.55)                                                                 # card out
out = out / np.abs(out).max() * 0.8
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
