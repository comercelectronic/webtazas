"""El campo de cada fruta: un huerto de perales, un sandiar y un fresal, hechos hoja a hoja. Lo usan las fotos (estudio.py) y el fondo de la película 3D.

  python taller/campo.py            fondos de la película -> web/img/campo/<fruta>.webp

Medidas en centímetros. La mesa queda en z = 0. El campo entero, cielo incluido, baja unos grados hacia el fondo: así asoman los árboles y el horizonte aunque la foto esté hecha mirando un poco hacia abajo.
Tierra, tablas y cielos: Poly Haven (CC0).
"""
import math, os
import bpy, numpy as np
from mathutils import Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__)); MAT = f'{AQUI}/material/campo'
BORDE = 17    # hasta dónde llega la mesa por detrás
SUELO, VUELCO, TIERRA = {'pera': -72, 'sandia': -19, 'fresa': -15}, {'pera': 10, 'sandia': 5, 'fresa': 5}, []    # altura del suelo y grados que baja el campo
un = lambda v: np.asarray(v, float) / (np.linalg.norm(v) + 1e-9)


def lineal(h):
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return tuple(np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)) + (1,)


class Monton:
    """Va juntando piezas en una sola malla. «azar» es un número por pieza para que no haya dos hojas del mismo verde."""
    def __init__(self): self.v, self.f, self.uv, self.a, self.m, self.n = [], [], [], [], [], 0
    def pon(self, pieza, ejes=None, en=(0, 0, 0), escala=1, azar=0., mat=0):
        v, f, uv = pieza; w = v * escala
        if ejes is not None: w = w @ np.asarray(ejes)
        self.v.append(w + np.asarray(en, float)); self.f.append(f + self.n); self.uv.append(uv); self.a.append(np.full(len(v), azar)); self.m.append(np.full(len(f), mat)); self.n += len(v)
    def malla(self, nombre, mats):
        v, f = np.concatenate(self.v).astype(np.float32), np.concatenate(self.f).astype(np.int32); me = bpy.data.meshes.new(nombre); me.vertices.add(len(v)); me.vertices.foreach_set('co', v.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 4)); me.update(calc_edges=True)
        me.uv_layers.new(name='uv').data.foreach_set('uv', np.concatenate(self.uv)[f.ravel()].astype(np.float32).ravel()); me.attributes.new('azar', 'FLOAT', 'POINT').data.foreach_set('value', np.concatenate(self.a).astype(np.float32))
        for m in mats: me.materials.append(m)
        me.polygons.foreach_set('material_index', np.concatenate(self.m).astype(np.int32)); me.polygons.foreach_set('use_smooth', np.ones(len(f), bool)); me.update(); return me


def planta(me, en=(0, 0, 0), giro=0., escala=1., inclina=(0, 0)):
    o = bpy.data.objects.new(me.name, me); o.location = en; o.rotation_euler = (*inclina, giro); o.scale = (escala,) * 3; bpy.context.collection.objects.link(o); o.parent = TIERRA[0] if TIERRA else None; return o


def rejilla(nx, ny):
    i, j = np.meshgrid(np.arange(nx - 1), np.arange(ny - 1)); a = (j * nx + i).ravel(); return np.stack([a, a + 1, a + nx + 1, a + nx], 1)


def hoja(largo, ancho, perfil, nu=7, nv=22, pliegue=.25, caida=.25, onda=.04, adelanta=.0, rng=None):
    """Hoja tumbada: crece hacia +y, el haz mira a +z."""
    u, v = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); w = perfil(v) * ancho / 2; x = u * w; y = v * largo + adelanta * np.abs(u) * w; f = rng.uniform(0, 6.28, 2) if rng else (0, 1)
    z = pliegue * np.abs(x) - caida * largo * v ** 2 + onda * largo * np.sin(v * 9 + f[0] + u * 1.2) * np.abs(u) + onda * .5 * largo * np.sin(v * 21 + f[1]) * np.abs(u) ** 2
    return np.stack([x, y, z], -1).reshape(-1, 3), rejilla(nu, nv), np.stack([u / 2 + .5, v], -1).reshape(-1, 2)


def tubo(p, r, n=7):
    p = np.asarray(p, float); r = np.broadcast_to(r, len(p)); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; a = np.cross(t, [.13, .21, .97]); a /= np.linalg.norm(a, axis=1, keepdims=True) + 1e-9; b = np.cross(t, a); k = np.linspace(0, 2 * np.pi, n)
    v = p[:, None] + r[:, None, None] * (np.cos(k)[None, :, None] * a[:, None] + np.sin(k)[None, :, None] * b[:, None]); u, w = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, len(p))); return v.reshape(-1, 3), rejilla(n, len(p)), np.stack([u, w], -1).reshape(-1, 2)


def torno(perfil, n=28):
    """Cuerpo de revolución: lista de (radio, altura)."""
    p = np.asarray(perfil, float); k = np.linspace(0, 2 * np.pi, n); v = np.stack([p[:, None, 0] * np.cos(k), p[:, None, 0] * np.sin(k), np.repeat(p[:, None, 1], n, 1)], -1); u, w = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, len(p))); return v.reshape(-1, 3), rejilla(n, len(p)), np.stack([u, w], -1).reshape(-1, 2)


def ejes(d, n=(0, 0, 1)):
    """Base para una hoja que apunta a d y cuyo haz mira hacia n."""
    y = un(d); x = np.cross(y, n); x = un(x) if np.linalg.norm(x) > 1e-4 else np.array([1., 0, 0]); return np.stack([x, y, np.cross(x, y)])


