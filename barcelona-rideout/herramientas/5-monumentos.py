"""Monumentos esculpidos: Sagrada Família, Casa Batlló, La Pedrera y el Park Güell (pabellón y salamandra).
python3 5-monumentos.py ../datos   ->  monumentos.bin (posición, normal, material y sombra propia por vértice)"""
import sys, numpy as np
from multiprocessing import Pool
from esculpir import *
P3 = lambda *a: np.array(a, float)
# materiales (ver js/lugares.js)
NEW, OLD, GLASS, GOLD, RED, WHITE, GREEN, TREN, SCALE, BONE, IRON, LIME, DARK, CHECK, DRAC, STAR, BRICK, TNEW, TOLD = range(19)
smin = lambda a, b, k: np.minimum(a, b)-np.maximum(k-np.abs(a-b), 0)**2/(4*k)
def tri(v, p): return np.abs((v/p) % 1-.5)*2*p/2          # onda triangular: distancia al centro del periodo
def bx(a, b, d, h): a, b, d = np.abs(a)-h[0], np.abs(b)-h[1], np.abs(d)-h[2]; return L2(np.maximum(a, 0), np.maximum(b, 0), np.maximum(d, 0))+np.minimum(np.maximum(a, np.maximum(b, d)), 0)

# ---------- torres de la Sagrada Família: perfil parabólico, nervios y celosías ----------
def spire(cx, cz, H, r0, r1, n=12, y0=0, lou=(26, .9), twist=0, pw=1.7, dep=.74, gap=2.6):
    a0, a1 = lou[0], H*lou[1]
    def f(x, y, z):
        x, z = x-cx, z-cz; t = np.clip((y-y0)/(H-y0), 0, 1); r = r1+(r0-r1)*(1-t**pw); q = L2(x, z); th = np.arctan2(z, x)+twist*t; s = np.cos(n*th); R = r*(1+.055*s); d = np.maximum((q-R)*.93, np.maximum(y-H, y0-y))
        u = ((th*n/(2*np.pi)+.5) % 1-.5)*2*np.pi/n*r; hole = np.maximum(np.maximum(np.abs(u)-r*np.pi/n*.50, tri(y+u*.9, gap)-gap*.28), np.maximum(r*dep-q, np.maximum(a0-y, y-a1))); return np.maximum(d, -hole) if dep < 1 else d
    return f
def core(cx, cz, H, r0, r1, y0=0, pw=1.7):
    def f(x, y, z): x, z = x-cx, z-cz; t = np.clip((y-y0)/(H-y0), 0, 1); r = (r1+(r0-r1)*(1-t**pw))*.80; return np.maximum(L2(x, z)-r, np.maximum(y-H+1, y0-y))
    return f
def balls(c, R, r, n, y): return U(*[sph((c[0]+np.cos(k*2*np.pi/n)*R, y, c[1]+np.sin(k*2*np.pi/n)*R), r) for k in range(n)])
def mitre(cx, cz, y, s=1):          # remate de las torres de los apóstoles
    a = U(curve([(cx, y-1, cz), (cx, y+5*s, cz), (cx, y+8*s, cz)], 1.5*s, .9*s, 4), k=.4); top = U(ell((cx, y+11*s, cz), (2.3*s, 2.9*s, 1.0*s), (0, np.pi/4*0, 0)), ell((cx, y+11*s, cz), (1.0*s, 2.9*s, 2.3*s)), k=.5)
    return [(GOLD, a), (RED, S(top, cyl((cx, y+11*s, cz), .9*s, 4, 'x'), cyl((cx, y+11*s, cz), .9*s, 4, 'z'))), (WHITE, U(balls((cx, cz), 2.5*s, .52*s, 6, y+8*s), balls((cx, cz), 1.6*s, .42*s, 5, y+14*s), sph((cx, y+15*s, cz), .8*s))), (GOLD, balls((cx, cz), 1.75*s, .5*s, 6, y+3*s))]
