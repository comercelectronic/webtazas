"""Lo que se mueve por la ciudad: moto con conductor, jabalí y rayón, perro, gegants y helicóptero. python3 6-vida.py ../datos/vida.bin"""
import sys, numpy as np
from multiprocessing import Pool
from esculpir import *
MAT = ['paint', 'dark', 'chrome', 'glass', 'coat', 'leg', 'helmet', 'visor', 'light', 'case', 'skin', 'red', 'fur', 'fur2', 'white', 'gold', 'robe', 'trim', 'hair']
fur = lambda f, a=.012, k=26: disp(f, lambda x, y, z: a*np.sin(z*k+np.sin(x*17)*2+y*9)*np.sin(y*k*.8+x*13))
def moto():                 # escúter grande, de los que se cuelan entre los coches
    wh = [((0, .27, .70), .27), ((0, .27, -.64), .27)]
    body = U(ell((0, .60, -.46), (.17, .17, .47), (-.10, 0, 0)), box((0, .36, .02), (.17, .05, .34), .04), k=.10)
    sh = I(U(cap((0, .42, .50), (0, 1.02, .36), .20, .15), ell((0, .92, .46), (.15, .12, .14)), k=.08), lambda x, y, z: .30-z+(1-y)*.02, k=.03); fen = U(I(tor(wh[0][0], .29, .055, 'x'), lambda x, y, z: .30-y, k=.02), k=.02)
    seat = U(ell((0, .80, -.34), (.15, .06, .40)), ell((0, .85, -.62), (.12, .07, .10)), k=.05); bar = U(cap((-.32, 1.07, .28), (.32, 1.07, .28), .017), *[cap((s*.32, 1.07, .28), (s*.22, 1.07, .28), .026) for s in (-1, 1)], cap((0, 1.05, .30), (0, .30, .66), .035), *[cap((s*.24, 1.08, .30), (s*.30, 1.26, .24), .009) for s in (-1, 1)], *[ell((s*.31, 1.28, .23), (.06, .035, .015)) for s in (-1, 1)])
    ty = U(*[tor(c, r-.065, .067, 'x') for c, r in wh], cap((.16, .32, -.30), (.17, .34, -.86), .045), box((0, .30, -.35), (.13, .08, .22), .05)); rim = U(*[cyl(c, r*.60, .05, 'x', .01) for c, r in wh], cap((.17, .345, -.70), (.17, .36, -.93), .05))
    hip, tor_ = (0, .93, -.36), (0, 1.36, -.20); coat = U(cap(hip, tor_, .165, .175), sym(cap((.05, 1.38, -.20), (.17, 1.36, -.17), .085, .075)), sym(cap((.19, 1.35, -.17), (.27, 1.14, .02), .065, .055)), sym(cap((.27, 1.14, .02), (.27, 1.10, .20), .052, .042)), k=.06)
    legs = sym(U(cap((.09, .89, -.34), (.17, .80, .10), .092, .075), cap((.17, .80, .10), (.15, .46, .16), .072, .052), k=.04)); shoe = sym(ell((.15, .415, .22), (.05, .045, .12))); hand = sym(ell((.27, 1.09, .26), (.038, .042, .045)))
    hel = S(U(sph((0, 1.62, -.13), .155), ell((0, 1.575, -.07), (.13, .10, .13)), k=.05), I(sph((0, 1.625, -.10), .165), lambda x, y, z: np.maximum(np.maximum(1.575-y, y-1.70), -.02-z)), k=.01)
    return [('paint', U(body, sh, fen, k=.03)), ('dark', U(seat, bar, ty, shoe)), ('chrome', rim), ('coat', coat), ('leg', legs), ('skin', hand), ('helmet', hel), ('visor', sph((0, 1.622, -.125), .147)), ('light', U(ell((0, .93, .575), (.09, .055, .04)))), ('red', ell((0, .70, -.93), (.10, .04, .03))), ('case', box((0, 1.02, -.86), (.19, .15, .16), .05)), ('glass', I(ext([(.45, 1.02), (.30, 1.36), (.28, 1.36), (.43, 1.0)], 'x', 0, .19, .008), lambda x, y, z: np.abs(x)-.20+(y-1.0)*.18))], (-.45, -.02, -1.1), (.45, 1.85, 1.05), .013, 2700, 520
def quad(L, H, W, leg, n=1):       # patas: delanteras y traseras, con corvejón
    return [cap((s*W, H, z), (s*W*1.02, H*.48, z+dz), leg*1.5, leg*.85) for s in (-1, 1) for z, dz in ((L, .02), (-L, -.05))]+[cap((s*W*1.02, H*.48, z+dz), (s*W*1.02, .05, z+.01), leg*.82, leg*.62) for s in (-1, 1) for z, dz in ((L, .02), (-L, -.05))]