def arco(a, d, largo, cae, n=9):
    """Tallo que sale de a en la dirección d y se va venciendo."""
    t = np.linspace(0, 1, n)[:, None]; return np.asarray(a, float) + un(d) * largo * t + np.array([0, 0, -1.]) * cae * largo * t ** 2


# --- materiales
def nuevo(nombre, **v):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; n = m.node_tree.nodes; p = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    for k, x in v.items(): p.inputs[k.replace('_', ' ')].default_value = x
    return m, p, n, m.node_tree.links


def rampa(n, l, entra, *pasos):
    r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(pasos): e.new(.5)
    for x, (q, c) in zip(e, pasos): x.position = q; x.color = lineal(c) if isinstance(c, str) else (c, c, c, 1)
    if entra is not None: l.new(entra, r.inputs[0])
    return r


def cuenta(n, l, op, a, b=None, c=None):
    m = n.new('ShaderNodeMath'); m.operation = op
    for i, x in enumerate((a, b, c)):
        if x is None: continue
        if isinstance(x, (int, float)): m.inputs[i].default_value = x
        else: l.new(x, m.inputs[i])
    return m.outputs[0]


def verde(nombre, colores, nervio, nervios=7, aspero=.42, pasa=.34, hondo=.5):
    """Hoja: dos o tres verdes según el azar, nervios más claros, algo de relieve y luz que la atraviesa."""
    m, p, n, l = nuevo(nombre, Roughness=aspero); p.inputs['Specular IOR Level'].default_value = .42; a = n.new('ShaderNodeAttribute'); a.attribute_name = 'azar'; o = n.new('ShaderNodeObjectInfo'); r = rampa(n, l, cuenta(n, l, 'FRACT', cuenta(n, l, 'ADD', a.outputs['Fac'], cuenta(n, l, 'MULTIPLY', o.outputs['Random'], .35))), *[(i / max(1, len(colores) - 1), c) for i, c in enumerate(colores)])
    t = n.new('ShaderNodeUVMap'); s = n.new('ShaderNodeSeparateXYZ'); l.new(t.outputs[0], s.inputs[0]); lado = cuenta(n, l, 'ABSOLUTE', cuenta(n, l, 'MULTIPLY_ADD', s.outputs[0], 2, -1)); lat = cuenta(n, l, 'ABSOLUTE', cuenta(n, l, 'MULTIPLY_ADD', cuenta(n, l, 'FRACT', cuenta(n, l, 'MULTIPLY', cuenta(n, l, 'MULTIPLY_ADD', lado, -.22, s.outputs[1]), nervios)), 2, -1))
    v1, v2 = rampa(n, l, lado, (.0, 1.), (.07, 0.)), rampa(n, l, lat, (.0, .8), (.16, 0.)); ner = cuenta(n, l, 'MAXIMUM', v1.outputs[0], v2.outputs[0]); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; l.new(cuenta(n, l, 'MULTIPLY', ner, .55), x.inputs[0]); l.new(r.outputs[0], x.inputs[6]); x.inputs[7].default_value = lineal(nervio); l.new(x.outputs[2], p.inputs['Base Color'])
    b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = hondo; b.inputs['Distance'].default_value = .12; b.invert = True; l.new(ner, b.inputs['Height']); l.new(b.outputs[0], p.inputs['Normal']); tr = n.new('ShaderNodeBsdfTranslucent'); g = n.new('ShaderNodeHueSaturation'); g.inputs['Hue'].default_value = .485; g.inputs['Saturation'].default_value = 1.15; g.inputs['Value'].default_value = 1.7; l.new(x.outputs[2], g.inputs['Color']); l.new(g.outputs[0], tr.inputs['Color'])
    mz = n.new('ShaderNodeMixShader'); mz.inputs[0].default_value = pasa; sal = next(q for q in n if q.type == 'OUTPUT_MATERIAL'); l.new(p.outputs[0], mz.inputs[1]); l.new(tr.outputs[0], mz.inputs[2]); l.new(mz.outputs[0], sal.inputs['Surface']); return m


def liso(nombre, color, aspero=.6, color2=None, escala=1.5, pasa=0):
    m, p, n, l = nuevo(nombre, Roughness=aspero); p.inputs['Base Color'].default_value = lineal(color); p.inputs['Subsurface Weight'].default_value = pasa; p.inputs['Subsurface Scale'].default_value = .4
    if color2: c = n.new('ShaderNodeTexCoord'); t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = escala; l.new(c.outputs['Object'], t.inputs['Vector']); r = rampa(n, l, t.outputs[0], (.35, color), (.65, color2)); l.new(r.outputs[0], p.inputs['Base Color'])
    return m


def suelo(hierba):
    m, p, n, l = nuevo('suelo', Roughness=.95); p.inputs['Specular IOR Level'].default_value = .15; c = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / 130,) * 3; l.new(c.outputs['Object'], mp.inputs[0]); t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{MAT}/tierra.jpg'); l.new(mp.outputs[0], t.inputs[0]); g = n.new('ShaderNodeHueSaturation'); l.new(t.outputs[0], g.inputs['Color'])
    g.inputs['Value'].default_value = 1.9; g.inputs['Saturation'].default_value = .95
    if hierba: z = n.new('ShaderNodeTexNoise'); z.inputs['Scale'].default_value = .012; l.new(c.outputs['Object'], z.inputs['Vector']); r = rampa(n, l, z.outputs[0], (.3, '#4f6a24'), (.7, '#7f8f3c')); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[0].default_value = .75; l.new(g.outputs[0], x.inputs[6]); l.new(r.outputs[0], x.inputs[7]); l.new(x.outputs[2], p.inputs['Base Color'])
    else: l.new(g.outputs[0], p.inputs['Base Color'])
    h = n.new('ShaderNodeTexImage'); h.image = bpy.data.images.load(f'{MAT}/tierra-normal.jpg'); h.image.colorspace_settings.name = 'Non-Color'; l.new(mp.outputs[0], h.inputs[0]); q = n.new('ShaderNodeNormalMap'); q.inputs['Strength'].default_value = 1.4; l.new(h.outputs[0], q.inputs['Color']); l.new(q.outputs[0], p.inputs['Normal']); return m


