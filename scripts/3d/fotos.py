"""Posa cada estampat sobre la tassa fotografiada amb scripts/3d/estudi.py i desa les fotos de la botiga.

La tinta queda sota la llum i els reflexos de la ceràmica, com a la sublimació de debò.
Execució: python fotos.py <carpeta de l'estudi> <carpeta de sortida> [tassa ...]
Surt <sortida>/<tassa>/<color>-front|back.jpg (600 px) i @2x.webp (1200 px), amb els mateixos noms de sempre.
Amb BLANC=1 deixa la tassa sense estampat de cada color i la seva silueta (images/tassa-en-blanc, per al configurador i els vídeos).
Amb RETALL=1 deixa <tassa>/<color>-front|back.webp sense fons (per a scripts/calendari.js).
"""
import json, os, sys
import cv2, numpy as np, OpenEXR
from PIL import Image
from concurrent.futures import ProcessPoolExecutor

W = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
R, H = 4.1, 9.5
GIR = 5.5 / R
FONS = np.array([255, 254, 252], np.float32) / 255       # --white de la web
ESC = .92
RETALL = os.environ.get('RETALL') == '1'
EXPO = float(os.environ.get('EXPO', '1.4'))
CAT = {p['slug']: p for p in json.load(open(W + '/data/catalog.json'))}


def lin(x): return np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4)
def srgb(x): x = np.clip(x, 0, 1); return np.where(x <= .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)
def espatlla(x, a=.8):
    """Fins a `a`, igual; a partir d'aquí les altes llums s'arrodoneixen en lloc de cremar-se."""
    return np.where(x < a, x, a + (1 - a) * (1 - np.exp(-(x - a) / (1 - a))))
def exr(f):
    c = OpenEXR.File(f).channels(); return np.asarray((c.get('RGBA') or c['RGB']).pixels, np.float32)


def mapa(est, cara):
    """Per a cada píxel (al doble de mida), a quin punt de l'estampat correspon."""
    p = exr(f'{est}/pos-{cara}.exr'); x, y, z, a = (p[..., i] for i in range(4))
    r = np.hypot(x, y); cos = (a > .5) & (abs(r - R) < .02) & (z > .3) & (z < H - .1)
    t = np.arctan2(y, x); s = -1 if cara == 'a' else 1                 # la nansa és a 0; l'estampat, a l'altra banda
    c = np.pi - GIR
    d = (t * s - c + np.pi) % (2 * np.pi) - np.pi
    u = (d * s * R / 10 + .5) * 1400; v = (H - .13 - z) / 9 * 1260
    u = 700 + (u - 700) / ESC; v = 590 + (v - 590) / ESC               # marge fins a la vora i fins a la corba de la base
    return np.where(cos, u, -99).astype(np.float32), np.where(cos, v, -99).astype(np.float32)


def capa(slug, cara, m):
    """Estampat ja corbat: transmitància de la tinta, en llum lineal."""
    f = f'{W}/images/estampes/{slug}-{cara}.webp'
    if not os.path.exists(f): return None
    e = np.array(Image.open(f).convert('RGBA')).astype(np.float32) / 255; al = e[..., 3:]; pre = np.dstack([lin(e[..., :3]) * al, al]).astype(np.float32)
    w = cv2.remap(pre, m[0], m[1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=0); w = np.clip(w, 0, 1)
    n = m[0].shape[0] // 2; w = cv2.resize(w, (n, n), interpolation=cv2.INTER_AREA)
    return np.clip(w[..., :3] + (1 - w[..., 3:]), 0, 1)


def acaba(ple, negre, tinta, retall=False):
    rgb = ple[..., :3]
    if tinta is not None:
        dif = np.maximum(rgb - negre[..., :3], 0); rgb = rgb - dif * (1 - tinta ** 1.2) - .88 * negre[..., :3] * (1 - tinta.mean(axis=2, keepdims=True))   # el reflex tapa menys les lletres
    a = np.clip(ple[..., 3:], 0, 1); im = espatlla(rgb * EXPO)
    if retall:   # l'ombra s'esvaeix abans d'arribar a la vora
        n = a.shape[0]; r = np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / (n * .07), 0, 1); r = r * r * (3 - 2 * r); a = a * (r[:, None] * r[None])[..., None]
        return (np.dstack([srgb(im / np.maximum(a, 1e-3)), a]) * 255 + .5).astype(np.uint8)
    im = im + lin(FONS) * (1 - a)
    return (srgb(im) * 255 + .5).astype(np.uint8)


