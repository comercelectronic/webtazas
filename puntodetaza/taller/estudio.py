"""Estudio de fotos: las tazas de la web, con loza, tela, ganchillo y luz calculados como en una cámara de verdad (Blender Cycles).

Hace falta Python 3.13 y: pip install bpy==5.2.6 pillow opencv-python-headless
  python taller/estudio.py                 todas las tazas y los packs (unos 50 segundos por foto)
  python taller/estudio.py queso delfin    solo esas
  python taller/estudio.py packs           solo los packs de datos/sitio.json
Si la foto ya existe y es más nueva que su diseño, se salta; con --otra se repite.
Material de Poly Haven (CC0): gingham_check (tela) y veranda (luz). Unidades: centímetros.
"""
import bpy, cv2, json, math, os, sys, time
import numpy as np
from mathutils import Vector
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__)); WEB = f'{AQUI}/../web'; MAT = f'{AQUI}/material'; TMP = os.environ.get('TMP_ESTUDIO', '/tmp/estudio'); os.makedirs(TMP, exist_ok=True)
lee = lambda f: json.load(open(f'{AQUI}/../datos/{f}', encoding='utf8'))
TAZAS, SITIO = {t['slug']: t for t in lee('tazas.json')}, lee('sitio.json')
R, H, PH = 4.1, 9.5, 9.05; ANG = 20 / R; GR = .5
giro = lambda u: math.pi / 2 + ANG / 2 - u * ANG           # el mismo giro que taller/src/mesa.js
FORMA = {'volante': (13.6, .55, 7), 'salmon': (13.4, .16, 9), 'trapillo': (12.6, 0, 0), 'pina': (13.6, .1, 13)}
rng = np.random.default_rng(7)


def lineal(h):
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)


def material(nombre, **v):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; n = m.node_tree.nodes; p = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    for k, x in v.items(): p.inputs[k.replace('_', ' ')].default_value = x
    return m, p, n, m.node_tree.links


def foto(n, ruta, datos=False, extiende='REPEAT'):
    t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.abspath(ruta), check_existing=False); t.extension = extiende; t.interpolation = 'Cubic'
    if datos: t.image.colorspace_settings.name = 'Non-Color'
    return t


def malla(nombre, vs, fs, uv=None, mats=(), indices=None):
    me = bpy.data.meshes.new(nombre); vs = np.asarray(vs, np.float32); fs = np.asarray(fs, np.int32); k = fs.shape[1]
    me.vertices.add(len(vs)); me.vertices.foreach_set('co', vs.ravel()); me.loops.add(fs.size); me.loops.foreach_set('vertex_index', fs.ravel()); me.polygons.add(len(fs)); me.polygons.foreach_set('loop_start', np.arange(0, fs.size, k)); me.update(calc_edges=True)
    if uv is not None: me.uv_layers.new(name='uv').data.foreach_set('uv', np.asarray(uv, np.float32).ravel())
    for m in mats: me.materials.append(m)
    if indices is not None: me.polygons.foreach_set('material_index', np.asarray(indices, np.int32))
    me.polygons.foreach_set('use_smooth', np.ones(len(fs), bool)); me.update(); me.validate(); o = bpy.data.objects.new(nombre, me); bpy.context.collection.objects.link(o); return o


def rejilla(nx, ny):
    i, j = np.meshgrid(np.arange(nx - 1), np.arange(ny - 1)); a = (j * nx + i).ravel(); return np.stack([a, a + 1, a + nx + 1, a + nx], 1)


