"""Música i efectes dels reels, sintetitzats aquí mateix (cap mostra ni cançó de ningú). Entrada (stdin): {dur, so: [[t, nom, volum]], musica, llavor}. Sortida: WAV."""
import json, sys, wave
import numpy as np
from scipy.signal import lfilter, fftconvolve, butter

SR = 44100
P = json.load(sys.stdin); N = int((P['dur'] + .05) * SR); R = np.random.default_rng(100 + P['llavor'])
T = lambda d: np.arange(int(d * SR)) / SR
env = lambda d, a=.004, k=6: np.minimum(1, T(d) / a) * np.exp(-k * T(d) / d)
soroll = lambda d: R.uniform(-1, 1, int(d * SR))
def banda(x, a, b): B = butter(2, [a / SR * 2, min(b, 20000) / SR * 2], 'band'); return lfilter(*B, x)
def baix(x, f): return lfilter(*butter(2, f / SR * 2), x)
def escombra(a, b, d): f = np.geomspace(a, b, int(d * SR)); return np.sin(2 * np.pi * np.cumsum(f) / SR)

# ---- Instruments
def corda(f, d=1.6, br=.996):
    n = int(SR / f - .5); x = np.zeros(int(d * SR)); x[:n] = baix(soroll(n / SR + .01)[:n], 5200); a = np.zeros(n + 2); a[0] = 1; a[n] = a[n + 1] = -br / 2
    return lfilter([1], a, x) * np.minimum(1, (d - T(d)) / .1)
marimba = lambda f, d=.7: (np.sin(2 * np.pi * f * T(d)) * env(d, .002, 7) + .28 * np.sin(2 * np.pi * f * 3.93 * T(d)) * env(d, .001, 26))
celesta = lambda f, d=1.3: (np.sin(2 * np.pi * f * T(d)) + .3 * np.sin(4 * np.pi * f * T(d)) * np.exp(-4 * T(d)) + .14 * np.sin(2 * np.pi * f * 5.4 * T(d)) * np.exp(-14 * T(d))) * env(d, .002, 5)
piano = lambda f, d=1.8: np.sin(2 * np.pi * f * T(d) + 1.1 * np.exp(-3 * T(d)) * np.sin(2 * np.pi * f * T(d))) * env(d, .006, 4.5)
pizz = lambda f, d=.45: corda(f, d, .982) * np.exp(-5 * T(d))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---- Efectes
def junts(*P_):
    x = np.zeros(max(int(o * SR) + len(y) for o, y in P_))
    for o, y in P_: x[int(o * SR):int(o * SR) + len(y)] += y
    return x
def campana(d=1.5): return sum(a * np.sin(2 * np.pi * 415 * k * T(d)) * np.exp(-q * T(d)) for k, a, q in [(1, 1, 2.6), (2.01, .6, 3.4), (2.42, .4, 4), (3.02, .3, 6), (4.6, .2, 10)]) * .5
def bitxo(k):
    if k == 0: b = escombra(420, 170, .13) * env(.13, .006, 4) + .5 * baix(soroll(.13), 900)[:int(.13 * SR)] * env(.13); z = np.zeros(int(.09 * SR)); return np.concatenate([b, z, b * .95])
    if k == 1: d = .55; f = 520 + 330 * np.sin(np.pi * T(d) / d); x = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(x) + .5 * np.sin(2 * x) + .3 * np.sin(3 * x)) * np.sin(np.pi * T(d) / d) ** .6 * .5
    if k == 2: return np.concatenate([np.concatenate([(lambda x: (np.sin(x) + .6 * np.sin(2 * x) + .4 * np.sin(3 * x)) * np.sin(np.pi * T(q) / q) ** .5 * .4)(2 * np.pi * np.cumsum(np.linspace(a, b, int(q * SR))) / SR), np.zeros(int(.03 * SR))]) for a, b, q in [(620, 700, .1), (700, 760, .1), (820, 1000, .16), (1000, 620, .42)]])
    if k == 3: b = escombra(2600, 3900, .07) * env(.07, .004, 3) * .5; z = np.zeros(int(.1 * SR)); return np.concatenate([b, z, b, z, b])
    d = .7; x = 2 * np.pi * np.cumsum(430 + 26 * np.sin(2 * np.pi * 9 * T(d))) / SR; return (np.sin(x) + .7 * np.sin(2 * x) + .5 * np.sin(3 * x) + .3 * np.sin(4 * x)) * np.sin(np.pi * T(d) / d) ** .5 * (.75 + .25 * np.sin(2 * np.pi * 9 * T(d))) * .3
