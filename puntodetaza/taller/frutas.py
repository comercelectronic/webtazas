"""Ganchillo de fruta: los tres posavasos y las tres frutas con carita, tejidos punto a punto (Blender Cycles).

Los posavasos son PROVISIONALES: copian la forma del de pera de verdad mientras llegan las fotos de las tres piezas.
Cuando haya foto, basta con guardarla recortada (cuadrada, con fondo transparente) en web/img/ganchillo/<slug>.webp.

  python taller/frutas.py                      los tres posavasos y las tres frutas
  python taller/frutas.py pera fresa-cara      solo esos
"""
import cv2, math, os, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from estudio import WEB, TMP, lineal, material, malla, pelusa, limpia
from PIL import Image

rng = np.random.default_rng(11)
CRUDO, LIMA, HOJA, GRANA, VERDE, CLARO, ROJO, ROSA, PIPA, NATA, MUSGO = ('#f1e8d8', '#c9d268', '#1f5a4c', '#a3173f', '#3f8a3a', '#dcebb4', '#e2434c', '#f0757a', '#3a1a1c', '#fbe7b0', '#2c6b3a')
PERA = '#cfd478'


# --- el punto: dos hebras en uve, cada una con tres cabos retorcidos
class Madeja:
    def __init__(s): s.v, s.f, s.c, s.n = [], [], [], 0

    def tubo(s, ps, r, col, lados=7):
        """Un cabo que pasa por ps (M x 3) con grosor r (M)."""
        ps = np.asarray(ps); M = len(ps); t = np.gradient(ps, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; a = np.cross(t, [0.13, .21, .97]); a /= np.linalg.norm(a, axis=1, keepdims=True) + 1e-9; b = np.cross(t, a); q = np.arange(lados) / lados * 2 * math.pi
        v = ps[:, None] + r[:, None, None] * (np.cos(q)[None, :, None] * a[:, None] + np.sin(q)[None, :, None] * b[:, None]); i, j = np.meshgrid(np.arange(M - 1), np.arange(lados), indexing='ij'); k = (j + 1) % lados; f = np.stack([i * lados + j, i * lados + k, (i + 1) * lados + k, (i + 1) * lados + j], 2).reshape(-1, 4)
        s.v.append(v.reshape(-1, 3)); s.f.append(f + s.n); s.c.append(np.repeat(np.asarray(col)[None], M * lados, 0)); s.n += M * lados

    def hebra(s, ps, grueso, col, vueltas=1.1, cabos=3, fase=0):
        """Varios cabos retorcidos alrededor del camino ps."""
        ps = np.asarray(ps); M = len(ps); t = np.gradient(ps, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; a = np.cross(t, [0.13, .21, .97]); a /= np.linalg.norm(a, axis=1, keepdims=True) + 1e-9; b = np.cross(t, a); x = np.linspace(0, 1, M); gordo = grueso * (.55 + .45 * np.sin(np.pi * np.clip(x * .92 + .04, 0, 1)) ** .6)
        for k in range(cabos):
            an = fase + k / cabos * 2 * math.pi + x * vueltas * 2 * math.pi; s.tubo(ps + (gordo * .52)[:, None] * (np.cos(an)[:, None] * a + np.sin(an)[:, None] * b), gordo * .62, np.asarray(col) * rng.uniform(.93, 1.05))

    def punto(s, p, t, u, n, w, h, col, alza=1.):
        """Punto bajo: base p, t a lo largo de la vuelta, u hacia la vuelta siguiente, n hacia fuera."""
        p, t, u, n = map(np.asarray, (p, t, u, n)); g = rng.normal(0, .09); t, u = t * math.cos(g) + u * math.sin(g), u * math.cos(g) - t * math.sin(g); p = p + t * rng.normal(0, .035) * w + u * rng.normal(0, .03) * h; q = np.linspace(0, 1, 9); k = rng.uniform(.94, 1.07)
        for l in (-1, 1):
            x = l * w * (.05 + .36 * np.sin(q * math.pi * .62)) * k; y = h * (-.62 + 1.28 * q); z = alza * h * (.05 + .34 * np.sin(np.pi * np.clip(q * .95 + .05, 0, 1)) ** .8 - .12 * q); s.hebra(p + x[:, None] * t + y[:, None] * u + z[:, None] * n, h * .3, np.asarray(col) * rng.uniform(.95, 1.04), fase=rng.uniform(0, 6))

    def cose(s, nombre, pelo=.2, cuantos=26000):
        v, f, c = np.concatenate(s.v), np.concatenate(s.f), np.concatenate(s.c); m, p, n, l = material(nombre, Roughness=.88, Sheen_Weight=.3, Sheen_Roughness=.5); p.inputs['Specular IOR Level'].default_value = .18; a = n.new('ShaderNodeAttribute'); a.attribute_name = 'tinte'; l.new(a.outputs['Color'], p.inputs['Base Color'])
        o = malla(nombre, v, f, mats=[m]); o.data.attributes.new('tinte', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', np.c_[c, np.ones(len(c))].astype(np.float32).ravel())
        if pelo: el = rng.choice(len(v), cuantos); no = np.empty(len(v) * 3, np.float32); o.data.vertices.foreach_get('normal', no); pelusa(nombre + '-pelo', v[el], no.reshape(-1, 3)[el], np.clip(c[el] * 1.1, 0, 1), pelo, .0042)
        return o


def normal(v): return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)


# --- posavasos: vueltas que siguen la silueta
def silueta(f, n=900, lado=22.):
    """Máscara de una curva cerrada. f: puntos (cm) -> campo de distancia al borde y su escala."""
    m = np.zeros((n, n), np.uint8); q = ((np.asarray(f) / lado + .5) * [n, n]).astype(np.float32); cv2.fillPoly(m, [np.round(q * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return cv2.GaussianBlur(cv2.distanceTransform((m > 127).astype(np.uint8), cv2.DIST_L2, 5) * lado / n, (0, 0), 3), lado


def suave(ps, n=400):
    """Curva cerrada que pasa por los puntos."""
    ps = np.asarray(ps, float); k = len(ps); s = []
    for i in range(k):
        a, b, c, d = ps[i - 1], ps[i], ps[(i + 1) % k], ps[(i + 2) % k]
        for t in np.linspace(0, 1, n // k, endpoint=False): s.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(s)


def pieza(M, borde, color, h=.6, w=.62, z=0., alza=1.):
    """Teje la silueta por vueltas, de fuera adentro. color(vuelta, x, y) -> lineal."""
    D, lado = silueta(borde); n = D.shape[0]; cm = n / lado; gy, gx = np.gradient(cv2.GaussianBlur(D, (0, 0), 5)); k = 0
    while (k + .42) * h < D.max():
        nivel = (k + .5) * h if (k + .5) * h < D.max() else D.max() * .97; cs, _ = cv2.findContours((D > nivel).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        for c in cs:
            c = c[:, 0].astype(float)
            if len(c) < 5: continue
            e = max(1, min(9, len(c) // 8)); g = np.stack([np.convolve(np.r_[c[-e:, i], c[:, i], c[:e, i]], np.ones(2 * e + 1) / (2 * e + 1), 'valid') for i in (0, 1)], 1); c = np.r_[g, g[:1]]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; N = max(3, round(L[-1] / cm / w)); s = (np.arange(N) + .5 * (k % 2)) / N * L[-1]; p = np.stack([np.interp(s, L, c[:, i]) for i in (0, 1)], 1); x, y = p[:, 0].astype(int).clip(0, n - 1), p[:, 1].astype(int).clip(0, n - 1); u = -normal(np.stack([gx[y, x], gy[y, x]], 1)); q = (p / n - .5) * lado
            for a, d in zip(q, u): M.punto((*a, z + .02 * rng.normal()), (-d[1], d[0], 0), (*d, 0), (0, 0, 1), L[-1] / cm / N, h, color(k, *a), alza)
        k += 1
    # El remate: una cadeneta que cierra el borde.
    cs, _ = cv2.findContours((D > .16).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); c = max(cs, key=len)[:, 0].astype(float); e = 9; c = np.stack([np.convolve(np.r_[c[-e:, i], c[:, i], c[:e, i]], np.ones(2 * e + 1) / (2 * e + 1), 'valid') for i in (0, 1)], 1); c = np.r_[c, c[:1]]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; N = round(L[-1] / cm / (h * .78)); s = np.arange(N) / N * L[-1]; p, q = (np.stack([np.interp((s + o) % L[-1], L, c[:, i]) for i in (0, 1)], 1) for o in (0, cm * .1)); t = normal(q - p); p = (p / n - .5) * lado
    for a, d in zip(p, t): M.punto((*a, z + .1), (-d[1], d[0], 0), (*d, 0), (0, 0, 1), h * 1.02, h * .84, color(0, *a), .8)
    # El revés: un fondo del mismo color, más oscuro, que tapa los huecos.
    paso = 6; gr = np.arange(0, n, paso); X, Y = np.meshgrid(gr, gr); ok = D[Y, X] > .2; idx = -np.ones(X.shape, int); idx[ok] = np.arange(ok.sum()); P = np.stack([(X[ok] / n - .5) * lado, (Y[ok] / n - .5) * lado, np.full(ok.sum(), z - .02)], 1); a, b, c, d = idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]; f = np.stack([a, b, c, d], 2)[(a >= 0) & (b >= 0) & (c >= 0) & (d >= 0)]
    M.v.append(P); M.f.append(f + M.n); M.c.append(np.array([np.asarray(color(int(D[yy, xx] / h), px, py)) * .42 for (px, py, _), yy, xx in zip(P, Y[ok], X[ok])])); M.n += len(P)


def pepita(M, x, y, a, col, largo=.75, ancho=.3, z=.3):
    """Unas puntadas largas bordadas encima."""
    d = np.array([math.cos(a), math.sin(a), 0]); e = np.array([-d[1], d[0], 0]); q = np.linspace(0, 1, 9)
    for i in (-1, 0, 1): L = largo * (1 - .22 * abs(i)); M.hebra(np.array([x, y, z]) + ((q - .5) * L)[:, None] * d + (i * ancho * .33) * e * np.ones((9, 1)) + (np.sin(q * math.pi) ** .5 * .12)[:, None] * np.array([0, 0, 1]), ancho * .26, col, .8)


L = lineal
def posa_pera(M):
    b = suave([(0, -6.1), (2.9, -5.6), (5.2, -3.6), (6.05, -.6), (5.3, 2.3), (3.75, 4.6), (2.75, 6.6), (1.9, 8.15), (0, 8.75), (-1.9, 8.15), (-2.75, 6.6), (-3.75, 4.6), (-5.3, 2.3), (-6.05, -.6), (-5.2, -3.6), (-2.9, -5.6)])
    pieza(M, b, lambda k, x, y: L(LIMA) if k < 2 else L(CRUDO)); pepita(M, -.75, 1.5, 1.35, L(GRANA), .95, .42); pepita(M, .75, 1.5, 1.8, L(GRANA), .95, .42)
    pieza(M, suave([(-.55, 8.2), (.45, 8.2), (.3, 9.6), (-.25, 10.9), (-1.1, 12.1), (-2.05, 11.6), (-1.2, 10.3), (-.8, 9.3)]), lambda k, x, y: L(GRANA), .46, .5, .16); pieza(M, suave([(.1, 8.0), (1.1, 7.7), (2.6, 8.3), (3.9, 9.9), (4.5, 11.5), (3.0, 11.2), (1.3, 10.3), (.3, 9.2)]), lambda k, x, y: L(HOJA), .5, .52, .3)


def posa_sandia(M):
    a = np.linspace(0, math.pi, 13); b = suave([(8.9 * math.cos(x), 4.9 - 10.6 * math.sin(x) ** .92) for x in a[1:-1]] + [(-8.75, 5.1), (-7.2, 5.95), (-3.6, 6.1), (0, 6.15), (3.6, 6.1), (7.2, 5.95), (8.75, 5.1)], 540)
    corteza = b[(b[:, 1] < 4.9)]; c = lambda k, x, y: (lambda e: L(VERDE) if e < 1.2 else L(CLARO) if e < 1.8 else L(ROJO))(np.min(np.hypot(corteza[:, 0] - x, corteza[:, 1] - y)))   # lo que falta hasta la corteza
    pieza(M, b, c)
    for x, y in [(-6.1, 3.9), (6.1, 3.9), (-5.3, 1.4), (5.3, 1.4), (-3.4, -1.1), (3.4, -1.1), (0, -2.2), (-3.9, 4.4), (3.9, 4.4), (0, 4.5), (-1.8, 1.4), (1.8, 1.4)]: pepita(M, x, y, math.atan2(y - 7, x * .8), L(PIPA), .72, .36)


def posa_fresa(M):
    b = suave([(0, -7.3), (1.9, -6.3), (4.0, -3.7), (5.7, -.6), (6.2, 2.1), (5.2, 4.3), (3.0, 5.35), (0, 5.2), (-3.0, 5.35), (-5.2, 4.3), (-6.2, 2.1), (-5.7, -.6), (-4.0, -3.7), (-1.9, -6.3)]); pieza(M, b, lambda k, x, y: L(ROJO) * np.array([.92, .62, .62]))
    for y, xs in [(3.0, (-4.4, -1.6, 1.6, 4.4)), (.9, (-5, -3, 0, 3, 5)), (-1.3, (-3.9, -1.5, 1.5, 3.9)), (-3.4, (-2.8, 0, 2.8)), (-5.3, (-1, 1))]:
        for x in xs: pepita(M, x, y, math.pi / 2 + x * .05, L(NATA), .55, .26)
    for an, la in [(1.57, 3.6), (.62, 4.1), (2.52, 4.1), (-.12, 4.3), (3.26, 4.3)]:
        d = np.array([math.cos(an), math.sin(an)]); e = np.array([-d[1], d[0]]); o = np.array([0, 5.0]); pieza(M, suave([o - e * .9 - d * .4, o + d * la * .4 - e * 1.15, o + d * la * .8 - e * .7, o + d * la, o + d * la * .8 + e * .7, o + d * la * .4 + e * 1.15, o + e * .9 - d * .4]), lambda k, x, y: L(MUSGO), .46, .5, .3)
    pieza(M, suave([(-.5, 5.4), (.5, 5.4), (.55, 7.6), (1.1, 9.4), (.2, 9.7), (-.45, 7.9)]), lambda k, x, y: L(VERDE), .44, .48, .5)


# --- las frutas con carita: un cuerpo de revolución tejido en redondo. Los perfiles son los mismos que taller/src/mesa.js
PERFIL = {
    'pera': [(0, -2.75), (1.2, -2.68), (2.1, -2.2), (2.66, -1.2), (2.66, -.1), (2.2, 1.0), (1.56, 1.85), (1.3, 2.6), (1.12, 3.2), (.6, 3.62), (0, 3.72)],
    'fresa': [(0, -2.75), (.9, -2.66), (1.6, -2.1), (2.2, -1.1), (2.65, .1), (2.72, 1.15), (2.3, 2.1), (1.4, 2.62), (0, 2.7)],
    'sandia': [(0, 1.12), (1.4, 1.16), (2.45, 1.1), (2.92, .78), (3.02, .2), (2.85, -.6), (2.3, -1.4), (1.3, -1.95), (0, -2.1)],   # media sandía: el eje mira hacia quien la ve
}


def perfil(nombre, n=600):
    ps = np.array(PERFIL[nombre], float); e = np.r_[[2 * ps[0] - ps[1]], ps, [2 * ps[-1] - ps[-2]]]; s = []
    for i in range(1, len(ps)):
        a, b, c, d = e[i - 1], e[i], e[i + 1], e[i + 2]
        for t in np.linspace(0, 1, 40, endpoint=False): s.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    s = np.array(s + [ps[-1]]); s[:, 0] = np.maximum(0, s[:, 0]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(s, axis=0), axis=1))]; q = np.linspace(0, L[-1], n); return np.stack([np.interp(q, L, s[:, i]) for i in (0, 1)], 1), L[-1]


def tinte(nombre, k, a, r, y, N):
    if nombre == 'pera': return L(PERA) * (1 - .1 * max(0, -y / 3))
    if nombre == 'fresa': return L(ROJO) * np.array([.92, .6, .6])
    if y > .95 and r < 2.36: return L(ROJO)
    if y > .66: return L(CLARO)
    return L(VERDE) * (1.25 if math.sin(a * 9 + .5 * math.sin(y * 3)) > .1 else .55)


def cuerpo(M, nombre, h=.42, w=.44):
    ps, largo = perfil(nombre); N = round(largo / h); eje = nombre == 'sandia'; gira = (lambda v: (v[0], -v[2], v[1])) if eje else (lambda v: v)   # el eje y de la pantalla es el z de Blender
    for k in range(N):
        i = int((k + .5) / N * (len(ps) - 1)); r, y = ps[i]; d = normal(ps[min(i + 3, len(ps) - 1)] - ps[max(i - 3, 0)]); n = max(3, round(2 * math.pi * max(r, .12) / w))
        for j in range(n):
            a = (j + .5 * (k % 2)) / n * 2 * math.pi + k * .05; ca, sa = math.cos(a), math.sin(a); M.punto(gira((r * ca, r * sa, y)), gira((-sa, ca, 0)), gira((d[0] * ca, d[0] * sa, d[1])), gira(np.array((d[1] * ca, d[1] * sa, -d[0])) * (-1 if eje else 1)), 2 * math.pi * max(r, .12) / n, largo / N, tinte(nombre, k, a, r, y, N), .9)
    A = 64; q = ps[::12] * [.97, .97]; v = np.array([gira((r * math.cos(t), r * math.sin(t), y)) for r, y in q for t in np.arange(A) / A * 2 * math.pi]); f = [(i * A + j, i * A + (j + 1) % A, (i + 1) * A + (j + 1) % A, (i + 1) * A + j) for i in range(len(q) - 1) for j in range(A)]
    M.v.append(v); M.f.append(np.array(f) + M.n); M.c.append(np.array([tinte(nombre, 0, t, r, y, N) * .4 for r, y in q for t in np.arange(A) / A * 2 * math.pi])); M.n += len(v)


def bola(M, c, r, col, h=.34, rz=1., cara=None):
    """Una bolita tejida: manos y pies."""
    c = np.asarray(c, float); N = max(4, round(math.pi * r / h)); q = np.linspace(0, math.pi, 9); M.tubo(c + np.stack([q * 0, q * 0, -np.cos(q) * r * rz * .96], 1), np.sin(q) * r * .96 + .01, np.asarray(col) * .55, 20)
    for k in range(N):
        t = (k + .5) / N * math.pi; n = max(3, round(2 * math.pi * r * math.sin(t) / (h * 1.1)))
        for j in range(n): a = (j + .5 * (k % 2)) / n * 2 * math.pi; e = np.array([math.sin(t) * math.cos(a), math.sin(t) * math.sin(a), -math.cos(t)]); M.punto(c + e * r * [1, 1, rz], (-math.sin(a), math.cos(a), 0), normal(np.array([math.cos(t) * math.cos(a), math.cos(t) * math.sin(a), math.sin(t)])), e, 2 * math.pi * r * math.sin(t) / n, h, col)


def tira(M, ps, r, col, h=.34):
    """Un bracito o un rabito tejido en redondo alrededor de un camino."""
    ps = np.asarray(ps, float); L0 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ps, axis=0), axis=1))]; N = max(2, round(L0[-1] / h)); s = (np.arange(N) + .5) / N * L0[-1]; q = np.stack([np.interp(s, L0, ps[:, i]) for i in range(3)], 1); t = normal(np.gradient(q, axis=0)); a = normal(np.cross(t, [.1, .9, .2])); b = np.cross(t, a); n = max(4, round(2 * math.pi * r / (h * 1.1)))
    M.tubo(q, np.full(N, r * .95), np.asarray(col) * .55, 14)
    for i in range(N):
        for j in range(n): g = (j + .5 * (i % 2)) / n * 2 * math.pi; e = a[i] * math.cos(g) + b[i] * math.sin(g); M.punto(q[i] + e * r, -a[i] * math.sin(g) + b[i] * math.cos(g), t[i], e, 2 * math.pi * r / n, h, col)


def liso(nombre, col, **v):
    m, p, *_ = material(nombre, Roughness=.12, Coat_Weight=1, **v); p.inputs['Base Color'].default_value = (*col, 1); return m


def huevo(c, k, m, gira=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, location=c, rotation=gira); o = bpy.context.object; o.scale = k; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o


def cara(nombre, M):
    """Ojitos de botón, mofletes y una sonrisa bordada."""
    ps, _ = perfil(nombre); plana = nombre == 'sandia'; fuera = lambda x, z, e=0: -(1.28 + e) if plana else -(math.sqrt(max(0, np.interp(z, ps[:, 1], ps[:, 0]) ** 2 - x * x)) + .16 + e); y0 = {'pera': -.35, 'fresa': .35, 'sandia': .15}[nombre]
    negro, luz = liso('ojo', L('#1c0b12')), material('brillo')[0]; e = next(n for n in luz.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); e.inputs['Emission Color'].default_value = (1, 1, 1, 1); e.inputs['Emission Strength'].default_value = 1.2
    for l in (-1, 1): x = l * .92; huevo((x, fuera(x, y0), y0), (.33, .2, .39), negro); huevo((x - .1, fuera(x, y0, .17), y0 + .15), (.105, .05, .12), luz); huevo((x + .11, fuera(x, y0, .165), y0 - .14), (.05, .03, .055), luz)
    for l in (-1, 1):
        for i in range(5): z = y0 - .5 + (i - 2) * .1; q = np.linspace(-1, 1, 9) * .3 * math.sqrt(1 - (i - 2) ** 2 / 7); M.hebra([(l * 1.52 + a, fuera(l * 1.52 + a, z, .06), z) for a in q], .055, L('#ff8c9d') if nombre == 'pera' else L('#ffb3b8'), 2)
    q = np.linspace(-1, 1, 17); M.hebra([(a * .36, fuera(a * .36, y0 - .45, .12), y0 - .32 - .26 * (1 - a * a)) for a in q], .07, L('#3a1018'), 4)


def fruta(nombre):
    M = Madeja(); cuerpo(M, nombre); col = {'pera': PERA, 'fresa': '#d23a46', 'sandia': VERDE}[nombre]; cara(nombre, M)
    if nombre == 'pera': tira(M, [(0, 0, 3.4), (.02, 0, 4.1), (-.2, 0, 4.8), (-.55, 0, 5.3)], .2, L(GRANA), .26); hoja(M, (.1, -.05, 3.75), .55, 1.9, .62, L(HOJA))
    elif nombre == 'fresa':
        for i in range(6): a = i / 6 * 2 * math.pi + .26; hoja3(M, (0, 0, 2.72), a, 2.15, .62, L(MUSGO))
        tira(M, [(0, 0, 2.7), (.05, 0, 3.3), (.3, 0, 3.9)], .2, L(VERDE), .26)
        ps, _ = perfil('fresa')
        for z, n, g in [(1.55, 9, .2), (.3, 10, .5), (-.95, 8, .2), (-1.95, 5, .6)]:
            for j in range(n):
                a = (j + g) / n * 2 * math.pi; r = np.interp(z, ps[:, 1], ps[:, 0]) + .2; x, y = r * math.cos(a), r * math.sin(a)
                if y < 0 and abs(x) < 2.0 and -.6 < z < 1.0: continue
                M.hebra([(x, y, z + q) for q in np.linspace(-.19, .19, 7)], .11, L(NATA), .6)
    else:
        for x, z in [(-1.55, 1.4), (-.55, 1.9), (.55, 1.9), (1.55, 1.4), (-1.3, -1.5), (1.3, -1.5), (0, -1.85)]: a = math.atan2(z, x); M.hebra([(x + q * math.cos(a), -1.4, z + q * math.sin(a)) for q in np.linspace(-.21, .21, 7)], .12, L(PIPA), .6)
    for l in (-1, 1):
        x0, z0 = {'pera': (2.45, -.55), 'fresa': (2.5, -.1), 'sandia': (2.8, -.3)}[nombre]; tira(M, [(l * x0, -.3, z0), (l * (x0 + .55), -.45, z0 + (.25 if l > 0 else -.35)), (l * (x0 + 1.0), -.6, z0 + (.95 if l > 0 else -.75))], .2, L(col) * .92, .27); bola(M, (l * (x0 + 1.1), -.64, z0 + (1.15 if l > 0 else -.9)), .33, L(col) * .92, .27)
        bola(M, (l * .98, -.62, -2.85), .62, L(GRANA if nombre == 'pera' else MUSGO if nombre == 'fresa' else ROJO), .32, .72)
    return M


def hoja(M, c, a, largo, ancho, col):
    """Hoja plana, de pie."""
    c = np.asarray(c, float); d = np.array([math.cos(a), 0, math.sin(a)]); e = np.array([-d[2], 0, d[0]]); n = np.array([0, -1, 0])
    for i in range(9):
        t = (i + .5) / 9; an = ancho * math.sin(math.pi * t ** .8) ** .8; m = max(1, round(an * 2 / .27))
        for j in range(m): x = ((j + .5) / m - .5) * 2 * an; M.punto(c + d * largo * t + e * x + n * .1, e, d, n, 2 * an / m, .34, col)


def hoja3(M, c, a, largo, ancho, col):
    """Hojita del rabito de la fresa: cae por encima del cuerpo."""
    ps, _ = perfil('fresa'); d = np.array([math.cos(a), math.sin(a), 0]); e = np.array([-d[1], d[0], 0])
    for i in range(9):
        t = (i + .5) / 9; r = .1 + largo * t; alto = ps[::-1][:int(len(ps) * .36)]; z = np.interp(r, alto[:, 0], alto[:, 1]) + .22; an = ancho * math.sin(math.pi * t ** .75) ** .8; m = max(1, round(an * 2 / .27))
        for j in range(m): x = ((j + .5) / m - .5) * 2 * an; M.punto(np.array([0, 0, z]) + d * r + e * x, e, normal(d * .9 + np.array([0, 0, -.35 * t * 2])), normal(d * .5 * t + np.array([0, 0, 1.])), 2 * an / m, .32, col)


# --- foto
def dispara(ruta, lado, arriba, px, mostras=48, centro=0.):
    s = bpy.context.scene; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; bg = next(x for x in w.node_tree.nodes if x.type == 'BACKGROUND'); bg.inputs['Color'].default_value = (1, .985, .96, 1); bg.inputs['Strength'].default_value = .62
    def area(p, e, t):
        from mathutils import Vector
        l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = t; o = bpy.data.objects.new('a', l); o.location = p; o.rotation_euler = Vector(p).to_track_quat('Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = lado; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); s.camera = o
    if arriba: o.location = (0, centro, 40); area((-16, 14, 20), 5200, 9)
    else: o.location = (0, -40, centro + 5); o.rotation_euler = (math.atan2(40, 5), 0, 0); area((-10, -16, 14), 3300, 7); area((12, -10, 4), 500, 9)
    r = s.render; r.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = mostras; s.cycles.use_denoising = True; s.cycles.max_bounces = 4; r.film_transparent = True; r.resolution_x = r.resolution_y = px; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; s.view_settings.view_transform = 'Khronos PBR Neutral'; r.filepath = ruta; bpy.ops.render.render(write_still=True)


LADO = {'pera': (19.4, 3.0), 'sandia': (18.6, 0.2), 'fresa': (17.8, 1.15)}   # lado de la foto y altura de su centro, en cm
if __name__ == '__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True); pide = [a for a in sys.argv[1:] if not a.startswith('--')]; px = 1200; K = .5 if '--prueba' in sys.argv else 1   # --prueba: a media resolución y sin tocar la web
    for n in LADO:
        for q in (n, n + '-cara'):
            if pide and q not in pide: continue
            t0 = time.time(); limpia(); r = f'{TMP}/g-{q}.png'
            if q == n: M = Madeja(); globals()['posa_' + n](M); M.cose(n, .2); dispara(r, LADO[n][0], True, int(px * K), int(48 * K), LADO[n][1]); a = Image.open(r); K < 1 or (a.save(f'{WEB}/img/ganchillo/{n}.webp', quality=88, method=6), a.resize((176, 176), Image.LANCZOS).save(f'{WEB}/img/mini/{n}.webp', quality=86))
            else: M = fruta(n); M.cose(q, .14, 20000); dispara(r, {'pera': 9.6, 'fresa': 9.0, 'sandia': 9.4}[n], False, int(800 * K), int(48 * K), {'pera': 1.0, 'fresa': .35, 'sandia': -.15}[n]); K < 1 or Image.open(r).resize((400, 400), Image.LANCZOS).save(f'{WEB}/assets/{n}.webp', quality=88, method=6)
            print(q, M.n, round(time.time() - t0), 's', flush=True)
