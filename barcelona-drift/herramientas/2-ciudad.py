"""Convierte los datos de Overture/OSM (1-descargar.py) y el relieve en datos/ciudad.bin.
Uso: python3 2-ciudad.py <carpeta con los .parquet> <salida.bin>
Unidades: 0,2 m en Int16 (alturas en 0,1 m), origen en 41.402 N 2.155 E, x = este, y = sur."""
import sys, json, struct, math, io, urllib.request, collections
import numpy as np, pyarrow.parquet as pq, shapely, shapely.ops, shapely.geometry
from shapely import STRtree
from PIL import Image
D, OUT = sys.argv[1], sys.argv[2]
LAT, LON = 41.402, 2.155
KX, KY = 111320*math.cos(math.radians(LAT)), 111132
HALF = 6500
T = lambda g: shapely.transform(g, lambda c: np.column_stack([(c[:,0]-LON)*KX, (LAT-c[:,1])*KY]))
load = lambda n: pq.read_table(f'{D}/{n}.parquet').to_pylist()
geo = lambda r: T(shapely.from_wkb(r['geometry']))
BOX = shapely.box(-HALF, -HALF, HALF, HALF)
q = lambda v: int(max(-32767, min(32767, round(v*5))))
qh = lambda v: int(max(-32767, min(32767, round(v*10))))
sec = collections.OrderedDict()
def polys(g):
    return [p for p in (getattr(g, 'geoms', [g])) if p.geom_type == 'Polygon' and p.area > 1]
def ring(r):
    c = np.asarray(r.coords)[:-1]
    out = [len(c)]
    for x, y in c: out += [q(x), q(y)]
    return out
flags = lambda r: {v for f in (r.get('road_flags') or []) for v in f['values']}
name = lambda r: ((r.get('names') or {}).get('primary') or '')

# ---------- calles por las que se circula ----------
CLS = {'motorway':0,'trunk':0,'primary':1,'secondary':2,'tertiary':3,'residential':4,'unclassified':4,'living_street':5,'service':6,'pedestrian':7,'track':8}
WID = [13, 13, 11, 8.5, 6.5, 5, 4, 7, 4.5]
WALK = {'footway','path','cycleway','steps','bridleway','unknown'}      # paseos con nombre: van a la red como clase 9 (ya se pintan en «paths»)
segs = load('segment'); names = ['']; nidx = {'':0}; nodes = {}; npos = []; edges = []; ways = []; drive = []; low = []; tun = []; bad = {'is_tunnel','is_indoor','is_abandoned','is_under_construction'}
bw = STRtree([geo(r) for r in load('building')]); bwg = bw.geometries
use = collections.Counter()
road = []; RN = {name(s) for s in segs if s['class'] in CLS and not flags(s) & bad}      # nombres que ya tiene una calle
for s in segs:
    c = s['class']
    walk = c in WALK and name(s) and name(s) not in RN and s['subclass'] not in ('sidewalk','crosswalk')
    if s['subtype'] != 'road' or not (c in CLS or walk): continue
    f = flags(s); t = 'is_tunnel' in f and c in CLS and CLS[c] < 6 and not f & {'is_indoor','is_abandoned','is_under_construction'}
    if f & bad and not t: continue
    if s['subclass'] in ('parking_aisle','driveway') and not name(s): continue
    g = geo(s)
    if not g.intersects(BOX): continue
    road.append((s, g))
    for k in s['connectors']: use[k['connector_id']] += 1
