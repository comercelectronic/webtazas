"""Patinetes-bestia esculpidos: 11 tipos x 3 formas, un archivo por tipo, y los coches del tráfico.
python3 4-patinetes.py ../datos [ids...|t]"""
import sys, struct, json, numpy as np
from multiprocessing import Pool
from esculpir import *
def pl(f, c, rot=None, s=1): q = loc(c, rot); return lambda x, y, z: f(*[v/s for v in q(x, y, z)])*s
def P3(*a): return np.array(a, float)
def eye(c, s, rot, pup=.16, thick=.05):
    e = ell(c, (s[0], s[1], thick), rot); q = loc(c, rot); return sym(e), sym(I(off(e, thick*.10), lambda x, y, z: (lambda a, b, d: (L2(a/(s[0]*pup), b/(s[1]*1.05))-1)*s[0]*pup*.8)(*q(x, y, z))))
def brow(c, w, rot, r=.035): M = rotm(rot).T; a = P3(*c)-M@P3(w, 0, 0); b = P3(*c)+M@P3(w, 0, 0); return sym(cap(a, b, r*.55, r))
def spikes(line, n, h, r, lean=-.55, grow=0): L = np.array(line, float); return U(*[cap(p, p+P3(0, h*q, h*q*lean), r*q, .003) for p, q in ((P3(*[np.interp(i/(n-1), np.linspace(0, 1, len(L)), L[:, k]) for k in range(3)]), .5+.5*np.sin(np.pi*min(1, (i+.6)/n))) for i in range(n))], k=.012)
def fend(c, r, w, a0, a1, th=.009, bul=.0):       # guardabarros: arco de a0 a a1 (0 = delante, 90 = arriba)
    n = lambda a: (np.sin(np.radians(a)), np.cos(np.radians(a))); s0, s1 = n(a0), n(a1)
    def f(x, y, z):
        y, z = y-c[1], z-c[2]; rh = L2(y, z); d = np.maximum(np.abs(rh-r+x*x*bul)-th, np.abs(x-c[0])-w); return np.maximum(d, np.maximum(-(y*s0[1]-z*s0[0]), (y*s1[1]-z*s1[0])))
    return off(f, .004)
def tear(a, b, r, q, dz, fl=2.1):      # oreja puntiaguda: cono aplastado
    c = cap(a, tuple(P3(*b)-(P3(*b)-P3(*a))*(1-q)*.9), r*q, .03); z0 = a[2]+dz; return lambda x, y, z: c(x, y, (z-z0)*fl+a[2])/1.7
# ---------- cabezas (unidad = media anchura de la cabeza, miran a +z) ----------
def h_gat(f):
    sk = U(ell((0, 0, 0), (1, .84, .88)), sym(ell((.60, -.20, .18), (.52, .46, .58))), sym(ell((.27, -.30, .74), (.33, .27, .30))), ell((0, -.50, .62), (.30, .20, .30)), k=.28); h = [.62, .74, .86][f-1]
    ear = lambda q, dz: tear((.56, .48, -.10), (.92+.04*f, .72+h, -.20), .44, q, dz); sk = U(sk, sym(S(ear(1, 0), ear(.74, .15), k=.05)), k=.10); sk = S(sk, sym(curve([(.0, -.42, 1.06), (.22, -.50, 1.02), (.46, -.36, .86)], .035, .025, 6)), k=.03)
    e, p = eye((.47, .10, .74), (.33, .20+.02*f, .17), (-.05, .52, .40), .20, .17); G = [('paint', sk), ('hot', sym(I(ear(.80, .07), lambda x, y, z: .62-y, k=.02))), ('eye', e), ('pupil', p), ('acc' if f > 1 else 'dark', brow((.46, .37, .74), .36, (-.05, .50, .46), .10+.02*f)), ('dark', U(ell((0, -.13, 1.0), (.15, .10, .09)), sym(U(*[curve([(.42, -.28+.12*i, .90), (.86, -.24+.20*i, .86), (1.36, -.34+.34*i, .55)], .020, .006, 6) for i in range(3)]))))]
    G += [('bone', sym(cap((.20, -.44, .95), (.21, -.74-.14*f, .95), .075+.012*f, .006)))]
    if f > 1: G += [('acc', sym(U(*[curve([(.16+.0*i, .62+.0*i, .62-.30*i), (.30, .80, .48-.30*i), (.52, .74, .36-.30*i)], .05, .02, 5) for i in range(2)])))]
    if f == 3: r = np.random.default_rng(2); G += [('hot', U(*[cap(P3(np.cos(a)*.86, np.sin(a)*.76-.02, -.20+dz), P3(np.cos(a)*(1.42+r.uniform(0, .30)), np.sin(a)*(1.34+r.uniform(0, .30)), -.62+dz), .24, .01) for dz in (0, -.24) for a in np.arange(-.6, 3.8, .36)+dz], k=.12)), ('bone', sym(curve([(.52, -.42, .72), (.62, -.70, .92), (.56, -1.02, .96)], .09, .01, 6)))]
    return G
def h_cotorra(f):
    sk = U(ell((0, .04, -.05), (.92, .94, .94)), sym(ell((.50, .08, .42), (.42, .42, .36))), ell((0, -.52, .05), (.62, .5, .62)), k=.22); bk = U(curve([(0, .20, .60), (0, .24, 1.10), (0, -.06, 1.46), (0, -.56, 1.40)], .42, .03, 12), k=.1); lo = curve([(0, -.38, .60), (0, -.50, .92), (0, -.46, 1.12)], .24, .06, 8)
    e, p = eye((.62, .20, .66), (.30, .29, .16), (-.05, .78, .10), .42, .16); G = [('paint', S(sk, sym(ell((.62, .20, .70), (.34, .33, .16), (-.05, .78, .1))), k=.05)), ('bone', S(bk, lo, k=.03)), ('dark', U(off(lo, .0), sym(ell((.17, .36, .92), (.05, .045, .10))))), ('eye', e), ('pupil', p), ('dark' if f == 1 else 'acc', brow((.60, .54, .62), .40, (-.05, .74, .36), .12+.02*f))]
    n = [3, 5, 7][f-1]; h = [.62, 1.05, 1.5][f-1]; G += [('hot' if f > 1 else 'acc', U(*[curve([(0, .80-.09*i, .42-.24*i), (0, .92+h*.62-.12*i, .30-.36*i), (0, .92+h*(1.0-.06*i), -.10-.50*i)], .17, .012, 6) for i in range(n)], k=.06))]
    if f > 1: G += [('acc', sym(U(*[ell((.80, -.05-.22*i, -.10-.10*i), (.20, .30, .10), (.4, .3, -.4)) for i in range(3)], k=.03)))]
    if f == 3: G += [('chrome', sym(U(*[tor((.94, .02, -.12), .11, .026, 'x')])), ), ('hot', sym(U(*[curve([(.30, .72, .10-.2*i), (.52+.08*i, 1.36, -.1-.3*i), (.66+.10*i, 1.80, -.55-.35*i)], .12, .01, 6) for i in range(3)], k=.05)))]
    return G
def h_senglar(f):
    sk = U(ell((0, .05, -.15), (.96, .92, .86)), cap((0, -.12, .25), (0, -.26, 1.15), .66, .40), sym(ell((.55, -.30, .25), (.42, .42, .55))), k=.30); dk = cyl((0, -.27, 1.50), .43, .13, 'z', .08); ear = lambda q, dz: ell((.86, .82, -.22+dz), (.28*q, .52*q, .15*q), (-.3, .3, -.75))
    G = [('paint', U(sk, sym(S(ear(1, 0), ear(.76, .10), k=.04)), k=.08)), ('hot', S(U(dk, cap((0, -.26, 1.2), (0, -.27, 1.48), .40, .43), k=.05), sym(ell((.16, -.26, 1.64), (.085, .13, .10))), k=.03)), ('dark', U(sym(ell((.16, -.26, 1.58), (.09, .14, .05))), sym(ear(.72, .08))))]
    e, p = eye((.52, .22, .66), (.26, .15+.015*f, .15), (-.25, .52, .42), .26, .15); G += [('eye', e), ('pupil', p), ('dark', brow((.52, .45, .62), .34, (-.25, .5, .50), .15+.02*f))]; q = [.75, 1.05, 1.42][f-1]
    G += [('bone', sym(curve([(.40, -.52, .95), (.62, -.62, 1.22), (.80, -.62+.42*q, 1.36), (.72, -.62+1.0*q, 1.16)], .13+.025*f, .012, 10)))]; r = np.random.default_rng(4); n = [9, 14, 20][f-1]
    G += [('hot' if f > 1 else 'dark', U(*[cap(P3(r.uniform(-.13, .13), .80-.02*i, .42-.10*i), P3(r.uniform(-.24, .24), .80+[.45, .8, 1.1][f-1]*r.uniform(.7, 1.1), .16-.12*i), .13, .012) for i in range(n)], k=.05))]
    if f == 3: G += [('bone', sym(curve([(.44, -.48, .62), (.86, -.56, .85), (1.10, -.10, .92), (1.02, .30, .72)], .13, .012, 9))), ('chrome', tor((0, -.52, 1.60), .20, .045, 'z')), ('acc', sym(curve([(.98, .28, .30), (1.05, -.02, .32), (.98, -.30, .20)], .05, .02, 6)))]
    return G