# --- loza
def loza():
    m, p, n, l = material('loza', Roughness=.13, IOR=1.52, Coat_Weight=.35, Coat_Roughness=.03)
    b = n.new('ShaderNodeBevel'); b.samples = 6; b.inputs['Radius'].default_value = .34                    # redondea la unión del asa
    c = n.new('ShaderNodeTexCoord'); t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = .5; t.inputs['Detail'].default_value = 1.5; f = n.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = 7; u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .06; u.inputs['Distance'].default_value = .12; w = n.new('ShaderNodeBump'); w.inputs['Strength'].default_value = .012; w.inputs['Distance'].default_value = .02
    l.new(c.outputs['Object'], t.inputs['Vector']); l.new(c.outputs['Object'], f.inputs['Vector']); l.new(t.outputs[0], u.inputs['Height']); l.new(f.outputs[0], w.inputs['Height']); l.new(b.outputs[0], u.inputs['Normal']); l.new(u.outputs[0], w.inputs['Normal'])
    for k in ('Normal', 'Coat Normal'): l.new(w.outputs[0], p.inputs[k])
    x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = (.83, .822, .805, 1); l.new(x.outputs[2], p.inputs['Base Color']); return m, x, n, l


def estampa(slug):
    """El dibujo sin su fondo blanco: el blanco es la propia taza."""
    a = np.asarray(Image.open(f'{AQUI}/../imprenta/{slug}.jpg' if os.path.exists(f'{AQUI}/../imprenta/{slug}.jpg') else f'{WEB}/img/disenos/{slug}.webp').convert('RGB'), np.float32) / 255
    k = np.clip((1 - a.min(2)) / .07, 0, 1); k = k * k * (3 - 2 * k); r = f'{TMP}/{slug}.png'; Image.fromarray((np.dstack([a, k]) * 255).round().astype('uint8')).save(r); return r


def taza(slug, u, donde=(0, 0, 0)):
    m, x, n, l = loza(); t = foto(n, estampa(slug), extiende='CLIP'); t.image.alpha_mode = 'CHANNEL_PACKED'; l.new(t.outputs['Color'], x.inputs[7]); l.new(t.outputs['Alpha'], x.inputs[0])
    vs, fs, uv, N = [], [], [], 256; fuera = [(-1, -1)] * 4
    def torno(perfil, pinta):
        base = len(vs)
        for r, z in perfil: vs.extend((r * math.cos(j / N * 2 * math.pi), r * math.sin(j / N * 2 * math.pi), z) for j in range(N))
        for i in range(len(perfil) - 1):
            for j in range(N):
                k = (j + 1) % N; f = (base + i * N + j, base + i * N + k, base + (i + 1) * N + k, base + (i + 1) * N + j); fs.append(f)
                if not pinta or perfil[i][0] < R - .001 or perfil[i + 1][0] < R - .001: uv.extend(fuera); continue
                q = [((math.atan2(vs[v][0], -vs[v][1]) + math.pi / 2 + ANG / 2) % (2 * math.pi) / ANG, (vs[v][2] - (H - .2 - PH)) / PH) for v in f]; mx = max(a for a, _ in q); uv.extend((a + 2 * math.pi / ANG if mx - a > .5 else a, b) for a, b in q)
    vora = [(3.925 + math.cos(i / 20 * math.pi) * .175, H - .14 + math.sin(i / 20 * math.pi) * .14) for i in range(21)]
    torno([(.02, .16), (3.0, .16), (3.18, .1), (3.3, 0), (3.62, 0), (3.8, .05), (3.95, .16), (4.05, .3), (R, .45), (R, 1), (R, 3), (R, 6), (R, H - .5), (R, H - .14)] + vora[1:], True); torno([vora[-1], (3.74, 8), (3.72, 4), (3.68, 1.6), (3.5, .95), (3.1, .68), (2, .6), (.02, .6)], False)
    P = [Vector((a, 0, b)) for a, b in [(3.6, 8.02), (4.5, 8.1), (5.5, 8.05), (6.45, 7.6), (7.0, 6.6), (7.05, 5.3), (6.75, 4.0), (6.05, 2.85), (5.0, 2.1), (4.2, 1.8), (3.75, 1.7)]]; P[0].x = 3.78
    def cr(t):
        t *= len(P) - 1; i = min(int(t), len(P) - 2); f = t - i; a, b, c, d = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        return .5 * ((2 * b) + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3)
    M, K, base = 140, 40, len(vs)
    for i in range(M + 1):
        t = i / M; q = cr(t); g = (cr(min(t + .004, 1)) - cr(max(t - .004, 0))).normalized(); nx = Vector((-g.z, 0, g.x)); fl = 1 + .5 * abs(2 * t - 1) ** 9
        for j in range(K):
            ca, sa = math.cos(j / K * 2 * math.pi), math.sin(j / K * 2 * math.pi); v = q + nx * (.43 * fl * math.copysign(abs(ca) ** .82, ca)); vs.append((v.x, .74 * fl * math.copysign(abs(sa) ** .82, sa), v.z))
    for i in range(M):
        for j in range(K): k = (j + 1) % K; fs.append((base + i * K + j, base + (i + 1) * K + j, base + (i + 1) * K + k, base + i * K + k)); uv.extend(fuera)
    o = malla('taza', vs, fs, uv, [m]); o.rotation_euler[2] = giro(u); o.location = donde
    # Café con leche: un corazón de espuma, burbujitas en el borde y el líquido que sube un poco por la pared.
    mc, pc, n, l = material('cafe', Roughness=.24, IOR=1.36, Coat_Weight=.25, Coat_Roughness=.08); t = foto(n, f'{MAT}/latte.png', extiende='EXTEND'); l.new(t.outputs['Color'], pc.inputs['Base Color']); v = n.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 9; c = n.new('ShaderNodeTexCoord'); b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .1; b.inputs['Distance'].default_value = .03; l.new(c.outputs['Object'], v.inputs['Vector']); l.new(v.outputs['Distance'], b.inputs['Height']); l.new(b.outputs[0], pc.inputs['Normal'])
    A, B, RC = 128, 60, 3.745; rr = np.linspace(.001, 1, B) ** .8 * RC; an = np.arange(A + 1) / A * 2 * math.pi; X = np.outer(rr, np.cos(an)); Y = np.outer(rr, np.sin(an)); Z = np.outer(.07 * np.exp(-(RC - rr) / .1), np.ones(A + 1)); g0 = giro(.2); f = rejilla(A + 1, B); qx = (X * math.cos(g0) - Y * math.sin(g0)) / 7.52 + .5; qy = (X * math.sin(g0) + Y * math.cos(g0)) / 7.52 + .5
    k = malla('cafe', np.stack([X, Y, Z], 2).reshape(-1, 3), f, np.stack([qx, qy], 2).reshape(-1, 2)[f.ravel()], [mc]); k.rotation_euler[2] = giro(u); k.location = (donde[0], donde[1], donde[2] + 8.45); return o