for s, g in road:
    k = CLS.get(s['class'], 9); w = WID[k] if k < 9 else 3; tn = 'is_tunnel' in flags(s)
    if s['subclass'] == 'link': w = 6
    for r in s['width_rules'] or []:
        if r['value'] and 2.5 <= r['value'] <= 30: w = r['value']
    one = any(a['access_type'] == 'denied' and (a.get('when') or {}).get('heading') == 'backward' and not (a.get('when') or {}).get('mode') for a in s['access_restrictions'] or [])
    nm = name(s)
    if nm not in nidx: nidx[nm] = len(names); names.append(nm)
    cs = [c for c in sorted(s['connectors'], key=lambda c: c['at']) if use[c['connector_id']] > 1 or c['at'] in (0, 1)]
    for a, b in zip(cs, cs[1:]):
        if b['at'] - a['at'] < 1e-6: continue
        l = shapely.ops.substring(g, a['at'], b['at'], normalized=True)
        l = l.simplify(.3)
        if l.length < .5 or not l.within(BOX): continue
        ids = []
        for c, p in ((a, l.coords[0]), (b, l.coords[-1])):
            if c['connector_id'] not in nodes: nodes[c['connector_id']] = len(npos); npos.append(p)
            ids.append(nodes[c['connector_id']])
        if tn and not (k >= 2 and l.length < 700 and sum(l.intersection(bwg[j]).length for j in bw.query(l)) > 4): tun.append((ids, k, one, False, w, nidx[nm], l)); continue      # los pasos bajo edificios quedan a pie de calle, con la casa encima
        edges.append((ids, k, one, 'is_bridge' in flags(s), w, nidx[nm], l))
        if k < 6: drive.append(l.buffer(1.5))
        else: low.append(l.buffer(1.5 if k < 9 else 1.1))
# las calles sin nombre heredan el de la calle de la que son continuación
for _ in range(6):
    at = collections.defaultdict(list); ch = 0
    for i, e in enumerate(edges):
        for n in e[0]: at[n].append(i)
    for i, e in enumerate(edges):
        if e[5] or e[1] > 5: continue
        c = [edges[j][5] for n in e[0] for j in at[n] if edges[j][5] and edges[j][1] == e[1]]
        if c: edges[i] = e[:5] + (collections.Counter(c).most_common(1)[0][0], e[6]); ch += 1
    if not ch: break