def h_tauro(f):
    sk = U(ell((0, .02, -.15), (.90, .72, 1.05)), cap((0, .10, .3), (0, .20, 1.45), .62, .20), k=.35); mouth = ext([(-1.2, -.32), (-1.2, -.60), (.4, -.62), (1.25, -.22), (1.18, -.10), (.3, -.36)], 'x', 0, 2, .03); mouth = lambda x, y, z: np.maximum(pol2(np.array([(-.2, -.34), (.0, -.74), (.75, -.60), (1.34, -.10), (1.26, -.02), (.62, -.24)]))(z, y), np.abs(x)-1)*.9
    body = S(sk, mouth, k=.05); jaw = I(ell((0, -.58, .22), (.64, .22, .78), (-.18, 0, 0)), lambda x, y, z: y+.36+0*x); G = [('paint', body), ('white', U(I(off(sk, .012), lambda x, y, z: y+.20-.16*z+.0*x, k=.04) if 0 else jaw, k=.02)), ('hot', I(off(sk, -.10), off(mouth, .04)))]
    T = []; n = 7
    for i in range(n): a = i/(n-1); z = 1.16-.98*a; x = .16+.52*a**.65; y = -.02-.20*a**.8+.02; T += [cap((x, y, z), (x*.94, y-.22-.03*f, z+.02), .070, .004)]; T += [cap((x*.86, y-.52+.10*(1-a), z*.86), (x*.84, y-.32+.10*(1-a), z*.88), .055, .004)] if i > 1 else []
    G += [('bone', sym(U(*T)))]; e, p = eye((.55, .30, .66), (.25, .12+.015*f, .14), (-.25, .72, .36), .30, .14); G += [('eye', e), ('pupil', p), ('dark' if f == 1 else 'acc', brow((.53, .47, .62), .32, (-.25, .70, .42), .09+.02*f)), ('dark', sym(U(*[curve([(.80, .30, -.12-.17*i), (.90, .0, -.20-.17*i), (.78, -.30, -.18-.17*i)], .035, .02, 5) for i in range(3)])))]
    fn = [(-.95, .55), (-.62, 1.05+.25*f), (-.95-.12*f, 1.35+.32*f), (-1.20, .42)]; G += [('paint' if f < 3 else 'acc', ext(fn, 'x', 0, .07, .03))]
    if f > 1: G += [('hot', sym(U(*[curve([(.52+.05*i, .52-.10*i, .10-.25*i), (.70+.05*i, .42-.12*i, -.1-.25*i), (.80+.03*i, .30-.12*i, -.32-.25*i)], .035, .01, 5) for i in range(2)])))]
    if f == 3: G += [('bone', U(sym(curve([(.40, .42, .62), (.62, .86, .42), (.70, 1.18, -.02)], .13, .012, 8)), curve([(0, .34, 1.20), (0, .66, 1.30), (0, .92, 1.18)], .12, .012, 7)))]
    return G
def h_ratpenat(f):
    sk = U(ell((0, 0, -.05), (.86, .80, .82)), ell((0, -.20, .58), (.44, .34, .38)), sym(ell((.42, -.22, .30), (.40, .34, .42))), k=.24); h = [1.1, 1.5, 1.9][f-1]; ear = lambda q, dz: S(ell((.62+h*.12, .46+h*.55, -.12+dz), (.44*q, h*q*.92, .20*q), (-.12, .30, -.30)), lambda x, y, z: .2-0*x-1e3+0*y)
    ear = lambda q, dz: tear((.54, .42, -.10), (.95+h*.22, .55+h*1.0, -.30), .52, q, dz); G = [('paint', U(sk, sym(S(ear(1, 0), ear(.76, .16), k=.04)), k=.08)), ('hot', sym(S(ear(.82, .07), *[(lambda i: lambda x, y, z: np.abs(y-.7-h*.26*i)-.035)(i) for i in range(1, 4)], k=.02)))]
    e, p = eye((.42, .10, .68), (.33, .14+.015*f, .15), (-.10, .48, .50), .22, .15); G += [('eye', e), ('pupil', p), ('dark' if f == 1 else 'acc', brow((.40, .32, .66), .38, (-.10, .46, .56), .09+.02*f)), ('dark', U(sym(ell((.10, -.06, .95), (.10, .15, .06), (0, .2, -.4))), ell((0, -.40, .84), (.24, .06, .10)))), ('bone', sym(U(cap((.15, -.36, .90), (.16, -.72-.12*f, .92), .065+.01*f, .005), cap((.28, -.36, .80), (.29, -.56, .80), .045, .005))))]
    if f == 3: r = np.random.default_rng(6); G += [('acc', U(*[cap(P3(np.cos(a)*.62, np.sin(a)*.55-.15, -.35), P3(np.cos(a)*(1.10+r.uniform(0, .25)), np.sin(a)*(1.0+r.uniform(0, .25))-.18, -.80), .24, .01) for a in np.arange(-.9, 4.1, .42)], k=.10)), ('bone', sym(curve([(.50, -.28, .62), (.74, -.40, .92), (.80, -.16, 1.18)], .085, .008, 7)))]
    return G
def h_drac(f):
    q = 1+.0*f; sk = U(ell((0, .05, -.10), (.86, .70, .92)), cap((0, -.04, .3), (0, -.10, 1.28), .56, .34), sym(ell((.22, .10, 1.42), (.18, .14, .20))), sym(ell((.56, .26, .30), (.32, .28, .42))), k=.24); mouth = lambda x, y, z: np.maximum(pol2(np.array([(.25, -.26), (.35, -.50), (1.1, -.42), (1.75, -.32), (1.75, -.24), (1.0, -.25)]))(z, y), np.abs(x)-1)*.9
    jaw = U(cap((0, -.42, .15), (0, -.50, 1.16), .44, .24), k=.05); up = S(sk, mouth, k=.03); G = [('paint', U(up, S(jaw, lambda x, y, z: -(y+.40+.07*z), k=.03))), ('hot', U(cap((0, -.36, .3), (0, -.40, 1.05), .30, .15), sym(ell((.21, .18, 1.52), (.07, .06, .08)))))]
    e, p = eye((.56, .26, .62), (.28, .15+.015*f, .16), (-.12, .74, .38), .20, .16); G += [('eye', e), ('pupil', p), ('dark' if f == 1 else 'acc', brow((.55, .46, .58), .38, (-.12, .72, .44), .11+.025*f))]
    G += [('bone', sym(U(*[cap((.42-.040*i, -.27, .62+.18*i), (.43-.040*i, -.46-(.16*f if i == 4 else .04*f), .64+.18*i), .060+(.02 if i == 4 else 0), .004) for i in range(5)])))]; h = [.55, 1.15, 1.8][f-1]
    G += [('bone', sym(curve([(.44, .52, -.15), (.58, .72+.25*h, -.55), (.66+.10*h, .86+.62*h, -.80-.30*h), (.60+.05*h, .92+.95*h, -.90-.25*h)], .17+.035*f, .012, 12))), ('hot', spikes([(0, .30, 1.1), (0, .62, .4), (0, .72, -.2), (0, .5, -.9)], 5+f, .30+.18*f, .11+.02*f, -.7))]
    if f > 1: G += [('acc', sym(U(*[ell((.86, -.05-.02*i, -.12-.24*i), (.10, .42-.06*i, .16), (.4, .3, -.35)) for i in range(2+f)], k=.03)))]
    if f == 3: G += [('bone', sym(U(curve([(.60, -.35, .15), (.98, -.40, .05), (1.20, -.15, -.30)], .13, .01, 7), curve([(.72, .12, .02), (1.10, .24, -.15), (1.28, .62, -.55)], .12, .01, 7)))), ('hot', sym(curve([(.30, -.62, .95), (.36, -.95, .98), (.26, -1.30, .80)], .07, .01, 7)))]
    return G
