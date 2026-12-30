"""Compresor de mallas para datos/*.bin (modo 2 del formato 'BP'). Lo usa 8-empaquetar.py y lo abre js/dades.js.
Cada triángulo se apoya en una arista de los últimos triángulos; el vértice nuevo se predice con el paralelogramo y solo se guarda lo que falla."""
import json, struct
import numpy as np
FI = 15                                                   # aristas recientes que se recuerdan

def ordena(I, n, modo=0):
    """Recorre la malla de vecino en vecino para que casi todos los triángulos compartan una arista reciente con otro ya puesto."""
    T = len(I) // 3; tri = [tuple(I[i * 3:i * 3 + 3]) for i in range(T)]; E = {}
    for t, (a, b, c) in enumerate(tri):
        for u, v in ((a, b), (b, c), (c, a)): E.setdefault((u, v), []).append(t)
    fet = bytearray(T); vist = bytearray(n); out = []; F = []; s = 0
    while len(out) < T:
        k = None
        for j in range(len(F) - 1, max(-1, len(F) - 1 - FI), -1) if modo else range(max(0, len(F) - FI), len(F)):
            u, v = F[j]; L = E.get((v, u))
            if not L: continue
            for t in L:
                if fet[t]: continue
                a, b, c = tri[t]; w = a if a not in (u, v) else b if b not in (u, v) else c
                if vist[w]: k = (t, v, u, w); break
                if k is None: k = (t, v, u, w)
            if k and vist[k[3]]: break
        if k is None:
            while fet[s]: s += 1
            t = s; a, b, c = tri[t]
        else: t, a, b, c = k
        fet[t] = 1; out.append((a, b, c)); vist[a] = vist[b] = vist[c] = 1
        if k is None: F.append((a, b))
        F.append((b, c)); F.append((c, a)); F = F[-FI:]
    return out

def malla(P, N, A, tris, n):
    """Devuelve los códigos y los residuos de una malla. A: atributos por vértice, uint8 (n, x)."""
    nou = [-1] * n; ordre = []; F = []; V = []; cod = bytearray(); ex = []; pred = []       # pred: (tipo, a, b, c) con índices nuevos
    def posa(v, pr):
        if nou[v] < 0: nou[v] = len(ordre); ordre.append(v); pred.append(pr); return True
        return False
    for a, b, c in tris:
        f = 15
        for j in range(1, len(F) + 1):
            if F[-j][0] == b and F[-j][1] == a: f = j - 1; break
        if f < 15:
            o = F[-1 - f][2]; na, nb = nou[a], nou[b]
            if posa(c, (2, na, nb, nou[o])): g = 0
            else:
                g = next((j for j in range(1, len(V) + 1) if V[-j] == c), 15)
                if g == 15: ex.append(len(ordre) - 1 - nou[c])
            cod.append(f << 4 | g)
        else:
            g = 0; w = []
            for m, v in enumerate((a, b, c)):
                if posa(v, (1, len(ordre) - 1, 0, 0)): g |= 1 << m
                else: ex.append(len(ordre) - 1 - nou[v])
            cod.append(240 | g); F.append((a, b, c))
        F.append((b, c, a)); F.append((c, a, b)); F = F[-15:]
        for v in (c,) if f < 15 else (a, b, c):
            if v in V: V.remove(v)
            V.append(v)
        V = V[-14:]
    for v in range(n):
        if nou[v] < 0: posa(v, (1, len(ordre) - 1, 0, 0))
    o = np.array(ordre); P = P[o].astype(int); N = N[o].astype(int); A = A[o]; pr = np.array(pred); k, a, b, c = pr.T; z = np.zeros((1, 1), int)
    base = np.where((k == 2)[:, None], P[a] + P[b] - P[c], np.where((a >= 0)[:, None], P[a], 0)); R = P - base
    nb = np.where((k == 2)[:, None], (N[a] + N[b]) >> 1, np.where((a >= 0)[:, None], N[a], 0)); Q = (N - nb) & 255
    ab = np.where((a >= 0)[:, None], A[a], 0) if A.shape[1] else A; B = (A.astype(int) - ab) & 255
    R = (R + 32768) % 65536 - 32768; Z = np.where(R < 0, -2 * R - 1, 2 * R).astype('<u2')
    return bytes(cod), np.array(ex, '<u2'), Z, Q.astype('u1'), B.astype('u1')

def codifica(b, pas=None, modo=0):
    """b: archivo de modelos sin comprimir. Devuelve el cuerpo del modo 2, listo para zlib."""
    m = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + m]); o = 4 + m; C, E, Zs, Qs, Bs = [], [], [], [], []
    for k, q in h.items():
        if k == '_': continue
        n, t = q['n'], q['t']; I = np.frombuffer(b, '<u2', t, o + q['i']).tolist(); P = np.frombuffer(b, '<i2', n * 3, o + q['p']).reshape(-1, 3); N = np.frombuffer(b, 'i1', n * 3, o + q['q']).reshape(-1, 3)
        s = 0; lim = pas or (2.6e-4 if q['k'] < 2e-4 else 2.4e-3 if q['k'] < 2e-3 else 0)
        while q['k'] * 2 ** (s + 1) <= lim: s += 1
        if s: P = np.round(P / 2 ** s).astype('<i2'); q['k'] = float(f"{q['k'] * 2 ** s:.8g}")
        A = [np.frombuffer(b, 'u1', n * w, o + q[a]).reshape(n, w) for a in q if a not in 'kntpqi' for w in [4 if a in 'jw' else 1]]; A = np.concatenate(A, 1) if A else np.zeros((n, 0), 'u1')
        c, e, Z, Q, B = malla(P, N, A, ordena(I, n, modo), n); C.append(c); E.append(e); Zs.append(Z); Qs.append(Q); Bs.append(B)
    j = json.dumps(h, separators=(',', ':'), ensure_ascii=False).encode(); j += b' ' * (m - len(j)) if len(j) <= m else b''
    assert len(j) == m, 'cabecera'
    E = np.concatenate(E); pl = lambda L, f: b''.join(f(x) for x in L)
    return b[:4] + j + b''.join(C) + (E & 255).astype('u1').tobytes() + (E >> 8).astype('u1').tobytes() + pl(Zs, lambda Z: (Z & 255).astype('u1').T.tobytes()) + pl(Zs, lambda Z: (Z >> 8).astype('u1').T.tobytes()) + pl(Qs, lambda Q: Q.T.tobytes()) + pl(Bs, lambda B: B.T.tobytes())
