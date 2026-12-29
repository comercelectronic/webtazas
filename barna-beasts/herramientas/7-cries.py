"""Lo que se gana jugando: cascos-bestia, crías que salen del huevo y el propio huevo. python3 7-cries.py ../datos/cries.bin"""
import sys, numpy as np
from multiprocessing import Pool
from esculpir import *
MAT = ['c1', 'c2', 'c3', 'dark', 'white', 'glow']
FC = lambda x, y, z: np.maximum(z-.045-(y-1.70)*.9, y-1.735)                       # hueco de la cara
def shell(): return S(ell((0, 1.672, -.016), (.176, .168, .188)), ell((0, 1.655, -.012), (.150, .146, .160)), lambda x, y, z: np.maximum(.055-z+(y-1.60)*.10, y-1.728+x*x*2.2), lambda x, y, z: y-1.565+(z < -.02)*0, k=.012)
rim = lambda f: I(off(shell(), .006), f, k=.004)
edge = lambda: I(off(shell(), .007), lambda x, y, z: np.abs(np.maximum(.055-z+(y-1.60)*.10, y-1.728+x*x*2.2)-.010)-.010, k=.004)
ear = lambda a, b, r, r1=.006: sym(cap(a, b, r, r1))
def h_gat():
    e = ear((.095, 1.795, -.02), (.140, 1.925, -.03), .058); st = I(off(shell(), .004), U(*[box((0, 1.80, z), (.075-.018*i, .1, .009), .006) for i, z in enumerate((-.01, -.055, -.10))]), k=.003)
    return [('c1', U(shell(), S(e, sym(ell((.120, 1.850, .035), (.032, .062, .030), (0, 0, -.33))), k=.01), k=.02)), ('c2', U(edge(), sym(ell((.120, 1.855, -.008), (.022, .048, .018), (0, 0, -.33))))), ('c3', st)]
def h_cotorra():
    cr = U(*[curve([(0, 1.80, .075-.042*i), (0, 1.90+.022*np.sin(i*.9), .065-.060*i), (0, 1.965+.035*np.sin(i*.75), .015-.080*i)], .027, .007, 8) for i in range(5)], k=.012); cr = warp(cr, lambda x, y, z: (x*1.5, y, z))
    return [('c1', shell()), ('c3', cr), ('c2', U(edge(), S(ell((0, 1.735, .165), (.040, .034, .062), (.5, 0, 0)), lambda x, y, z: .10-z)))]
def h_senglar():
    br = U(*[cap((0, 1.80-.035*max(0, i-2), .07-.045*i), (0, 1.885-.04*max(0, i-2), .045-.055*i), .026, .005) for i in range(7)], k=.014); tk = sym(curve([(.150, 1.585, .055), (.185, 1.575, .125), (.178, 1.655, .150)], .021, .004, 10)); e = ear((.130, 1.785, -.03), (.205, 1.865, -.05), .042, .010)
    return [('c1', U(shell(), e, k=.015)), ('c3', br), ('white', tk), ('c2', edge())]
def h_tauro():
    fin = ext([(.03, 1.80), (-.04, 1.99), (-.10, 2.00), (-.085, 1.90), (-.10, 1.80)], 'x', 0, .016, .012); tee = U(*[cap((x, 1.722-x*x*2.2, .150-abs(x)*.42), (x, 1.678-x*x*2.2, .165-abs(x)*.42), .016, .002) for x in np.linspace(-.105, .105, 7)]); sf = sym(ext([(.0, .02), (-.02, .11), (-.07, .13), (-.075, .0)], 'x', 0, .010, .008)); sf = warp(sf, lambda x, y, z: (y-1.63, np.abs(x)-.165, z))
    return [('c1', U(shell(), fin, sf, k=.02)), ('white', tee), ('c2', edge()), ('dark', sym(U(*[I(off(shell(), .004), box((.17, 1.65, -.035-.030*i), (.04, .030-.004*i, .005), .003, (.15, 0, 0))) for i in range(3)])))]
def h_ratpenat():
    e = sym(S(ell((.115, 1.905, -.03), (.060, .135, .030), (0, 0, -.30)), ell((.120, 1.905, .000), (.040, .105, .026), (0, 0, -.30)), k=.008)); i_ = sym(ell((.119, 1.895, -.016), (.040, .098, .016), (0, 0, -.30))); w = sym(U(*[cap((.165, 1.66-.02*i, -.05), (.245-.02*i, 1.70-.055*i, -.13-.01*i), .013, .003) for i in range(3)]))
    return [('c1', U(shell(), e, k=.02)), ('c3', U(i_, w)), ('c2', edge()), ('glow', sym(ell((.062, 1.768, .128), (.024, .013, .012), (0, 0, .5))))]
