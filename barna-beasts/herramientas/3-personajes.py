"""Personajes: cuatro conductores y tres peatones. python3 3-personajes.py ../datos/gente.bin"""
import sys, numpy as np
from multiprocessing import Pool
from esculpir import *
R35 = .62                         # brazos abiertos en la pose de reposo
SH = np.array([.165, 1.35, 0]); D = np.array([np.sin(R35), -np.cos(R35), 0]); EL = SH+D*.26; WR = EL+D*.235
HP, KN, AN = np.array([.09, .86, 0]), np.array([.10, .45, .01]), np.array([.105, .07, 0])
fold = lambda a, fr, ph=0: (lambda x, y, z: a*np.sin(y*fr+np.sin(x*23+z*17+ph)*1.5+ph)*(.5+.5*np.sin(x*31-z*26+ph)))
def arm(r0, r1, puff=0):
    f = U(cap(SH, EL, r0, r1+puff*.5), cap(EL, WR-D*.02, r1+puff*.5, r1+puff), k=.05); return disp(f, lambda x, y, z: .0055*np.sin(((x-SH[0])*D[0]+(y-SH[1])*D[1])*95+np.sin(z*40)*1.2)*np.clip((np.abs(x)-.2)*8, 0, 1))
def hand():
    c = WR+D*.055; o = [ell(c, (.034, .046, .042), (0, 0, R35)), cap(WR-D*.03, WR+D*.03, .03, .032)]
    for i in range(4): b = c+D*.035+np.array([0, 0, (i-1.5)*.021]); o.append(cap(b, b+D*.030+np.array([-.012, 0, 0]), .0125, .012)); o.append(cap(b+D*.03+np.array([-.012, 0, 0]), b+D*.036+np.array([-.036, -.004, 0]), .012, .0105))
    o.append(cap(c+np.array([-.008, 0, .035]), c+D*.035+np.array([-.02, 0, .062]), .0135, .0115)); return U(*o, k=.012)
def head(fem=0):
    s = U(ell((0, 1.655, -.012), (.135, .138, .148)), ell((0, 1.575, .036), (.098-.008*fem, .088, .098)), k=.09); s = U(s, sym(ell((.055, 1.575, .085), (.045, .04, .04))), k=.05); s = U(s, ell((0, 1.503, .098), (.034-.008*fem, .026, .03)), k=.045)
    s = U(s, ell((0, 1.592, .143), (.014, .017, .021)), k=.022); s = S(s, sym(ell((.057, 1.632, .152), (.036, .028, .022))), k=.035); return U(s, cap((0, 1.38, -.02), (0, 1.52, -.01), .058-.006*fem), sym(S(ell((.137, 1.60, -.012), (.018, .037, .026), (0, -.35, 0)), ell((.150, 1.60, 0), (.010, .024, .014)), k=.01)), k=.022)
def hood(): return U(tor((0, 1.415, -.02), .105, .043, 'y', (1, .92)), S(ell((0, 1.375, -.135), (.125, .12, .075), (.25, 0, 0)), ell((0, 1.46, -.12), (.085, .10, .045)), k=.03), k=.05)
def torso(w=1, crop=0):
    f = U(cap((0, 1.0+crop, 0), (0, 1.27, -.005), .172*w, .175*w), sym(cap((.02, 1.33, -.005), (.15, 1.335, 0), .085, .078)), k=.07); f = warp(f, lambda x, y, z: (x, y, z*1.22)); return disp(f, fold(.006, 48))
def shoe():
    q = lambda x, y, z: (x-.108, y, z-.035)
    so = lambda x, y, z: box((0, .026, .0), (.054, .026, .148), .024)(x*(1+.0*z), y, z*(1)); up = U(ell((0, .062, .045), (.05, .05, .098)), ell((0, .085, -.055), (.046, .075, .062)), cap((0, .10, .0), (0, .135, -.045), .036, .043), k=.045)
    return warp(S(so, box((0, -.004, .03), (.02, .006, .2), .004)), q), warp(S(up, lambda x, y, z: y-.036), q), warp(U(*[cap((-.022, .098-.013*i, .02+.026*i), (.022, .098-.013*i, .02+.026*i), .0062) for i in range(4)], box((0, .125, -.012), (.022, .035, .008), .006, (-.5, 0, 0))), q), warp(U(box((.048, .062, -.03), (.006, .012, .05), .005, (0, 0, .25)), box((0, .085, -.112), (.026, .02, .006), .005)), q)