def senglar(baby=0):
    if baby:
        b = U(ell((0, .30, -.02), (.115, .12, .24)), ell((0, .34, .22), (.10, .10, .13)), cap((0, .32, .28), (0, .27, .41), .062, .042), *quad(.13, .22, .065, .024), sym(tear_((.06, .42, .19), (.10, .52, .17), .035)), curve([(0, .34, -.24), (.02, .33, -.31), (-.02, .29, -.34)], .014, .008, 5), k=.03)
        st = I(off(b, .004), U(*[sym(box((x, .39, -.03), (.011, .12, .20), .008)) for x in (.02, .065)]), lambda x, y, z: .30-y); return [('fur', b), ('fur2', st), ('skin', ell((0, .265, .415), (.036, .03, .016))), ('dark', U(sym(sph((.062, .365, .30), .016)), *[ell((s*.066, .025, z), (.022, .026, .028)) for s in (-1, 1) for z in (.14, -.12)]))], (-.2, -.02, -.4), (.2, .58, .46), .0085, 1100, 260
    b = U(ell((0, .58, .16), (.23, .29, .40)), ell((0, .54, -.32), (.20, .23, .34)), ell((0, .60, .55), (.155, .17, .22), (.25, 0, 0)), cap((0, .55, .64), (0, .42, .95), .115, .068), *quad(.36, .44, .13, .045), sym(tear_((.10, .74, .50), (.17, .93, .46), .06)), curve([(0, .62, -.62), (.03, .58, -.74), (-.03, .44, -.78)], .022, .012, 6), k=.07); b = fur(b)
    cr = fur(U(*[cap((0, .80-.0*i+.05*np.sin(i*.45), .52-i*.10), (0, .93-.02*i+.05*np.sin(i*.45), .47-i*.11), .05, .01) for i in range(9)], k=.03), .008)
    return [('fur', b), ('hair', cr), ('skin', ell((0, .415, .965), (.062, .052, .025))), ('white', sym(curve([(.075, .44, .84), (.115, .45, .87), (.120, .53, .86)], .017, .004, 6))), ('dark', U(sym(sph((.108, .64, .69), .020)), sym(sph((.024, .418, .988), .013)), *[ell((s*.133, .035, z), (.045, .04, .055)) for s in (-1, 1) for z in (.37, -.36)]))], (-.35, -.02, -.85), (.35, 1.05, 1.05), .016, 2200, 480
def tear_(a, b, r): return cap(a, b, r, r*.25)
def gos():
    b = U(ell((0, .40, .08), (.10, .13, .20)), ell((0, .41, -.16), (.085, .10, .18)), cap((0, .46, .20), (0, .60, .30), .07, .06), ell((0, .65, .34), (.078, .075, .09)), cap((0, .63, .38), (0, .61, .48), .044, .032), *quad(.19, .30, .062, .024), sym(ell((.075, .665, .30), (.022, .075, .045), (0, 0, .25))), curve([(0, .47, -.32), (0, .58, -.42), (.02, .70, -.40)], .026, .012, 7), k=.03)
    return [('fur', b), ('fur2', U(ell((0, .355, .16), (.075, .09, .11)))), ('dark', U(ell((0, .625, .51), (.016, .013, .012)), sym(sph((.038, .685, .405), .011)))), ('red', I(off(b, .010), lambda x, y, z: np.abs((y-.53)*.8+(z-.25)*.5)-.014))], (-.2, -.02, -.5), (.2, .82, .56), .0085, 1200, 260
def gegant(f=0):            # rei i reina de la festa major
    fold_ = lambda x, y, z: .035*np.sin(np.arctan2(z, x)*11)*np.clip((2.3-y)/1.2, 0, 1); robe = disp(U(cap((0, .25, 0), (0, 1.8, 0), .66, .40), cap((0, 1.8, 0), (0, 2.45, 0), .38, .33), sym(cap((.22, 2.52, 0), (.42, 2.45, .02), .17, .14)), k=.12), fold_); robe = I(robe, lambda x, y, z: .12-y, k=.03)
    arm = sym(U(cap((.46, 2.42, .02), (.58, 1.98, .12), .125, .11), cap((.58, 1.98, .12), (.40, 1.72, .38), .11, .09), k=.05)); head = U(ell((0, 3.02, .02), (.235, .29, .25)), cap((0, 2.55, 0), (0, 2.85, 0), .12, .12), ell((0, 2.98, .27), (.045, .06, .05)), sym(ell((.10, 2.92, .17), (.09, .07, .08))), k=.05)
    hair = U(I(ell((0, 3.08, -.04), (.27, .30, .28)), lambda x, y, z: z-.10-(y-3.12)*.9, k=.04), *( [sym(curve([(.20, 3.05, -.08), (.27, 2.75, -.05), (.22, 2.45, .05)], .09, .05, 8))] if f else [ell((0, 2.80, .20), (.16, .15, .10)), sym(cap((.03, 2.90, .27), (.13, 2.87, .22), .025, .012))]), k=.05)
    crown = U(tor((0, 3.27, -.02), .215, .035, 'y'), *[cap((np.sin(a)*.21, 3.27, np.cos(a)*.21-.02), (np.sin(a)*.25, 3.45, np.cos(a)*.25-.02), .035, .012) for a in np.arange(7)*.8976], *[sph((np.sin(a)*.25, 3.47, np.cos(a)*.25-.02), .028) for a in np.arange(7)*.8976])
    tr = U(tor((0, .32, 0), .70, .05, 'y'), tor((0, 1.86, 0), .41, .045, 'y'), sym(cap((.12, 2.5, .28), (.05, 1.9, .42), .035)), *([tor((0, 2.52, .05), .19, .05, 'y')] if f else [cap((.40, 1.2, .48), (.40, 2.25, .36), .03), sph((.40, 2.32, .355), .07)]))
    return [('robe', U(robe, arm, k=.05)), ('trim', tr), ('skin', U(head, sym(ell((.38, 1.68, .42), (.07, .06, .08))))), ('hair', hair), ('gold', crown), ('dark', U(sym(ell((.095, 3.05, .225), (.034, .026, .02))), box((0, .10, 0), (.40, .12, .40), .05))), ('red', ell((0, 2.855, .235), (.07, .022, .025)))], (-.95, -.02, -.9), (.95, 3.6, .95), .032, 2600, 700