def h_drac():
    hn = sym(curve([(.085, 1.80, .01), (.155, 1.875, -.05), (.185, 1.955, -.135), (.150, 2.005, -.175)], .034, .005, 14, .8)); sp = U(*[cap((0, 1.835-.05*max(0, i-1), .04-.055*i), (0, 1.915-.055*max(0, i-1), .005-.062*i), .028, .004) for i in range(6)], k=.010); sc = disp(shell(), lambda x, y, z: -.0045*np.abs(np.sin(np.arctan2(x, z+.02)*9)*np.sin(y*58)))
    return [('c1', sc), ('c3', U(hn, sp)), ('c2', edge()), ('glow', sym(ell((.064, 1.766, .130), (.026, .012, .012), (0, 0, .45))))]
def h_barretina():          # bolsa de lana que cae hacia un lado, con la vuelta negra
    b = U(I(ell((0, 1.70, -.014), (.170, .160, .184)), lambda x, y, z: 1.69-y-.10*z, k=.01), curve([(0, 1.80, -.01), (.03, 1.905, .0), (.125, 1.905, .015), (.205, 1.80, .03), (.215, 1.70, .035)], .128, .068, 20, .8), k=.045); b = disp(b, lambda x, y, z: .0035*np.sin(y*110+x*26)); bd = warp(tor((0, 0, -.014), .158, .027, 'y'), lambda x, y, z: (x, y-1.712+.10*z, z*.92))
    return [('c1', b), ('dark', bd)]
def h_corona():
    n = 9; R = .150; pt = [(np.sin(a), np.cos(a)) for a in np.arange(n)*2*np.pi/n]; b = I(S(cyl((0, 1.80, -.014), R+.012, .05, 'y', .006), cyl((0, 1.80, -.014), R-.004, .09, 'y', .004)), lambda x, y, z: 1.755-y); sp = U(*[cap((s*(R+.004), 1.82, c*(R+.004)-.014), (s*(R+.028), 1.905, c*(R+.028)-.014), .024, .008) for s, c in pt], k=.012); bl = U(*[sph((s*(R+.030), 1.915, c*(R+.030)-.014), .015) for s, c in pt])
    return [('c1', U(b, sp, k=.012)), ('c2', bl), ('c3', U(*[ell((s*(R+.014), 1.787, c*(R+.014)-.014), (.014, .014, .014)) for s, c in pt[::2]])), ('glow', U(*[ell((s*(R+.014), 1.787, c*(R+.014)-.014), (.011, .011, .011)) for s, c in pt[1::2]]))]
def h_panot():
    t = box((0, 1.862, -.015), (.185, .018, .185), .006); q = lambda f: warp(f, lambda x, y, z: (x, y, z+.015)); fl = U(*[tor((np.cos(a)*.072, 1.880, np.sin(a)*.072), .044, .010, 'y') for a in (0, np.pi/2, np.pi, -np.pi/2)], tor((0, 1.880, 0), .155, .008, 'y')); ctr = ell((0, 1.880, 0), (.026, .014, .026))
    return [('c1', U(t, I(ell((0, 1.685, -.014), (.166, .160, .178)), lambda x, y, z: 1.71-y-.1*z, k=.01), k=.012)), ('c2', q(U(fl, ctr)))]
# ---------- crías: cabeza enorme, ojos enormes. Sentadas, pies en y=0, miran a +z ----------
eyes = lambda x, y, z, r: [('dark', sym(ell((x, y, z), (r, r*1.18, r*.62), (0, .30, 0)))), ('white', sym(U(sph((x+r*.30, y+r*.45, z+r*.50), r*.34), sph((x-r*.35, y-r*.40, z+r*.46), r*.17))))]
def bod(h=.0): return U(ell((0, .085, -.01), (.078, .088, .075)), sym(ell((.052, .022, .055), (.030, .022, .042))), sym(cap((.060, .115, .030), (.050, .070, .078), .024, .019)), k=.022)
def c_gat():
    b = U(bod(), ell((0, .225, .005), (.115, .098, .100)), ear((.070, .285, 0), (.103, .375, -.01), .040), sym(ell((.034, .190, .088), (.030, .024, .020))), curve([(0, .05, -.075), (.07, .06, -.13), (.11, .15, -.12), (.09, .22, -.11)], .022, .016, 12), k=.020)
    return [('c1', b), ('c2', U(ell((0, .080, .045), (.048, .058, .030)), sym(ell((.030, .188, .097), (.026, .020, .016))), sym(ell((.087, .325, .020), (.018, .032, .012), (0, 0, -.33))))), ('c3', U(I(off(b, .003), U(*[box((x, .32, .02), (.007, .035, .12), .004) for x in (-.03, 0, .03)], *[box((s*.115, .215-.022*i, .02), (.02, .005, .05), .004) for s in (-1, 1) for i in (0, 1)])), ell((0, .203, .112), (.011, .008, .008)))), *eyes(.050, .230, .084, .031)]
