"""Último paso: comprime datos/*.bin y parte los edificios de la ciudad en 36 zonas (datos/z00.bin … z55.bin).
Uso: python3 herramientas/8-empaquetar.py [carpeta con los .bin sin comprimir]   (por defecto, datos/)

Formato: 'BP', modo (0 tal cual, 1 bytes pares y luego impares, 2 mallas de herramientas/malla.py), 0, tamaño original (uint32) y un bloque zlib.
En el juego lo lee js/dades.js. Los edificios altos y los icónicos van en ciudad.bin porque se ven desde lejos."""
import sys, os, json, struct, glob, zlib
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from malla import codifica
try:
    from zopfli.zlib import compress as zop
except ImportError:
    zop = None
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAL = os.path.join(AQUI, 'datos')
ORG, BC, ZB = -6528, 256, [0, 8, 17, 25, 34, 42, 51]        # los mismos de js/ciudad.js

def es_malla(b):
    try: return all(k == '_' or 'p' in q for k, q in json.loads(b[4:4 + struct.unpack('<I', b[:4])[0]]).items())
    except Exception: return False

def pack(nom, b):
    a = np.frombuffer(b + b'\0' * (len(b) % 2), 'u1'); s = a.reshape(-1, 2).T.tobytes()
    best = min(((zlib.compress(d, 9), m, d) for m, d in ((0, b), (1, s)) + (((2, codifica(b, None, 1)),) if es_malla(b) else ())), key=lambda q: len(q[0]))
    z = zop(best[2], numiterations=5) if zop and len(b) < 9e6 else best[0]
    if len(z) > len(best[0]): z = best[0]
    open(os.path.join(SAL, nom), 'wb').write(b'BP' + bytes([best[1], 0]) + struct.pack('<I', len(b)) + z); return nom, len(b), len(z)

def ciudad(b):
    n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); S = {k: np.frombuffer(b, '<i2', l, 4 + n + o * 2) for k, (o, l) in h['sec'].items()}
    P, L, i = S['bld'], [], 0
    while i < len(P): m = int(P[i + 4]); L.append(P[i:i + 5 + m * 2]); i += 5 + m * 2
    ico = S['ico'].reshape(-1, 3); idx = [int(a) * 10000 + int(c) for a, c, _ in ico]; core = list(dict.fromkeys(idx)); si = set(core)
    core += [k for k, q in enumerate(L) if k not in si and (q[0] * .1 > 55 or (q[2] & 15) == 8)]; si = set(core); new = {k: j for j, k in enumerate(core)}
    z = lambda v: next(j for j in range(6) if v < ZB[j + 1] or j == 5); Z = {}
    for k, q in enumerate(L):
        if k in si: continue
        i, j = (int((q[5 + e] * .2 - ORG) // BC) for e in (0, 1)); Z.setdefault((z(j), z(i)), []).append(q)
    S['bld'] = np.concatenate([L[k] for k in core]); S['ico'] = np.array([[new[k] // 10000, new[k] % 10000, t] for k, (_, _, t) in zip(idx, ico)], '<i2').ravel()
    sec, o, D = {}, 0, []
    for k, v in S.items(): sec[k] = [o, len(v)]; o += len(v); D.append(v.astype('<i2').tobytes())
    h['sec'] = sec; h['zones'] = [f'{j}{i}' for j, i in sorted(Z)]; t = json.dumps(h, ensure_ascii=False, separators=(',', ':')).encode(); t += b' ' * (-(4 + len(t)) % 4)
    print('edificios', len(L), '· en el núcleo', len(core), '· zonas', len(Z))
    return [('ciudad.bin', struct.pack('<I', len(t)) + t + b''.join(D))] + [(f'z{j}{i}.bin', np.concatenate(q).astype('<i2').tobytes()) for (j, i), q in Z.items()]

if __name__ == '__main__':
    ent = sys.argv[1] if len(sys.argv) > 1 else SAL; T = []
    for f in sorted(glob.glob(os.path.join(ent, '*.bin'))):
        b = open(f, 'rb').read()
        if b[:2] == b'BP': continue                       # ya comprimido
        T += ciudad(b) if os.path.basename(f) == 'ciudad.bin' else [(os.path.basename(f), b)]
    with ProcessPoolExecutor() as ex: R = list(ex.map(pack, *zip(*T)))
    for q in R:
        if q[0][0] != 'z': print(*q)
    print('zonas', sum(q[2] for q in R if q[0][0] == 'z' and q[0][1].isdigit()), '· total', sum(q[2] for q in R))