def pants(r=.092, fl=.082, cargo=1):
    leg = U(cap(HP, KN, r+.006, r-.006), cap(KN, AN+[0, .05, 0], r-.008, fl), k=.05); leg = disp(leg, lambda x, y, z: .0075*np.sin(y*70+np.sin(z*30+x*20)*1.6)*np.clip(1-np.abs(y-.17)*7, 0, 1)+.005*np.sin(y*60+z*25)*np.clip(1-np.abs(y-.46)*8, 0, 1)); f = U(sym(leg), ell((0, .90, 0), (.165, .11, .128)), k=.05)
    if cargo: f = U(f, sym(box((.195, .60, .0), (.022, .075, .058), .018)), k=.018)
    return S(f, lambda x, y, z: y-.098, k=.01)
def spikes(L, k=.03): return U(*[cap(a, b, r, .004) for a, b, r in L], k=k)
CAPH = lambda: ell((0, 1.665, -.015), (.147, .143, .158))
def cut(f, a, b): return I(f, lambda x, y, z: a*(z-.03)+b*(1.67-y), k=.02)          # deja libre la cara
def hair(st):
    base = I(CAPH(), lambda x, y, z: np.maximum(1.60-y-(z < .02)*.06, (z-.085)-(y-1.70)*1.6), k=.02)
    if st == 'nil':                # flequillo despeinado saliendo de la gorra hacia atrás
        L = [((-.09+.036*i, 1.745, .10), (-.125+.045*i+.02, 1.665-.012*(i % 2), .165), .03) for i in range(6)]+[((s*.125, 1.66, .04), (s*.142, 1.58, .055), .022) for s in (-1, 1)]+[((s*.09, 1.60, -.12), (s*.10, 1.52, -.13), .03) for s in (-1, 0, 1)]; return U(base, spikes(L), k=.03)
    if st == 'julia':              # dos moños y flequillo
        b = [disp(ell((s*.112, 1.815, -.03), (.066, .062, .066)), lambda x, y, z: .006*np.sin(np.arctan2(y-1.815, z+.03)*5+x*60)) for s in (-1, 1)]; L = [((-.10+.04*i, 1.755, .085), (-.112+.045*i, 1.672, .140-.010*abs(i-2.5)), .032) for i in range(6)]+[((s*.128, 1.67, .05), (s*.138, 1.47, .075), .024) for s in (-1, 1)]; return U(base, spikes(L, .02), *b, k=.02)
    if st == 'samir':              # rizos altos con degradado
        r = np.random.default_rng(7); L = []
        for i in range(120):
            a, h = r.uniform(0, 6.28), r.uniform(.15, 1); q = np.sqrt(1-h*h); L.append(sph((np.cos(a)*q*.128, 1.70+h*.115, np.sin(a)*q*.142+.005), r.uniform(.024, .034)))
        return U(ell((0, 1.735, -.005), (.128, .092, .142)), *L, k=.012)
    if st == 'vera':               # coleta alta larga y mechones
        L = [((.02-.05*i, 1.775, .07), (.06-.066*i, 1.655, .142-.008*i), .036) for i in range(4)]+[((s*.125, 1.68, .045), (s*.133, 1.50, .082), .022) for s in (-1, 1)]; return U(base, spikes(L), curve([(0, 1.79, -.12), (0, 1.86, -.22), (0, 1.72, -.30), (.01, 1.50, -.29), (-.01, 1.32, -.24)], .042, .012, 16, 1.4), ell((0, 1.80, -.13), (.05, .045, .05)), k=.03)
CH = {   # piezas por material; los colores los pone el juego
 'nil': dict(fem=0, top=lambda: U(torso(1.03), hood(), k=.03), gor=1), 'julia': dict(fem=1, top=lambda: U(torso(.94, .07), tor((0, 1.41, -.015), .082, .034, 'y')), casc=1), 'samir': dict(fem=0, top=lambda: U(torso(1.08), hood(), k=.03), puf=1), 'vera': dict(fem=1, top=lambda: U(torso(.92, .05), hood(), k=.03), masc=1) }