def cross(c, h, r): x, y, z = c; return U(cap((x, y-h*.5, z), (x, y+h*.5, z), r), cap((x-h*.40, y+h*.08, z), (x+h*.40, y+h*.08, z), r), cap((x, y+h*.08, z-h*.40), (x, y+h*.08, z+h*.40), r), *[ell((x+a*h*.40, y+h*.08, z+b*h*.40), (r*1.7,)*3) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))], ell((x, y+h*.5, z), (r*1.8,)*3), k=r*.8)
def arch(c, w, h, ax, dep):         # hueco parabólico
    def f(x, y, z): u, v = (z-c[2], x-c[0]) if ax == 'x' else (x-c[0], z-c[2]); q = (y-c[1])/h; return np.maximum(np.maximum((np.abs(u)-w*np.sqrt(np.clip(1-q, 0, 1)))*.85, (y-c[1]-h)*.6), np.maximum(np.abs(v)-dep, c[1]-y))
    return f
def gable(c, w, h, d, ax, lo=-99):          # frontón apuntado
    def f(x, y, z): u, v = (z-c[2], x-c[0]) if ax == 'x' else (x-c[0], z-c[2]); q = np.clip((y-c[1])/h, -9, 1); return np.maximum(np.maximum((np.abs(u)-w*(1-np.maximum(q, 0)))*h/np.hypot(h, w), np.abs(v)-d), np.maximum(y-c[1]-h, c[1]+lo-y))
    return f
lump = lambda a, s: lambda x, y, z: a*(np.sin(x*s+1)*np.sin(y*s*.8)*np.sin(z*s*1.1+2)+.5*np.sin(x*s*2.1)*np.sin(y*s*1.7+1)*np.sin(z*s*2.3))

