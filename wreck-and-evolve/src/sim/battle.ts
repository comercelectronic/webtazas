import { BAL } from '../config/balance';
import { OBJECTS } from '../config/objects';
import { angDiff, clamp, damp } from '../core/rng';
import type { Sim } from './sim';
import type { Obj, Stuck } from './types';

/** A computer-controlled junk monster. Same rules as the player: wear it, throw it, lose it. */
export interface Rival {
  id: number; name: string; vehicle: string; paint: number; x: number; y: number; z: number; vx: number; vz: number; heading: number; r: number; steer: number;
  hp: number; pile: Stuck[]; alive: boolean; kills: number; think: number; goal: { x: number; z: number } | null; prey: number; firing: number; fireT: number; cool: number; nerve: number; hitCd: number; flash: number; stuck: number; by: number;
}
export interface Storm { x: number; z: number; r: number; tx: number; tz: number; tr: number; sx: number; sz: number; sr: number; t: number; hold: number; shrink: number; phase: number; moving: boolean }
/** hold and shrink seconds, and the radius each ring closes to. */
const RINGS: [number, number, number][] = [[18, 14, 66], [14, 13, 44], [11, 12, 27], [8, 11, 14], [6, 12, 5]];
const NAMES = ['Kevin', 'Abuela', 'Tornillo', 'Lady Wrench', 'Don Clavo', 'Big Dave', 'Señor Cable', 'Mochi', 'Gertrude', 'Paco Turbo', 'Dr. Dent', 'Chispas', 'Bolt', 'La Jefa', 'Scrappy', 'Nacho', 'Uncle Rust', 'Pepinillo'];
const PAINT = [0xd8361e, 0x1e62d8, 0x24a848, 0xe8a010, 0x8a2ad0, 0xe04a90, 0x18a8b8, 0xe8e4dc, 0x28292e, 0xe86a18];
const RIDES = ['racer', 'kart', 'buggy', 'muscle', 'sofa'];