BONES = ['hip', 'torso', 'head', 'ra', 'rf', 'la', 'lf', 'rl', 'rn', 'll', 'ln']; TOR = np.array([0, .90, 0])
def seg(p, a, b): d = b-a; t = np.clip(((p-a)@d)/(d@d), 0, 1); return np.linalg.norm(p-a-t[:, None]*d, axis=1), t
def skin(v, kind):
    n = len(v); W = np.zeros((n, 11)); m = np.array([-1, 1, 1])
    if kind == 'head': W[:, 2] = 1
    elif kind == 'neck': t = np.clip((v[:, 1]-1.40)/.09, 0, 1); W[:, 2] = t; W[:, 1] = 1-t
    elif kind == 'legs':
        h = np.clip((v[:, 1]-.80)/.13, 0, 1); k = np.clip((v[:, 1]-.40)/.10, 0, 1); s = np.clip(v[:, 0]/.05+.5, 0, 1); s = np.where(v[:, 1] < .76, (v[:, 0] > 0)*1., s)
        for i, q in ((7, s), (9, 1-s)): W[:, i] = (1-h)*k*q; W[:, i+1] = (1-h)*(1-k)*q
        W[:, 0] = h
    else:
        u = np.abs(v)*[1, 0, 0]+v*[0, 1, 1]; al = (u-SH)@D; s = np.clip((al+.035)/.10, 0, 1)*(1 if kind == 'arm' else np.clip((u[:, 0]-.13)/.09, 0, 1)); e = np.clip((al-.22)/.08, 0, 1); r = v[:, 0] > 0
        for i, q in ((3, r), (5, ~r)): W[:, i] = s*(1-e)*q; W[:, i+1] = s*e*q
        lo = np.clip((1.02-v[:, 1])/.12, 0, 1)*(1-s); W[:, 0] = lo; W[:, 1] = 1-s-lo
    ix = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, ix, 1); w /= w.sum(1, keepdims=True); b = np.round(w*255).astype(int); b[:, 0] += 255-b.sum(1); return ix.astype('u1'), b.astype('u1')