# las islas de calles peatonales se enlazan con la red (en la realidad las une un paso de peatones)
def comps():
    par = list(range(len(npos)))
    def fd(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    for e in edges: par[fd(e[0][0])] = fd(e[0][1])
    return [fd(i) for i in range(len(npos))]
used = {n for e in edges for n in e[0]}
for it in range(4):
    C = comps(); main = collections.Counter(C[n] for n in used).most_common(1)[0][0]
    mn_ = [n for n in used if C[n] == main]; mt = STRtree([shapely.Point(npos[n]) for n in mn_]); isl = collections.defaultdict(list); add = 0
    for n in used:
        if C[n] != main: isl[C[n]].append(n)
    for ns in isl.values():
        cand = sorted((math.dist(npos[n], npos[mn_[j]]), n, mn_[j]) for n in ns for j in mt.query(shapely.Point(npos[n]).buffer(60 + it*60)))
        for d, a, b in cand[:40]:
            l = shapely.LineString([npos[a], npos[b]])
            if d < .5 or (it < 3 and sum(l.intersection(bwg[j]).length for j in bw.query(l)) > .5): continue
            edges.append(([a, b], 9, False, False, 3, 0, l)); add += 1; break
    print('islas', len(isl), 'enlazadas', add)
o = []
for (a, b), k, one, br, w, n, l in edges:
    o += [a, b, k | one << 4 | br << 5, qh(w), n, len(l.coords)]
    for x, y in l.coords: o += [q(x), q(y)]
sec['edges'] = o
print('nodos', len(npos), 'tramos', len(edges), 'túneles', len(tun), round(sum(e[6].length for e in tun)))
o = []
for (a, b), k, one, br, w, n, l in tun:
    o += [a, b, k | one << 4, qh(w), n, len(l.coords)]
    for x, y in l.coords: o += [q(x), q(y)]
sec['tun'] = o
sec['nodes'] = [v for p in npos for v in (q(p[0]), q(p[1]))]

# ---------- pasos de cebra, carriles bici, paseos, vias ----------
o = []; cnt = collections.Counter()
for s in segs:
    if flags(s) & bad: continue
    c, sc = s['class'], s['subclass']
    t = 0 if sc == 'crosswalk' else 1 if c == 'cycleway' else 2 if (s['subtype'] == 'rail' and c == 'tram') else 3 if (s['subtype'] == 'rail' and c == 'standard_gauge') else 4 if c in ('footway','path') and sc is None else 5 if c == 'steps' else None
    if t is None: continue
    g = geo(s)
    if not g.intersects(BOX): continue
    g = g.simplify(.3).intersection(BOX)
    for l in getattr(g, 'geoms', [g]):
        if l.geom_type != 'LineString' or l.length < 1: continue
        cnt[t] += 1; o += [t, len(l.coords)] + [q(v) for p in l.coords for v in p]
sec['paths'] = o; print('paths', cnt)

# ---------- suelos ----------
AT = {'wood':10,'forest':10,'grass':1,'garden':1,'flowerbed':1,'meadow':1,'village_green':1,'park':2,'dog_park':3,'plaza':4,'pedestrian':4,'pitch':5,'playground':6,'heath':1,'scrub':1,'grassland':1,'sand':7,'beach':7,'railway':8}
o = []; ar = []
for n in ('land_use','land','water'):
    for r in load(n):
        g = geo(r)
        if 'Polygon' not in g.geom_type or not g.intersects(BOX): continue
        t = AT.get(r['class']) if n != 'water' else (None if r['class'] == 'swimming_pool' or r['subtype'] == 'reservoir' else 9)
        if t is None: continue
        g = g.simplify(.4).intersection(BOX)
        for p in polys(g):
            if p.area > 8: ar.append((t, p))
ORD = {10:-1,2:0,4:1,3:2,7:3,1:4,6:5,5:6,8:7,9:8}
ar.sort(key=lambda a: (ORD[a[0]], -a[1].area))
for t, p in ar:
    o += [t, 1+len(p.interiors)] + ring(p.exterior)
    for i in p.interiors: o += ring(i)
sec['areas'] = o
water = shapely.union_all([p for t, p in ar if t == 9 and p.area > 20000]); shapely.prepare(water)
print('agua', round(water.area), 'areas', collections.Counter(t for t, _ in ar))

# ---------- edificios ----------
B = load('building'); P = load('building_part'); parts = collections.defaultdict(list)
for p in P: parts[p['building_id']].append(p)
tr = STRtree(drive); tl = STRtree(low); o = []; nb = 0; allb = []; rep = {}
ROOF = {'pyramidal':1,'dome':2,'onion':2,'gabled':3,'hipped':3}
def emit(g, h, mn, style, roof, rh):
    global nb
    if mn <= 3:                              # lo que corta una calle se levanta (porche) o se recorta
        cut = [t_[1][i] for t_ in ((tr, drive), (tl, low)) for i in t_[0].query(g) if t_[1][i].intersection(g).area > 4]
        if cut and h > 6: mn = 4.8
        elif cut: g = g.difference(shapely.union_all(cut).buffer(.4))
    for p in polys(g.simplify(.35)):
        if p.area < 14 and h < 60: continue
        r = ring(shapely.geometry.polygon.orient(p, 1).exterior)
        if r[0] > 400: continue
        o.extend([qh(h), qh(mn), style | roof << 4, qh(rh)] + r); nb += 1; allb.append(p)
import shapely.geometry, shapely.ops
FUERA = {'Monument a Colom'}
# edificios icónicos: js/icones.js los dibuja sobre su planta real; aquí solo se guarda la planta (choques y mapa). nombre o posición -> número
ICO = {'W Barcelona':0,'Torre Glòries':1,'Hotel Arts':2,'Torre Mapfre':3,'Arc de Triomf':4,'Palau Nacional':5,'Catedral de la Santa Creu i Santa Eulàlia':6,'World Trade Center Barcelona':7,'Arenas de Barcelona':8,'Palau Sant Jordi':9,
    "Edifici d'Administració":10,'Basílica de Santa Maria del Mar':11,'Casa de les Punxes':12,'Mercat de Santa Caterina':13,'Mercat de Sant Josep - La Boqueria':14,'Disseny Hub Barcelona (DHUB)':15,'Mercat dels Encants':16,'Estació de França':17,
    'Duana del Port de Barcelona':19,'Torre de Collserola':20,'Castell dels Tres Dragons':21,'Temple Expiatori del Sagrat Cor':22,"Museu d'Art Contemporani de Barcelona":24,"El Peix d'Or":29,'Torre de Comunicacions de Montjuïc':30,'Diagonal Zero Zero':31}
ICP = [(2.12281,41.38088,23),(2.22105,41.41113,25),(2.15567,41.36476,26),(2.17531,41.38763,27),(2.16476,41.39133,28)]
ALT = {0:30,2:154,3:154,4:29,5:26,6:26,7:34,8:28,9:24,10:14,11:27,12:22,13:12,14:12,15:24,16:18,17:16,19:18,20:10,21:18,22:30,23:34,24:18,25:20,26:14,27:22,28:22,29:12,30:9,31:110}
ico = []
def icon(r, g):
    c = g.centroid; k = ICO.get(name(r))
    for lo, la, i in ICP:
        if abs(c.x-(lo-LON)*KX) < 9 and abs(c.y-(LAT-la)*KY) < 9 and g.area > 600: k = i
    return k
SAG = 'Basílica de la Sagrada Família'
for r in B:
    g = geo(r)
    if not g.within(BOX) or 'Polygon' not in g.geom_type: continue
    if r['class'] in ('roof','carport','kiosk'): continue
    if name(r) in FUERA: continue        # lo modela lugares.js
    k = icon(r, g)
    if k is not None:
        i0 = nb; ps = parts.get(r['id'], []); mn = 18 if k == 16 else 4.8 if k == 25 else 9 if k == 29 else 0
        if k == 4: 
            for p in ps:
                if not p['min_height']: emit(geo(p), 29, 0, 7, 0, 0)
        elif k == 20: emit(g.centroid.buffer(4.5, 3), 10, 0, 7, 0, 0)
        else: emit(shapely.Polygon(max(polys(g), key=lambda q: q.area).exterior), ALT.get(k) or r['height'], mn, 7, 0, 0)
        for i in range(i0, nb): ico.extend([i // 10000, i % 10000, k])
        continue
    ps = parts.get(r['id'], []); n = name(r); hp = [p for p in ps if p['height']]
    fl = r['num_floors'] or max([p['num_floors'] or 0 for p in ps], default=0)
    c = g.centroid
    if n == SAG or n.startswith('Catedral') or 'Arc de Triomf' in n or len(hp) >= 4:
        st = 8 if n == SAG or n.startswith('Catedral') else 9 if 'Arc de' in n else 7
        for p in ps:
            if not p['height']: continue
            rf = ROOF.get(p['roof_shape'], 0)
            emit(geo(p), p['height'], p['min_height'] or 0, st, rf, min(p['roof_height'] or (5 if rf else 0), p['height']*.6))
        continue
    h = r['height'] or (fl*3.15 + 1.4 if fl else 0)
    if not h: h = 4 if g.area < 60 else 9 if g.area < 2500 else 12
    if n == 'Palau Nacional': h = 26
    h = max(h, 2.6)
    if n == 'Torre Glòries': st = 10
    elif h > 60: st = 6
    elif g.area > 1800 and h < 16: st = 7
    elif h > 38: st = 6
    else:  # 0-2 Eixample, 3-4 Ciutat Vella / Barceloneta, 5 moderno
        k = int(abs(c.x*7.3 + c.y*3.1)) % 10; X, Y = c.x + (LON-2.175)*KX, c.y - (LAT-41.3885)*KY
        old = -480 < X < 1700 and Y > 60 and Y > X*.1; eix = -3300 < X < 1900 and -3000 < Y < 900 or old
        st = (3 if k < 5 else 4) if old and k < 9 else 5 if k > 7 or (not eix and k > 2) else k % 3
    mn = 0; f = 0
    if h > 6:
        for i in tr.query(g):
            if drive[i].intersection(g).area > 12: mn = 4.8; break
        if not mn:                       # pasajes y porches: la calle pasa por debajo
            for i in tl.query(g):
                if low[i].intersection(g).area > 8: mn = 4.8; break
    elif any(drive[i].intersection(g).area > 6 for i in tr.query(g)): continue
    else:
        cut = [low[i] for i in tl.query(g) if low[i].intersection(g).area > 3]
        if cut: g = g.difference(shapely.union_all(cut).buffer(.4))
        if g.is_empty: continue
    emit(g, h, mn, st, 2 if st == 10 else 0, 52 if st == 10 else 0)
sec['bld'] = o; sec['ico'] = ico; print('edificios', nb, 'iconos', sorted(set(ico[2::3])), len(ico)//3)

# ---------- puntos ----------
bt = STRtree(allb); rt = STRtree([e[6].buffer(max(0, e[4]/2-.3)) for e in edges if e[1] != 7]); rg = rt.geometries
def free(p, road=True):
    return not any(allb[i].contains(p) for i in bt.query(p)) and not (road and any(rg[i].contains(p) for i in rt.query(p)))
def pts(rows, f=True):
    o = []
    for r in rows:
        p = geo(r)
        if p.geom_type == 'Point' and p.within(BOX) and (not f or free(p)): o += [q(p.x), q(p.y)]
    return o
land = load('land'); inf = load('infrastructure'); by = collections.defaultdict(list)
for r in inf: by[r['class']].append(r)
sec['trees'] = pts([r for r in land if r['class'] == 'tree'])
for k, c in dict(signals='traffic_signals', bench='bench', bikes='bicycle_rental', bins='recycling', lamps='street_lamp', bus='bus_stop', font='drinking_water').items(): sec[k] = pts(by[c], c != 'traffic_signals')

# ---------- relieve: 221 x 221 cada 60 m ----------
Z = 14; N = 2**Z
def tile(x, y): return ((x+180)/360*N, (1-math.asinh(math.tan(math.radians(y)))/math.pi)/2*N)
tx0, ty0 = map(int, tile(LON-.083, LAT+.062)); tx1, ty1 = map(int, tile(LON+.083, LAT-.062))
im = np.zeros(((ty1-ty0+1)*256, (tx1-tx0+1)*256))
for ty in range(ty0, ty1+1):
    for tx in range(tx0, tx1+1):
        a = np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{tx}/{ty}.png').read())).convert('RGB')).astype(float)
        im[(ty-ty0)*256:(ty-ty0+1)*256, (tx-tx0)*256:(tx-tx0+1)*256] = a[...,0]*256+a[...,1]+a[...,2]/256-32768
G = 221; H = np.zeros((G, G))
for j in range(G):
    for i in range(G):
        x, y = -6600+i*60, -6600+j*60
        a, b = tile(LON+x/KX, LAT-y/KY); c, r = int((a-tx0)*256), int((b-ty0)*256)
        H[j, i] = np.percentile(im[max(0,r-7):r+8, max(0,c-7):c+8], 30)   # el suelo, no las azoteas
def blur(H, n):
    for _ in range(n):
        P_ = np.pad(H, 1, mode='edge'); H = (P_[1:-1,1:-1]*2+P_[:-2,1:-1]+P_[2:,1:-1]+P_[1:-1,:-2]+P_[1:-1,2:])/6
    return H
H = blur(np.maximum(H, 2.0), 5)
for j in range(G):
    for i in range(G):
        d = water.distance(shapely.Point(-6600+i*60, -6600+j*60))
        if d < 200 and H[j, i] < 14: H[j, i] = 2 + (H[j, i]-2)*min(1, d/200)
sec['height'] = [int(round(v*10)) for v in blur(H, 1).ravel()]
print('altura', H.min(), H.max())

head = {'names': names, 'sec': {}}; buf = b''
for k, v in sec.items():
    head['sec'][k] = [len(buf)//2, len(v)]; buf += np.asarray(v, dtype='<i2').tobytes()
j = json.dumps(head, ensure_ascii=False).encode(); j += b' '*(-len(j) % 4)
open(OUT, 'wb').write(struct.pack('<I', len(j)) + j + buf)
print({k: len(v) for k, v in sec.items()}, 'total', len(buf)+len(j), 'nodos', len(npos), 'tramos', len(edges))