def h_gavina(f):      # gaviota del puerto: pico amarillo con la mancha roja, pescado robado y bicornio de almirante
    sk = U(ell((0, .04, -.05), (.90, .90, .96)), sym(ell((.42, -.12, .36), (.44, .42, .42))), ell((0, -.50, .02), (.60, .5, .60)), k=.24); up = curve([(0, .02, .60), (0, .06, 1.10), (0, .02, 1.50), (0, -.16, 1.74), (0, -.44, 1.70)], .33, .05, 14); lo = curve([(0, -.30, .60), (0, -.38, 1.05), (0, -.36, 1.46)], .21, .06, 9)
    e, p = eye((.58, .22, .64), (.30, .22, .16), (-.10, .74, .24), .30, .16); G = [('paint', S(sk, sym(ell((.58, .22, .68), (.33, .25, .16), (-.10, .74, .24))), k=.05)), ('acc', U(up, lo, k=.02)), ('red', sym(ell((.10, -.40, 1.32), (.10, .09, .13)))), ('dark', U(cap((0, -.17, .72), (0, -.16, 1.52), .20, .05), sym(ell((.22, .16, 1.02), (.05, .04, .11))), brow((.56, .48, .62), .40, (-.10, .72, .42), .11+.02*f))), ('eye', e), ('pupil', p)]
    if f == 2: G += [('chrome', U(ell((.05, -.20, 1.34), (.74, .20, .15), (0, 0, .10)), cap((-.62, -.26, 1.34), (-1.02, -.02, 1.34), .06, .13), cap((-.62, -.26, 1.34), (-.98, -.56, 1.34), .06, .13), k=.05)), ('pupil', ell((.52, -.10, 1.47), (.06, .06, .05))), ('dark', U(*[curve([(0, .80-.06*i, .30-.26*i), (0, 1.14-.05*i, .02-.30*i), (0, 1.22-.10*i, -.34-.32*i)], .12, .012, 6) for i in range(3)], k=.05))]
    if f == 3: hat = ext([(-1.50, .66), (-.80, .74), (0, .62), (.80, .74), (1.50, .66), (1.16, 1.10), (.62, 1.62), (0, 1.80), (-.62, 1.62), (-1.16, 1.10)], 'z', -.12, .34, .12); G += [('dark', hat), ('acc', U(I(off(hat, .02), lambda x, y, z: np.abs(y-.84-.0*x)-.065), ell((0, 1.22, .24), (.24, .24, .08)), sym(ell((1.40, .72, -.12), (.16, .14, .26))))), ('hot', U(ell((0, 1.22, .31), (.13, .13, .06)), curve([(0, 1.70, -.12), (.10, 2.15, -.30), (.34, 2.36, -.62)], .15, .03, 8), k=.03))]
    return G
def h_colom(f):      # la paloma de Plaça Catalunya: ojos de susto, cuello tornasol y gafas de aviador
    sk = U(ell((0, .06, -.05), (.84, .92, .90)), sym(ell((.40, -.08, .34), (.42, .44, .40))), ell((0, -.56, .0), (.64, .5, .64)), k=.24); bk = U(curve([(0, -.02, .64), (0, -.05, 1.02), (0, -.16, 1.27), (0, -.34, 1.33)], .20, .03, 10), curve([(0, -.24, .60), (0, -.31, .96), (0, -.34, 1.16)], .14, .04, 8), k=.02)
    e, p = eye((.58, .22, .58), (.31, .31, .16), (-.05, .84, .05), .30, .16); fe = lambda o, y, q: U(*[cap(P3(np.cos(a)*.60, y, np.sin(a)*.58), P3(np.cos(a)*.88, y-.46*q, np.sin(a)*.84), .19, .03) for a in np.arange(o, 6.28+o, .52)], k=.02)
    G = [('paint', S(sk, sym(ell((.58, .22, .62), (.34, .34, .16), (-.05, .84, .05))), k=.05)), ('dark', bk), ('white', sym(ell((.10, .09, .84), (.14, .11, .17)))), ('eye', e), ('pupil', p), ('acc', fe(0, -.40, 1)), ('hot', fe(.26, -.62, 1.05)), ('dark', brow((.56, .56, .54), .34, (-.05, .80, .30), .08+.02*f))]
    if f > 1: G += [('chrome', sym(tor((0, 0, 0), .40, .075, 'z') if 0 else mov(tor((0, 0, 0), .40, .07, 'z'), (.58, .24, .66), (-.05, .84, .05)))), ('dark', S(tor((0, .24, -.05), .96, .09, 'y'), box((0, .24, .9), (.72, .4, .55), .05)))]
    if f == 3: G += [('hot', U(*[curve([(0, .80-.08*i, .34-.24*i), (0, 1.10-.04*i, .16-.34*i), (.0, 1.62-.10*i, -.30-.44*i)], .18, .012, 7) for i in range(4)], k=.05)), ('acc', sym(U(*[curve([(.26, .78-.06*i, .10-.22*i), (.44, 1.06, -.06-.3*i), (.56, 1.34-.06*i, -.42-.36*i)], .12, .01, 6) for i in range(3)], k=.05))), ('chrome', U(*[tor((np.cos(a)*.86, -.98, np.sin(a)*.82), .13, .045, 'y' if i % 2 else 'x') for i, a in enumerate(np.arange(0, 6.28, .27))]))]
    return G
def h_rata(f):       # rata de alcantarilla: hocico largo, dientes de pala, orejas mordidas y corona de tuberías
    sk = U(ell((0, .04, -.15), (.84, .80, .86)), cap((0, -.10, .22), (0, -.26, 1.28), .60, .21), sym(ell((.46, -.26, .28), (.40, .36, .46))), k=.28); R = (-.12, .38, -.45); ear = ell((.84, .78, -.26), (.54, .58, .15), R); inn = ell((.87, .79, -.12), (.40, .44, .12), R); bite = ell((1.30, 1.16, -.3), (.20, .22, .5))
    G = [('paint', U(sk, sym(S(ear, inn, bite if f > 1 else ell((9, 9, 9), (.1, .1, .1)), k=.03)), k=.08)), ('hot', U(sym(S(I(off(ear, -.03), off(inn, .03)), bite, k=.02)), ell((0, -.18, 1.48), (.18, .15, .14))))]
    e, p = eye((.42, .22, .60), (.23, .22+.01*f, .15), (-.18, .48, .22), .26, .15); G += [('eye', e), ('pupil', p), ('dark', U(brow((.42, .46, .54), .30, (-.18, .46, .40), .10+.02*f), sym(U(*[curve([(.20, -.24+.07*i, 1.26), (.66, -.20+.20*i, 1.22), (1.16, -.34+.36*i, .92)], .020, .006, 6) for i in range(3)])), cap((0, -.50, 1.02), (0, -.46, 1.24), .10, .08))), ('bone', sym(box((.088, -.60-.05*f, 1.27), (.080, .19+.05*f, .045), .035, (.10, 0, 0))))]
    if f > 1: r = np.random.default_rng(6); G += [('dark', U(*[cap(P3(r.uniform(-.14, .14), .74-.03*i, .38-.13*i), P3(r.uniform(-.28, .28), 1.12-.02*i+r.uniform(0, .18), .10-.17*i), .14, .012) for i in range(9)], k=.05)), ('chrome', sym(tor((1.16, .46, -.18), .13, .035, 'x')))]
    if f == 3: G += [('acc', U(S(cyl((0, 1.02, -.18), .60, .13, 'y', .03), cyl((0, 1.02, -.18), .48, .5, 'y', .02)), *[cap(P3(np.cos(a)*.54, 1.08, -.18+np.sin(a)*.54), P3(np.cos(a)*.66, 1.58, -.18+np.sin(a)*.66), .11, .09) for a in np.arange(0, 6.2, 1.047)], k=.03)), ('eye', U(*[ell(P3(np.cos(a)*.67, 1.68, -.18+np.sin(a)*.67), (.11, .11, .11)) for a in np.arange(0, 6.2, 1.047)]))]
    return G