def terreno(surcos, hierba):
    """Suelo con su cuesta; los surcos corren hacia el fondo."""
    nx, ny = 420, 300; x, y = np.meshgrid(np.linspace(-1, 1, nx), np.linspace(0, 1, ny)); x = np.sign(x) * np.abs(x) ** 1.8 * 3500; y = -250 + y ** 2.2 * 5200; z = np.zeros_like(x); rng = np.random.default_rng(3)
    for _ in range(14): k, a, f = rng.uniform(.01, .09), rng.uniform(0, 6.28), rng.uniform(0, 6.28); z += .05 / k ** .7 * np.sin((x * np.cos(a) + y * np.sin(a)) * k + f) * np.clip(np.hypot(x, y) / 60 - .3, 0, 1) * .3
    if surcos: z += 4.5 * np.cos(x * 2 * np.pi / surcos + np.pi) * np.clip((700 - np.abs(x)) / 200, 0, 1) - 4.5
    m = Monton(); m.pon((np.stack([x, y, z], -1).reshape(-1, 3), rejilla(nx, ny), np.zeros((nx * ny, 2)))); planta(m.malla('suelo', [suelo(hierba)]))


def mesa(ancho=420, hondo=BORDE, alante=95):
    """Mesa larga de tablas."""
    m, p, n, l = nuevo('tabla', Roughness=.6); p.inputs['Specular IOR Level'].default_value = .35; t = n.new('ShaderNodeUVMap'); im = {}
    for k in ('', '-normal', '-aspero'): i = im[k] = n.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(f'{MAT}/tabla{k}.jpg'); i.interpolation = 'Cubic'; l.new(t.outputs[0], i.inputs[0]); i.image.colorspace_settings.name = 'Non-Color' if k else 'sRGB'
    a = n.new('ShaderNodeAttribute'); a.attribute_name = 'azar'; g = n.new('ShaderNodeHueSaturation'); g.inputs['Saturation'].default_value = float(os.environ.get('TABLA_S', .62)); l.new(im[''].outputs[0], g.inputs['Color']); l.new(cuenta(n, l, 'MULTIPLY_ADD', a.outputs['Fac'], .3, float(os.environ.get('TABLA_V', 1.55))), g.inputs['Value']); l.new(g.outputs[0], p.inputs['Base Color']); l.new(im['-aspero'].outputs[0], p.inputs['Roughness']); q = n.new('ShaderNodeNormalMap'); q.inputs['Strength'].default_value = .9; l.new(im['-normal'].outputs[0], q.inputs['Color']); l.new(q.outputs[0], p.inputs['Normal'])
    b = 9.4; y = hondo; i = 0; rng = np.random.default_rng(4); M = Monton(); r = .35; G = 3.2
    while y > -alante:
        y0, y1 = y - b + .22, y; per = [(y0, -G), (y0, -r), (y0 + r * .3, -r * .3), (y0 + r, 0), (y1 - r, 0), (y1 - r * .3, -r * .3), (y1, -r), (y1, -G)]; f = rng.uniform(0, 1); dz = rng.uniform(-.06, .06); nx = 2; v = np.array([(x, a, c + dz) for a, c in per for x in (-ancho / 2, ancho / 2)]); largo = np.cumsum([0] + [math.hypot(per[k + 1][0] - per[k][0], per[k + 1][1] - per[k][1]) for k in range(7)]); tab = i % 13
        uv = np.array([(x / 122 + f, 1 - (tab + .04 + min(.92, max(0, (w - G + r) / (b + .5)) * .92)) / 13) for w in largo for x in (-ancho / 2, ancho / 2)]); M.pon((v, rejilla(nx, 8)[:, ::-1], uv), azar=rng.uniform(0, 1)); y -= b; i += 1
    o = planta(M.malla('mesa', [m])); o.data.polygons.foreach_set('use_smooth', np.zeros(len(o.data.polygons), bool)); return o


# --- peral
OVAL = lambda v: np.clip(np.sin(np.pi * np.clip(v, 0, 1) ** .8), 0, 1) ** .75
def pera_cuerpo(h=9.5, r=3.5):
    t = np.linspace(0, 1, 26); ra = r * np.sin(np.pi * t ** .62) ** .72 * np.where(t > .45, 1 - .42 * np.clip((t - .45) / .4, 0, 1) ** 1.1, 1); ra[0] = ra[-1] = .05; return torno(np.stack([ra, t * h - h + .1], 1))