# --- lana: relieve sacado de la propia foto y pelusilla de verdad
def pelusa(nombre, puntos, normales, colores, largo, grosor):
    n = len(puntos); K = 5; h = bpy.data.hair_curves.new(nombre); h.add_curves([K] * n); az = rng.normal(size=(n, 3)); d = normales * rng.uniform(.25, 1, (n, 1)) + az * .75; d /= np.linalg.norm(d, axis=1, keepdims=True); d2 = d + rng.normal(size=(n, 3)) * .9; L = largo * rng.uniform(.35, 1, (n, 1)) ** 1.5
    t = np.linspace(0, 1, K)[None, :, None]; p = puntos[:, None] + d[:, None] * L[:, None] * t * (1 - t * .5) + d2[:, None] * L[:, None] * t * t * .5; h.attributes['position'].data.foreach_set('vector', p.astype(np.float32).ravel())
    (h.attributes.get('radius') or h.attributes.new('radius', 'FLOAT', 'POINT')).data.foreach_set('value', np.repeat((grosor * (1 - np.linspace(0, .8, K)))[None], n, 0).astype(np.float32).ravel()); h.attributes.new('tinte', 'FLOAT_COLOR', 'CURVE').data.foreach_set('color', np.c_[colores, np.ones(n)].astype(np.float32).ravel())
    m, p, nn, l = material(nombre, Roughness=.9); a = nn.new('ShaderNodeAttribute'); a.attribute_name = 'tinte'; l.new(a.outputs['Color'], p.inputs['Base Color']); p.inputs['Specular IOR Level'].default_value = .15; h.materials.append(m); o = bpy.data.objects.new(nombre, h); bpy.context.collection.objects.link(o); return o