def h_goril(f):      # gorila blanco: cresta, arco de las cejas enorme, cascos de música y cristales de hielo
    sk = U(ell((0, .16, -.22), (1.0, .98, .90)), ell((0, .84, -.34), (.54, .46, .62)), sym(ell((.72, -.24, -.10), (.44, .58, .50))), sym(ell((.62, .34, .30), (.34, .26, .34))), k=.30); face = U(ell((0, .04, .46), (.66, .46, .36)), ell((0, -.46, .60), (.62, .44, .52)), ell((0, -.12, .88), (.34, .19, .20)), sym(cap((.08, .34, .74), (.62, .24, .56), .20, .13)), k=.13)
    face = S(face, sym(curve([(0, -.58, 1.12), (.28, -.60, 1.02), (.52, -.44, .80)], .050, .03, 6)), sym(ell((.15, -.15, 1.08), (.095, .075, .10))), k=.03); e, p = eye((.32, .10, .76), (.18, .13, .10), (-.05, .30, .22), .30, .10)
    G = [('paint', sk), ('acc', U(face, sym(ell((1.0, .06, -.16), (.13, .22, .18))), k=.02)), ('eye', e), ('pupil', p), ('dark', U(sym(ell((.15, -.15, 1.01), (.09, .07, .08))), brow((.36, .34, .84), .30, (-.05, .30, .34), .07+.02*f))), ('bone', sym(U(cap((.24, -.62, 1.02), (.25, -.46+.02*f, 1.14), .070+.01*f, .008), cap((.40, -.50, .92), (.41, -.74-.06*f, 1.00), .070+.012*f, .008))))]
    if f > 1: G += [('hot', sym(cyl((1.10, .06, -.16), .37, .15, 'x', .07))), ('chrome', U(sym(cyl((1.24, .06, -.16), .22, .04, 'x', .02)), curve([(-1.10, .20, -.20), (-1.02, .90, -.24), (-.52, 1.32, -.28), (0, 1.43, -.30), (.52, 1.32, -.28), (1.02, .90, -.24), (1.10, .20, -.20)], .085, .085, 20)))]
    if f == 3: r = np.random.default_rng(9); G += [('hot', U(*[cap(P3(x, .98+.18*(1-abs(x)), -.30-.10*j), P3(x*1.9, 1.72+.5*(1-abs(x))+r.uniform(-.1, .2), -.52-.24*j), .17, .02) for j in range(3) for x in (-.56, -.28, 0, .28, .56)], k=.02)), ('chrome', tor((0, -.92, -.05), .82, .10, 'y'))]
    return G
def h_fenix(f):      # el fénix: pico de rapaz y una cresta de fuego que crece con cada forma
    sk = U(ell((0, .04, -.05), (.86, .88, .96)), sym(ell((.44, -.06, .36), (.42, .42, .42))), ell((0, -.50, .02), (.58, .5, .60)), k=.24); up = curve([(0, .06, .60), (0, .12, 1.08), (0, .02, 1.44), (0, -.36, 1.54)], .34, .02, 14); lo = curve([(0, -.28, .58), (0, -.38, .98), (0, -.38, 1.24)], .20, .05, 8)
    e, p = eye((.56, .16, .66), (.31, .17+.01*f, .16), (-.05, .70, .42), .18, .16); r = np.random.default_rng(12); q = [.62, .95, 1.35][f-1]
    fl = lambda n, w, l, y0: U(*[curve([P3(x*.5, y0-.30*abs(x)-.07*i, .30-.22*i), P3(x*.9, y0+.36*l-.05*i, .08-.34*i), P3(x*1.1+.08*(-1)**i, y0+(1.0-.35*abs(x)-.09*i)*l, -.34-.40*i)], w, .010, 8) for i in range(n) for x in (-.62, 0, .62)], k=.05)
    G = [('paint', S(sk, sym(ell((.56, .16, .70), (.34, .24, .16), (-.05, .70, .42))), k=.05)), ('bone', S(up, lo, k=.02)), ('dark', U(lo, sym(ell((.15, .20, .98), (.05, .04, .10))))), ('eye', e), ('pupil', p), ('acc', U(brow((.56, .42, .62), .42, (-.05, .68, .50), .13+.02*f), fl(3, .17, q*.72, .74), sym(U(*[curve([(.62, -.10-.16*i, .10), (1.00, -.02-.22*i, -.20), (1.34+.12*f, .10-.26*i, -.62)], .13, .01, 6) for i in range(1+f)], k=.03)), k=.02)), ('hot', fl(4, .15, q*1.12, .82))]
    if f == 3: G += [('chrome', U(tor((0, -.86, 0), .66, .09, 'y'), *[cap(P3(np.cos(a)*.68, -.86, np.sin(a)*.68), P3(np.cos(a)*.98, -1.06, np.sin(a)*.98), .08, .01) for a in np.arange(0, 6.2, .628)]))]
    return G
HEAD = dict(colom=h_colom, rata=h_rata, goril=h_goril, fenix=h_fenix, gavina=h_gavina, gat=h_gat, cotorra=h_cotorra, senglar=h_senglar, tauro=h_tauro, ratpenat=h_ratpenat, drac=h_drac)
# ---------- chasis ----------
SP = dict(     # r,w rueda · fz,rz ejes · dw,dt,dy plataforma · T parte alta de la dirección · bw manillar
  gat=dict(r=.145, w=.040, fz=.62, rz=-.58, dw=.105, dt=.040, T=(1.10, .40), bw=.29, head=(.80, .115), fork=0, tail=(0, .80, .045)),
  cotorra=dict(r=.110, w=.030, fz=.55, rz=-.52, dw=.100, dt=.024, T=(1.02, .40), bw=.33, head=(.72, .105), fork=0, tail=(4, .62, .05)),
  gavina=dict(r=.145, w=.044, fz=.62, rz=-.58, dw=.115, dt=.040, T=(1.09, .39), bw=.32, head=(.78, .116), fork=1, tail=(4, .50, .062)),
  senglar=dict(r=.190, w=.066, fz=.70, rz=-.64, dw=.130, dt=.050, T=(1.12, .42), bw=.38, head=(.82, .130), fork=1, tail=(2, .46, .032)),
  tauro=dict(r=.150, w=.046, fz=.60, rz=-.62, dw=.140, dt=.050, T=(1.08, .36), bw=.32, head=(.74, .140), fork=2, tail=(3, .74, .075)),
  ratpenat=dict(r=.165, w=.054, fz=.70, rz=-.66, dw=.115, dt=.046, T=(1.03, .36), bw=.31, head=(.78, .115), fork=1, tail=(1, .62, .034)),
  colom=dict(r=.120, w=.034, fz=.56, rz=-.53, dw=.100, dt=.028, T=(1.04, .40), bw=.30, head=(.74, .104), fork=0, tail=(4, .46, .055)),
  rata=dict(r=.130, w=.038, fz=.60, rz=-.56, dw=.105, dt=.034, T=(1.06, .40), bw=.31, head=(.76, .112), fork=0, tail=(0, .95, .030)),
  goril=dict(r=.200, w=.072, fz=.72, rz=-.66, dw=.140, dt=.056, T=(1.14, .42), bw=.39, head=(.84, .140), fork=1, tail=(2, .22, .040)),
  fenix=dict(r=.175, w=.054, fz=.72, rz=-.68, dw=.125, dt=.048, T=(1.10, .39), bw=.34, head=(.80, .125), fork=2, tail=(4, 1.15, .075)),
  drac=dict(r=.180, w=.062, fz=.72, rz=-.68, dw=.135, dt=.052, T=(1.12, .40), bw=.35, head=(.80, .140), fork=1, tail=(1, 1.05, .080)))