def sagrada():
    L = []
    # torres de las dos fachadas
    for x, zs, Hs, m in ((34.2, (-15, -7.3, 8, 15.3), (88, 97, 97, 88), OLD), (-36.2, (-13.9, -6.9, 7.4, 14.5), (94, 99, 99, 94), NEW)):
        for z, H in zip(zs, Hs): L += [(TOLD if m == OLD else TNEW, spire(x, z, H, 4.5, 1.7, 8, -3, dep=9), .3, 1.0)]+mitre(x, z, H-1, 1.05)
    # evangelistas, María y Jesús
    for x, z in ((-11, 11), (11, -11), (-11, -11), (11, 11)):
        L += [(TNEW, spire(x, z, 112, 6.2, 2.3, 8, 20, dep=9), .34, .9), (WHITE, U(curve([(x, 111, z), (x, 119, z), (x, 125, z)], 2.3, .5, 6), *[ell((x+a*2.0, 117, z+b*2.0), (1.5, 3.4, .5) if a else (.5, 3.4, 1.5)) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))], k=.8)), (GOLD, U(balls((x, z), 2.5, .6, 8, 112.5), sph((x, 126, z), 1.4)))]
    L += [(TNEW, spire(0, -23.2, 122, 8.2, 2.0, 8, 10, dep=9), .34, .9), (WHITE, curve([(0, 121, -23.2), (0, 130, -23.2)], 1.7, .5, 5)), (STAR, U(*[cap((0, 134, -23.2), (np.cos(a)*b*4.4, 134+np.sin(b*1.3)*4.4*np.sign(b) if 0 else 134+np.sin(a)*4.4*b, -23.2+np.cos(a)*0), 1.0, .08) for a in np.arange(0, 6.28, np.pi/6) for b in (1,)], *[cap((0, 134, -23.2), (0, 134+np.sin(a)*4.4, -23.2+np.cos(a)*4.4), 1.0, .08) for a in np.arange(0, 6.28, np.pi/6)]))]
    L += [(TNEW, spire(0, 0, 146, 11.5, 4.2, 12, 20, pw=1.9, dep=9), .4, .9), (WHITE, U(curve([(0, 145, 0), (0, 151, 0), (0, 157, 0)], 4.0, 1.5, 6), *[cap((np.cos(k*np.pi/3)*3.9, 144, np.sin(k*np.pi/3)*3.9), (np.cos(k*np.pi/3)*3.2, 154, np.sin(k*np.pi/3)*3.2), .7, .2) for k in range(6)], k=.6)), (GOLD, balls((0, 0), 4.6, .8, 12, 145.5)), (STAR, cross((0, 165, 0), 15, 1.15))]
    # cuerpo: nave, crucero y ábside
    body = U(box((0, 22, 32), (21.5, 25, 31), .4), box((0, 24, 0), (33, 26, 13.5), .4), box((0, 30, 32), (8.5, 30, 30), .5), I(cyl((0, 22, -20), 21, 25, 'y', .5), lambda x, y, z: z-(-8)), cyl((0, 33, 0), 19, 27, 'y', 3), I(cyl((0, 30, -22), 12, 32, 'y', 2), lambda x, y, z: z+4))
    gs, win, glass, fruit, ros = [], [], [], [], []
    for s in (-1, 1):
        for i, z in enumerate(np.arange(18, 62, 7.6)):
            gs += [gable((s*20.6, 40, z), 3.5, 15, 1.3, 'x'), cap((s*22.0, -3, z+3.8), (s*21.4, 52, z+3.8), 1.0, .5)]; win += [arch((s*21.5, 6, z), 2.1, 25, 'x', 2.0), cyl((s*21.4, 40, z), 1.7, 2.6, 'x')]; glass += [box((s*20.2, 24, z), (.15, 20, 2.6), .02)]; ros += [cyl((s*20.0, 40, z), 1.8, .2, 'x')]
            fruit += [(i % 3, ell((s*20.6, 56.2, z), (1.15, 1.9, 1.15))), ((i+1) % 3, ell((s*21.4, 53.4, z+3.8), (.9, 1.5, .9)))]
        for z in np.arange(16, 62, 7.6): gs += [gable((s*8.6, 56, z+2), 3.4, 11, .9, 'x')]; win += [arch((s*8.6, 48, z+2), 1.6, 11, 'x', 1.6)]; glass += [box((s*7.4, 52, z+2), (.15, 8, 2), .02)]
    for k in range(9):
        a = np.pi+(k-.0)*np.pi/8; c, sn = np.cos(a)*20.4, -20+np.sin(a)*20.4
        if sn > -12: continue
        gs += [cap((c*1.05, -3, sn-1), (c, 50, sn), 1.7, .5)]; fruit += [(k % 3, ell((c, 51.5, sn), (1.0, 1.9, 1.0)))]
    # fachada del Nacimiento (+x): portales fundidos, y ciprés
    nat = U(box((35, 17, .2), (4.5, 20, 19.5), 1), gable((38.0, 26, .3), 8.5, 26, 3.0, 'x'), gable((37.6, 20, -12.5), 5.2, 20, 3.0, 'x'), gable((37.6, 20, 13), 5.2, 20, 3.0, 'x'), *[cap((40.2, -3, z), (39.2, 24, z), 1.3, .9) for z in (-6.8, 7.4, -18.5, 19)], *[cap((40, 24, z), (39, 36, z), .9, .1) for z in (-6.8, 7.4, -18.5, 19)], k=1.6); nat = disp(S(nat, arch((40, -1, .3), 5.0, 23, 'x', 5), arch((40, -1, -12.5), 3.6, 16, 'x', 5), arch((40, -1, 13), 3.6, 16, 'x', 5), k=.7), lump(.30, 1.5)); nat = U(nat, *[tor((41.3-abs(z)*.02, y0, z), w, .55, 'x', (1, sy)) for z, y0, w, sy in ()], *[cap((41.2, 2+k*2.2, z), (41.0, 3.4+k*2.2, z), .42, .30) for z in (-5.9, 6.5, -8.0, 8.6, -16.8, 17.4) for k in range(9)], *[ell((41.0+.2*np.sin(k*2.1), 25+k*1.9, .3+(-1)**k*(4.4-k*.38)), (.75, 1.05, .75)) for k in range(9)], *[ell((40.6, 17.5+k*1.7, c+(-1)**k*(2.8-k*.4)), (.6, .9, .6)) for c in (-12.5, 13) for k in range(6)], ell((41.0, 25.2, .3), (1.0, 1.9, 1.0)), k=.35)
    L += [(OLD, nat, .24, 2.2), (GLASS, U(box((36.0, 12, .3), (.2, 14, 6), .02), box((36.0, 8, -12.5), (.2, 10, 4), .02), box((36.0, 8, 13), (.2, 10, 4), .02))), (GREEN, disp(cap((36, 46, .3), (36, 63, .3), 2.7, .4), lump(.35, 2.2))), (WHITE, U(*[ell((36+np.cos(k*2.4)*(2.6-k*.18), 47+k*1.35, .3+np.sin(k*2.4)*(2.6-k*.18)), (.5, .35, .5)) for k in range(12)])), (RED, cross((36, 65, .3), 3.0, .35))]
    # fachada de la Pasión (-x): columnas inclinadas como huesos
    pas = U(box((-37, 15, .2), (3.2, 18, 19), .4), *[curve([(-47.0, -2, z), (-44.5, 9, z*.92), (-41.5, 20, z*.80)], 1.25, .85, 6) for z in (-18, -11, -4, 4, 11, 18)], gable((-42.0, 20, 0), 20.5, 13, 1.6, 'x', -1.5), *[cap((-42.5, 27, z), (-41.8, 33+5.5*(1-abs(z)/16), z*.9), .55, .45) for z in np.arange(-15, 16, 2.8)], k=.9)
    pas = U(S(pas, arch((-39.5, -1, 0), 4.0, 15, 'x', 3), arch((-39.5, -1, -11.5), 3.0, 11, 'x', 3), arch((-39.5, -1, 11.5), 3.0, 11, 'x', 3)), gable((-41.9, 34.5, 0), 17, 12, .9, 'x', -.9), k=.4)
    L += [(NEW, pas, .3, 1.8), (DARK, box((-37.2, 9, 0), (.2, 12, 15), .02)), (GOLD, cross((-41.9, 49, 0), 3.6, .3)), (GOLD, sph((-37, 60, 0), 1.2))]
    # fachada de la Gloria (+z), en obras
    glo = S(U(box((0, 20, 63.5), (21, 23, 2.2), .4), *[cap((x, -3, 67), (x, 30, 65.5), 1.3, .9) for x in (-20, -12, -5, 5, 12, 20)], *[gable((x, 38, 64), 6.6, 14, 1.4, 'z') for x in (-14, 0, 14)], k=.8), *[arch((x, -1, 65), 3.0, h, 'z', 4) for x, h in ((-16, 14), (-8.5, 17), (0, 22), (8.5, 17), (16, 14))], *[cyl((x, 38, 64), 2.6, 3, 'z') for x in (-14, 0, 14)])
    L += [(NEW, glo), (GLASS, U(box((0, 12, 63), (19, 14, .2), .02), *[cyl((x, 38, 63.4), 2.8, .3, 'z') for x in (-14, 0, 14)])), (NEW, S(U(body, *gs, k=.3), *win), .34, 1.3), (GLASS, U(*glass)), (RED, U(*ros))]
    for i, m in enumerate((RED, GOLD, GREEN)): L += [(m, U(*[f for k, f in fruit if k == i]))]
    L += [(DARK, box((0, 0, 0), (1, 1, 1)))][:0]
    return L, (-52, -3, -46), (46, 176, 71)

