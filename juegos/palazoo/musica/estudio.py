"""Estudio: sintetizadores, percusión, efectos y mezcla para las canciones de Palazoo.
La percusión de verdad sale de los sonidos de Sonic Pi (freesound.org, licencia CC0). Todo lo demás se calcula aquí."""
import numpy as np, soundfile as sf
from functools import lru_cache
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly

SR = 44100
rng = np.random.default_rng(7)
hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)
NOTAS = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def nota(s):
    """'F#3' o 'Bb2' en número de nota MIDI."""
    a, i = NOTAS[s[0]], 1
    while s[i] in '#b':
        a += 1 if s[i] == '#' else -1
        i += 1
    return a + 12 * (int(s[i:]) + 1)


def eje(d):
    return np.arange(int(d * SR)) / SR


def curva(n, a, d, s, r, dur):
    """Envolvente: ataque, caída, sostenido y final. dur: hasta que se suelta la nota."""
    t = np.arange(n) / SR
    e = np.where(t < a, t / max(a, 1e-4), s + (1 - s) * np.exp(-(t - a) / max(d, 1e-4)))
    fin = np.interp(dur, t, e) if n else 0
    return np.where(t < dur, e, fin * np.exp(-(t - dur) / max(r, 1e-4) * 3.2))


def sierra(f, n, fase=0.0):
    """Diente de sierra sin ruido digital (polyBLEP). f puede variar en el tiempo."""
    dt = np.broadcast_to(np.asarray(f, float) / SR, (n,))
    p = (fase + np.cumsum(dt)) % 1.0
    y = 2 * p - 1
    a = p < dt
    x = p[a] / dt[a]
    y = y.copy()
    y[a] -= x + x - x * x - 1
    b = p > 1 - dt
    x = (p[b] - 1) / dt[b]
    y[b] -= x * x + x + x + 1
    return y


def cuadrada(f, n, ancho=.5, fase=0.0):
    return (sierra(f, n, fase) - sierra(f, n, fase + ancho)) * .5


def seno(f, n, fase=0.0):
    return np.sin(2 * np.pi * (fase + np.cumsum(np.broadcast_to(np.asarray(f, float) / SR, (n,)))))


def pasa(x, f, tipo='low', orden=2):
    f = np.clip(f, 20, SR * .45) if np.isscalar(f) else f
    return sosfilt(butter(orden, f, tipo, fs=SR, output='sos'), x, axis=0)


def barre(x, fc, q=1.0, bloque=96):
    """Paso bajo resonante con el corte moviéndose (fc: un valor por muestra)."""
    y, z = np.empty_like(x), np.zeros((1, 2))
    for i in range(0, len(x), bloque):
        w = 2 * np.pi * min(max(fc[i], 30), SR * .42) / SR
        al, c = np.sin(w) / (2 * q), np.cos(w)
        sos = np.array([[(1 - c) / 2, 1 - c, (1 - c) / 2, 1 + al, -2 * c, 1 - al]]) / (1 + al)
        y[i:i + bloque], z = sosfilt(sos, x[i:i + bloque], zi=z)
    return y


def satura(x, k):
    """Distorsión suave, calculada al doble de muestras para que no chirríe."""
    return resample_poly(np.tanh(resample_poly(x, 2, 1, axis=0) * k), 1, 2, axis=0)[:len(x)] / np.tanh(k)


def st(x, pan=0.0):
    """A estéreo, con la misma fuerza en cualquier posición."""
    a = (pan + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.2


# ---------- Instrumentos: cada uno devuelve una nota en estéreo ----------
@lru_cache(None)
def super(m, dur, corte=5200, cola=.25, ancho=.13, ataque=.004, env=0.0):
    """Muro de sierras desafinadas, para acordes grandes."""
    n = int((dur + cola * 1.6) * SR); f = hz(m); r = np.random.default_rng(m * 7 + 1); y = np.zeros((n, 2))
    for i, d in enumerate(np.linspace(-1, 1, 7)):
        y += st(sierra(f * 2 ** (d * ancho / 12), n, r.random()), d * .85 * (-1 if i % 2 else 1))
    y /= 7; e = curva(n, ataque, .5, .75, cola, dur)[:, None]; fc = corte * (1 - env + env * np.exp(-np.arange(n) / SR / .16))
    return np.stack([barre(y[:, k], fc, .8) for k in (0, 1)], 1) * e * 1.6


@lru_cache(None)
def pluma(m, dur, corte=4200, caida=.16, onda='s', q=1.4):
    """Pulsado corto y brillante."""
    n = int((dur * .4 + caida * 5) * SR); f = hz(m); r = np.random.default_rng(m); g = (lambda ff: cuadrada(ff, n, .32, r.random())) if onda == 'c' else (lambda ff: sierra(ff, n, r.random()))
    t = np.arange(n) / SR; fc = 260 + corte * np.exp(-t / (caida * .6)) + f; e = curva(n, .002, caida, 0, .1, n / SR)
    return np.stack([barre(g(f * 2 ** (d / 1200)), fc, q) for d in (-7, 7)], 1) * e[:, None] * 1.1


@lru_cache(None)
def marimba(m, dur):
    n = int(.55 * SR); f = hz(m); t = np.arange(n) / SR
    y = np.sin(2 * np.pi * f * t) * np.exp(-t / .19) + .42 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / .055) + .16 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / .02)
    return st(y * np.minimum(1, t / .001), (m % 5 - 2) * .14)