def mats_peral():
    hj = verde('hoja-peral', ['#2f5a1c', '#47772a', '#6a9636', '#3b6a22'], '#a9c46c', 8, .3, .36, .35); palo = liso('palo-peral', '#6b5a48', .85, '#8d7f6c', .6); m, p, n, l = nuevo('piel-pera', Roughness=.34); p.inputs['Subsurface Weight'].default_value = .12; p.inputs['Subsurface Scale'].default_value = .5; c = n.new('ShaderNodeTexCoord'); a = n.new('ShaderNodeAttribute'); a.attribute_name = 'azar'
    t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = .16; l.new(c.outputs['Object'], t.inputs['Vector']); r = rampa(n, l, t.outputs[0], (.36, '#b9cf3e'), (.5, '#dcd84a'), (.66, '#e8b04a')); v = n.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 3.4; l.new(c.outputs['Object'], v.inputs['Vector']); d = rampa(n, l, v.outputs['Distance'], (.06, 1.), (.14, 0.)); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; l.new(cuenta(n, l, 'MULTIPLY', d.outputs[0], .5), x.inputs[0]); l.new(r.outputs[0], x.inputs[6]); x.inputs[7].default_value = lineal('#8d8a2c'); l.new(x.outputs[2], p.inputs['Base Color']); return [hj, palo, m]


def brote(M, en, d, rng, peras=.5, n=6):
    """Ramillete de hojas (y quizá una pera colgando) que sale de la rama."""
    for i in range(n):
        a = rng.uniform(0, 6.28); e = un(un(d) * .55 + np.array([math.cos(a), math.sin(a), rng.uniform(-.35, .55)])); L = rng.uniform(5.2, 8.6); tallo = arco(en, e, rng.uniform(2, 3.6), .25, 4); M.pon(tubo(tallo, .09, 4), mat=0, azar=.6)
        M.pon(hoja(L, L * rng.uniform(.55, .68), OVAL, 5, 11, rng.uniform(.15, .45), rng.uniform(.08, .4), .035, rng=rng), ejes(un(tallo[-1] - tallo[-2] + np.array([0, 0, -.25]) * rng.uniform(0, 1)), un([rng.normal(0, .4), rng.normal(-.25, .4), 1])), tallo[-1], azar=rng.uniform(0, 1))
    if rng.random() < peras:
        t = arco(en, [rng.normal(0, .3), rng.normal(0, .3), -1], rng.uniform(2.4, 3.6), .2, 5); M.pon(tubo(t, .17, 6), mat=1); k = rng.uniform(.82, 1.12); g = rng.uniform(0, 6.28); q = rng.normal(0, .12, 2); z = un([q[0], q[1], 1]); x = un(np.cross([math.sin(g), math.cos(g), 0], z)); M.pon(pera_cuerpo(), np.stack([x, np.cross(z, x), z]), t[-1], k, rng.uniform(0, 1), 2)


def rama(M, en, d, largo, grueso, rng, cae=.3, peras=.5, paso=4.2, nivel=0):
    p = arco(en, d, largo, cae, 16); p[1:-1] += rng.normal(0, largo * .006, (14, 3)); r = np.linspace(grueso, grueso * .3, 16); M.pon(tubo(p, r, 8), mat=1)
    for s in np.arange(.12 if nivel else .2, 1.001, paso / largo):
        i = min(14, int(s * 15)); q = p[i] + (p[i + 1] - p[i]) * (s * 15 - i); t = un(p[i + 1] - p[i]); brote(M, q, t, rng, peras)
        if nivel < 1 and rng.random() < .42: a = rng.uniform(0, 6.28); rama(M, q, un(t * .9 + np.array([math.cos(a), math.sin(a), rng.uniform(-.5, .5)])), largo * rng.uniform(.22, .42), grueso * .42, rng, cae * 1.2, peras, paso, nivel + 1)


def arbol(mats, sem, alto_t=75, copa=(150, 130), n=620):
    rng = np.random.default_rng(sem); M = Monton(); t = np.linspace(0, 1, 9)[:, None]; tr = np.array([0, 0, 0.]) + t * [rng.normal(0, 9), rng.normal(0, 9), alto_t + 60]; tr[1:-1] += rng.normal(0, 1.6, (7, 3)); M.pon(tubo(tr, np.linspace(8.5, 5, 9), 12), mat=1); cima = tr[-3]
    for i in range(9): a = i * 2.4 + rng.uniform(-.3, .3); M.pon(tubo(arco(cima, [math.cos(a), math.sin(a), rng.uniform(.25, 1.1)], rng.uniform(90, 150), rng.uniform(.1, .45), 9), np.linspace(3.6, .8, 9), 7), mat=1)
    for _ in range(n): d = un(rng.normal(0, 1, 3)); k = rng.uniform(.55, 1) ** .6; q = cima + np.array([0, 0, 58]) + d * [copa[0] * k, copa[0] * k, copa[1] * k * (.72 if d[2] < 0 else 1)]; brote(M, q, d + [0, 0, .2], rng, .16, 9)
    return M.malla(f'peral-{sem}', mats)


