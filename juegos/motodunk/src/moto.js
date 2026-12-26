/* Moto y piloto. Todo es geometría propia: superficies suaves a partir de secciones,
   agrupadas por material para que cada moto cueste pocas llamadas de dibujo. Mira hacia +z. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const clean = (g) => { const o = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(o.attributes)) if (k !== 'position' && k !== 'normal') o.deleteAttribute(k); return o; };
const put = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
const mirror = (f) => [f(1), f(-1)].flat();

/** Superficie suave que pasa por secciones [z, y, medio ancho, medio alto, forma]. Forma: 1 rombo, 2 elipse, 4 casi caja. */
function loft(sec, seg = 22, steps = 5) {
  const pts = sec.map((s) => new THREE.Vector4(s[0], s[1], s[2], s[3])), N = (sec.length - 1) * steps, pos = [], idx = [];
  const at = (arr, t) => { const i = Math.min(arr.length - 2, Math.floor(t)), f = t - i, p = (k) => arr[Math.max(0, Math.min(arr.length - 1, k))], a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2); return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f); };
  const col = (k) => pts.map((p) => p.getComponent(k)), Z = col(0), Y = col(1), WW = col(2), HH = col(3), E = sec.map((s) => s[4] || 2.4), X = sec.map((s) => s[5] || 0);
  for (let i = 0; i <= N; i++) {
    const t = i / steps, z = at(Z, t), y = at(Y, t), w = Math.max(.002, at(WW, t)), h = Math.max(.002, at(HH, t)), e = 2 / at(E, t), x = at(X, t);
    for (let j = 0; j < seg; j++) { const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pos.push(x + Math.sign(c) * Math.pow(Math.abs(c), e) * w, y + Math.sign(s) * Math.pow(Math.abs(s), e) * h, z); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg, c = a + seg, d = b + seg; idx.push(a, c, b, b, c, d); }
  const cap = (row, flip) => { const base = row * seg, k = pos.length / 3; let x = 0, y = 0; for (let j = 0; j < seg; j++) { x += pos[(base + j) * 3] / seg; y += pos[(base + j) * 3 + 1] / seg; } pos.push(x, y, pos[base * 3 + 2]); for (let j = 0; j < seg; j++) { const a = base + j, b = base + (j + 1) % seg; flip ? idx.push(k, b, a) : idx.push(k, a, b); } };
  cap(0, false); cap(N, true);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  // El sentido depende de si las secciones van hacia delante o hacia atrás.
  if (sec[0][0] > sec[sec.length - 1][0]) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } }
  g.computeVertexNormals(); return clean(g);
}
/** Extremidad: cono redondeado entre dos puntos. */
function limb(a, b, ra, rb, seg = 14) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), l = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), prof = [];
  for (let i = 0; i <= 5; i++) { const t = -Math.PI / 2 + i / 5 * Math.PI / 2; prof.push(new THREE.Vector2(Math.max(1e-4, Math.cos(t) * ra), Math.sin(t) * ra)); }
  for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2; prof.push(new THREE.Vector2(Math.max(1e-4, Math.cos(t) * rb), l + Math.sin(t) * rb)); }
  return clean(new THREE.LatheGeometry(prof, seg).applyMatrix4(new THREE.Matrix4().compose(A, q, new THREE.Vector3(1, 1, 1))));
}
const rod = (a, b, r, seg = 10) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length(), g = new THREE.CylinderGeometry(r, r, l, seg); g.translate(0, l / 2, 0); return clean(g.applyMatrix4(new THREE.Matrix4().compose(A, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)))); };
/** Placa con bisel a partir de un perfil lateral [z, y]. */
function plate(pts, w, x = 0, bevel = .012) {
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))), g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2 });
  g.translate(0, 0, -w / 2); g.rotateY(-Math.PI / 2); g.translate(x, 0, 0); return clean(g);
}
const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, a = 22, b = 16) => { const g = new THREE.SphereGeometry(r, a, b); g.scale(sx, sy, sz); g.translate(x, y, z); return clean(g); };

