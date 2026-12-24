"""Estudi de fotografia virtual: fa les fotos de la tassa en blanc amb llum i ceràmica de debò (Blender Cycles).

Cal: pip install bpy numpy (Python 3.13). Execució:
  python estudi.py <carpeta> <hdri.hdr> [mida] [mostres] [color:cara ...]
Deixa a la carpeta, per a cada cara (a = davant, b = darrere):
  to1, to2, to3-<cara>.exr   la tassa blanca amb l'interior i la nansa en tres tons que es reparteixen entre els
                       canals R, G i B. Cada canal té així tres nivells, i fotos.py en dedueix qualsevol color
  negre0-<cara>.exr    la mateixa amb el cos negre: només els reflexos, per estampar-hi la tinta a sota
  pos-<cara>.exr       posició de cada píxel sobre la tassa, per saber on va l'estampat
Després, scripts/3d/fotos.py hi posa cada estampat.
"""
import bpy, json, math, os, sys
from mathutils import Vector

W = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
R, H = 4.1, 9.5                     # radi i alçada, en cm
GIR = 5.5 / R                       # cada cara de l'estampat és a 5,5 cm del punt oposat a la nansa
COLORS = {c['id']: c['hex'] for c in json.load(open(W + '/data/site.json'))['colors']}


NIVELLS = (.02, .3, .85)              # reflectància de cada to; to1 = (n0, n1, n2), to2 = (n1, n2, n0), to3 = (n2, n0, n1)
TONS = {f'to{i + 1}': tuple(NIVELLS[(i + j) % 3] for j in range(3)) for i in range(3)}
TONS['blanc'] = (.86, .855, .84)     # tota blanca (Se llama Paco)
PACO = os.environ.get('CAMERA') == 'paco'   # la càmera de «Se llama Paco» (sellamapaco/web/assets/pinta.js)


def lineal(h):
    f = lambda x: x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5))


def esmalt(nom, color, rugositat=.16):
    """Ceràmica esmaltada: color de base, una capa de vidre a sobre i una ondulació gairebé invisible."""
    m = bpy.data.materials.new(nom); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    p = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = (*color, 1)
    p.inputs['Roughness'].default_value = rugositat
    p.inputs['IOR'].default_value = 1.5
    p.inputs['Coat Weight'].default_value = .6
    p.inputs['Coat Roughness'].default_value = .035
    b = n.new('ShaderNodeBevel'); b.samples = 8; b.inputs['Radius'].default_value = .32   # arrodoneix la unió de la nansa
    t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = .55; t.inputs['Detail'].default_value = 2
    c = n.new('ShaderNodeTexCoord'); u = n.new('ShaderNodeBump')
    u.inputs['Strength'].default_value = .05; u.inputs['Distance'].default_value = .12
    l.new(c.outputs['Object'], t.inputs['Vector']); l.new(t.outputs['Fac'], u.inputs['Height'])
    l.new(b.outputs['Normal'], u.inputs['Normal']); l.new(u.outputs['Normal'], p.inputs['Normal']); l.new(u.outputs['Normal'], p.inputs['Coat Normal'])
    return m, p


def tassa(cos, tint):
    """Una sola malla: paret, vora, interior i nansa."""
    vs, fs, mt = [], [], []
    N = 256
    def torn(perfil, mat):
        base = len(vs)
        for r, z in perfil:
            for j in range(N):
                a = j / N * 2 * math.pi; vs.append((r * math.cos(a), r * math.sin(a), z))
        for i in range(len(perfil) - 1):
            for j in range(N):
                k = (j + 1) % N; fs.append((base + i * N + j, base + i * N + k, base + (i + 1) * N + k, base + (i + 1) * N + j)); mt.append(mat)
    vora = [(3.925 + math.cos(i / 20 * math.pi) * .175, H - .14 + math.sin(i / 20 * math.pi) * .14) for i in range(21)]
    torn([(.02, .16), (3.0, .16), (3.18, .1), (3.3, 0), (3.62, 0), (3.8, .05), (3.95, .16), (4.05, .32), (R, .55), (R, 1), (R, 3), (R, 6), (R, H - .5), (R, H - .14)] + vora[1:8], 0)
    torn(vora[7:] + [(3.74, 8), (3.72, 4), (3.68, 1.6), (3.5, .95), (3.1, .68), (2, .6), (.02, .6)], 1)
    # Nansa: corba suau amb secció ovalada i els extrems més gruixuts
    P = [Vector((x, 0, z)) for x, z in [(3.6, 8.02), (4.5, 8.1), (5.5, 8.05), (6.45, 7.6), (7.0, 6.6), (7.05, 5.3), (6.75, 4.0), (6.05, 2.85), (5.0, 2.1), (4.2, 1.8), (3.6, 1.66)]]
    def cr(t):
        t *= len(P) - 1; i = min(int(t), len(P) - 2); f = t - i
        a, b, c, d = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        return .5 * ((2 * b) + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3)
    M, K, base = 140, 40, len(vs)
    for i in range(M + 1):
        t = i / M; q = cr(t); g = (cr(min(t + .004, 1)) - cr(max(t - .004, 0))).normalized(); nx = Vector((-g.z, 0, g.x))
        fl = 1 + .5 * abs(2 * t - 1) ** 9
        for j in range(K):
            a = j / K * 2 * math.pi; ca, sa = math.cos(a), math.sin(a)
            A = .43 * fl * math.copysign(abs(ca) ** .82, ca); B = .74 * fl * math.copysign(abs(sa) ** .82, sa)
            v = q + nx * A; vs.append((v.x, B, v.z))
    for i in range(M):
        for j in range(K):
            k = (j + 1) % K; fs.append((base + i * K + j, base + (i + 1) * K + j, base + (i + 1) * K + k, base + i * K + k)); mt.append(1 if 15 <= i < M - 15 else 0)
    me = bpy.data.meshes.new('tassa'); me.from_pydata(vs, [], fs); me.materials.append(cos); me.materials.append(tint)
    me.polygons.foreach_set('material_index', mt); me.polygons.foreach_set('use_smooth', [True] * len(fs)); me.update()
    o = bpy.data.objects.new('tassa', me); bpy.context.collection.objects.link(o); return o