# ---------- Casa Batlló: x = fachada (14,6 m), z hacia la calle ----------
def batllo():
    W = 7.25; wav = lambda x, y, z: .22*np.sin(x*.9+y*.35)*np.sin(y*.8)+.10*np.sin(x*2.1+1)*np.sin(y*1.7)
    top = lambda x: 24.4+1.5*np.cos((x-1.5)*.42)
    def wall(x, y, z): return np.maximum(np.maximum(np.maximum(np.abs(x)-W, np.abs(z)-.9-wav(x, y, z)), y-top(x)), -3-y)*.8
    ov = lambda x, y, a, b, d=2: ell((x, y, .9), (a, b, d)); cols = (-5.1, -1.75, 1.75, 5.1); wins, inn, masks, irn = [], [], [], []
    for r, y in enumerate((12.6, 16.2, 19.8)):
        for i, x in enumerate(cols): wins += [box((x, y, .8), (.72, 1.25, 1.2), .3)]; masks += [(x, y-1.25)] if not (r == 2 and i in (1, 2)) else []
    wins += [box((x, 23.0, .8), (.55, .7, 1.2), .25) for x in (-1.75, 1.75)]
    w = S(wall, *wins, ell((0, 7.4, 1), (6.9, 3.3, 3)), box((0, 1, .8), (6.9, 3.5, 1.3), .4), k=.25)
    # planta noble y bajos: piedra con forma de hueso
    st = U(ell((0, 4.35, .9), (7.6, .62, 1.5)), ell((0, 10.1, .8), (7.4, .75, 1.35)), *[curve([(x, -3, 1.2), (x*1.0, 1.4, 1.25), (x, 4.2, 1.3)], .55, .42, 6) for x in (-6.8, -4.2, -1.5, 1.5, 4.2, 6.8)], *[ell((x, 1.6, 1.25), (.62, .42, .62)) for x in (-4.2, -1.5, 1.5, 4.2)], *[curve([(x, 4.6, 1.5), (x*1.03, 7.2, 1.9), (x, 9.9, 1.3)], .36, .30, 8) for x in (-6.7, -3.6, -1.9, 0, 1.9, 3.6, 6.7)], *[ell((x*1.02, 7.3, 1.85), (.40, .5, .38)) for x in (-3.6, -1.9, 1.9, 3.6)], *[tor((x, 7.4, 1.1), 1.7, .28, 'z', (.62, .55)) for x in (-5.2, 5.2)], k=.55)
    mk = lambda x, y: S(ell((x, y, 1.15), (1.18, .92, .95)), ell((x, y+.55, 1.0), (1.02, .75, .75)), ell((x-.46, y+.02, 2.05), (.33, .27, .5)), ell((x+.46, y+.02, 2.05), (.33, .27, .5)), k=.08)
    roof = lambda x, y, z: (L2((y-top(x)+1.7)*1.0, z*1.15)-(3.0+.16*np.abs(np.cos((x)*2.2))+.10*np.sin(y*3)))*.8
    roof = I(roof, box((1.0, 26, 0), (6.4, 5, 3.4), .6), lambda x, y, z: top(x)-.6-y); rid = U(*[ell((x, top(x)+1.55, 0), (.62, .55, .62)) for x in np.arange(-4.8, 7.4, .95)], k=.2)
    twr = [(WHITE, curve([(-6.1, 21.5, .2), (-6.1, 27, .2), (-6.1, 30.4, .2)], 1.5, .75, 8)), (GREEN, ell((-6.1, 30.9, .2), (.95, 1.0, .95))), (WHITE, cross((-6.1, 33, .2), 2.9, .30))]
    return [(TREN, w), (BONE, st), (GLASS, U(box((0, 13.5, .0), (6.9, 9.8, .22), .02), box((0, 7.4, .3), (6.8, 3.0, .22), .02))), (DARK, box((0, 0, .2), (6.8, 4.3, .2), .02)), (WHITE, U(*[mk(x, y) for x, y in masks])), (SCALE, roof), (RED, rid)]+twr+[(BRICK, box((0, 11, -3), (W, 13.8, 2.6), .1))], (-8, -3, -6), (8, 35, 4)

