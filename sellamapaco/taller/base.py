"""Foto de estudio de la taza en blanco por los dos lados: ../web/img/base/{a,b}.webp (1000 px, sin fondo, con su sombra).

Antes, con Blender (misma cámara que web/assets/pinta.js):
  CAMERA=paco python ../../scripts/3d/estudi.py <carpeta> <luz.hdr> 1200 64 blanc:a blanc:b
Después: python base.py <carpeta>   y rehacer las fotos con npm run tazas y npm run instagram.
"""
import os, sys
import cv2, numpy as np
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI + '/../../scripts/3d')
from fotos import exr, espatlla, srgb

for lado in 'ab':
    p = exr(f'{sys.argv[1]}/blanc-{lado}.exr'); a = np.clip(p[..., 3], 0, 1); n = a.shape[0]
    _, L, st, _ = cv2.connectedComponentsWithStats((a > .985).astype(np.uint8)); taza = cv2.dilate((L == 1 + np.argmax(st[1:, 4])).astype(np.uint8), np.ones((3, 3)))
    r = np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / (n * .09), 0, 1); r = r * r * (3 - 2 * r)   # la sombra se funde antes del borde
    a = a * np.where(taza > 0, 1, r[:, None] * r[None]); im = srgb(espatlla(p[..., :3] * 1.7, .72) / np.maximum(p[..., 3:], 1e-3))
    Image.fromarray((np.dstack([im, a]) * 255 + .5).astype(np.uint8)).resize((1000, 1000), Image.LANCZOS).save(f'{AQUI}/../web/img/base/{lado}.webp', quality=92, method=6)
