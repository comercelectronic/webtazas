"""Prepara los cielos y las texturas del juego a partir de fotos libres (CC0) de Poly Haven y ambientCG.
Uso: python3 -I fotos.py <carpeta con sky/*.jpg y mats/*/> <carpeta de salida> [nombre…]
  sky/  : https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/<nombre>.jpg
  mats/ : https://ambientcg.com/get?file=<nombre>_1K-JPG.zip  (Color.jpg y Displacement.jpg)
"""
import sys, numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
src, out, only = sys.argv[1], sys.argv[2], sys.argv[3:]
lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
srgb = lambda a: np.where(a <= .0031308, a * 12.92, 1.055 * np.clip(a, 0, None) ** (1 / 2.4) - .055)
hexa = lambda h: lin(np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]))
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

# ---------- Texturas: nueve casillas de 512; izquierda color relativo a su media, derecha relieve ----------
MATS = ['Concrete031', 'Planks021', 'Rock058', 'Ground080', 'Snow006', 'Bark012', 'Grass007', 'PavingStones138', 'Asphalt026B']
if not only or 'materiales' in only:
    n = 512; o = np.zeros((n * 3, n * 6, 3), np.uint8)
    for i, m in enumerate(MATS):
        c = lin(np.asarray(Image.open(f'{src}/mats/{m}/Color.jpg').convert('RGB').resize((n, n), Image.LANCZOS), float) / 255); c = c / c.mean((0, 1)); g = c.mean(2, keepdims=True); c = g + (c - g) * .7
        h = np.asarray(Image.open(f'{src}/mats/{m}/Displacement.jpg').convert('L').resize((n, n), Image.LANCZOS), float); a, b = np.percentile(h, (1, 99)); h = np.clip((h - a) / max(1, b - a), 0, 1)
        y, x = i // 3 * n, i % 3 * n; o[y:y + n, x:x + n] = np.sqrt(np.clip(c / 2.5, 0, 1)) * 255; o[y:y + n, n * 3 + x:n * 3 + x + n] = (h * 255)[..., None]
    Image.fromarray(o).save(f'{out}/materiales.webp', quality=84, method=6)