@lru_cache(None)
def campana(m, dur, cola=.9):
    """Campana de FM, para detalles por arriba."""
    n = int((cola * 2) * SR); f = hz(m); t = np.arange(n) / SR; md = np.sin(2 * np.pi * f * 3.5 * t) * 2.1 * np.exp(-t / (cola * .28))
    return np.stack([np.sin(2 * np.pi * f * (1 + s) * t + md) for s in (-.0012, .0012)], 1) * (np.exp(-t / (cola * .55)) * np.minimum(1, t / .002))[:, None]


@lru_cache(None)
def cencerro(m, dur, sucio=2.6):
    """Cencerro de caja de ritmos, afinado: el sonido del phonk."""
    n = int((.16 + dur * .7) * SR); f = hz(m); t = np.arange(n) / SR; y = cuadrada(f, n, .5) * .62 + cuadrada(f * 1.4953, n, .5, .3) * .5
    y = pasa(pasa(y, [f * .8, min(f * 7.5, 15000)], 'band', 1), 260, 'high', 1) * (.62 * np.exp(-t / .022) + .5 * np.exp(-t / (.09 + dur * .22))) * np.minimum(1, t / .0008)
    return st(satura(y * 1.3, sucio)) * .8


@lru_cache(None)
def ocho(m, dur, desde=0, golpe=1.0, sucio=2.2, caida=.5):
    """Bajo 808: seno que baja, con la distorsión justa para que suene en un altavoz de móvil."""
    n = int((dur + .06) * SR); t = np.arange(n) / SR; f0 = hz(m); f = f0 * (1 + golpe * 1.8 * np.exp(-t / .018)); f = f * 2 ** ((desde * np.exp(-t / .045)) / 12) if desde else f
    y = seno(f, n) * np.exp(-t / caida) * np.minimum(1, t / .0015) * np.minimum(1, np.maximum(0, (n / SR - t) / .05)); y = satura(y, sucio)
    return st(y + .22 * pasa(satura(y, 6), [180, 1500], 'band', 1))


@lru_cache(None)
def grun(m, dur, abre=1500, vueltas=2.0, fm=1.5):
    """Bajo de casa dura: FM con el filtro abriendo y cerrando."""
    n = int((dur + .05) * SR); t = np.arange(n) / SR; f = hz(m); lfo = .5 - .5 * np.cos(2 * np.pi * vueltas * t / max(dur, .05)); md = np.sin(2 * np.pi * f * t) * fm * (1 + 2.2 * lfo)
    y = np.sin(2 * np.pi * f * t + md) * .7 + cuadrada(f, n, .42) * .5; y = barre(y, 180 + abre * lfo ** 1.4 + 500 * np.exp(-t / .03), 2.4); e = np.minimum(1, t / .002) * np.minimum(1, np.maximum(0, (dur + .04 - t) / .035))
    y = satura(y * e, 2.4); s = np.sin(2 * np.pi * f * t) * e * .8; hi = pasa(y, 170, 'high', 1); w = np.stack([hi, np.roll(hi, int(.0065 * SR))], 1)
    return w * .75 + st(s) * .7