def hierba(nombre, colores, lado=70, n=3000, alta=(5, 13), sem=1, flores=0):
    rng = np.random.default_rng(sem); k = 5; x, y = rng.uniform(-lado / 2, lado / 2, (2, n)); L = rng.uniform(*alta, n) * (.65 + .5 * np.sin(x * .13) * np.sin(y * .17 + 1)); a, e = rng.uniform(0, 6.28, n), rng.uniform(.1, .75, n); w = rng.uniform(.18, .36, n); t = np.linspace(0, 1, k); d = np.stack([np.cos(a), np.sin(a)], 1); lat = np.stack([-d[:, 1], d[:, 0]], 1)
    c = np.zeros((n, k, 3)); c[..., 0] = x[:, None] + d[:, :1] * (e * L)[:, None] * t ** 1.8; c[..., 1] = y[:, None] + d[:, 1:] * (e * L)[:, None] * t ** 1.8; c[..., 2] = L[:, None] * (t - .22 * e[:, None] * t ** 2); an = w[:, None] * (1 - t ** 2 * .92); v = np.stack([c - np.concatenate([lat[:, None] * an[..., None] / 2, np.zeros((n, k, 1))], -1), c + np.concatenate([lat[:, None] * an[..., None] / 2, np.zeros((n, k, 1))], -1)], 2).reshape(-1, 3)
    b = np.arange(n)[:, None] * k * 2; f = np.concatenate([b + 2 * i + np.array([[0, 1, 3, 2]]) for i in range(k - 1)]); uv = np.tile(np.stack(np.meshgrid([0., 1], t), -1).reshape(-1, 2), (n, 1)); M = Monton(); M.pon((v, f, uv)); M.a = [np.repeat(rng.uniform(0, 1, n), k * 2)]
    for _ in range(flores):
        q = rng.uniform(-lado / 2, lado / 2, 2); h = rng.uniform(8, 14); M.pon(tubo(arco([*q, 0], [rng.normal(0, .15), rng.normal(0, .15), 1], h, .05, 4), .09, 4), azar=.5); z = np.array([*q, h * .95])
        for i in range(12): g = i * .5236; M.pon(hoja(1.15, .5, lambda s: np.clip(np.sin(np.pi * s ** .6), .05, 1), 3, 4, 0, .1, 0), ejes([math.cos(g), math.sin(g), .15]), z, mat=1)
        M.pon(torno([(.01, .28), (.3, .2), (.42, 0)], 8), en=z, mat=2)
    return M.malla(nombre, [verde('hierba', colores, '#9fb35a', 0, .5, .4, .1), liso('petalo', '#ffffff', .6, pasa=.3), liso('boton', '#f0b323', .7)])


def reparte(mallas, xs, ys, lado, rng, quita=None, baja=0., escala=(.85, 1.15)):
    for x in np.arange(*xs, lado):
        for y in np.arange(*ys, lado):
            q = (x + rng.uniform(-.25, .25) * lado, y + rng.uniform(-.25, .25) * lado)
            if quita and quita(*q): continue
            planta(mallas[rng.integers(len(mallas))], (*q, -baja), rng.uniform(0, 6.28), rng.uniform(*escala))


def peral():
    rng = np.random.default_rng(12); mats = mats_peral(); terreno(0, True); g = [hierba(f'hierba{i}', ['#4d7524', '#7c9a3a', '#9fae4f', '#5f8a2c'], sem=i, flores=5) for i in (1, 2, 3)]; reparte(g, (-620, 621), (70, 1400), 62, rng);
    a = [arbol(mats, s) for s in (1, 2, 3)]
    for i, (x, y) in enumerate([(-190, 420), (210, 520), (-60, 800), (-470, 760), (480, 880), (190, 1150), (-330, 1250), (-760, 1150), (800, 1300), (-80, 1650), (480, 1700), (-620, 1800), (1150, 1700), (-1150, 1700), (200, 2200), (-300, 2300), (750, 2300)]): planta(a[i % 3], (x, y, -2), rng.uniform(0, 6.28), rng.uniform(.9, 1.15))
    for en, d, L, gr, s in [((88, 52, 104), (-1, .05, -.18), 84, 1.5, 21), ((-118, 84, 112), (1, -.05, -.16), 96, 1.6, 22), ((70, 130, 118), (-1, 0, -.05), 110, 1.6, 23), ((175, 95, 100), (-1, 0, -.1), 80, 1.4, 24)]: M = Monton(); rama(M, en, d, L, gr, np.random.default_rng(s), .34, .62); planta(M.malla(f'rama{s}', mats))


# --- sandiar
def lobulos(v):
    b = np.clip(np.sin(np.pi * np.clip(v, 0, 1) ** .85), 0, 1) ** .7; return b * (.34 + .66 * np.abs(np.sin(v * np.pi * 3.1 + .35)) ** .8) * (1 + .1 * np.sin(v * 46))


def mats_sandia():
    hj = verde('hoja-sandia', ['#4a7040', '#5d8648', '#7c9f58', '#527a44'], '#c3d3a0', 6, .55, .3, .6); tl = liso('tallo-sandia', '#8aa557', .6, '#a9bb72', .8); m, p, n, l = nuevo('piel-sandia', Roughness=.27); p.inputs['Coat Weight'].default_value = .15; t = n.new('ShaderNodeUVMap'); s = n.new('ShaderNodeSeparateXYZ'); l.new(t.outputs[0], s.inputs[0]); c = n.new('ShaderNodeTexCoord'); z = n.new('ShaderNodeTexNoise'); z.inputs['Scale'].default_value = .42; z.inputs['Detail'].default_value = 6; z.inputs['Roughness'].default_value = .68; l.new(c.outputs['Object'], z.inputs['Vector'])
    fr = cuenta(n, l, 'SINE', cuenta(n, l, 'MULTIPLY_ADD', s.outputs[0], 2 * math.pi * 9, cuenta(n, l, 'MULTIPLY', z.outputs[0], 7.))); r = rampa(n, l, cuenta(n, l, 'MULTIPLY_ADD', fr, .5, .5), (.3, '#1c4a20'), (.52, '#2f6b2c'), (.66, '#a6c56a'), (.95, '#c5d88c')); l.new(r.outputs[0], p.inputs['Base Color']); return [hj, tl, m, liso('flor-sandia', '#f6cf3a', .6, pasa=.2)]


