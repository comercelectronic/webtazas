"""Convierte el recorte de cada foto (recortes/*.png) en el dibujo de la taza: dibujos/*.webp (grande, para imprenta), ../web/img/perros (web) y ../web/img/busto (perro suelto).
Uso: python dibujo.py [raza …]      Necesita numpy, pillow y opencv-python-headless."""
import sys, json, os
import cv2, numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
AQUI = os.path.dirname(os.path.abspath(__file__))
# marco: parte del recorte que se usa (izquierda, arriba, derecha, abajo). tinta: trazo. medio/luz: tono del pelo (si falta, sale de la foto).
R = json.load(open(f'{AQUI}/../datos/dibujos.json'))
CARTEL = json.load(open(f'{AQUI}/../datos/sitio.json'))['carteles']  # los que salen a pantalla completa en la portada
C = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32)

def limpia(o):
    a = np.asarray(o.convert('RGBA')).astype(np.float32)
    m = np.clip((a[..., 3] / 255 - .42) / .42, 0, 1)
    n, lab, st, _ = cv2.connectedComponentsWithStats((m > .35).astype(np.uint8))
    k = 1 + int(np.argmax(st[1:, 4]))
    m *= cv2.dilate((lab == k).astype(np.uint8), np.ones((5, 5)))
    n, lab, st, _ = cv2.connectedComponentsWithStats((m <= .5).astype(np.uint8))  # agujeros del recorte (collares, cadenas)
    for i in range(1, n):
        x, y, w, h, q = st[i]
        if x and y and x + w < m.shape[1] and y + h < m.shape[0] and q < .012 * m.size: m = np.maximum(m, cv2.dilate((lab == i).astype(np.uint8), np.ones((5, 5))).astype(np.float32))
    return a[..., :3], m

def redondea(al, lado):
    """Redondea las esquinas que deja la foto donde corta al perro por un lado (i, d) o por arriba (t)."""
    a = {'i': al, 'd': al[:, ::-1], 't': np.rot90(al)}[lado]; H, W = a.shape; c = np.concatenate([[0], (a[:, 3] > .5).astype(np.int8), [0]]); e = np.diff(c); largo = max(np.where(e < 0)[0] - np.where(e > 0)[0], default=0)
    R = int(min((.2 if lado == 't' else .1) * W, .48 * largo))
    if largo < .07 * H or R < 4: return al
    b = cv2.copyMakeBorder((a > .5).astype(np.uint8), 0, 2 * R, 2 * R, 0, cv2.BORDER_REPLICATE); b[:, :2 * R] = 0; b = cv2.morphologyEx(b, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * R + 1, 2 * R + 1)))[:H, 2 * R:]
    b = np.clip((cv2.GaussianBlur(b.astype(np.float32), (0, 0), 4) - .5) * 3 + .5, 0, 1); b[:, int(1.6 * R):] = 1; b = a * b
    return {'i': b, 'd': b[:, ::-1], 't': np.rot90(b, -1)}[lado].copy()