def heli():
    b = U(ell((0, 1.35, .5), (.85, .82, 1.75)), cap((0, 1.65, -.8), (0, 1.95, -4.6), .42, .16), ext([(-4.9, 1.6), (-5.3, 3.1), (-4.75, 3.1), (-4.1, 2.0)], 'x', 0, .06, .03), box((0, 2.05, -4.3), (.95, .035, .22), .02), box((0, 2.28, .1), (.42, .28, .95), .15), k=.18); gl = I(off(b, .012), lambda x, y, z: np.maximum(1.18-y+(z-1.1)*.25, .55-z), sym(lambda x, y, z: .03-x)); sg = I(off(b, .010), lambda x, y, z: np.abs(y-1.02+z*.0)-.13, lambda x, y, z: np.maximum(z-1.3, -4.0-z))
    sk = sym(U(cap((.95, .06, -1.3), (.95, .06, 1.7), .05), cap((.95, .06, 1.7), (.95, .22, 2.0), .05), *[cap((.95, .08, z), (.5, .75, z), .035) for z in (-.6, 1.0)])); return [('paint', b), ('glass', gl), ('trim', sg), ('dark', U(sk, cyl((0, 2.62, .1), .10, .16, 'y', .02), cyl((.12, 2.75, -5.0), .06, .08, 'x', .01))), ('light', ell((0, .55, 1.7), (.17, .13, .17)))], (-1.4, -.02, -5.6), (1.4, 3.3, 2.5), .045, 2200, 600
M = {'moto': moto, 'senglar': senglar, 'rayo': lambda: senglar(1), 'gos': gos, 'gegant': gegant, 'geganta': lambda: gegant(1), 'heli': heli}
def job(a):
    n, i, lod = a; L, lo, hi, vox, big, small = M[n](); m, f = L[i]; r = mesh(f, lo, hi, vox*(1.9 if lod else 1)*(.6 if m in ('dark', 'white', 'red', 'light', 'skin', 'gold', 'visor') else 1), None); 
    if r is None: return a, None, 0
    v, nn, t = r; A = np.linalg.norm(np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]), axis=1).sum()/2; return a, r, A**.75
if __name__ == '__main__':
    J = [(n, i, k) for n in M for i in range(len(M[n]()[0])) for k in (0, 1)]; pk = Pack()
    with Pool(4) as p: R = p.map(job, J, 1)
    for n in M:
        L, _, _, vox, big, small = M[n]()
        for lod in (0, 1):
            Q = [(a[1], r, w) for a, r, w in R if a[0] == n and a[2] == lod and r]; W = sum(q[2] for q in Q); P = []
            for i, (v, nn, t), w in Q:
                k = max(16 if lod else 30, int((small if lod else big)*w/W))
                for ag in (4, 6, 8, 10):
                    if len(t) > k*1.1: v, t = fs.simplify(v, t, target_reduction=1-k/len(t), agg=ag)
                f = L[i][1]; e = vox*.6; v = v.astype(F); g = np.stack([f(*[(v[:, q]+(e if q == j else 0)).astype(F) for q in range(3)])-f(*[(v[:, q]-(e if q == j else 0)).astype(F) for q in range(3)]) for j in range(3)], -1); g /= np.linalg.norm(g, axis=1, keepdims=True)+1e-9
                fn = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); t = t[:, ::-1] if (fn*g[t[:, 0]]).sum() < 0 else t; P.append((L[i][0], (v, g, t.astype(np.int32))))
            z = join([m for _, m in P]); pk.add(n+('_l' if lod else ''), z, m=np.concatenate([np.full(len(m[0]), MAT.index(k), 'u1') for k, m in P])); print(n, lod, len(z[0]), len(z[2]), flush=True)
    pk.save(sys.argv[1])