@lru_cache(None)
def reese(m, dur, corte=900):
    """Bajo ancho de drum and bass: sierras que se pelean entre sí."""
    n = int((dur + .08) * SR); t = np.arange(n) / SR; f = hz(m); L = sierra(f * .9935, n, .1) + sierra(f * 1.0065, n, .6); R = sierra(f * .9955, n, .35) + sierra(f * 1.0082, n, .8)
    fc = corte * (.75 + .45 * np.sin(2 * np.pi * .9 * t + m)); y = np.stack([barre(x, fc, 1.1) for x in (L, R)], 1); y = satura(y * .6, 2.0); hi = np.stack([pasa(y[:, k], 130, 'high', 2) for k in (0, 1)], 1)
    e = np.minimum(1, t / .006) * np.minimum(1, np.maximum(0, (dur + .06 - t) / .06)); return (hi + st(np.sin(2 * np.pi * f * t)) * .62) * e[:, None]


@lru_cache(None)
def bajo(m, dur, corte=900, q=1.6, onda='s'):
    """Bajo pulsado, corto y redondo."""
    n = int((dur + .06) * SR); t = np.arange(n) / SR; f = hz(m); o = sierra(f, n) if onda == 's' else cuadrada(f, n, .5); y = barre(o, 110 + corte * np.exp(-t / .11), q) + np.sin(2 * np.pi * f * t) * .75
    return st(satura(y * np.minimum(1, t / .002) * np.minimum(1, np.maximum(0, (dur + .05 - t) / .045)), 1.5))


@lru_cache(None)
def metal(m, dur):
    """Golpe de metales: sierras con el filtro entrando tarde."""
    n = int((dur + .25) * SR); t = np.arange(n) / SR; y = np.zeros((n, 2)); f = hz(m) * (1 - .012 * np.exp(-t / .03))
    for i, d in enumerate((-9, -3, 4, 10)):
        y += st(sierra(f * 2 ** (d / 1200), n, i * .23), (-.7, -.2, .25, .7)[i])
    fc = 300 + 3600 * np.minimum(1, t / .045) * np.exp(-t / .55); return satura(np.stack([barre(y[:, k] / 4, fc, .9) for k in (0, 1)], 1), 1.6) * curva(n, .012, .4, .6, .14, dur)[:, None]


@lru_cache(None)
def colchon(m, dur, corte=1700):
    """Fondo suave y ancho."""
    n = int((dur + 1.0) * SR); t = np.arange(n) / SR; y = np.zeros((n, 2)); r = np.random.default_rng(m)
    for i, d in enumerate((-11, -4, 5, 12)):
        y += st(sierra(hz(m) * 2 ** ((d + 3 * np.sin(2 * np.pi * (.17 + i * .05) * t)) / 1200), n, r.random()), (-.9, .4, -.4, .9)[i])
    return np.stack([pasa(y[:, k] / 4, corte, 'low', 2) for k in (0, 1)], 1) * curva(n, .22, 1, .85, .8, dur)[:, None]


# ---------- Percusión ----------
MUESTRAS = ''