def mata_sandia(mats, sem, n=4, largo=105):
    rng = np.random.default_rng(sem); M = Monton()
    for i in range(n):
        a = i * 6.28 / n + rng.uniform(-.5, .5); k = 26; an = a + np.cumsum(rng.normal(0, .13, k)); p = np.zeros((k, 3)); p[1:, 0] = np.cumsum(np.cos(an[1:])) * largo / k; p[1:, 1] = np.cumsum(np.sin(an[1:])) * largo / k; p[:, 2] = 1.2 + 1.4 * np.abs(np.sin(np.arange(k) * .5 + a)); M.pon(tubo(p, np.linspace(.5, .22, k), 6), mat=1)
        for j in range(1, k):
            for _ in range(1 + (rng.random() < .55)):
                b = an[j] + rng.choice([-1, 1]) * rng.uniform(.7, 1.5); H = rng.uniform(8, 19); t = arco(p[j], [math.cos(b) * .6, math.sin(b) * .6, 1], H, .22, 6); M.pon(tubo(t, .24, 5), mat=1); L = rng.uniform(10, 17) * (1 - .35 * j / k); M.pon(hoja(L, L * .95, lobulos, 9, 40, rng.uniform(.05, .3), rng.uniform(.05, .3), .045, .22, rng), ejes([math.cos(b), math.sin(b), rng.uniform(-.25, .3)], un([rng.normal(0, .25), rng.normal(-.2, .25), 1])), t[-1], azar=rng.uniform(0, 1))
            if rng.random() < .16:
                z = p[j] + [rng.normal(0, 3), rng.normal(0, 3), rng.uniform(6, 13)]; M.pon(tubo([p[j], (p[j] + z) / 2 + [1, 0, 0], z], .15, 4), mat=1)
                for q in range(5): g = q * 1.2566; M.pon(hoja(1.9, 1.9, OVAL, 3, 5, .2, .15, .03), ejes([math.cos(g), math.sin(g), .35]), z, mat=3)
            if rng.random() < .3: g = np.linspace(0, 1, 46); q = rng.uniform(.5, 1.1); e = un([math.cos(an[j]), math.sin(an[j]), .7]); w = ejes(e); c = p[j] + np.outer(g * 8, e) + (np.outer(np.cos(g * 34), w[0]) + np.outer(np.sin(g * 34), w[2])) * (q * np.clip(g * 3 - .6, 0, 1))[:, None]; M.pon(tubo(c, .085, 4), mat=1)
    return M.malla(f'mata-{sem}', mats)


def sandia(mats, r=13., k=1.12):
    t = np.linspace(0, np.pi, 40); M = Monton(); M.pon(torno(np.stack([np.maximum(.02, r * np.sin(t)), r * k * np.cos(t) - .6 * np.exp(-(t / .12) ** 2)], 1)[::-1], 72), mat=2); M.pon(tubo([(0, 0, r * k - .7), (.4, 0, r * k + 1.6), (2, .3, r * k + 3.2), (4.5, 1.2, r * k + 3)], .42, 8), mat=1); return M.malla('sandia', mats)


def sandiar():
    rng = np.random.default_rng(5); mats = mats_sandia(); terreno(0, False); ma = [mata_sandia(mats, s) for s in (1, 2, 3, 4)]; sa = [sandia(mats, 13, 1.1), sandia(mats, 12, 1.28), sandia(mats, 14, 1.04)]
    libre = lambda x, y: y < BORDE + 38; reparte(ma, (-700, 701), (62, 1700), 74, rng, libre, 1, (.72, 1.))
    for i, (x, y, k) in enumerate([(27, 38, .78), (-33, 44, .86), (-78, 62, 1.), (76, 70, 1.05), (8, 92, 1.), (-30, 130, 1.1), (48, 140, 1.1), (-120, 150, 1), (135, 160, 1.1), (-70, 215, 1.15), (18, 225, 1.15), (100, 260, 1.15), (-170, 290, 1.15), (-20, 340, 1.2), (210, 330, 1.2), (70, 420, 1.2), (-110, 450, 1.2), (-260, 520, 1.2), (180, 560, 1.2), (0, 640, 1.2), (-180, 760, 1.2), (120, 820, 1.2)]): planta(sa[i % 3], (x, y, 11.5 * k), rng.uniform(0, 6.28), k, (rng.uniform(1.1, 1.75), rng.uniform(-.3, .3)))


# --- fresal
def hojuela(v): return np.clip(np.sin(np.pi * np.clip(v, 0, 1) ** 1.25), 0, 1) ** .62 * (1 + .09 * (1 - 2 * ((v * 11) % 1)) * (v > .18))