def pluja(v): d = min(2.6, P['dur']); x = banda(soroll(d), 900, 9000) * .5 + baix(soroll(d), 600) * v; return x * np.minimum(1, T(d) / .3) * np.minimum(1, (d - T(d)) / .35) * .55
FX = {
    'pop': lambda: escombra(360, 1050, .09) * env(.09, .003, 4) * .8, 'tic': lambda: marimba(1560, .09) * .7, 'toc': lambda: marimba(780, .14) * .9,
    'ding': lambda: junts((0, celesta(1046.5)), (.09, celesta(1568, 1.2))) * .42, 'cop': lambda: (escombra(210, 58, .24) * env(.24, .002, 5) + .28 * banda(soroll(.24), 300, 2600) * env(.24, .001, 22)) * 1.05,
    'fregada': lambda: banda(soroll(.34), 500, 5200) * np.sin(np.pi * T(.34) / .34) ** 2 * .55, 'caixa': lambda: np.concatenate([celesta(2093, .11), celesta(2637, .8)]) * .5, 'campana': campana,
    'mos': lambda: np.concatenate([banda(soroll(.05), 900, 6000) * env(.05, .001, 5), np.zeros(int(.03 * SR)), banda(soroll(.07), 700, 4200) * env(.07, .001, 5)]) * 1.1,
    'truca': lambda: np.concatenate([(np.sin(2 * np.pi * 440 * T(.4)) + np.sin(2 * np.pi * 554 * T(.4))) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 20 * T(.4)))) * .28, np.zeros(int(.25 * SR))] * 2), 'penja': lambda: np.concatenate([np.concatenate([np.sin(2 * np.pi * 425 * T(.16)) * .4, np.zeros(int(.1 * SR))])] * 2),
    'porta': lambda: baix(soroll(.35), 420) * env(.35, .002, 9) * 3.2, 'crac': lambda: junts(*[(o, banda(soroll(.05), 1500, 9000) * env(.05, .0006, 6) * a) for o, a in [(0, 1.6), (.045, .8), (.09, 1), (.16, .5), (.22, .4)]]), 'encongeix': lambda: escombra(900, 170, .4) * np.minimum(1, T(.4) / .02) * .5,
}
L = np.zeros((2, N)); sec = np.zeros((2, N))
def posa(x, t, v=1, pan=0, on=L):
    i = int(t * SR); x = x[:max(0, N - i)]
    if i >= 0 and len(x): on[0, i:i + len(x)] += x * v * (1 - max(0, pan)); on[1, i:i + len(x)] += x * v * (1 + min(0, pan))
for t, n, v in P['so']: posa(pluja(v) if n == 'pluja' else bitxo(int(n[-1])) if n.startswith('bitxo') else FX[n](), t, v * .5 * (.6 if n == 'pluja' else 1), 0 if n in ('cop', 'pluja') else float(R.uniform(-.2, .2)))