ss = lambda t: np.clip(t, 0, 1)**2*(3-2*np.clip(t, 0, 1))
def scooter(id, f):
    s = dict(SP[id]); g = f-1; r = s['r']*(1+.06*g); w = s['w']*(1+.16*g); dw = s['dw']*(1+.10*g); dt = s['dt']*(1+.10*g); fz, rz = s['fz']+.02*g, s['rz']-.03*g; dy = max(r*.98, .135) if id != 'cotorra' else .125; A = P3(0, r, fz); T = P3(0, s['T'][0]+.02*g, s['T'][1]-.01*g); u = (T-A)/np.linalg.norm(T-A); at = lambda y: A+u*(y-A[1])/u[1]; z0, z1 = rz+r+.045, fz-r-.085
    B, D = [], []; zc, hl = (z0+z1)/2, (z1-z0)/2
    wf = lambda z: dw*(1-.26*ss((z-z1+.20)/.22)-.24*ss((z0+.14-z)/.16)); cy = lambda z: dy+.030*ss((z-z1+.12)/.14)+.016*ss((z0+.10-z)/.12)
    def dk(x, y, z, e=0, rd=.022): yy = y-cy(z); a = np.abs(x)-wf(z)-e+rd+np.clip(-yy, 0, 1)*.55; b = np.abs(yy)-dt-e+rd; c = np.abs(z-zc)-hl-e+rd; return (L2(np.maximum(a, 0), np.maximum(b, 0), np.maximum(c, 0))+np.minimum(np.maximum(a, np.maximum(b, c)), 0)-rd)*.9
    N0, N1 = (0, dy+.01, z1-.05), at(r*2+.13); neck = curve([N0, (0, dy+.045, z1+.045), (0, (dy+N1[1])/2+.05, (z1+N1[2])/2+.055), tuple(N1)], .052*(1+.12*g), .038, 10); arm = sym(cap((dw*.52, dy, z0+.03), (w+.020, r, rz), .024, .020)); fr = fend((0, r, rz), r+.034, w+.014, 38, 158, .010); fj = curve([(0, dy+dt*.6, z0+.05), (0, r+r*.62+.03, rz+r*.92), (0, r+(r+.03)*.93, rz+r*.42)], .036, .022, 7)
    body = U(lambda x, y, z: dk(x, y, z), neck, k=.05); body = U(body, U(fr, fj, k=.03), arm, k=.022); strip = lambda x, y, z: np.maximum(np.abs(y-cy(z)-dt*.12)-.009, np.abs(z-zc)-hl*.80); body = S(body, I(strip, lambda x, y, z: -dk(x, y, z)-.010), k=.004)
    tread = box((0, 0, zc), (.5, .5, hl*.86), .02); B += [('paint', S(body, lambda x, y, z: np.maximum(np.maximum(np.abs(x)-wf(z)+.017, dy+dt*.35-y+0*z), np.abs(z-zc)-hl*.86)+0, k=.005)), ('dark', I(lambda x, y, z: dk(x, y, z, -.005), tread, lambda x, y, z: np.abs(x)-wf(z)+.019, lambda x, y, z: dy-y)), ('hot', I(lambda x, y, z: dk(x, y, z, -.004), strip))]
    B += [('acc', U(*[I(lambda x, y, z: dk(x, y, z, .0005), (lambda c: lambda x, y, z: np.maximum(np.maximum(np.abs((z-c)-np.abs(x)*.75)-.013, np.abs(x)-wf(z)+.034), dy-y))(zc-hl*.42+.13*i)) for i in range(4)])), ('dark', sym(U(cyl((w+.030, r, rz), .026, .010, 'x', .004), *[box((dw*.80, dy-dt-.006, zc-hl*.5+hl*i), (.018, .008, .05), .004) for i in range(2)])))]
    tl = (0, r+(r+.034)*np.sin(np.radians(148)), rz+(r+.034)*np.cos(np.radians(148))); B += [('red', box(tuple(P3(*tl)+P3(0, .012, -.008)), (w*.95, .012, .014), .008, (.9, 0, 0)))]
    # dirección: horquilla, mástil, manillar y cabeza
    cr = at(r*2+.055); hx = w+.026; st = cap(tuple(at(r*2+.10)), tuple(T), .030+.003*g, .022+.002*g)
    if s['fork'] < 2:
        lk = .013 if s['fork'] == 0 else .019; D += [('paint', U(sym(cap((hx, cr[1], cr[2]), (hx, r+.004, fz), lk+.010, lk+.004)), box(tuple(cr), (hx+.012, .022, .032), .014, (.25, 0, 0)), k=.016)), ('dark', sym(cyl((hx+.012, r, fz), .024, .008, 'x', .004)))]
        if s['fork']: sp = [A+u*(r+.02+.019*i)+P3(hx+.031, 0, 0) for i in range(9)]; D += [('hot', sym(U(*[tor(tuple(q), .017, .0052, 'y') for q in sp]))), ('chrome', sym(cap(tuple(A+P3(hx+.031, .02, 0)), tuple(sp[-1]), .009)))]
    else:
        X = .20+.02*g; D += [('paint', U(sym(cap((.02, cr[1]-.02, cr[2]+.01), (X-w-.012, r+.02, fz), .034, .022)), sym(fend((X, r, fz), r+.030, w+.012, 30, 150, .010)), sym(cap((X-w-.012, r, fz), (X-w-.012, r*2+.045, fz), .014)), k=.022)), ('chrome', sym(cap((.03, cr[1]+.05, cr[2]), (X-w-.02, r+.075, fz), .010))), ('hot', sym(U(*[tor(tuple(P3(.06, cr[1]+.025, cr[2])+(P3(X-w-.05, r+.085, fz)-P3(.06, cr[1]+.025, cr[2]))*i/6), .018, .005, 'x') for i in range(7)])))]
    if s['fork'] < 2: D += [('acc' if f > 1 else 'paint', U(fend((0, r, fz), r+.030, w+.010, 48, 150, .008), k=.01))]
    bw = s['bw']; Ty, Tz = T[1], T[2]; hy = Ty+.075; D += [('paint', S(st, box(tuple(at(.98)), (.2, .006, .2), .002), k=.004)), ('chrome', cap(tuple(at(Ty-.14)), (0, Ty+.02, Tz), .0235)), ('dark', box((0, Ty-.11, Tz+.03), (.034, .020, .036), .010, (-.25, 0, 0)))]
    if id == 'cotorra': D += [('acc', U(curve([(-bw, hy, Tz-.03), (-.18, hy+.005, Tz-.005), (0, hy+.005, Tz), (.18, hy+.005, Tz-.005), (bw, hy, Tz-.03)], .0155, .0155, 14), sym(curve([(.0, Ty-.20, Tz+.045), (.10, Ty-.08, Tz+.02), (.215, hy, Tz-.004)], .0145, .0145, 8)), k=.012))]
    else: D += [('dark', U(curve([(-bw, hy-.004, Tz-.05), (-bw*.55, hy+.004, Tz-.01), (0, Ty, Tz), (bw*.55, hy+.004, Tz-.01), (bw, hy-.004, Tz-.05)], .0155, .0155, 16), *([cap((-bw*.5, hy+.052, Tz-.004), (bw*.5, hy+.052, Tz-.004), .010), sym(cap((bw*.5, hy+.052, Tz-.004), (bw*.62, hy, Tz-.016), .010))] if s['fork'] == 1 else []), k=.014))]
    gy, gz = hy-.004, Tz-.05; dirg = P3(bw*.45, -.008, -.04)/np.linalg.norm(P3(bw*.45, -.008, -.04)); g0, g1 = P3(bw-.115, gy+.004, gz+.026), P3(bw+.006, gy, gz-.002); D += [('hot' if f > 1 else 'acc', sym(U(*[cap(tuple(g0+(g1-g0)*i/7), tuple(g0+(g1-g0)*(i+.62)/7), .0235) for i in range(7)], cap(tuple(g0), tuple(g1), .021), k=.004))), ('dark', sym(U(cap(tuple(g1), tuple(g1+dirg*.012), .028), curve([tuple(g0+P3(-.02, 0, .01)), tuple(g0+P3(.01, -.012, .055)), tuple(g1+P3(-.02, -.018, .058))], .008, .006, 6)))), ('dark', box((0, Ty+.045, Tz-.012), (.050, .034, .012), .010, (-.75, 0, 0))), ('eye', box((0, Ty+.0535, Tz-.0205), (.040, .025, .006), .004, (-.75, 0, 0)))]
    D += [('dark', sym(curve([(.05, hy-.01, Tz+.03), (.075, Ty-.10, Tz+.10), (.035, Ty-.35, at(Ty-.35)[2]+.05), (.028, r*2+.10, cr[2]+.05)], .0052, .0052, 10)))]
    hyy, hs = s['head']; hs = hs*(1+.16*g); hp = at(hyy); hp = (0, hyy, hp[2]+hs*.62+.02); D += [(m_, pl(q, hp, (.10, 0, 0), hs)) for m_, q in HEAD[id](f)]; D += [('dark', cap((0, hyy, hp[2]-hs*.5), tuple(at(hyy)), .045, .038))]
    # detalles propios de cada tipo
    n = f; X = []
    if id == 'gat' and f > 1: B += [('acc', sym(U(*[I(lambda x, y, z: dk(x, y, z, .002), (lambda c: lambda x, y, z: np.maximum(np.abs(z-c+(y-dy)*.8)-.014, .012-(y-dy)-.06+0*x))(zc-hl*.7+.10*i)) for i in range(int(hl*2/.10))])))]
    if id == 'gat' and f == 3: B += [('paint', sym(U(*[ell((dw*.95+.020*i, dy-dt*.4, z1-.03+.0*i), (.030, .028, .05)) for i in range(1)], k=.02))), ('bone', sym(U(*[curve([(dw*.55+.032*i, dy-.01, z1+.015), (dw*.60+.036*i, dy-.01, z1+.075), (dw*.62+.036*i, dy-.055, z1+.105)], .015, .003, 6) for i in range(3)])))]
    if id == 'cotorra': B += [('chrome', sym(U(cyl((w+.075, r, rz), .018, .040, 'x', .006)))), ('acc', sym(U(*[ell((dw*1.02, dy+.012, zc-.02-.10*i), (.012+.012*g, .022+.010*g, .085), (.25, -.35, 0)) for i in range(2+g)], k=.01)))]; D += [('chrome', sym(cyl((w+.070, r, fz), .018, .040, 'x', .006)))]
    if id == 'senglar':
        rr = np.random.default_rng(3); B += [('dark', sym(U(cap((dw+.030, dy-.03, z0+.02), (dw+.030, dy-.03, z1-.05), .013), cap((dw+.030, dy-.03, z1-.05), (dw*.55, dy, z1+.02), .013), cap((dw+.030, dy-.03, z0+.02), (dw*.55, dy, z0-.02), .013), k=.01)))]
        if f > 1: B += [('hot', U(*[cap(p, p+P3(p[0]*.8, .10+.04*f, -.09), .024, .003) for p in [P3(rr.uniform(-w, w), r+(r+.030)*np.sin(a), rz+(r+.030)*np.cos(a)) for a in np.linspace(.75, 2.5, 12*g+4)]], k=.012))]
        if f == 3: B += [('bone', sym(U(*[curve([(dw+.03, dy, z), (dw+.10, dy+.03, z-.01), (dw+.13, dy+.12, z-.07)], .024, .003, 7) for z in (z1-.12, zc, z0+.10)])))]; D += [('dark', U(sym(curve([(.06, r*2+.03, fz+.06), (.13, r*2+.0, fz+.18), (.10, r*2+.20, fz+.19)], .014, .014, 8)), cap((-.10, r*2+.20, fz+.19), (.10, r*2+.20, fz+.19), .014), cap((-.12, r*2+.05, fz+.188), (.12, r*2+.05, fz+.188), .014))), ('eye', sym(cyl((.055, r*2+.125, fz+.20), .036, .014, 'z', .006)))]
    if id in ('gavina', 'colom', 'fenix'): B += [('acc', sym(U(cap((dw*.9, dy-.02, z1-.02), (dw+.075, dy-.05, z1+.03), .016, .013), *[cap((dw+.075, dy-.05, z1+.03), (dw+.085+.050*j, dy-.062, z1+.135-.015*abs(j)), .013, .009) for j in (-1, 0, 1)], ell((dw+.085, dy-.060, z1+.080), (.050, .007, .055)), k=.012)))]
    if id == 'tauro': B += [('white', I(lambda x, y, z: dk(x, y, z, .002), lambda x, y, z: y-dy+dt*.45+0*x)), ('paint' if f < 3 else 'acc', sym(ext([(dw*.8, zc+.12), (dw+.10+.05*g, zc-.06-.03*g), (dw+.085+.045*g, zc-.13-.04*g), (dw*.8, zc-.06)], 'y', dy-.004, .012+.002*g, .008)))]
    if id == 'tauro' and f > 1: B += [('hot', sym(U(*[I(lambda x, y, z: dk(x, y, z, .002), (lambda c: lambda x, y, z: np.maximum(np.abs(z-c-(y-dy)*.5)-.008, dy-dt*.2-y))(z1-.10-.045*i)) for i in range(4)])))]
    if id == 'ratpenat': B += [('acc', sym(U(ext([(dw*.9, z1-.02), (dw+.035, zc), (dw+.030, z0+.06), (dw*.8, z0+.02)], 'y', dy-dt*.45, .010, .005), k=.01))), ('chrome', sym(U(*[cyl((w+.010, r, z), r*.52, .006, 'x', .002) for z in (rz,)])))]
    if id == 'ratpenat' and f > 1: B += [('acc', U(ext([(-w-.10, rz-.02), (-w-.13, rz-.16), (0, rz-.10), (w+.13, rz-.16), (w+.10, rz-.02)], 'y', r*2+.115, .008, .005), sym(cap((w+.02, r*2-.01, rz+.02), (w+.05, r*2+.115, rz-.07), .012))))]
    if id == 'drac': B += [('hot', spikes([(0, r*2-.02, rz+.18), (0, r*2+.045, rz+.02), (0, r*1.8, rz-.14)], 3+f, .06+.035*g, .024, -.5)), ('acc', sym(U(*[ell((wf(P3(z))*1.0, dy+.004, z), (.013+.004*g, .032, .042), (.5, 0, 0)) for z in np.arange(z0+.05, z1-.02, .062)])))]
    if id == 'drac' and f == 3: B += [('paint', sym(U(*[U(curve([(dw*.9, dy, z), (dw+.09, dy+.04, z+.03), (dw+.12, dy-.05, z+.07)], .038, .026, 8), *[cap((dw+.12, dy-.06, z+.07), (dw+.135+.035*j, dy-.095, z+.13-.02*abs(j)), .017, .010) for j in (-1, 0, 1)], k=.02) for z in (z1-.12, z0+.06)]))), ('bone', sym(U(*[cap((dw+.135+.035*j, dy-.095, z+.13-.02*abs(j)), (dw+.140+.045*j, dy-.110, z+.175-.02*abs(j)), .012, .002) for z in (z1-.12, z0+.06) for j in (-1, 0, 1)])))]
    if f == 3 and id in ('ratpenat', 'drac', 'cotorra', 'gavina', 'fenix', 'goril'): B += [('chrome', sym(U(S(cyl((w+.055, r+.06, rz-.12), .030, .055, 'z', .006), cyl((w+.055, r+.06, rz-.16), .022, .06, 'z', .004))))), ('hot', sym(ell((w+.055, r+.06, rz-.14), (.018, .018, .02))))]
    # rueda
    kn = 13; an = lambda y, z: np.arctan2(y, z)
    ty = S(cyl((0, 0, 0), r, w, 'x', min(w*.75, .030)), cyl((0, 0, 0), r*.60, w+.02, 'x', .004), k=.006)
    if id in ('senglar', 'goril') or (id == 'drac' and f == 3): base = ty; ty = lambda x, y, z: base(x, y, z)-.010*np.clip(np.sin(an(y, z)*kn+np.sign(x)*1.57)*3, -1, 1)*np.clip((L2(y, z)-r*.84)*40, 0, 1)
    else: base = ty; ty = lambda x, y, z: base(x, y, z)+.004*np.clip(1-np.abs(np.sin(an(y, z)*9+np.abs(x)*30))*6, 0, 1)*np.clip((L2(y, z)-r*.9)*60, 0, 1)
    ns = dict(colom=4, rata=5, goril=6, fenix=7, gavina=6, gat=5, cotorra=4, senglar=6, tauro=3, ratpenat=5, drac=7)[id]; tw = dict(colom=.3, rata=.0, goril=.0, fenix=.9, gavina=.5, gat=.0, cotorra=.0, senglar=0, tauro=.9, ratpenat=.7, drac=.45)[id]; hub = U(cyl((0, 0, 0), r*.24, w*.92, 'x', .006), sym(tor((w*.72, 0, 0), r*.595, .009)), S(cyl((0, 0, 0), r*.62, w*.62, 'x', .004), cyl((0, 0, 0), r*.55, w, 'x', .004)), k=.006)
    spk = U(*[curve([(0, np.cos(a)*r*.16, np.sin(a)*r*.16), (0, np.cos(a+tw*.5)*r*.38, np.sin(a+tw*.5)*r*.38), (0, np.cos(a+tw)*r*.58, np.sin(a+tw)*r*.58)], .017, .012, 5) for a in np.arange(ns)*2*np.pi/ns]); W = [('dark', ty), ('chrome', U(hub, k=.004)), ('acc', spk), ('hot', sym(tor((w*.80, 0, 0), r*.665, .0055)))]
    wx = s['fork'] == 2; tk, tL, tr = s['tail']; tL *= [.62, 1, 1.35][g]; tr *= [.8, 1, 1.2][g]; wing = dict(colom=[.24, .34, .46], rata=[0, 0, 0], goril=[0, 0, 0], fenix=[.40, .62, .84], gavina=[.27, .42, .58], ratpenat=[0, .36, .58], drac=[0, 0, .60], cotorra=[.0, .30, .46], tauro=[0, 0, 0], gat=[0, 0, 0], senglar=[0, 0, 0])[id][g]
    meta = dict(r=r, w=w, A=list(A), u=list(u), wh=[[X_, r, fz, 1] for X_ in ([.20+.02*g, -.20-.02*g] if wx else [0])]+[[0, r, rz, 0]], hand=[bw-.052, hy+.0, Tz-.034], foot=[dy+dt*.55, zc], hl=[max(fz+r, -rz+r)+.02, max(bw+.02, .3)], tail=[0, r+(r+.03)*np.sin(np.radians(140)), rz+(r+.02)*np.cos(np.radians(140)), tL, tr, tk], wing=[wing, dw*.7, dy+.02, z0+.12] if wing else None, exh=[w+.055 if f == 3 and id in ('ratpenat', 'drac', 'cotorra', 'gavina', 'fenix', 'goril') else 0, r+.06, rz-.2], nose=[0, hyy, hp[2]+hs*1.3], deck=[dw, dy-dt, z0, z1])
    return dict(B=B, D=D, W=W, meta=meta, wing=wing, kind=id)