def make(a):
    name, lod = a; c = CH[name]; P = []; q = (lambda n: n) if not lod else (lambda n: max(60 if lod < 20 else 26, n//lod)); vx = .0042 if not lod else .009 if lod < 20 else .014; B = ((-.5, 0, -.36), (.5, 1.95, .28))
    def add(mat, f, kind, n, lo=B[0], hi=B[1], v=vx): m = mesh(f, lo, hi, v, q(n)); m is not None and P.append((mat, m, kind))
    hd = head(c['fem']); add('skin', S(hd, lambda x, y, z: 1.44-y) if 0 else hd, 'neck', 3600, (-.2, 1.36, -.2), (.2, 1.83, .2)); add('hair', hair(name), 'head', 3600, (-.24, 1.28, -.36), (.24, 1.92, .22))
    add('top', c['top'](), 'top', 3600, (-.3, .84, -.26), (.3, 1.5, .24)); add('top', sym(arm(.077, .066, .012)), 'arm', 2600, (-.55, .85, -.12), (.55, 1.46, .12)); hem = 1.0+(.07 if name == 'julia' else .05 if name == 'vera' else 0)
    add('trim', U(warp(U(*[tor((0, hem-.155+i*.017, 0), .148, .0135, 'y') for i in range(4)], k=.012), lambda x, y, z: (x, y, z*1.18)), k=0), 'top', 700, (-.25, .78, -.25), (.25, 1.05, .25)); add('trim', sym(U(*[cap(WR-D*(.045-i*.015), WR-D*(.044-i*.015), .046) for i in range(4)], k=.01)), 'arm', 500, (-.55, .8, -.1), (.55, 1.05, .1)); add('skin', sym(hand()), 'arm', 1500, (-.6, .70, -.1), (.6, .98, .12), vx if lod else .0032)
    add('leg', pants(.094 if name != 'julia' else .082, .088 if name != 'julia' else .066, name != 'julia'), 'legs', 3400, (-.28, .05, -.2), (.28, 1.05, .2)); so, up, la, st = shoe()
    add('sole', sym(so), 'legs', 700, (-.2, -.01, -.15), (.2, .08, .22)); add('shoe', sym(up), 'legs', 1100, (-.2, .02, -.15), (.2, .2, .2)); add('trim', sym(st), 'legs', 300, (-.2, .02, -.15), (.2, .2, .2)); add('sole', sym(la), 'legs', 500, (-.2, .02, -.15), (.2, .2, .2), vx if lod else .003)
    if not lod:
        add('trim', sym(cap((.03, 1.395, .098), (.036, 1.25, .148), .0055)), 'top', 200, (-.1, 1.2, .05), (.1, 1.42, .18), .003); add('acc', U(*[box((0, 1.17, .152), (.036, .036, .004), .003, (0, 0, .785))]), 'top', 120, (-.12, 1.05, .1), (.12, 1.3, .2), .004)
    if c.get('gor'):       # gorra hacia atrás
        add('acc', U(I(ell((0, 1.678, -.012), (.156, .148, .166)), lambda x, y, z: 1.70-y-(-.35)*(z-.03)*.0-(z-.0)*.10, k=.012), S(ell((0, 1.688, -.17), (.108, .018, .115), (.22, 0, 0)), lambda x, y, z: -z-.05, k=.01), sph((0, 1.826, -.012), .012), k=.012), 'head', 1500, (-.2, 1.6, -.33), (.2, 1.87, .2))
    if c.get('casc'):
        add('acc', U(warp(tor((0, 1.66, -.01), .158, .0135, 'z'), lambda x, y, z: (x, np.maximum(y, 1.66), z)), sym(cyl((.158, 1.61, -.01), .046, .024, 'x', .012)), k=.01), 'head', 1000, (-.24, 1.5, -.1), (.24, 1.87, .1)); add('trim', sym(cyl((.184, 1.61, -.01), .028, .006, 'x', .004)), 'head', 200, (-.24, 1.5, -.1), (.24, 1.7, .1))
    if c.get('puf'):       # chaleco acolchado
        v = off(U(cap((0, 1.02, 0), (0, 1.27, 0), .184, .182), sym(cap((.02, 1.33, 0), (.135, 1.335, 0), .088, .078)), k=.06), .012); v = warp(v, lambda x, y, z: (x, y, z*1.18)); v = disp(v, lambda x, y, z: -.013*np.abs(np.sin(y*45))); add('acc', S(v, box((0, 1.2, .25), (.045, .4, .15), .01), sym(cap(SH-[.0, 0, 0], SH+D*.3, .088)), lambda x, y, z: y-1.0, k=.012), "top", 2000, (-.3, .95, -.26), (.3, 1.46, .26))
    if c.get('masc'): add('acc', I(off(hd, .0065), lambda x, y, z: np.maximum(y-1.592-(z-.1)*.12, .02-z), k=.004), 'head', 700, (-.17, 1.47, 0), (.17, 1.63, .2))
    add('bag', U(box((0, 1.17, -.215), (.115, .15, .055), .045), box((0, 1.10, -.275), (.08, .07, .02), .018), k=.015), 'top', 900, (-.16, .98, -.33), (.16, 1.36, -.13)); add('bag', sym(warp(I(off(torso(1.05), .009), lambda x, y, z: np.maximum(np.abs(np.abs(x)-.115)-.016, 1.02-y)), lambda x, y, z: (x, y, z))), 'top', 500, (-.2, 1.0, -.2), (.2, 1.45, .2))
    return name, lod, P
MAT = ['skin', 'hair', 'top', 'trim', 'leg', 'shoe', 'sole', 'acc', 'bag']
if __name__ == '__main__':
    pk = Pack()
    with Pool(4) as pool:
        for name, lod, P in pool.imap(make, [(n, 0) for n in CH]+[(n, k) for k in (11, 46) for n in ('nil', 'vera', 'samir')], 1):
            v, n, t = join([m for _, m, _ in P]); ma = np.concatenate([np.full(len(m[0]), MAT.index(k), 'u1') for k, m, _ in P]); sk = [skin(m[0], kd) for _, m, kd in P]; hd = np.concatenate([np.full(len(m[0]), 255 if (k == 'skin' and kd == 'neck') else 0, 'u1') for k, m, kd in P])
            pk.add(name+('_q' if lod > 20 else '_p' if lod else ''), (v, n, t), m=ma, f=hd, j=np.concatenate([s[0] for s in sk]), w=np.concatenate([s[1] for s in sk])); print(name, lod, len(v), len(t))
    pk.save(sys.argv[1])