def desa(im, f):
    g = Image.fromarray(im); os.makedirs(os.path.dirname(f), exist_ok=True)
    g.resize((1200, 1200), Image.LANCZOS).save(f + '@2x.webp', quality=86, method=5) if g.width != 1200 else g.save(f + '@2x.webp', quality=86, method=5)
    g.resize((600, 600), Image.LANCZOS).save(f + '.jpg', quality=88, optimize=True, progressive=True)


NIVELLS = (.02, .3, .85)
def base(est, cara, hexa):
    """La tassa amb l'interior i la nansa d'aquest color, interpolant els tres tons de l'estudi canal per canal."""
    T = [exr(f'{est}/to{i + 1}-{cara}.exr') for i in range(3)]; out = np.mean(T, axis=0); a = lin(np.array([int(hexa[i:i + 2], 16) for i in (1, 3, 5)]) / 255)
    for j in range(3):
        y = [None] * 3
        for i in range(3): y[(i + j) % 3] = T[i][..., j]
        n = NIVELLS; x = a[j]; out[..., j] = np.maximum(sum(y[k] * np.prod([(x - n[q]) / (n[k] - n[q]) for q in range(3) if q != k]) for k in range(3)), 0)
    return out


def fa(x):
    est, out, slug = x; n = 0
    for cara, nom in (('a', 'front'), ('b', 'back')):
        if not os.path.exists(f'{est}/to3-{cara}.exr'): continue
        t = capa(slug, cara, mapa(est, cara))
        if t is None: continue
        ng = exr(f'{est}/negre0-{cara}.exr')
        if RETALL:   # només el color de portada, sense fons, per a les imatges d'Instagram
            c = CAT[slug]['defaultColor']; os.makedirs(f'{out}/{slug}', exist_ok=True); Image.fromarray(acaba(np.load(f'{est}/{c}-{cara}.npy'), ng, t, True)).save(f'{out}/{slug}/{c}-{nom}.webp', quality=92); n += 1; continue
        for c in COLORS:
            if os.path.exists(f'{W}/images/tasses/{slug}/{c}-{nom}.jpg'): desa(acaba(np.load(f'{est}/{c}-{cara}.npy'), ng, t), f'{out}/{slug}/{c}-{nom}'); n += 1
    return slug, n


COLORS = {c['id']: c['hex'] for c in json.load(open(W + '/data/site.json'))['colors']}
if __name__ == '__main__':
    est, out = sys.argv[1:3]; L = sys.argv[3:] or [s for s in CAT if os.path.exists(f'{W}/images/estampes/{s}-a.webp')]
    for c, h in COLORS.items():
        for cara in 'ab':
            if os.path.exists(f'{est}/to3-{cara}.exr'): np.save(f'{est}/{c}-{cara}.npy', base(est, cara, h).astype(np.float32))
    if os.environ.get('BLANC') == '1':
        p = exr(f'{est}/pos-a.exr'); m = ((p[..., 3] > .5) & (p[..., 2] > .02) & (np.hypot(p[..., 0], p[..., 1]) < 8)).astype(np.uint8) * 255
        m = cv2.resize(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7))), (1200, 1200), interpolation=cv2.INTER_AREA); os.makedirs(f'{out}/mascares', exist_ok=True)
        for c in COLORS:
            Image.fromarray(acaba(np.load(f'{est}/{c}-a.npy'), None, None)).resize((1200, 1200)).save(f'{out}/{c}.jpg', quality=86, optimize=True, progressive=True)
            Image.fromarray(np.dstack([np.full_like(m, 255)] * 3 + [m])).save(f'{out}/mascares/{c}.png', optimize=True)
        sys.exit()
    with ProcessPoolExecutor(int(os.environ.get("PROC", "4"))) as e: r = list(e.map(fa, [(est, out, s) for s in L]))
    print(len(r), 'tasses,', sum(n for _, n in r), 'fotos')
