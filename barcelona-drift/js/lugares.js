// Monumentos modelados a mano (los que el mapa no trae bien) y vida en el mar: teleférico, veleros, boyas.
import * as THREE from 'three';
import { merge, paint, boxG, cyl, rnd } from './ciudad.js';
import { ll } from './datos.js';
const P = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return paint(g, c); }, V = (x, y, z) => new THREE.Vector3(x, y, z);
const tube = (pts, r, n = 40, k = 7) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), n, r, k), sph = (r, x, y, z, sx = 1, sy = 1, sz = 1, a = 14) => new THREE.SphereGeometry(r, a, a * .7 | 0).scale(sx, sy, sz).translate(x, y, z);
export class Landmarks {
  constructor(scene, city, uni) {
    this.c = city; this.t = 0; const m = this.m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75, metalness: .05, side: THREE.DoubleSide });
    m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', 'float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth*.22);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff);'); };
    const put = (lon, lat, L, ry = 0, wall = 0, dy = 0) => { const [x, z] = ll(lon, lat), g = new THREE.Mesh(merge(L), m); g.position.set(x, city.h(x, z) + dy, z); g.rotation.y = ry; g.castShadow = true; g.receiveShadow = true; scene.add(g); if (wall) this.ring(x, z, wall); return g; };
    const st = 0xcdbb98, br = 0x4a4038, gold = 0xe8a63a, ir = 0xe9e6de;
    { const [x, z] = ll(2.17778, 41.37582); this.ring(x, z, 13); }
    // noria y avión del Tibidabo
    { const [x, z] = ll(2.1202, 41.4218), g = this.noria = new THREE.Group(), L = [P(new THREE.TorusGeometry(15, .35, 6, 40), 0xf2efe6), P(new THREE.TorusGeometry(15, .35, 6, 40).translate(0, 0, 2.4), 0xf2efe6)]; for (let i = 0; i < 12; i++) L.push(P(boxG(.25, 30, .25, 0, 0, 1.2).rotateZ(i * Math.PI / 12), 0xd9d9d9)); this.cab = []; const w = new THREE.Mesh(merge(L), m); w.castShadow = true; g.add(w); const cg = merge([P(boxG(2.4, 2, 2, 0, -1.6, 1.2), 0xffffff)]); [0xe8402a, 0xffc21a, 0x1c8fd0, 0x3fae5a].forEach(() => 0); for (let i = 0; i < 12; i++) { const k = new THREE.Mesh(merge([P(boxG(2.4, 2, 2, 0, -1.6, 0), [0xe8402a, 0xffc21a, 0x1c8fd0, 0x3fae5a][i % 4]), P(cyl(1.6, 1.8, .6, 8, 0, -.3), 0xffffff)]), m); g.add(k); this.cab.push(k); } g.position.set(x, city.h(x, z) + 19, z); g.rotation.y = .6; this.wheel = w; scene.add(g); put(2.1202, 41.4218, [-1, 1].flatMap(s => [P(boxG(.8, 21, .8, s * 5, 9.5, -1).rotateZ(0), 0xd22730), P(boxG(.8, 21, .8, s * 5, 9.5, 3.4), 0xd22730)]), .6, 6); }
    for (const [a, b] of [[2.14985, 41.37435], [2.15025, 41.37462]]) { const [x, z] = ll(a, b); this.ring(x, z, 5); }
    // Gato de Botero (gigante de broma: se ve al pasar) y la pila del Drac del Park Güell
    put(2.16905, 41.37885, [P(sph(1.7, 0, 2.6, 0, 1, .95, 1.75), 0x22201f), P(sph(1.15, 0, 3.6, 3, 1, .95, .95), 0x22201f), ...[-1, 1].flatMap(s => [P(cyl(.5, .6, 1.7, 9, s * .95, 1.4, 1.9), 0x22201f), P(cyl(.5, .6, 1.7, 9, s * .95, 1.4, -1.9), 0x22201f), P(new THREE.ConeGeometry(.4, .8, 6).translate(s * .65, 4.8, 3), 0x22201f)]), P(tube([[0, 3.2, -2.7], [0, 4.2, -3.9], [0, 5.4, -3.7]], .34, 14, 8), 0x22201f), P(boxG(3.4, .6, 6, 0, .3), 0xb9b3a8)], .5, 2.6);
    put(2.15285, 41.41365, [P(boxG(4.6, .5, 13, 0, .25, -1), 0xefe9dc), P(boxG(3.9, .25, 12.2, 0, .55, -1), 0x9fd8e0)], 2.6, 3.2);
    // Font Màgica: base (los chorros los pone el juego)
    put(2.1517, 41.3712, [P(cyl(26, 27, 1, 36, 0, .5), 0xd8d0c0), P(cyl(24.5, 24.5, .3, 36, 0, 1.0), 0x2f8fb0), P(cyl(10, 11, 1.6, 30, 0, 1.6), 0xd8d0c0)], 0, 27); this.font = ll(2.1517, 41.3712);
    // Teleférico del puerto
    const T = [[2.18915, 41.37275, 74], [2.1812, 41.3727, 100], [2.17255, 41.36985, 24]].map(([a, b, h]) => { const [x, z] = ll(a, b), y = city.h(x, z); if (h > 30) put(a, b, [...[-1, 1].flatMap(s => [-1, 1].map(q => P(cyl(.4, .6, h, 5, s * 3, h / 2, q * 3), 0xc9c2b4))), ...Array.from({ length: h / 8 | 0 }, (_, i) => P(boxG(6.6, .4, 6.6, 0, i * 8 + 4), 0xc9c2b4)), P(boxG(12, 5, 12, 0, h), 0xe4ddd0)], .3, 6); return V(x, y + h, z); }); this.cable = new THREE.CatmullRomCurve3([T[0], T[0].clone().lerp(T[1], .5).add(V(0, -5, 0)), T[1], T[1].clone().lerp(T[2], .5).add(V(0, -12, 0)), T[2]]);
    const cb = new THREE.Mesh(new THREE.TubeGeometry(this.cable, 60, .12, 4), new THREE.MeshBasicMaterial({ color: 0x333333 })); scene.add(cb); this.cabins = [0, 1].map(() => { const k = new THREE.Mesh(merge([P(boxG(3, 3, 5, 0, -5.5), 0xd22730), P(boxG(3.1, 1.2, 5.1, 0, -5.1), 0x22303a), P(boxG(.2, 4, .2, 0, -2), 0x555555)]), m); scene.add(k); return k; });
    // veleros, boyas y cruceros
    const boat = merge([P(new THREE.CylinderGeometry(1.6, .7, 9, 4, 1).rotateY(.785).rotateX(Math.PI / 2).scale(1, .55, 1).translate(0, .5, 0), 0xf6f4ee), P(cyl(.09, .12, 13, 6, 0, 7, .4), 0x8a6a4b), P(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 13, .3, 0, 1.6, .2, .6, 1.6, -4.2, 0, 12, .6, .3, 1.4, 4.4, 0, 1.4, .7], 3)).setAttribute('normal', new THREE.Float32BufferAttribute([1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0], 3)), 0xffffff)]), S = []; for (let i = 0; S.length < 60 && i < 3000; i++) { const x = 1500 + rnd(i * 3 + 1) * 4800, z = 500 + rnd(i * 5 + 2) * 5700; if ([0, 1, 2, 3].every(k => city.water(x + [25, -25, 0, 0][k], z + [0, 0, 25, -25][k]))) S.push([x, z, rnd(i) * 6.3, .8 + rnd(i * 9) * .9]); }
    this.boats = S; this.bi = new THREE.InstancedMesh(boat, m, S.length); this.bi.castShadow = true; this.bi.frustumCulled = false; scene.add(this.bi); for (const b of S) city.put(city.key(b[0], b[1]), [b[0], b[1]]);
    const ship = [P(boxG(26, 16, 180, 0, 8), 0xf4f4f2), P(boxG(24, 14, 130, 0, 22, -8), 0xffffff), P(boxG(9, 12, 14, 0, 34, -40), 0x1c4fa0), P(new THREE.ConeGeometry(13, 34, 4, 1).rotateY(.785).rotateX(Math.PI / 2).scale(1.4, 1.1, 1).translate(0, 8, 106), 0xf4f4f2)]; for (let i = 0; i < 6; i++) ship.push(P(boxG(26.4, 1, 140 - i * 4, 0, 11 + i * 3, -4), 0x5d7c93)); put(2.1840, 41.3672, ship, .12, 0, -1); { const [x, z] = ll(2.1840, 41.3672); this.rect(x, z, 13, 95, .12); }
    this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.E = new THREE.Euler(); this.v = V(0, 0, 0); this.s = V(1, 1, 1);
  }
  seg(a, b, c, d) { const l = Math.hypot(c - a, d - b), s = new Set(); for (let t = 0; t <= l + 7; t += 7) { const q = Math.min(1, t / l); s.add(this.c.key(a + (c - a) * q, b + (d - b) * q)); } for (const k of s) this.c.put(k, [a, b, c, d]); }
  ring(x, z, r, sz = 1, a = 0, n = 28) { const p = i => { const t = i / n * 6.2832, u = Math.cos(t) * r, v = Math.sin(t) * r * sz; return [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)]; }; for (let i = 0; i < n; i++) this.seg(...p(i), ...p(i + 1)); }
  rect(x, z, w, d, a) { const p = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([u, v]) => [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)]); p.forEach((q, i) => this.seg(...q, ...p[(i + 1) % 4])); }
  step(dt) {
    const t = this.t += dt; this.wheel.rotation.z = t * .12; this.cab.forEach((c, i) => { const a = t * .12 + i * Math.PI / 6; c.position.set(Math.cos(a) * 15, Math.sin(a) * 15, 1.2); });
    this.cabins.forEach((c, i) => { const u = (Math.sin(t * .018 + i * Math.PI) + 1) / 2; this.cable.getPointAt(u, this.v); c.position.copy(this.v); const g = this.cable.getTangentAt(u, this.v); c.rotation.y = Math.atan2(g.x, g.z); });
    this.boats.forEach((b, i) => { this.M.compose(this.v.set(b[0], 2 + Math.sin(t * .9 + i) * .15, b[1]), this.Q.setFromEuler(this.E.set(Math.sin(t * .8 + i) * .04, b[2], Math.sin(t * .6 + i * 2) * .09)), this.s.setScalar(b[3])); this.bi.setMatrixAt(i, this.M); }); this.bi.instanceMatrix.needsUpdate = true;
  }
}