# ---------- cola y alas ----------
def tailp(L, r, kind):
    n = 4; out = []
    for i in range(n):
        fa = .8 if kind != 4 else .5; a, b = r*(1-i/n*fa), r*(1-(i+1)/n*fa); q = L/n; e = (.75, 1) if kind == 3 else (1, 1); g = [('paint', cap((0, 0, 0), (0, 0, -q), a, b) if kind != 3 else ell((0, 0, -q*.45), (a*.72, a, q*.72)))]
        if kind == 1: g.append(('hot', U(cap((0, a*.6, -q*.25), (0, a*2.4, -q*.62), a*.42, .003), cap((0, a*.6, -q*.75), (0, a*2.2, -q*1.12), a*.36, .003))))
        if kind == 0: g.append(('acc', I(off(cap((0, 0, .0), (0, 0, -q), a, b), .002), box((0, 0, -q*.5), (1, 1, q*.18), .004))))
        if kind == 4: g = [('paint', cap((0, 0, 0), (0, 0, -q), a*.7, b*.7)), ('acc' if i % 2 else 'hot', sym(cap((a*.4, .004, 0), (a*1.7, .010, -q*1.35), a*.55, a*.16, 1)))]
        if i == 3: g.append(dict([(1, ('hot', ext([(0, -q*.9), (-r*1.4, -q*1.2), (0, -q*2.1), (r*1.4, -q*1.2)], 'y', 0, r*.22, .003))), (2, ('hot', ell((0, 0, -q*1.15), (r*1.0, r*1.0, r*2.2)))), (0, ('hot', ell((0, 0, -q), (b*1.3, b*1.3, b*2.0)))), (3, ('hot', ext([(.02, b), (-q*1.5, r*2.6), (-q*1.85, r*2.5), (-q*1.15, 0), (-q*1.65, -r*1.7), (-q*1.35, -r*1.8), (.02, -b)], 'x', 0, r*.13, .005))), (4, ('hot', ell((0, 0, -q*1.2), (r*.55, r*.14, q*.9))))])[kind])
        out.append(g)
    return out