def lana(nombre, ruta):
    m, p, n, l = material(nombre, Roughness=.92, Sheen_Weight=.35, Sheen_Roughness=.45); p.inputs['Specular IOR Level'].default_value = .2; t = foto(n, ruta); g = n.new('ShaderNodeGamma'); g.inputs[1].default_value = .94; l.new(t.outputs['Color'], g.inputs[0]); l.new(g.outputs[0], p.inputs['Base Color']); b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .55; b.inputs['Distance'].default_value = .07; l.new(t.outputs['Color'], b.inputs['Height']); l.new(b.outputs[0], p.inputs['Normal']); return m


def relieve(L, cm):
    """Claroscuro local de la foto (hebra clara arriba, hueco oscuro abajo), sin las manchas de color grandes. cm: píxeles por centímetro."""
    L = L.astype(np.float32); f = cv2.GaussianBlur(L, (0, 0), .05 * cm); b = cv2.GaussianBlur(L, (0, 0), .55 * cm); s = np.sqrt(cv2.GaussianBlur((f - b) ** 2, (0, 0), 1.2 * cm)) + .02; return np.clip((f - b) / s, -1.8, 1.5) / 1.6


def posavasos(nombre, gira=0, donde=(0, 0)):
    d, onda, pet = FORMA[nombre]; im = np.asarray(Image.open(f'{WEB}/img/ganchillo/{nombre}.webp').convert('RGBA')); a = im[..., 3]; rgb = im[..., :3].copy(); tam = im.shape[0]; cm = tam / d
    mal = (cv2.erode(a, np.ones((13, 13), np.uint8)) < 250).astype(np.uint8); rgb = cv2.inpaint(rgb, cv2.dilate(mal, np.ones((3, 3), np.uint8)) & (cv2.dilate(a, np.ones((17, 17), np.uint8)) > 0).astype(np.uint8), 4, cv2.INPAINT_TELEA); ruta = f'{TMP}/{nombre}.png'; Image.fromarray(rgb).save(ruta)
    N = 720; g = cv2.resize(cv2.GaussianBlur(a, (0, 0), 1.1), (N, N), interpolation=cv2.INTER_AREA); dentro = g > 120; dist = cv2.distanceTransform(dentro.astype(np.uint8), cv2.DIST_L2, 5) * d / N; k = np.clip(dist / .36, 0, 1); canto = np.sqrt(1 - (1 - k) ** 2)
    re = cv2.resize(relieve(cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY) / 255, cm), (N, N), interpolation=cv2.INTER_AREA); q = (np.arange(N) + .5) / N - .5; X, Y = np.meshgrid(q * d, -q * d); r = np.hypot(X, Y) / (d / 2); ola = onda * (.5 + .5 * np.sin(np.arctan2(Y, X) * pet)) * np.maximum(0, r - .55) / .45
    alto = ola + GR * .5 + canto * (GR * .42 + .1 * re); bajo = ola + GR * .5 - canto * GR * .48; f = rejilla(N, N); f = f[dentro.ravel()[f].all(1)][:, ::-1]; uv = np.stack([q[None].repeat(N, 0) + .5, .5 - q[:, None].repeat(N, 1)], 2).reshape(-1, 2); arr = np.stack([X, Y, alto], 2).reshape(-1, 3); aba = np.stack([X, Y, bajo], 2).reshape(-1, 3)
    fs = np.r_[f, f[:, ::-1] + N * N]; o = malla(nombre, np.r_[arr, aba], fs, np.r_[uv, uv][fs.ravel()], [lana(nombre, ruta)]); o.location = (*donde, .02); o.rotation_euler[2] = gira
    ok = np.flatnonzero(dentro.ravel()); borde = np.flatnonzero((dentro & (dist < .3)).ravel()); el = np.r_[rng.choice(ok, 15000), rng.choice(borde, 15000)]; nor = np.c_[np.zeros((len(el), 2)), np.ones(len(el))]; fu = canto.ravel()[el] < .8; ra = arr[el, :2] / (np.linalg.norm(arr[el, :2], axis=1, keepdims=True) + 1e-6); nor[fu, :2] = ra[fu] * .9; nor[fu, 2] = .35
    c = cv2.resize(rgb, (N, N), interpolation=cv2.INTER_AREA).reshape(-1, 3)[el] / 255.; h = pelusa(nombre + '-pelusa', arr[el] - [0, 0, .02], nor, np.clip(c ** 2.2 * 1.15, 0, 1), .34, .0035); h.location = o.location; h.rotation_euler = o.rotation_euler; return o


