// Barcelona: lee datos/ciudad.bin y construye suelo, edificios, árboles y colisiones.
import * as THREE from 'three';
import { Signals } from './cruces.js';
import { groundDetail } from './relieve.js';
import { Metro } from './metro.js';
import { Tunnels } from './tunels.js';
import { motoGeo, quioscGeo, lotGeo, quioscMat, fontGeo, place, MOTOC } from './mobles.js';
export const HALF = 6480, U = .2;
const CH = 128, NC = 102, ORG = -6528, CELL = 16, NF = NC * CH / CELL;   // suelo
const BC = 256;                                                        // edificios y árboles
const SENSE = ['45', '55'];                                          // zonas de mar, sin edificios
const ZB = [0, 8, 17, 25, 34, 42, 51], ZW = i => ORG + ZB[i] * BC;        // la ciudad se baja en 6 × 6 zonas de unos 2 km
export const rnd = s => { s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d); s = Math.imul(s ^ s >>> 12, 0x297a2d39); return ((s ^ s >>> 15) >>> 0) / 4294967296; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export class City {
  constructor(buf, uni, renderer) {
    this.r = renderer;
    this.uni = uni;                       // uniforms compartidos: noche, tiempo
    const n = new DataView(buf).getUint32(0, true);
    const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
    const S = k => new Int16Array(buf, 4 + n + head.sec[k][0] * 2, head.sec[k][1]); this.Z = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) this.Z.push({ id: `${j}${i}`, x0: ZW(i), z0: ZW(j), x1: ZW(i + 1), z1: ZW(j + 1), i, j, st: SENSE.includes(`${j}${i}`) ? 2 : 0 }); this.fet = 0;
    this.names = head.names; this.S = S;
    this.group = new THREE.Group();
    this.relief(S('height')); this.graph(S('nodes'), S('edges'));
    this.paths = this.lines(S('paths')); this.areas = this.polys(S('areas')); this.blds = this.readBuildings(S('bld')); { const a = S('ico'); this.ico = {}; for (let i = 0; i < a.length; i += 3) { const b = this.blds[a[i] * 10000 + a[i + 1]]; b.ico = a[i + 2] + 1; (this.ico[a[i + 2]] ||= []).push(b); } }
    this.gridPaint(); this.walls = new Map(); this.key = (x, z) => ((x + 8000) >> 4) * 2000 + ((z + 8000) >> 4);
    this.chamfers(S('areas')); this.low1 = false; this.tn = new Tunnels(this); this.gridTun(); this.mt = new Metro(this, S);
  }
  // ---------- relieve ----------
  relief(H) {
    const g = 221, f = this.HF = new Float32Array((NF + 1) ** 2);
    const at = (i, j) => H[clamp(j, 0, g - 1) * g + clamp(i, 0, g - 1)] * .1;
    const w = t => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6];
    for (let j = 0; j <= NF; j++) for (let i = 0; i <= NF; i++) {
      const x = (ORG + i * CELL + 6600) / 60, y = (ORG + j * CELL + 6600) / 60, a = Math.floor(x), b = Math.floor(y), wx = w(x - a), wy = w(y - b);
      let s = 0; for (let q = 0; q < 4; q++) for (let p = 0; p < 4; p++) s += at(a - 1 + p, b - 1 + q) * wx[p] * wy[q];
      f[j * (NF + 1) + i] = s;
    }
  }
  // altura para quien circula: con low1 (el jugador va por un túnel) es la calzada de abajo; en las rampas, la rampa
  h(x, z) { if (!this.tn) return this.hr(x, z); if (this.mt?.on) return this.mt.y(x, z); if (this.low1) { const y = this.tn.y(x, z); if (y != null) return y; } return this.hr(x, z) - this.tn.ramp(x, z) - (this.mt ? this.mt.ramp(x, z) : 0); }
  hr(x, z) {
    const u = clamp((x - ORG) / CELL, 0, NF - .001), v = clamp((z - ORG) / CELL, 0, NF - .001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * (NF + 1) + i, f = this.HF;
    const p = f[k], q = f[k + 1], r = f[k + NF + 1], s = f[k + NF + 2];
    return a > b ? p + (q - p) * a + (s - q) * b : p + (r - p) * b + (s - r) * a;
  }
  // ---------- grafo de calles ----------
  graph(N, E) {
    this.nx = i => N[i * 2] * U; this.nz = i => N[i * 2 + 1] * U; this.nn = N.length / 2;
    this.edges = []; this.adj = Array.from({ length: this.nn }, () => []); this.deg = new Uint8Array(this.nn);
    for (let i = 0; i < E.length;) {
      const a = E[i], b = E[i + 1], f = E[i + 2], w = E[i + 3] * .1, nm = E[i + 4], n = E[i + 5]; i += 6;
      const p = new Float32Array(n * 2), L = new Float32Array(n);
      for (let k = 0; k < n * 2; k++) p[k] = E[i + k] * U; i += n * 2;
      for (let k = 1; k < n; k++) L[k] = L[k - 1] + Math.hypot(p[k * 2] - p[k * 2 - 2], p[k * 2 + 1] - p[k * 2 - 1]);
      const e = { id: this.edges.length, a, b, cls: f & 15, one: !!(f & 16), br: !!(f & 32), w, nm, p, L, len: L[n - 1] };
      this.edges.push(e); this.adj[a].push(e); this.adj[b].push(e); if (e.cls < 6) { this.deg[a]++; this.deg[b]++; }
    }
  }
  at(e, s, o = {}) {             // punto y dirección a s metros del inicio
    const L = e.L; let k = 1; while (k < L.length - 1 && L[k] < s) k++;
    const d = L[k] - L[k - 1] || 1, t = clamp((s - L[k - 1]) / d, 0, 1), p = e.p, x0 = p[k * 2 - 2], z0 = p[k * 2 - 1], x1 = p[k * 2], z1 = p[k * 2 + 1];
    o.x = x0 + (x1 - x0) * t; o.z = z0 + (z1 - z0) * t; o.dx = (x1 - x0) / d; o.dz = (z1 - z0) / d; return o;
  }
  near(x, z, max = 40, maxCls = 8) {        // tramo de calle más cercano
    let best = null, bd = max; const c = max > CH ? this.cellsAt(x, z, 1) : this.cellsR(x, z, max);
    for (const g of c) for (const e of g.e) {
      if (e.cls > maxCls) continue; const p = e.p, B = e.bb; if (x < B[0] - bd || x > B[2] + bd || z < B[1] - bd || z > B[3] + bd) continue;
      for (let k = 2; k < p.length; k += 2) {
        const ax = p[k - 2], az = p[k - 1], bx = p[k] - ax, bz = p[k + 1] - az, l2 = bx * bx + bz * bz || 1, t = clamp(((x - ax) * bx + (z - az) * bz) / l2, 0, 1), d = Math.hypot(x - ax - bx * t, z - az - bz * t);
        if (d < bd) { bd = d; best = { e, d, s: e.L[k / 2 - 1] + t * Math.sqrt(l2), x: ax + bx * t, z: az + bz * t }; }
      }
    } return best;
  }
  route(x0, z0, x1, z1) {        // Dijkstra con montículo; un patinete puede ir en contra dirección
    const A = this.near(x0, z0, 200), B = this.near(x1, z1, 200); if (!A || !B) return [[x0, z0], [x1, z1]];
    const D = new Float32Array(this.nn).fill(1e9), from = new Array(this.nn), H = [];
    const push = (d, n) => { let i = H.length; H.push([d, n]); while (i) { const p = i - 1 >> 1; if (H[p][0] <= H[i][0]) break;[H[p], H[i]] = [H[i], H[p]]; i = p; } };
    const pop = () => { const r = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (; ;) { let c = i * 2 + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= H[i][0]) break;[H[c], H[i]] = [H[i], H[c]]; i = c; } } return r; };
    const g = n => Math.hypot(this.nx(n) - x1, this.nz(n) - z1);
    D[A.e.a] = A.s; D[A.e.b] = A.e.len - A.s; push(D[A.e.a] + g(A.e.a), A.e.a); push(D[A.e.b] + g(A.e.b), A.e.b);
    const done = new Uint8Array(this.nn);
    while (H.length) {
      const n = pop()[1]; if (done[n]) continue; done[n] = 1; if (n === B.e.a || n === B.e.b) { B.n = n; break; }
      for (const e of this.tn.adj.has(n) ? [...this.adj[n], ...this.tn.adj.get(n)] : this.adj[n]) { const m = e.a === n ? e.b : e.a, d = D[n] + e.len * (e.cls === 6 ? 1.4 : e.cls === 9 ? 1.6 : e.cls === 0 ? 1.3 : 1); if (d < D[m]) { D[m] = d; from[m] = e; push(d + g(m), m); } }
    }
    if (B.n === undefined) return [[x0, z0], [x1, z1]];
    const out = [[x1, z1], [B.x, B.z]]; let n = B.n;
    while (from[n]) { const e = from[n], fwd = e.b === n, p = e.p, m = p.length / 2; for (let k = 0; k < m; k++) { const i = fwd ? m - 1 - k : k; out.push([p[i * 2], p[i * 2 + 1]]); } n = fwd ? e.a : e.b; }
    out.push([A.x, A.z]); return out.reverse();
  }
  lines(P) { const o = []; for (let i = 0; i < P.length;) { const t = P[i], n = P[i + 1], p = new Float32Array(n * 2); i += 2; for (let k = 0; k < n * 2; k++) p[k] = P[i++] * U; o.push({ t, p }); } return o; }
  polys(P) {
    const o = []; for (let i = 0; i < P.length;) {
      const t = P[i], nr = P[i + 1], r = []; i += 2;
      for (let q = 0; q < nr; q++) { const n = P[i++], p = new Float32Array(n * 2); for (let k = 0; k < n * 2; k++) p[k] = P[i++] * U; r.push(p); }
      o.push({ t, r });
    } return o;
  }
  readBuildings(P) {
    const o = []; for (let i = 0; i < P.length;) {
      const h = P[i] * .1, mn = P[i + 1] * .1, st = P[i + 2] & 15, rf = P[i + 2] >> 4, rh = P[i + 3] * .1, n = P[i + 4], p = new Float32Array(n * 2); i += 5;
      for (let k = 0; k < n * 2; k++) p[k] = P[i++] * U; o.push({ h, mn, st, rf, rh, p });
    } return o;
  }
  /** Chaflanes: en el Eixample la calzada se abre en octógono. De cada lado cortado se guarda centro, normal hacia el cruce y largo. */
  chamfers() {
    this.octs = []; for (const A of this.areas) { if (A.t !== 11) continue; const p = A.r[0], n = p.length; let x = 0, z = 0; for (let i = 0; i < n; i += 2) { x += p[i]; z += p[i + 1]; } const b = this.box(p); x = (b[0] + b[2]) / 2; z = (b[1] + b[3]) / 2; const ch = []; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, dx = p[j] - p[i], dz = p[j + 1] - p[i + 1], l = Math.hypot(dx, dz); if (l < 7) continue; const mx = (p[i] + p[j]) / 2, mz = (p[i + 1] + p[j + 1]) / 2, ux = x - mx, uz = z - mz, d = Math.hypot(ux, uz); let nx = -dz / l, nz = dx / l; if (nx * ux + nz * uz < 0) { nx = -nx; nz = -nz; } if (d > 13 && d < 24 && (nx * ux + nz * uz) / d > .93) ch.push({ x: mx, z: mz, nx, nz, dx: dx / l, dz: dz / l, l }); } this.octs.push({ x, z, p, ch, id: Math.abs(x * 7 ^ z * 13) }); }
  }
  /** ¿Pisa un carril bici o un paso de cebra? */
  lineIn(x, z) { return this.cells[this.cell(x, z)].p.some(p => (p.t === 0 || p.t === 1) && this.lineDist(p.p, x, z) < 1.7); }
  oct(x, z) { for (const a of this.cells[this.cell(x, z)].a) if (a.t === 11 && this.pip(a.r[0], x, z)) return true; return false; }
  // ---------- rejillas ----------
  box(p) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); } return [a, b, c, d]; }
  cell(x, z) { return clamp((z - ORG) / CH | 0, 0, NC - 1) * NC + clamp((x - ORG) / CH | 0, 0, NC - 1); }
  /** Celdas que toca un cuadrado de medio lado r metros. */
  cellsR(x, z, r) { const o = [], i0 = Math.max(0, Math.floor((x - r - ORG) / CH)), i1 = Math.min(NC - 1, Math.floor((x + r - ORG) / CH)), j0 = Math.max(0, Math.floor((z - r - ORG) / CH)), j1 = Math.min(NC - 1, Math.floor((z + r - ORG) / CH)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) o.push(this.cells[j * NC + i]); return o; }
  cellsAt(x, z, r) { const o = [], i = Math.floor((x - ORG) / CH), j = Math.floor((z - ORG) / CH); for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const u = i + a, v = j + b; if (u >= 0 && v >= 0 && u < NC && v < NC) o.push(this.cells[v * NC + u]); } return o; }
  gridPaint() {
    this.cells = Array.from({ length: NC * NC }, () => ({ e: [], p: [], a: [], b: [] }));
    const add = (...a) => this.grid(...a);
    for (const e of this.edges) add('e', e, e.bb = this.box(e.p), 10);
    for (const e of this.paths) add('p', e, this.box(e.p), 4);
    for (const e of this.areas) add('a', e, this.box(e.r[0]), 1);
    for (const e of this.blds) { e.bb = this.box(e.p); add('b', e, e.bb, 3); }
    this.all = { e: this.edges, p: this.paths, a: this.areas, b: this.blds };
  }
  grid(k, it, b, m) { const i0 = clamp((b[0] - m - ORG) / CH | 0, 0, NC - 1), i1 = clamp((b[2] + m - ORG) / CH | 0, 0, NC - 1), j0 = clamp((b[1] - m - ORG) / CH | 0, 0, NC - 1), j1 = clamp((b[3] + m - ORG) / CH | 0, 0, NC - 1); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) this.cells[j * NC + i][k].push(it); }
  // ---------- zonas: los edificios llegan por partes, primero lo de alrededor ----------
  static prop(x, z, r) { const L = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(Math.max(ZW(i) - x, 0, x - ZW(i + 1)), Math.max(ZW(j) - z, 0, z - ZW(j + 1))); if (d < r && !SENSE.includes(`${j}${i}`)) L.push(`${j}${i}`); } return L; }
  /** Próxima zona que hay que bajar: la que hace falta ya o, si no, la más cercana. */
  next(x, z, r) { const w = this.want && this.Z.find(q => q.id === this.want); this.want = null; if (w && w.st < 1) return w; let b = null; for (const q of this.Z) if (!q.st) { const d = this.zd(q, x, z); if (d < r) { r = d; b = q; } } return b; }
  static zona(x, z) { const f = v => { const c = (v - ORG) / BC; let i = 0; while (i < 5 && c >= ZB[i + 1]) i++; return i; }; return `${f(z)}${f(x)}`; }
  zd(z, x, y) { return Math.hypot(Math.max(z.x0 - x, 0, x - z.x1), Math.max(z.z0 - y, 0, y - z.z1)); }
  zat(x, z) { const k = City.zona(x, z); return this.Z[+k[0] * 6 + +k[1]]; }
  /** Llegan los edificios de una zona. */
  addZone(id, buf) { const z = this.Z[+id[0] * 6 + +id[1]]; if (z.st > 1) return; const L = z.b = this.readBuildings(new Int16Array(buf)); for (const b of L) { b.bb = this.box(b.p); this.grid('b', b, b.bb, 3); } this.all.b = this.all.b.concat(L); z.st = 2; }
  /** Va montando las zonas que ya han llegado, unos milisegundos por fotograma. */
  zstep(x, z, ms) {
    if (!this.zg) { let b = null, bd = 2600; for (const q of this.Z) if (q.st === 2) { const d = this.zd(q, x, z); if (d < bd) { bd = d; b = q; } } if (!b) return false; b.st = 3; this.zg = [b, this.prep(b)]; }
    const t = performance.now(); do { if (this.zg[1].next().done) { this.zg[0].st = 4; this.zg = null; this.fet++; return true; } } while (performance.now() - t < ms); return true;
  }
  /** Deja lista ya mismo la zona de un punto (al aparecer en otro sitio). Falso si aún no ha bajado. */
  ensure(x, z) { const q = this.zat(x, z); if (q.st === 4) return true; if (q.st < 2) { this.want = q.id; return false; } if (this.zg && this.zg[0] !== q) { const g = this.zg; while (!g[1].next().done); g[0].st = 4; this.zg = null; this.fet++; } if (!this.zg) { q.st = 3; this.zg = [q, this.prep(q)]; } while (this.zg) this.zstep(x, z, 1e4); return true; }
  gridTun() { for (const c of this.cells) c.t = []; for (const e of this.tn.E) if (!e.gap) { const s = new Set(); for (let k = 0; k < e.p.length; k += 2) s.add(this.cell(e.p[k], e.p[k + 1])); for (const c of s) this.cells[c].t.push(e); } this.all.t = this.tn.E.filter(e => !e.gap); }
  put(k, v) { const a = this.walls.get(k); a ? a.push(v) : this.walls.set(k, [v]); }
  solid(b) {            // paredes en celdas de 16 m
    if (b.mn > 3) return; const p = b.p, n = p.length;
    for (let i = 0; i < n; i += 2) {
      const x0 = p[i], z0 = p[i + 1], x1 = p[(i + 2) % n], z1 = p[(i + 3) % n], l = Math.hypot(x1 - x0, z1 - z0), s = new Set();
      for (let t = 0; t <= l + 7; t += 7) { const q = Math.min(1, t / (l || 1)); s.add(this.key(x0 + (x1 - x0) * q, z0 + (z1 - z0) * q)); }
      const w = [x0, z0, x1, z1]; for (const k of s) this.put(k, w);
    }
  }
  hit(x, z, r, cb) {       // empuja el círculo fuera de las paredes; devuelve la posición corregida
    if (this.mt?.on) return this.mt.hit(x, z, r); if (this.low1) return this.tn.hit(x, z, r); let nx = 0, nz = 0, any = false;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      const L = this.walls.get(this.key(x + a * 16, z + b * 16)); if (!L) continue;
      for (let i = L.length - 1; i >= 0; i--) {
        const w = L[i]; let px, pz, R = r;
        if (w.im) { if (cb && Math.hypot(x - w.x, z - w.z) < r + (w.kind === 20 ? 1.0 : w.kind === 21 ? .5 : .25)) { L.splice(i, 1); if (w.kind === 21) this.tip(w, x, z); else this.breakProp(w); cb(w); } continue; }
        px = w[0]; pz = w[1];
        if (w.length > 2) { const bx = w[2] - px, bz = w[3] - pz, t = clamp(((x - px) * bx + (z - pz) * bz) / (bx * bx + bz * bz || 1), 0, 1); px += bx * t; pz += bz * t; } else R = r + .1;
        const dx = x - px, dz = z - pz, d = Math.hypot(dx, dz);
        if (d < R && d > 1e-5) { x = px + dx / d * R; z = pz + dz / d * R; nx += dx / d; nz += dz / d; any = true; }
      }
    }
    if (!any) return null; const l = Math.hypot(nx, nz) || 1; return { x, z, nx: nx / l, nz: nz / l };
  }
  /** Una moto aparcada cae de lado y se lleva por delante a la de al lado: efecto dominó. */
  tip(w, x, z, side = (w.x - x) * Math.cos(w.a) - (w.z - z) * Math.sin(w.a) > 0 ? -1 : 1, k = this.dom = { n: 0, t: 0 }) { w.gone = true; k.n++; k.t = 0; (this.tips ||= []).push({ w, side, k, t: 0 }); }
  stepTips(dt, cb) {
    if (this.dom && (this.dom.t += dt) > .8) { cb(this.dom.n); this.dom = null; } const T = this.tips; if (!T?.length) return; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), V = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
    this.tips = T.filter(p => { const w = p.w, a = Math.min(1.40, (p.t += dt) * p.t * 15 + .05), lx = -p.side * Math.cos(w.a), lz = p.side * Math.sin(w.a); for (const im of w.ims) { im.setMatrixAt(w.i, M.compose(V.set(w.x + lx * a * .12, this.h(w.x, w.z) + a * .08, w.z + lz * a * .12), Q.setFromEuler(E.set(0, w.a, a * p.side)), S)); im.instanceMatrix.needsUpdate = true; }
      if (!p.nx && p.t > .13) { p.nx = 1; const L = this.walls.get(w.k); for (const k of new Set([w.k, this.key(w.x + lx, w.z + lz)])) { const L = this.walls.get(k); if (!L) continue; for (let i = L.length - 1; i >= 0; i--) { const q = L[i]; if (q.kind !== 21) continue; const dx = q.x - w.x, dz = q.z - w.z, f = dx * lx + dz * lz; if (f > .3 && f < 1.35 && Math.abs(dx * lz - dz * lx) < .7) { L.splice(i, 1); this.tip(q, 0, 0, p.side, p.k); } } } } return a < 1.40; });
  }
  breakProp(w) { w.gone = true; const M = new THREE.Matrix4().makeScale(0, 0, 0); for (const im of w.ims || [w.im]) { im.setMatrixAt(w.i, M); im.instanceMatrix.needsUpdate = true; } }
  inside(x, z) { if (this.mt?.on) return this.mt.inside(x, z); if (this.low1) { const q = this.tn.near(x, z); return !q || q.m > -.4 && !this.tn.ramp(x, z); } for (const b of this.cells[this.cell(x, z)].b) { if (b.mn > 3 || x < b.bb[0] || x > b.bb[2] || z < b.bb[1] || z > b.bb[3]) continue; if (this.pip(b.p, x, z)) return b; } return null; }
  pip(p, x, z) { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > z) !== (p[j + 1] > z) && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; }
  water(x, z) {
    if (this.low1 || this.mt?.on) return false;
    let w = false; for (const a of this.cells[this.cell(x, z)].a) if (a.t === 9 && this.pip(a.r[0], x, z) && !a.r.slice(1).some(r => this.pip(r, x, z))) { w = true; break; }
    if (!w) return x > 2000 && z > 2000 && (Math.abs(x) > 6490 || Math.abs(z) > 6490); const n = this.near(x, z, 14); return !(n && n.d < n.e.w / 2 + 1.5) && !this.cells[this.cell(x, z)].p.some(p => p.t < 6 && this.lineDist(p.p, x, z) < 2.5);
  }
  lineDist(p, x, z) { let m = 1e9; for (let k = 2; k < p.length; k += 2) { const ax = p[k - 2], az = p[k - 1], bx = p[k] - ax, bz = p[k + 1] - az, t = clamp(((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz || 1), 0, 1); m = Math.min(m, Math.hypot(x - ax - bx * t, z - az - bz * t)); } return m; }
  see(x0, z0, x1, z1) {     // ¿hay línea de visión?
    const d = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(d / 5); for (let i = 1; i < n; i++) if (this.inside(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) return false; return true;
  }
  // ---------- pintura del suelo ----------
  /** Lo que hay en cualquier calzada: remiendos de asfalto, tapas de alcantarilla, rejas junto al bordillo y alguna mancha de aceite. */
  trastos(c, e, X, Z, k) {
    const o = {}, at = (s, u, f) => { this.at(e, s, o); const x = (o.x - o.dz * u - X) * k, z = (o.z + o.dx * u - Z) * k; if (x < -80 || z < -80 || x > c.canvas.width + 80 || z > c.canvas.width + 80) return; c.save(); c.translate(x, z); c.rotate(Math.atan2(o.dz, o.dx)); c.scale(k, k); f(); c.restore(); }, h = e.w / 2;
    for (let s = 5 + rnd(e.id) * 14, i = 0; s < e.len - 5; s += 13 + rnd(e.id * 7 + i) * 24, i++) {
      const r = rnd(e.id * 13 + i * 5), u = (rnd(e.id * 3 + i * 11) - .5) * (e.w - 2.4);
      if (r < .36) at(s, u, () => { const L = 1.2 + rnd(i * 9 + e.id) * 4.5, W = .8 + rnd(i * 4 + e.id) * 1.1; c.fillStyle = r < .2 ? 'rgba(38,36,42,.5)' : 'rgba(150,146,140,.22)'; c.fillRect(-L / 2, -W / 2, L, W); c.strokeStyle = 'rgba(24,22,28,.55)'; c.lineWidth = .05; c.strokeRect(-L / 2, -W / 2, L, W); });
      else if (r < .78) at(s, u, () => { c.fillStyle = '#4a474b'; c.beginPath(); c.arc(0, 0, .42, 0, 7); c.fill(); c.fillStyle = '#6d6a6c'; c.beginPath(); c.arc(0, 0, .36, 0, 7); c.fill(); c.strokeStyle = 'rgba(30,28,34,.75)'; c.lineWidth = .035; for (let a = -.27; a <= .28; a += .09) { const w = Math.sqrt(.115 - a * a); c.beginPath(); c.moveTo(-w, a); c.lineTo(w, a); c.moveTo(a, -w); c.lineTo(a, w); c.stroke(); } });
      else at(s, u, () => { const g = c.createRadialGradient(0, 0, 0, 0, 0, .8); g.addColorStop(0, 'rgba(18,16,22,.45)'); g.addColorStop(1, 'rgba(18,16,22,0)'); c.fillStyle = g; c.scale(1.6, 1); c.fillRect(-.8, -.8, 1.6, 1.6); });
      for (const q of [1, -1]) if (rnd(e.id * 5 + i * 3 + q) < .4) at(s + 4, q * (h - .26), () => { c.fillStyle = '#2b2930'; c.fillRect(-.38, -.18, .76, .36); c.fillStyle = '#75727a'; for (let a = -.32; a < .34; a += .11) c.fillRect(a, -.15, .05, .3); });
    }
  }
  paint(...a) { for (const _ of this.pinta(...a)); }
  /** Pinta el suelo por partes: entre una y otra se puede dejar pasar un fotograma. */
  *pinta(c, X, Z, k, D, lod, map) {
    const line = p => { c.beginPath(); c.moveTo((p[0] - X) * k, (p[1] - Z) * k); for (let i = 2; i < p.length; i += 2) c.lineTo((p[i] - X) * k, (p[i + 1] - Z) * k); };
    const poly = rs => { c.beginPath(); for (const p of rs) { c.moveTo((p[0] - X) * k, (p[1] - Z) * k); for (let i = 2; i < p.length; i += 2) c.lineTo((p[i] - X) * k, (p[i + 1] - Z) * k); c.closePath(); } };
    // contorno sin los lados que caen en el borde de un trozo: las áreas vienen recortadas y ahí se vería una raya
    const onB = (a, b, o) => Math.abs(a - b) < .06 && Math.abs((a - o) / CH - Math.round((a - o) / CH)) * CH < .06, rim = rs => { c.beginPath(); for (const p of rs) { const n = p.length; let pen = false; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, x0 = p[i], z0 = p[i + 1], x1 = p[j], z1 = p[j + 1]; if (onB(x0, x1, ORG) || onB(z0, z1, ORG)) { pen = false; continue; } if (!pen) c.moveTo((x0 - X) * k, (z0 - Z) * k); c.lineTo((x1 - X) * k, (z1 - Z) * k); pen = true; } } };
    const C = map ? ['#3a3550', '#35604b', '#35604b', '#5b5a45', '#4a4463', '#3f6a5c', '#6a5a50', '#b39a6b', '#45405a', 0, '#2b5440', 0, '#524b66'] : ['#b3aea6', '#6f8748', '#8f8b62', '#b59a6c', '#c0b8aa', '#3f8a63', '#b9834e', '#e2cd9d', '#7c746b', 0, '#59683a', 0, '#66686c'];
    c.globalCompositeOperation = 'source-over'; c.lineJoin = 'round'; c.lineCap = 'butt'; c.setLineDash([]);
    c.fillStyle = C[0]; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
    for (const a of D.a) {
      if (a.t === 11) continue; poly(a.r); if (a.t === 12) { c.fillStyle = C[12]; c.fill(); if (!map) for (const [q, w, d, ...p] of a.ln) { line(p); c.strokeStyle = q; c.lineWidth = w * k; if (d) c.setLineDash([d * k, d * k]); c.stroke(); c.setLineDash([]); } continue; }
      if (a.t === 9) { if (map) { c.fillStyle = '#1d6f93'; c.fill('evenodd'); } else { if (lod) { rim(a.r); c.strokeStyle = '#8d877d'; c.lineWidth = 1.2 * k; c.stroke(); poly(a.r); } c.globalCompositeOperation = 'destination-out'; c.fill('evenodd'); c.globalCompositeOperation = 'source-over'; rim(a.r); c.strokeStyle = 'rgba(150,140,120,.3)'; c.lineWidth = 5 * k; c.stroke(); } }
      else { c.fillStyle = C[a.t] || C[0]; c.fill('evenodd'); if (lod) rim(a.r); if (lod && a.t < 7 && a.t !== 4 && a.r[0].length < 400) { c.strokeStyle = 'rgba(214,206,190,.8)'; c.lineWidth = .25 * k; c.stroke(); } if (lod && a.t === 5) { c.strokeStyle = '#fff9'; c.lineWidth = .12 * k; c.stroke(); } }
    }
    yield; c.lineCap = 'round';
    if (!map) for (const p of D.p) if (p.t === 4) { line(p.p); c.strokeStyle = '#bdb09a'; c.lineWidth = 2.2 * k; c.stroke(); }
    for (const e of D.e) if (e.cls === 8) { line(e.p); c.strokeStyle = map ? '#8a7a63' : '#a88c66'; c.lineWidth = Math.max(map ? 2 : 0, e.w * k); c.stroke(); if (lod) { c.strokeStyle = 'rgba(90,74,48,.35)'; c.lineWidth = .9 * k; c.stroke(); } }
    for (const e of D.e) if (e.cls === 7) { line(e.p); c.strokeStyle = map ? '#6b6488' : '#c4bbab'; c.lineWidth = e.w * k; c.stroke(); }
    if (lod) for (const e of D.e) if (e.cls < 7) { line(e.p); c.strokeStyle = '#d9d5cb'; c.lineWidth = (e.w + .55) * k; c.stroke(); }
    if (lod) for (const e of D.e) if (e.cls === 7 && this.names[e.nm] === 'La Rambla') { const o = {}; line(e.p); c.lineCap = 'butt'; c.strokeStyle = '#d3c9b8'; c.lineWidth = 12 * k; c.stroke(); c.strokeStyle = 'rgba(112,104,104,.62)'; c.lineWidth = .32 * k; for (let s = 0; s < e.len; s += 1.05) { this.at(e, s, o); c.beginPath(); for (let q = -6; q <= 6; q += .5) { const w = Math.sin(q * 1.6) * .42, x = (o.x - o.dz * q + o.dx * w - X) * k, z = (o.z + o.dx * q + o.dz * w - Z) * k; q > -6 ? c.lineTo(x, z) : c.moveTo(x, z); } c.stroke(); } c.lineCap = 'round'; }
    if (lod === 2) for (const e of D.e) if (e.cls < 6) { line(e.p); c.strokeStyle = '#7d7972'; c.lineWidth = (e.w + .22) * k; c.stroke(); } if (lod === 2) for (const e of D.e) if (e.cls < 6) { line(e.p); c.strokeStyle = '#3b393e'; c.lineWidth = (e.w + .1) * k; c.stroke(); }
    yield; for (let q = 6; q >= 0; q--) { if (q === 4) for (const a of D.a) if (a.t === 11) { poly(a.r); if (lod) { c.strokeStyle = '#d9d5cb'; c.lineWidth = .6 * k; c.stroke(); } c.fillStyle = map ? '#b9b0cf' : '#5f5d5e'; c.fill(); }
    for (const e of D.e) if (e.cls === q) {
      line(e.p); c.strokeStyle = map ? (q < 3 ? '#f2e6d0' : q < 5 ? '#b9b0cf' : '#857da3') : q === 5 ? '#938d86' : '#5f5d5e'; c.lineWidth = Math.max(map ? 2.2 : 0, e.w * k); c.stroke();
    } }
    if (map) { for (const p of D.p) if (p.t === 1) { line(p.p); c.strokeStyle = '#2fe08a'; c.lineWidth = 2.4; c.stroke(); } c.fillStyle = '#2a2540'; for (const b of D.b) { poly([b.p]); c.fill(); } c.lineCap = 'butt'; for (const e of D.t || []) { line(e.p); c.setLineDash([Math.max(3, 8 * k), Math.max(2, 6 * k)]); c.strokeStyle = '#ffd98a'; c.lineWidth = Math.max(1.2, 3.2 * k); c.stroke(); } c.setLineDash([]); return; }
    yield; c.lineCap = 'butt';
    if (lod === 2) for (const e of D.e) if (e.cls < 5 && e.len > 16) this.trastos(c, e, X, Z, k);
    if (lod) for (const O of this.octs) {                              // chaflán: carga y descarga en amarillo y sitio para contenedores
      if (O.x < X - 30 || O.z < Z - 30 || O.x > X + CH + 30 || O.z > Z + CH + 30) continue; O.ch.forEach((q, i) => { const T = this.chT(O, i), L = q.l / 2 - .6, f = (u, d) => [(q.x + q.dx * u + q.nx * d - X) * k, (q.z + q.dz * u + q.nz * d - Z) * k]; c.strokeStyle = T === 1 ? 'rgba(244,196,20,.95)' : 'rgba(240,236,226,.8)'; c.lineWidth = .16 * k; c.beginPath(); c.moveTo(...f(-L, .1)); c.lineTo(...f(-L, 2.3)); c.lineTo(...f(L, 2.3)); c.lineTo(...f(L, .1)); c.stroke(); if (T === 1) { c.beginPath(); for (let u = -L, s = 0; u <= L + .01; u += L / 5, s ^= 1) c[u === -L ? 'moveTo' : 'lineTo'](...f(u, s ? 2.3 : .15)); c.stroke(); } });
    }
    if (lod) {
      for (const p of D.p) if (p.t === 5) { line(p.p); c.strokeStyle = '#8b857b'; c.lineWidth = 3 * k; c.setLineDash([.18 * k, .3 * k]); c.stroke(); c.setLineDash([]); }
      for (const e of D.e) {                                     // carriles
        if (e.cls > 4 || e.w < 5.5) continue; const n = Math.round(e.w / 3.2); if (n < 2) continue;
        const g0 = e.sg?.[0], g1 = e.sg?.[1], t0 = g0 ? g0.sb : this.deg[e.a] > 2 ? 10 : 0, t1 = g1 ? g1.sb : this.deg[e.b] > 2 ? 10 : 0; if (e.len - t0 - t1 < 6) continue;
        for (let i = 1; i < n; i++) {
          const off = (i / n - .5) * e.w, mid = !e.one && Math.abs(off) < .4;
          c.beginPath(); let o = {}, first = true;
          for (let s = t0; ; s += 6) { const q = Math.min(s, e.len - t1); this.at(e, q, o); const x = (o.x - o.dz * off - X) * k, z = (o.z + o.dx * off - Z) * k; first ? c.moveTo(x, z) : c.lineTo(x, z); first = false; if (q >= e.len - t1) break; }
          c.strokeStyle = 'rgba(236,234,226,.85)'; c.lineWidth = .13 * k; c.setLineDash(mid ? [] : [2.6 * k, 3.6 * k]); c.stroke();
        } c.setLineDash([]);
        if (t1 && !g1 && e.cls < 5) { const o = this.at(e, e.len - t1 + 1), w = e.w / 2 - .3, u = e.one ? -w : 0; c.beginPath(); c.moveTo((o.x - o.dz * u - X) * k, (o.z + o.dx * u - Z) * k); c.lineTo((o.x - o.dz * w - X) * k, (o.z + o.dx * w - Z) * k); c.lineWidth = .4 * k; c.stroke(); }
      }
    }
    yield; if (lod) for (const e of D.e) for (const h of e.sg || []) {       // línea de detención y, delante, la zona avanzada de las motos
      if (!h) continue; const o = {}, dir = h.end ? 1 : -1, ln = (s, u, w, th, dash) => { this.at(e, h.end ? e.len - s : s, o); const f = q => [(o.x - o.dz * dir * q - X) * k, (o.z + o.dx * dir * q - Z) * k]; c.beginPath(); c.moveTo(...f(u)); c.lineTo(...f(w)); c.strokeStyle = 'rgba(243,241,234,.92)'; c.lineWidth = th * k; c.setLineDash(dash || []); c.stroke(); }, w1 = e.w / 2 - .3, w0 = e.one ? -w1 : .1; ln(h.sb, w0, w1, .42);
      if (h.box) { ln(h.sb + h.box, w0, w1, .32); const n = Math.max(1, Math.round((w1 - w0) / 3.1)); for (let i = 0; i < n; i++) { const u = w0 + (i + .5) / n * (w1 - w0); this.at(e, h.end ? e.len - h.sb - h.box / 2 : h.sb + h.box / 2, o); c.save(); c.translate((o.x - o.dz * dir * u - X) * k, (o.z + o.dx * dir * u - Z) * k); c.rotate(Math.atan2(o.dz * dir, o.dx * dir) + Math.PI / 2); c.scale(k, k); c.strokeStyle = c.fillStyle = 'rgba(243,241,234,.85)'; c.lineWidth = .16; for (const q of [-.55, .55]) { c.beginPath(); c.arc(q, .35, .3, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(-.55, .3); c.lineTo(-.15, -.2); c.lineTo(.35, -.2); c.lineTo(.55, .3); c.moveTo(.35, -.2); c.lineTo(.3, -.6); c.lineTo(.1, -.65); c.lineWidth = .24; c.stroke(); c.restore(); } }
    } c.setLineDash([]);
    for (const p of D.p) if (p.t === 1) {                              // carril bici: rojo, con bordes, eje y pictogramas
      line(p.p); if (lod) { c.strokeStyle = 'rgba(240,236,226,.9)'; c.lineWidth = 2.75 * k; c.stroke(); } c.strokeStyle = '#97473a'; c.lineWidth = (lod ? 2.5 : 2.6) * k; c.stroke(); if (!lod) continue; c.strokeStyle = 'rgba(243,238,226,.9)'; c.lineWidth = .1 * k; c.setLineDash([1 * k, 1.4 * k]); c.stroke(); c.setLineDash([]);
      let acc = 9; for (let i = 2; i < p.p.length; i += 2) { const ax = p.p[i - 2], az = p.p[i - 1], dx = p.p[i] - ax, dz = p.p[i + 1] - az, l = Math.hypot(dx, dz) || 1; let s = acc; for (; s < l; s += 24) for (const q of [1, -1]) { const x = ax + dx / l * s - dz / l * .62 * q, z = az + dz / l * s + dx / l * .62 * q; c.save(); c.translate((x - X) * k, (z - Z) * k); c.rotate(Math.atan2(dz * q, dx * q) + Math.PI / 2); c.scale(k * .86, k * 1.25); c.strokeStyle = c.fillStyle = 'rgba(248,245,236,.95)'; c.lineWidth = .075; for (const w of [-.27, .27]) { c.beginPath(); c.arc(w, .2, .2, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(-.27, .2); c.lineTo(-.10, -.12); c.lineTo(.17, -.12); c.lineTo(.02, .2); c.closePath(); c.moveTo(.27, .2); c.lineTo(.15, -.24); c.lineTo(.28, -.26); c.moveTo(-.17, -.2); c.lineTo(-.03, -.2); c.stroke(); c.beginPath(); c.moveTo(0, -1.5); c.lineTo(.2, -1.12); c.lineTo(.06, -1.12); c.lineTo(.06, -.65); c.lineTo(-.06, -.65); c.lineTo(-.06, -1.12); c.lineTo(-.2, -1.12); c.fill(); c.restore(); } acc = s - l; }
    }
    yield; for (const p of D.p) if (p.t === 2 || p.t === 3) { if (p.t === 2) { line(p.p); c.strokeStyle = '#6d8a4a'; c.lineWidth = 2.8 * k; c.stroke(); } if (lod) { line(p.p); c.strokeStyle = '#3a3733'; c.lineWidth = 1.6 * k; c.stroke(); c.strokeStyle = p.t === 2 ? '#6d8a4a' : '#7c746b'; c.lineWidth = 1.4 * k; c.stroke(); } }
    if (lod) {
      for (const p of D.p) if (p.t === 0) { line(p.p); c.strokeStyle = 'rgba(243,241,234,.93)'; c.lineWidth = 3.4 * k; c.setLineDash([.5 * k, .5 * k]); c.stroke(); } c.setLineDash([]);
      for (const [w, a] of [[5, .10], [2.6, .13], [1, .2]]) { c.strokeStyle = `rgba(30,24,34,${a})`; c.lineWidth = w * k; for (const b of D.b) if (b.mn < 3) { poly([b.p]); c.stroke(); } }
    }
    c.fillStyle = '#5a5048'; for (const b of D.b) if (b.mn < 3) { poly([b.p]); c.fill(); }
  }
  canvas(w) { const c = document.createElement('canvas'); c.width = c.height = w; return c; }
  /** La ciudad entera vista de lejos viene ya pintada (img/terra*.webp, la genera herramientas/9-terra.js con bake). */
  terra(img) { const c = this.canvas(img.width); c.getContext('2d').drawImage(img, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.aniso || 4; return t; }
  setTerra(img) { const t = this.terra(img), o = this.lowTex; this.r.initTexture(t); this.lowTex = this.gMat.map = this.fMat.map = t; o.dispose(); t.image = t.source.data = null; }
  setMap(img) { this.mapC.getContext('2d').drawImage(img, 0, 0, 2048, 2048); }
  bake(w, map) { const c = this.canvas(w); this.paint(c.getContext('2d'), ORG, ORG, w / (NC * CH), this.all, false, map); return c; }
  buildGround(low, img) {
    for (const p of this.paths) if (p.t === 3) { let n = 0, m = 0; const q = p.p; for (let i = 2; i < q.length; i += 2) for (const u of [.25, .75]) { const r = this.near(q[i - 2] + (q[i] - q[i - 2]) * u, q[i - 1] + (q[i + 1] - q[i - 1]) * u, 14, 5); m++; if (r && r.d < r.e.w / 2) n++; } if (n > m * .2) p.t = -1; }      // vías que en realidad van en túnel bajo la calle
    this.sig = new Signals(this);
    const S = NC * CH; this.mapC = this.canvas(2048); { const c = this.mapC.getContext('2d'); c.fillStyle = '#3a3550'; c.fillRect(0, 0, 2048, 2048); } this.mapK = 2048 / S; this.ORG = ORG; this.Rn = low ? 330 : this.q < 2 ? 470 : 620; this.Rd = low ? 170 : this.q < 2 ? 230 : 360;
    this.lowTex = this.terra(img);
    this.hi = low ? 512 : 1024; this.maxHi = low ? 14 : 30; this.hiList = []; this.xlList = []; this.maxXl = 0; this.fi = low ? this.q ? 768 : 512 : 1024; this.fiL = new Map(); this.fiT = []; this.Rg = low ? 420 : 640; this.uP = { value: new THREE.Vector3(0, 0, this.Rg - 100) };
    const nz = this.canvas(256), nc = nz.getContext('2d'), im = nc.createImageData(256, 256);
    for (let i = 0; i < 65536; i++) { const v = 128 + (rnd(i * 7 + 1) - .5) * 90 + (rnd((i >> 2) * 13 + 5) - .5) * 40; im.data.set([v, v, v, 255], i * 4); } nc.putImageData(im, 0, 0);
    this.noise = new THREE.CanvasTexture(nz); this.noise.wrapS = this.noise.wrapT = THREE.RepeatWrapping; this.noise.anisotropy = 4; this.det = City.det || groundDetail(8); this.det.anisotropy = this.aniso || 8;
    this.gMat = this.groundMat(this.lowTex); this.gm = new Map();
    this.low = low; const fc = this.q < 2 ? 128 : 64, g = this.patch(ORG, ORG, fc, S / fc, true), m = new THREE.Mesh(g, this.fMat = this.groundMat(this.lowTex, true)); m.position.y = -.7; m.frustumCulled = false; this.group.add(m);
    // mar de fuera del mapa: un marco, sin triángulos enormes bajo la ciudad (sus aristas asomaban como rayas de puntos)
    const sg = new THREE.BufferGeometry(), sP = [], sN = [], a = ORG + 20, b = ORG + S - 20, sX = [-60000, -26000, -12000, a, b, 12000, 26000, 60000]; for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if (i !== 3 || j !== 3) { const [x, X, z, Z] = [sX[i], sX[i + 1], sX[j], sX[j + 1]]; sP.push(x, 0, z, x, 0, Z, X, 0, z, X, 0, z, x, 0, Z, X, 0, Z); for (let k = 0; k < 6; k++) sN.push(0, 1, 0); } sg.setAttribute('position', new THREE.Float32BufferAttribute(sP, 3)); sg.setAttribute('normal', new THREE.Float32BufferAttribute(sN, 3));
    const sea = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x2f7f98, roughness: .3 })); sea.position.set(0, -3, 0); this.group.add(sea);
  }
  patch(X, Z, c, n, net) {
    const P = [], N = [], UV = [], UL = [], I = [], S = NC * CH, q = c / CELL, i0 = (X - ORG) / CELL, j0 = (Z - ORG) / CELL, H = (u, v) => this.HF[clamp(v, 0, NF) * (NF + 1) + clamp(u, 0, NF)], v = new THREE.Vector3();
    for (let b = 0; b <= n; b++) for (let a = 0; a <= n; a++) {
      const gi = i0 + a * q, gj = j0 + b * q; const ov = v => net ? 0 : v === 0 ? -.12 : v === n ? .12 : 0; P.push(X + a * c + ov(a), H(gi, gj), Z + b * c + ov(b)); v.set(H(gi - q, gj) - H(gi + q, gj), 2 * c, H(gi, gj - q) - H(gi, gj + q)).normalize(); N.push(v.x, v.y, v.z);
      UV.push(a / n, 1 - b / n); UL.push((X + a * c - ORG) / S, 1 - (Z + b * c - ORG) / S);
      if (a < n && b < n) { const k = b * (n + 1) + a; I.push(k, k + n + 2, k + 1, k, k + n + 1, k + n + 2); }
    }
    const m = n + 1; if (!net) for (const f of [i => i, i => n * m + n - i, i => (n - i) * m, i => i * m + n]) for (let i = 0; i < n; i++) {      // faldón: tapa las grietas entre trozos
      const a = f(i), b = f(i + 1), k = P.length / 3; for (const [v, d] of [[a, .03], [b, .03], [a, 2.5], [b, 2.5]]) { P.push(P[v * 3], P[v * 3 + 1] - d, P[v * 3 + 2]); N.push(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]); UV.push(UV[v * 2], UV[v * 2 + 1]); UL.push(UL[v * 2], UL[v * 2 + 1]); } I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UL, 2)); g.setIndex(I);
    g.userData = { hi: new THREE.Float32BufferAttribute(UV, 2), lo: g.attributes.uv }; g.computeBoundingSphere(); return g;
  }
  groundAt(x, z) {        // trozos de 128 m alrededor del jugador
    const R = this.Rg, n = Math.ceil(R / CH) + 1, ci = Math.floor((x - ORG) / CH), cj = Math.floor((z - ORG) / CH);
    for (const [k, m] of this.gm) { m.userData.d = Math.hypot(m.userData.cx - x, m.userData.cz - z); if (m.userData.d > R + 260) { this.group.remove(m); m.geometry.dispose(); this.gm.delete(k); if (m.userData.hi) { m.userData.hi.m = null; } if (m.userData.xl) m.userData.xl.m = null; } else m.visible = m.userData.d < R; }
    for (let j = cj - n; j <= cj + n; j++) for (let i = ci - n; i <= ci + n; i++) {
      if (i < 0 || j < 0 || i >= NC || j >= NC || this.gm.has(j * NC + i)) continue; const X = ORG + i * CH, Z = ORG + j * CH, d = Math.hypot(X + CH / 2 - x, Z + CH / 2 - z); if (d > R) continue;
      const m = new THREE.Mesh(this.patch(X, Z, CELL, CH / CELL), this.gMat); m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData = { X, Z, i, j, cx: X + CH / 2, cz: Z + CH / 2, d }; this.group.add(m); this.gm.set(j * NC + i, m);
    }
    this.uP.value.x = x; this.uP.value.y = z;
  }
  /** Suelo de alrededor del jugador en losas de 32 m muy finas (3 cm por píxel): bordillos, marcas y tapas nítidos justo donde se mira. Van encima del trozo grande, con su mismo relieve. */
  fine(x, z, net) {
    const F = 32, R = 62, L = this.fiL, i0 = Math.floor((x - ORG) / F), j0 = Math.floor((z - ORG) / F); let best = null, bd = R; for (const [k, m] of L) { const u = m.userData; u.d = Math.hypot(Math.max(u.X - x, 0, x - u.X - F), Math.max(u.Z - z, 0, z - u.Z - F)); if (u.d > R) { this.group.remove(m); m.geometry.dispose(); this.fiT.push(m.material); L.delete(k); } } if (net) return null;
    for (let j = j0 - 2; j <= j0 + 2; j++) for (let i = i0 - 2; i <= i0 + 2; i++) { const X = ORG + i * F, Z = ORG + j * F, d = Math.hypot(Math.max(X - x, 0, x - X - F), Math.max(Z - z, 0, z - Z - F)); if (d < bd - .01 && d < 44 && i >= 0 && j >= 0 && i < NC * CH / F && j < NC * CH / F && !L.has(j * 1000 + i) && this.zat(X + 1, Z + 1).st > 1) { bd = d; best = [i, j, X, Z]; } } return best && this.losa(...best, bd);
  }
  *losa(i, j, X, Z, bd) {
    const F = 32, L = this.fiL, D = this.cells[((Z - ORG) / CH | 0) * NC + ((X - ORG) / CH | 0)], c = this.fiC ||= this.canvas(this.fi); yield* this.pinta(c.getContext('2d'), X, Z, this.fi / F, D, 2); yield 1; let mt = this.fiT.pop(); if (!mt) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.aniso || 8; mt = this.groundMat(t); mt.polygonOffset = true; mt.polygonOffsetFactor = mt.polygonOffsetUnits = -1; }
    mt.map.needsUpdate = true; this.r.initTexture(mt.map); yield 1; const m = new THREE.Mesh(this.patch(X, Z, CELL, F / CELL, true), mt); m.geometry.setAttribute('uv', m.geometry.userData.hi); m.receiveShadow = true; m.matrixAutoUpdate = false; m.renderOrder = -1; m.userData = { X, Z, d: bd }; this.group.add(m); L.set(j * 1000 + i, m);
  }
  tile(i, j) {            // mosaico de minimapa: 256 m a 1 px/m
    const T = this.tiles ||= new Map(), k = j * 100 + i; let t = T.get(k); if (t) return t; if (i < 0 || j < 0 || i >= NC / 2 || j >= NC / 2) return null;
    const D = { e: new Set(), p: new Set(), a: new Set(), b: new Set(), t: new Set() }; for (const o of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const c = this.cells[(j * 2 + o[1]) * NC + i * 2 + o[0]]; for (const q in D) for (const e of c[q]) D[q].add(e); }
    for (const q in D) D[q] = [...D[q]]; const a = new Map(this.areas.map((v, n) => [v, n])); D.a.sort((u, v) => a.get(u) - a.get(v));
    t = this.canvas(256); this.paint(t.getContext('2d'), ORG + i * 256, ORG + j * 256, 1, D, false, true); if (T.size > 60) T.delete(T.keys().next().value); T.set(k, t); return t;
  }
  groundMat(tex, far) {
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: .93, metalness: 0 });
    m.onBeforeCompile = s => {
      s.uniforms.uP = this.uP; s.uniforms.uT = this.uni.t; s.uniforms.uNz = { value: this.noise }; s.uniforms.uN = this.uni.n; s.uniforms.uSky = this.uni.sky; s.uniforms.uDt = { value: this.det }; s.uniforms.uRn = this.tn.u.n; s.uniforms.uRa = this.tn.u.a; s.uniforms.uRw = this.tn.u.w;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;uniform vec3 uP;uniform float uT,uN;uniform sampler2D uNz;uniform vec3 uSky;uniform sampler2D uDt;uniform int uRn;uniform vec4 uRa[32];uniform float uRw[32];float gWat,gRg;vec2 gWn,gDn;')
        .replace('#include <map_fragment>', 'for(int i=0;i<32;i++){if(i>=uRn)break;vec2 d=uRa[i].zw-uRa[i].xy,q=vW.xz-uRa[i].xy;float l=length(d);d/=l;float t=dot(q,d);if(t>0.&&t<l&&abs(q.y*d.x-q.x*d.y)<uRw[i])discard;}' + (far ? 'if(distance(vW.xz,uP.xy)<uP.z)discard;' : '') + `vec4 g=texture2D(map,vMapUv);gWat=1.-smoothstep(.35,.65,g.a);vec3 gc=g.rgb/max(g.a,.02);
          float ds=distance(cameraPosition,vW),nr=1.-smoothstep(12.,60.,ds);
          float n1=texture2D(uNz,vW.xz*.55).r,n2=texture2D(uNz,vW.xz*.021).r,n3=texture2D(uNz,vW.xz*.13).r;
          gc*=.80+.28*n2+.14*n3; gc*=1.+(n1-.5)*.16*nr;
          float lum=dot(gc,vec3(.33)),sat=max(gc.r,max(gc.g,gc.b))-min(gc.r,min(gc.g,gc.b));
          float gra=smoothstep(.012,.05,gc.g-max(gc.r,gc.b))*step(gc.b,gc.r+.02),flat_=1.-smoothstep(.12,.2,sat),pan=smoothstep(.27,.36,lum)*flat_*(1.-gra),rd=(1.-smoothstep(.15,.22,lum))*flat_*(1.-gra),mid=max(0.,1.-pan-rd-gra)*flat_;
          vec2 du=vW.xz/2.4;vec4 wt=vec4(pan,rd,gra,mid);vec4 dt=texture2D(uDt,du),dt2=texture2D(uDt,vW.zx/9.7+.31);dt.g=mix(dt.g,dt2.g,.35);dt.b=mix(dt.b,dt2.b,.45);
          float fd=1.-smoothstep(30.,95.,ds);gc*=mix(1.,.50+.76*dt.r,pan*fd);gc*=mix(1.,.62+.76*dt.g,rd*fd);gc*=mix(1.,.36+1.35*dt.b,gra*fd);gc*=mix(1.,.55+.75*dt.a,mid*fd);
          gc=mix(gc,gc*mix(vec3(1.25,1.12,.62),vec3(.72,1.02,.70),n3),gra*.75);gc=mix(gc,gc*(1.05-.30*smoothstep(.55,.75,n3)),rd);
          float are=smoothstep(.20,.30,sat)*smoothstep(.45,.6,gc.r)*step(gc.b,gc.g)*step(gc.g,gc.r)*(1.-gra);if(are>.01){float rz=sin((vW.x*.8+vW.z*.6)*7.+n3*9.+n2*14.)*.5+.5;gc*=mix(1.,.86+.17*rz+.22*(texture2D(uDt,vW.xz/1.7).g-.5),are*(1.-smoothstep(14.,70.,ds)));}
          gRg=mix(.92,mix(.70,.86,n1),rd);gDn=vec2(0.);if(ds<34.){vec2 e=vec2(.0035,0.);vec4 dx=texture2D(uDt,du+e.xy)-texture2D(uDt,du-e.xy),dy=texture2D(uDt,du+e.yx)-texture2D(uDt,du-e.yx);gDn=vec2(dot(dx,wt),dot(dy,wt))*(1.-smoothstep(16.,34.,ds))*vec2(.85);}
          vec2 w=vW.xz;float sh=smoothstep(.02,.28,g.a);
          float w1=texture2D(uNz,w*.0045+uT*vec2(.004,.003)).r,w2=texture2D(uNz,w*.017-uT*vec2(.011,.006)).r,w3=texture2D(uNz,w*.06+uT*vec2(.02,-.016)).r;
          float wv=w1*.5+w2*.32+w3*.18;gWn=vec2(texture2D(uNz,w*.03+uT*.013).r-.5,texture2D(uNz,w.yx*.03-uT*.011+.37).r-.5)+vec2(w3-.5,w2-.5);
          float foam=smoothstep(.55,.62,wv+sh*.22*(.7+.5*sin(uT*1.1+w1*30.)))*(.25+sh*1.2)*step(.01,g.a)+smoothstep(.605,.64,wv)*.25;
          vec3 wc=mix(vec3(.004,.07,.13),vec3(.01,.25,.32),smoothstep(.38,.62,wv)+sh*.6)+uSky*.10+foam*vec3(.8,.85,.85);
          diffuseColor.rgb*=mix(gc,wc,gWat);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(gRg,.14,gWat);')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal-(viewMatrix*vec4(gDn.x,0.,gDn.y,0.)).xyz);\nif(gWat>.01){float q=1.-smoothstep(60.,900.,distance(cameraPosition,vW));normal=normalize(mix(normal,normalize((viewMatrix*vec4(gWn.x*.55*(.25+.75*q),1.,gWn.y*.55*(.25+.75*q),0.)).xyz),gWat));}');
    }; m.customProgramCacheKey = () => far ? 'gf' : 'gn'; return m;
  }
  // ---------- fachadas ----------
  facades() {
    const N = 14, W = 512, data = new Uint8Array(N * W * W * 4), cv = this.canvas(W), c = cv.getContext('2d', { willReadFrequently: true });
    const wall = (col, no = 10) => { c.fillStyle = col; c.fillRect(0, 0, W, W); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(${rnd(i) < .5 ? '0,0,0' : '255,255,255'},${rnd(i + 9) * .03})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * W, rnd(i + 3) * 60, rnd(i + 4) * no); } };
    const glass = (x, y, w, h, i) => { const g = c.createLinearGradient(x, y, x + w * .4, y + h); g.addColorStop(0, '#6f8794'); g.addColorStop(.5, '#2b3a45'); g.addColorStop(1, '#18222b'); c.fillStyle = g; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(8,6,16,.5)'; c.fillRect(x, y, w, 9); c.fillRect(x, y, 5, h); if (rnd(i * 31 + 3) > .55) { c.fillStyle = 'rgba(238,226,200,.55)'; c.fillRect(x, y, w * (.25 + rnd(i) * .3), h); } };
    const B = 256; let lit = [];
    const L = (x, y, w, h) => lit.push([x, y, w, h]);
    const bays = f => { for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) f(i * B, j * B, i + j * 2); };
    const rail = (x, y, w, h, col = '#1d1b20') => { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, y + h, w, 14); c.strokeStyle = col; c.lineWidth = 3; for (let a = x + 2; a <= x + w; a += 10) { c.beginPath(); c.moveTo(a, y); c.lineTo(a, y + h); c.stroke(); } c.lineWidth = 6; c.strokeRect(x, y, w, h); };
    const shut = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(0,0,0,.28)'; for (let a = y + 5; a < y + h; a += 9) c.fillRect(x + 3, a, w - 6, 3); };
    const F = [
      () => { wall('#f4efe6'); bays((x, y, i) => { c.fillStyle = '#fffdf6'; c.fillRect(x + 66, y + 26, 124, 212); c.fillRect(x + 54, y + 14, 148, 18); c.fillStyle = 'rgba(60,40,30,.35)'; c.fillRect(x + 54, y + 32, 148, 6); glass(x + 82, y + 44, 92, 194, i); L(x + 82, y + 44, 92, 194); c.fillStyle = '#e9e2d4'; c.fillRect(x + 125, y + 44, 6, 194); c.fillRect(x + 82, y + 92, 92, 5); c.fillStyle = '#d8d0c2'; c.fillRect(x + 40, y + 236, 176, 12); rail(x + 44, y + 160, 168, 76); }); },
      () => { wall('#f1e9dc'); c.fillStyle = 'rgba(90,60,40,.16)'; for (let y = 0; y < W; y += 32) c.fillRect(0, y, W, 3); bays((x, y, i) => { c.fillStyle = '#fff8ec'; c.fillRect(x + 70, y + 30, 116, 210); c.beginPath(); c.arc(x + 128, y + 34, 58, Math.PI, 0); c.fill(); glass(x + 84, y + 50, 88, 188, i); L(x + 84, y + 50, 88, 188); shut(x + 84, y + 50, 26, 188, '#5f7a63'); shut(x + 146, y + 50, 26, 188, '#5f7a63'); if (i % 2 === 0) { c.fillStyle = '#ddd3c2'; c.fillRect(x + 50, y + 238, 156, 12); rail(x + 54, y + 168, 148, 70); } else { c.fillStyle = '#ddd3c2'; c.fillRect(x + 64, y + 212, 128, 14); } }); },
      () => { wall('#efe7e0'); c.strokeStyle = 'rgba(150,90,70,.3)'; c.lineWidth = 5; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(i * 128 + 64, 10, 40, 0, 7); c.arc(i * 128 + 64, 266, 40, 0, 7); c.stroke(); } bays((x, y, i) => { c.fillStyle = '#fbf6ee'; c.fillRect(x + 28, y + 40, 200, 196); glass(x + 40, y + 50, 176, 180, i); L(x + 40, y + 50, 176, 180); c.fillStyle = '#7a5b42'; for (const a of [40, 82, 125, 168, 210]) c.fillRect(x + a, y + 50, 6, 180); c.fillRect(x + 40, y + 100, 176, 6); c.fillStyle = '#d5ccbf'; c.fillRect(x + 20, y + 230, 216, 16); }); },
      () => { wall('#efe3cd', 40); bays((x, y, i) => { c.fillStyle = 'rgba(120,80,50,.12)'; c.fillRect(x + rnd(i) * 80, y, 90, 256); c.fillStyle = '#d9c9ac'; c.fillRect(x + 78, y + 60, 100, 170); glass(x + 88, y + 70, 80, 160, i); L(x + 88, y + 70, 80, 160); shut(x + 88, y + 70, 80, i % 3 === 0 ? 100 : 46, i % 2 ? '#6b7d5a' : '#8a6a4b'); rail(x + 64, y + 170, 128, 60); if (i === 1 || i === 2) ['#f2f2f0', '#c94f4f', '#4f7fb5', '#f0c85a'].forEach((q, a) => { c.fillStyle = q; c.fillRect(x + 68 + a * 31, y + 178, 26, 44); }); }); },
      () => { wall('#ead6bd', 60); bays((x, y, i) => { c.fillStyle = '#cbb596'; c.fillRect(x + 84, y + 64, 88, 130); glass(x + 92, y + 72, 72, 116, i); L(x + 92, y + 72, 72, 116); shut(x + 66, y + 72, 26, 116, '#4f6f78'); shut(x + 164, y + 72, 26, 116, '#4f6f78'); c.fillStyle = '#b7a183'; c.fillRect(x + 78, y + 190, 100, 10); if (i % 2) { c.fillStyle = '#b5553c'; c.fillRect(x + 92, y + 176, 72, 14); c.fillStyle = '#4e7f43'; for (let a = 0; a < 7; a++) { c.beginPath(); c.arc(x + 96 + a * 11, y + 172, 9, 0, 7); c.fill(); } } }); },
      () => { wall('#d79c78'); c.fillStyle = 'rgba(90,40,20,.2)'; for (let y = 0; y < W; y += 11) { c.fillRect(0, y, W, 2); for (let x = (y / 11 & 1) * 14; x < W; x += 28) c.fillRect(x, y, 2, 11); } bays((x, y, i) => { c.fillStyle = '#e9e4da'; c.fillRect(x + 20, y + 44, 216, 200); glass(x + 28, y + 52, 200, 120, i); L(x + 28, y + 52, 200, 120); c.fillStyle = '#e9e4da'; c.fillRect(x + 124, y + 52, 7, 120); c.fillStyle = '#d8d2c6'; c.fillRect(x + 12, y + 172, 232, 76); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x + 12, y + 244, 232, 10); if (i !== 2) { const g = ['#2f7a55', '#c9803a', '', '#2f7a55'][i]; c.fillStyle = g; c.fillRect(x + 24, y + 48, 208, 58); c.fillStyle = 'rgba(255,255,255,.35)'; for (let a = 0; a < 208; a += 26) c.fillRect(x + 24 + a, y + 48, 12, 58); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 24, y + 104, 208, 5); } }); },
      () => { wall('#9fb7c4'); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const q = i + j * 8, v = 70 + rnd(q * 5) * 60; c.fillStyle = `rgb(${v * .75},${v * 1.05},${v * 1.3})`; c.fillRect(i * 64 + 3, j * 128 + 3, 58, 98); if (rnd(q + 50) > .4) L(i * 64 + 3, j * 128 + 3, 58, 98); c.fillStyle = '#c9d3d8'; c.fillRect(i * 64, j * 128 + 104, 64, 24); } },
      () => { wall('#ded8ce'); c.fillStyle = 'rgba(0,0,0,.07)'; for (let y = 0; y < W; y += 64) c.fillRect(0, y, W, 3); for (let i = 0; i < 4; i++) { c.fillStyle = '#c5bdb0'; c.fillRect(i * 128, 0, 22, W); glass(i * 128 + 42, 70, 66, 340, i); L(i * 128 + 42, 70, 66, 340); c.fillStyle = '#c5bdb0'; for (let y = 120; y < 400; y += 70) c.fillRect(i * 128 + 42, y, 66, 5); } },
      () => { wall('#dcc7a2', 30); c.fillStyle = 'rgba(80,55,30,.2)'; for (let y = 0; y < W; y += 42) { c.fillRect(0, y, W, 3); for (let x = (y / 42 & 1) * 40; x < W; x += 80) c.fillRect(x, y, 3, 42); } for (let i = 0; i < 4; i++) { c.fillStyle = '#c0a57a'; c.fillRect(i * 128 + 4, 0, 16, W); for (const y of [30, 286]) { c.fillStyle = '#3a2d2a'; c.beginPath(); c.moveTo(i * 128 + 44, y + 190); c.lineTo(i * 128 + 44, y + 60); c.quadraticCurveTo(i * 128 + 48, y + 16, i * 128 + 74, y); c.quadraticCurveTo(i * 128 + 100, y + 16, i * 128 + 104, y + 60); c.lineTo(i * 128 + 104, y + 190); c.fill(); c.fillStyle = ['#3d6d8a', '#a8573c', '#6a8a4a', '#b98a35'][i]; c.fillRect(i * 128 + 54, y + 60, 40, 110); L(i * 128 + 54, y + 60, 40, 110); } } },
      () => { wall('#c4603f'); c.fillStyle = 'rgba(60,15,5,.3)'; for (let y = 0; y < W; y += 14) { c.fillRect(0, y, W, 2); for (let x = (y / 14 & 1) * 18; x < W; x += 36) c.fillRect(x, y, 2, 14); } c.fillStyle = '#e0c49a'; c.fillRect(0, 0, W, 22); c.fillRect(0, 240, W, 12); },
      () => { wall('#8fa6bd'); for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const q = rnd(i * 77 + j * 191), r = rnd(i * 13 + j * 7 + 4); c.fillStyle = q < .42 ? `rgb(${170 + r * 60},${50 + r * 40},${60 + r * 30})` : q < .8 ? `rgb(${60 + r * 30},${95 + r * 50},${160 + r * 60})` : '#cdd6de'; c.fillRect(i * 16 + 1, j * 16 + 1, 14, 14); if (q > .3) L(i * 16 + 1, j * 16 + 1, 14, 14); } },
      // plantas bajas: Eixample, Ciutat Vella y lisa
      () => { wall('#d9d1c4'); const s = ['#b3262d', '#1f5f4d', '#22324f', '#d9902f'], n = ['FORN DE PA', 'FARMÀCIA', 'BAR · TAPES', 'LLIBRERIA']; for (let i = 0; i < 4; i++) { const x = i * 128; c.fillStyle = '#c9c0b1'; c.fillRect(x, 0, 14, W); if (i === 2) { shut(x + 22, 130, 98, 382, '#8d9094'); c.fillStyle = '#3aa6a0'; c.font = 'bold 42px Arial'; c.save(); c.translate(x + 26, 400); c.rotate(-.2); c.fillText('BCN', 0, 0); c.restore(); } else { glass(x + 22, 130, 98, 330, i + 3); L(x + 22, 130, 98, 330); c.fillStyle = 'rgba(255,220,160,.35)'; c.fillRect(x + 22, 200, 98, 220); c.fillStyle = '#6d5a48'; c.fillRect(x + 22, 460, 98, 52); c.fillRect(x + 68, 130, 5, 330); } c.fillStyle = s[i]; c.fillRect(x + 14, 66, 114, 56); L(x + 14, 66, 114, 56); c.fillStyle = '#fff'; c.font = 'bold 17px Arial'; c.fillText(n[i], x + 20, 100, 102); } c.fillStyle = '#efe8dc'; c.fillRect(0, 0, W, 40); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 40, W, 6); },
      () => { wall('#cdb592', 40); for (let i = 0; i < 4; i++) { const x = i * 128; c.fillStyle = '#a89068'; c.beginPath(); c.moveTo(x + 14, W); c.lineTo(x + 14, 170); c.arc(x + 64, 170, 50, Math.PI, 0); c.lineTo(x + 114, W); c.fill(); c.save(); c.beginPath(); c.moveTo(x + 24, W); c.lineTo(x + 24, 170); c.arc(x + 64, 170, 40, Math.PI, 0); c.lineTo(x + 104, W); c.clip(); if (i % 2) shut(x + 20, 120, 90, 392, ['', '#6d4a33', '', '#7c8b86'][i]); else { glass(x + 20, 120, 90, 392, i); c.fillStyle = 'rgba(255,200,120,.45)'; c.fillRect(x + 20, 200, 90, 312); L(x + 24, 180, 80, 300); } c.restore(); if (i === 1) { c.fillStyle = '#e94f8a'; c.font = 'bold 52px Arial'; c.fillText('K2', x + 34, 420); } } },
      () => { wall('#d0c8bb'); c.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 60; y < W; y += 90) c.fillRect(0, y, W, 4); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, 440, W, 72); },
    ];
    F.forEach((f, i) => {
      lit = []; c.globalAlpha = 1; f(); const im = c.getImageData(0, 0, W, W).data;       // alfa = máscara de ventana (255 no, menos = sí)
      for (let k = 3; k < im.length; k += 4) im[k] = 255; lit.forEach(([x, y, w, h], q) => { const v = 40 + (rnd(q * 91 + i * 17) * 150 | 0); for (let b = y | 0; b < Math.min(W, y + h); b++) for (let a = x | 0; a < Math.min(W, x + w); a++) im[(b * W + a) * 4 + 3] = v; });
      for (let y = 0; y < W; y++) data.set(im.subarray((W - 1 - y) * W * 4, (W - y) * W * 4), (i * W + y) * W * 4);
    });
    const t = new THREE.DataArrayTexture(data, W, W, N); t.format = THREE.RGBAFormat; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
  }
  buildingMat() {
    const m = new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.FrontSide }), fac = this.facades();
    m.onBeforeCompile = s => {
      s.uniforms.uF = { value: fac }; s.uniforms.uN = this.uni.n; s.uniforms.uSky = this.uni.sky; s.uniforms.uNz = { value: this.noise };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fuv;attribute vec4 tint;varying vec3 vF;varying vec4 vT;varying vec3 vWp,vWn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=fuv;vT=tint;vWp=position;vWn=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray;varying vec3 vF;varying vec4 vT;varying vec3 vWp,vWn;uniform sampler2DArray uF;uniform sampler2D uNz;uniform float uN;uniform vec3 uSky;vec3 gEm;float gGl,gHt;\nfloat hh(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*437.585);}')
        .replace('#include <map_fragment>', `gEm=vec3(0.);gGl=0.;gHt=0.;float ly=floor(vT.a*255.+.5),rs=0.;if(ly>15.5&&ly<30.){ly-=16.;rs=1.;}vec2 id=floor(vT.rg*255.+.5);float dst=distance(cameraPosition,vWp);
          if(ly>30.){float n=texture2D(uNz,vWp.xz*.07).r,n2=texture2D(uNz,vWp.xz*.6).r;diffuseColor.rgb*=vT.rgb*(.7+.4*n+.25*n2);}
          else{ bool gf=vF.y<3.9;bool big=ly>5.5;vec2 uv=vec2(vF.x*.5,(vF.y-3.9)/6.3);vec2 dx=dFdx(uv),dy=dFdy(uv);float la=ly;
            if(ly==8.||ly==10.){uv=vec2(vF.x*.4,vF.y/8.);}
            if(gf&&ly!=8.&&ly!=10.&&ly!=9.){uv=vec2(vF.x*.36+floor(vT.r*37.)*.25,vF.y/3.9);dx=vec2(dx.x*.72,dx.y*1.6);dy=vec2(dy.x*.72,dy.y*1.6);la=(big||rs>.5)?13.:(ly==3.||ly==4.)?12.:11.;}
            vec4 f=textureGrad(uF,vec3(uv,la),dx,dy);float win=smoothstep(.985,.90,f.a);
            float blk=vF.x<-900.||(vF.y<0.&&ly<6.)?1.:0.;if(blk>.5){f=vec4(.8,.77,.72,1.);win=0.;}
            float gr=.86+.2*texture2D(uNz,vec2(vWp.x+vWp.z,vWp.y)*.03).r;
            gHt=dot(f.rgb,vec3(.33))*(1.-win)-win*.25;
            vec3 rm=vec3(0.);float rin=0.;if(gf&&win>.5&&la>10.5&&la<12.5&&dst<70.&&(la>11.5||vF.y<2.95)){vec3 vn=normalize(vWn),vd=normalize(vWp-cameraPosition),rd=vec3(dot(vd,vec3(vn.z,0.,-vn.x)),vd.y,-dot(vd,vn));if(rd.z>.02){vec2 sh=vec2(uv.x*4.,0.);float si=floor(sh.x);vec3 ro=vec3(fract(sh.x)*2.2,vF.y,0.);float tx=rd.x>0.?(2.2-ro.x)/rd.x:-ro.x/min(rd.x,-1e-4),ty=rd.y>0.?(3.0-ro.y)/rd.y:(-.1-ro.y)/min(rd.y,-1e-4),tz=3.4/rd.z,tt=min(tx,min(ty,tz));vec3 h=ro+rd*tt;float k=hh(vec2(si,id.x)),fl=1.-h.z/6.;
              vec3 wl=mix(vec3(.85,.66,.42),mix(vec3(.55,.72,.70),vec3(.86,.80,.70),step(.6,k)),step(.35,k));if(tt==ty)rm=rd.y>0.?mix(vec3(.9),vec3(3.2,2.7,1.9),step(.35,fract(h.z*.6))*step(abs(h.x-1.1),.5)):vec3(.42,.30,.20)*(.8+.2*step(.5,fract(h.x*2.)));else{vec2 g=tt==tz?h.xy*vec2(3.2+3.*k,2.3+.8*hh(vec2(si,3.))):vec2(h.z*3.,h.y*2.3);vec2 gi=floor(g),gg=fract(g);float it=step(.12,gg.x)*step(gg.x,.88)*step(.16,gg.y)*step(gg.y,.62+.3*hh(gi+si));float pr=hh(gi+si*3.1);vec3 pc=mix(mix(vec3(.62,.36,.16),vec3(.92,.80,.58),pr),.5+.42*cos(6.28*(k*3.+pr*.28+vec3(0.,.33,.67))),step(.45,k)*.75);rm=mix(wl*(.50+.12*step(.86,gg.y)),pc*(.75+.4*gg.y),it*step(.35,h.y)*step(h.y,2.45)*step(.18,hh(gi*1.7+k)));}rm*=fl*(.42+.26*k);rin=1.-smoothstep(50.,70.,dst);}}
            vec3 col=mix(f.rgb*mix(mix(vT.rgb,vec3(1.),.25),vec3(1.),win)*gr,rm,rin*.86);
            if(ly<6.){ if(vF.z<.75&&!gf){col=mix(vT.rgb,vec3(1.),.45)*.85;win=0.;} else if(vF.z<1.05&&!gf)col*=.5; if(vF.y>3.72&&vF.y<4.05)col=vT.rgb*.8; }
            col*=mix(.62,1.,smoothstep(-.5,5.,vF.y));
            diffuseColor.rgb*=col; float hs=fract(sin(dot(floor(vec2(vF.x*.5,(vF.y-3.9)/6.3))+id*.37,vec2(12.99,78.23)))*437.585);
            float on=step(f.a+hs*.55,.82)*win; if(gf)on=win*.9; gEm=rm*rin*(.10+uN*1.1)+(1.-rin*.75)*vec3(1.,.72,.38)*on*uN*f.rgb*(gf?1.9:1.35)*(.55+.45*hs)+vec3(1.,.62,.30)*on*uN*.20; gGl=win*(ly==6.?1.:.55); }`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.25,gGl);')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{float q=1.-smoothstep(25.,70.,distance(cameraPosition,vWp));if(q>0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec2 dh=clamp(vec2(dFdx(gHt),dFdy(gHt)),-.25,.25)*.10*q;normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}}')
        .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=gEm;{vec3 vd=normalize(vWp-cameraPosition),r=reflect(vd,normalize(vWn));float fr=.12+.55*pow(1.-abs(dot(vd,normalize(vWn))),3.);totalEmissiveRadiance+=uSky*gGl*fr*(.35+.65*smoothstep(-.1,.5,r.y));}`);
    }; return m;
  }
  chunkGeo(list) {
    const P = [], N = [], F = [], T = [], I = []; let nv = 0;
    const v = (x, y, z, nx, ny, nz, a, b, c, r, g, bl, l) => { P.push(x, y, z); N.push(nx * 127, ny * 127, nz * 127); F.push(a, b, c); T.push(r, g, bl, l); return nv++; };
    const PAL = [[238, 214, 172], [226, 190, 142], [235, 222, 196], [214, 170, 132], [240, 226, 188], [205, 186, 160], [222, 178, 158], [198, 202, 178], [246, 238, 222], [218, 160, 118]], ROOF = [[186, 104, 74], [172, 112, 86], [178, 160, 142], [196, 122, 88], [160, 150, 142]];
    for (const b of list) {
      const p = b.p, n = p.length / 2, s = (p[0] * 10 | 0) * 73856 ^ (p[1] * 10 | 0) * 19349, R = rnd(s); let lo = 1e9, av = 0;
      for (let i = 0; i < n; i++) { const g = this.h(p[i * 2], p[i * 2 + 1]); lo = Math.min(lo, g); av += g / n; }
      const spec = b.st >= 6, res0 = b.st < 6 && (b.h < 9.5 || av > 95) && b.st !== 3 ? 16 : 0, col = b.st === 5 || spec ? (b.st === 5 ? [240 - R * 40, 226 - R * 50, 214 - R * 60] : [245, 242, 238]) : PAL[R * PAL.length | 0], bot = b.mn ? av + b.mn : lo - .6, top = av + b.h - (b.rf ? b.rh : 0);
      if (top <= bot) continue; let cum = 0;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, x0 = p[i * 2], z0 = p[i * 2 + 1], x1 = p[j * 2], z1 = p[j * 2 + 1], l = Math.hypot(x1 - x0, z1 - z0); if (l < .05) continue;
        const nx = (z1 - z0) / l, nz = -(x1 - x0) / l; let u0, u1; const res = res0 || (b.st < 6 && l > 2 && !this.near((x0 + x1) / 2 + nx * 4, (z0 + z1) / 2 + nz * 4, 16, 7) ? 16 : 0);      // los bajos que no dan a una calle no llevan tiendas
       
        if (b.st === 10 || (n > 12 && l < 4)) { u0 = 90 - cum / 3.2; cum += l; u1 = 90 - cum / 3.2; } else { const k = Math.round(l / 3.2); if (k < 1 && b.st < 8) u0 = u1 = -999; else { u1 = i * 2 % 7; u0 = u1 + Math.max(k, .4); } }
        const a = v(x0, bot, z0, nx, 0, nz, u0, bot - av, top - bot, ...col, b.st + res); v(x1, bot, z1, nx, 0, nz, u1, bot - av, top - bot, ...col, b.st + res); v(x1, top, z1, nx, 0, nz, u1, top - av, 0, ...col, b.st + res); v(x0, top, z0, nx, 0, nz, u0, top - av, 0, ...col, b.st + res);
        I.push(a, a + 2, a + 1, a, a + 3, a + 2);
      }
      const rc = b.st === 8 ? [205, 190, 160] : b.st === 9 ? [190, 96, 66] : b.st === 6 || b.st === 7 ? [168, 166, 162] : ROOF[rnd(s + 5) * ROOF.length | 0];
      if (b.rf) {                                                    // agujas, cúpulas y tejados
        let cx = 0, cz = 0; for (let i = 0; i < n; i++) { cx += p[i * 2] / n; cz += p[i * 2 + 1] / n; } const K = b.rf === 2 ? 7 : 1, lay = b.st === 10 ? 10 : 31, c2 = b.st === 10 ? col : rc;
        for (let k = 0; k < K; k++) {
          const f = q => b.rf === 2 ? [Math.cos(q / K * Math.PI / 2), Math.sin(q / K * Math.PI / 2)] : [1 - q, q], [r0, y0] = f(k), [r1, y1] = f(k + 1); let cu = 0;
          for (let i = 0; i < n; i++) {
            const j = (i + 1) % n, ax = p[i * 2] - cx, az = p[i * 2 + 1] - cz, bx = p[j * 2] - cx, bz = p[j * 2 + 1] - cz, l = Math.hypot(bx - ax, bz - az) || 1, m = Math.hypot(ax, az) || 1, ny = b.rf === 2 ? y0 : m / (b.rh + m), q = Math.sqrt(Math.max(0, 1 - ny * ny)), nx = (bz - az) / l * q, nz = -(bx - ax) / l * q, u0 = cu / 3.2; cu += l; const u1 = cu / 3.2, Y0 = top + y0 * b.rh, Y1 = top + y1 * b.rh;
            const a = v(cx + ax * r0, Y0, cz + az * r0, nx, ny, nz, u0, Y0 - av, 9, ...c2, lay); v(cx + bx * r0, Y0, cz + bz * r0, nx, ny, nz, u1, Y0 - av, 9, ...c2, lay); v(cx + bx * r1, Y1, cz + bz * r1, nx, ny, nz, u1, Y1 - av, 9, ...c2, lay); v(cx + ax * r1, Y1, cz + az * r1, nx, ny, nz, u0, Y1 - av, 9, ...c2, lay); I.push(a, a + 2, a + 1, a, a + 3, a + 2);
          }
        }
      } else {
        const c = []; for (let i = 0; i < n; i++) c.push(new THREE.Vector2(p[i * 2], p[i * 2 + 1])); const o = nv; for (const q of c) v(q.x, top - (b.st < 6 ? .5 : 0), q.y, 0, 1, 0, 0, 0, 0, ...rc, 31);
        for (const t of THREE.ShapeUtils.triangulateShape(c, [])) { const [A, B, C] = t, ar = (c[B].x - c[A].x) * (c[C].y - c[A].y) - (c[B].y - c[A].y) * (c[C].x - c[A].x); ar > 0 ? I.push(o + A, o + C, o + B) : I.push(o + A, o + B, o + C); }
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(N), 3, true)); g.setAttribute('fuv', new THREE.Float32BufferAttribute(F, 3)); g.setAttribute('tint', new THREE.BufferAttribute(new Uint8Array(T), 4, true)); g.setIndex(nv > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1)); g.computeBoundingSphere(); return g;
  }
  // ---------- árboles y mobiliario ----------
  /** Qué hay en cada chaflán: 0 contenedores · 1 carga y descarga · 2 aparcamiento */
  chT(O, i) { return (i + O.id) % O.ch.length % 3; }
  prepChunks() {
    this.bMat = this.buildingMat(); this.chunks = new Map(); this.cg = new Set();
    this.tall = []; for (const b of this.blds) { if (this.hide?.(b)) b.gone = b.tall = 1; else if (b.h > 55 || b.st === 8) { b.tall = 1; this.tall.push(b); } }
    { const V = this.view; this.vis = (x, z, w) => { if (!V) return false; const [a, b, c, d] = V, L = Math.hypot(c - a, d - b), u = ((x - a) * (c - a) + (z - b) * (d - b)) / L, v = Math.abs((x - a) * (d - b) - (z - b) * (c - a)) / L; return u > -12 && u < L && v < w + Math.max(0, u) * .16; }; }      // vista despejada desde la salida
    { const T = this.S('trees'); for (const z of this.Z) z.t = []; for (let i = 0; i < T.length; i += 2) this.zat(T[i] * U, T[i + 1] * U).t.push(T[i] * U, T[i + 1] * U); }
    const lf = this.canvas(256), c = lf.getContext('2d'); for (let i = 0; i < 420; i++) { const a = rnd(i) * 6.28, d = Math.sqrt(rnd(i + 1)) * 112, g = 120 + rnd(i + 5) * 105 - d * .25; c.fillStyle = `rgb(${g * (.70 + rnd(i * 3) * .16) | 0},${g | 0},${g * .40 | 0})`; c.save(); c.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); c.rotate(rnd(i + 3) * 7); c.beginPath(); c.ellipse(0, 0, 13, 6.5, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(20,40,0,.25)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
    const lt = new THREE.CanvasTexture(lf); lt.colorSpace = THREE.SRGBColorSpace;
    this.leafM = new THREE.MeshStandardMaterial({ map: lt, alphaTest: .4, alphaToCoverage: true, side: THREE.DoubleSide, roughness: .95, vertexColors: true, envMapIntensity: .4 }); this.leafM.onBeforeCompile = s => { s.uniforms.uT = this.uni.t; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xz+=sin(uT*1.4+instanceMatrix[3][0]*.3+position.y*1.3+position.x)*.07;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal*=faceDirection;'); }; this.woodM = new THREE.MeshStandardMaterial({ color: 0xa59c8c, roughness: 1, envMapIntensity: .6 }); this.woodM.onBeforeCompile = s => { s.uniforms.uNz = { value: this.noise }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=vec3(atan(position.z,position.x),position.y,instanceMatrix[3][0]);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB;uniform sampler2D uNz;').replace('#include <map_fragment>', 'float bk=texture2D(uNz,vec2(vB.x*.012+vB.z*.13,vB.y*.012)).r;diffuseColor.rgb*=mix(vec3(.62,.60,.46),vec3(1.28,1.22,1.02),smoothstep(.46,.54,bk))*mix(.62,1.,smoothstep(0.,1.2,vB.y));'); };
    const crown = (L, n, sz) => { const P = [], N = [], UV = [], K = []; let k = 0; const v = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler(); for (const [cx, cy, cz, rx, ry] of L) for (let i = 0; i < n; i++) {
      const y = 1 - 2 * (i + .5) / n, a = i * 2.39996 + cx, rr = Math.sqrt(1 - y * y), nx = Math.cos(a) * rr, nz = Math.sin(a) * rr, s = sz * (.8 + rnd(k * 7) * .45); q.setFromEuler(e.set(rnd(k) * 6.3, rnd(k + 9) * 6.3, rnd(k + 5) * 6.3)); k++;
      for (const [u, w] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { v.set((u - .5) * s, (w - .5) * s, 0).applyQuaternion(q); P.push(cx + nx * rx * .78 + v.x, cy + y * ry * .78 + v.y, cz + nz * rx * .78 + v.z); const l = Math.hypot(nx, y + .35, nz); N.push(nx / l, (y + .35) / l, nz / l); UV.push(u, w); const c = .5 + .5 * (y * .5 + .5) + rnd(k * 3) * .12; K.push(c, c, c * .95); }
    } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); return g; }, lo = this.maxHi < 20;
    this.leafG = crown([[0, 6.7, 0, 2.3, 2.0], [1.3, 5.6, .6, 1.5, 1.2], [-1.2, 5.7, -.8, 1.5, 1.2]], lo ? 9 : 17, lo ? 2.7 : 2.1); this.pineG = crown([[0, 6, 0, 2.2, 1.5], [.3, 7.4, .2, 1.4, 1.1]], lo ? 8 : 13, 2.3); { const tr = (a, b, h, n, x, y, z, r) => { const g = new THREE.CylinderGeometry(a, b, h, n, 1, true); if (r) g.rotateZ(-r); return g.translate(x, y, z); }; this.trunkG = merge(this.q > 1 ? [tr(.10, .15, 4.6, 7, 0, 2.3, 0), tr(.04, .08, 2.2, 4, .5, 4.9, .2, .5), tr(.04, .08, 2.2, 4, -.4, 4.9, -.3, -.5)] : [tr(.09, .15, 5.6, 5, 0, 2.8, 0)]); }
    this.palmM = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .7, envMapIntensity: .5 });
    { const P = [], N = [], K = [], nf = lo ? 9 : 15, nl = lo ? 6 : 10, V = (x, y, z, c, r, g, b) => { P.push(x, y, z); N.push(x * .12, 1, z * .12); K.push(r * c, g * c, b * c); };      // palmera: frondas de hojas sueltas
      for (let i = 0; i < nf; i++) { const a = i * 2.39996, up = i / nf, ca = Math.cos(a), sa = Math.sin(a), L = 2.7 + rnd(i) * .7, e0 = .15 + up * 1.15, at = u => { const x = L * u * (1 - .18 * u), y = 8.15 + x * e0 - x * x * (.20 + .10 * up); return [x, y]; }, c0 = .62 + up * .4;
        for (let k = 0; k < nl; k++) { const u = (k + .8) / (nl + .5), [x, y] = at(u), [x2, y2] = at(Math.min(1.04, u + .16)), w = (.95 * Math.sin(Math.min(1, u * 1.25 + .12) * 2.5) + .18) * .95; for (const s of [1, -1]) { const p = (r, h, q, c) => V(r * ca - q * sa, h, r * sa + q * ca, c, .42, .62, .20); p(x, y, 0, c0 * .7); p(x2, y2, 0, c0 * .75); p(x2 + .34, y2 - .12 - w * .42, s * w, c0 * (1.05 + rnd(k + i * 9) * .25)); } } }
      const g = this.palmG = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); }
    this.palmT = cyl(.16, .24, 8.2, 7, 0, 4.1, 0);
    this.metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .25 });
    this.lampG = merge([paint(cyl(.06, .1, 7, 6, 0, 3.5, 0), 0x3c4044), paint(boxG(1.7, .08, .1, .8, 7, 0), 0x3c4044), paint(boxG(.6, .1, .26, 1.6, 6.95, 0), 0xf5efdd)]);
    // contenedor: [cuerpo y tapa, que toman el color de cada fracción; ruedas, boca y etiqueta]
    this.binG = [merge([paint(boxG(1.46, 1.06, 1.10, 0, .72, 0), 0xb4b4b4), paint(boxG(1.54, .12, 1.18, 0, 1.28, 0), 0x8a8a8a), paint(new THREE.CylinderGeometry(.60, .60, 1.52, 9, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).scale(1, .62, 1).translate(0, 1.33, 0).toNonIndexed(), 0xffffff), ...[-.5, 0, .5].map(x => paint(boxG(.07, .96, .03, x, .70, .565), 0x909090))]), merge([...[-.55, .55].flatMap(x => [-.38, .38].map(z => paint(boxG(.14, .20, .20, x, .10, z), 0x17191c))), paint(boxG(.80, .13, .03, 0, 1.48, .50).rotateX(0), 0x111316), paint(boxG(.40, .40, .02, .25, .80, .585), 0xffffff), paint(boxG(.24, .05, .025, .25, .86, .59), 0x2b2e34), paint(boxG(.24, .05, .025, .25, .76, .59), 0x2b2e34), paint(boxG(.10, .10, .10, -.70, 1.12, .52), 0x2b2e34), paint(boxG(.10, .10, .10, .70, 1.12, .52), 0x2b2e34)])];
    this.propG = [
      merge([paint(cyl(.06, .08, 3.4, 6, 0, 1.7, 0), 0xe5b21b), paint(boxG(.32, .95, .28, 0, 3.1, 0), 0x202224), ...[[3.4, 0x3a1512], [3.1, 0x352a0c], [2.8, 0x0e2f1e]].flatMap(([y, q]) => [paint(boxG(.21, .21, .03, 0, y - .03, -.15), q), paint(boxG(.26, .03, .16, 0, y + .10, -.20), 0x202224)])]),
      merge([paint(boxG(.5, .06, 1.7, 0, .45, 0), 0x9a6a3c), paint(boxG(.06, .5, 1.7, .25, .75, 0), 0x9a6a3c), paint(boxG(.45, .42, .08, 0, .22, .6), 0x333333), paint(boxG(.45, .42, .08, 0, .22, -.6), 0x333333)]),
      merge([paint(boxG(.42, 1.75, .30, 0, .88, -3.7), 0x3a3f45), paint(boxG(.44, .5, .32, 0, 1.45, -3.7), 0xd22730), paint(boxG(.05, .3, .22, -.21, 1.45, -3.7), 0xbfe8ff), paint(boxG(.12, .06, 7.0, .62, .03, -.2), 0x55595d), ...[0, 1, 2, 3, 4, 5].flatMap(i => { const z = -2.6 + i, tb = (x0, y0, x1, y1, r, c) => { const l = Math.hypot(x1 - x0, y1 - y0), g = new THREE.CylinderGeometry(r, r, l, 5).rotateZ(Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2).translate((x0 + x1) / 2, (y0 + y1) / 2, z); return paint(g.toNonIndexed(), c); }, R = 0xd22730, W = 0xf2f2f0, wh = x => paint(new THREE.TorusGeometry(.30, .028, 4, 14).translate(x, .33, z), 0x1b1b1b); return [paint(boxG(.14, .82, .26, .66, .41, z), 0x8a8d90), paint(boxG(.10, .12, .20, .66, .86, z), R), wh(.38), wh(-.62), tb(-.62, .33, -.32, .50, .025, W), tb(-.32, .36, .12, .62, .045, R), tb(-.32, .36, -.42, .88, .025, W), tb(.12, .62, .20, 1.02, .03, W), tb(.12, .62, .38, .33, .03, W), paint(boxG(.26, .06, .15, -.44, .92, z), 0x17181c), paint(boxG(.05, .05, .56, .17, 1.05, z), 0x17181c), paint(boxG(.24, .18, .30, .40, .86, z), 0x4a4e54), paint(boxG(.44, .10, .07, -.62, .60, z), R)]; })]),
      merge([[0xe8c320, -2.6], [0x2d6fb5, -.9], [0x3f8f4a, .8], [0x8a5a33, 2.5]].map(([q, z]) => [paint(boxG(1.2, 1.4, 1.5, 0, .75, z), 0x7d8286), paint(boxG(1.25, .22, 1.52, 0, 1.52, z), q)]).flat()),
      merge([paint(boxG(1.62, .07, 4.3, 0, 2.55, 0), 0x2b3035), paint(boxG(1.66, .13, 4.36, 0, 2.47, 0), 0x474d53), paint(boxG(1.4, .02, 4.0, 0, 2.40, 0), 0xf5efdd), ...[-1.95, -.65, .65, 1.95].map(z => paint(boxG(.07, 2.4, .07, .70, 1.2, z), 0x2b3035)), ...[-1.3, 0, 1.3].map(z => paint(boxG(.025, 1.75, 1.18, .71, 1.32, z), 0x9fc0cc)), paint(boxG(.05, .06, 4.0, .71, .42, 0), 0x2b3035), paint(boxG(1.4, 2.3, .14, 0, 1.3, 1.95), 0x2b3035), ...[-.9, -.1, .7].map(z => paint(boxG(.42, .05, .62, .40, .47, z), 0xa8703c)), paint(boxG(.05, .42, 2.3, .44, .22, -.1), 0x474d53), paint(boxG(.07, 2.9, .07, -.62, 1.45, -2.35), 0x9aa0a6), paint(boxG(.05, .62, .42, -.62, 2.62, -2.35), 0xd22730), paint(boxG(.055, .22, .30, -.62, 2.70, -2.35), 0xffffff), paint(boxG(.055, .5, .34, -.62, 1.55, -2.35), 0xf2f2ea)]),
      fontGeo(),
      merge([paint(boxG(1.9, 2.1, 3.0, .5, 1.05, 0), 0x2c5a48), paint(boxG(.05, 1.0, 2.5, -.47, 1.5, 0), 0x1b2a26), paint(boxG(2.3, .18, 3.4, .4, 2.2, 0), 0x1f4536), ...[0, 1, 2, 3, 4].map(i => paint(boxG(1.0, .06, .6, -.95, 2.12, -1.2 + i * .6), i % 2 ? 0xffffff : 0xe8402f)), ...[0, 1, 2, 3, 4, 5].flatMap(i => [paint(boxG(.42, .5, .44, -.85, .25, -1.25 + i * .5), 0x5b4632), paint(boxG(.4, .26, .4, -.85, .62, -1.25 + i * .5), [0xff4f7a, 0xffc21a, 0xe23b2e, 0xffffff, 0xa24fd6, 0xff8a2a][i])])]),
      ...[[0xff5436, 0xfff4e0, 0x18b7b0], [0x1d6fd1, 0xffffff, 0xffc21a]].map(([a, b, t]) => merge([paint(cyl(.03, .03, 2.1, 5, 0, 1.05, 0), 0xf2ead8), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => paint(new THREE.ConeGeometry(1.35, .5, 1, 1, true, i * Math.PI / 4, Math.PI / 4).translate(0, 2.05, 0), i % 2 ? a : b)), paint(boxG(.8, .05, 1.8, 1.3, .05, .2), t), paint(boxG(.7, .12, .3, 1.3, .1, -.6), b)])),
    ];
    if (this.tall.length) { this.farM = this.bMat.clone(); this.farM.onBeforeCompile = s => { this.bMat.onBeforeCompile(s); s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', 'float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth*mix(.22,1.,smoothstep(45.,150.,cameraPosition.y)));gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff);'); }; this.farM.customProgramCacheKey = () => 'tall'; const by = new Map(); for (const b of this.tall) { const k = Math.floor(b.p[0] / 1600) * 100 + Math.floor(b.p[1] / 1600); by.has(k) ? by.get(k).push(b) : by.set(k, [b]); } for (const L of by.values()) { const m = new THREE.Mesh(this.chunkGeo(L), this.farM); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; this.group.add(m); } }
  }
  /** Reparte en trozos de 256 m todo lo de una zona: edificios, árboles, farolas, coches y motos aparcados, contenedores y quioscos. A trozos, para no parar el juego. */
  *prep(Z) {
    const X0 = Z.i ? Z.x0 : -1e9, X1 = Z.i < 5 ? Z.x1 : 1e9, Y0 = Z.j ? Z.z0 : -1e9, Y1 = Z.j < 5 ? Z.z1 : 1e9, inz = (x, z, m = 0) => x >= X0 - m && x < X1 + m && z >= Y0 - m && z < Y1 + m, nul = { b: [], t: [], l: [], pr: [], pk: [] }, vis = this.vis; let ct = 0;
    const get = (x, z) => { if (!inz(x, z)) return nul; const i = Math.floor((x - ORG) / BC), j = Math.floor((z - ORG) / BC), k = j * 100 + i; let c = this.chunks.get(k); if (!c) this.chunks.set(k, c = { b: [], t: [], l: [], pr: [], pk: [], cx: i * BC + ORG + BC / 2, cz: j * BC + ORG + BC / 2, z: Z }); return c; };
    const ES = new Set(); { const u = v => (v - ORG) / CH; for (let j = u(Z.z0); j < u(Z.z1); j++) for (let i = u(Z.x0); i < u(Z.x1); i++) for (const e of this.cells[j * NC + i].e) ES.add(e); } const E = [...ES].sort((a, b) => a.id - b.id), OC = this.octs.filter(O => inz(O.x, O.z, 45)); yield;
    for (const b of this.blds) if (inz(b.p[0], b.p[1])) get(b.p[0], b.p[1]).b.push(b); for (const b of Z.b || []) { if (this.hide?.(b)) b.gone = b.tall = 1; get(b.p[0], b.p[1]).b.push(b); } yield;
    { const T = Z.t; for (let i = 0; i < T.length; i += 2) { if (!vis(T[i], T[i + 1], 5) && !this.oct(T[i], T[i + 1]) && !this.mt.boca(T[i], T[i + 1], 1.2)) get(T[i], T[i + 1]).t.push(T[i], T[i + 1]); if (i % 400 === 398) yield; } Z.t = null; }
    const o = {}; for (const e of E) if (e.cls < 5 && e.len > 24) { if (++ct % 40 === 0) yield; for (let s = 14; s < e.len - 8; s += 30) { this.at(e, s, o); const sd = (s / 30 | 0) % 2 ? 1 : -1, d = e.w / 2 + .9, x = o.x - o.dz * d * sd, z = o.z + o.dx * d * sd, q = inz(x, z) && this.near(x, z, 6, 6); if (!q && !inz(x, z) || q && q.d < q.e.w / 2 + .3 || this.inside(x, z) || vis(x, z, 4) || this.oct(x, z) || this.mt.boca(x, z, 1.5)) continue; get(x, z).l.push(x, z, Math.atan2(o.dz * sd, -o.dx * sd)); } }
    for (const e of E) if ((e.cls === 4 || e.cls === 3) && e.w >= 6 && e.len > 34 && rnd(e.id * 7) < .62) { if (++ct % 30 === 0) yield; const sd = rnd(e.id) < .5 && !e.one ? -1 : 1; for (let s = 14; s < e.len - 13; s += 5.1) { const mo = rnd(e.id * 31 + s) < .42; if (mo && rnd(e.id * 17 + s) > .34) continue; this.at(e, s, o); if (mo) { const d = e.w / 2 - 1.0; if (e.bk == null || Math.abs(e.bk - d * sd) > 2.3) for (let u = -1.9; u < 2; u += .94) { const x = o.x - o.dz * d * sd + o.dx * u, z = o.z + o.dx * d * sd + o.dz * u; if (rnd(x * 7 ^ z * 3) < .1 || this.inside(x, z) || this.oct(x, z) || vis(x, z, 3)) continue; (get(x, z).mo ||= []).push([x, z, Math.atan2(-o.dz * sd, o.dx * sd) + (rnd(x * 5) - .5) * .16]); } continue; } const d = e.w / 2 - .75, x = o.x - o.dz * d * sd, z = o.z + o.dx * d * sd; if (e.bk != null && Math.abs(e.bk - d * sd) < 2.3 || this.inside(x, z) || this.oct(x, z)) continue; get(x, z).pk.push([x, z, Math.atan2(o.dx * sd, o.dz * sd)]); } }
    for (const h of this.sig.H) if (inz(h.x, h.z) && !this.inside(h.x, h.z)) get(h.x, h.z).pr.push([0, h.x, h.z, h.a]);
    for (const [k, t] of [['bench', 1], ['bikes', 2], ['bus', 4], ['font', 5]]) { const P = this.S(k); for (let i = 0; i < P.length; i += 2) { const x = P[i] * U, z = P[i + 1] * U; if (!inz(x, z) || this.inside(x, z) || this.oct(x, z) || this.mt.boca(x, z, t === 2 ? 5 : 2.2)) continue; const n = this.near(x, z, 30, 6); let X = x, Zz = z, a = 0; if (n) { this.at(n.e, n.s, o); a = Math.atan2(o.dx, o.dz); } get(X, Zz).pr.push([t, X, Zz, a]); } }
    // contenedores: gris (resto), marrón (orgánica), amarillo (envases), azul (papel) y verde (vidrio), en fila junto al bordillo o en el chaflán
    const cn = (x, z, dx, dz, nx, nz, n, s) => { for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 1.66, X = x + dx * u, Zz = z + dz * u; if (this.inside(X, Zz) || this.inside(X - nx * .8, Zz - nz * .8) || this.water(X, Zz) || this.mt.boca(X, Zz, 2.2) || vis(X, Zz, 3)) continue; (get(X, Zz).cn ||= []).push([X, Zz, Math.atan2(nx, nz), n === 5 ? i : [4, 2, 3, 0, 1][(i + s) % 5]]); } }, cg = this.cg; yield;
    for (const O of OC) { if (++ct % 12 === 0) yield; O.ch.forEach((q, i) => { const T = this.chT(O, i); if (T === 0) cn(q.x + q.nx * .85, q.z + q.nz * .85, q.dx, q.dz, q.nx, q.nz, q.l > 9.5 ? 5 : 4, 0); else if (T === 2) for (let u = -q.l / 2 + 1; u < q.l / 2 - .8; u += .94) { const x = q.x + q.nx * 1.15 + q.dx * u, z = q.z + q.nz * 1.15 + q.dz * u; if (rnd(O.id * 3 + i + u * 9) > .09 && !vis(x, z, 3)) (get(x, z).mo ||= []).push([x, z, Math.atan2(-q.nx, -q.nz) + (rnd(x * 5) - .5) * .16]); } else for (let u = -q.l / 2 + 3; u < q.l / 2 - 2; u += 5.4) { if (rnd(O.id + i * 9 + u) < .35) continue; const x = q.x + q.nx * 1.15 + q.dx * u, z = q.z + q.nz * 1.15 + q.dz * u; if (!vis(x, z, 3)) get(x, z).pk.push([x, z, Math.atan2(q.dx, q.dz)]); } for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) cg.add((q.x / 26 + a | 0) * 1000 + (q.z / 26 + b | 0)); }); }
    { const P = this.S('bins'); for (let i = 0; i < P.length; i += 2) { const x = P[i] * U, z = P[i + 1] * U, k = (x / 26 | 0) * 1000 + (z / 26 | 0); if (!inz(x, z) || cg.has(k)) continue; if (++ct % 30 === 0) yield; const n = this.near(x, z, 24, 7); if (!n) continue; cg.add(k); this.at(n.e, n.s, o); const s = (z - o.z) * o.dx - (x - o.x) * o.dz > 0 ? 1 : -1, nar = n.e.w < 5.6 || n.e.cls > 4, d = Math.max(n.d, n.e.w / 2 - (nar ? .1 : .75)), px = o.x - o.dz * d * s, pz = o.z + o.dx * d * s; cn(px, pz, o.dx, o.dz, o.dz * s, -o.dx * s, n.e.len < 26 ? 2 : nar ? 3 : 5, i); } }
    yield; yield* place(this, get, vis, inz, E, OC);
  }
  forest(c) {             // árboles de Collserola y Montjuïc, siempre los mismos
    const X = c.cx - BC / 2, Z = c.cz - BC / 2, st = this.maxHi < 20 ? 17 : 12.5, W = new Set(); for (const [a, b] of [[64, 64], [192, 64], [64, 192], [192, 192]]) for (const w of this.cells[this.cell(X + a, Z + b)].a) if (w.t === 10) W.add(w);
    c.f = []; if (!W.size) return; for (let j = 0; j < BC / st; j++) for (let i = 0; i < BC / st; i++) {
      const s = (c.cx + i * 31) * 73 ^ (c.cz + j * 57) * 911, x = X + (i + rnd(s)) * st, z = Z + (j + rnd(s + 1)) * st; let ok = false; for (const w of W) if (this.pip(w.r[0], x, z) && !w.r.slice(1).some(r => this.pip(r, x, z))) { ok = true; break; }
      if (!ok || this.clar?.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2])) continue; const n = this.near(x, z, 9); if (n && n.d < n.e.w / 2 + 1.6 || this.inside(x, z)) continue; c.f.push(x, z);
    }
  }
  street(c) {             // lo que el mapa no trae: plátanos en paseos y avenidas, la Rambla y las sombrillas de playa
    const X0 = c.cx - BC / 2, Z0 = c.cz - BC / 2, inC = (x, z) => x >= X0 && x < X0 + BC && z >= Z0 && z < Z0 + BC, hasT = (x, z, r) => { for (let i = 0; i < c.t.length; i += 2) if (Math.abs(c.t[i] - x) < r && Math.abs(c.t[i + 1] - z) < r) return true; return false; }, E = new Set(), A = new Set(), o = {};
    for (const [a, b] of [[64, 64], [192, 64], [64, 192], [192, 192]]) { const q = this.cells[this.cell(X0 + a, Z0 + b)]; q.e.forEach(e => E.add(e)); q.a.forEach(a => a.t === 7 && A.add(a)); }
    for (const e of E) {
      const n = this.names[e.nm] || '', ram = n === 'La Rambla'; if (ram && e.cls === 7) { for (let s = 3; s < e.len; s += 7.2) for (const d of [-1, 1]) { this.at(e, s, o); const x = o.x - o.dz * d * 5.4, z = o.z + o.dx * d * 5.4; if (!inC(x, z) || hasT(x, z, 4.5) || this.inside(x, z)) continue; if ((s / 7.2 | 0) % 6 === (d > 0 ? 2 : 5)) { const X = o.x - o.dz * d * 3.6, Z = o.z + o.dx * d * 3.6, a = Math.atan2(o.dx, o.dz) + (d > 0 ? Math.PI : 0), k = s / 43.2 | 0; if (k % 3 === 0) (c.kq ||= []).push([k % 2, X, Z, a]); else c.pr.push([6, X, Z, a]); } else c.t.push(x, z); } continue; }
      if (ram || e.cls < 1 || e.cls > 5 || e.len < 22 || e.br || !(/^(Rambla|Passeig|Avinguda|Gran Via|Carrer d'Arag|Carrer de Balmes)/.test(n) || (e.cls < 5 && rnd(e.id * 17) < .5))) continue;
      const P = []; let old = 0, k = 0; for (let s = 12; s < e.len - 9; s += 8.6) for (const d of [-1, 1]) { this.at(e, s, o); const w = (e.w / 2 + 1.15) * d, x = o.x - o.dz * w, z = o.z + o.dx * w; k++; if (hasT(x, z, 6)) { old++; continue; } if (inC(x, z)) P.push(x, z, o.x - o.dz * (w + d * 1.2), o.z + o.dx * (w + d * 1.2)); }
      if (old > k * .3) continue; for (let i = 0; i < P.length; i += 4) { const x = P[i], z = P[i + 1]; if (this.vis?.(x, z, 5) || hasT(x, z, 4) || this.inside(x, z) || this.inside(P[i + 2], P[i + 3])) continue; const q = this.near(x, z, 9, 7); if (q && q.d < q.e.w / 2 + .7 || this.water(x, z)) continue; c.t.push(x, z); }
    }
    for (const a of A) { const b = this.box(a.r[0]); if (b[2] - b[0] < 70 && b[3] - b[1] < 70 || (b[0] + b[2]) * .37 + (b[1] + b[3]) * .335 < 3000) continue; for (let j = 0; j < 34; j++) for (let i = 0; i < 34; i++) { const s = (X0 + i * 31) * 73 ^ (Z0 + j * 57) * 191; if (rnd(s + 2) > .34) continue; const x = X0 + (i + rnd(s)) * 7.5, z = Z0 + (j + rnd(s + 1)) * 7.5; if (!inC(x, z) || !this.pip(a.r[0], x, z) || hasT(x, z, 2.5) || this.water(x, z)) continue; const q = this.near(x, z, 7, 8); if (q && q.d < q.e.w / 2 + 1.5) continue; c.pr.push([7 + (rnd(s + 5) < .5 ? 1 : 0), x, z, rnd(s + 4) * 6.28]); } }
  }
  makeChunk(c) {
    if (!c.f) { this.street(c); this.forest(c); }
    if (this.clar && !c.reg) for (const q of this.clar) { for (let i = c.t.length - 2; i >= 0; i -= 2) if (Math.hypot(c.t[i] - q[0], c.t[i + 1] - q[1]) < q[2]) c.t.splice(i, 2); c.pr = c.pr.filter(p => Math.hypot(p[1] - q[0], p[2] - q[1]) > q[2]); }
    c.g = new THREE.Group(); c.near = new THREE.Group(); c.det = new THREE.Group(); c.done = true;
    if (!c.reg) { for (const b of c.b) this.solid(b); for (let i = 0; i < c.t.length; i += 2) this.put(this.key(c.t[i], c.t[i + 1]), [c.t[i], c.t[i + 1]]); for (let i = 0; i < c.f.length; i += 2) this.put(this.key(c.f[i], c.f[i + 1]), [c.f[i], c.f[i + 1]]); }
    const near = c.b.filter(b => !b.tall);
    if (near.length) { const m = c.m = new THREE.Mesh(this.chunkGeo(near), this.bMat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; c.g.add(m); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), S = new THREE.Vector3(), V = new THREE.Vector3(), col = new THREE.Color();
    const inst = (g, m, list, cast, tint, kind) => { if (!list.length) return; const im = new THREE.InstancedMesh(g, m, list.length); list.forEach((t, i) => { M.compose(V.set(t[0], this.h(t[0], t[1]) - .03, t[1]), Q.setFromAxisAngle(Y, t[2]), S.set(t[3] || 1, t[4] || 1, t[3] || 1)); im.setMatrixAt(i, M); if (tint) im.setColorAt(i, col.setHSL(.19 + rnd(i + c.cx) * .1, .28, .66 + rnd(i * 3) * .3)); }); im.castShadow = cast; im.receiveShadow = true; im.computeBoundingSphere(); if (kind !== undefined) { c.w ||= {}; if (!c.reg) { c.w[kind] = list.map((t, i) => { const w = { x: t[0], z: t[1], a: t[2], im, i, c, kind }; this.put(this.key(t[0], t[1]), w); return w; }); } else c.w[kind]?.forEach(w => { w.im = im; if (w.gone) im.setMatrixAt(w.i, M.makeScale(0, 0, 0)); }); } (kind !== undefined ? c.det : c.near).add(im); return im; };
    const A = [], B = []; for (let i = 0; i < c.t.length; i += 2) { const x = c.t[i], z = c.t[i + 1], r = rnd(x * 91 ^ z * 37), k = .75 + r * .55, sea = x * .74 + z * .67 > 3480 && z < 4700; (sea || r > .95 ? B : A).push([x, z, r * 7, k, k * (.9 + rnd(x * 7) * .3)]); }
    const F = []; for (let i = 0; i < c.f.length; i += 2) { const r = rnd(c.f[i] * 91 ^ c.f[i + 1] * 37); F.push([c.f[i], c.f[i + 1], r * 7, .8 + r * .5, .75 + r * .7]); }
    inst(this.pineG, this.leafM, F, true, true); inst(this.trunkG, this.woodM, F, false);
    inst(this.leafG, this.leafM, A, true, true); inst(this.trunkG, this.woodM, A, true); inst(this.palmG, this.palmM, B, true); inst(this.palmT, this.woodM, B, true);
    const L = []; for (let i = 0; i < c.l.length; i += 3) L.push([c.l[i], c.l[i + 1], c.l[i + 2]]); inst(this.lampG, this.metal, L, true, false, 9);
    this.propG.forEach((g, t) => inst(g, this.metal, c.pr.filter(p => p[0] === t).map(p => [p[1], p[2], p[3]]), true, false, t));
    if (this.parkG && c.pk.length) {
      const K = [0xf2f2f0, 0xc9ccd0, 0x2b2e34, 0x8c9096, 0x9c2a2a, 0x24427a, 0xd9c7a0, 0x5d7f6a], G = this.parkG, ims = G.map(([g, m]) => { const im = inst(g, m, c.pk, m !== G[2][1]); if (im) c.det.add(im); return im; }); c.pk.forEach((t, i) => ims[0].setColorAt(i, col.set(K[rnd(t[0] * 13 ^ t[1] * 7) * K.length | 0]))); if (!c.reg) c.pk.forEach((t, i) => { const w = { x: t[0], z: t[1], a: t[2], im: ims[0], ims, i, c, kind: 20 }; this.put(this.key(t[0], t[1]), w); (c.pw ||= []).push(w); }); else c.pw?.forEach(w => { w.ims = ims; w.im = ims[0]; if (w.gone) for (const m of ims) m.setMatrixAt(w.i, M.makeScale(0, 0, 0)); });
    }
    if (c.mo) { const ims = (this.motoG ||= motoGeo(this.q)).map((g, i) => inst(g, this.metal, c.mo, i === 0)); for (const m of ims) { c.near.remove(m); c.det.add(m); } c.mo.forEach((t, i) => ims[0].setColorAt(i, col.set(MOTOC[rnd(t[0] * 17 ^ t[1] * 5) * MOTOC.length | 0]))); if (!c.reg) c.mw = c.mo.map((t, i) => { const w = { x: t[0], z: t[1], a: t[2], im: ims[0], ims, i, c, kind: 21, k: this.key(t[0], t[1]) }; this.put(w.k, w); return w; }); else c.mw.forEach(w => { w.ims = ims; w.im = ims[0]; if (w.gone) for (const m of ims) m.setMatrixAt(w.i, M.makeScale(0, 0, 0)); }); }
    if (c.kq) { const m = quioscMat(this.uni); [this.kqG ||= quioscGeo(), this.lqG ||= lotGeo()].forEach((g, t) => inst(g, m, c.kq.filter(p => p[0] === t).map(p => [p[1], p[2], p[3]]), true)); if (!c.reg) for (const [t, x, z, a] of c.kq) { const u = t ? .72 : 1.15, v = t ? .72 : 1.65, f = (p, q) => [x + Math.cos(a) * p + Math.sin(a) * q, z - Math.sin(a) * p + Math.cos(a) * q], R = [f(-u, -v), f(u, -v), f(u, v), f(-u, v)]; this.solid({ mn: 0, p: R.flat() }); } }
    if (c.cn) {
      const Q0 = [0x4d565e, 0x8f4f1e, 0xffc800, 0x1467e0, 0x12a04a], ims = this.binG.map((g, i) => inst(g, this.metal, c.cn, i === 0)); for (const m of ims) { c.near.remove(m); c.det.add(m); } c.cn.forEach((t, i) => ims[0].setColorAt(i, col.set(Q0[t[3]]))); for (const [i, t] of c.cn.entries()) for (const m of ims) m.setMatrixAt(i, M.compose(V.set(t[0], this.h(t[0], t[1]) - .03, t[1]), Q.setFromAxisAngle(Y, t[2]), S.set(1, 1, 1)));
      if (!c.reg) c.cw = c.cn.map((t, i) => { const w = { x: t[0], z: t[1], a: t[2], im: ims[0], ims, i, c, kind: 3, col: Q0[t[3]] }; this.put(this.key(t[0], t[1]), w); return w; }); else c.cw.forEach(w => { w.ims = ims; w.im = ims[0]; if (w.gone) for (const m of ims) m.setMatrixAt(w.i, M.makeScale(0, 0, 0)); });
    }
    if (L.length) { const p = []; for (const [x, z, a] of L) p.push(x + Math.cos(a) * 1.6, this.h(x, z) + 6.8, z - Math.sin(a) * 1.6); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); c.near.add(new THREE.Points(g, this.glowM)); if (this.poolM) { const im = new THREE.InstancedMesh(this.poolG ||= new THREE.PlaneGeometry(13, 13).rotateX(-Math.PI / 2), this.poolM, L.length); L.forEach(([x, z, a], i) => { const X = x + Math.cos(a) * 2, Z = z - Math.sin(a) * 2, e = 2, n = V.set(this.h(X - e, Z) - this.h(X + e, Z), 2 * e, this.h(X, Z - e) - this.h(X, Z + e)).normalize(); M.compose(new THREE.Vector3(X, this.h(X, Z) + .06, Z), Q.setFromUnitVectors(Y, n), S.set(1, 1, 1)); im.setMatrixAt(i, M); }); im.renderOrder = 1; im.computeBoundingSphere(); (c.pool = im).visible = false; c.near.add(im); } }
    c.g.add(c.near, c.det); this.group.add(c.g); c.reg = true; c.cs = []; c.g.traverse(o => o.castShadow && c.cs.push(o)); c.sh = true;
  }
  update(x, z, far, budget = 5) {
    const t = performance.now(); let best = null, bd = 1e9; this.groundAt(x, z); const zs = this.zstep(x, z, budget * .7);
    for (const c of this.chunks.values()) {
      const d = Math.hypot(c.cx - x, c.cz - z);
      if (!c.done) { if (c.z.st === 4 && d < far + 150 && d < bd) { bd = d; best = c; } }
      else if (d > far + 700) { c.g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.isMesh || o.isPoints) o.geometry.dispose(); }); this.group.remove(c.g); c.done = false; }
      else { c.g.visible = d < far + 150; c.near.visible = d < this.Rn; c.det.visible = d < this.Rd; const sh = d < 181 + (this.q < 2 ? 50 : 88); if (sh !== c.sh) { c.sh = sh; for (const o of c.cs) o.castShadow = sh; } if (c.pool) c.pool.visible = this.night && d < 420; }
    }
    if (best) this.makeChunk(best); if (!this.job) this.fine(x, z, true);
    // el suelo se pinta a trozos: cada fotograma avanza lo que cabe en su tiempo, lo de más cerca va primero y subir la imagen a la gráfica tiene un fotograma para ella sola
    let td = 1e9; do { if (!this.job) { const [j, d] = this.feina(x, z); td = d; if (!j) break; this.job = j; } const r = this.job.next(); if (r.done) { this.job = null; if (r.value === false) break; } else if (r.value && budget < 20) break; } while (performance.now() - t < budget);
    this.pend = best ? bd : zs && this.zat(x, z).st < 4 ? 0 : 1e9; return Math.min(this.pend, this.job ? Math.min(td, 20) : td);
  }
  /** Qué trozo de suelo toca pintar ahora: [trabajo, distancia]. */
  feina(x, z) {
    let tex = null, td = 1e9; for (const m of this.gm.values()) { const u = m.userData; if (!u.hi && u.d < (this.maxHi < 20 ? 230 : 340) && u.d < td && this.zat(u.cx, u.cz).st > 1) { td = u.d; tex = m; } }
    if (tex && td < 40) return [this.hiTile(tex), td]; const f = this.fine(x, z); if (f) return [f, 20]; if (tex) return [this.hiTile(tex), td];
    if (this.maxXl) { let m0 = null, xd = 118; for (const m of this.gm.values()) { const u = m.userData; if (!u.xl && u.d < xd) { xd = u.d; m0 = m; } } if (m0) return [this.hiTile(m0, true), 1e9]; } return [null, 1e9];
  }
  *hiTile(m, xl) {          // pinta un trozo a alta resolución (una sola lona compartida: la imagen vive solo en la GPU)
    const L = xl ? this.xlList : this.hiList, max = xl ? this.maxXl : this.maxHi, px = xl ? this.hi * 2 : this.hi, key = xl ? 'xl' : 'hi'; let s;
    if (L.length < max) { const c = this[key + 'C'] ||= this.canvas(px), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.aniso || 8; s = { t, mat: this.groundMat(t) }; L.push(s); }
    else if (!(s = L.find(q => !q.m))) { s = L.reduce((a, b) => a.m.userData.d > b.m.userData.d ? a : b); if (s.m.userData.d < m.userData.d + (xl ? 25 : 60)) return false; const o = s.m; o.userData[key] = null; s.m = null; this.dress(o); }
    const u = m.userData; yield* this.pinta(this[key + 'C'].getContext('2d'), u.X, u.Z, px / CH, this.cells[u.j * NC + u.i], true); yield 1; s.t.needsUpdate = true; this.r.initTexture(s.t); s.m = m; u[key] = s; this.dress(m);
  }
  dress(m) { const s = m.userData.xl || m.userData.hi; m.material = s ? s.mat : this.gMat; m.geometry.setAttribute('uv', s ? m.geometry.userData.hi : m.geometry.userData.lo); }
}
// ---------- utilidades de geometría ----------
/** Índice reducido para verlo de lejos: junta los vértices que caen en la misma celda de s metros y tira los triángulos aplastados. Comparte los atributos. */
export function lessIx(g, s, by = 'color') {
  const k = 'lo' + s; if (g.userData[k]) return g.userData[k]; const p = g.attributes.position, c = g.attributes[by], n = p.count, m = new Map(), R = new Uint32Array(n), I = []; for (let i = 0; i < n; i++) { const q = `${Math.round(p.getX(i) / s)},${Math.round(p.getY(i) / s)},${Math.round(p.getZ(i) / s)},${c ? Math.round(c.getX(i) * 30) + (c.itemSize > 1 ? Math.round(c.getY(i) * 30) * 40 : 0) : 0}`; if (!m.has(q)) m.set(q, i); R[i] = m.get(q); }
  const ix = g.index, T = ix ? ix.count : n, seen = new Set(); for (let t = 0; t < T; t += 3) { const [a, b, d] = [0, 1, 2].map(e => R[ix ? ix.getX(t + e) : t + e]); if (a === b || b === d || a === d) continue; const q = [a, b, d].sort((u, v) => u - v).join(); if (seen.has(q)) continue; seen.add(q); I.push(a, b, d); }
  return g.userData[k] = new THREE.BufferAttribute(n > 65535 ? new Uint32Array(I) : new Uint16Array(I), 1);
}
export function merge(L) {
  const at = ['position', 'normal', 'uv', 'color'].filter(a => L.every(g => g.attributes[a])), out = new THREE.BufferGeometry(), G = L.map(g => g.index ? g.toNonIndexed() : g);
  for (const a of at) { const s = G[0].attributes[a].itemSize, n = G.reduce((q, g) => q + g.attributes[a].count, 0), A = new Float32Array(n * s); let o = 0; for (const g of G) { A.set(g.attributes[a].array, o); o += g.attributes[a].count * s; } out.setAttribute(a, new THREE.BufferAttribute(A, s)); } return out;
}
export const paint = (g, c) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
export const boxG = (x, y, z, a = 0, b = 0, c = 0) => new THREE.BoxGeometry(x, y, z).translate(a, b, c);
export const cyl = (r0, r1, h, n = 8, x = 0, y = 0, z = 0, rz = 0, rx = 0) => new THREE.CylinderGeometry(r0, r1, h, n).rotateZ(rz).rotateX(rx).translate(x, y, z);