def mats_fresa():
    hj = verde('hoja-fresa', ['#2f6a25', '#478530', '#6aa03c', '#3a7528'], '#b4d07a', 9, .4, .32, .9); tl = liso('tallo-fresa', '#8fae4d', .6, '#a8863f', .25, .1); m, p, n, l = nuevo('piel-fresa', Roughness=.24); p.inputs['Subsurface Weight'].default_value = .18; p.inputs['Subsurface Scale'].default_value = .35; p.inputs['Coat Weight'].default_value = .3; a = n.new('ShaderNodeAttribute'); a.attribute_name = 'azar'; t = n.new('ShaderNodeUVMap'); s = n.new('ShaderNodeSeparateXYZ'); l.new(t.outputs[0], s.inputs[0])
    r = rampa(n, l, s.outputs[1], (.0, '#c40f17'), (.72, '#d81b1b'), (.97, '#f2b9a0')); v = n.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 1; mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (17, 11, 1); mp.inputs['Rotation'].default_value = (0, 0, .5); l.new(t.outputs[0], mp.inputs[0]); l.new(mp.outputs[0], v.inputs['Vector']); d = rampa(n, l, v.outputs['Distance'], (.13, 1.), (.2, 0.)); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; l.new(d.outputs[0], x.inputs[0]); x.inputs[7].default_value = lineal('#efc35a'); w = n.new('ShaderNodeMix'); w.data_type = 'RGBA'; l.new(rampa(n, l, a.outputs['Fac'], (.0, 1.), (.02, 0.)).outputs[0], w.inputs[0]); l.new(r.outputs[0], w.inputs[6]); w.inputs[7].default_value = lineal('#dfe3a8'); l.new(w.outputs[2], x.inputs[6]); l.new(x.outputs[2], p.inputs['Base Color'])
    b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .7; b.inputs['Distance'].default_value = .12; l.new(rampa(n, l, v.outputs['Distance'], (.12, 0.), (.4, 1.)).outputs[0], b.inputs['Height']); l.new(b.outputs[0], p.inputs['Normal']); return [hj, tl, m, liso('flor-fresa', '#fffdf6', .6, pasa=.3), liso('centro-fresa', '#f0c02e', .7)]


def fresa_cuerpo(h=3.5, r=1.45): t = np.linspace(0, 1, 18); q = r * np.sin(np.pi * np.clip(t, 0, 1) ** .62) ** .8; q = np.where(t > .55, np.maximum(q, r * (1 - .55 * ((t - .55) / .45) ** 2)), q); q[0] = q[-1] = .02; return torno(np.stack([q, t * h - h], 1), 24)


def fresa(M, en, rng, k=1., verdosa=False, tumba=None):
    z = un(tumba if tumba is not None else [rng.normal(0, .25), rng.normal(0, .25), 1]); x = un(np.cross([.3, 1, .1], z)); E = np.stack([x, np.cross(z, x), z]); M.pon(fresa_cuerpo(), E, en, k, 0 if verdosa else rng.uniform(.1, 1), 2)
    for i in range(9): g = i * .698; M.pon(hoja(1.35, .55, OVAL, 3, 5, .1, -.15, .05), ejes(E.T @ np.array([math.cos(g), math.sin(g), .12]), z), np.asarray(en) + z * .02, k, .6, 0)


def mata_fresa(mats, sem, hojas=24, frutos=8):
    rng = np.random.default_rng(sem); M = Monton()
    for i in range(hojas):
        a = i * 2.4 + rng.uniform(-.4, .4); e = rng.uniform(.25, 1.25); t = arco([0, 0, 0], [math.cos(a) * e, math.sin(a) * e, 1], rng.uniform(10, 18), .28, 8); M.pon(tubo(t, .15, 5), mat=1); d = np.array([math.cos(a), math.sin(a), rng.uniform(-.25, .15)]); nn = un([math.cos(a) * .25, math.sin(a) * .25 - .15, 1]); L = rng.uniform(5, 7.6)
        for g, k in ((0, 1), (1.25, .92), (-1.25, .92)): w = np.array([d[0] * math.cos(g) - d[1] * math.sin(g), d[0] * math.sin(g) + d[1] * math.cos(g), d[2]]); M.pon(hoja(L * k, L * k * .92, hojuela, 7, 34, rng.uniform(.18, .4), rng.uniform(.02, .2), .03, .12, rng), ejes(w, nn), t[-1], azar=rng.uniform(0, 1))
    for i in range(frutos):
        a = rng.uniform(0, 6.28); t = arco([0, 0, 2], [math.cos(a), math.sin(a), .75], rng.uniform(13, 19), .62, 9); M.pon(tubo(t, .12, 5), mat=1)
        for j in range(rng.integers(1, 4)): q = t[-1] + [rng.normal(0, 1.6), rng.normal(0, 1.6), rng.uniform(-1.5, .8)]; q[2] = max(q[2], 2.9); M.pon(tubo([t[-2], (t[-2] + q) / 2 + [0, 0, .8], q], .09, 4), mat=1); fresa(M, q, rng, rng.uniform(.8, 1.25), rng.random() < .16)
    for i in range(3):
        a = rng.uniform(0, 6.28); t = arco([0, 0, 2], [math.cos(a) * .7, math.sin(a) * .7, 1], rng.uniform(14, 19), .2, 7); M.pon(tubo(t, .1, 4), mat=1); E = ejes([math.cos(a), math.sin(a), .3], [math.cos(a) * .6, math.sin(a) * .6 - .4, 1])
        for j in range(5): g = j * 1.2566; M.pon(hoja(1.5, 1.6, OVAL, 3, 6, .1, -.05, .03), ejes(np.array([math.cos(g), math.sin(g), .1]) @ E, E[2]), t[-1], mat=3)
        M.pon(torno([(.02, .35), (.35, .28), (.5, 0)], 10), E, t[-1], mat=4)
    return M.malla(f'fresera-{sem}', mats)


def paja(sem, lado=70, n=900):
    rng = np.random.default_rng(sem); M = Monton()
    for _ in range(n): a = rng.uniform(0, 6.28); L = rng.uniform(4, 15); q = np.array([*rng.uniform(-lado / 2, lado / 2, 2), rng.uniform(.1, 1.8)]); d = np.array([math.cos(a), math.sin(a), rng.normal(0, .08)]); M.pon(tubo([q - d * L / 2, q + [0, 0, rng.uniform(0, .5)], q + d * L / 2], rng.uniform(.1, .2), 4), azar=rng.uniform(0, 1))
    m, p, n_, l = nuevo('paja', Roughness=.55); a = n_.new('ShaderNodeAttribute'); a.attribute_name = 'azar'; l.new(rampa(n_, l, a.outputs['Fac'], (0, '#a98443'), (.5, '#d8b66a'), (1, '#ecd69a')).outputs[0], p.inputs['Base Color']); return M.malla(f'paja-{sem}', [m])