def funda(u, donde):
    ruta = f'{WEB}/img/ganchillo/trenza-tejido.webp'; im = np.asarray(Image.open(ruta).convert('RGB')); g = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY) / 255; REP, NU, NV, HF, YF = 4, 1440, 300, 8.62, .3; an, al = im.shape[1], im.shape[0]; cm = al / HF; ancho = np.concatenate([g] * 3, 1); gordo = cv2.GaussianBlur(ancho.astype(np.float32), (0, 0), .12 * cm)[:, an:2 * an]; fino = relieve(ancho, cm)[:, an:2 * an]
    U = np.arange(NU + 1) / NU; V = np.arange(NV + 1) / NV; px = ((U * REP) % 1 * an).astype(int) % an; py = np.minimum(al - 1, ((1 - V) * al).astype(int)); G = gordo[np.ix_(py, px)]; F = fino[np.ix_(py, px)]; canto = np.sqrt(np.maximum(0, 1 - np.abs(2 * V - 1) ** 9))[:, None]; rr = R + .06 + canto * (.36 + .55 * (G - .35) + .07 * F); A = U * 2 * math.pi
    p = np.stack([np.cos(A) * rr, np.sin(A) * rr, YF + HF * V[:, None] + .05 * np.sin(A * 5) * (2 * V[:, None] - 1)], 2).reshape(-1, 3); f = rejilla(NU + 1, NV + 1); uv = np.stack(np.meshgrid(U * REP, V), 2).reshape(-1, 2); o = malla('funda', p, f, uv[f.ravel()], [lana('funda', ruta)]); el = rng.choice(len(p), 32000); nor = p[el] * [1, 1, 0]; nor /= np.linalg.norm(nor, axis=1, keepdims=True); c = im[np.ix_(py, px)].reshape(-1, 3)[el] / 255.
    h = pelusa('funda-pelusa', p[el] - nor * .02, nor, np.clip(c ** 2.2 * 1.15, 0, 1), .36, .0036)
    for x in (o, h): x.location = donde; x.rotation_euler[2] = giro(u)


# --- mesa y luz
def mantel(claro, fuerte):
    m, p, n, l = material('mantel', Roughness=.95, Sheen_Weight=.18, Sheen_Roughness=.5); p.inputs['Specular IOR Level'].default_value = .2; t = foto(n, f'{MAT}/vichy.jpg', True); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; a, b = lineal(claro), lineal(fuerte); x.inputs[6].default_value = (*(a * .5 + .43), 1); x.inputs[7].default_value = (*(b * .96), 1); l.new(t.outputs['Color'], x.inputs[0])
    # Balance de blancos: la luz que rebota del mantel a la loza va casi sin color, para que la taza se vea blanca, como es. En los reflejos, el mantel sigue con sus colores.
    g = n.new('ShaderNodeHueSaturation'); g.inputs['Saturation'].default_value = float(os.environ.get('REBOTE', .15)); lp = n.new('ShaderNodeLightPath'); y = n.new('ShaderNodeMix'); y.data_type = 'RGBA'; l.new(x.outputs[2], g.inputs['Color']); l.new(lp.outputs['Is Diffuse Ray'], y.inputs[0]); l.new(x.outputs[2], y.inputs[6]); l.new(g.outputs[0], y.inputs[7]); l.new(y.outputs[2], p.inputs['Base Color'])
    nm = n.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 1.3; l.new(foto(n, f'{MAT}/vichy-normal.jpg', True).outputs['Color'], nm.inputs['Color']); l.new(nm.outputs[0], p.inputs['Normal'])
    N, LADO, CUADRO = 900, 220, 4.6; q = np.linspace(-LADO / 2, LADO / 2, N); X, Y = np.meshgrid(q, q); r = np.hypot(X, Y); k = np.clip((r - 9) / 14, 0, 1); k = k * k * (3 - 2 * k); s = np.sin
    Z = k * (.16 * s(X * .17 + Y * .1) + .11 * s(Y * .24 - X * .07 + 1.7) + .06 * s(X * .55 + Y * .36) + .05 * s(Y * .7 - X * .28 + .6)); pl = lambda d: .16 * np.exp(-(d / .55) ** 2) - .05 * np.exp(-(d / 1.7) ** 2)   # y las dos dobleces de haber estado en el cajón
    Z += pl(X + 17 + .3 * s(Y * .09)) * np.clip((r - 10) / 9, 0, 1) + pl(Y - 19 + .3 * s(X * .08)) * np.clip((r - 10) / 9, 0, 1); f = rejilla(N, N); T = CUADRO * 2; uv = np.stack([X / T, Y / T], 2).reshape(-1, 2); malla('mantel', np.stack([X, Y, Z], 2).reshape(-1, 3), f, uv[f.ravel()], [m])