def wing(s):              # membrana con dedos (murciélago, dragón)
    pts = np.array([[0, .10], [.45, .60], [1.25, .95], [2.15, .62], [1.86, .30], [1.72, -.08], [1.48, .02], [1.28, -.52], [1.02, -.28], [.74, -.86], [.52, -.42], [.16, -.72], [0, -.30]])*s; g = pol2(pts); cu = lambda x: x*x*.10/s+.12*s*np.sin(x/s*1.5)
    def f(x, y, z): d = g(x, z); return np.maximum(d, np.abs(y-cu(x))-.010*s-.0015)*.8
    up = lambda x, z: (x*s, cu(x*s)+.012*s, z*s); B = [curve([up(0, .1), up(.45, .58), up(1.25, .93), up(2.15, .62)], .06*s, .016*s)]+[curve([up(.45, .56), up((.45+a)/2+.05, (.56+b)/2+.10), up(a, b)], .038*s, .010*s) for a, b in ((1.72, -.06), (1.28, -.50), (.74, -.84))]
    return [('hot', f), ('acc', U(*B, k=.02*s)), ('bone', U(cap(up(1.25, .93), P3(*up(1.25, .93))+[.02*s, .16*s, .13*s], .04*s, .004)))]
def fwing(s, gull=0):             # alas de plumas
    cu = lambda x: .16*s*np.sin(x/s*1.3); fe = lambda n, L, y, r0, a0, a1, w: U(*[(lambda a, l, o: (lambda x, yy, z: ell((0, 0, 0), (l*.5, .014*s, w*s))(*(lambda u, v: (u-l*.5, yy-y*s-cu(x), v))((x-o[0])*np.cos(a)+(z-o[1])*np.sin(a), -(x-o[0])*np.sin(a)+(z-o[1])*np.cos(a)))*.8))(a0+(a1-a0)*i/(n-1), L*s*(1-.42*i/(n-1)), (r0*s*(1-i/(n-1)), .45*s*(1-i/(n-1)))) for i in range(n)])
    A_, B_ = ('dark', 'chrome') if gull else ('hot', 'acc'); return [(A_, fe(8, 1.75, -.02, .62, .10, -1.35, .15)), (B_, fe(7, 1.10, .015, .60, .15, -1.3, .13)), ('paint', U(fe(6, .66, .05, .55, .2, -1.2, .13), curve([(0, .02*s, 0), (.32*s, .10*s, .34*s), (.72*s, .14*s, .52*s)], .10*s, .05*s, 8), k=.03*s))]
def car_bus():
    b = box((0, 1.62, 0), (1.22, 1.28, 5.4), .16); g1 = sym(box((1.20, 2.02, .2), (.2, .46, 4.75), .05)); ws = box((0, 1.95, 5.4), (1.06, .68, .3), .08); rw = box((0, 2.2, -5.4), (.95, .36, .2), .06); ar = sym(U(*[cyl((1.2, .50, z), .58, .3, 'x', .02) for z in (3.4, -2.9)])); sh = S(b, g1, ws, rw, ar, k=.02); w = [cyl((s*1.05, .48, z), .48, .15, 'x', .05) for s in (-1, 1) for z in (3.4, -2.9)]
    return [('paint', S(sh, *[sym(box((1.23, 1.5, z), (.02, 1.1, .012), .004)) for z in (3.0, 1.9, -.3, -1.4)])), ('glass', S(off(b, -.03), ar)), ('dark', U(*w, box((0, .42, 0), (1.1, .12, 5.2), .05), box((0, 2.90, -1.2), (.9, .12, 2.4), .08))), ('white', sym(box((1.215, 1.05, -.2), (.015, .10, 4.9), .01))), ('red', sym(box((.95, 1.1, -5.41), (.10, .20, .02), .01)))]