# ---------- La Pedrera ----------
PED = [-6.6,-20.1,-6.2,-19.3,-5.4,-16.3,-4,-16.1,1,-19.9,3.2,-23.3,8.6,-27.5,14.2,-33.9,34.6,-13.5,31.6,-11.5,27,-5.9,20,.9,15.6,4.1,11.8,8.7,7.6,13.9,4.2,17.9,-1.4,18.3,-4.2,16.1,-8.6,17.7,-13,17.3,-17.6,14.7,-21.4,11.3,-25.8,5.5,-30,1.7]
def pedrera():
    P = np.array(PED, F).reshape(-1, 2); g = pol2(P); FL = 3.55
    face = np.array([[34.6,-13.5],[27,-5.9],[20,.9],[11.8,8.7],[4.2,17.4],[-1.4,18.2],[-8.6,17.5],[-13,17.2],[-17.6,14.5],[-25.8,5.5],[-30,1.7]], F); seg = np.linalg.norm(np.diff(face, axis=0), axis=1); cum = np.concatenate([[0], np.cumsum(seg)])
    def arc(x, z):
        bd = np.full(x.shape, 1e9, F); s = np.zeros(x.shape, F)
        for i in range(len(seg)):
            a, e = face[i], (face[i+1]-face[i])/seg[i]; t = np.clip((x-a[0])*e[0]+(z-a[1])*e[1], 0, seg[i]); d = L2(x-a[0]-e[0]*t, z-a[1]-e[1]*t); m = d < bd; bd = np.where(m, d, bd); s = np.where(m, cum[i]+t, s)
        return s, bd
    def parts(x, y, z): s, b = arc(x, z); return s, b, g(x, z)
    def wall(x, y, z):
        s, b, d = parts(x, y, z); f = np.clip(np.floor(y/FL), 0, 5); fr = y/FL-f; near = np.exp(-np.maximum(b-1.5, 0)*.6)
        bulge = near*(.75*np.sin(s*.62+f*1.15)*np.clip(y/4, 0, 1)+.55*np.exp(-((fr-.02)/.16)**2)+.35*np.exp(-((fr-.98)/.12)**2)); d = d-bulge
        c = 3.6; i = np.floor(s/c); u = (s/c-i-.5)*c+.35*np.sin(i*2.7+f*1.9); wy = (fr-.47)*FL; hole = L2(np.maximum(np.abs(u)-.72, 0), np.maximum(np.abs(wy)-.75, 0))-.32; hole = np.maximum(hole, np.maximum(b-1.9, -y+.2)); return np.maximum(np.maximum(d*.72, -hole*.8), np.maximum(y-FL*6, -3-y))
    def glass(x, y, z): s, b, d = parts(x, y, z); return np.maximum(np.maximum(d+.9, y-FL*6+.3), -2.5-y)
    def attic(x, y, z): s, b, d = parts(x, y, z); return np.maximum((d+2.0+.35*np.sin(s*.5))*.9, np.maximum(y-FL*6-3.2-1.1*np.sin(s*.33+1), 20-y))*.8
    ch, wh = [], []; r = np.random.default_rng(3)
    for x, z in ((26, -9), (18, -1), (9, 6), (2, 12), (-8, 11), (-16, 8), (-22, 2.5), (14, -14), (4, -4), (-9, -2)):
        k = r.uniform(.85, 1.2); y = 24; ch += [curve([(x, y-2, z), (x, y+2.6*k, z)], .95*k, .62*k, 4)]; ch += [S(ell((x, y+3.6*k, z), (.98*k, 1.35*k, .98*k)), ell((x+.55*k, y+3.5*k, z+.75*k), (.26, .5, .5)), ell((x-.55*k, y+3.5*k, z+.75*k), (.26, .5, .5)))]
    for x, z in ((21, -14), (-2, 5), (-15, 1)): wh += [disp(cap((x, 22, z), (x, 28.5, z), 2.5, 1.5), lambda a, b, c, x=x, z=z: .25*np.cos(4*np.arctan2(c-z, a-x)+b*.9)), cross((x, 31.5, z), 3.4, .42), ell((x, 29, z), (1.5, 1.2, 1.5))]
    return [(LIME, wall), (GLASS, glass), (WHITE, attic), (LIME, U(*ch, k=.3)), (WHITE, U(*wh, k=.4))], (-34, -3, -37), (38, 34, 22)