def luces():
    s = bpy.context.scene; w = bpy.data.worlds.new('veranda'); s.world = w; w.use_nodes = True; n, l = w.node_tree.nodes, w.node_tree.links; e = n.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(f'{MAT}/veranda.hdr'); mp = n.new('ShaderNodeMapping'); tc = n.new('ShaderNodeTexCoord'); mp.inputs['Rotation'].default_value[2] = math.radians(float(os.environ.get('GIRO', 150)))
    l.new(tc.outputs['Generated'], mp.inputs['Vector']); l.new(mp.outputs[0], e.inputs['Vector']); bg = next(x for x in n if x.type == 'BACKGROUND'); bg.inputs['Strength'].default_value = float(os.environ.get('CIELO', 1.0)); l.new(e.outputs['Color'], bg.inputs['Color'])
    d = Vector((-15, -9, 27)).normalized(); sol = bpy.data.lights.new('sol', 'SUN'); sol.energy = float(os.environ.get('SOL', 3.2)); sol.angle = .055; sol.color = (1, .92, .8); o = bpy.data.objects.new('sol', sol); o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    # Enredadera: solo da sombra. Alrededor de la taza deja un claro.
    m = bpy.data.materials.new('hojas'); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear(); t = foto(n, f'{MAT}/hojas.png', True); a, b, x, sal = n.new('ShaderNodeBsdfTransparent'), n.new('ShaderNodeBsdfDiffuse'), n.new('ShaderNodeMixShader'), n.new('ShaderNodeOutputMaterial'); l.new(t.outputs['Color'], x.inputs[0]); l.new(b.outputs[0], x.inputs[1]); l.new(a.outputs[0], x.inputs[2]); l.new(x.outputs[0], sal.inputs['Surface'])
    q = 150; h = malla('hojas', [(-q, -q, 0), (q, -q, 0), (q, q, 0), (-q, q, 0)], [(0, 1, 2, 3)], [(u * 4 + .13, v * 4 + .31) for u, v in ((0, 0), (1, 0), (1, 1), (0, 1))], [m]); h.location = d * 62; h.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); h.visible_camera = h.visible_glossy = h.visible_diffuse = h.visible_transmission = False


def camara(w, h, x=.5, y=.5, ancho=.84, alto=.86, cabe=(14.6, 15.2), elev=34):
    s = bpy.context.scene; f = math.tan(math.radians(12)); D = max(cabe[1] / (alto * 2 * f), cabe[0] / (ancho * 2 * f * w / h)) + 5; e = math.radians(elev); c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); s.camera = o
    o.location = (0, -math.cos(e) * D, 3.6 + math.sin(e) * D); o.rotation_euler = (Vector((0, 0, 3.6)) - o.location).to_track_quat('-Z', 'Y').to_euler(); c.sensor_fit = 'VERTICAL'; c.angle = math.radians(24); c.clip_end = 2000; c.shift_x = (.5 - x) * w / h; c.shift_y = (y - .5)
    c.dof.use_dof = True; c.dof.focus_distance = D - 3.6; c.dof.aperture_fstop = c.lens * 1e-3 * .5 / .4; s.render.resolution_x, s.render.resolution_y = w, h