def car_coche(furgo=0):     # utilitario moderno de tráfico
    w, L, H = (.95, 2.45, 2.05) if furgo else (.89, 2.08, 1.50); bz = .98 if furgo else .90
    sd = [(-L, .38), (-L-.04, .75), (-L+.05, bz+.05), (L*.45, bz), (L*.86, bz-.18), (L, .60), (L-.02, .30), (-L+.05, .28)]; cb = [(-L+.04, bz-.1), (-L+.10, H-.10), (-L+.35, H), (.25*L, H-.02), (.42*L, H-.12), (.74*L, bz-.12)] if furgo else [(-L+.10, bz-.08), (-L+.42, H-.06), (-L+.80, H), (.05, H), (.32, H-.05), (1.22, bz-.08)]
    bd = I(ext(sd, 'x', 0, w, .10), lambda x, y, z: (np.abs(x)-w*(1-.16*np.abs(z/L)**4)+.05*np.clip(.55-y, 0, 1)*2)*.95, k=.06); gw = lambda y: w-.06-(.10 if furgo else .26)*(y-bz)*(1.6 if not furgo else 1); gh = I(ext(cb, 'x', 0, w, .09), lambda x, y, z: (np.abs(x)-gw(y))*.95, k=.07); r = .36 if furgo else .335; Z = (1.50, -1.45) if furgo else (1.28, -1.26)
    bd = U(bd, sym(U(*[I(ell((w-.06, r, z), (.12, r*1.38, r*1.55)), lambda x, y, z_: .2-y, k=.02) for z in Z])), gh, k=.05); ar = [sym(cyl((w, r, z), r*1.14, .26, 'x', .02)) for z in Z]
    win = sym(ext([(.18*L, bz+.05), (.18*L, H-.14), (.36*L, H-.17), (.62*L, bz+.05)], 'x', w, .3, .04)) if furgo else sym(U(ext([(-.10, bz+.03), (-.10, H-.10), (.24, H-.13), (.88, bz+.03)], 'x', w, .45, .04), ext([(-1.52, bz+.06), (-1.22, H-.11), (-.19, H-.10), (-.19, bz+.03)], 'x', w, .45, .04)))
    ws = I(ext([(.36*L, 3), (.38*L, H-.08), (.72*L, bz+.0), (1.2*L, bz-.05), (1.2*L, 3)] if furgo else [(.22, 3), (.24, H-.07), (1.10, bz+.0), (2.4, bz-.05), (2.4, 3)], 'x', 0, 2, .02), lambda x, y, z: np.abs(x)-gw(y)+.07, k=.02); rw = I(ext([(-1.36, 3), (-1.40, H-.10), (-1.80, bz+.06), (-2.6, bz+.06), (-2.6, 3)] if not furgo else [(-L-.3, H-.2), (-L-.3, bz+.2), (-L+.13, bz+.2), (-L+.13, H-.2)], 'x', 0, 2, .02), lambda x, y, z: np.abs(x)-gw(y)+.10, k=.02)
    sh = S(bd, win, ws, rw, *ar, k=.012); sh = S(sh, sym(U(*[I(groove(bd, lambda x, y, z, c=c: z-c, .007, .012), lambda x, y, z: np.maximum(.42-np.abs(x), np.maximum(.36-y, y-bz))) for c in ((-.16, .92, -1.1) if not furgo else (.05*L, .55*L, -.35*L))])), k=.004)
    gl = S(off(bd, -.018), *ar, lambda x, y, z: y-(bz-.06)); W = U(*[cyl((s*(w-.09), r, z), r, .10, 'x', .04) for s in (-1, 1) for z in Z]); Rm = U(*[S(cyl((s*(w-.045), r, z), r*.66, .062, 'x', .01), *[cyl((s*(w+.02), r+np.cos(a)*r*.40, z+np.sin(a)*r*.40), r*.13, .05, 'x', .01) for a in np.arange(5)*1.2566]) for s in (-1, 1) for z in Z])
    return [('paint', U(sh, sym(ell((w+.10, bz+.10, .30*L), (.09, .065, .05))), k=.01)), ('glass', gl), ('dark', U(W, box((0, .40, L-.01), (w*.72, .09, .04), .03), box((0, .33, -L), (w*.75, .07, .05), .03), box((0, .30, 0), (w*.8, .06, L*.85), .03))), ('chrome', Rm), ('eye', sym(ell((w*.70, .70 if not furgo else .74, L-.10), (.19, .07, .07), (-.1, .45, .12)))), ('red', sym(ell((w*.80, .84 if not furgo else 1.0, -L+.02), (.13, .08 if not furgo else .2, .05), (0, -.4, 0)))), ('white', box((0, .56, -L-.03), (.23, .05, .012), .006))]+([] if furgo else [('_deco', bd)])
DENS = {'paint': 7600, 'dark': 6000, 'hot': 9000, 'bone': 9000, 'acc': 8000, 'chrome': 9000, 'eye': 14000, 'pupil': 14000}
def meshes(G, bx, vox, k=1, dens=None):
    out = {}; bx = [np.array(b, float) for b in bx]
    for mt, f in G:
        fine = .55 if mt in ('eye', 'pupil', 'bone', 'red', 'white', 'hot', 'chrome', 'acc') else .8; q = mesh(f, *bx, vox*fine, None, dens or DENS.get(mt, 9000), k)
        if q is not None and len(q[2]): out.setdefault(mt, []).append(q)
    return out
def job(a):
    kind, id, f = a
    if kind == 'v':
        o = scooter(id, f); m = o['meta']; r, w = m['r'], m['w']; v = .0062; W = .75; bx = ((-W, .0, -1.1), (W, 1.9, 1.35)); R = [('body', meshes(o['B'], bx, v)), ('dir', meshes(o['D'], bx, v)), ('rueda', meshes(o['W'], ((-w-.03, -r-.03, -r-.03), (w+.03, r+.03, r+.03)), v*.8))]
        if o['wing']: s = o['wing']; R.append(('ala', meshes(fwing(s, id in ('gavina', 'colom')) if id in ('cotorra', 'gavina', 'colom', 'fenix') else wing(s), ((-.2*s, -.35*s, -1.7*s), (2.4*s, .6*s, 1.3*s)), .016*s, 1, 9000)))
        for i, g in enumerate(tailp(*m['tail'][3:])): t = m['tail']; R.append((f'cola{i}', meshes(g, ((-t[4]*2.8, -t[4]*2.8, -t[3]*.62), (t[4]*2.8, t[4]*2.8, t[4]*1.1)), t[4]*.12, .8, 12000)))
        m['parts'] = [p for p, _ in R]; return id, f'{id}{f}', R, m
    G = dict(coche=lambda: car_coche(), furgo=lambda: car_coche(1), bus=car_bus)[id](); dec = [g for m_, g in G if m_ == '_deco']; G = [q for q in G if q[0] != '_deco']; h = dict(coche=(2.08, .9), furgo=(2.47, .98), bus=(5.4, 1.22))[id]; bx = ((-1.4, -.02, -h[0]-.25), (1.4, 3.2, h[0]+.25)); R = [('body', meshes(G, bx, .021 if id != 'bus' else .04, 1, 120 if id != 'bus' else 22))]; R.append(('mig', meshes([q for q in G if q[0] != 'white'], bx, .034 if id != 'bus' else .07, .42, 60 if id != 'bus' else 10)))

    if dec:                                   # taxi amarillo y negro, damero de la Guàrdia Urbana
        sk = off(dec[0], .005); P_ = lambda *b: I(sk, sym(U(*[box((.9, y, z), (.36, hy, hz), .012) for y, z, hy, hz in b]))); R += [('taxi', meshes([('acc', P_((.64, .38, .25, .50), (.64, -.65, .25, .46)))], bx, .03, 1, 90)), ('poli', meshes([('acc', P_(*[(.66+(.075 if i % 2 else -.075), -1.0+.30*i, .072, .148) for i in range(7)])), ('hot', P_(*[(.66-(.075 if i % 2 else -.075), -1.0+.30*i, .072, .148) for i in range(7)]))], bx, .026, 1, 150))]
    return 'trafico', 't_'+id, R, dict(hl=h)
if __name__ == '__main__':
    only = sys.argv[2:]; J = [('v', i, f) for i in SP for f in (1, 2, 3) if not only or i in only]+([('t', k, 1) for k in ('coche', 'furgo', 'bus')] if not only or 't' in only else []); pk = {}; meta = {}
    with Pool(4) as pool:
        for file, name, R, mt in pool.imap_unordered(job, J, 1):
            q = pk.setdefault(file, Pack()); meta.setdefault(file, {})[name] = mt; n = 0
            for part, ms in R:
                for m_, L in ms.items(): z = join(L); q.add(f'{name}/{part}/{m_}', z); n += len(z[2])
            print(name, n, 'tri', flush=True)
    for file, q in pk.items(): q.h['_'] = meta[file]; j = json.dumps(q.h, separators=(',', ':'), default=float).encode(); j += b' '*(-len(j) % 4); open(f'{sys.argv[1]}/{file}.bin', 'wb').write(struct.pack('<I', len(j))+j+q.b); print(file, len(q.b)//1024, 'KB')