def haz(s, d=None, entrada=None, salida=None):
    d = R[s] if d is None else d; o = Image.open(entrada or f'{AQUI}/recortes/{s}.png'); l, t, r, b = d.get('marco', [0, 0, 1, 1])
    o = o.crop((int(l * o.width), int(t * o.height), int(r * o.width), int(b * o.height)))
    a = np.array(o.convert('RGBA')); hh, ww = a.shape[:2]
    for x0, y0, x1, y1 in d.get('borra', []): a[int(y0 * hh):int(y1 * hh), int(x0 * ww):int(x1 * ww), 3] = 0
    if 'cupula' in d:  # redondea una cabeza que la foto corta por arriba: centro, media anchura, arranque, altura
        cx, mw, ya, al = d['cupula']; x = (np.arange(ww) / ww - cx) / mw; q = np.abs(x) < 1; tope = np.zeros(ww); tope[q] = (ya + al * (1 - np.sqrt(1 - x[q] ** 2))) * hh
        a[..., 3][np.arange(hh)[:, None] < tope[None]] = 0
    rgb, m = limpia(Image.fromarray(a)); ys, xs = np.where(m > .3); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    rgb, m = rgb[y0:y1, x0:x1], m[y0:y1, x0:x1]
    W = 1200; H = int(W * m.shape[0] / m.shape[1]); al = np.clip(cv2.resize(m, (W, H), interpolation=cv2.INTER_CUBIC), 0, 1); rgb = np.clip(cv2.resize(rgb, (W, H), interpolation=cv2.INTER_CUBIC), 0, 255)
    al = redondea(al, 't')
    corta = lambda col: bool((col > .5).mean() > .07)
    lados = ('' if corta(al[:, 3]) else 'i') + ('' if corta(al[:, -4]) else 'd')
    lados = d.get('libre', lados)  # por si la detección falla
    rs = np.random.RandomState(4); rgb = rgb * al[..., None] + 128 * (1 - al[..., None]); g = cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY); den = al > .9
    med0 = np.median(g[den]) / 255; tt = d.get('t', float(np.clip(.38 + .44 * med0, .42, .76)))
    lo, hi = np.percentile(g[den], [1, 98]); g = np.clip((g - lo) / (hi - lo), 0, 1); g = g ** (np.log(tt) / np.log(np.clip(np.median(g[den]), .05, .95)))
    g = cv2.createCLAHE(2.2, (5, 5)).apply((g * 255).astype(np.uint8)).astype(np.float32) / 255
    kk = np.zeros((17, 17), np.float32); [kk.__setitem__((16 - i, i), 1 / 17) for i in range(17)]
    tr = cv2.filter2D(rs.randn(H, W).astype(np.float32), -1, kk); tr /= tr.std()
    lin = 1 - np.clip(g / (1 - cv2.GaussianBlur(1 - g, (0, 0), 10.5) + 1e-3), 0, 1)
    if 'medio' in d: medio = C(d['medio'])
    else:
        q = den & (g > .3) & (g < .75); c0 = rgb[q].mean(0); h = cv2.cvtColor(np.uint8([[c0]]), cv2.COLOR_RGB2HSV)[0, 0].astype(float)
        h[1] = min(h[1] * 1.35, 175); h[2] = np.clip(h[2] * 1.15, 125, 225); medio = cv2.cvtColor(np.uint8([[h]]), cv2.COLOR_HSV2RGB)[0, 0].astype(np.float32)
    mm = np.clip((.80 - cv2.GaussianBlur(g, (0, 0), 1.6) + tr * .07) / .22, 0, 1)
    c = C(d.get('luz', 'fff3e0')) * (1 - mm[..., None]) + medio * mm[..., None]
    h = cv2.cvtColor(cv2.bilateralFilter(rgb.astype(np.uint8), 9, 45, 9), cv2.COLOR_RGB2HSV).astype(np.float32); h[..., 1] = np.clip(h[..., 1] * d.get('sat', 1.5), 0, 255); h[..., 2] = np.clip(255 * (g * .72 + .3), 0, 255)
    c = c * .5 + cv2.cvtColor(h.astype(np.uint8), cv2.COLOR_HSV2RGB).astype(np.float32) * .5
    k = np.clip(lin * 1.5 + np.clip((.36 - g + tr * .05) / .30, 0, 1), 0, 1) * .96
    c = c * (1 - k[..., None]) + C(d.get('tinta', '241a1c')) * k[..., None]
    def pega(al, c, lados):  # contorno crema de pegatina; por el lado donde acaba la foto no hay: lo corta el marco
        p = 24; al = cv2.copyMakeBorder(al, p, 0, p, p, cv2.BORDER_CONSTANT); c = cv2.copyMakeBorder(c, p, 0, p, p, cv2.BORDER_REPLICATE)
        b = (cv2.GaussianBlur((al > .5).astype(np.float32), (0, 0), 4) > .5).astype(np.uint8); b = cv2.dilate(b, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (35, 35)))
        b = np.clip((cv2.GaussianBlur(b.astype(np.float32), (0, 0), 3) - .5) * 4 + .5, 0, 1); c = c * al[..., None] + C('fffaf0') * (1 - al[..., None])
        if 'i' not in lados: c, al, b = c[:, p:], al[:, p:], b[:, p:]
        if 'd' not in lados: c, al, b = c[:, :-p], al[:, :-p], b[:, :-p]
        return Image.fromarray(np.dstack([c, np.maximum(al, b) * 255]).astype('uint8'))
    im = pega(al, c, lados)
    # busto: el perro suelto (asoma de la taza y en los carteles). Donde la foto lo corta, se redondea el hombro.
    m2 = al
    for q in 'id':
        if q not in lados: m2 = redondea(m2, q)
    bu = pega(m2, c, 'id'); A = np.asarray(bu)[..., 3] > 128; pie = A[int(A.shape[0] * .84):]; xs = np.where(pie.any(0))[0]; base = float(max(abs(xs[0] / A.shape[1] - .5), abs(xs[-1] / A.shape[1] - .5)) * 2)
    red = lambda im, w: im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    if salida: im.save(salida, quality=90)
    else: im.save(f'{AQUI}/dibujos/{s}.webp', quality=90); red(im, 800).save(f'{AQUI}/../web/img/perros/{s}.webp', quality=82, method=5); red(bu, 640).save(f'{AQUI}/../web/img/busto/{s}.webp', quality=82, method=5); red(bu, 300).save(f'{AQUI}/../web/img/mini/{s}.webp', quality=80, method=5)
    if s in CARTEL: red(bu, 1100).save(f'{AQUI}/../web/img/cartel/{s}.webp', quality=80, method=5)
    return s, dict(w=im.width, h=im.height, libre=lados, bw=bu.width, bh=bu.height, base=round(base, 3))

if __name__ == '__main__':
    with ProcessPoolExecutor() as e: M = dict(e.map(haz, sys.argv[1:] or list(R)))
    f = f'{AQUI}/../datos/medidas.json'; T = json.load(open(f)) if os.path.exists(f) else {}; T.update(M); json.dump(T, open(f, 'w'), indent=1); print(T)
