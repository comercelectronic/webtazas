"""El público: aplausos, ovación y un «uuuh», hechos persona a persona. Uso: python3 grada.py <carpeta de salida>"""
import sys
import numpy as np
import estudio as E
from estudio import SR, pasa, st

VOCAL = {'a': (760, 1250, 2600), 'o': (470, 850, 2500), 'u': (340, 720, 2300), 'e': (560, 1800, 2550)}


def palma(r):
    n = int(.05 * SR); t = np.arange(n) / SR; f = r.uniform(750, 2300); y = pasa(r.normal(size=n), [f * .62, f * 1.6], 'band', 1) * np.exp(-t / r.uniform(.0035, .010)) * np.minimum(1, t / .0004); return y / np.abs(y).max()


def aplaude(dur, gente, r, entra=.25, sale=.45):
    """Cada persona tiene su ritmo, su sitio y su manera de dar palmas, y no todas empiezan ni paran a la vez."""
    y = np.zeros((int((dur + .3) * SR), 2)); banco = [palma(r) for _ in range(70)]
    for _ in range(gente):
        ritmo, mano, lejos, pan = r.uniform(.17, .29), banco[r.integers(70)], r.uniform(.12, 1) ** 1.6, r.uniform(-1, 1); t = r.exponential(entra * dur * .35); fin = dur * (1 - sale * r.random() ** 1.4)
        while t < fin:
            i = int(t * SR); y[i:i + len(mano)] += st(mano * lejos * r.uniform(.6, 1), pan); t += ritmo * r.uniform(.88, 1.14)
    return y


def voz(dur, f0, vocal, r, sube=1.0, baja=1.0):
    """Una voz: pulso de garganta que pasa por la boca puesta en una vocal."""
    n = int(dur * SR); t = np.arange(n) / n; tiembla = 1 + .012 * np.sin(2 * np.pi * r.uniform(4.5, 7) * t * dur + r.random() * 6) + .01 * np.interp(t, np.linspace(0, 1, 12), r.normal(size=12)); f = f0 * tiembla * np.interp(t, [0, .22, .6, 1], [.82, sube, sube * .97, baja])
    g = pasa(E.sierra(f, n, r.random()), 2600, 'low', 1) + r.normal(size=n) * .10; k = r.uniform(.9, 1.13); y = sum(pasa(g, [q * k * .9, q * k * 1.11], 'band', 1) * v for q, v in zip(VOCAL[vocal], (1, .62, .26))); e = np.minimum(1, t * dur / r.uniform(.05, .16)) * np.minimum(1, (1 - t) * 3.2) ** 1.3
    y = y * e; return y / np.abs(y).max()


def coro(dur, gente, r, vocales, tonos, sube, baja, entra=.22):
    y = np.zeros((int((dur + .6) * SR), 2))
    for _ in range(gente):
        d = dur * r.uniform(.5, .92); v = voz(d, r.uniform(*tonos[r.integers(len(tonos))]), vocales[r.integers(len(vocales))], r, r.uniform(1.0, sube), r.uniform(baja, 1)); i = int(r.exponential(entra) * SR); v = v[:max(0, len(y) - i)]; y[i:i + len(v)] += st(v * r.uniform(.2, 1), r.uniform(-1, 1))
    return y


def sala(x, r, largo=1.5):
    n = int(largo * SR); t = np.arange(n) / SR; o = np.zeros((len(x) + n, 2))
    for c in (0, 1):
        h = pasa(r.normal(size=n), 4200, 'low', 1) * np.exp(-t / largo * 5); h /= np.sqrt((h ** 2).sum()); w = E.fftconvolve(x[:, c], h); o[:len(w), c] = w * .55
    o[:len(x)] += x; return o


def cierra(x, dur, fuerte):
    n = int(dur * SR); x = x[:n]; x = x * np.minimum(1, (n - np.arange(len(x))) / (.5 * SR))[:, None]; x = np.stack([pasa(x[:, c], 160, 'high', 2) for c in (0, 1)], 1); x = x * E.dbs(fuerte - E.pesa(x)); return np.tanh(x * 1.1) / 1.1


def guarda(x, ruta, kb):
    import subprocess, os
    E.sf.write(ruta + '.wav', x, SR, subtype='PCM_16'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', ruta + '.wav', '-codec:a', 'libmp3lame', '-b:a', f'{kb}k', '-map_metadata', '-1', ruta + '.mp3'], check=True); os.remove(ruta + '.wav'); print(os.path.basename(ruta), len(x) / SR, 's', os.path.getsize(ruta + '.mp3') // 1000, 'KB', 'pico', round(float(np.abs(x).max()), 2))


if __name__ == '__main__':
    sal = sys.argv[1]; r = np.random.default_rng(4); H, M = (125, 235), (230, 430); rms = lambda y: y / np.sqrt((y ** 2).mean())

    def junta(a, b, v):
        n = max(len(a), len(b)); o = np.zeros((n, 2)); o[:len(a)] += rms(a); o[:len(b)] += rms(b) * v; return o

    guarda(cierra(sala(junta(aplaude(3.0, 170, r), coro(2.0, 26, r, 'ae', (H, M), 1.25, .8), .55), r), 3.4, -18), f'{sal}/aplauso', 80)
    guarda(cierra(sala(junta(aplaude(5.2, 260, r, .15, .4), coro(4.2, 70, r, 'aeo', (H, M, M), 1.35, .75, .5), .95), r, 1.9), 5.8, -17), f'{sal}/ovacion', 80)
    guarda(cierra(sala(rms(coro(1.35, 60, r, 'uo', (H, H, M), 1.12, .62, .07)), r, 1.3), 2.0, -19), f'{sal}/uuuh', 80)