def c_cotorra():
    b = U(ell((0, .095, 0), (.080, .095, .075)), ell((0, .230, .010), (.100, .092, .092)), sym(ell((.082, .105, -.015), (.022, .072, .050), (.2, 0, .12))), cap((0, .05, -.05), (0, .015, -.16), .035, .018), k=.022); cr = U(*[curve([(0, .305, .030-.030*i), (0, .355, .015-.040*i), (0, .385+.01*(i == 1), -.030-.045*i)], .015, .005, 7) for i in range(3)], k=.006)
    return [('c1', b), ('c2', U(ell((0, .090, .045), (.052, .060, .040)), sym(ell((.050, .228, .075), (.040, .044, .030))))), ('c3', U(cr, S(ell((0, .212, .105), (.022, .030, .036), (.45, 0, 0)), k=0), sym(ell((.034, .010, .045), (.022, .012, .034))))), *eyes(.052, .238, .092, .026)]
def c_senglar():
    b = U(bod(), ell((0, .215, .005), (.110, .096, .105)), cap((0, .195, .07), (0, .188, .135), .048, .036), ear((.072, .280, -.01), (.112, .345, -.02), .030, .010), curve([(0, .08, -.08), (.03, .10, -.11), (.0, .13, -.12)], .009, .006, 7), k=.020)
    return [('c1', b), ('c2', I(off(b, .003), U(*[sym(box((x, .25, -.06), (.010, .12, .085), .006)) for x in (.022, .066)]), lambda x, y, z: .04-y)), ('c3', ell((0, .190, .152), (.034, .028, .018))), ('dark', U(sym(sph((.012, .191, .170), .007)), sym(ell((.052, .235, .080), (.027, .032, .017), (0, .30, 0))))), ('white', U(sym(sph((.060, .249, .094), .009)), sym(cap((.040, .168, .125), (.052, .200, .132), .009, .003))))]
def c_tauro():
    b = U(ell((0, .090, -.01), (.080, .092, .078)), ell((0, .220, .005), (.112, .098, .102)), ext([(.03, .29), (-.02, .385), (-.055, .385), (-.05, .29)], 'x', 0, .010, .010), sym(cap((.075, .12, .0), (.140, .070, .02), .024, .009)), U(cap((0, .06, -.06), (0, .06, -.13), .032, .018), cap((0, .06, -.125), (0, .15, -.175), .020, .005), cap((0, .06, -.125), (0, .01, -.165), .017, .005), k=.01), sym(ell((.045, .018, .05), (.028, .018, .036))), k=.020)
    return [('c1', b), ('c2', U(ell((0, .078, .040), (.052, .062, .036)), I(off(b, .003), lambda x, y, z: y-.196, lambda x, y, z: .150-y, lambda x, y, z: .02-z))), ('dark', U(sym(ell((.054, .245, .083), (.029, .034, .018), (0, .30, 0))), I(off(b, .005), lambda x, y, z: np.abs(y-.190+x*x*1.5*-1)-.006, lambda x, y, z: np.abs(x)-.052, lambda x, y, z: .02-z))), ('white', U(sym(sph((.063, .260, .099), .010)), *[cap((x, .190, .107-abs(x)*.25), (x, .174, .110-abs(x)*.25), .008, .001) for x in (-.034, -.012, .012, .034)]))]
def c_ratpenat():
    b = U(bod(), ell((0, .220, .005), (.108, .095, .098)), sym(S(ell((.088, .335, -.01), (.040, .078, .020), (0, 0, -.35)), ell((.090, .335, .010), (.026, .058, .016), (0, 0, -.35)), k=.006)), k=.020)
    w = sym(U(*[cap((.070, .13, -.05), p, .010, .004) for p in ((.205, .235, -.08), (.225, .130, -.08), (.165, .055, -.07))], S(ext([(.06, .15), (.205, .235), (.195, .165), (.225, .130), (.180, .110), (.165, .055), (.115, .085), (.06, .08)], 'z', -.07, .004, .003), k=0)))
    return [('c1', b), ('c3', U(w, sym(ell((.090, .333, .000), (.026, .056, .010), (0, 0, -.35))))), ('c2', U(ell((0, .080, .045), (.046, .055, .030)), ell((0, .195, .098), (.020, .014, .014)))), ('dark', sym(ell((.050, .230, .084), (.031, .036, .019), (0, .30, 0)))), ('white', U(sym(sph((.059, .247, .100), .011)), sym(sph((.040, .218, .100), .006)), sym(cap((.016, .176, .096), (.018, .156, .099), .007, .001))))]