const WR = .43, FRONT = .93, REAR = -.86;
let cache = null;
function parts() {
  if (cache) return cache;
  const paint = [
    // Carenado completo, colín, guardabarros y proa.
    loft([[1.2, .93, .015, .012], [1.13, .945, .1, .07], [.98, .97, .17, .135], [.78, .97, .215, .2], [.5, .9, .235, .27], [.2, .8, .225, .3], [-.08, .74, .19, .25], [-.32, .72, .13, .15], [-.44, .72, .05, .06]], 26),
    loft([[-.24, 1.0, .12, .05], [-.45, 1.03, .145, .075], [-.72, 1.13, .12, .075], [-.98, 1.24, .075, .05], [-1.16, 1.31, .02, .015]], 20),
    loft([[.52, 1.1, .08, .05], [.36, 1.17, .16, .1], [.12, 1.19, .185, .115], [-.12, 1.12, .14, .095], [-.27, 1.03, .08, .06]], 22),
    ...mirror((s) => plate([[.98, .8], [.7, .52], [.3, .4], [.05, .42], [.28, .56], [.62, .76]], .02, s * .235, .02)),
    ...mirror((s) => plate([[.92, 1.1], [.62, 1.0], [.3, 1.02], [.5, 1.1], [.78, 1.17]], .018, s * .19, .014)),
  ];
  const arc = (r0, r1, a0, a1, w, cz) => { const p = []; for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * i / 14; p.push([cz + Math.cos(a) * r1, WR + Math.sin(a) * r1]); } for (let i = 14; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 14; p.push([cz + Math.cos(a) * r0, WR + Math.sin(a) * r0]); } return plate(p, w, 0, .008); };
  paint.push(arc(WR + .03, WR + .045, .75, 2.5, .17, FRONT), arc(WR + .04, WR + .055, 1.2, 2.4, .2, REAR));
  const dark = [
    loft([[.5, .5, .1, .06], [.38, .5, .17, .14], [.1, .48, .19, .17], [-.2, .5, .17, .15], [-.38, .56, .08, .08]], 18, 4), // motor
    loft([[-.12, 1.13, .1, .03], [-.3, 1.08, .15, .045], [-.55, 1.12, .14, .04], [-.68, 1.17, .08, .02]], 16, 4), // asiento
    ...mirror((s) => plate([[-.3, .66], [-.2, .5], [-.8, .36], [-.94, .4], [-.9, .5]], .05, s * .13)), // basculante
    ...mirror((s) => rod([s * .1, 1.12, .62], [s * .33, 1.06, .5], .02)), ...mirror((s) => limb([s * .25, 1.075, .53], [s * .35, 1.045, .48], .032, .032, 10)),
    ...mirror((s) => rod([s * .1, .5, -.25], [s * .27, .5, -.27], .022)),
    plate([[.86, 1.12], [.76, 1.13], [.62, 1.02], [.8, 1.0]], .3), loft([[.99, .84, .06, .02], [.94, .84, .12, .05], [.8, .8, .14, .08]], 14, 3),
    ...mirror((s) => plate([[.72, .84], [.6, .66], [.42, .62], [.5, .8]], .03, s * .232)),
  ];
  const metal = [
    ...mirror((s) => rod([s * .125, 1.05, .67], [s * .125, .43, .93], .034, 14)), ...mirror((s) => rod([s * .125, .66, .835], [s * .125, .36, .955], .045, 14)),
    ...mirror((s) => { const g = new THREE.TorusGeometry(.17, .018, 6, 30); g.rotateY(Math.PI / 2); g.translate(s * .088, WR, FRONT); return clean(g); }),
    ...mirror((s) => loft([[-.3, .5, .03, .03, 2, s * .1], [-.55, .62, .035, .035, 2, s * .17], [-.75, .82, .05, .055, 2, s * .16], [-1.02, .98, .058, .066, 2, s * .14]].map((q) => q), 14, 5)),
    ...mirror((s) => rod([s * .1, WR, REAR], [s * .16, WR, REAR], .05, 12)), rod([0, .95, -.42], [0, .55, -.35], .035, 10),
  ];
  const glow = [
    ...mirror((s) => put(plate([[0, 0], [.16, .03], [.17, .045], [0, .03]], .02), s * .1, .985, .93, 0, -s * .55, 0)),
    ...mirror((s) => plate([[.78, .92], [.32, .68], [-.1, .7], [-.1, .722], [.31, .705], [.77, .945]], .008, s * .248, .004)),
    ...mirror((s) => { const g = new THREE.TorusGeometry(.045, .012, 6, 18); g.translate(s * .14, .985, -1.03); return clean(g); }),
  ];
  const tail = [plate([[-1.02, 1.24], [-1.15, 1.31], [-1.15, 1.33], [-.98, 1.275]], .1, 0, .006)];
  const glass = [loft([[.98, 1.06, .04, .012], [.9, 1.12, .12, .06], [.74, 1.2, .15, .105], [.58, 1.27, .13, .09], [.5, 1.3, .08, .04]], 20, 5)];
  // Piloto agachado sobre el depósito.
  const suit = [
    loft([[-.62, 1.2, .1, .08], [-.5, 1.24, .17, .13], [-.3, 1.32, .165, .135], [-.05, 1.46, .2, .135], [.09, 1.55, .2, .115], [.16, 1.57, .12, .07], [.19, 1.57, .04, .02]], 22, 5),
    ...mirror((s) => limb([s * .22, 1.53, .1], [s * .36, 1.3, .27], .085, .062)), ...mirror((s) => limb([s * .36, 1.3, .27], [s * .3, 1.09, .47], .06, .042)),
    ...mirror((s) => limb([s * .13, 1.18, -.46], [s * .27, .98, .06], .115, .078)), ...mirror((s) => limb([s * .27, .98, .06], [s * .23, .6, -.28], .075, .05)),
    limb([0, 1.56, .1], [0, 1.68, .2], .07, .07),
  ];
  const trim = [
    loft([[-.42, 1.43, .05, .02], [-.28, 1.49, .1, .045], [-.05, 1.62, .11, .06], [.08, 1.68, .07, .035], [.14, 1.68, .02, .01]], 16, 4), // joroba
    ...mirror((s) => ball(.1, s * .235, 1.56, .1, 1, .8, 1.05, 14, 10)), ...mirror((s) => ball(.072, s * .29, .985, .09, 1, 1.15, 1, 14, 10)),
    ...mirror((s) => limb([s * .3, 1.09, .47], [s * .285, 1.075, .53], .05, .045, 10)), ...mirror((s) => limb([s * .23, .58, -.3], [s * .23, .5, -.12], .055, .045, 12)), ...mirror((s) => limb([s * .24, .72, -.2], [s * .232, .6, -.28], .066, .058, 12)),
  ];
  const helmet = [loft([[.1, 1.72, .07, .07], [.13, 1.76, .15, .15], [.25, 1.8, .18, .185], [.38, 1.79, .172, .175], [.49, 1.76, .13, .135], [.56, 1.72, .07, .075], [.585, 1.7, .02, .025]], 26, 5), ...mirror((s) => plate([[.12, 1.86], [.3, 1.97], [.02, 1.93]], .012, s * .055, .008))];
  const visor = [loft([[.36, 1.81, .165, .09], [.42, 1.81, .168, .085], [.5, 1.8, .14, .07], [.565, 1.785, .085, .045], [.59, 1.775, .03, .015]], 24, 5)];
  // Rueda, en su propio eje.
  const tyreP = []; for (let i = 0; i <= 16; i++) { const a = -1.75 + i / 16 * 3.5; tyreP.push(new THREE.Vector2(WR - .115 + Math.cos(a) * .115, Math.sin(a) * .118)); }
  const wheelTurn = (g) => { g.rotateZ(Math.PI / 2); return clean(g); };
  const tyre = [wheelTurn(new THREE.LatheGeometry(tyreP, 44))];
  for (let i = 0; i < 26; i++) for (const s of [1, -1]) { const g = new THREE.BoxGeometry(.075, .012, .02); g.rotateY(s * .6); g.translate(s * .045, WR - .008, 0); g.rotateX((i + (s > 0 ? .5 : 0)) / 26 * Math.PI * 2); tyre.push(clean(g)); }
  const rim = [wheelTurn(new THREE.CylinderGeometry(.055, .055, .2, 18))];
  for (let i = 0; i < 7; i++) for (const s of [1, -1]) { const g = new THREE.BoxGeometry(.022, .25, .034); g.translate(s * .05, .165, 0); g.rotateX(i / 7 * Math.PI * 2 + s * .12); rim.push(clean(g)); }
  { const g = new THREE.TorusGeometry(.295, .03, 8, 44); g.rotateY(Math.PI / 2); g.scale(2.4, 1, 1); rim.push(clean(g)); }
  const ring = [1, -1].map((s) => { const g = new THREE.TorusGeometry(.315, .009, 6, 48); g.rotateY(Math.PI / 2); g.translate(s * .098, 0, 0); return clean(g); });
  const M = (a) => mergeGeometries(a.map((g) => clean(g)));
  return (cache = { paint: M(paint), dark: M(dark), metal: M(metal), glow: M(glow), tail: M(tail), glass: M(glass), suit: M(suit), trim: M(trim), helmet: M(helmet), visor: M(visor), tyre: M(tyre), rim: M(rim), ring: M(ring), hats: HATS() });
}
/** Adornos del casco que se van desbloqueando. */
const HATS = () => {
  const M = (a) => mergeGeometries(a), cone = (r, h, ...p) => clean(put(new THREE.ConeGeometry(r, h, 14), ...p));
  return {
    cresta: M(Array.from({ length: 7 }, (_, i) => cone(.045, .26, 0, 1.99 + Math.sin(i / 6 * Math.PI) * .08, .44 - i * .075, -.5 + i * .2))),
    cuernos: M(mirror((s) => { const g = new THREE.TorusGeometry(.13, .036, 10, 18, 1.9); g.rotateZ(-.5); if (s < 0) g.rotateY(Math.PI); g.translate(s * .13, 1.92, .27); return clean(g); })),
    orejas: M([...mirror((s) => cone(.075, .2, s * .11, 2.02, .27, 0, 0, -s * .3)), ...mirror((s) => cone(.04, .12, s * .11, 2.01, .31, .1, 0, -s * .3))]),
    corona: M([clean(put(new THREE.CylinderGeometry(.14, .125, .07, 24, 1, true), 0, 2.0, .27)), ...Array.from({ length: 6 }, (_, i) => cone(.04, .12, Math.sin(i * Math.PI / 3) * .125, 2.08, .27 + Math.cos(i * Math.PI / 3) * .125))]),
    aleta: M([plate([[.42, 1.93], [.2, 2.26], [.12, 2.28], [.17, 2.05], [.1, 1.9]], .03, 0, .015)]),
  };
};