def fresal(surco=54):
    rng = np.random.default_rng(8); mats = mats_fresa(); terreno(surco, False); ma = [mata_fresa(mats, s) for s in (1, 2, 3, 4, 5)]; pj = [paja(s) for s in (1, 2)]
    for i in range(-14, 15):
        x = (i + .5) * surco
        for y in np.arange(35, 2000 if abs(i) < 8 else 1200, 21): planta(ma[rng.integers(5)], (x + rng.normal(0, 2.5), y + rng.normal(0, 3), -.8), rng.uniform(0, 6.28), rng.uniform(.85, 1.2))
        for y in np.arange(40, 900, 66): planta(pj[rng.integers(2)], (x + surco / 2, y, -8.3), rng.integers(4) * 1.5708, rng.uniform(.9, 1.1))


CAMPOS = {'pera': (peral, 'huerto', 205), 'sandia': (sandiar, 'prado', 148), 'fresa': (fresal, 'prado', 122)}


def campo(fruta, corre=0):
    """Monta el campo entero, con su mesa. «corre» lo desliza de lado, para que no todas las fotos tengan el mismo rincón detrás. El paisaje del fondo solo lo ve la cámara: la luz de la taza es la de siempre."""
    hace, cielo, giro = CAMPOS[fruta]; s = bpy.context.scene; e = bpy.data.objects.new('campo', None); e.location = (corre, 0, SUELO[fruta]); v = -math.radians(float(os.environ.get('VUELCO', VUELCO[fruta]))); e.rotation_euler = (v, 0, 0); s.collection.objects.link(e); TIERRA[:] = [e]; hace(); TIERRA.clear(); mesa(); n, l = s.world.node_tree.nodes, s.world.node_tree.links; sal = next(x for x in n if x.type == 'OUTPUT_WORLD'); luz = sal.inputs['Surface'].links[0].from_socket
    e, mp, tc, b, mz, lp = (n.new('ShaderNode' + k) for k in ('TexEnvironment', 'Mapping', 'TexCoord', 'Background', 'MixShader', 'LightPath')); e.image = bpy.data.images.load(f'{MAT}/{cielo}.hdr'); mp.inputs['Rotation'].default_value = (-v, 0, math.radians(float(os.environ.get('CAMPO_GIRO', giro)))); l.new(tc.outputs['Generated'], mp.inputs[0]); l.new(mp.outputs[0], e.inputs[0]); l.new(e.outputs[0], b.inputs[0]); b.inputs[1].default_value = float(os.environ.get('CAMPO_CIELO', 1.)); l.new(lp.outputs['Is Camera Ray'], mz.inputs[0]); l.new(luz, mz.inputs[1]); l.new(b.outputs[0], mz.inputs[2]); l.new(mz.outputs[0], sal.inputs['Surface'])


# --- el fondo de la película: lo que se ve desde la cámara, desenfocado como en una foto
LARGO, BAJA, SUBE, PPG = 115, -90, 35, 11    # grados a cada lado, hacia abajo y hacia arriba; píxeles por grado
MIRA = {'fresa': 20}    # grados hacia la derecha: así queda en medio un caballón con sus fresas y no el pasillo


def panorama(fruta, mostras=12, ppg=PPG):
    import cv2, estudio as E
    E.limpia(); E.luces(); campo(fruta); bpy.data.objects.remove(bpy.data.objects['mesa']); s = bpy.context.scene; c = bpy.data.cameras.new('pano'); o = bpy.data.objects.new('pano', c); s.collection.objects.link(o); s.camera = o; o.location = (0, -55, 23); o.rotation_euler = (math.pi / 2, 0, -math.radians(MIRA.get(fruta, 0))); c.type = 'PANO'; c.clip_end = 1e5; c.clip_start = 20
    c.panorama_type = 'EQUIRECTANGULAR'; c.longitude_min, c.longitude_max = math.radians(-LARGO), math.radians(LARGO); c.latitude_min, c.latitude_max = math.radians(BAJA), math.radians(SUBE); s.render.resolution_x, s.render.resolution_y = 2 * LARGO * ppg, (SUBE - BAJA) * ppg
    r = f'{E.TMP}/pano-{fruta}.png'; E.dispara(r, mostras); a = (cv2.imread(r).astype(np.float32) / 255) ** 2.2; k = int(.3 * ppg) * 2 + 1; y, x = np.mgrid[-1:1:k * 1j, -1:1:k * 1j]; d = (np.hypot(x, y) <= 1).astype(np.float32); d /= d.sum(); luz = a + 3 * np.clip(a - .75, 0, 1); b = np.clip(cv2.filter2D(luz, -1, d, borderType=cv2.BORDER_REPLICATE), 0, 1)
    os.makedirs(f'{AQUI}/../web/img/campo', exist_ok=True); im = (b ** (1 / 2.2) * 255).astype(np.uint8); f = f'{AQUI}/../web/img/campo/{fruta}.webp'; cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 74]); cv2.imwrite(f.replace('.webp', '-p.webp'), cv2.resize(im, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 74]); print(fruta, im.shape, os.path.getsize(f) // 1024, 'KB', flush=True)


if __name__ == '__main__':
    import sys
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for f in sys.argv[1:] or CAMPOS: panorama(f)