def pedrera_rails(lod):      # barandillas de hierro: cintas curvas con un dibujo enredado que recorta el shader (material 19)
    face = np.array([[34.6,-13.5],[27,-5.9],[20,.9],[11.8,8.7],[4.2,17.4],[-1.4,18.2],[-8.6,17.5],[-13,17.2],[-17.6,14.5],[-25.8,5.5],[-30,1.7]], F); seg = np.linalg.norm(np.diff(face, axis=0), axis=1); cum = np.concatenate([[0], np.cumsum(seg)]); FL = 3.55; V, N, T = [], [], []; n, m = (4, 1) if lod else (10, 3); pt = lambda s: np.array([np.interp(s, cum, face[:, k]) for k in (0, 1)])
    for f in range(1, 6):
        for i in range(int(cum[-1]/3.6)):
            c = (i+.5)*3.6-.35*np.sin(i*2.7+f*1.9); o = sum(map(len, V))
            for a in range(n+1):
                u = (a/n*2-1)*1.42; s = np.clip(c+u, 0, cum[-1]); p = pt(s); e = pt(min(s+.8, cum[-1]))-pt(max(s-.8, 0)); e /= np.linalg.norm(e)+1e-9; nn = np.array([-e[1], e[0]]); nn = nn if nn@p > 0 or True else -nn; out = .75*np.sin(s*.62+f*1.15)+.78+.42*np.sqrt(max(0, 1-(u/1.45)**2))
                for b in range(m+1): h = b/m; q = p+nn*(out+.16*np.sin(h*np.pi+a)); V.append([[q[0], f*FL+.02+h*1.02, q[1]]]); N.append([[nn[0], .15, nn[1]]])
            for a in range(n):
                for b in range(m): k = o+a*(m+1)+b; T += [[k, k+m+1, k+1], [k+1, k+m+1, k+m+2], [k, k+1, k+m+1], [k+1, k+m+2, k+m+1]]
    V = np.concatenate(V).astype(F); N = np.concatenate(N).astype(F); return V, N/np.linalg.norm(N, axis=1, keepdims=True), np.array(T)

