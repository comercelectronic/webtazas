"""Escultura con campos de distancia: piezas suaves que se funden entre sí -> malla (marching cubes) -> simplificar -> binario.
Ejes: x lateral, y arriba, z delante. Metros."""
import numpy as np, struct, json
from skimage.measure import marching_cubes
import fast_simplification as fs
F = np.float32
L2 = lambda *a: np.sqrt(sum(v*v for v in a))
# ---------- primitivas: devuelven f(x,y,z) ----------
def sph(c, r): return lambda x, y, z: L2(x-c[0], y-c[1], z-c[2])-r
def rotm(r):
    a, b, c = r; ca, sa, cb, sb, cc, sc = np.cos(a), np.sin(a), np.cos(b), np.sin(b), np.cos(c), np.sin(c)
    X = np.array([[1,0,0],[0,ca,-sa],[0,sa,ca]]); Y = np.array([[cb,0,sb],[0,1,0],[-sb,0,cb]]); Z = np.array([[cc,-sc,0],[sc,cc,0],[0,0,1]]); return (X@Y@Z).T.astype(F)
def loc(c, r):
    if r is None: return lambda x, y, z: (x-c[0], y-c[1], z-c[2])
    M = rotm(r)
    def g(x, y, z):
        x, y, z = x-c[0], y-c[1], z-c[2]; return tuple(M[i,0]*x+M[i,1]*y+M[i,2]*z for i in range(3))
    return g
def ell(c, r, rot=None):
    q = loc(c, rot)
    def f(x, y, z):
        x, y, z = q(x, y, z); k0 = L2(x/r[0], y/r[1], z/r[2]); k1 = L2(x/r[0]**2, y/r[1]**2, z/r[2]**2); return np.where(k0 < 1e-4, -min(r), k0*(k0-1)/np.maximum(k1, 1e-6))
    return f
def box(c, h, r=.01, rot=None):
    q = loc(c, rot); h = [max(v-r, 1e-4) for v in h]
    def f(x, y, z):
        x, y, z = q(x, y, z); a, b, d = np.abs(x)-h[0], np.abs(y)-h[1], np.abs(z)-h[2]; return L2(np.maximum(a, 0), np.maximum(b, 0), np.maximum(d, 0))+np.minimum(np.maximum(a, np.maximum(b, d)), 0)-r
    return f
def cap(a, b, r0, r1=None, sx=1):
    r1 = r0 if r1 is None else r1; a, b = np.array(a, F), np.array(b, F); d = b-a; L = float(d@d)
    def f(x, y, z):
        px, py, pz = x-a[0], y-a[1], z-a[2]; t = np.clip((px*d[0]+py*d[1]+pz*d[2])/L, 0, 1); return (L2((px-t*d[0])*sx, py-t*d[1], pz-t*d[2])-(r0+(r1-r0)*t))
    return f
def curve(pts, r0, r1, n=14, p=1):          # tubo que se afina por una curva
    P = np.array(pts, float); T = np.linspace(0, len(P)-1, n+1); Q = []
    for t in T:
        i = min(int(t), len(P)-2); u = t-i; g = lambda k: P[np.clip(k, 0, len(P)-1)]; a, b, c, d = g(i-1), g(i), g(i+1), g(i+2); Q.append(.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3))
    R = [r0+(r1-r0)*(i/n)**p for i in range(n+1)]; S = [cap(Q[i], Q[i+1], R[i], R[i+1]) for i in range(n)]; return U(*S)
def cyl(c, r, h, ax='x', rd=.01):
    def f(x, y, z):
        x, y, z = x-c[0], y-c[1], z-c[2]; a, b, d = (x, y, z) if ax == 'x' else (y, x, z) if ax == 'y' else (z, x, y); u, v = L2(b, d)-r+rd, np.abs(a)-h+rd; return L2(np.maximum(u, 0), np.maximum(v, 0))+np.minimum(np.maximum(u, v), 0)-rd
    return f
def tor(c, R, r, ax='x', s=(1, 1)):
    def f(x, y, z):
        x, y, z = x-c[0], y-c[1], z-c[2]; a, b, d = (x, y, z) if ax == 'x' else (y, x, z) if ax == 'y' else (z, x, y); return L2(L2(b*s[0], d*s[1])-R, a)-r
    return f
def pol2(P):
    P = np.array(P, F)
    def f(u, v):
        d = np.full(u.shape, 1e9, F); s = np.ones(u.shape, bool)
        for i in range(len(P)):
            a, b = P[i], P[i-1]; ex, ey = b[0]-a[0], b[1]-a[1]; wx, wy = u-a[0], v-a[1]; t = np.clip((wx*ex+wy*ey)/(ex*ex+ey*ey), 0, 1); bx, by = wx-ex*t, wy-ey*t; d = np.minimum(d, bx*bx+by*by)
            c1, c2, c3 = v >= a[1], v < b[1], ex*wy > ey*wx; s ^= (c1 & c2 & c3) | (~c1 & ~c2 & ~c3)
        return np.sqrt(d)*np.where(s, 1, -1)
    return f
def ext(P, ax, c, h, r=.01):              # polígono extruido: ax='x' -> P en (z,y); 'y' -> (x,z); 'z' -> (x,y)
    g = pol2(P)
    def f(x, y, z):
        u, v, w = (z, y, x) if ax == 'x' else (x, z, y) if ax == 'y' else (x, y, z); a, b = g(u, v)+r, np.abs(w-c)-h+r; return L2(np.maximum(a, 0), np.maximum(b, 0))+np.minimum(np.maximum(a, b), 0)-r
    return f