def limpia():
    for c in (bpy.data.objects, bpy.data.meshes, bpy.data.hair_curves, bpy.data.materials, bpy.data.images, bpy.data.lights, bpy.data.cameras, bpy.data.worlds):
        for x in list(c):
            if c is not bpy.data.images or x.users == 0 or x.source == 'FILE': c.remove(x)


def dispara(ruta, mostras):
    s = bpy.context.scene; r = s.render; r.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = mostras; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_prefilter = 'ACCURATE'; c.max_bounces = 6; c.transparent_max_bounces = 6; c.blur_glossy = .3; c.sample_clamp_indirect = 6
    r.image_settings.file_format = 'PNG'; s.view_settings.view_transform = 'Khronos PBR Neutral'; s.view_settings.exposure = float(os.environ.get('EXPO', 0)); r.filepath = ruta; bpy.ops.render.render(write_still=True)


def monta(trabajo, mostras=40, escala=1):
    n, w, h, piezas, col, cam = trabajo; t0 = time.time(); limpia(); luces(); mantel(*col)
    for t, p, u, x, y, conf in piezas:
        posavasos(p, donde=(x, y)); taza(t, u, (x, y, GR + .06))
        if conf: funda(u, (x, y, GR + .06))
    camara(int(w * escala), int(h * escala), **cam); r = f'{TMP}/f-{n}.png'; dispara(r, mostras); print(n, round(time.time() - t0), 's', flush=True); return r


def guarda(n, r, w, h):
    im = Image.open(r).convert('RGB')
    if n.endswith('-red'): im.resize((w, h), Image.LANCZOS).save(f'{WEB}/img/tazas/{n}.jpg', quality=88, optimize=True, progressive=True); return
    im.resize((w, h), Image.LANCZOS).save(f'{WEB}/img/tazas/{n}.webp', quality=86, method=6)
    if not n.startswith('pack'): im.resize((560, 560), Image.LANCZOS).save(f'{WEB}/img/tazas/{n}-m.webp', quality=84, method=6)


def trabajos():
    for s, t in TAZAS.items():
        p = t['posavasos']; yield s, (s, 1000, 1000, [(s, p, .2, 0, 0, False)], t['mantel'], {}); yield s, (f'{s}-detras', 1000, 1000, [(s, p, .68, 0, 0, False)], t['mantel'], {}); yield s, (f'{s}-red', 1200, 630, [(s, p, .2, 0, 0, False)], t['mantel'], dict(y=.51, ancho=.6, alto=.9))
    for i, x in enumerate(SITIO['propuestas']):
        ls = [l for l in x['lineas'] if l['t']]; conf = any(not l['t'] for l in x['lineas']); dos = len(ls) > 1; ps = [(ls[0]['t'], ls[0]['p'], .17 if dos else .2, -7.4 if dos else 0, 2.6 if dos else 0, conf)] + ([(ls[1]['t'], ls[1]['p'], .2, 7, -2.4, False)] if dos else [])
        yield 'packs', (f'pack-{i + 1}', 1000, 1000, ps, TAZAS[ls[0]['t']]['mantel'], dict(ancho=.86, alto=.86, **(dict(x=.485, cabe=(25.5, 19)) if dos else {})))


if __name__ == '__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True); pide = [a for a in sys.argv[1:] if not a.startswith('--')]; otra = '--otra' in sys.argv
    for s, t in trabajos():
        n, w, h = t[:3]; f = f'{WEB}/img/tazas/{n}.' + ('jpg' if n.endswith('-red') else 'webp')
        if pide and s not in pide and n not in pide: continue
        if not otra and not pide and os.path.exists(f) and os.path.getmtime(f) > os.path.getmtime(__file__): continue
        guarda(n, monta(t), w, h)