export class Battle {
  rivals: Rival[] = []; storm: Storm; place = 0; kills = 0; readonly total: number; private near: Obj[] = [];
  constructor(private sim: Sim, readonly skill: number, n = 9) {
    const rng = sim.rng, names = [...NAMES]; this.total = n + 1;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + rng.range(-0.2, 0.2), d = rng.range(48, 84);
      this.rivals.push({ id: i + 1, name: names.splice(Math.floor(rng.next() * names.length), 1)[0], vehicle: RIDES[i % RIDES.length], paint: PAINT[i % PAINT.length], x: Math.sin(a) * d, y: 0, z: Math.cos(a) * d, vx: 0, vz: 0, heading: a + Math.PI, r: sim.st.r, steer: 0, hp: 1, pile: [], alive: true, kills: 0, think: rng.range(0, 1), goal: null, prey: -1, firing: 0, fireT: 0, cool: rng.range(4, 9), nerve: rng.range(7, 15), hitCd: 0, flash: 0, stuck: 0, by: 0 });
    }
    this.storm = { x: 0, z: 0, r: 128, tx: 0, tz: 0, tr: 128, sx: 0, sz: 0, sr: 128, t: 0, hold: 0, shrink: 0, phase: -1, moving: false }; this.next();
  }
  get alive(): number { return this.rivals.filter((r) => r.alive).length + (this.sim.p.dead > 0 || this.sim.over ? 0 : 1); }
  outside(x: number, z: number): boolean { return Math.hypot(x - this.storm.x, z - this.storm.z) > this.storm.r; }

  private next(): void {
    const s = this.storm, q = RINGS[++s.phase]; if (!q) return; const rng = this.sim.rng, room = Math.max(0, Math.min(s.r, 92) - q[2]) * 0.7, a = rng.next() * 6.283, d = rng.next() * room;
    s.sx = s.x; s.sz = s.z; s.sr = s.r; s.tr = q[2]; s.tx = clamp(s.x + Math.sin(a) * d, -72, 72); s.tz = clamp(s.z + Math.cos(a) * d, -72, 72); s.t = 0; s.hold = q[0]; s.shrink = q[1]; s.moving = false;
  }

  step(dt: number): void {
    const s = this.storm, sim = this.sim, p = sim.p; s.t += dt;
    if (s.phase < RINGS.length && s.t > s.hold) { if (!s.moving) { s.moving = true; sim.emit({ t: 'storm', n: s.phase + 1 }); } const f = Math.min(1, (s.t - s.hold) / s.shrink); s.x = s.sx + (s.tx - s.sx) * f; s.z = s.sz + (s.tz - s.sz) * f; s.r = s.sr + (s.tr - s.sr) * f; if (f >= 1) this.next(); }
    const bite = 0.035 + s.phase * 0.016;
    if (p.dead <= 0 && this.outside(p.x, p.z)) { p.hp -= sim.st.maxHp * bite * dt; p.noHurt = 0; if (p.hp <= 0) this.lose('storm'); }
    for (const r of this.rivals) if (r.alive) this.drive(r, dt);
    for (const r of this.rivals) if (r.alive) {
      if (this.outside(r.x, r.z) && (r.hp -= bite * 1.3 * dt) <= 0) { this.down(r, r.hitCd > 0 ? r.by : -1); continue; }
      this.bump(r, dt);
    }
  }

  private drive(r: Rival, dt: number): void {
    const sim = this.sim, rng = sim.rng, p = sim.p, s = this.storm, bulk = 1 - r.pile.length * 0.007;
    r.r = damp(r.r, sim.st.r * (1 + r.pile.length * BAL.pile.reach), 3, dt); if (r.hitCd > 0) r.hitCd -= dt; if (r.flash > 0) r.flash -= dt; if (r.cool > 0) r.cool -= dt; for (const q of r.pile) q.t += dt;
    if ((r.think -= dt) <= 0) {
      r.think = rng.range(0.35, 0.8); const edge = Math.hypot(r.x - s.x, r.z - s.z), soon = s.moving || s.t > s.hold - 5;
      r.prey = -1; r.goal = null;
      // whoever is closest is the most interesting person in the world
      let bd = 46; for (const q of this.rivals) if (q !== r && q.alive) { const d = Math.hypot(q.x - r.x, q.z - r.z); if (d < bd) { bd = d; r.prey = q.id; } }
      const pd = Math.hypot(p.x - r.x, p.z - r.z), shy = sim.time < 26 - this.skill * 16; if (p.dead <= 0 && !shy && pd < 40 && pd < bd * (0.7 + this.skill * 1.2)) { bd = pd; r.prey = 0; }
      if (edge > s.r - 4 || (soon && Math.hypot(r.x - s.tx, r.z - s.tz) > s.tr * 0.85)) { const a = Math.atan2(r.x - s.tx, r.z - s.tz) + rng.range(-0.5, 0.5); r.goal = { x: s.tx + Math.sin(a) * s.tr * 0.5, z: s.tz + Math.cos(a) * s.tr * 0.5 }; }
      const t = this.spot(r.prey);
      if (t && r.pile.length >= r.nerve && r.cool <= 0 && bd < 34) { r.firing = r.pile.length; r.cool = rng.range(5, 10) - this.skill * 3.5; }
      if (!r.goal && t && (r.pile.length > r.nerve * 0.7 || s.phase > 2) && r.hp > 0.3) r.goal = { x: t.x, z: t.z };
      if (!r.goal) {
        let best = 1e9; for (const o of sim.near(r.x + rng.range(-9, 9), r.z + rng.range(-9, 9), 16, this.near)) { const d = OBJECTS[o.def]; if (d.tier > 2 || this.outside(o.x, o.z)) continue; const q = Math.hypot(o.x - r.x, o.z - r.z) + Math.abs(angDiff(r.heading, Math.atan2(o.x - r.x, o.z - r.z))) * 6; if (q < best) { best = q; r.goal = { x: o.x, z: o.z }; } }
        r.goal ??= { x: s.x + rng.range(-1, 1) * s.r * 0.6, z: s.z + rng.range(-1, 1) * s.r * 0.6 };
      }
    }
    const g = r.goal ?? s, da = angDiff(r.heading, Math.atan2(g.x - r.x, g.z - r.z)); r.steer = damp(r.steer, clamp(da * 2, -1, 1), 8, dt);
    r.heading += r.steer * 2.7 * bulk * dt; const top = sim.st.speed * (0.72 + this.skill * 0.18) * bulk * (Math.abs(da) > 1.1 ? 0.45 : 1);
    r.vx = damp(r.vx, Math.sin(r.heading) * top, 3.2, dt); r.vz = damp(r.vz, Math.cos(r.heading) * top, 3.2, dt);
    const A = BAL.arena - r.r; r.x = clamp(r.x + r.vx * dt, -A, A); r.z = clamp(r.z + r.vz * dt, -A, A);
    for (const o of sim.near(r.x, r.z, r.r, this.near)) {
      const d = OBJECTS[o.def]; if (d.tier <= 1 + Math.floor(r.pile.length / 9)) { const got = r.pile.length < BAL.pile.max * 0.7 && !r.firing; sim.take(o, got); if (got) r.pile.push(sim.piece(o, r.pile.length, r.r)); continue; }
      const m = r.r - sim.dist(o, r.x, r.z); if (m > 0) { const [nx, nz] = sim.normal; r.x += nx * m; r.z += nz * m; r.stuck += dt; if (r.stuck > 0.5) { r.stuck = 0; r.heading += r.id % 2 ? 1.3 : -1.3; r.think = 0.9; r.goal = { x: r.x + Math.sin(r.heading) * 14, z: r.z + Math.cos(r.heading) * 14 }; } }
    }
    if (r.firing > 0 && (r.fireT -= dt) <= 0) {
      const q = r.pile.pop(), t = this.spot(r.prey); r.firing--; r.fireT = 0.09; if (!q || !t) r.firing = 0;
      if (q && t) { const miss = 5.5 - this.skill * 3; sim.toss(q, r, { x: t.x + t.vx * 0.35 + rng.range(-miss, miss), z: t.z + t.vz * 0.35 + rng.range(-miss, miss) }, r.id); }
    }
  }
  private spot(id: number): { x: number; z: number; vx: number; vz: number } | null { if (id === 0) return this.sim.p.dead > 0 ? null : this.sim.p; const r = this.rivals[id - 1]; return r?.alive ? r : null; }

  /** Metal on metal. Whoever is going faster into the other one wins the argument. */
  private bump(r: Rival, _dt: number): void {
    const sim = this.sim, p = sim.p;
    if (p.dead <= 0 && p.y < 2) {
      const dx = r.x - p.x, dz = r.z - p.z, l = Math.hypot(dx, dz) || 1, m = r.r + p.r - l;
      if (m > 0) {
        const nx = dx / l, nz = dz / l, mine = p.vx * nx + p.vz * nz, his = -(r.vx * nx + r.vz * nz); r.x += nx * m * 0.6; r.z += nz * m * 0.6; p.x -= nx * m * 0.4; p.z -= nz * m * 0.4;
        if (r.hitCd <= 0 && mine + his > 8) { if (mine > his * 0.9) this.wound(r, sim.hitDamage() * 1.8, 0); if (his > mine * 1.1) this.sting(0.07 + this.skill * 0.08 + r.pile.length * 0.002, r.x, r.z, r.id); const k = (mine + his) * 0.7; r.vx += nx * k; r.vz += nz * k; p.vx -= nx * k * 0.6; p.vz -= nz * k * 0.6; r.hitCd = 0.5; sim.emit({ t: 'clash', x: (r.x + p.x) / 2, z: (r.z + p.z) / 2, v: mine + his }); }
      }
    }
    for (const q of this.rivals) if (q.id > r.id && q.alive) { const dx = q.x - r.x, dz = q.z - r.z, l = Math.hypot(dx, dz) || 1, m = q.r + r.r - l; if (m > 0) { const nx = dx / l, nz = dz / l; r.x -= nx * m * 0.5; r.z -= nz * m * 0.5; q.x += nx * m * 0.5; q.z += nz * m * 0.5; if (r.hitCd <= 0) { r.hitCd = 0.6; r.by = q.id; q.by = r.id; r.hp -= 0.03; q.hp -= 0.03; if (r.hp <= 0) this.down(r, q.id); if (q.hp <= 0) this.down(q, r.id); } } }
  }

  /** The player did this. */
  hit(x: number, z: number, R: number, dmg: number): void { for (const r of this.rivals) if (r.alive && Math.hypot(r.x - x, r.z - z) < R + r.r) this.wound(r, dmg, 0, x, z); }
  private wound(r: Rival, dmg: number, by: number, x = this.sim.p.x, z = this.sim.p.z): void {
    const f = Math.min(0.5, dmg / (this.sim.st.power * (16 + this.skill * 30))) * (1 - Math.min(0.35, r.pile.length * 0.015)); r.hp -= f; r.by = by; r.flash = 0.18; r.hitCd = Math.max(r.hitCd, 0.12); const dx = r.x - x, dz = r.z - z, l = Math.hypot(dx, dz) || 1; r.vx += (dx / l) * 9; r.vz += (dz / l) * 9; if (r.pile.length && this.sim.rng.next() < 0.4) r.pile.pop();
    if (r.prey !== 0 && this.sim.rng.next() < 0.5) { r.prey = 0; r.think = 0.6; } this.sim.emit({ t: 'dmg', x: r.x, y: 3, z: r.z, v: Math.round(f * 200), big: f > 0.09 }); if (r.hp <= 0) this.down(r, by);
  }
  /** Somebody threw furniture. */
  blast(x: number, z: number, R: number, by: number, tier: number): void {
    const f = 0.035 + tier * 0.012 + this.skill * 0.055, p = this.sim.p; if (p.dead <= 0 && p.y < 4 && Math.hypot(p.x - x, p.z - z) < R + p.r * 0.7) this.sting(f, x, z, by);
    for (const r of this.rivals) if (r.alive && r.id !== by && Math.hypot(r.x - x, r.z - z) < R + r.r) { r.hp -= 0.035 + tier * 0.01; r.by = by; r.flash = 0.15; if (r.pile.length && this.sim.rng.next() < 0.3) r.pile.pop(); if (r.hp <= 0) this.down(r, by); }
  }
  private lastBy = 0;
  private sting(f: number, x: number, z: number, by: number): void { this.lastBy = by; this.sim.sting(f, x, z); if (this.sim.p.hp <= 0) this.lose(this.rivals[by - 1]?.name ?? ''); }
  lose(by: string): void { if (this.place) return; this.place = this.alive; const k = this.rivals[this.lastBy - 1]; if (k && by !== 'storm') k.kills++; this.sim.fall(by); }

  private down(r: Rival, by: number): void {
    if (!r.alive) return; const left = this.alive - 1; r.alive = false; const sim = this.sim, k = by > 0 ? this.rivals[by - 1] : null; if (k) { k.kills++; k.hp = Math.min(1, k.hp + 0.25); }
    if (by === 0) { this.kills++; sim.loot(r.pile, r.x, r.z); }
    sim.emit({ t: 'elim', x: r.x, z: r.z, k: `${by === 0 ? '@' : k ? k.name : '~'}|${r.name}`, n: left, big: by === 0, v: r.id });
    if (left <= 1 && !this.place && sim.p.dead <= 0) { this.place = 1; sim.crown(); }
  }
}
