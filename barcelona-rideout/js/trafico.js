// Tráfico y Guàrdia Urbana. Cada coche sigue el mapa de calles; al chocar sale despedido; la policía persigue con el rastro del jugador.
import * as THREE from 'three';
import { merge, paint, boxG, rnd } from './ciudad.js';
import { trafficGeo, M } from './vehiculos.js';
import { Pack2 } from './vida.js';
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
const np = g => { g = g.toNonIndexed(); g.deleteAttribute('uv'); return g; };
export class Traffic {
  constructor(scene, city, n, uni) {
    this.c = city; this.hf = (x, z) => city.h(x, z); this.n = n; this.uni = uni; this.cars = []; this.trail = []; this.level = 0; this.far = n < 20 ? 170 : 260; this.crash = 0; this.S1 = city.sig; this.jt = 25; this.jam = null; this.lk = null; this.seen = false; this.nearD = n < 20 ? 9 : n < 35 ? 17 : 28;
    const T = this.T = {}, col = [0xf2f2f0, 0xc9ccd0, 0x2b2e34, 0x8c9096, 0x9c2a2a, 0x24427a, 0x4a5a48, 0xd9c7a0, 0xe0e4e8];
    const mk = (k, id, extra, cap, cols, parts = []) => {
      const g = trafficGeo(id, 'body', parts), dets = [g.det, ...extra.map(np)], f = g.half[0], w = g.half[1] * .8, rear = [-1, 1].map(s => np(paint(boxG(.22, .09, .05, s * w, id === 'coche' ? .84 : 1.0, -f - .02), 0xff1c10)));
      const lg = merge([...[-1, 1].map(s => np(paint(id === 'bus' ? boxG(.34, .16, .05, s * .85, .8, f + .01) : boxG(.24, .09, .05, s * w * .84, id === 'coche' ? .70 : .74, f - .03), 0xfff0c8))), ...rear]), pm = new THREE.MeshStandardMaterial({ roughness: .32, metalness: .15, envMapIntensity: 1.2 });
      const ms = [new THREE.InstancedMesh(g.paint, pm, cap), new THREE.InstancedMesh(merge(dets), M.det, cap), new THREE.InstancedMesh(g.glass, M.glass, cap), new THREE.InstancedMesh(lg, this.lm ||= new THREE.MeshBasicMaterial({ vertexColors: true }), cap)]; ms.forEach((m, i) => { m.frustumCulled = false; m.castShadow = i < 2; scene.add(m); });
      const s = trafficGeo(id, 'mig', parts.length ? [] : []), lo = [new THREE.InstancedMesh(s.paint, pm, cap), new THREE.InstancedMesh(merge([s.det, ...extra.map(np), ...parts.map(([, , c], i) => np(paint(boxG(2 * g.half[1] + .02, .22, 1.5, 0, .66, i ? .9 : -.4), c)))]), M.det, cap), new THREE.InstancedMesh(s.glass, M.glass, cap), new THREE.InstancedMesh(lg, this.lm, cap)]; lo.forEach((m, i) => { m.frustumCulled = false; m.castShadow = i < 1 && n > 34; scene.add(m); }); T[k] = { ms, lo, half: g.half, cols, cap, n: 0, nl: 0 };
    };
    mk('coche', 'coche', [], n + 6, col); mk('taxi', 'coche', [paint(boxG(.42, .15, .18, 0, 1.55, -.35), 0x48e05a)], n, [0x17181b], [['taxi', 'acc', 0xffc400]]); mk('furgo', 'furgo', [], Math.ceil(n * .5), [0xf4f4f2, 0xe8e4da, 0xffc21a, 0x3a6ea5]); mk('bus', 'bus', [], 6, [0xd21f26]);
    mk('poli', 'coche', [paint(boxG(1.0, .1, .26, 0, 1.52, -.35), 0x24262c)], 8, [0xf5f6f8], [['poli', 'acc', 0x1a3f9c], ['poli', 'hot', 0xd9ee1e]]);
    // motos: mitad de la ciudad va en moto y no respeta gran cosa. 'gu' = Guàrdia Urbana en moto
    const pal = { paint: 0xffffff, dark: 0x17181c, chrome: 0xa8adb5, glass: 0x9fc4d6, coat: 0x2b2f3a, leg: 0x2a3350, helmet: 0xffffff, visor: 0x14161c, light: 0xfff4d0, case: 0x24262c, skin: 0x22242a, red: 0xff2a1c };
    this.mo = new Pack2(scene, 'moto', pal, n, { tint: ['paint', 'helmet'], near: this.nearD * .8 }); this.gu = new Pack2(scene, 'moto', { ...pal, paint: 0xf4f6f8, coat: 0xd9ee1e, helmet: 0xffffff, leg: 0x16264f, case: 0x1a3f9c }, 8, { near: this.nearD }); T.moto = { half: [1.0, .34], cols: [0xe2402a, 0xf2f2f0, 0x1c1e22, 0x2f6fd0, 0xffc21a, 0x3f9a6a, 0x9a9ea6, 0xff7ab0], cap: n, moto: this.mo }; T.gu = { half: [1.0, .36], cols: [0xffffff], cap: 8, moto: this.gu };
    this.fl = new THREE.InstancedMesh(merge([-1, 1].map(s => paint(boxG(.4, .14, .22, s * .28, 1.60, -.35), s < 0 ? 0xff2418 : 0x2050ff)).map(np)), this.fm = new THREE.MeshBasicMaterial({ vertexColors: true }), 14); this.fl.frustumCulled = false; scene.add(this.fl);
    this.bt = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.36, 3.1, 4, 9).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: .5 }), 16); this.bt.frustumCulled = false; scene.add(this.bt);
    this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.E = new THREE.Euler(0, 0, 0, 'YXZ'); this.V = new THREE.Vector3(); this.S = new THREE.Vector3(1, 1, 1); this.O = {}; this.Cc = new THREE.Color();
    for (let i = 0; i < n; i++) { const r = rnd(i * 17 + 3), k = i % 24 === 4 ? 'bus' : i === 7 || i === 33 ? 'poli' : i % 4 === 1 ? 'moto' : r < .2 ? 'taxi' : r < .34 ? 'furgo' : 'coche'; this.cars.push(this.make(k, i)); }
  }
  make(k, i) { const cs = this.T[k].cols; return { k, col: cs[rnd(i * 29) * cs.length | 0], x: 1e9, z: 0, a: 0, v: 0, y: 0, mode: 'out', hl: this.T[k].half[0], hw: this.T[k].half[1], m: k === 'bus' ? 5 : k === 'furgo' ? 1.7 : k === 'moto' || k === 'gu' ? .34 : 1, fl: 0, wild: rnd(i * 7 + 2) < .38, sd: rnd(i * 11) < .7 ? -1 : 1, fall: 0, w: 0, still: 0, vx: 0, vz: 0, sp: 0, pit: 0, rol: 0 }; }
  lane(e, dir) {                // carril a la derecha del sentido, sin pisar el carril bici
    const w = e.w, L = []; if (e.one) { const n = Math.max(1, w / 3.2 | 0); for (let i = 0; i < n; i++) L.push((i + .5) / n * w - w / 2); } else if (w > 11.4) L.push(w * .125, w * .375); else L.push(w > 5 ? w / 4 : .6);
    if (e.bk == null) return L[Math.random() * L.length | 0]; const F = L.filter(q => Math.abs(q * dir - e.bk) > 2.1); return F.length ? F[Math.random() * F.length | 0] : e.one ? clamp(e.bk * dir > 0 ? e.bk * dir - 2.6 : e.bk * dir + 2.6, -w / 2 + 1.1, w / 2 - 1.1) : 1.0;
  }
  put(c, e, s, dir) { c.e = e; c.s = s; c.dir = dir; c.off = this.lane(e, dir); const o = this.pt(c, this.O); c.x = o.x; c.z = o.z; c.a = Math.atan2(o.dx * dir, o.dz * dir); c.v = 6; c.mode = 'road'; c.y = this.c.h(c.x, c.z); c.still = 0; }
  pt(c, o) { this.c.at(c.e, c.s, o); const k = (c.off + c.fl) * c.dir; o.x -= o.dz * k; o.z += o.dx * k; return o; }       // derecha = (-dz, dx)
  spawn(c, X, Z, lo, hi, cls = 5) {
    const cs = this.c.cellsAt(X, Z, 2); for (let k = 0; k < 8; k++) { const q = cs[Math.random() * cs.length | 0]; if (!q.e.length) continue; const e = q.e[Math.random() * q.e.length | 0]; if (e.cls > cls || e.len < 14 || (c.k === 'bus' && e.cls > 3)) continue; const s = Math.random() * e.len, o = this.c.at(e, s, this.O), d = Math.hypot(o.x - X, o.z - Z); if (d < lo || d > hi || this.vw && !this.boot && d < 95 && lo < 40 && (o.x - X) * this.vw[0] + (o.z - Z) * this.vw[1] > -6 || Math.abs(o.x) > 6400 || Math.abs(o.z) > 6400) continue; if (this.cars.some(q => q !== c && q.x < 1e8 && Math.hypot(q.x - o.x, q.z - o.z) < 12)) continue; this.put(c, e, s, e.one || Math.random() < .5 ? 1 : -1); return true; } return false;
  }
  next(c) {                     // siguiente calle al llegar a un cruce
    const n = c.dir > 0 ? c.e.b : c.e.a, o = this.c.at(c.e, c.dir > 0 ? c.e.len : 0, {}), L = []; for (const e of this.c.adj[n]) { if (e.cls > 5) continue; for (const d of e.a === n ? [1] : [-1]) { if (d < 0 && e.one) continue; if (e === c.e) continue; const p = this.c.at(e, d > 0 ? 0 : e.len, {}), dt = (o.dx * p.dx + o.dz * p.dz) * d * c.dir; if (dt > -.7) L.push([e, d, Math.max(.05, dt + .5) * (e.cls < 4 ? 1.6 : 1)]); } }
    if (!L.length) { if (!c.e.one) { c.dir *= -1; c.off = this.lane(c.e, c.dir); return true; } return false; } let r = Math.random() * L.reduce((s, q) => s + q[2], 0); for (const [e, d, w] of L) { r -= w; if (r <= 0) { const same = e.one === c.e.one && Math.abs(e.w - c.e.w) < 1; c.e = e; c.dir = d; c.s = d > 0 ? 0 : e.len; if (!same) c.off = this.lane(e, d); return true; } } return false;
  }
  hitCar(c, ix, iz, sp) { c.mode = 'phys'; c.vx = ix; c.vz = iz; c.sp = sp; c.t = 0; }
  step(dt, P) {                 // P: x z v phi seen water on
    const C = this.c, cars = this.cars; let nearest = 1e9, close = 0; this.tt = (this.tt || 0) + dt;
    const tr = this.trail, l = tr.at(-1); if (!l || Math.hypot(l[0] - P.x, l[1] - P.z) > 5) { tr.push([P.x, P.z]); if (tr.length > 90) { tr.shift(); for (const c of cars) if (c.ti > 0) c.ti--; } }
    this.jamStep(dt, P); const J = this.jam; if (P.view != null) this.vw = [Math.sin(P.view), Math.cos(P.view)];
    const want = Math.ceil(this.level); let hunting = 0;
    for (const c of cars) if (c.k === 'poli' && c.mode === 'chase') hunting++;
    if (want > hunting && (this.rs = (this.rs || 0) - dt) <= 0) { this.rs = 1.4; let c = cars.filter(q => q.k === 'poli' && (q.mode === 'road' || q.mode === 'out')).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0]; if (!c && cars.filter(q => q.k === 'poli').length < 7) { c = this.make('poli', cars.length); cars.push(c); } if (c) { if (c.mode === 'out' || Math.hypot(c.x - P.x, c.z - P.z) > 140) { if (P.water) { const a = P.phi + Math.PI + (Math.random() - .5); c.x = P.x + Math.sin(a) * 80; c.z = P.z + Math.cos(a) * 80; c.a = P.phi; } else this.spawn(c, P.x, P.z, 45, 95, 6) || this.spawn(c, P.x, P.z, 45, 150, 6); c.path = null; } c.mode = 'chase'; c.ti = Math.max(0, tr.length - 12); c.v = 10; c.stuck = 0; } }
    for (const c of cars) {
      const dx = c.x - P.x, dz = c.z - P.z, d = Math.hypot(dx, dz);
      if (c.mode === 'out' || d > this.far + 60) { if (c.mode === 'chase') { this.behind(c, P); continue; } c.mode = 'out'; c.x = 1e9; c.fall = 0; if (Math.random() < .2) J && c.k !== 'bus' && c.k !== 'poli' && Math.random() < .75 && this.queue(c, P) || this.spawn(c, P.x, P.z, this.boot ? 90 : 20, this.far); continue; } if (J && c.mode === 'road' && d > 95 && c.k !== 'poli' && !J.set.has(c.e.id) && dx * (this.vw?.[0] || 0) + dz * (this.vw?.[1] || 0) < 0 && Math.random() < .3 * dt) { this.queue(c, P); continue; }
      if (c.mode === 'road') {
        const o = this.pt(c, this.O); let tx = o.x - c.x, tz = o.z - c.z, td = Math.hypot(tx, tz), g = 0; while (td < 5.5 + c.v * .25 && g++ < 12) { c.s += c.dir * 1.2; if (c.s > c.e.len || c.s < 0) if (!this.next(c)) { c.mode = 'out'; break; } this.pt(c, o); tx = o.x - c.x; tz = o.z - c.z; td = Math.hypot(tx, tz); } if (c.mode === 'out') continue;
        const da = wrap(Math.atan2(tx, tz) - c.a), sx = Math.sin(c.a), sz = Math.cos(c.a), mt = c.k === 'moto', inJ = J && J.set.has(c.e.id); let tv = [21, 14, 12.5, 11, 8.5, 5][c.e.cls] * (1 - Math.min(.65, Math.abs(da) * .8)); if (c.k === 'bus') tv *= .8; if (mt) tv *= c.wild ? 1.35 : 1.12; c.wait = false;
        // semáforo: el coche frena detrás de la línea; la moto se adelanta hasta la zona avanzada y, si va loca, se lo salta
        const hd = this.S1 && c.e.sg && c.e.sg[c.dir > 0 ? 1 : 0]; if (hd) { const rem = (c.dir > 0 ? c.e.len - c.s : c.s) + td, ds = rem - hd.sb - (mt ? 0 : hd.box) - c.hl, st = ds < 48 ? this.S1.state(hd) : 0; if (ds > -1.2 && ds < 48 && (st === 2 || st === 1 && ds > c.v * c.v / 10)) { if (mt && c.wild && (hd.left > 14.5 || hd.left < 3) && st === 2) tv = Math.min(tv, 7); else { tv = Math.min(tv, ds < .7 ? 0 : Math.sqrt((ds - .6) * 8)); if (c.v < 1.5) c.wait = true; } } }
        if (inJ && !mt) { tv = Math.min(tv, Math.max(0, 1.7 + 2.9 * Math.sin(this.tt * .55 - (c.dir > 0 ? c.s : c.e.len - c.s) * -.045 + c.e.id))); if (tv < .3) c.wait = true; }
        let flT = 0; if (c.ign > 0) c.ign -= dt; else for (const q of cars) { if (q === c || q.x > 1e8) continue; const ax = q.x - c.x, az = q.z - c.z, f = ax * sx + az * sz; if (f <= 0 || f > 30) continue; const lat = -ax * sz + az * sx, al = Math.abs(lat);
          if (mt) { if (q.k !== 'moto' && f < 7 + c.v * 1.1 && al < 1.55 + Math.abs(c.fl) && q.v < tv) { flT = c.sd * 1.62; if (al < q.hw + .36 && f < 2 + q.hl + c.v * .35) tv = Math.min(tv, Math.max(q.v, 2.2)); } else if (q.k === 'moto' && al < .6 && f < 2.6 + c.v * .3) { tv = Math.min(tv, q.v * .9); if (q.wait) c.wait = true; } }
          else if (f < 6 + c.hl + q.hl + c.v * .5 && al < (q.k === 'moto' ? 1.15 : 1.7)) { tv = Math.min(tv, Math.max(0, (f - c.hl - q.hl - (inJ ? 1.3 : 1.9)) * 1.2)); if (q.wait || q.v < .5) c.wait = c.wait || !!q.wait; } }
        c.fl += clamp(flT - c.fl, -3.2 * dt, 3.2 * dt);
        { const f = -(dx * sx + dz * sz), l = Math.abs(dx * sz - dz * sx); if (f > 0 && f < 9 + c.v * .6 && l < (mt ? .85 : 1.9)) { tv = Math.min(tv, Math.max(0, (f - c.hl - (mt ? 1.4 : 3)) * 1.1)); if (c.v < 1 && f < 9) { c.hk = (c.hk || 0) + dt; if (c.hk > 1.6) { c.hk = -3 - Math.random() * 3; this.onHorn?.(c, d); } } } if (mt && l < 2.2 && Math.abs(f) < 2 && c.v > P.v + 3 && (c.zm = c.zm || 0) < this.tt) { c.zm = this.tt + 5; this.onZoom?.(c); } }
        c.v += clamp(tv - c.v, -14 * dt, (mt ? 9 : 5) * dt); if (c.v < .4 && !c.wait) { c.still += dt; if (c.still > 4) { c.ign = 2.5; c.still = 0; } } else c.still = 0;
        const tn = clamp(da, -2.6 * dt, 2.6 * dt) * Math.min(1, c.v / 2); c.a += tn; c.ln = (c.ln || 0) + (clamp(-tn / dt * c.v * .055, -.5, .5) - (c.ln || 0)) * Math.min(1, dt * 6); c.x += Math.sin(c.a) * c.v * dt; c.z += Math.cos(c.a) * c.v * dt;
      } else if (c.mode === 'phys') {
        c.t += dt; const f = Math.exp(-1.9 * dt); c.vx *= f; c.vz *= f; c.sp *= Math.exp(-2.2 * dt); c.x += c.vx * dt; c.z += c.vz * dt; c.a += c.sp * dt; const h = C.hit(c.x, c.z, c.hw + .2); if (h) { const vn = c.vx * h.nx + c.vz * h.nz; if (vn < 0) { c.vx -= 1.4 * vn * h.nx; c.vz -= 1.4 * vn * h.nz; c.sp *= -.5; } c.x = h.x; c.z = h.z; }
        if (c.t > 2.2 && Math.hypot(c.vx, c.vz) < 1) { if (c.k === 'poli' && this.level > 0) { c.mode = 'chase'; c.v = 2; c.ti = tr.length - 1; } else { const q = C.near(c.x, c.z, 30, 5); if (q) { c.e = q.e; c.s = q.s; C.at(q.e, q.s, this.O); c.dir = q.e.one || this.O.dx * Math.sin(c.a) + this.O.dz * Math.cos(c.a) > 0 ? 1 : -1; c.off = this.lane(q.e, c.dir); c.mode = 'road'; c.v = 0; } else if (d > 60) c.mode = 'out'; } }
      } else if (c.mode === 'chase') {
        if (this.level <= 0) { const q = C.near(c.x, c.z, 60, 5); if (q) { c.e = q.e; c.s = q.s; c.dir = 1; c.off = this.lane(q.e, 1); c.mode = 'road'; } else c.mode = 'out'; continue; }
        c.lt = (c.lt || 0) - dt; if (c.lt <= 0) { c.lt = .35 + Math.random() * .2; c.see = d < 22 || (d < 130 && C.see(c.x, c.z, P.x, P.z)); }
        let tx, tz; if (c.see) { const lead = Math.min(.9, d / 40); tx = P.x + Math.sin(P.phi) * P.v * lead; tz = P.z + Math.cos(P.phi) * P.v * lead; c.ti = tr.length - 1; } else if (P.water || c.wa) { tx = P.x; tz = P.z; } else { if (!c.path || (c.pt -= dt) <= 0) { c.path = C.route(c.x, c.z, P.x, P.z); c.pi = 0; c.pt = 1.6 + Math.random() * .8; } const L = c.path; while (c.pi < L.length - 1 && Math.hypot(L[c.pi][0] - c.x, L[c.pi][1] - c.z) < 7) c.pi++; [tx, tz] = L[c.pi] || [P.x, P.z]; }
        for (const q of cars) if (q !== c && q.mode !== 'out') { const ax = c.x - q.x, az = c.z - q.z, l = Math.hypot(ax, az); if (l < 5.5) { tx += ax / l * 9; tz += az / l * 9; } }
        const da = wrap(Math.atan2(tx - c.x, tz - c.z) - c.a), lv = this.level, max = Math.min(18 + lv * 4.2, Math.max(15, P.v * (.93 + lv * .035) + (d > 45 ? 7 : 2.5))) * (C.waterF ? 1 : 1); let tv = max * (1 - Math.min(.7, Math.abs(da) * .55)); if (d < 7 && P.v < 4) tv = Math.min(tv, 3);
        c.v += clamp(tv - c.v, -22 * dt, (9 + lv) * dt); c.a += clamp(da, -(2.1 + lv * .12) * dt, (2.1 + lv * .12) * dt) * Math.min(1, c.v / 4 + .15); c.x += Math.sin(c.a) * c.v * dt; c.z += Math.cos(c.a) * c.v * dt;
        const h = C.hit(c.x, c.z, 1.0, w => this.onBreak?.(w, c)); if (h) { const f = Math.sin(c.a) * h.nx + Math.cos(c.a) * h.nz; if (f < -.2) c.v *= 1 + f * .4; c.x = h.x; c.z = h.z; c.stuck += dt * 1.4; } else c.stuck = Math.max(0, c.stuck - dt * .5); if (c.v < 1.5 && d > 12) c.stuck += dt; if (c.stuck > 1.5 && d > 25) this.behind(c, P);
        nearest = Math.min(nearest, d * (c.see || d < 30 ? 1 : 1.8)); if (d < 7.5) close++;
      }
      if (c.k === 'poli' && c.mode === 'road' && d < 70) { nearest = Math.min(nearest, d); }
    }
    this.nearest = nearest; this.close = close; this.px = P.x; this.pz = P.z; this.draw(dt);
  }
  /** Retenciones: cada rato una avenida cercana se llena de coches que avanzan a tirones. */
  jamStep(dt, P) {
    const J = this.jam; if (J) { J.t -= dt; if (J.t <= 0 || Math.hypot(J.x - P.x, J.z - P.z) > 330) { this.jam = null; this.jt = 30 + Math.random() * 35; } return; } if ((this.jt -= dt) > 0 || this.level > 0) return; this.jt = 3;
    const a = P.phi, q = this.c.near(P.x + Math.sin(a) * 130, P.z + Math.cos(a) * 130, 60, 2); if (!q || q.e.w < 5.8) return; const lanes = q.e.one ? Math.max(1, q.e.w / 3.2 | 0) : q.e.w > 11.4 ? 4 : 2, want = Math.max(90, this.n * .72 * 8.5 / lanes), set = new Set([q.e.id]), L = [q.e]; let tot = q.e.len; for (let i = 0; i < L.length && tot < want; i++) for (const n of [L[i].a, L[i].b]) for (const e of this.c.adj[n]) if (e.cls <= 2 && e.nm === q.e.nm && !set.has(e.id) && e.w > 5) { set.add(e.id); L.push(e); tot += e.len; } if (tot < 60) return; this.jam = { set, L, tot, t: 55 + Math.random() * 25, x: q.x, z: q.z, nm: this.c.names[q.e.nm] || '', n: 0 }; this.onJam?.(this.jam);
  }
  queue(c, P) {                 // coloca un coche en la retención, sin aparecer delante de tus narices
    const J = this.jam; for (let k = 0; k < 5; k++) { let r = Math.random() * J.tot, e = J.L[0]; for (e of J.L) if ((r -= e.len) <= 0) break; const s = 3 + Math.random() * Math.max(1, e.len - 6), dir = e.one || Math.random() < .5 ? 1 : -1, off = this.lane(e, dir), o = this.c.at(e, s, this.O), x = o.x - o.dz * off * dir, z = o.z + o.dx * off * dir, d = Math.hypot(x - P.x, z - P.z); if (d < 45 || d > this.far || d < 85 && this.vw && (x - P.x) * this.vw[0] + (z - P.z) * this.vw[1] > 0) continue; if (this.cars.some(q => q !== c && q.x < 1e8 && Math.hypot(q.x - x, q.z - z) < (Math.abs((q.x - x) * o.dz - (q.z - z) * o.dx) > 2 ? 2.4 : q.hl + c.hl + 1.6))) continue; this.put(c, e, s, dir); c.off = off; c.x = x; c.z = z; c.v = 2; J.n++; return true; } return false;
  }
  behind(c, P) { const t = this.trail, i = Math.max(0, t.length - 12 - (Math.random() * 6 | 0)), [x, z] = t[i], n = t[Math.min(t.length - 1, i + 1)]; if (Math.hypot(x - P.x, z - P.z) < 40) { c.stuck = 0; if (Math.hypot(c.x - P.x, c.z - P.z) > this.far) { c.mode = 'out'; c.x = 1e9; } return; } c.x = x; c.z = z; c.a = Math.atan2(n[0] - x, n[1] - z); c.v = 12; c.stuck = 0; c.ti = i + 1; }
  draw(dt) {
    for (const k in this.T) this.T[k].n = this.T[k].nl = 0; let pf = 0, bf = 0; const bl = Math.sin(this.tt * 22) > 0, C = this.c, W = this.vw, PX = this.px, PZ = this.pz; this.mo.begin(); this.gu.begin();
    for (const c of this.cars) {
      if (c.x > 1e8) continue; const ddx = c.x - PX, ddz = c.z - PZ, D = Math.hypot(ddx, ddz); if (W && D > 16 && ddx * W[0] + ddz * W[1] < -9) continue; const T = this.T[c.k], sx = Math.sin(c.a), sz = Math.cos(c.a), H = this.hf, far = D > 90, h0 = H(c.x + sx * 1.3, c.z + sz * 1.3), h1 = H(c.x - sx * 1.3, c.z - sz * 1.3);
      if ((c.k === 'poli' || c.k === 'gu') && (c.wt = (c.wt || 0) - dt) <= 0) { c.wt = .3; c.wa = c.mode === 'chase' && C.water(c.x, c.z); } c.y = (h0 + h1) / 2 + (c.wa ? .25 + Math.sin(this.tt * 2) * .08 : 0); c.pit += (Math.atan2(h1 - h0, 2.6) - c.pit) * Math.min(1, dt * 8);
      if (T.moto) { c.fall += ((c.mode === 'phys' ? 1 : 0) - c.fall) * Math.min(1, dt * 7); T.moto.add(c.x, c.y + c.fall * .18, c.z, c.a, D, { pit: c.pit, rol: (c.ln || 0) + c.fall * 1.35 * (c.sp < 0 ? -1 : 1), c: c.col }); if (c.k === 'gu' && c.mode === 'chase' && pf < 14) { this.M.compose(this.V.set(c.x - sx * .55, c.y - .28, c.z - sz * .55), this.Q.setFromEuler(this.E.set(c.pit, c.a, c.ln || 0)), this.S.set(.55, 1, .7)); this.fl.setMatrixAt(pf++, this.M); this.S.set(1, 1, 1); } continue; }
      if (!far) { const h2 = H(c.x + sz * .8, c.z - sx * .8), h3 = H(c.x - sz * .8, c.z + sx * .8); c.rol += (Math.atan2(h2 - h3, 1.6) - c.rol) * Math.min(1, dt * 8); } const near = D < this.nearD, L = near ? T.ms : T.lo, i = near ? T.n : T.nl; if (i >= T.cap) continue; near ? T.n++ : T.nl++;
      this.M.compose(this.V.set(c.x, c.y, c.z), this.Q.setFromEuler(this.E.set(c.pit, c.a, c.rol)), this.S); for (const m of L) m.setMatrixAt(i, this.M); L[0].setColorAt(i, this.Cc.set(c.col));
      if (c.k === 'poli') { if ((c.mode === 'chase' || c.mode === 'ctrl') && pf < 14) this.fl.setMatrixAt(pf++, this.M); if (c.wa && bf < 15) for (const s of [-1, 1]) { this.V.set(c.x + sz * s * 1.1, c.y + .15, c.z - sx * s * 1.1); this.M.compose(this.V, this.Q, this.S); this.bt.setMatrixAt(bf++, this.M); } }
    } this.mo.end(); this.gu.end();
    for (const k in this.T) { const T = this.T[k]; if (T.moto) continue; for (const [L, n] of [[T.ms, T.n], [T.lo, T.nl]]) { for (const m of L) { m.count = n; m.visible = n > 0; if (n) m.instanceMatrix.needsUpdate = true; } if (n && L[0].instanceColor) L[0].instanceColor.needsUpdate = true; } }
    this.fl.count = pf; this.fl.instanceMatrix.needsUpdate = true; this.bt.count = bf; this.bt.instanceMatrix.needsUpdate = true; this.fm.color.setScalar(bl ? 6 : 1.2); this.lm.color.setScalar(.9 + this.uni.n.value * 3.5);
  }
  /** Un coche aparcado que recibe un golpe pasa a ser un coche suelto. */
  loose(x, z, a, col) { if (this.cars.length > this.n + 14) return null; const c = this.make('coche', this.cars.length); c.x = x; c.z = z; c.a = a; c.y = this.c.h(x, z); c.col = col; c.mode = 'phys'; c.t = 0; this.cars.push(c); return c; }
}