def softbox(nom, pos, mira, w, h, forca, to=(1, 1, 1)):
    d = bpy.data.lights.new(nom, 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y, d.energy, d.color = w, h, forca, to
    o = bpy.data.objects.new(nom, d); o.location = pos; o.rotation_euler = (Vector(mira) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); return o


def main():
    out, hdri = sys.argv[1:3]; mida = int(sys.argv[3]) if len(sys.argv) > 3 else 1200; mostres = int(sys.argv[4]) if len(sys.argv) > 4 else 160; feina = sys.argv[5:]
    os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene
    cos, pcos = esmalt('cos', (.86, .855, .84)); tint, ptint = esmalt('tint', (.5, .1, .02), .13); o = tassa(cos, tint)
    # Terra: només recull l'ombra i una mica de reflex
    bpy.ops.mesh.primitive_plane_add(size=400); terra = bpy.context.object; terra.is_shadow_catcher = True
    # Llum: finestra gran a l'esquerra, tira a la dreta, sostre suau i un estudi real de fons per als reflexos
    softbox('finestra', (-24, -20, 22), (0, 0, 5), 16, 26, 8200, (1, .98, .95)); softbox('tira', (26, -10, 12), (0, 0, 5), 3, 24, 1500, (.93, .96, 1)); softbox('sostre', (2, 6, 34), (0, 0, 4), 18, 18, 900)
    w = bpy.data.worlds.new('estudi'); s.world = w; w.use_nodes = True; n, l = w.node_tree.nodes, w.node_tree.links
    e = n.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(os.path.abspath(hdri)); mp = n.new('ShaderNodeMapping'); tc = n.new('ShaderNodeTexCoord')
    mp.inputs['Rotation'].default_value[2] = math.radians(200); l.new(tc.outputs['Generated'], mp.inputs['Vector']); l.new(mp.outputs['Vector'], e.inputs['Vector'])
    bg = next(x for x in n if x.type == 'BACKGROUND'); bg.inputs['Strength'].default_value = .22; l.new(e.outputs['Color'], bg.inputs['Color'])
    # Càmera: teleobjectiu, una mica per sobre
    cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); bpy.context.collection.objects.link(cam); s.camera = cam; cd.sensor_width = 36; cd.lens = 113; cd.clip_end = 1000
    r = s.render; r.engine = 'CYCLES'; r.resolution_x = r.resolution_y = mida; r.film_transparent = True; r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '32'
    s.view_settings.view_transform = 'Raw'; c = s.cycles; c.device = 'CPU'; c.max_bounces = 12; c.use_adaptive_sampling = True; c.adaptive_threshold = .012; c.blur_glossy = .3
    for x in feina:
        color, cara = x.split(':'); sg = 1 if cara == 'a' else -1
        # La càmera es queda quieta: gira la tassa. La nansa (+X) queda a la dreta per davant i a l'esquerra per darrere.
        o.rotation_euler[2] = (math.pi / 2 - GIR) * sg + (0 if cara == 'a' else math.pi)
        cx = (1.05 if PACO else 1.35) * sg; cam.location = (cx, -43, 13.6) if PACO else (cx, -41.5, 16); cam.rotation_euler = (Vector((cx, 0, 4.45 if PACO else 4.5)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
        if PACO: cd.angle = math.radians(17)
        if color == 'pos':
            m = bpy.data.materials.new('pos'); m.use_nodes = True; nn, ll = m.node_tree.nodes, m.node_tree.links; nn.clear(); t = nn.new('ShaderNodeTexCoord'); em = nn.new('ShaderNodeEmission'); sa = nn.new('ShaderNodeOutputMaterial'); ll.new(t.outputs['Object'], em.inputs['Color']); ll.new(em.outputs[0], sa.inputs['Surface'])
            ant = list(o.data.materials); o.data.materials[0] = o.data.materials[1] = m; terra.hide_render = True; r.resolution_x = r.resolution_y = mida * 2; c.samples = 1; c.use_denoising = False; fw = c.filter_width; c.filter_width = .01; c.use_adaptive_sampling = False
        else:
            negre = color == 'negre0'; pcos.inputs['Base Color'].default_value = (0, 0, 0, 1) if negre else (.86, .855, .84, 1); ptint.inputs['Base Color'].default_value = (*(TONS.get(color) or lineal('#ede9e0' if negre and PACO else '#9a9a9a' if negre else COLORS[color])), 1); c.samples = mostres; c.use_denoising = True
        r.filepath = f'{out}/{color}-{cara}.exr'; bpy.ops.render.render(write_still=True)
        if color == 'pos':
            o.data.materials[0], o.data.materials[1] = ant; terra.hide_render = False; r.resolution_x = r.resolution_y = mida; c.filter_width = fw; c.use_adaptive_sampling = True
        print('FET', color, cara, flush=True)


main()
