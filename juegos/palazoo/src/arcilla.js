/* Modelado «de arcilla»: formas que se funden (funciones de distancia) convertidas en una malla suave
   con huesos, color y sombreado de contacto. Todo se genera al vuelo; no hay modelos descargados. */
import * as THREE from 'three';
import { MESES } from './temporada.mjs';

const hyp = Math.hypot, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lin = (c) => { const q = new THREE.Color(c); return [q.r, q.g, q.b]; };

export class Clay {
  constructor() { this.prims = []; this.paints = []; this.bones = []; this.map = {}; this.extra = []; }
  bone(name, parent, pos) { this.map[name] = this.bones.length; this.bones.push({ name, parent: parent ? this.map[parent] : -1, pos }); return this; }
  /** Color 'T' = color del equipo. */
  _p(o, bone, col, k, tag) { const t = col === 'T'; this.prims.push({ ...o, b: this.map[bone], c: t ? [1, 1, 1] : lin(col), t: t ? 1 : 0, k: k === undefined ? .05 : k, tag: tag || bone }); return this; }
  ell(bone, col, c, r, k, tag, rot) {
    let m = null; if (rot) { const e = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)).elements; m = [e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10]]; }
    const R = typeof r === 'number' ? [r, r, r] : r, mr = Math.max(...R), ir = R.map((v) => 1 / v), i2 = R.map((v) => 1 / v / v), mn = Math.min(...R);
    return this._p({ c0: c, rad: mr, d(x, y, z) { let a = x - c[0], b = y - c[1], d = z - c[2]; if (m) { const p = a * m[0] + b * m[1] + d * m[2], q = a * m[3] + b * m[4] + d * m[5], s = a * m[6] + b * m[7] + d * m[8]; a = p; b = q; d = s; } if (mn === mr) return hyp(a, b, d) - mr; const k0 = hyp(a * ir[0], b * ir[1], d * ir[2]), k1 = hyp(a * i2[0], b * i2[1], d * i2[2]); return k1 < 1e-6 ? -mn : k0 * (k0 - 1) / k1; } }, bone, col, k, tag);
  }
  cap(bone, col, a, b, ra, rb, k, tag) { const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = v[0] ** 2 + v[1] ** 2 + v[2] ** 2 || 1e-9; return this._p({ d(x, y, z) { const p = x - a[0], q = y - a[1], s = z - a[2], h = clamp((p * v[0] + q * v[1] + s * v[2]) / l2, 0, 1); return hyp(p - v[0] * h, q - v[1] * h, s - v[2] * h) - (ra + (rb - ra) * h); } }, bone, col, k, tag); }
  /** Caja de cantos redondeados: h son las medias medidas y r el canto. */
  rbox(bone, col, c, h, r, k, tag, rot) {
    let m = null; if (rot) { const e = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)).elements; m = [e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10]]; }
    return this._p({ d(x, y, z) { let a = x - c[0], b = y - c[1], d = z - c[2]; if (m) { const p = a * m[0] + b * m[1] + d * m[2], q = a * m[3] + b * m[4] + d * m[5], s = a * m[6] + b * m[7] + d * m[8]; a = p; b = q; d = s; } a = Math.abs(a) - h[0] + r; b = Math.abs(b) - h[1] + r; d = Math.abs(d) - h[2] + r; return hyp(Math.max(a, 0), Math.max(b, 0), Math.max(d, 0)) + Math.min(Math.max(a, b, d), 0) - r; } }, bone, col, k, tag);
  }
  /** Anillo tumbado (eje vertical) y ovalado: R = [ancho, fondo], r = grosor. */
  tor(bone, col, c, R, r, k, tag, rot) {
    let m = null; if (rot) { const e = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)).elements; m = [e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10]]; } const [A, B] = R;
    return this._p({ d(x, y, z) { let a = x - c[0], b = y - c[1], d = z - c[2]; if (m) { const p = a * m[0] + b * m[1] + d * m[2], q = a * m[3] + b * m[4] + d * m[5], s = a * m[6] + b * m[7] + d * m[8]; a = p; b = q; d = s; } const l = hyp(a / A, d / B) || 1e-6, g = hyp(a / A / A, d / B / B) || 1e-6; return hyp(l * (l - 1) / g, b) - r; } }, bone, col, k, tag);
  }
  /** Marca la última forma como hueco: se resta de lo que haya hasta ese momento. */
  cut() { this.prims[this.prims.length - 1].cut = 1; return this; }
  /** Cadena de cápsulas por varios puntos [x,y,z,r]; bones: hueso de cada tramo. */
  chain(bones, col, pts, k, tag) { for (let i = 0; i < pts.length - 1; i++) this.cap(Array.isArray(bones) ? bones[Math.min(i, bones.length - 1)] : bones, col, pts[i], pts[i + 1], pts[i][3], pts[i + 1][3], i ? Math.min(.02, k || .02) : k, tag); return this; }
  /** Pinta donde f(x, y, z, etiqueta) < 0. */
  paint(col, f) { const t = col === 'T'; this.paints.push({ c: t ? [1, 1, 1] : lin(col), t: t ? 1 : 0, f }); return this; }
  dist(x, y, z) { let d = 1e9; for (const p of this.prims) { const e = p.d(x, y, z), k = p.k; if (p.cut) { d = Math.max(d, -e); continue; } if (d > 1e8) { d = e; continue; } if (k <= 0) { if (e < d) d = e; continue; } const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; } return d; }
  grad(x, y, z, e = .006) { const g = [this.dist(x + e, y, z) - this.dist(x - e, y, z), this.dist(x, y + e, z) - this.dist(x, y - e, z), this.dist(x, y, z + e) - this.dist(x, y, z - e)], l = hyp(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l]; }
  /** Punto de la superficie en una dirección, para pegar ojos, boca, etc. */
  hit(o, dir, max = 1.5) { const l = hyp(...dir), d = dir.map((v) => v / l); let t = max; for (let i = 0; i < 90; i++) { const s = this.dist(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t); if (s < .001) break; t -= s * .8; if (t < 0) break; } return [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t]; }

  /** Malla por «surface nets» con la rejilla vacía saltada por bloques. */
  mesh(cell = .02) {
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; // límites: se exploran con una rejilla gruesa
    for (let x = -1.4; x <= 1.4; x += .1) for (let y = -.2; y <= 2.7; y += .1) for (let z = -1.4; z <= 1.4; z += .1) if (this.dist(x, y, z) < .13) { const p = [x, y, z]; for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i] - .13); hi[i] = Math.max(hi[i], p[i] + .13); } }
    const B = 5, n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / cell / B) * B + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz).fill(1), at = (i, j, k) => i + nx * (j + ny * k), half = cell * B * .9;
    for (let k = 0; k < nz - 1; k += B) for (let j = 0; j < ny - 1; j += B) for (let i = 0; i < nx - 1; i += B) {
      const c = this.dist(lo[0] + (i + B / 2) * cell, lo[1] + (j + B / 2) * cell, lo[2] + (k + B / 2) * cell); if (Math.abs(c) > half * 1.35) { if (c < 0) for (let c2 = k; c2 <= k + B; c2++) for (let b2 = j; b2 <= j + B; b2++) for (let a2 = i; a2 <= i + B; a2++) if (V[at(a2, b2, c2)] === 1) V[at(a2, b2, c2)] = -1; continue; }
      for (let c2 = k; c2 <= k + B; c2++) for (let b2 = j; b2 <= j + B; b2++) for (let a2 = i; a2 <= i + B; a2++) { const q = at(a2, b2, c2); if (Math.abs(V[q]) === 1) V[q] = this.dist(lo[0] + a2 * cell, lo[1] + b2 * cell, lo[2] + c2 * cell); }
    }
    const id = new Int32Array(nx * ny * nz).fill(-1), P = [], idx = [], C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Array(8);
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let m = 0; const b = at(i, j, k); v[0] = V[b]; v[1] = V[b + 1]; v[2] = V[b + nx]; v[3] = V[b + nx + 1]; v[4] = V[b + nx * ny]; v[5] = V[b + nx * ny + 1]; v[6] = V[b + nx * ny + nx]; v[7] = V[b + nx * ny + nx + 1]; for (let q = 0; q < 8; q++) if (v[q] < 0) m |= 1 << q; if (m === 0 || m === 255) continue;
      let x = 0, y = 0, z = 0, c = 0; for (const [e, f] of E) if ((v[e] < 0) !== (v[f] < 0)) { const t = v[e] / (v[e] - v[f]); x += C[e][0] + (C[f][0] - C[e][0]) * t; y += C[e][1] + (C[f][1] - C[e][1]) * t; z += C[e][2] + (C[f][2] - C[e][2]) * t; c++; }
      id[b] = P.length / 3; P.push(lo[0] + (i + x / c) * cell, lo[1] + (j + y / c) * cell, lo[2] + (k + z / c) * cell);
    }
    const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (f) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const b = at(i, j, k), s = V[b] < 0; if (s !== V[b + 1] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[b], id[at(i, j - 1, k)], s); if (s !== V[b + nx] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[b], id[at(i, j, k - 1)], s); if (s !== V[b + nx * ny] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[b], id[at(i - 1, j, k)], s);
    }
    // Datos de cada vértice: normal, sombra de contacto, huesos y qué color le toca.
    const N = P.length / 3, vs = [], pr = this.prims, bw = new Float64Array(this.bones.length);
    for (let i = 0; i < N; i++) {
      let x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], g = this.grad(x, y, z); const d0 = clamp(this.dist(x, y, z), -cell, cell); x -= g[0] * d0; y -= g[1] * d0; z -= g[2] * d0; g = this.grad(x, y, z);
      let mn = 1e9; const ds = pr.map((p) => { const d = p.cut ? 9 : p.d(x, y, z); if (d < mn) mn = d; return d; }); bw.fill(0); ds.forEach((d, j) => { const e = d - mn; if (e < .16) bw[pr[j].b] += Math.exp(-e / .022); });
      let ao = 0; for (const h of [.03, .08, .16]) ao += clamp((h - this.dist(x + g[0] * h, y + g[1] * h, z + g[2] * h)) / h, 0, 1);
      const o = [...bw.keys()].sort((a, b) => bw[b] - bw[a]).slice(0, 4), t = o.reduce((a, b) => a + bw[b], 0); vs.push({ p: [x, y, z], n: g, ao: 1 - ao / 3 * .75, b: o, w: o.map((b) => bw[b] / t), c: this.colorAt(x, y, z, g) });
    }
    // Los triángulos que cruzan una frontera de color se cortan justo por ella: bordes limpios sin texturas.
    const oP = [], oN = [], oC = [], oI = [], oW = [], ox = [], cut = new Map(); let vid = 0;
    const put = (v, c) => { const k = v.k || (v.k = new Map()); if (k.has(c)) return k.get(c); const q = this.pal[c]; oP.push(...v.p); oN.push(...v.n); oC.push(q[0] * v.ao, q[1] * v.ao, q[2] * v.ao, q[3]); oI.push(...v.b); oW.push(...v.w); k.set(c, vid); return vid++; };
    const mix = (a, b, t) => { const p = a.p.map((v, i) => v + (b.p[i] - v) * t), n = a.n.map((v, i) => v + (b.n[i] - v) * t), l = hyp(...n) || 1, near = t < .5 ? a : b; return { p, n: n.map((v) => v / l), ao: a.ao + (b.ao - a.ao) * t, b: near.b, w: near.w }; };
    const skin = (a, b, t, v) => { const m = new Map(); a.b.forEach((k, i) => m.set(k, a.w[i] * (1 - t))); b.b.forEach((k, i) => m.set(k, (m.get(k) || 0) + b.w[i] * t)); const o = [...m].sort((p, q) => q[1] - p[1]).slice(0, 4), s = o.reduce((q, e) => q + e[1], 0); while (o.length < 4) o.push([0, 0]); v.b = o.map((e) => e[0]); v.w = o.map((e) => e[1] / s); return v; };
    const edge = (i, j) => { const k = i < j ? i * 1e6 + j : j * 1e6 + i; if (cut.has(k)) return cut.get(k); const a = vs[Math.min(i, j)], b = vs[Math.max(i, j)]; let lo = 0, hi = 1; for (let q = 0; q < 7; q++) { const t = (lo + hi) / 2, m = mix(a, b, t); if (this.colorAt(...m.p, m.n) === a.c) lo = t; else hi = t; } const t = clamp((lo + hi) / 2, .02, .98), v = skin(a, b, t, mix(a, b, t)); cut.set(k, v); return v; };
    for (let i = 0; i < idx.length; i += 3) {
      const t = [idx[i], idx[i + 1], idx[i + 2]], c = t.map((q) => vs[q].c); if (c[0] === c[1] && c[1] === c[2]) { ox.push(...t.map((q) => put(vs[q], c[0]))); continue; }
      const e = [0, 1, 2].map((q) => (c[q] !== c[(q + 1) % 3] ? edge(t[q], t[(q + 1) % 3]) : null)), nul = e.indexOf(null);
      if (nul < 0) { const A = vs[t[0]], m = skin(A, vs[t[1]], .5, mix(mix(A, vs[t[1]], .5), vs[t[2]], .333)); for (let q = 0; q < 3; q++) { const v = put(vs[t[q]], c[q]), a = put(e[q], c[q]), z = put(e[(q + 2) % 3], c[q]), o = put(m, c[q]); ox.push(v, a, o, v, o, z); } continue; }
      const a = nul, b = (nul + 1) % 3, d = (nul + 2) % 3, eb = e[b], ed = e[d], ca = c[a], cd = c[d]; ox.push(put(vs[t[a]], ca), put(vs[t[b]], ca), put(eb, ca), put(vs[t[a]], ca), put(eb, ca), put(ed, ca), put(ed, cd), put(eb, cd), put(vs[t[d]], cd));
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(oP, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(oN, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(oC, 4)); geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(oI, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(oW, 4)); geo.setIndex(ox); return geo;
  }
  /** Color (índice de la paleta) que toca en un punto de la superficie. */
  colorAt(x, y, z, n) {
    if (!this.pal) { this.pal = []; const m = new Map(); for (const p of [...this.prims, ...this.paints]) { const k = p.c.join() + p.t; if (!m.has(k)) { m.set(k, this.pal.length); this.pal.push([...p.c, p.t]); } p.i = m.get(k); } }
    let b = null, mn = 1e9; for (const p of this.prims) { if (p.cut) continue; const d = p.d(x, y, z); if (d < mn) { mn = d; b = p; } } let c = b.i; for (const p of this.paints) if (p.f(x, y, z, b.tag, n) < 0) c = p.i; return c;
  }
}