# ---------- operaciones ----------
def U(*fs, k=0):
    def f(x, y, z):
        d = fs[0](x, y, z)
        for g in fs[1:]:
            e = g(x, y, z)
            if k: h = np.maximum(k-np.abs(d-e), 0)/k; d = np.minimum(d, e)-h*h*k*.25
            else: d = np.minimum(d, e)
        return d
    return f
def S(a, *b, k=0):
    def f(x, y, z):
        d = a(x, y, z)
        for g in b:
            e = -g(x, y, z)
            if k: h = np.maximum(k-np.abs(d-e), 0)/k; d = np.maximum(d, e)+h*h*k*.25
            else: d = np.maximum(d, e)
        return d
    return f
def I(*fs, k=0):
    def f(x, y, z):
        d = fs[0](x, y, z)
        for g in fs[1:]:
            e = g(x, y, z)
            if k: h = np.maximum(k-np.abs(d-e), 0)/k; d = np.maximum(d, e)+h*h*k*.25
            else: d = np.maximum(d, e)
        return d
    return f
def sym(f): return lambda x, y, z: f(np.abs(x), y, z)
def off(f, d): return lambda x, y, z: f(x, y, z)-d
def disp(f, g): return lambda x, y, z: f(x, y, z)+g(x, y, z)
def warp(f, g): return lambda x, y, z: f(*g(x, y, z))
def mov(f, c, rot=None): q = loc(c, rot); return lambda x, y, z: f(*q(x, y, z))
def groove(body, line, w=.008, dep=.014): return lambda x, y, z: np.maximum(np.abs(line(x, y, z))-w, -(body(x, y, z)+dep))       # surco sobre la superficie
# ---------- malla ----------
def mesh(f, lo, hi, vox, tris=None, dens=None, k=1):
    B = 8; lo = np.array(lo, float)-vox*2; n = np.ceil((np.array(hi)+vox*2-lo)/vox/B).astype(int); N = n*B+1
    c = np.stack(np.meshgrid(*[np.arange(k) for k in n], indexing='ij'), -1).reshape(-1, 3); C = lo+(c+.5)*B*vox; d = f(*[C[:, i].astype(F) for i in range(3)])
    near = c[np.abs(d) < B*vox*1.9]
    if not len(near): return None
    a0, a1 = near.min(0), near.max(0)+1; sg = np.sign(d).reshape(n)[a0[0]:a1[0], a0[1]:a1[1], a0[2]:a1[2]]; near = near-a0; lo = lo+a0*B*vox      # solo la caja ocupada
    V = np.repeat(np.repeat(np.repeat(sg, B, 0), B, 1), B, 2)*B*vox; V = np.pad(V, ((0, 1),)*3, mode='edge').astype(F)
    o = np.stack(np.meshgrid(*[np.arange(B+1)]*3, indexing='ij'), -1).reshape(-1, 3)
    for i in range(0, len(near), 700):
        g = (near[i:i+700, None, :]*B+o[None]).reshape(-1, 3); p = lo+g*vox; v = f(*[p[:, k].astype(F) for k in range(3)]); V[g[:, 0], g[:, 1], g[:, 2]] = v
    if V.min() >= 0: return None
    v, t, _, _ = marching_cubes(V, 0); v = (v*vox+lo).astype(F); t = t.astype(np.int32)
    if dens: A = np.linalg.norm(np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]), axis=1).sum()/2; tris = int(np.clip(A*dens, 40, 9000)*k)
    for ag in (4, 6, 8):
        if tris and len(t) > tris*1.1: v, t = fs.simplify(v, t, target_reduction=1-tris/len(t), agg=ag)
    e = vox*.6; g = np.stack([f(*[(v[:, k]+(e if k == i else 0)).astype(F) for k in range(3)])-f(*[(v[:, k]-(e if k == i else 0)).astype(F) for k in range(3)]) for i in range(3)], -1); g /= np.linalg.norm(g, axis=1, keepdims=True)+1e-9
    a, b, c_ = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; fn = np.cross(b-a, c_-a)
    if (fn*g[t[:, 0]]).sum() < 0: t = t[:, ::-1]
    return v.astype(F), g.astype(F), t.astype(np.int32)
def join(L):
    L = [m for m in L if m is not None]; o = 0; T = []
    for m in L: T.append(m[2]+o); o += len(m[0])
    return np.concatenate([m[0] for m in L]), np.concatenate([m[1] for m in L]), np.concatenate(T)
def mirror(m): v, n, t = m; s = np.array([-1, 1, 1], F); return v*s, n*s, t[:, ::-1]
class Pack:                       # {nombre: {v,n,t,extra}} -> cabecera json + int16/int8/uint16
    def __init__(s): s.h = {}; s.b = b''
    def add(s, name, malla, **ex):
        v, n, t = malla; k = float(np.abs(v).max())/32000; assert len(v) < 65536, (name, len(v)); h = {'k': k, 'n': len(v), 't': len(t)*3}
        def put(key, a): s.b += b'\0'*(-len(s.b) % 4); h[key] = len(s.b); s.b += a.tobytes()
        put('p', np.round(v/k).astype('<i2')); put('q', np.clip(np.round(n*127), -127, 127).astype('i1')); put('i', t.astype('<u2'))
        for a, x in ex.items(): put(a, x)
        s.h[name] = h
    def save(s, path): j = json.dumps(s.h, separators=(',', ':')).encode(); j += b' '*(-len(j) % 4); open(path, 'wb').write(struct.pack('<I', len(j))+j+s.b); print(path, len(s.b)//1024, 'KB', sum(h['t'] for h in s.h.values())//3, 'tri')
