// Semáforos con fases de verdad: cada cruce tiene dos turnos y todos los coches (y los peatones) los respetan. Las motos, no siempre.
import * as THREE from 'three';
const TAU = Math.PI * 2, CYC = 34, HALF = 17, GREEN = 13.6, AMB = 2.4;
/** Límite de cada vía en km/h, como en la ciudad: 50 en avenidas, 30 en casi todo, 10 donde mandan los peatones. */
export const limit = e => e.cls === 0 ? 80 : e.cls < 3 ? 50 : e.cls === 3 ? (e.w > 9 ? 50 : 30) : e.cls === 4 ? 30 : 10;
export class Signals {
  constructor(C) {
    this.C = C; this.t = 0; this.H = []; this.grid = new Map(); this.near = []; this.nt = 0; this.bikes(); this.radars = []; for (const e of [...C.edges].filter(e => (e.cls === 1 || e.cls === 2) && e.w > 7 && e.len > 85).sort((a, b) => (a.id * 7919) % 1009 - (b.id * 7919) % 1009)) { const dir = 1, s = e.len * .55, p = C.at(e, s, {}); if (Math.hypot(p.x, p.z) > 6000 || this.radars.some(r => Math.hypot(r.x - p.x, r.z - p.z) < 780)) continue; const d = e.w / 2 + .9; this.radars.push({ e, s, dir, lim: limit(e), x: p.x - p.dz * d, z: p.z + p.dx * d, a: Math.atan2(p.dx, p.dz) }); if (this.radars.length > 44) break; } this.K = []; const o = {}, U = .2, P = C.S('signals'), on = new Set();
    for (let i = 0; i < P.length; i += 2) { const x = P[i] * U, z = P[i + 1] * U, q = C.near(x, z, 15, 5); if (!q) continue; const a = q.s < q.e.len / 2; if ((a ? q.s : q.e.len - q.s) < 34) on.add(a ? q.e.a : q.e.b); }
    for (const n of [...on]) if (C.adj[n].filter(e => e.cls < 6).length < 3) on.delete(n);
    // paso de cebra → línea de detención: hasta dónde hay que quedarse en cada llegada a un cruce
    const cb = new Map(); for (const p of C.paths) { if (p.t !== 0) continue; const m = p.p.length / 2, x = (p.p[0] + p.p[p.p.length - 2]) / 2, z = (p.p[1] + p.p[p.p.length - 1]) / 2; if (m < 2) continue; const q = C.near(x, z, 7, 5); if (!q) continue; for (const [k, d] of [[1, q.e.len - q.s], [0, q.s]]) if (d < 27 && d < q.e.len * .6) { const id = q.e.id * 2 + k; cb.set(id, Math.min(cb.get(id) ?? 99, d)); } }
    // cruces vecinos (calles de doble calzada) comparten turno
    const cl = new Map(), G = new Map(); for (const n of on) { const x = C.nx(n), z = C.nz(n), gx = Math.floor(x / 30), gz = Math.floor(z / 30); let k = null; for (let i = -1; i < 2 && !k; i++) for (let j = -1; j < 2 && !k; j++) for (const c of G.get((gx + i) * 1000 + gz + j) || []) if (Math.hypot(c.x - x, c.z - z) < 30) { k = c; break; } if (!k) { let b = null; for (const e of C.adj[n]) if (e.cls < 6 && (!b || e.cls < b.cls || e.cls === b.cls && e.w > b.w)) b = e; C.at(b, b.a === n ? 2 : b.len - 2, o); k = { x, z, ax: Math.atan2(o.dx, o.dz), off: ((x * .7 + z * .35) / 11 % CYC + CYC) % CYC, id: this.K.length }; this.K.push(k); const g = gx * 1000 + gz; G.has(g) ? G.get(g).push(k) : G.set(g, [k]); } cl.set(n, k); }
    for (const [n, k] of cl) for (const e of C.adj[n]) {
      if (e.cls > 5 || e.cls < 1) continue; const end = e.b === n ? 1 : 0; if (e.a === e.b || !end && e.one || cl.get(end ? e.a : e.b) === k && e.len < 34 || e.len < 12) continue;
      const cr = cb.get(e.id * 2 + end); let sb = cr != null ? cr + 2.3 : 0; if (!sb) { for (const q of C.adj[n]) if (q !== e && q.cls < 6) sb = Math.max(sb, q.w / 2 + 3); sb = Math.min(sb, 14); } sb = Math.min(sb, e.len * .55); const dir = end ? 1 : -1; for (let i = 0; i < 14 && sb < e.len * .5; i++) { C.at(e, end ? e.len - sb : sb, o); const d = e.w / 2 + .5; if (!C.oct(o.x - o.dz * dir * d, o.z + o.dx * dir * d)) break; sb += 1.4; } C.at(e, end ? e.len - sb : sb, o); const a = Math.atan2(o.dx * dir, o.dz * dir), g = Math.abs(Math.cos(a - k.ax)) > .707 ? 0 : 1, d = e.w / 2 + .5;
      const h = { e, end, k, g, sb, box: e.cls <= 3 && e.w > 5.6 && e.len > sb + 26 ? 4.2 : 0, w: e.w, x: o.x - o.dz * dir * d, z: o.z + o.dx * dir * d, a, cx: o.x + o.dx * dir * 2.3, cz: o.z + o.dz * dir * 2.3, zebra: cr != null, dead: false }; (e.sg ||= [null, null])[end] = h; this.H.push(h); const key = this.key(h.x, h.z); this.grid.has(key) ? this.grid.get(key).push(h) : this.grid.set(key, [h]);
    }
  }
  /** Calles con carril bici dentro de la calzada: e.bk = a qué distancia del eje va (derecha positiva). Los coches no lo pisan. */
  bikes() {
    const C = this.C, o = {}, A = new Map(); for (const p of C.paths) { if (p.t !== 1) continue; const q = p.p; for (let i = 2; i < q.length; i += 2) { const ax = q[i - 2], az = q[i - 1], dx = q[i] - ax, dz = q[i + 1] - az, l = Math.hypot(dx, dz), n = Math.max(1, Math.round(l / 9)); for (let k = 0; k < n; k++) { const u = (k + .5) / n, x = ax + dx * u, z = az + dz * u, r = C.near(x, z, 11, 5); if (!r || r.d > r.e.w / 2 + .4) continue; C.at(r.e, r.s, o); if (l > 3 && Math.abs((dx * o.dx + dz * o.dz) / l) < .8) continue; const a = A.get(r.e) || [0, 0]; a[0] += (z - o.z) * o.dx - (x - o.x) * o.dz; a[1] += l / n; a[2] = (a[2] || 0) + 1; A.set(r.e, a); } } }
    for (const [e, a] of A) if (a[1] > e.len * .4) e.bk = a[0] / a[2];
  }
  key(x, z) { return Math.floor(x / 96) * 1000 + Math.floor(z / 96); }
  /** 0 verde · 1 ámbar · 2 rojo; h.left = segundos que faltan para cambiar */
  state(h) { let u = (this.t + h.k.off + (h.g ? HALF : 0)) % CYC; if (u < GREEN) { h.left = GREEN - u; return 0; } if (u < GREEN + AMB) { h.left = GREEN + AMB - u; return 1; } h.left = CYC - u; return 2; }
  around(x, z, r) { const L = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const h of this.grid.get(this.key(x + i * 96, z + j * 96)) || []) if (Math.hypot(h.x - x, h.z - z) < r) L.push(h); return L; }
  kill(x, z) { for (const h of this.around(x, z, 1.2)) h.dead = true; }
  mesh(scene, q) {
    this.max = [60, 110, 170][q]; this.R = [70, 100, 140][q]; const g = new THREE.CircleGeometry(.105, 10).rotateY(Math.PI), h = new THREE.PlaneGeometry(.9, .9).rotateY(Math.PI), cv = document.createElement('canvas'); cv.width = cv.height = 32; const c = cv.getContext('2d'), G = c.createRadialGradient(16, 16, 0, 16, 16, 16); G.addColorStop(0, '#fff8'); G.addColorStop(.3, '#fff3'); G.addColorStop(1, '#fff0'); c.fillStyle = G; c.fillRect(0, 0, 32, 32);
    this.o = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ toneMapped: false }), this.max); this.gl = new THREE.InstancedMesh(h, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), this.max); for (const m of [this.o, this.gl]) { m.frustumCulled = false; m.count = 0; scene.add(m); } this.M = new THREE.Matrix4(); this.Cc = [new THREE.Color(.25, 2.2, .9), new THREE.Color(2.6, 1.5, .1), new THREE.Color(2.8, .28, .18)];
  }
  step(dt, X, Z) {
    this.t += dt; if ((this.nt -= dt) <= 0) { this.nt = .5; this.near = this.around(X, Z, this.R); } if ((this.dt = (this.dt || 0) - dt) > 0) return; this.dt = .12; let n = 0; const Y = [2.8, 3.1, 3.4];
    for (const h of this.near) { h.st = this.state(h); if (h.dead || n >= this.max) continue; const y = this.C.h(h.x, h.z) + Y[h.st] - .03, s = Math.sin(h.a), c = Math.cos(h.a); this.M.makeRotationY(h.a).setPosition(h.x - s * .18, y, h.z - c * .18); this.o.setMatrixAt(n, this.M); this.o.setColorAt(n, this.Cc[h.st]); this.M.setPosition(h.x - s * .22, y, h.z - c * .22); this.gl.setMatrixAt(n, this.M); this.gl.setColorAt(n, this.Cc[h.st]); n++; }
    for (const m of [this.o, this.gl]) { m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }
}