/** Material suave con borde de luz; el canal alfa del color dice qué parte lleva el color del equipo. */
export const SKINS = {
  sombra: ['#04050b', '#14172b', '#35e0ff', .1], toxico: ['#04110a', '#0f6b2f', '#c6ff1a', .12], lava: ['#120306', '#c4161c', '#ffc62e', .2], hielo: ['#0a1c4d', '#3d8bff', '#f2fbff', .08], neon: ['#13063a', '#c01ee0', '#4df3ff', .18], oro: ['#8a4a00', '#f7b41a', '#fff4bd', .16],
  ...Object.fromEntries(MESES.map((k) => [k.id, k.c])),
};
export function clayMat(team, o = {}, skin = '') {
  const k = SKINS[skin], m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: 0, ...o }), u = { tc: { value: new THREE.Color(team) }, rim: { value: .55 }, fl: { value: new THREE.Vector4(1, 1, 1, 0) }, s0: { value: new THREE.Color(k ? k[0] : 0) }, s1: { value: new THREE.Color(k ? k[1] : 0) }, s2: { value: new THREE.Color(k ? k[2] : 0) }, sk: { value: k ? 1 : 0 }, se: { value: k ? k[3] : 0 } }; m.userData.u = u; if (skin === 'oro') { m.roughness = .3; m.metalness = .35; }
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 tc,s0,s1,s2; uniform float rim,sk,se; uniform vec4 fl; float gk=0.;')
      .replace('#include <color_fragment>', 'vec3 bc=vColor.rgb; if(sk>.5){ float g=sqrt(clamp(dot(bc,vec3(.34,.5,.16)),0.,1.)); vec3 r=mix(mix(s0,s1,smoothstep(0.,.5,g)),s2,smoothstep(.5,.92,g)); gk=smoothstep(.55,.9,g)*(1.-vColor.a); bc=mix(r,bc,vColor.a); } diffuseColor.rgb*=mix(bc,vColor.rgb*tc,vColor.a);')
      .replace('#include <opaque_fragment>', 'float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6); outgoingLight+=diffuseColor.rgb*gk*se*4.+fr*rim*(diffuseColor.rgb*.8+.12)*(.45+.55*normal.y); outgoingLight=mix(outgoingLight,fl.rgb,fl.a*(.35+.65*fr));\n#include <opaque_fragment>'); };
  return m;
}