export const TEAM = [{ main: '#ff5a1f', glow: '#ff7a2a' }, { main: '#1f7bff', glow: '#2fb4ff' }];
export function makeMoto({ team, color, hat, second }, shadows = true) {
  const P = parts(), root = new THREE.Group(), body = new THREE.Group(), c = color || TEAM[team].main, glowC = new THREE.Color(TEAM[team].glow);
  const std = (color, roughness, metalness, o) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
  const light = (k) => new THREE.MeshBasicMaterial({ color: glowC.clone().multiplyScalar(k), toneMapped: false });
  const mats = {
    paint: new THREE.MeshPhysicalMaterial({ color: c, roughness: .34, metalness: .45, clearcoat: 1, clearcoatRoughness: .06 }), dark: std('#17181c', .55, .5), metal: std('#b9bec8', .24, 1),
    glow: light(3.2), tail: new THREE.MeshBasicMaterial({ color: new THREE.Color(4, .15, .1), toneMapped: false }), glass: new THREE.MeshPhysicalMaterial({ color: '#0d1420', roughness: .05, metalness: .3, transparent: true, opacity: .55, clearcoat: 1 }),
    suit: std(second || '#20232b', .62, .08), trim: std(c, .45, .15), helmet: new THREE.MeshPhysicalMaterial({ color: c, roughness: .28, metalness: .3, clearcoat: 1, clearcoatRoughness: .04 }), visor: std('#0a0d14', .06, .95), tyre: std('#0d0d0f', .88, 0), rim: std('#2a2d35', .3, .95), ring: light(2.4),
  };
  const mk = (k, parent, cast = true) => { const m = new THREE.Mesh(P[k], mats[k]); m.castShadow = shadows && cast; m.receiveShadow = shadows; parent.add(m); return m; };
  for (const k of ['paint', 'dark', 'metal', 'suit', 'trim', 'helmet']) mk(k, body);
  for (const k of ['glow', 'tail', 'glass', 'visor']) mk(k, body, false);
  if (hat && P.hats[hat]) { const m = new THREE.Mesh(P.hats[hat], hat === 'corona' ? std('#ffc53a', .2, 1) : hat === 'cuernos' ? std('#efe6d2', .5, 0) : mats.helmet); m.castShadow = shadows; body.add(m); }
  const wheels = [FRONT, REAR].map((z) => { const w = new THREE.Group(); mk('tyre', w); mk('rim', w); mk('ring', w, false); w.position.set(0, WR, z); body.add(w); return w; });
  const lift = new THREE.Group(); body.position.y = -.75; lift.position.y = .75; lift.add(body); root.add(lift); root.scale.setScalar(1.22);
  return { root, lift, body, wheels, mats, team, spin: 0, lean: 0, whl: 0 };
}
export const hatNames = ['', 'orejas', 'cresta', 'aleta', 'cuernos', 'corona'];