def c_drac():
    b = U(bod(), ell((0, .222, .0), (.108, .096, .098)), ell((0, .195, .080), (.068, .046, .056)), curve([(0, .04, -.06), (.06, .03, -.13), (.13, .04, -.12), (.17, .09, -.07)], .030, .008, 14), k=.022); sp = U(*[cap((0, .315-.045*max(0, i-1)-.01*i, .02-.038*i), (0, .355-.05*max(0, i-1)-.01*i, .00-.046*i), .017, .003) for i in range(6)])
    w = sym(U(*[cap((.055, .15, -.055), p, .009, .004) for p in ((.150, .235, -.10), (.175, .165, -.10), (.145, .105, -.09))], ext([(.05, .16), (.150, .235), (.152, .188), (.175, .165), (.145, .150), (.145, .105), (.05, .11)], 'z', -.085, .004, .003)))
    return [('c1', b), ('c2', U(ell((0, .080, .045), (.048, .058, .030)), sym(curve([(.050, .300, -.01), (.078, .345, -.03), (.082, .380, -.065)], .018, .004, 9)))), ('c3', U(sp, w)), ('dark', U(sym(ell((.056, .245, .072), (.029, .034, .019), (0, .35, 0))), sym(sph((.020, .212, .130), .006)))), ('white', U(sym(sph((.065, .260, .088), .010)), sym(cap((.030, .172, .118), (.031, .154, .120), .008, .001))))]
egg = lambda: ell((0, .135, 0), (.105, .135, .105))
def ou(k):
    e = egg(); r = np.random.default_rng(5); sp = I(off(e, .002), U(*[sph((np.sin(a)*q*.105, .135+h*.135, np.cos(a)*q*.105), rr) for a, h, rr in zip(r.uniform(0, 6.28, 16), np.linspace(-.8, .85, 16), r.uniform(.016, .032, 16)) for q in [np.sqrt(1-h*h)]])); L = [('c1', e), ('c2', sp)]
    if k: zz = lambda x, y, z: np.abs(y-.165-.020*(2*np.abs((np.arctan2(x, z)*1.6) % 1-.5)*2-1)-(.012*np.sin(np.arctan2(x, z)*2)))-.0042; L.append(('dark', I(off(e, .003), zz)))
    return L
HB, CB = ((-.27, 1.52, -.30), (.27, 2.05, .24)), ((-.25, -.01, -.21), (.25, .42, .19))
M = {'h_'+n: (f, HB, .0062, 2300) for n, f in dict(gat=h_gat, cotorra=h_cotorra, senglar=h_senglar, tauro=h_tauro, ratpenat=h_ratpenat, drac=h_drac, barretina=h_barretina, corona=h_corona, panot=h_panot).items()}
M |= {'c_'+n: (f, CB, .0040, 2400) for n, f in dict(gat=c_gat, cotorra=c_cotorra, senglar=c_senglar, tauro=c_tauro, ratpenat=c_ratpenat, drac=c_drac).items()}
M |= {'ou': (lambda: ou(0), CB, .0045, 800), 'ou2': (lambda: ou(1), CB, .0040, 1100)}
def job(a):
    n, i = a; f, (lo, hi), vox, big = M[n]; L = f(); m, g = L[i]; r = mesh(g, lo, hi, vox*(.62 if m in ('dark', 'white', 'glow') else .8), None)
    if r is None: return a, None, 0
    v, nn, t = r; return a, r, (np.linalg.norm(np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]), axis=1).sum()/2)**.75
if __name__ == '__main__':
    J = [(n, i) for n in M for i in range(len(M[n][0]()))]; pk = Pack()
    with Pool(4) as p: R = p.map(job, J, 1)
    for n in M:
        f, _, vox, big = M[n]; L = f(); Q = [(a[1], r, w) for a, r, w in R if a[0] == n and r]; W = sum(q[2] for q in Q); P = []
        for i, (v, nn, t), w in Q:
            k = max(60, int(big*w/W))
            for ag in (4, 6, 8, 10):
                if len(t) > k*1.1: v, t = fs.simplify(v, t, target_reduction=1-k/len(t), agg=ag)
            g0 = L[i][1]; e = vox*.6; v = v.astype(F); g = np.stack([g0(*[(v[:, q]+(e if q == j else 0)).astype(F) for q in range(3)])-g0(*[(v[:, q]-(e if q == j else 0)).astype(F) for q in range(3)]) for j in range(3)], -1); g /= np.linalg.norm(g, axis=1, keepdims=True)+1e-9
            fn = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); t = t[:, ::-1] if (fn*g[t[:, 0]]).sum() < 0 else t; P.append((L[i][0], (v, g, t.astype(np.int32))))
        z = join([m for _, m in P]); pk.add(n, z, m=np.concatenate([np.full(len(m[0]), MAT.index(k), 'u1') for k, m in P])); print(n, len(z[0]), len(z[2]), [k for k, _ in P], flush=True)
    pk.save(sys.argv[1])
