"""La rama de peral de la entrada: de ella cuelga Perita antes de caer sobre la mesa.

  python taller/rama.py     -> web/img/rama.webp (con fondo transparente) y web/img/rama-p.webp (la misma, desenfocada, para las que pasan rozando la cámara)

Medidas en centímetros. El rabito de Perita va en (0, 0): la foto abarca de -X0 a X1 a lo ancho y de -Z0 a Z1 a lo alto (los mismos números que RAMA, en src/mesa.js).
"""
import math, os, sys
import bpy, bmesh, cv2, numpy as np
import campo as C, estudio as E

X0, X1, Z0, Z1, PPC = 34, 46, 12, 28, 20


def rama():
    rng = np.random.default_rng(7); mats = C.mats_peral(); M = C.Monton()
    p = np.array([(62, 3, 20), (44, 2, 15.5), (26, 1, 10.5), (10, .4, 5.2), (0, 0, 3.2), (-10, -.6, 3.4), (-20, -1, 5.6), (-29, -1, 9)], float); t = np.linspace(0, 1, 60); q = np.stack([np.interp(t, np.linspace(0, 1, len(p)), p[:, k]) for k in range(3)], 1); nuc = np.ones(9) / 9
    for k in range(3): q[:, k] = np.convolve(np.pad(q[:, k], 4, mode='edge'), nuc, 'valid')
    q[1:-1] += rng.normal(0, .07, (58, 3)); M.pon(C.tubo(q, np.linspace(1.25, .28, 60), 12), mat=1)
    for i in range(5, 60, 3):
        d = C.un(q[min(59, i + 1)] - q[i - 1]); x = q[i][0]; cerca = abs(x) < 7
        C.brote(M, q[i], C.un(d + np.array([0, -.3 if cerca else 0, .5 if cerca else .1])), rng, 0, 4 if cerca else 7)
    # las peras, una a una, del tamaño de Perita y sin que se toquen
    for x, baja, k, az in ((-24, 2.2, .7, .2), (-16.4, 3.4, .76, .55), (13, 3, .78, .7), (20.6, 2, .68, .3), (29.5, 3.2, .8, .05), (39, 2.4, .74, .85)):
        i = int(np.abs(q[:, 0] - x).argmin()); t = C.arco(q[i], [.05, -.25, -1], baja, .1, 6); M.pon(C.tubo(t, .16, 8), mat=1); M.pon(C.pera_cuerpo(), C.ejes([.1, 1, .06], [.05, -.06, 1]), t[-1], k, az, 2)
    for i, lado in ((14, 1), (24, -1), (46, 1)): C.rama(M, q[i], C.un(np.array([-.5, .2 * lado, 1.])), rng.uniform(16, 24), .55, rng, .3, 0, 3.6, 1)
    # el tallito del que cuelga
    M.pon(C.tubo([(0, 0, 3.1), (.1, -.1, 2), (0, 0, .2)], [.3, .2, .26], 8), mat=1)
    return M.malla('rama', mats)


def suave(me):
    """Cose las juntas y redondea: aquí se ve todo de cerca."""
    b = bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-4); b.to_mesh(me); b.free(); me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); o = C.planta(me); m = o.modifiers.new('suave', 'SUBSURF'); m.levels = m.render_levels = 2


if __name__ == '__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True); E.limpia(); E.luces(); suave(rama()); s = bpy.context.scene; c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); s.collection.objects.link(o); s.camera = o
    c.type = 'ORTHO'; c.ortho_scale = X0 + X1; o.location = ((X1 - X0) / 2, -120, (Z1 - Z0) / 2); o.rotation_euler = (math.pi / 2, 0, 0); c.clip_end = 1e4; s.render.resolution_x, s.render.resolution_y = (X0 + X1) * PPC, (Z0 + Z1) * PPC; s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'
    r = f'{E.TMP}/rama.png'; E.dispara(r, int(sys.argv[1]) if len(sys.argv) > 1 else 24); a = cv2.imread(r, cv2.IMREAD_UNCHANGED); assert a.shape[2] == 4, 'la foto ha salido sin transparencia'
    W = f'{C.AQUI}/../web/img'; cv2.imwrite(f'{W}/rama.webp', a, [cv2.IMWRITE_WEBP_QUALITY, 80])
    f = a.astype(np.float32); f[..., :3] *= f[..., 3:] / 255; f = cv2.GaussianBlur(cv2.resize(f, (400, 200), interpolation=cv2.INTER_AREA), (0, 0), 5); f *= np.clip((400 - np.arange(400)) / 70, 0, 1)[None, :, None] ** 1.5; f[..., :3] = np.clip(f[..., :3] * 255 / np.maximum(f[..., 3:], 1), 0, 255); cv2.imwrite(f'{W}/rama-p.webp', f.astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 70])
    print(a.shape, [os.path.getsize(f'{W}/{n}.webp') // 1024 for n in ('rama', 'rama-p')], 'KB')
