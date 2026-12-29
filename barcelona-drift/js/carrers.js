// Que cada calle se reconozca: nombre en pantalla, placas en las esquinas, rótulos en el mapa y buscador. Los nombres son los reales del mapa.
import * as THREE from 'three';
import { barrioAt } from './retos.js';
const { hypot, min, max, abs, atan2, sin, cos, PI } = Math, NO = /^(IKEA|Splau|Sporthalle|Urg[eè]ncies|Aparcament|Parking|Tratam|Entrada|Sortida|Connexi|A\d|\W*$)/i;
export const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'´`·.,\-()"]/g, ' ').replace(/\s+/g, ' ').trim();
const SHORT = [[/^Carrer /, 'C. '], [/^Passeig /, 'Pg. '], [/^Avinguda /, 'Av. '], [/^Plaça /, 'Pl. '], [/^Placeta /, 'Plta. '], [/^Passatge /, 'Ptge. '], [/^Carretera /, 'Ctra. '], [/^Travessera /, 'Trav. '], [/^Baixada /, 'Bda. ']], short = n => { for (const [r, s] of SHORT) if (r.test(n)) return n.replace(r, s); return n; };
const KIND = { calle: 'carrer', c: 'carrer', street: 'carrer', plaza: 'placa', pl: 'placa', square: 'placa', avenida: 'avinguda', av: 'avinguda', avda: 'avinguda', avenue: 'avinguda', paseo: 'passeig', pg: 'passeig', pso: 'passeig', pasaje: 'passatge', ptge: 'passatge', camino: 'cami', carretera: 'carretera', puente: 'pont', parque: 'parc' };
export class Streets {
  constructor(scene, city, uni, q, renderer) {
    this.c = city; this.r = renderer; this.nm = city.names.map(n => NO.test(n) ? '' : n.replace(/ \(lateral.*\)| amb .*$/, '').replace(/^passatge/, 'Passatge')); this.cur = null; this.tt = 0; this.done = new Map(); this.L = []; this.pend = [];
    // ---------- placas: una lona de 2048 con casillas de 512 × 128 que se reciclan ----------
    this.rows = q ? 16 : 8; this.cap = q > 1 ? 110 : q ? 72 : 40; this.far = q > 1 ? 130 : q ? 105 : 80; this.cells = new Map(); this.free = Array.from({ length: this.rows * 4 }, (_, i) => i);
    const a = document.createElement('canvas'); a.width = 2048; a.height = this.rows * 128; const T = this.tex = new THREE.CanvasTexture(a); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = q ? 8 : 2;
    const c = this.cv = document.createElement('canvas'); c.width = 512; c.height = 128; this.x = c.getContext('2d', { willReadFrequently: false }); this.src = new THREE.CanvasTexture(c); this.src.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.MeshStandardMaterial({ map: T, roughness: .45, emissiveMap: T, emissive: 0xffffff, emissiveIntensity: 1 }); m.onBeforeCompile = s => { s.uniforms.uN = uni.n; s.uniforms.uRw_ = { value: 1 / this.rows };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aT; uniform float uRw_;').replace('#include <uv_vertex>', '#include <uv_vertex>\n{ vec2 k=vec2(mod(aT,4.)*.25+uv.x*.25,(floor(aT/4.)+uv.y)*uRw_); vMapUv=k; vEmissiveMapUv=k; }');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uN;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=.06+uN*.34;'); };
    const g = new THREE.PlaneGeometry(2.4, .6); this.aT = new THREE.InstancedBufferAttribute(new Float32Array(this.cap), 1); g.setAttribute('aT', this.aT); this.im = new THREE.InstancedMesh(g, m, this.cap); this.im.frustumCulled = false; this.im.count = 0; scene.add(this.im);
    this.pm = new THREE.InstancedMesh(new THREE.CylinderGeometry(.045, .055, 3.5, 7).translate(0, 1.75, 0), new THREE.MeshStandardMaterial({ color: 0x5c6168, roughness: .5, metalness: .5 }), 40); this.pm.frustumCulled = false; this.pm.count = 0; this.pm.castShadow = q > 0; scene.add(this.pm);
    this.grid = new Map(); for (let n = 0; n < city.nn; n++) { const A = city.adj[n]; if (A.length < 2) continue; let f = '', two = false; for (const e of A) { const s = this.of(e); if (!s) continue; if (!f) f = s; else if (f !== s) { two = true; break; } } if (!two) continue; const k = this.gk(city.nx(n), city.nz(n)), o = this.grid.get(k); o ? o.push(n) : this.grid.set(k, [n]); }
    this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.S = new THREE.Vector3(1, 1, 1); this.Y = new THREE.Vector3(0, 1, 0);
  }
  gk(x, z) { return ((x + 8000) / 64 | 0) * 1000 + ((z + 8000) / 64 | 0); }
  of(e) { return e.cls === 8 ? '' : this.nm[e.nm] || ''; }
  // ---------- nombre de la calle que pisas ----------
  here(P) {
    const C = this.c; if (C.low1) { const q = C.tn.near(P.x, P.z, true), n = q && this.nm[q.e?.nm]; return n || null; }
    let b = null, bd = 9, keep = 1e9; for (const g of C.cellsAt(P.x, P.z, 1)) for (const e of g.e) { const n = this.of(e); if (!n) continue; const d = C.lineDist(e.p, P.x, P.z) - e.w / 2 + (e.cls === 0 ? 1.5 : 0); if (n === this.cur) keep = min(keep, d); if (d < bd) { bd = d; b = n; } }
    if (keep < 1.2 || keep < bd + 2.5 && keep < 9) return this.cur; return this.cur = b;
  }
  // ---------- placas ----------
  corner(n) {                         // placas de un cruce: en la fachada de cada esquina y, si no hay casa, en un poste
    const C = this.c, x = C.nx(n), z = C.nz(n), D = []; for (const e of C.adj[n]) { if (e.cls === 0) continue; const f = e.a === n, o = C.at(e, f ? min(14, e.len) : max(0, e.len - 14), {}); D.push({ s: this.of(e), a: atan2(o.x - x, o.z - z), w: e.w, e }); } if (D.length < 2) return []; D.sort((a, b) => a.a - b.a); const out = [], bar = barrioAt(x, z); let post = null;
    for (let i = 0; i < D.length; i++) {
      const A = D[i], B = D[(i + 1) % D.length]; let g = B.a - A.a; if (g <= 0) g += 2 * PI; if (g < .6 || g > 3.5 || A.s === B.s || !A.s && !B.s) continue; const m = A.a + g / 2, sx = sin(m), sz = cos(m); let b = null, d = 3; for (; d < 30; d += .8) if (b = C.inside(x + sx * d, z + sz * d)) break;
      if (!b) { const r = (max(A.w, B.w) / 2 + 1.5) / max(.35, sin(g / 2)); if (r < 16 && !post) { const px = x + sx * r, pz = z + sz * r, q = C.near(px, pz, 20); if (!q || q.d > q.e.w / 2 + .7) post = [px, pz, A, B]; } continue; } if (b.h < 4.4) continue;
      const hx = x + sx * d, hz = z + sz * d, p = b.p, N = p.length; let av = 0; for (let k = 0; k < N; k += 2) av += C.hr(p[k], p[k + 1]) / N * 2; const Y = (x, z) => min(max(av + 3.44, C.hr(x, z) + 2.75), av + b.h - .5, C.hr(x, z) + 5.2); let area = 0; for (let k = 0; k < N; k += 2) area += p[k] * p[(k + 3) % N] - p[(k + 2) % N] * p[k + 1]; const sg = area > 0 ? 1 : -1; let last = null;
      for (const [q, side] of [[A, -1], [B, 1]]) {
        if (!q.s) continue; const qx = sin(q.a), qz = cos(q.a); let best = null, bs = .1;
        for (let k = 0; k < N; k += 2) { const ax = p[k], az = p[k + 1], ux = p[(k + 2) % N] - ax, uz = p[(k + 3) % N] - az, l = hypot(ux, uz); if (l < 3) continue; const tx = ux / l, tz = uz / l, nx = tz * sg, nz = -tx * sg; if ((x - ax) * nx + (z - az) * nz < .5) continue; const t = min(l - 1.35, max(1.35, (hx - ax) * tx + (hz - az) * tz)), wx = ax + tx * t, wz = az + tz * t, dd = hypot(wx - hx, wz - hz), s = abs(tx * qx + tz * qz) - dd * .045; if (s > bs) { bs = s; best = { wx, wz, nx, nz, tx, tz, t, l, k }; } }
        if (!best) continue; let { wx, wz, nx, nz, tx, tz, t, l, k } = best; const dir = tx * qx + tz * qz > 0 ? 1 : -1, mv = min(l - 1.35, max(1.35, t + dir * (l > 7 ? min(7, l * .42) : 1.5))) - t; wx += tx * mv; wz += tz * mv; if (last && hypot(last.x - wx, last.z - wz) < 2.5) { out.push(this.plate(q.s, bar, wx, wz, nx, nz, Y(wx, wz) - .62)); continue; }
        out.push(last = this.plate(q.s, bar, wx, wz, nx, nz, Y(wx, wz)));
      }
    }
    if (post && !out.length && !C.water(post[0], post[1])) { const [px, pz, A, B] = post, y = C.hr(px, pz); let k = 0; for (const q of [A, B]) if (q.s) for (const s of [0, PI]) { const a = q.a + PI / 2 + s, o = this.plate(q.s, bar, px, pz, sin(a), cos(a), y + 3.15 - (k >> 1) * .62); o.x -= o.nx * .14; o.z -= o.nz * .14; o.pal = k++ ? null : [px, y, pz]; out.push(o); } }
    return out;
  }
  plate(s, bar, x, z, nx, nz, y) { return { s, bar, x: x + nx * .2, z: z + nz * .2, y, nx, nz, r: atan2(nx, nz) }; }
  draw(i, s, bar) {                   // piedra blanca, letra negra en mayúsculas y el barrio debajo
    const x = this.x; x.fillStyle = '#23262b'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#f3f0e6'; x.fillRect(5, 5, 502, 118); x.strokeStyle = '#23262b'; x.lineWidth = 3; x.strokeRect(12, 12, 488, 104); x.fillStyle = '#17191d'; x.textAlign = 'center'; x.textBaseline = 'middle'; const T = s.toLocaleUpperCase('ca'), W = T.split(' '); let L = [T], f = 50; x.font = `800 ${f}px Rubik, sans-serif`;
    if (x.measureText(T).width > 470 && W.length > 1) { let b = 1, bw = 1e9; for (let k = 1; k < W.length; k++) { const w = max(x.measureText(W.slice(0, k).join(' ')).width, x.measureText(W.slice(k).join(' ')).width); if (w < bw) { bw = w; b = k; } } L = [W.slice(0, b).join(' '), W.slice(b).join(' ')]; f = 41; } do { x.font = `800 ${f}px Rubik, sans-serif`; f -= 2; } while (f > 15 && L.some(l => x.measureText(l).width > 470)); if (L.length > 1) { x.fillText(L[0], 256, 40); x.fillText(L[1], 256, 79); } else x.fillText(T, 256, 56); x.font = '700 17px Rubik, sans-serif'; x.fillStyle = '#6a5f4a'; x.fillText(bar.toLocaleUpperCase('ca'), 256, 104);
    this.r.copyTextureToTexture(this.src, this.tex, null, this.V.set(i % 4 * 512, (i / 4 | 0) * 128, 0));
  }
  step(dt, P) {
    const i = (P.x + 8000) / 64 | 0, j = (P.z + 8000) / 64 | 0; if (this.k0 !== i * 1000 + j) { this.k0 = i * 1000 + j; this.pend = []; const R = this.far / 64 + 1 | 0; for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) { const k = (i + a) * 1000 + j + b; if (this.grid.has(k) && !this.done.has(k)) this.pend.push([a * a + b * b, k]); } this.pend.sort((a, b) => a[0] - b[0]); if (this.done.size > 260) for (const k of this.done.keys()) { if (hypot((k / 1000 | 0) - i, k % 1000 - j) > 6) this.done.delete(k); if (this.done.size < 160) break; } }
    if (this.pend.length) { const t = performance.now(), low = this.c.low1; this.c.low1 = false; while (this.pend.length && performance.now() - t < .9) { const k = this.pend[0][1], w = this.work ||= { k, i: 0, L: [] }; if (w.k !== k) { this.work = null; continue; } const G = this.grid.get(k); if (w.i < G.length) for (const o of this.corner(G[w.i++])) { if (!w.L.some(q => q.s === o.s && q.r !== o.r - PI && hypot(q.x - o.x, q.z - o.z) < 9 && abs(q.r - o.r) < 1)) w.L.push(o); } else { this.done.set(k, w.L); this.work = null; this.pend.shift(); this.tt = 0; } } this.c.low1 = low; }
    if ((this.tt -= dt) > 0) return; this.tt = .35; const R = this.far, L = []; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const D = this.done.get((i + a) * 1000 + j + b); if (D) for (const o of D) { o.d = hypot(o.x - P.x, o.z - P.z); if (o.d < R) L.push(o); } } L.sort((a, b) => a.d - b.d);
    let n = 0, m = 0, nw = 0; const use = new Set(), t = this.stamp = (this.stamp | 0) + 1; for (const o of L) { if (n >= this.cap) break; const key = o.s + '|' + o.bar; let c = this.cells.get(key);
      if (!c) { if (nw >= 3) { this.tt = .05; continue; } if (!this.free.length) { let old = null, ot = t; for (const [k, v] of this.cells) if (v.t < ot) { ot = v.t; old = k; } if (!old) continue; this.free.push(this.cells.get(old).i); this.cells.delete(old); } c = { i: this.free.pop(), t }; this.cells.set(key, c); this.draw(c.i, o.s, o.bar); nw++; } c.t = t;
      this.Q.setFromAxisAngle(this.Y, o.r); this.M.compose(this.V.set(o.x, o.y, o.z), this.Q, this.S); this.im.setMatrixAt(n, this.M); this.aT.array[n++] = c.i; if (o.pal && m < 40) { this.M.makeTranslation(...o.pal); this.pm.setMatrixAt(m++, this.M); } }
    this.im.count = n; this.im.instanceMatrix.needsUpdate = true; this.aT.needsUpdate = true; this.pm.count = m; this.pm.instanceMatrix.needsUpdate = true;
  }
  // ---------- mapa grande ----------
  labels() {                          // un rótulo por calle cada 420 m, primero las principales
    if (this.lab) return this.lab; const B = new Map(), C = this.c, o = {}; for (const e of C.edges) { const n = this.of(e); if (!n || e.len < 18) continue; C.at(e, e.len / 2, o); const k = n + (o.x / 420 | 0) + ',' + (o.z / 420 | 0), v = e.len * (e.cls === 9 ? .5 : 1), q = B.get(k); if (!q || v > q.v) { let a = atan2(o.dz, o.dx); if (a > PI / 2) a -= PI; if (a < -PI / 2) a += PI; B.set(k, { v, x: o.x, z: o.z, a, c: e.cls, n: short(n), s: n }); } }
    return this.lab = [...B.values()].sort((a, b) => a.c - b.c || b.v - a.v);
  }
  paint(x, V, W, H) {
    const k = V.k; if (k < .3) return; const cm = k > .95 ? 9 : k > .62 ? 5 : k > .42 ? 3 : 2, G = new Set(), f = Math.min(14, 9.5 + k * 3); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; let n = 0;
    for (const l of this.labels()) { if (l.c > cm) break; const a = (l.x - V.x) * k + W / 2, b = (l.z - V.z) * k + H / 2; if (a < 0 || b < 0 || a > W || b > H) continue; const fs = l.c < 4 ? f + 1.5 : f; x.font = `${l.c < 4 ? 800 : 600} ${fs}px Rubik, sans-serif`; const w = l.w ? l.w * fs : (l.w = x.measureText(l.n).width / fs) * fs; if (l.v * k < w * .42) continue; const ca = cos(l.a), sa = sin(l.a), K = []; let bad = false; for (let s = -w / 2; s <= w / 2 + 6; s += 11) { const q = ((a + ca * s) / 13 | 0) * 4096 + ((b + sa * s) / 13 | 0); if (G.has(q) || G.has(q + 1) || G.has(q - 1) || G.has(q + 4096) || G.has(q - 4096)) { bad = true; break; } K.push(q); } if (bad) continue; for (const q of K) G.add(q);
      x.save(); x.translate(a, b); x.rotate(l.a); x.strokeStyle = 'rgba(255,255,255,.92)'; x.lineWidth = 3.5; x.fillStyle = l.c < 4 ? '#170f22' : '#3b3550'; x.strokeText(l.n, 0, 0); x.fillText(l.n, 0, 0); x.restore(); if (++n > 170) break; } x.textBaseline = 'alphabetic';
  }
  hilite(x, V, W, H, name, col = '#ffc81f') { x.lineCap = x.lineJoin = 'round'; for (const [c, w] of [['#170f22', 7], [col, 4]]) { x.beginPath(); for (const e of this.c.edges) if (this.nm[e.nm] === name) for (let i = 0; i < e.p.length; i += 2) { const a = (e.p[i] - V.x) * V.k + W / 2, b = (e.p[i + 1] - V.z) * V.k + H / 2; i ? x.lineTo(a, b) : x.moveTo(a, b); } x.strokeStyle = c; x.lineWidth = w + V.k * 5; x.stroke(); } }
  // ---------- buscador ----------
  index() {                           // cada calle, una entrada por barrio que cruza
    if (this.idx) return this.idx; const B = new Map(), C = this.c, o = {}; for (const e of C.edges) { const n = this.of(e); if (!n) continue; C.at(e, e.len / 2, o); const b = barrioAt(o.x, o.z), k = n + '|' + b, q = B.get(k); if (q) { q.l += e.len; if (e.len > q.m) { q.m = e.len; q.x = o.x; q.z = o.z; } } else B.set(k, { n, b, l: e.len, m: e.len, x: o.x, z: o.z }); }
    const T = new Map(); for (const q of B.values()) T.set(q.n, max(T.get(q.n) || 0, q.l)); this.idx = [...B.values()].filter(q => q.l > 60 || q.l === T.get(q.n)); for (const q of this.idx) { q.k = ' ' + plain(q.n); q.r = q.k.replace(/^ (carrer|placa|avinguda|passeig|passatge|carretera|cami|placeta|rambla|ronda|baixada|jardins|parc) /, ' ').replace(/^ (de la|de les|dels|del|de l|de|d|la|les|el|els|l) /, ' '); } return this.idx;
  }
  find(s, P, places = []) {
    const W = plain(s).split(' ').filter(Boolean); if (!W.length || plain(s).length < 2) return []; if (W.length > 1 && KIND[W[0]]) W[0] = KIND[W[0]]; const R = [], q = W.join(' '), stop = new Set(['de', 'del', 'la', 'el', 'les', 'los', 'las', 'd', 'l', 'els', 'dels', 'the', 'st']), X = W.length > 1 ? W.filter(w => !stop.has(w)) : W; if (!X.length) return [];
    for (const p of places) { const k = ' ' + plain(p.n); if (X.every(w => k.includes(' ' + w))) R.push([k.startsWith(' ' + q) ? 5e3 : 3e3, { n: p.n, b: barrioAt(...p.p), x: p.p[0], z: p.p[1], place: 1 }]); }
    for (const o of this.index()) { let v = 0; for (const w of X) { const i = o.k.indexOf(' ' + w); if (i < 0) { v = 0; break; } v += 1; } if (!v) continue; if (o.r.startsWith(' ' + X.filter(w => !Object.values(KIND).includes(w)).join(' '))) v += 2e3; if (o.r === ' ' + X.at(-1)) v += 1500; R.push([v + min(900, o.l * .3) - min(300, hypot(o.x - P.x, o.z - P.z) * .02), o]); }
    R.sort((a, b) => b[0] - a[0]); const out = [], cnt = {}; for (const [, o] of R) { if ((cnt[o.n] = (cnt[o.n] || 0) + 1) > 3) continue; out.push(o); if (out.length > 6) break; } return out;
  }
}