# ---------- Park Güell: pabellón de la entrada y salamandra ----------
def pavello():
    w = disp(U(ell((0, 1.5, 0), (4.6, 5.2, 3.7)), box((0, 1, 0), (3.9, 4.2, 3.0), 1.2), cap((3.2, -1, 1.4), (3.2, 9, 1.4), 1.7, 1.25), k=1), lump(.10, 2.6)); wins = [box((x, y, 3.0), (.62, .85, 1.6), .25) for x in (-1.7, .5) for y in (1.6, 4.4)]+[box((4.4, y, 0), (1.6, .8, .6), .25) for y in (1.6, 4.4)]
    roof = U(disp(ell((-.6, 6.6, 0), (4.7, 1.7, 3.9)), lambda x, y, z: .22*np.sin(x*1.7)*np.cos(z*1.5)), ell((-1.4, 8.2, 0), (1.9, 1.5, 1.7)), k=.8); rim = disp(tor((-.6, 6.2, 0), 4.0, .42, 'y', (1, 1.16)), lambda x, y, z: .12*np.sin(np.arctan2(z, x+.6)*14))
    tw = curve([(3.2, 8, 1.4), (3.2, 13, 1.4), (3.2, 18.5, 1.4)], 1.5, .62, 8)
    return [(OLD, S(w, *wins)), (GLASS, ell((0, 1.5, 0), (4.1, 4.6, 3.2))), (WHITE, U(rim, *[tor((x, y, 3.35), .80, .13, 'z', (1, .78)) for x in (-1.7, .5) for y in (1.6, 4.4)])), (SCALE, roof), (RED, U(ell((-1.4, 9.9, 0), (.9, 1.0, .9)))), (CHECK, tw), (WHITE, cross((3.2, 20.6, 1.4), 3.2, .28))], (-6, -2, -5), (6, 23, 6)
def salamandra():
    b = U(curve([(0, 1.1, -1.6), (.1, 1.45, 0), (0, 1.9, 1.5)], .95, .85, 8), ell((0, 2.25, 2.7), (.92, .62, 1.15)), ell((0, 2.05, 3.5), (.62, .40, .62)), curve([(0, 1.0, -1.6), (.5, .7, -3.2), (-.3, .5, -4.6), (.5, .35, -5.6)], .72, .10, 12), *[curve([(s*.6, 1.4, zz), (s*1.7, 1.55, zz+.25), (s*1.75, .3, zz+.7)], .38, .26, 7) for s in (-1, 1) for zz in (-1.0, 1.2)], *[ell((s*1.8, .22, zz+.95), (.42, .16, .5)) for s in (-1, 1) for zz in (-1.0, 1.2)], k=.35); rid = U(*[ell((.1*np.cos(z), 2.15+.18*z if z < 1.5 else 2.7, z), (.16, .20, .24)) for z in np.arange(-2.2, 2.4, .42)])
    return [(DRAC, S(b, box((0, 2.02, 3.7), (.8, .035, .8), .01))), (GOLD, U(rid, sym(ell((.52, 2.62, 3.0), (.24, .24, .24))))), (IRON, sym(ell((.62, 2.68, 3.14), (.12, .14, .12))))], (-3, -.2, -7), (3, 4, 5)