# ---- Música: quatre compassos que tornen, amb una melodia nova per a cada reel
PROG = [[0, 9, 5, 7], [0, 5, 9, 7], [0, 4, 5, 7], [5, 7, 4, 9]]; MENOR = {9, 4, 2}; ESC = [0, 2, 4, 7, 9]
def musica(tipus):
    bpm = {'passeig': 96, 'trapella': 116, 'concurs': 108, 'mandra': 78, 'gebre': 84}[tipus]; b = 60 / bpm; to = 60 + int(R.integers(-3, 5)); pr = PROG[int(R.integers(len(PROG)))]; mel = [[int(R.choice(ESC)) if R.random() < p else None for p in (.95, .35, .6, .45, .85, .35, .55, .3)] for _ in range(2)]
    k = 0
    while k * 4 * b < P['dur']:
        g = pr[k % 4]; ac = [g, g + (3 if g in MENOR else 4), g + 7]; t0 = k * 4 * b; frase = mel[(k // 2) % 2]
        for e in range(8):
            t = t0 + e * b / 2 + float(R.uniform(0, .006)); m = frase[e]; nota = None if m is None else to + 12 + (m if m - g % 12 not in (1, -1) else m + 2)
            if tipus == 'passeig': posa(corda(hz(to - 12 + [ac[0], ac[2], ac[1] + 12, ac[2], ac[0] + 12, ac[2], ac[1] + 12, ac[2]][e])), t, .3, -.25, sec); nota and e % 2 == 0 and posa(marimba(hz(nota)), t, .2, .3, sec)
            elif tipus == 'trapella': (e % 4 == 0) and posa(pizz(hz(to - 24 + [ac[0], ac[2]][e // 4 % 2]), .5), t, .75, 0, sec); (e % 2 == 1) and [posa(pizz(hz(to + a)), t, .3, -.2, sec) for a in ac[1:]]; nota and posa(pizz(hz(nota), .4), t, .42, .3, sec)
            elif tipus == 'concurs': posa(marimba(hz(to - 12 + ac[e % 3]), .35), t, .22, -.2, sec); (e % 4 == 0) and posa(marimba(hz(to - 24 + ac[0]), .6), t, .5, 0, sec); posa(banda(soroll(.03), 6000, 14000) * env(.03, .001, 6), t, .1 if e % 2 else .05, .3, sec); nota and e in (0, 3, 6) and posa(marimba(hz(nota)), t, .2, .2, sec)
            elif tipus == 'mandra': (e in (0, 3)) and [posa(piano(hz(to - 12 + a)), t, .2, -.1, sec) for a in ac]; nota and e % 2 == 0 and posa(piano(hz(nota), 1.2), t, .14, .25, sec)
            else: posa(celesta(hz(to + 12 + ac[[0, 2, 1, 2][e % 4]]), .9), t, .11, -.25, sec); (e == 0) and [posa(piano(hz(to - 12 + a), 2.4), t, .13, 0, sec) for a in ac]; nota and e % 4 == 0 and posa(celesta(hz(nota + 12)), t, .13, .3, sec)
        k += 1
if P['musica'] != 'cap': musica(P['musica'])
eco = soroll(1.1) * np.exp(-6 * T(1.1)); eco2 = soroll(1.1) * np.exp(-6 * T(1.1)); H = [baix(eco, 4200) * .02, baix(eco2, 4200) * .02]
sec = sec + np.stack([fftconvolve(sec[c], H[c])[:N] * 1.4 for c in (0, 1)]); L = L + np.stack([fftconvolve(L[c], H[c])[:N] * .6 for c in (0, 1)])
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-9
sec *= .052 / rms(sec); L *= min(1.6, .62 / (np.abs(L).max() + 1e-9))
pic = np.convolve(np.abs(L).max(0), np.ones(2205) / 2205, 'same'); X = sec * (1 - .45 * np.clip(pic / .12, 0, 1)) + L
X *= np.minimum(1, np.arange(N) / (.01 * SR)) * np.minimum(1, (N - np.arange(N)) / (.5 * SR)); X = np.tanh(X * 1.35) * .86
with wave.open(sys.argv[1], 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((X.T * 32767).astype('<i2').tobytes())
