"""Limpia un diseño y deja el archivo de imprenta y el de la web.
Uso: python taller/disenos.py original.jpg nombre        (nombre = el «slug» de datos/tazas.json)
Blanquea el fondo, funde los bordes que llegan cortados y, en «mejillones», tapa la costura del centro.
El original mide 2576 × 1166 px: a 200 mm de ancho son 327 ppp. Necesita numpy, pillow y opencv-python-headless."""
import sys, os, numpy as np, cv2
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); origen, slug = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(origen).convert('RGB')).astype(np.float32); h, w, _ = a.shape
if slug == 'mejillones':
    u = a.astype('uint8'); m = np.zeros((h, w), 'uint8'); m[600:985, 1013:1027] = 255
    a = cv2.inpaint(u, m, 5, cv2.INPAINT_TELEA).astype(np.float32)
# El fondo del JPG no es blanco puro (245-254): se estira solo esa franja para que no imprima un velo.
c = a.min(2, keepdims=True); k = np.clip((c - 244) / 7, 0, 1); a = a + (255 - a) * k
def funde(x0, x1):   # de dibujo (x0) a blanco (x1)
    r = np.clip((np.arange(w) - x0) / (x1 - x0), 0, 1); r = (r * r * (3 - 2 * r))[None, :, None]; return r
borde = {'mejillones': (62, 74), 'nata': (0, 90), 'sandias': (70, 70), 'ovejate': (70, 70), 'colgado': (40, 40)}.get(slug, (0, 0))
inicio = {'mejillones': 62}.get(slug, 0); final = w - inicio
if borde[0]: a = 255 + (a - 255) * funde(inicio, inicio + borde[0])
if borde[1]: a = 255 + (a - 255) * funde(final, final - borde[1])
im = Image.fromarray(a.clip(0, 255).astype('uint8'))
im.save(f'{AQUI}/../imprenta/{slug}.jpg', quality=95, subsampling=0, dpi=(327, 327))
im.resize((1800, 815), Image.LANCZOS).save(f'{AQUI}/../web/img/disenos/{slug}.webp', quality=86, method=6)
im.resize((900, 408), Image.LANCZOS).save(f'{AQUI}/../web/img/disenos/{slug}-p.webp', quality=84, method=6)
im.crop((40, 80, 1010, 1050)).resize((176, 176), Image.LANCZOS).save(f'{AQUI}/../web/img/mini/{slug}.webp', quality=82, method=6)