MODEL = {'sagrada': (sagrada, .42, 1.15, 56000), 'batllo': (batllo, .085, 12, 17000), 'pedrera': (pedrera, .24, 2.2, 21000), 'pavello': (pavello, .12, 9, 6500), 'salamandra': (salamandra, .05, 60, 2600)}
LOD = {'sagrada': 11000, 'pedrera': 4000, 'batllo': 3000}
def ao(L, v, n, sc):         # sombra propia: cuánto se aleja la superficie más cercana al salir por la normal
    d = np.ones(len(v), F)
    for h, k in ((sc*1.2, .5), (sc*3.5, .45), (sc*9, .35)): p = v+n*h; q = np.minimum.reduce([f(p[:, 0], p[:, 1], p[:, 2]) for _, f, *_ in L]); d *= 1-k*np.clip(1-q/h, 0, 1)
    return d
def part(a):
    name, i, lod = a; fn, vox, dens, _ = MODEL[name]; L, lo, hi = fn(); m, f, *ex = L[i]; r = mesh(f, lo, hi, (ex[0] if ex else vox)*(2.8 if lod else 1), None)
    if r is None: return name, i, lod, None
    v, n, t = r; A = np.linalg.norm(np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]), axis=1).sum()/2; fine = {DARK: .12, GLASS: .10, WHITE: 1.4, GOLD: 1.4, RED: 1.4, IRON: .8, BRICK: .05}.get(m, 1)*(ex[1] if ex else 1); return name, i, lod, (r, A*fine)
if __name__ == '__main__':
    out = sys.argv[1]; only = sys.argv[2:] or list(MODEL); pk = Pack(); jobs = [(n, i, k) for n in only for i in range(len(MODEL[n][0]()[0])) for k in ((0, 1) if n in LOD else (0,))]
    with Pool(4) as po: R = po.map(part, jobs, 1)
    for name, lod in [(n, k) for n in only for k in ((0, 1) if n in LOD else (0,))]:
        fn, vox, _, total = MODEL[name]; total = LOD[name] if lod else total; L = fn()[0]; Q = [(i, r) for n, i, k, r in R if n == name and k == lod and r]; W = sum(r[1] for _, r in Q); V, N, T, C, o = [], [], [], [], 0
        for i, ((v, n, t), a) in Q:
            k = max(24, int(total*a/W))
            for ag in (3, 5, 7, 9):
                if len(t) > k*1.1: v, t = fs.simplify(v, t, target_reduction=1-k/len(t), agg=ag)
            f = L[i][1]; e = vox*.6; v = v.astype(F); g = np.stack([f(*[(v[:, q]+(e if q == j else 0)).astype(F) for q in range(3)])-f(*[(v[:, q]-(e if q == j else 0)).astype(F) for q in range(3)]) for j in range(3)], -1); g /= np.linalg.norm(g, axis=1, keepdims=True)+1e-9
            fnm = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); t = t[:, ::-1] if (fnm*g[t[:, 0]]).sum() < 0 else t; V.append(v); N.append(g); T.append(t+o); C.append(np.full(len(v), L[i][0], np.uint8)); o += len(v)
        xv = pedrera_rails(lod) if name == 'pedrera' else None
        V, N, T, C = np.concatenate(V), np.concatenate(N), np.concatenate(T), np.concatenate(C); A = np.concatenate([ao(L, V[k:k+20000], N[k:k+20000], vox*2.2) for k in range(0, len(V), 20000)])
        if xv: T = np.concatenate([T, xv[2]+len(V)]); V = np.concatenate([V, xv[0]]); N = np.concatenate([N, xv[1]]); C = np.concatenate([C, np.full(len(xv[0]), 19, np.uint8)]); A = np.concatenate([A, np.ones(len(xv[0]))])
        pk.add(name+('_l' if lod else ''), (V, N, T.astype(np.int32)), c=C, a=np.clip(A*255, 0, 255).astype(np.uint8)); print(name, lod, len(V), len(T), flush=True)
    pk.save(out+'/monumentos.bin' if len(only) == len(MODEL) else out+'/_'+'_'.join(only)+'.bin')