# ---------- Cielos: la mitad de delante (180 grados); la de atrás es su espejo. Más detalle cerca del horizonte ----------
W, H = 4096, 1024
def pano(name, front):
    """Recorta 180 grados centrados en `front` (0–1 del ancho) y reparte la altura con más detalle abajo."""
    im = Image.open(f'{src}/sky/{name}.jpg').convert('RGB'); w, h = im.size; a = np.asarray(im)[:h // 2]; xs = (int((front - .25) * w) + (np.arange(W) + .5) * w / 2 / W) % w; x0 = xs.astype(int); fx = (xs - x0)[None, :, None]
    v = ((np.arange(H)[::-1] + .5) / H) ** 1.6; ys = np.clip((1 - v) * (h // 2) - 1, 0, h // 2 - 1.001); y0 = ys.astype(int); fy = (ys - y0)[:, None, None]
    s = lambda j, i: a[j][:, i % w].astype(np.float32) / 255
    return lin((s(y0, x0) * (1 - fx) + s(y0, x0 + 1) * fx) * (1 - fy) + (s(np.minimum(y0 + 1, h // 2 - 1), x0) * (1 - fx) + s(np.minimum(y0 + 1, h // 2 - 1), x0 + 1) * fx) * fy), v
def save(name, c):
    c = np.clip(srgb(np.clip(c, 0, 1)), 0, 1); Image.fromarray((c * 255 + np.random.default_rng(1).random(c.shape) * .9).clip(0, 255).astype(np.uint8)).save(f'{out}/cielo-{name}.webp', quality=82, method=6)
def grad(cols, v): a, b, c = map(hexa, cols); t = np.sin(v * np.pi / 2)[:, None, None]; k = c + (b - c) * step(0, .24, t); return k + (a - k) * step(.16, .75, t)
def detail(p, r=1 / 14):
    """Nubes: luminosidad comparada con la media de alrededor."""
    l = p @ np.array([.2126, .7152, .0722], np.float32); im = Image.fromarray((np.clip(srgb(l), 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W * r)); return l / np.maximum(lin(np.asarray(im, np.float32) / 255), .004)
sat = lambda c, k: (lambda l: np.clip(l + (c - l) * k, 0, None))((c @ np.array([.2126, .7152, .0722]))[..., None])
def azotea():
    p, v = pano('belfast_sunset_puresky', .3); d = np.clip(detail(p), .3, 3)[..., None]; g = grad(['#060718', '#241552', '#a33a94'], v); warm = step(.0, .2, .2 - v[:, None, None]); return g * d ** 1.5 * (1 + warm * .25) + hexa('#ff5a8a') * np.clip(d - 1.1, 0, 1) * .12 * step(.5, 0, v[:, None, None])
def playa():
    p, v = pano('belfast_sunset_puresky', .665); q = v[:, None, None]; l = (p @ np.array([.2126, .7152, .0722]))[..., None]; k = step(.42, 0, q); c = sat(p, 1.55) * np.array([1.12, .9, 1.04]); w = hexa('#ff9a5a') * 1.5 + (hexa('#ffdca8') * 1.25 - hexa('#ff9a5a') * 1.5) * step(.35, .95, l); c = c + (w * l ** .8 - c) * k * .82; return c * (1 - .32 * q) + hexa('#ff5a7a') * np.exp(-((q - .3) / .16) ** 2) * .07
def selva():
    p, v = pano('qwantani_night_puresky', .22); d = np.clip(detail(p, 1 / 20), .2, 4)[..., None]; q = v[:, None, None]; return grad(['#02101a', '#0b3f4a', '#2a8f78'], v) * d ** 1.25 + sat(p, .5) * np.array([.35, 1.0, .95]) * step(.1, .5, q) * .75
def nieve():
    p, v = pano('kloofendal_48d_partly_cloudy_puresky', .4); q = v[:, None, None]; return sat(p, 1.12) * np.array([.98, 1.0, 1.06]) + hexa('#ffd0c0') * step(.12, 0, q) * .12
def feria():
    p, v = pano('belfast_sunset_puresky', .62); d = np.clip(detail(p), .3, 3)[..., None]; q = v[:, None, None]; return grad(['#0b0a2b', '#4a1f86', '#f2568c'], v) * d ** 1.3 + sat(p, 1.6) * np.array([1.1, .45, .75]) * step(.3, 0, q) * .4
def puerto():
    p, v = pano('kloofendal_overcast_puresky', .3); d = np.clip(detail(p, 1 / 16), .3, 3)[..., None]; q = v[:, None, None]; return grad(['#0b1420', '#27405a', '#b06a3c'], v) * d ** 1.6 + hexa('#ffb060') * np.clip(d - 1.15, 0, 1) * .35 * step(.35, 0, q)
def canon():
    p, v = pano('wasteland_clouds_puresky', .2); q = v[:, None, None]; return sat(p, 1.35) * np.array([1.0, 1.02, 1.1]) * (1 + .15 * q) + hexa('#ffb48a') * np.exp(-(q / .16) ** 2) * .22
def torre():
    p, v = pano('kloppenheim_07_puresky', .6); d = np.clip(detail(p, 1 / 18), .15, 3.4)[..., None]; q = v[:, None, None]; return grad(['#04060e', '#101a34', '#1e3158'], v) * d ** 1.7 * (1 + .7 * step(.05, .5, q)) + hexa('#bcd4ff') * np.clip(d - 1.2, 0, 1.4) * .16 * step(0, .2, q)
for f in (azotea, playa, selva, nieve, feria, puerto, canon, torre):
    if not only or f.__name__ in only: save(f.__name__, f())