@lru_cache(None)
def muestra(nombre, tono=0.0, largo=0.0, corta=0):
    """Un sonido grabado, afinado (tono en semitonos), recortado y sin silencio delante."""
    x, sr = sf.read(f'{MUESTRAS}/{nombre}.flac', always_2d=True); x = x if x.shape[1] == 2 else np.repeat(x, 2, 1); x = x[:, :2]; k = 2 ** (tono / 12) * sr / SR
    if abs(k - 1) > 1e-4:
        i = np.arange(0, len(x) - 1, k); x = np.stack([np.interp(i, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    m = np.abs(x).max(1); a = np.argmax(m > m.max() * .04); x = x[max(0, a - 24):]
    if corta:
        x = np.stack([pasa(x[:, c], corta, 'high', 2) for c in (0, 1)], 1)
    if largo:
        n = min(len(x), int(largo * SR)); x = x[:n] * np.minimum(1, (n - np.arange(n)) / (n * .35))[:, None]
    return x / np.abs(x).max()


@lru_cache(None)
def palmada(largo=.16, tono=1.0):
    n = int((largo + .12) * SR); t = np.arange(n) / SR; r = np.random.default_rng(3); y = np.zeros((n, 2)); e = np.zeros(n)
    for d in (0, .011, .021, .031):
        e += np.where(t >= d, np.exp(-(t - d) / .006), 0)
    e += np.where(t >= .031, np.exp(-(t - .031) / (largo * .45)), 0) * .8
    for c in (0, 1):
        z = r.normal(size=n); y[:, c] = pasa(z, [900 * tono, 3400 * tono], 'band', 1) + .35 * pasa(z, [3800, 9000], 'band', 1)
    y = y * e[:, None]; return y / np.abs(y).max()


@lru_cache(None)
def charles(largo=.045, brillo=8000):
    """Charles: seis cuadradas que no casan, más ruido."""
    n = int(max(.12, largo * 5) * SR); t = np.arange(n) / SR; r = np.random.default_rng(11); y = sum(cuadrada(f * 1.62, n, .5, r.random()) for f in (263, 400, 421, 474, 587, 845)) / 6
    z = np.stack([pasa(y * .8 + r.normal(size=n) * .55, brillo, 'high', 3) for _ in (0, 1)], 1) * (np.exp(-t / largo) * np.minimum(1, t / .0006))[:, None]; return z / np.abs(z).max()


@lru_cache(None)
def bombo(f=46, golpe=1.0, largo=.2, clic=.35):
    n = int((largo * 2.6) * SR); t = np.arange(n) / SR; ff = f * (1 + 4.6 * golpe * np.exp(-t / .012) + .9 * np.exp(-t / .05)); y = seno(ff, n) * np.exp(-t / largo) * np.minimum(1, t / .0006)
    y = satura(y, 1.9) + clic * pasa(np.random.default_rng(5).normal(size=n), [1500, 7000], 'band', 1) * np.exp(-t / .004); y *= np.minimum(1, (n - np.arange(n)) / (.02 * SR)); return st(y / np.abs(y).max()) / 1.2 * 1.414


@lru_cache(None)
def subida(dur, a=300, b=9000):
    """Ruido que sube antes de que entre todo."""
    n = int(dur * SR); t = np.arange(n) / n; r = np.random.default_rng(2); fc = a * (b / a) ** (t ** 1.3); y = np.stack([barre(r.normal(size=n), fc, 3.0) for _ in (0, 1)], 1) * (t ** 2)[:, None] * np.minimum(1, (1 - t) * 40)[:, None]
    return y / np.abs(y).max()


@lru_cache(None)
def caida(dur=1.6):
    n = int(dur * SR); t = np.arange(n) / n; r = np.random.default_rng(9); y = np.stack([barre(r.normal(size=n), 7000 * (1 - t) ** 2 + 160, .8) for _ in (0, 1)], 1) * ((1 - t) ** 2.2)[:, None]; y += st(seno(70 * (1 - t) ** 1.2 + 28, n) * (1 - t) ** 1.5) * .7
    return y / np.abs(y).max()


# ---------- Mezcla ----------
def dbs(x):
    return 10 ** (x / 20)


def pesa(x):
    """Curva K: lo fuerte que suena de verdad para un oído (ITU-R BS.1770), en LUFS de la parte que suena."""
    from scipy.signal import lfilter
    y = np.empty_like(x)
    for c in (0, 1):
        a = lfilter([1.53090959, -2.65116903, 1.16916686], [1, -1.66363794, .71265753], x[:, c]); y[:, c] = lfilter([1, -2, 1], [1, -1.98916967, .98919159], a)
    n, h = int(.4 * SR), int(.1 * SR); p = (y ** 2).sum(1); cs = np.concatenate([[0], np.cumsum(p)]); i = np.arange(0, max(1, len(p) - n), h); m = (cs[np.minimum(i + n, len(p))] - cs[i]) / n; l = -.691 + 10 * np.log10(m + 1e-12); g = m[l > -60]
    if not len(g):
        return -99
    u = -.691 + 10 * np.log10(g.mean()) - 10; g = m[l > max(u, -60)]; return -.691 + 10 * np.log10(g.mean())


class Cancion:
    """Una canción que se repite sin que se note el corte: lo que sobra por el final entra por el principio."""

    def __init__(s, bpm, compases, swing=0.0):
        s.bpm, s.comp, s.swing = bpm, compases, swing; s.paso = 60 / bpm / 4; s.n = int(round(compases * 16 * s.paso * SR)); s.pista, s.golpes = {}, []

    def cuando(s, compas, p):
        return (compas * 16 + p + (s.swing if int(p) % 2 else 0)) * s.paso

    def pon(s, pista, x, compas, p=0.0, v=1.0, pan=0.0):
        b = s.pista.setdefault(pista, np.zeros((s.n, 2))); i = int(round(s.cuando(compas, p) * SR)) % s.n; y = x * v
        if pan:
            y = y * np.array([min(1, 1 - pan), min(1, 1 + pan)])
        while len(y):
            k = min(len(y), s.n - i); b[i:i + k] += y[:k]; y = y[k:]; i = 0

    def bombo(s, x, compas, p, v=1.0, agacha=True):
        s.pon('bombo', x, compas, p, v)
        if agacha:
            s.golpes.append((s.cuando(compas, p), v))

    def agacha(s, hondo=.75, vuelve=.16):
        """Cada bombo aparta un momento a los demás: así se nota el golpe."""
        g = np.ones(s.n); m = int(vuelve * 4 * SR); t = np.arange(m) / SR; c = hondo * np.exp(-(np.maximum(0, t - .012) / vuelve) ** 1.6) * np.minimum(1, t / .004 + .3)
        for q, v in s.golpes:
            i = (int(q * SR) + np.arange(m)) % s.n; g[i] = np.minimum(g[i], 1 - c * min(1, v))
        return g[:, None]

    def eco(s, x, pasos=3, vuelve=.42, tono=3800):
        """Eco que va de un lado a otro, a ritmo."""
        d = int(pasos * s.paso * SR); y = np.zeros_like(x); z = np.stack([pasa(np.tile(x.mean(1), 2), [260, tono], 'band', 1)[s.n:]] * 2, 1)
        for i in range(1, 7):
            y[:, i % 2] += np.roll(z[:, 0], d * i) * vuelve ** i
        return y

    def sala(s, x, largo=1.4, tono=6500, antes=.018):
        """Reverberación: una sala inventada con ruido que se apaga."""
        n = int(largo * 1.5 * SR); t = np.arange(n) / SR; r = np.random.default_rng(21); y = np.empty_like(x)
        for c in (0, 1):
            h = pasa(pasa(r.normal(size=n), tono, 'low', 1), 220, 'high', 1) * np.exp(-t / largo * 5.2); h = np.concatenate([np.zeros(int(antes * SR)), h / np.sqrt((h ** 2).sum())]); w = fftconvolve(np.tile(x[:, c], 2), h)[s.n:2 * s.n]; y[:, c] = w
        return y

    def mezcla(s, plan, fuerte=-14.0, sala=1.4, vuelve=.16):
        """plan: pista -> (fuerza en LUFS, cuánto se agacha, reverberación, eco, corte por abajo)."""
        tot, rv, ec = np.zeros((s.n, 2)), np.zeros((s.n, 2)), np.zeros((s.n, 2)); s.niveles = {}
        for k, x in s.pista.items():
            lu, ag, re, de, hp = plan[k]
            if hp:
                x = np.stack([pasa(np.tile(x[:, c], 2), hp, 'high', 2)[s.n:] for c in (0, 1)], 1)
            x = x * dbs(lu - pesa(x)); x = x * s.agacha(ag, vuelve) if ag else x; tot += x; rv += x * re; ec += x * de; s.niveles[k] = pesa(x)
        if np.abs(ec).max() > 0:
            e = s.eco(ec); tot += e; rv += e * .35
        if np.abs(rv).max() > 0:
            tot += s.sala(rv, sala) * .5
        return s.maestro(tot, fuerte)

    def maestro(s, x, fuerte):
        """Graves en el centro, un poco de pegamento, aire por arriba y todas las canciones igual de fuertes."""
        y = np.tile(x, (2, 1)); mid, lat = y.mean(1), (y[:, 0] - y[:, 1]) / 2; lat = pasa(lat, 150, 'high', 2); y = np.stack([mid + lat, mid - lat], 1); y = np.stack([pasa(y[:, c], 40, 'high', 2) for c in (0, 1)], 1); y += .16 * np.stack([pasa(y[:, c], 7500, 'high', 1) for c in (0, 1)], 1)
        y *= dbs(-14 - pesa(y)); e = np.sqrt(pasa((y ** 2).mean(1), 9, 'low', 1).clip(1e-9)); g = np.minimum(1, (e / .2) ** -.32); y = y * g[:, None]
        for _ in range(4):
            y *= dbs(fuerte - pesa(y)); y = satura(y / 1.02, 1.12) * .94 if np.abs(y).max() > .94 else y
        y *= min(1, .93 / np.abs(y).max()); return y[s.n:]


def guarda(x, ruta, kb=112, borde=.12):
    """MP3 con un poco del final delante y un poco del principio detrás: el juego repite solo el centro y no se oye el corte."""
    import subprocess, os
    b = int(borde * SR); y = np.concatenate([x[-b:], x, x[:b * 2]]); sf.write(ruta + '.wav', y, SR, subtype='PCM_16'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', ruta + '.wav', '-codec:a', 'libmp3lame', '-b:a', f'{kb}k', '-map_metadata', '-1', ruta + '.mp3'], check=True); os.remove(ruta + '.wav')
    return os.path.getsize(ruta + '.mp3')
