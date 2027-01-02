"""Prepara los diseños para la web y la imprenta.
Uso: python taller/disenos.py carpeta_con_originales        (los nombres de archivo están en NOMBRES)
El original mide 1654 × 748 px: a 210 mm de ancho son 200 ppp. Necesita numpy, pillow y opencv-python-headless.
«Del año de la pera» tiene ocho versiones. La de 40 años y la de 1987 vienen enteras; las demás se montan aquí con el trozo que cambia
de la hoja «variantes.webp», que es pequeña: valen para la pantalla, pero PARA IMPRIMIR hay que pedir cada original."""
import sys, os, numpy as np, cv2
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); DE = sys.argv[1]; W, H = 1654, 748
abre = lambda n: np.asarray(Image.open(f'{DE}/{n}.webp').convert('RGB')).astype(np.float32)


def guarda(slug, a, imprenta=True):
    # El fondo no llega a blanco puro: se estira solo esa franja para que no imprima un velo.
    c = a.min(2, keepdims=True); k = np.clip((c - 246) / 6, 0, 1); im = Image.fromarray((a + (255 - a) * k).clip(0, 255).round().astype('uint8'))
    if imprenta: im.save(f'{AQUI}/../imprenta/{slug}.jpg', quality=96, subsampling=0, dpi=(200, 200))
    im.resize((1800, 815), Image.LANCZOS).save(f'{AQUI}/../web/img/disenos/{slug}.webp', quality=86, method=6); im.resize((900, 408), Image.LANCZOS).save(f'{AQUI}/../web/img/disenos/{slug}-p.webp', quality=84, method=6); return im


def mini(slug, im):
    """La fruta grande, sola, en un cuadrado blanco."""
    a = np.asarray(im).astype(np.float32); x0, x1 = [int(W * q) for q in CARA.get(slug, (.535, .795))]; t = a[:, x0:x1]; n = t.shape[1]; q = np.clip(np.minimum(np.arange(n), n - 1 - np.arange(n)) / 14, 0, 1)[None, :, None]; t = 255 + (t - 255) * q; fila = np.flatnonzero((t.min(2) < 235).any(1)); y0, y1 = fila[0], fila[-1]; lado = max(n, y1 - y0) + 30; m = np.full((lado, lado, 3), 255, np.float32); x, y = (lado - n) // 2, (lado - (y1 - y0)) // 2; m[y:y + y1 - y0, x:x + n] = t[y0:y1]
    Image.fromarray(m.astype('uint8')).resize((176, 176), Image.LANCZOS).save(f'{AQUI}/../web/img/mini/{slug}.webp', quality=86, method=6)


CARA = {'mama': (.535, .778), 'media': (.56, .80), 'cada': (.53, .795), 'fresca': (.52, .80), 'olmo': (.555, .785), 'vida': (.56, .785)}
NOMBRES = {'mama': 'mama', 'olmo': 'olmo', 'ano': 'ano', 'cada': 'sandia1', 'media': 'sandia2', 'fresca': 'sandia3', 'nata': 'fresa1', 'pastel': 'fresa2', 'vida': 'fresa3'}
for slug, n in NOMBRES.items(): mini(slug, guarda(slug, abre(n)))
guarda('ano-1987', abre('cosecha'))

# Las versiones: se busca cada ficha blanca en la hoja, se amplía y se copia solo lo que cambia.
hoja = abre('variantes'); blanco = (hoja.min(2) > 252).astype(np.uint8); _, _, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(blanco, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))); fichas = sorted([tuple(s[:4]) for s in st if 700 < s[2] < 800 and 300 < s[3] < 380], key=lambda s: (s[1] // 100, s[0])); assert len(fichas) == 6, fichas
for (x, y, w, h), v in zip(fichas, ('30', '50', '60', '1967', '1977', '1997')):
    base = abre('ano' if len(v) == 2 else 'cosecha'); t = cv2.resize(hoja[y:y + h, x:x + w], (W, H), interpolation=cv2.INTER_LANCZOS4).clip(0, 255); b = cv2.GaussianBlur(base, (0, 0), 1.3)
    zonas = [(.585, .70, .06, .31)] if len(v) == 2 else [(.05, .20, .69, .85), (.81, .97, .69, .85)]; m = np.zeros((H, W), np.float32)
    for x0, x1, y0, y1 in zonas: m[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)] = 1
    d = (np.abs(t - b).max(2) > 46).astype(np.float32) * m; d = cv2.dilate(cv2.morphologyEx(d, cv2.MORPH_OPEN, np.ones((3, 3))), np.ones((21, 21))) * m; d = cv2.GaussianBlur(d, (0, 0), 2)[..., None]; fino = t + .9 * (t - cv2.GaussianBlur(t, (0, 0), 1.6)); guarda(f'ano-{v}', base * (1 - d) + fino.clip(0, 255) * d, False)
