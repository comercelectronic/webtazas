import { Battle, type Rival } from './battle';
import { BAL, powerAt, sizeAt, UPGRADES, worldEnd, xpNeed, MAX_LEVEL, type UpgradeId } from '../config/balance';
import { OBJECTS } from '../config/objects';
import { ABILITIES, bestVehicleAt, vehicleById, type VehicleDef } from '../config/vehicles';
import { BOSSES, ENEMIES, enemyDef, WORLDS, type EnemyId, type Objective } from '../config/worlds';
import { angDiff, clamp, damp, lerp, Rng } from '../core/rng';
import type { Boss, Enemy, Ev, Input, Mods, Obj, Pickup, Profile, RunConfig, RunStats, Shot, Zone, Junk, Stuck } from './types';
import { generate, ROAD_HALF, ROADS } from './worldgen';

const CELL = 12;
const MAX_REACH = 9; // widest half-extent in the catalogue, with margin
const PICKUPS = 140;

export interface Stats { speed: number; accel: number; turn: number; grip: number; power: number; maxHp: number; cargo: number; magnet: number; coinMul: number; regen: number; turbo: number; cd: number; dur: number; r: number }

/**
 * The whole game without a single pixel: no DOM, no Three.js, no clocks.
 * The view interpolates it, the tests play it at a thousand times the speed.
 */
export class Sim {
  readonly world; readonly mods: Mods; readonly rng: Rng;
  objs: Obj[]; zones: Zone[]; pickups: Pickup[] = []; enemies: Enemy[] = []; shots: Shot[] = []; boss: Boss | null = null;
  goat: { x: number; z: number; happy: number };
  veh!: VehicleDef; st!: Stats;
  p = {
    x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, heading: 0, steer: 0, ground: true, air: 0, hp: 100, energy: 100, turbo: false, invuln: 0, noHurt: 0,
    drift: 0, boost: 0, r: 1, dead: 0, stuck: 0, jumps: 0,
  };
  ab = { on: false, left: 0, cd: 0, tick: 0 };
  cargo = 0;
  /** Everything you broke and are now wearing. */
  pile: Stuck[] = []; junk: Junk[] = []; private firing = 0; private fireT = 0; private fireMul = 1;
  combo = 0; comboT = 0; mult = 1;
  events: Ev[] = [];
  time = 0; over = false; won = false;
  objective = 0; objCount = 0; bossDone = false;
  wave = 0; waveT = 0;
  stats: RunStats = { time: 0, score: 0, smashed: 0, coins: 0, bestCombo: 0, enemies: 0, bosses: 0, sells: 0, secrets: 0, byObj: {}, mech: 0, airtime: 0, deaths: 0, levels: 0, topSpeed: 0, tier4: 0, bestPile: 0 };
  revived = false;
  /** Driving assist, from the settings menu. */
  assist = true;
  private grid: Obj[][] = [];
  private gn = Math.ceil((BAL.arena * 2) / CELL) + 2;
  private delayed: { t: number; x: number; z: number; R: number; dmg: number; big: boolean; depth: number }[] = [];
  private spawnT = 9; private eid = 1; private last: Input = { steer: 0, throttle: 0, turbo: false, ability: false, recover: false };
  private eruptT = 14; private booted = false; private chainDepth = 0; private cause: 'hit' | 'chain' = 'hit';

  constructor(readonly cfg: RunConfig, readonly prof: Profile) {
    this.world = WORLDS[cfg.world];
    this.mods = cfg.mods ?? {};
    this.rng = new Rng(cfg.seed ^ 0x5eed);
    const g = generate(cfg);
    this.objs = g.objs; this.zones = g.zones; this.goat = { ...g.goat, happy: 0 };
    for (let i = 0; i < this.gn * this.gn; i++) this.grid.push([]);
    for (const o of this.objs) { this.revive(o); }
    for (let i = 0; i < PICKUPS; i++) this.pickups.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, value: 0, t: 0, kind: 'coin', on: false, id: -1 });
    this.pickups.push(...g.secrets);
    this.objective = cfg.objective ?? 0;
    this.bossDone = !!cfg.cleared;
    this.refresh();
    this.p.hp = this.st.maxHp;
    if (cfg.mode === 'survival') this.waveT = 2.5;
    if (cfg.mode === 'battle') { this.battle = new Battle(this, cfg.skill ?? 0.3); this.p.heading = this.rng.range(0, 6.28); }
  }

  // ───────────────────────────── stats
  get value(): number { return BAL.worldValue[this.cfg.world]; }
  get objectives(): Objective[] { return this.world.objectives; }
  get basePower(): number { return powerAt(BAL.worldStart[this.cfg.world]); }
  get size(): number { return this.p.r / BAL.player.baseRadius; }
  /** Bulk is power, and bulk is slow. */
  get pileMul(): number { return 1 + this.pile.length * BAL.pile.power; }
  get giant(): boolean { return this.ab.on && (this.veh.ability === 'giant' || this.veh.ability === 'worldbreak'); }
  get maxSpeed(): number { return this.st.speed * (this.ab.on && this.veh.ability === 'caffeine' ? 1.6 : 1) * (this.mods.fast ? 1.35 : 1) * (1 - this.pile.length * BAL.pile.slow); }

  refresh(): void {
    const v = (this.veh = vehicleById(this.prof.vehicle));
    const u = (id: UpgradeId): number => 1 + this.prof.upgrades[id] * UPGRADES.find((x) => x.id === id)!.per;
    const size = sizeAt(this.prof.level, this.cfg.world) * v.size;
    this.st = {
      speed: v.speed * u('engine') * (0.8 + 0.2 * size),
      accel: v.accel * u('engine') * u('wheels') * (0.8 + 0.2 * size),
      turn: v.turn * (1 + (u('wheels') - 1) * 0.4),
      grip: v.grip * u('wheels'),
      power: powerAt(this.prof.level) * v.impact * u('impact'),
      maxHp: BAL.player.baseHp * v.res * u('armor'),
      cargo: Math.round(BAL.cargo.base * v.cargo * u('cargo')),
      magnet: BAL.magnetBase * u('magnet') + size * 1.2,
      coinMul: u('coins') * (1 + this.prof.prestige * BAL.prestige.coinBonus) * (this.mods.coins ? 2 : 1),
      regen: BAL.player.energyRegen * u('energy'),
      turbo: BAL.player.turboSpeed * (1 + (u('turbo') - 1) * 0.35),
      cd: 1 / u('ability'),
      dur: u('ability'),
      r: BAL.player.baseRadius * size,
    };
  }

  emit(e: Ev): void { if (this.events.length < 400) this.events.push(e); }
  drain(): Ev[] { const e = this.events; this.events = []; return e; }

  // ───────────────────────────── spatial hash
  private cellAt(x: number, z: number): number {
    const i = clamp(Math.floor((x + BAL.arena) / CELL) + 1, 0, this.gn - 1), j = clamp(Math.floor((z + BAL.arena) / CELL) + 1, 0, this.gn - 1);
    return i * this.gn + j;
  }
  private place(o: Obj): void {
    const c = this.cellAt(o.x, o.z);
    if (c === o.cell) return;
    this.unplace(o); o.cell = c; this.grid[c].push(o);
  }
  private unplace(o: Obj): void {
    if (o.cell < 0) return;
    const l = this.grid[o.cell], i = l.indexOf(o);
    if (i >= 0) { l[i] = l[l.length - 1]; l.pop(); }
    o.cell = -1;
  }
  /** Standing objects near a point. */
  near(x: number, z: number, r: number, out: Obj[] = []): Obj[] {
    out.length = 0;
    const R = r + MAX_REACH;
    const i0 = clamp(Math.floor((x - R + BAL.arena) / CELL) + 1, 0, this.gn - 1), i1 = clamp(Math.floor((x + R + BAL.arena) / CELL) + 1, 0, this.gn - 1);
    const j0 = clamp(Math.floor((z - R + BAL.arena) / CELL) + 1, 0, this.gn - 1), j1 = clamp(Math.floor((z + R + BAL.arena) / CELL) + 1, 0, this.gn - 1);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (const o of this.grid[i * this.gn + j]) if (this.dist(o, x, z) < r) out.push(o);
    return out;
  }
  /** Distance from a point to the footprint of an object; the contact normal is left in nx, nz. */
  private nx = 0; private nz = 0;
  dist(o: Obj, x: number, z: number): number {
    const d = OBJECTS[o.def], cs = Math.cos(o.rot), sn = Math.sin(o.rot), ex = x - o.x, ez = z - o.z;
    const lx = ex * cs - ez * sn, lz = ex * sn + ez * cs;
    const hx = d.hx * o.sc, hz = d.hz * o.sc;
    const qx = clamp(lx, -hx, hx), qz = clamp(lz, -hz, hz);
    let ax = lx - qx, az = lz - qz, len = Math.hypot(ax, az);
    if (len < 1e-5) { // inside: leave through the nearest side
      const px = hx - Math.abs(lx), pz = hz - Math.abs(lz);
      if (px < pz) { ax = Math.sign(lx) || 1; az = 0; len = -px; } else { ax = 0; az = Math.sign(lz) || 1; len = -pz; }
    } else { ax /= len; az /= len; }
    this.nx = ax * cs + az * sn; this.nz = -ax * sn + az * cs;
    return len;
  }

  private revive(o: Obj): void {
    const d = OBJECTS[o.def];
    o.maxHp = o.hp = this.basePower * BAL.tierHp[d.tier] * o.sc;
    o.state = 'up'; o.t = 0; o.y = 0; o.shake = 0; o.cd = 0;
    this.place(o);
  }
  /** Can the player break this in one full-speed hit? Drives the scared / bored eyes. */
  scared(o: Obj): boolean { return o.hp <= this.hitDamage(1.05); }

  // ───────────────────────────── damage
  hitDamage(ratio?: number): number {
    const p = this.p, a = this.ab.on ? this.veh.ability : '';
    const s = ratio ?? Math.hypot(p.vx, p.vz) / this.st.speed;
    let d = this.st.power * this.pileMul * (0.35 + 0.8 * Math.min(1.4, s));
    if (p.turbo) d *= BAL.player.turboPower;
    if (a === 'dash') d *= 2.2;
    if (a === 'giant') d *= 2.6;
    if (a === 'worldbreak') d *= 3.4;
    if (a === 'shield') d *= 1.4;
    if (this.mods.giant) d *= 2.5;
    return d;
  }

  radial(x: number, z: number, R: number, dmg: number, opts: { ground?: boolean; cause?: 'hit' | 'chain'; depth?: number; skip?: Obj } = {}): number {
    let n = 0;
    const list = this.near(x, z, R, []);
    const prevCause = this.cause, prevDepth = this.chainDepth;
    this.cause = opts.cause ?? 'hit'; this.chainDepth = opts.depth ?? 0;
    for (const o of list) if (o !== opts.skip && o.state === 'up') if (this.damage(o, dmg, o.x - x, o.z - z)) n++;
    for (const e of [...this.enemies]) if (Math.hypot(e.x - x, e.z - z) < R + e.def.r && (!opts.ground || e.y < 3)) this.hitEnemy(e, dmg, e.x - x, e.z - z);
    this.battle?.hit(x, z, R, dmg);
    if (this.boss && Math.hypot(this.boss.x - x, this.boss.z - z) < R + this.boss.r) this.hitBoss(dmg * 0.6);
    this.cause = prevCause; this.chainDepth = prevDepth;
    return n;
  }

  /** Returns true when the object gave up. */
  damage(o: Obj, dmg: number, dx: number, dz: number): boolean {
    if (o.state !== 'up') return false;
    if (dmg >= o.hp * 0.999) { this.smash(o, dx, dz); return true; }
    o.hp -= dmg; o.shake = 1;
    return false;
  }

  private smash(o: Obj, dx: number, dz: number): void {
    const d = OBJECTS[o.def], l = Math.hypot(dx, dz) || 1, p = this.p;
    this.unplace(o);
    const boomy = this.mods.boomy && d.tier <= 2 && d.kind !== 'boom' && this.rng.next() < 0.3;
    const kind = boomy ? 'boom' : d.kind;
    o.state = kind === 'boom' ? 'shatter' : kind;
    o.t = 0; o.dx = dx / l; o.dz = dz / l;
    const sp = Math.min(38, Math.hypot(p.vx, p.vz));
    if (o.state === 'punt') { o.vy = 9 + sp * 0.22 + this.rng.next() * 5; o.dx *= sp * 0.9 + 6; o.dz *= sp * 0.9 + 6; o.spin = this.rng.range(6, 16) * (this.rng.next() < 0.5 ? -1 : 1); }
    const stuck = this.stick(o, kind); if (stuck) o.state = 'shatter';
    const depth = this.chainDepth;
    if (kind === 'boom') this.delayed.push({ t: 0.09, x: o.x, z: o.z, R: 5 + d.h * 0.45, dmg: Math.max(this.st.power * 1.3, o.maxHp * 0.7), big: d.tier >= 3, depth: depth + 1 });
    if (kind === 'topple' && depth < 6) {
      const len = d.h * o.sc, steps = Math.max(1, Math.round(len / 4));
      for (let i = 1; i <= steps; i++) {
        const f = (i / steps) * len;
        this.delayed.push({ t: 0.5, x: o.x + o.dx * f, z: o.z + o.dz * f, R: 1.2 + d.hx * 0.5, dmg: Math.max(this.st.power * 0.9, o.maxHp * 0.55), big: false, depth: depth + 1 });
      }
      this.emit({ t: 'topple', x: o.x, z: o.z, o });
    }

    // rewards
    this.addCombo();
    const base = this.value * BAL.tierReward[d.tier];
    const st = this.stats;
    st.smashed++; st.byObj[d.id] = (st.byObj[d.id] ?? 0) + 1; if (d.tier >= 4) st.tier4++;
    st.score += Math.round(10 * BAL.tierReward[d.tier] * this.mult);
    if (this.cause === 'chain') { if (this.world.mech === 'domino' || this.world.mech === 'conveyor') { st.mech++; this.progress('mech'); } }
    const rm = this.ab.on && this.veh.ability === 'multi' ? 2 : 1;
    this.spill(o.x, o.z, base * this.mult * this.st.coinMul * BAL.coinShare * (d.id === 'piggy' ? 5 : 1) * rm, 1 + d.tier * 2 + (d.id === 'piggy' ? 8 : 0), d.h * 0.4);
    if (d.tier >= 2 && p.hp < this.st.maxHp * 0.6 && this.rng.next() < 0.3) this.spawnPickup(o.x, 1.5, o.z, 0.15, 'heart');
    const before = this.cargo;
    this.cargo = Math.min(this.st.cargo, this.cargo + BAL.tierReward[d.tier]);
    if (before < this.st.cargo && this.cargo >= this.st.cargo) this.emit({ t: 'cargoFull' });
    p.energy = Math.min(BAL.player.energyMax, p.energy + BAL.player.energyPerSmash + d.tier);
    this.emit({ t: 'smash', x: o.x, y: d.h * 0.5, z: o.z, o, v: base * this.mult, k: d.id, big: d.tier >= 3, n: stuck ? 1 : 0 });
    this.progress('smash', d.id, d.tier);
    this.addXp(base * this.mult * rm);
  }

  /** The whole joke: what you break, you become. */
  private stick(o: Obj, kind: string): boolean {
    const d = OBJECTS[o.def], p = this.p, i = this.pile.length;
    if (kind === 'boom' || this.firing || p.dead > 0 || i >= BAL.pile.max || this.cargo >= this.st.cargo || d.tier > ((kind === 'topple' || kind === 'collapse') ? 2 : 4)) return false;
    if (Math.hypot(o.x - p.x, o.z - p.z) > p.r * 3.4 + Math.max(d.hx, d.hz) * o.sc) return false;
    this.pile.push(this.piece(o, i, p.r));
    this.stats.bestPile = Math.max(this.stats.bestPile, this.pile.length); this.emit({ t: 'stick', n: this.pile.length, k: d.id });
    return true;
  }
  piece(o: { def: number; sc: number }, i: number, r: number): Stuck {
    const d = OBJECTS[o.def], a = i * 2.39996, y = 0.12 + 0.88 * ((i * 0.618) % 1), q = Math.sqrt(1 - y * y), ext = Math.max(d.hx, d.hz, d.h / 2) * o.sc, k = Math.min(1.25, (0.8 + d.tier * 0.14) * r / ext);
    return { def: o.def, dx: Math.sin(a) * q, dy: y, dz: Math.cos(a) * q, shell: 0.1 + 0.26 * Math.cbrt(i), rx: this.rng.range(-1.2, 1.2), ry: this.rng.range(0, 6.28), rz: this.rng.range(-1.2, 1.2), s: (o.sc * k) / r, t: 0 };
  }
  // ───────────────────────────── battle royale, but with furniture
  battle: Battle | null = null;
  get normal(): [number, number] { return [this.nx, this.nz]; }
  /** A rival drove through this one. */
  take(o: Obj, quiet: boolean): void { this.unplace(o); o.state = quiet ? 'shatter' : 'punt'; o.t = 0; o.vy = 9; o.dx = this.rng.range(-8, 8); o.dz = this.rng.range(-8, 8); o.spin = 9; }
  toss(s: Stuck, from: { x: number; z: number; r: number }, to: { x: number; z: number }, by: number): void { const x = from.x + s.dx * from.r, z = from.z + s.dz * from.r; this.junk.push({ def: s.def, sx: x, sy: from.r * (1 + s.dy), sz: z, x: to.x, z: to.z, t: 0, T: clamp(Math.hypot(to.x - x, to.z - z) / 38, 0.3, 1.1), s: s.s * from.r, dmg: this.st.power * 0.8, spin: 12, by }); this.emit({ t: 'fire', x, z, n: 20, k: '' }); }
  /** Takes a share of maximum health, knocks a piece off. */
  sting(f: number, x: number, z: number): void { const p = this.p; if (p.dead > 0 || p.invuln > 0) return; p.hp -= this.st.maxHp * f * (this.giant ? 0.4 : 1); p.noHurt = 0; p.invuln = 0.07; this.shed(1); this.emit({ t: 'hurt', x, z, v: f * 100 }); }
  loot(pile: Stuck[], x: number, z: number): void {
    const p = this.p; for (const s of pile) if (this.pile.length < BAL.pile.max) this.pile.push(this.piece({ def: s.def, sc: 1 }, this.pile.length, p.r)); this.stats.bestPile = Math.max(this.stats.bestPile, this.pile.length); this.stats.enemies++;
    p.hp = Math.min(this.st.maxHp, p.hp + this.st.maxHp * 0.3); p.energy = 100; this.addCombo(); this.stats.score += 500; this.spill(x, z, this.value * 60 * this.st.coinMul, 12, 2); this.addXp(this.value * 30); this.progress('enemy');
  }
  fall(by: string): void { this.wreck(); this.emit({ t: 'crown', n: this.battle!.place, k: by }); this.prize(); this.finish(false); }
  crown(): void { this.p.invuln = 99; this.emit({ t: 'crown', n: 1 }); this.prize(); this.finish(true); }
  private prize(): void { const b = this.battle!, f = 1 - (b.place - 1) / (b.total - 1); this.stats.score += Math.round(2000 * f * f + (b.place === 1 ? 1500 : 0)); this.gain(this.value * (40 + 220 * f * f + (b.place === 1 ? 200 : 0)) * this.st.coinMul); }

  /** Everything, at once, in one direction. */
  private launch(): void { this.firing = this.pile.length; this.fireT = 0; this.fireMul = this.pileMul; this.p.invuln = Math.max(this.p.invuln, 0.5); this.emit({ t: 'launch', x: this.p.x, z: this.p.z, n: this.pile.length }); }
  private junkTick(dt: number): void {
    const p = this.p; for (const s of this.pile) s.t += dt;
    if (this.firing > 0 && (this.fireT -= dt) <= 0) {
      const s = this.pile.pop(); this.firing--; this.fireT = Math.max(0.03, 1.1 / (this.firing + 14));
      if (!s) this.firing = 0; else {
        this.cargo *= this.pile.length / (this.pile.length + 1);
        const aim = this.mark(), R = p.r, x = p.x + s.dx * R, z = p.z + s.dz * R, T = clamp(Math.hypot(aim.x - x, aim.z - z) / 52, 0.18, 0.9);
        this.junk.push({ def: s.def, sx: x, sy: p.y + R * (1 + s.dy), sz: z, x: aim.x, z: aim.z, t: 0, T, s: s.s * R, dmg: this.st.power * 1.5 * this.fireMul, spin: this.rng.range(8, 18), by: 0 });
        p.vx -= Math.sin(p.heading) * 0.5; p.vz -= Math.cos(p.heading) * 0.5; this.emit({ t: 'fire', x, z, n: this.firing, k: OBJECTS[s.def].id });
      }
    }
    for (let i = this.junk.length - 1; i >= 0; i--) {
      const j = this.junk[i]; if ((j.t += dt) < j.T) continue;
      this.junk.splice(i, 1); const d = OBJECTS[j.def], R = 1.8 + d.tier * 0.5 + this.p.r * 0.45;
      this.emit({ t: 'junk', x: j.x, z: j.z, n: j.def, r: R }); if (j.by) this.battle?.blast(j.x, j.z, R, j.by, d.tier); else this.radial(j.x, j.z, R, j.dmg, { cause: 'chain', depth: 1 });
    }
  }
  private aimed: Obj[] = [];
  private mark(): { x: number; z: number } {
    const p = this.p, reach = 34 + p.r * 3, ahead = (x: number, z: number): number => { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz) || 1; return l > reach ? -1 : (dx * Math.sin(p.heading) + dz * Math.cos(p.heading)) / l; };
    if (this.battle) { let b: Rival | null = null, bd = 1e9; for (const r of this.battle.rivals) if (r.alive && ahead(r.x, r.z) > 0.15) { const q = Math.hypot(r.x - p.x, r.z - p.z); if (q < bd) { bd = q; b = r; } } if (b && this.rng.next() < 0.75) return { x: b.x + b.vx * 0.3 + this.rng.range(-2.5, 2.5), z: b.z + b.vz * 0.3 + this.rng.range(-2.5, 2.5) }; }
    if (this.boss && ahead(this.boss.x, this.boss.z) > -0.2 && this.rng.next() < 0.7) return { x: this.boss.x, z: this.boss.z };
    for (const e of this.enemies) if (ahead(e.x, e.z) > 0.2 && this.rng.next() < 0.5) return { x: e.x + e.vx * 0.3, z: e.z + e.vz * 0.3 };
    const fx = p.x + Math.sin(p.heading) * reach * 0.55, fz = p.z + Math.cos(p.heading) * reach * 0.55, l = this.near(fx, fz, reach * 0.55, this.aimed).filter((o) => ahead(o.x, o.z) > 0.45);
    if (l.length) { const o = l[Math.floor(this.rng.next() * l.length)]; return { x: o.x, z: o.z }; }
    const a = p.heading + this.rng.range(-0.6, 0.6), q = this.rng.range(10, reach); return { x: p.x + Math.sin(a) * q, z: p.z + Math.cos(a) * q };
  }
  private shed(n: number): void { n = Math.min(n, this.pile.length); if (!n) return; this.cargo *= 1 - n / this.pile.length; this.pile.length -= n; this.firing = Math.min(this.firing, this.pile.length); this.emit({ t: 'drop', n, x: this.p.x, z: this.p.z }); }

  private addCombo(): void {
    this.combo++; this.comboT = BAL.combo.window;
    this.stats.bestCombo = Math.max(this.stats.bestCombo, this.combo);
    for (const s of BAL.combo.steps) if (this.combo === s.at) { this.mult = s.mult; this.emit({ t: 'combo', n: this.combo, v: s.mult, k: s.key }); }
    this.progress('combo');
  }

  private spill(x: number, z: number, total: number, count: number, y = 1): void {
    const n = Math.min(12, count);
    for (let i = 0; i < n; i++) if (!this.spawnPickup(x, y + 0.6, z, total / n, 'coin')) this.gain((total / n));
  }
  private spawnPickup(x: number, y: number, z: number, value: number, kind: Pickup['kind']): boolean {
    for (let i = 0; i < PICKUPS; i++) {
      const c = this.pickups[i];
      if (c.on) continue;
      const a = this.rng.next() * 6.283, s = this.rng.range(2, 8);
      c.on = true; c.x = x; c.y = y; c.z = z; c.vx = Math.sin(a) * s; c.vz = Math.cos(a) * s; c.vy = this.rng.range(7, 13); c.value = value; c.t = 0; c.kind = kind; c.id = -1;
      return true;
    }
    return false;
  }
  private frac = 0;
  gain(v: number): void {
    this.frac += v; const n = Math.floor(this.frac); this.frac -= n;
    this.prof.coins += n; this.stats.coins += n;
  }

  addXp(v: number): void {
    const p = this.prof;
    if (p.level >= MAX_LEVEL) return;
    p.xp += v;
    while (p.level < MAX_LEVEL && p.xp >= xpNeed(p.level)) {
      p.xp -= xpNeed(p.level); p.level++; this.stats.levels++;
      const best = bestVehicleAt(p.level);
      const evo = best.level === p.level;
      if (evo) p.vehicle = best.id;
      this.refresh();
      this.p.hp = this.st.maxHp; this.p.energy = BAL.player.energyMax;
      this.emit({ t: 'level', n: p.level, x: this.p.x, z: this.p.z });
      if (evo) { this.ab = { on: false, left: 0, cd: 0, tick: 0 }; this.emit({ t: 'evolve', k: best.id, n: p.level }); }
      this.progress('level');
    }
    if (p.level >= MAX_LEVEL) p.xp = 0;
  }

  buy(id: UpgradeId, cost: number, max: number): boolean {
    if (this.prof.upgrades[id] >= max || this.prof.coins < cost) return false;
    this.prof.coins -= cost; this.prof.upgrades[id]++;
    const f = this.p.hp / this.st.maxHp;
    this.refresh(); this.p.hp = this.st.maxHp * f;
    return true;
  }

  // ───────────────────────────── objectives
  get current(): Objective | null { return this.cfg.mode === 'campaign' && !this.bossDone && this.objective < this.objectives.length ? this.objectives[this.objective] : null; }
  private progress(ev: 'smash' | 'combo' | 'sell' | 'enemy' | 'mech' | 'level', id = '', tier = 0): void {
    const o = this.current;
    if (!o) return;
    let done = false;
    if (ev === 'smash') {
      if (o.t === 'any' || (o.t === 'smash' && o.id === id) || (o.t === 'tier' && tier >= o.tier)) this.objCount++;
      else return;
      done = this.objCount >= o.n;
    } else if (o.t === ev) {
      if (ev === 'combo') this.objCount = Math.max(this.objCount, this.combo);
      else if (ev === 'level') this.objCount = this.prof.level;
      else this.objCount++;
      done = this.objCount >= o.n;
    }
    if (done) this.nextObjective();
  }
  private nextObjective(): void {
    const n = this.objective++;
    this.objCount = 0;
    const reward = this.value * 40 * (n + 1);
    this.gain(reward);
    this.emit({ t: 'objective', n: this.objective, v: reward });
    const o = this.current;
    if (!o) { this.spawnBoss(); return; }
    if (o.t === 'level') { this.objCount = this.prof.level; if (this.objCount >= o.n) this.nextObjective(); }
  }

  // ───────────────────────────── step
  step(dt: number, inp: Input): void {
    if (this.over) return;
    this.time += dt; this.stats.time += dt;
    const p = this.p;
    if (this.comboT > 0 && (this.comboT -= dt) <= 0) { if (this.combo >= 3) this.emit({ t: 'comboEnd', n: this.combo }); this.combo = 0; this.mult = 1; }
    if (p.dead > 0) {
      if ((p.dead -= dt) <= 0) this.respawn();
    } else {
      this.drive(dt, inp);
      if (inp.ability && !this.last.ability) { if (this.pile.length >= BAL.pile.min && !this.firing) this.launch(); this.activate(); }
      this.abilityTick(dt);
      this.collide(dt);
      this.zonesTick(dt);
    }
    this.last = { ...inp };
    this.mobs(dt);
    this.dying(dt);
    this.pickupTick(dt);
    this.enemyTick(dt);
    if (this.boss) this.bossTick(dt);
    this.shotTick(dt);
    this.junkTick(dt);
    if (this.battle && !this.over) this.battle.step(dt);
    for (let i = this.delayed.length - 1; i >= 0; i--) {
      const d = this.delayed[i];
      if ((d.t -= dt) > 0) continue;
      this.delayed.splice(i, 1);
      if (d.R > 4.5) this.emit({ t: 'boom', x: d.x, z: d.z, r: d.R, big: d.big });
      this.radial(d.x, d.z, d.R, d.dmg, { cause: 'chain', depth: d.depth });
    }
    if (this.goat.happy > 0) this.goat.happy -= dt;
    this.director(dt);
    const left = this.cfg.time;
    if (left && this.time >= left) this.finish(true);
  }

  private finish(won: boolean): void { if (this.over) return; this.over = true; this.won = won; this.emit({ t: 'end', n: won ? 1 : 0 }); }

  private groundAt(x: number, z: number): { h: number; slope: number } {
    let h = 0, slope = 0;
    for (const q of this.zones) if (q.t === 'ramp') {
      const s = Math.sin(q.dir), c = Math.cos(q.dir), u = (x - q.x) * s + (z - q.z) * c, v = (x - q.x) * c - (z - q.z) * s;
      if (Math.abs(u) < q.hl && Math.abs(v) < q.hw + 0.4) {
        const f = (q.h * (u + q.hl)) / (2 * q.hl);
        if (f > h) { h = f; slope = (q.h / (2 * q.hl)) * (Math.sin(this.p.heading) * s + Math.cos(this.p.heading) * c); }
      }
    }
    return { h, slope };
  }

  private drive(dt: number, inp: Input): void {
    const p = this.p, st = this.st, a = this.ab.on ? this.veh.ability : '';
    p.r = damp(p.r, st.r * (1 + this.pile.length * BAL.pile.reach) * (this.giant ? 1.75 : 1) * (this.mods.giant ? 1.7 : 1), 7, dt);
    p.steer = damp(p.steer, clamp(inp.steer, -1, 1), 11, dt);
    const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
    let f = p.vx * fx + p.vz * fz, lat = p.vx * fz - p.vz * fx;

    const wantTurbo = inp.turbo && inp.throttle >= 0 && Math.abs(f) > 2;
    const free = a === 'caffeine';
    if (wantTurbo && (free || p.energy > (p.turbo ? 0 : 12))) { p.turbo = true; if (!free) p.energy = Math.max(0, p.energy - BAL.player.turboDrain * dt); if (p.energy <= 0 && !free) p.turbo = false; } else p.turbo = false;
    if (!p.turbo) p.energy = Math.min(BAL.player.energyMax, p.energy + st.regen * dt);

    if (p.boost > 0) p.boost -= dt;
    let top = this.maxSpeed * (p.turbo ? st.turbo : 1) * (p.boost > 0 ? 1.7 : 1);
    top *= 1 - 0.3 * p.steer * p.steer * (this.assist ? 1 : 0.4); // easing off in corners: orbiting a gnome forever is not fun
    if (a === 'dash') top *= 2;
    if (a === 'thrusters') top *= 1.5;
    const thr = a === 'dash' || a === 'thrusters' ? 1 : p.boost > 0 ? Math.max(inp.throttle, 0.6) : inp.throttle;
    const target = thr >= 0 ? top * thr : top * 0.5 * thr;
    const acc = st.accel * (p.turbo || p.boost > 0 ? 2.2 : 1) * (a === 'dash' ? 6 : 1) * (Math.sign(target) !== Math.sign(f) && Math.abs(target) > 1 ? 2.4 : 1) * (p.ground ? 1 : 0.45);
    if (Math.abs(target) < 0.5) f = damp(f, 0, p.ground ? 1.5 : 0.2, dt);
    else f += clamp(target - f, -acc * dt * 1.3, acc * dt);

    const icy = (this.world.mech === 'ice' || this.mods.ice) && p.ground;
    const grip = st.grip * (icy ? 0.16 : 1) * (p.ground ? 1 : 0.15);
    lat *= Math.exp(-grip * dt);
    const walker = this.veh.trait === 'walker';
    const authority = walker ? 1 : clamp(Math.abs(f) / 7, 0, 1);
    p.heading += p.steer * st.turn * (1 - this.pile.length * BAL.pile.turn) * authority * (f < -0.5 ? -1 : 1) * (p.ground ? 1 : 0.6) * (p.turbo ? 0.82 : 1) * dt;
    const nx = Math.sin(p.heading), nz = Math.cos(p.heading);
    // velocity keeps part of its old direction: that part is the drift
    const ox = p.vx, oz = p.vz; void ox; void oz;
    p.vx = fx * f + fz * lat; p.vz = fz * f - fx * lat;
    const nf = p.vx * nx + p.vz * nz, nl = p.vx * nz - p.vz * nx;
    p.drift = damp(p.drift, nl, 12, dt);
    if (this.world.mech === 'ice' && p.ground && Math.abs(nl) > 5) { this.slide += dt; if (this.slide >= 1) { this.slide -= 1; this.stats.mech++; this.progress('mech'); } }
    void nf;
    p.x += p.vx * dt; p.z += p.vz * dt;
    this.stats.topSpeed = Math.max(this.stats.topSpeed, Math.abs(f));

    // vertical
    const g = BAL.player.gravity * (this.world.mech === 'lowgrav' || this.mods.lowgrav ? 0.34 : 1) * (a === 'lowgrav' ? 0.35 : 1);
    const gr = this.groundAt(p.x, p.z);
    if (p.ground) {
      if (gr.h < p.y - 0.25) {
        p.ground = false; p.air = 0; p.vy = clamp(p.y > 0.6 ? 0.42 * Math.abs(f) : 0, 0, 17);
      } else if (gr.h > p.y + 0.6) p.y = Math.min(gr.h, p.y + 16 * dt); // clambers up the side of a ramp instead of getting stuck
      else p.y = gr.h;
    } else {
      p.air += dt;
      if (a === 'thrusters') p.vy = Math.max(p.vy, 5); else p.vy -= g * dt;
      p.y += p.vy * dt;
      if (p.y > 26) { p.y = 26; p.vy = Math.min(0, p.vy); }
      if (p.y <= gr.h && p.vy <= 0) this.land(gr.h);
    }

    // arena
    const A = BAL.arena - p.r;
    if (Math.abs(p.x) > A) { p.x = Math.sign(p.x) * A; if (Math.abs(p.vx) > 9) this.emit({ t: 'wall', x: p.x, z: p.z, v: Math.abs(p.vx) }); p.vx *= -0.45; }
    if (Math.abs(p.z) > A) { p.z = Math.sign(p.z) * A; if (Math.abs(p.vz) > 9) this.emit({ t: 'wall', x: p.x, z: p.z, v: Math.abs(p.vz) }); p.vz *= -0.45; }

    if (p.invuln > 0) p.invuln -= dt;
    p.noHurt += dt;
    if (p.noHurt > BAL.player.regenDelay && this.cfg.mode !== 'endless') p.hp = Math.min(st.maxHp, p.hp + (BAL.player.regenPerSec * st.maxHp * dt) / 100);

    // never let anyone sit wedged between two houses
    p.stuck += dt;
    if (Math.abs(inp.throttle) < 0.4 || !p.ground || Math.hypot(p.x - this.anchor.x, p.z - this.anchor.z) > 1.5 + p.r) { p.stuck = 0; this.anchor = { x: p.x, z: p.z }; }
    if (p.stuck > 1.8 || (inp.recover && !this.last.recover)) this.recover();
  }
  private slide = 0;
  private anchor = { x: 0, z: 0 };

  recover(): void {
    const p = this.p;
    p.stuck = 0; p.vx = p.vz = 0; p.vy = 0; p.ground = true;
    for (let R = p.r * 2; R < 60; R += 3) for (let a = 0; a < 6.28; a += 0.7) {
      const x = clamp(p.x + Math.sin(a) * R, -BAL.arena + p.r + 1, BAL.arena - p.r - 1), z = clamp(p.z + Math.cos(a) * R, -BAL.arena + p.r + 1, BAL.arena - p.r - 1);
      if (this.groundAt(x, z).h > 0 || this.near(x, z, p.r + 1.5, []).some((o) => OBJECTS[o.def].tier > 1)) continue;
      p.x = x; p.z = z; p.y = 0; p.invuln = Math.max(p.invuln, 1);
      this.emit({ t: 'respawn', x, z });
      return;
    }
  }

  private land(h: number): void {
    const p = this.p, drop = -p.vy;
    p.y = h; p.vy = 0; p.ground = true;
    this.stats.airtime += p.air;
    if (p.air > 0.35) { this.emit({ t: 'land', x: p.x, z: p.z, v: drop, n: p.air }); }
    if (this.world.mech === 'lowgrav' && p.air > 1.2) { this.stats.mech++; this.progress('mech'); }
    if (drop > 9 && p.air > 0.35) {
      const R = p.r * 1.6 + drop * 0.14;
      this.emit({ t: 'stomp', x: p.x, z: p.z, r: R });
      this.radial(p.x, p.z, R, this.st.power * (0.45 + drop * 0.04), { ground: true });
    }
    if (this.veh.trait === 'bouncy' && drop > 12) { p.vy = drop * 0.32; p.ground = false; p.air = 0; }
    p.air = 0;
  }

  jump(v: number): void { const p = this.p; p.vy = v; p.y += 0.05; p.ground = false; p.air = 0; p.jumps++; }

  // ───────────────────────────── abilities
  private activate(): void {
    const id = this.veh.ability, d = ABILITIES[id], p = this.p, st = this.st;
    if (this.ab.cd > 0 || this.ab.on) return;
    this.ab.cd = d.cd * st.cd;
    this.ab.tick = 0;
    if (d.dur > 0) { this.ab.on = true; this.ab.left = d.dur * (id === 'dash' || id === 'thrusters' ? 1 : st.dur); }
    this.emit({ t: 'ability', ab: id, x: p.x, z: p.z });
    if (id === 'hop') { if (p.ground) this.jump(15); else p.vy = -24; }
    if (id === 'wave') { const R = p.r * 6 + 3; this.emit({ t: 'wave', x: p.x, z: p.z, r: R }); this.radial(p.x, p.z, R, st.power * 1.5 * st.dur); }
    if (id === 'hammer') {
      const x = p.x + Math.sin(p.heading) * p.r * 3, z = p.z + Math.cos(p.heading) * p.r * 3, R = p.r * 2.3;
      this.emit({ t: 'stomp', x, z, r: R, big: true }); this.radial(x, z, R, st.power * 4.5 * st.dur);
    }
    if (id === 'thrusters') this.jump(13);
    if (id === 'lowgrav') this.jump(12);
    if (id === 'dash' || id === 'shield' || id === 'worldbreak') p.invuln = Math.max(p.invuln, this.ab.left);
    if (id === 'multi') this.emit({ t: 'quack', x: p.x, z: p.z });
  }

  private abilityTick(dt: number): void {
    const ab = this.ab, p = this.p, st = this.st, id = this.veh.ability;
    if (!ab.on) { if (ab.cd > 0) ab.cd -= dt; return; }
    if ((ab.left -= dt) <= 0) { ab.on = false; this.emit({ t: 'abilityEnd', ab: id }); if (id === 'thrusters') p.vy = -16; return; }
    if ((ab.tick -= dt) > 0) return;
    ab.tick = 0.16;
    if (id === 'shred' || id === 'worldbreak') this.radial(p.x, p.z, p.r * 2.1, st.power * 1.1);
    if (id === 'magnet') { ab.tick = 0.3; const near = this.near(p.x, p.z, p.r * 3.4, []).filter((o) => o.hp < st.power * 0.9).slice(0, 3); for (const o of near) this.damage(o, st.power, p.x - o.x, p.z - o.z); }
    if (id === 'lowgrav' && p.y < 8) { ab.tick = 0.35; const near = this.near(p.x, p.z, p.r * 3.5, []).filter((o) => o.hp < st.power * 1.1).slice(0, 4); for (const o of near) this.damage(o, st.power * 1.2, this.rng.range(-1, 1), this.rng.range(-1, 1)); }
    if (id === 'multi') { ab.tick = 1; this.emit({ t: 'quack', x: p.x, z: p.z }); this.emit({ t: 'wave', x: p.x, z: p.z, r: p.r * 3.4 }); this.radial(p.x, p.z, p.r * 3.4, st.power * 0.9); }
  }

  // ───────────────────────────── collisions
  private hits: Obj[] = [];
  private collide(dt: number): void {
    const p = this.p;
    const list = this.near(p.x, p.z, p.r, this.hits);
    const speed = Math.hypot(p.vx, p.vz);
    for (const o of list) {
      if (o.state !== 'up') continue;
      const d = OBJECTS[o.def];
      if (p.y > d.h * o.sc * 0.85) continue;
      const gap = this.dist(o, p.x, p.z), nx = this.nx, nz = this.nz;
      if (gap >= p.r) continue;
      const into = -(p.vx * nx + p.vz * nz);
      const dmg = this.hitDamage();
      if (dmg >= o.hp) {
        const loss = clamp((0.22 * o.maxHp) / dmg, 0, 0.3) * (this.veh.trait === 'plow' ? 0.3 : 1);
        this.damage(o, dmg, p.vx || -nx, p.vz || -nz);
        p.vx *= 1 - loss; p.vz *= 1 - loss;
        continue;
      }
      p.x += nx * (p.r - gap); p.z += nz * (p.r - gap);
      if (into > 0) {
        const hard = into > 5;
        const k = hard ? 1.42 : 1;
        p.vx += nx * into * k; p.vz += nz * into * k;
        if (o.cd <= 0) {
          o.cd = 0.22;
          this.damage(o, dmg * clamp(into / Math.max(speed, 1), 0.4, 1), -nx, -nz);
          this.emit({ t: 'clank', x: p.x - nx * p.r, z: p.z - nz * p.r, y: p.y + p.r, v: into, o, k: d.mat, n: o.hp / o.maxHp });
        }
      }
    }
    for (const e of this.enemies) {
      const dx = e.x - p.x, dz = e.z - p.z, dd = Math.hypot(dx, dz) || 1, R = e.def.r * e.sc + p.r;
      if (dd > R || p.y > 3 + e.y || e.y > p.y + p.r * 2 + 1.4) continue;
      const nx = dx / dd, nz = dz / dd, fwd = nx * Math.sin(p.heading) + nz * Math.cos(p.heading), into = p.vx * nx + p.vz * nz;
      const guard = e.def.id === 'defender' && e.st !== 'stun' && nx * Math.sin(e.heading) + nz * Math.cos(e.heading) < -0.35;
      if ((fwd > 0.45 && into > 5) || this.giant || p.invuln > 0) {
        if (e.hitCd <= 0) {
          e.hitCd = 0.3;
          if (guard && !this.giant) { this.emit({ t: 'clank', x: e.x, z: e.z, y: 1.5, v: into, k: 'metal' }); p.vx -= nx * into * 1.5; p.vz -= nz * into * 1.5; e.vx += nx * into; e.vz += nz * into; } else this.hitEnemy(e, this.hitDamage(), nx, nz);
        }
      } else if (e.def.dmg > 0 && e.cd <= 0 && e.st !== 'stun') {
        e.cd = 1.1;
        this.hurt(BAL.enemy.contactDamage * e.def.dmg * (e.elite ? 1.5 : 1) * (e.st === 'dash' ? 1.5 : 1), e.x, e.z);
        e.vx -= nx * 10; e.vz -= nz * 10;
      }
      const push = (R - dd) * 0.5; e.x += nx * push; e.z += nz * push;
    }
    void dt;
  }

  hurt(dmg: number, x: number, z: number): void {
    const p = this.p;
    if (p.invuln > 0 || p.dead > 0 || this.over) return;
    if (this.giant) dmg *= 0.3;
    // each of the ten worlds hits harder, so armour stays worth buying
    p.hp -= dmg * (1 + this.cfg.world * 0.22) * (1 - Math.min(0.4, this.pile.length * 0.02)); this.shed(1 + Math.floor(this.pile.length * 0.2)); p.noHurt = 0; p.invuln = 0.35;
    const dx = p.x - x, dz = p.z - z, l = Math.hypot(dx, dz) || 1;
    p.vx += (dx / l) * 9; p.vz += (dz / l) * 9;
    this.emit({ t: 'hurt', x: p.x, z: p.z, v: dmg });
    if (p.hp <= 0) { if (this.battle) this.battle.lose('storm'); else this.wreck(); }
  }

  private wreck(): void {
    const p = this.p;
    p.hp = 0; p.vx = p.vz = 0; this.combo = 0; this.mult = 1; this.comboT = 0; this.ab.on = false; p.turbo = false;
    this.stats.deaths++;
    this.emit({ t: 'wreck', x: p.x, z: p.z });
    if (this.cfg.mode === 'survival' || this.cfg.mode === 'endless') this.finish(false);
    else p.dead = BAL.player.respawnTime;
  }
  private respawn(): void {
    const p = this.p;
    p.dead = 0; p.hp = this.st.maxHp; p.y = 0; p.vy = 0; p.ground = true;
    if (this.boss) { p.x = clamp(-this.boss.x, -70, 70); p.z = clamp(-this.boss.z, -70, 70); }
    this.recover();
    p.invuln = BAL.player.invulnerable; p.energy = 100;
  }
  /** Voluntary second chance in the modes that end on a wreck. Once per run. */
  reviveRun(): boolean {
    if (!this.over || this.won || this.revived) return false;
    this.revived = true; this.over = false; this.respawn(); this.p.invuln = 4;
    this.radial(this.p.x, this.p.z, 18, this.st.power * 4);
    return true;
  }

  // ───────────────────────────── zones
  private zonesTick(dt: number): void {
    const p = this.p;
    for (const q of this.zones) {
      if (q.t === 'ramp') continue;
      if (q.cd > 0) q.cd -= dt;
      const dx = p.x - q.x, dz = p.z - q.z;
      if (q.t === 'conveyor' || q.t === 'boost') {
        const s = Math.sin(q.dir), c = Math.cos(q.dir), u = dx * s + dz * c, v = dx * c - dz * s;
        if (Math.abs(u) > q.hl || Math.abs(v) > q.hw + p.r * 0.5 || !p.ground) continue;
        if (q.t === 'boost') {
          if (q.cd <= 0) { q.cd = 1.5; p.boost = 0.9; const sp = Math.hypot(p.vx, p.vz); const dir = p.vx * s + p.vz * c >= 0 ? 1 : -1; p.vx = s * dir * Math.max(sp, this.maxSpeed) * 1.5; p.vz = c * dir * Math.max(sp, this.maxSpeed) * 1.5; p.heading += angDiff(p.heading, Math.atan2(s * dir, c * dir)) * 0.7; p.energy = Math.min(100, p.energy + 25); this.stats.mech++; this.progress('mech'); this.emit({ t: 'boost', x: p.x, z: p.z }); }
        } else { p.x += s * 13 * dt; p.z += c * 13 * dt; }
        continue;
      }
      const d = Math.hypot(dx, dz);
      if (q.t === 'tornado') {
        q.a += dt * 0.25; q.x += Math.sin(q.a * 1.7) * 7 * dt; q.z += Math.cos(q.a) * 7 * dt;
        q.x = clamp(q.x, -80, 80); q.z = clamp(q.z, -80, 80);
        if (this.rng.next() < dt * 4) for (const o of this.near(q.x, q.z, q.r, [])) if (OBJECTS[o.def].tier <= 1) { this.cause = 'chain'; this.damage(o, o.maxHp * 2, this.rng.range(-1, 1), this.rng.range(-1, 1)); this.cause = 'hit'; }
        if (d < q.r * 2.2 && p.y < 14) { p.vx += (-dx / (d || 1)) * 26 * dt; p.vz += (-dz / (d || 1)) * 26 * dt; }
        if (d < q.r * 0.7 && q.cd <= 0) { q.cd = 4; this.jump(27); this.stats.mech++; this.progress('mech'); this.emit({ t: 'tornado', x: p.x, z: p.z }); }
        continue;
      }
      if (d > (q as { r: number }).r + (q.t === 'mud' || q.t === 'lava' ? 0 : p.r * 0.6) || p.y > 0.8) continue;
      if (q.t === 'spring' && q.cd <= 0) { q.cd = 1; this.jump(20); this.emit({ t: 'spring', x: q.x, z: q.z }); }
      if (q.t === 'geyser' && q.cd <= 0) { q.cd = 2; this.jump(23); p.energy = 100; this.stats.mech++; this.progress('mech'); this.emit({ t: 'geyser', x: q.x, z: q.z }); }
      if (q.t === 'mud' && !p.turbo) { const k = Math.exp(-2.4 * dt); p.vx *= k; p.vz *= k; }
      if (q.t === 'lava' && q.cd <= 0) { q.cd = 0.5; this.hurt(7, q.x, q.z); if (p.ground && p.dead <= 0) this.jump(13); }
      if (q.t === 'warp' && q.cd <= 0) {
        const o = this.zones[q.to!];
        if (o.t !== 'warp') continue;
        q.cd = o.cd = 2.5; p.x = o.x; p.z = o.z; p.invuln = Math.max(p.invuln, 0.6);
        this.emit({ t: 'warp', x: q.x, z: q.z }); this.radial(o.x, o.z, p.r + 2.5, this.st.power * 3);
      }
    }
    if (this.world.mech === 'lava' && (this.eruptT -= dt) <= 0) {
      this.eruptT = 20;
      this.emit({ t: 'erupt' });
      this.stats.mech++; this.progress('mech');
      for (let i = 0; i < 9; i++) this.shots.push(this.shot(p.x + p.vx * 1.4 + this.rng.range(-20, 20), p.z + p.vz * 1.4 + this.rng.range(-20, 20), 0, 0, 1.5 + i * 0.16, 4, 12, 'meteor'));
    }
    // the goat
    const g = this.goat;
    if (this.cargo >= this.st.cargo * 0.25 && Math.hypot(p.x - g.x, p.z - g.z) < 5 + p.r) {
      const v = this.cargo * this.value * BAL.cargo.sellBonus * this.st.coinMul * (this.cargo >= this.st.cargo ? 1.5 : 1);
      this.gain(v); this.stats.sells++; this.cargo = 0; const sold = this.pile.length; g.happy = 2.5;
      this.emit({ t: 'sell', x: g.x, z: g.z, v, n: sold }); this.pile = []; this.firing = 0; this.progress('sell');
    }
  }

  private shot(x: number, z: number, sx: number, sz: number, T: number, r: number, dmg: number, kind: Shot['kind']): Shot {
    const A = BAL.arena - 2;
    this.emit({ t: 'shot', x, z });
    return { x: clamp(x, -A, A), z: clamp(z, -A, A), sx: kind === 'meteor' ? x + 14 : sx, sz: kind === 'meteor' ? z + 14 : sz, t: 0, T, r, dmg, kind };
  }
  private shotTick(dt: number): void {
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i];
      if ((s.t += dt) < s.T) continue;
      this.shots.splice(i, 1);
      this.emit({ t: 'boom', x: s.x, z: s.z, r: s.r });
      const p = this.p;
      if (Math.hypot(p.x - s.x, p.z - s.z) < s.r + p.r * 0.5 && p.y < 3) this.hurt(s.dmg, s.x, s.z);
      const list = this.near(s.x, s.z, s.r, []);
      this.cause = 'chain'; this.chainDepth = 2;
      for (const o of list) this.damage(o, this.st.power, o.x - s.x, o.z - s.z);
      this.cause = 'hit'; this.chainDepth = 0;
    }
  }

  // ───────────────────────────── things that walk, fall and shine
  private mobs(dt: number): void {
    const p = this.p;
    for (const o of this.objs) {
      if (o.cd > 0) o.cd -= dt;
      if (o.shake > 0) o.shake = Math.max(0, o.shake - dt * 3);
      const d = OBJECTS[o.def];
      if (!d.mob || o.state !== 'up') continue;
      const dx = o.x - p.x, dz = o.z - p.z, dd = Math.hypot(dx, dz);
      let sp = d.mob;
      const grid = this.world.layout === 'grid' && (d.voice === 'honk');
      if (dd < 15 + p.r * 2 && this.scared(o)) { o.heading += angDiff(o.heading, Math.atan2(dx, dz)) * dt * 4; sp *= 1.7; o.think = 1; } else if ((o.think -= dt) <= 0) {
        o.think = this.rng.range(2, 5);
        if (grid) { // back to the nearest lane
          let best = 1e9, h = 0;
          for (const r of ROADS) {
            const a = Math.abs(o.x - r), b = Math.abs(o.z - r);
            if (a < best) { best = a; h = Math.cos(o.heading) >= 0 ? 0 : Math.PI; if (a > ROAD_HALF) h = Math.atan2(r - o.x, 0); }
            if (b < best) { best = b; h = Math.sin(o.heading) >= 0 ? Math.PI / 2 : -Math.PI / 2; if (b > ROAD_HALF) h = Math.atan2(0, r - o.z); }
          }
          o.spin = h;
        } else o.spin = o.heading + this.rng.range(-1.5, 1.5);
      } else o.heading += angDiff(o.heading, o.spin) * dt * 2.5;
      o.rot = o.heading;
      const vx = Math.sin(o.heading) * sp, vz = Math.cos(o.heading) * sp;
      const nx = o.x + vx * dt, nz = o.z + vz * dt, A = BAL.arena - 3;
      if (Math.abs(nx) > A || Math.abs(nz) > A) { o.heading = Math.atan2(-o.x, -o.z); o.spin = o.heading; continue; }
      // one cheap look ahead is enough to keep traffic out of living rooms
      if (((this.time * 60) | 0) % 6 === o.def % 6) {
        const lx = o.x + Math.sin(o.heading) * (d.hz + 1.5), lz = o.z + Math.cos(o.heading) * (d.hz + 1.5);
        if (this.near(lx, lz, 0.8, []).some((q) => q !== o)) { o.heading += 1.4; o.spin = o.heading; o.think = 1; continue; }
      }
      o.x = nx; o.z = nz; this.place(o);
    }
  }

  private dying(dt: number): void {
    const p = this.p;
    for (const o of this.objs) {
      if (o.state === 'up') { o.t += dt; continue; }
      o.t += dt;
      if (o.state === 'gone') {
        if (o.t > BAL.respawnDelay && Math.hypot(o.x - p.x, o.z - p.z) > BAL.respawnMinDist) {
          if (this.near(o.x, o.z, 1.5, []).length === 0) this.revive(o); else o.t -= 5;
        }
      } else if (o.state === 'punt') {
        o.x += o.dx * dt; o.z += o.dz * dt; o.vy -= 30 * dt * (this.world.mech === 'lowgrav' ? 0.35 : 1); o.y += o.vy * dt;
        if (o.y < 0) { o.y = 0; o.vy *= -0.45; o.dx *= 0.6; o.dz *= 0.6; }
        if (o.t > 1.5) this.bury(o);
      } else if (o.t > (o.state === 'topple' ? 0.85 : o.state === 'collapse' ? 0.7 : 0.02)) this.bury(o);
    }
  }
  private bury(o: Obj): void {
    if (o.state === 'punt') { o.x = clamp(o.x, -BAL.arena + 3, BAL.arena - 3); o.z = clamp(o.z, -BAL.arena + 3, BAL.arena - 3); }
    o.state = 'gone'; o.t = 0; o.y = 0;
  }

  private pickupTick(dt: number): void {
    const p = this.p, m = this.st.magnet * (this.ab.on && this.veh.ability === 'magnet' ? 5 : 1);
    for (const c of this.pickups) {
      if (!c.on) continue;
      c.t += dt;
      const dx = p.x - c.x, dy = p.y + p.r * 0.6 - c.y, dz = p.z - c.z, d = Math.hypot(dx, dz);
      if (c.kind === 'secret') {
        if (d < p.r + 2.2) { c.on = false; this.stats.secrets++; this.gain(this.value * 60); this.emit({ t: 'secret', n: c.id, x: c.x, z: c.z }); }
        continue;
      }
      if (c.t > 0.35 && d < m + p.r && p.dead <= 0) {
        const k = Math.min(1, dt * (6 + c.t * 5));
        c.x += dx * k; c.y += dy * k; c.z += dz * k;
        if (d < p.r + 0.9) {
          c.on = false;
          if (c.kind === 'heart') { p.hp = Math.min(this.st.maxHp, p.hp + this.st.maxHp * c.value); this.emit({ t: 'heart' }); } else { this.gain(c.value); this.emit({ t: 'coin', v: c.value }); }
        }
        continue;
      }
      c.vy -= 30 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
      if (c.y < 0.5) { c.y = 0.5; c.vy *= -0.4; c.vx *= 0.7; c.vz *= 0.7; }
      if (c.t > 14) c.on = false;
    }
  }

  // ───────────────────────────── ministry staff
  spawnEnemy(id: EnemyId, elite = false, near = 42): Enemy {
    const p = this.p, a = this.rng.next() * 6.283, d = enemyDef(id), A = BAL.arena - 6;
    let x = p.x + Math.sin(a) * near, z = p.z + Math.cos(a) * near;
    if (Math.abs(x) > A) x = p.x - Math.sin(a) * near;
    if (Math.abs(z) > A) z = p.z - Math.cos(a) * near;
    const grow = this.cfg.mode === 'endless' ? Math.pow(BAL.modes.endlessGrowth, this.time / 10) : this.cfg.mode === 'survival' ? 1 + this.wave * 0.09 : 1;
    const hp = Math.max(this.basePower, powerAt(this.prof.level) * 0.8) * d.hp * (elite ? 2.2 : 1) * grow;
    const e: Enemy = { id: this.eid++, def: d, x: clamp(x, -A, A), y: id === 'drone' ? 3.2 : 0, z: clamp(z, -A, A), vx: 0, vz: 0, heading: 0, hp, maxHp: hp, st: 'move', t: 0, cd: 1, elite, sc: (elite ? 1.4 : 1) * lerp(1, this.size, 0.45), loot: 0, hitCd: 0 };
    this.enemies.push(e);
    this.emit({ t: 'enemyIn', k: id, x: e.x, z: e.z });
    return e;
  }

  hitEnemy(e: Enemy, dmg: number, dx: number, dz: number): void {
    if (e.hp <= 0) return;
    const l = Math.hypot(dx, dz) || 1, s = 12 + Math.hypot(this.p.vx, this.p.vz) * 0.5;
    e.hp -= dmg; e.vx += (dx / l) * s; e.vz += (dz / l) * s; e.st = 'stun'; e.t = 0;
    if (e.hp > 0) { this.emit({ t: 'enemyHit', x: e.x, z: e.z, k: e.def.id, v: dmg }); return; }
    this.enemies.splice(this.enemies.indexOf(e), 1);
    this.stats.enemies++; this.addCombo();
    const rw = this.value * e.def.reward * (e.elite ? 3 : 1);
    this.stats.score += Math.round(40 * e.def.reward * this.mult * 0.25);
    this.spill(e.x, e.z, rw * this.st.coinMul * this.mult + e.loot * 1.5, 8);
    this.emit({ t: 'enemyDown', x: e.x, z: e.z, k: e.def.id, big: e.elite });
    this.progress('enemy');
    this.addXp(rw * this.mult);
  }

  private enemyTick(dt: number): void {
    const p = this.p, A = BAL.arena - 2;
    for (const e of this.enemies) {
      e.t += dt; if (e.cd > 0) e.cd -= dt; if (e.hitCd > 0) e.hitCd -= dt;
      let dx = p.x - e.x, dz = p.z - e.z;
      const dd = Math.hypot(dx, dz) || 1;
      const id = e.def.id, sp = e.def.speed * (e.elite ? 1.15 : 1) * (0.8 + 0.2 * this.size);
      let want = 0;
      if (p.dead > 0 && id !== 'collector') { dx = -dx; dz = -dz; }
      if (e.st === 'stun') { if (e.t > 0.8) { e.st = 'move'; e.t = 0; } } else if (id === 'collector') {
        // steals loose change, then runs for it
        let best: Pickup | null = null, bd = 30;
        for (const c of this.pickups) if (c.on && c.kind === 'coin') { const q = Math.hypot(c.x - e.x, c.z - e.z); if (q < bd) { bd = q; best = c; } }
        if (dd < 13) { e.heading += angDiff(e.heading, Math.atan2(-dx, -dz)) * dt * 6; want = sp * 1.15; } else if (best) { e.heading += angDiff(e.heading, Math.atan2(best.x - e.x, best.z - e.z)) * dt * 7; want = sp; if (bd < 2.4) { best.on = false; e.loot += best.value; } } else { e.heading += Math.sin(this.time + e.id) * dt; want = sp * 0.4; }
      } else if (id === 'rammer' || id === 'guardian') {
        if (e.st === 'move') { e.heading += angDiff(e.heading, Math.atan2(dx, dz)) * dt * 3; want = sp; if (dd < (id === 'guardian' ? 14 : 19) && e.t > 1.4) { e.st = 'aim'; e.t = 0; } } else if (e.st === 'aim') { e.heading += angDiff(e.heading, Math.atan2(dx, dz)) * dt * 7; if (e.t > 0.75) { e.st = 'dash'; e.t = 0; e.vx = Math.sin(e.heading) * sp * 3; e.vz = Math.cos(e.heading) * sp * 3; } } else { want = sp * 2.7; if (e.t > 0.7) { e.st = 'stun'; e.t = 0; } }
      } else if (id === 'drone') {
        const a = this.time * 0.9 + e.id; const tx = p.x + Math.sin(a) * 9 - e.x, tz = p.z + Math.cos(a) * 9 - e.z;
        if (e.st === 'dash') { e.y = damp(e.y, p.y + 0.6, 7, dt); want = sp * 1.9; e.heading += angDiff(e.heading, Math.atan2(dx, dz)) * dt * 3; if (e.t > 1.1) { e.st = 'move'; e.t = 0; } } else { e.y = damp(e.y, 4.4 + this.size, 3, dt); e.heading = Math.atan2(tx, tz); want = Math.min(sp * 1.3, Math.hypot(tx, tz) * 2); if (e.t > 3.2 && dd < 16) { e.st = 'dash'; e.t = 0; } }
      } else { e.heading += angDiff(e.heading, Math.atan2(dx, dz)) * dt * (id === 'defender' ? 2.1 : 3.6); want = sp; }
      if (e.st === 'stun' && id === 'drone') e.y = damp(e.y, 0.4, 5, dt);
      const k = e.st === 'stun' ? 2.5 : 5;
      e.vx = damp(e.vx, Math.sin(e.heading) * want, k, dt); e.vz = damp(e.vz, Math.cos(e.heading) * want, k, dt);
      e.x = clamp(e.x + e.vx * dt, -A, A); e.z = clamp(e.z + e.vz * dt, -A, A);
      if (e.y < 2) for (const o of this.near(e.x, e.z, e.def.r * e.sc, this.hits)) {
        const gap = this.dist(o, e.x, e.z), m = e.def.r * e.sc - gap;
        if (m > 0) { const side = (e.id % 2 ? 1 : -1) * want * dt; e.x += this.nx * m - this.nz * side; e.z += this.nz * m + this.nx * side; if (e.st === 'dash') { e.st = 'stun'; e.t = -0.8; if (OBJECTS[o.def].tier <= 1) { this.cause = 'chain'; this.damage(o, o.maxHp * 2, e.vx, e.vz); this.cause = 'hit'; } } }
      }
      for (const q of this.enemies) if (q.id > e.id) { const ax = q.x - e.x, az = q.z - e.z, l = Math.hypot(ax, az) || 1, m = (e.def.r * e.sc + q.def.r * q.sc) - l; if (m > 0) { e.x -= (ax / l) * m * 0.5; e.z -= (az / l) * m * 0.5; q.x += (ax / l) * m * 0.5; q.z += (az / l) * m * 0.5; } }
    }
  }

  private pickEnemy(): EnemyId { return this.rng.pick(ENEMIES.filter((e) => e.fromWorld <= Math.max(this.cfg.world, this.cfg.mode === 'survival' ? Math.floor(this.wave / 2) : 0))).id; }

  private director(dt: number): void {
    const m = this.cfg.mode;
    if (m === 'survival') {
      // the next wave does not wait for one straggler stuck behind a wardrobe
      if (this.enemies.length === 0) this.waveT = Math.min(this.waveT, 2.5);
      if ((this.waveT -= dt) <= 0 && this.enemies.length < 20) {
        this.wave++; this.waveT = 30;
        const n = Math.min(14, 2 + this.wave);
        for (let i = 0; i < n; i++) this.spawnEnemy(this.pickEnemy(), i === 0 && this.wave % BAL.enemy.eliteEvery === 0, 26 + i * 2);
        this.stats.score += this.wave * 100;
        this.emit({ t: 'enemyIn', k: 'wave', n: this.wave });
      }
      return;
    }
    if (m === 'endless') {
      if ((this.spawnT -= dt) <= 0) {
        this.spawnT = Math.max(2.2, 7 - this.time / 40);
        if (this.enemies.length < 12) this.spawnEnemy(this.pickEnemy(), this.rng.next() < Math.min(0.4, this.time / 400));
      }
      if (!this.boss && this.time > 90 && Math.floor(this.time / 90) > this.stats.bosses) this.spawnBoss();
      return;
    }
    if (m === 'free' || m === 'timetrial' || m === 'battle') return;
    if (m === 'campaign' && !this.bossDone && this.time > 1 && !this.booted) {
      // resuming a world: the pending objective may already be met, or the boss may be waiting
      this.booted = true;
      const o = this.current;
      if (!o) this.spawnBoss(); else if (o.t === 'level') this.progress('level');
    }
    // campaign and daily: company arrives only once the player has something to be proud of
    if (this.prof.level < 4 || this.p.dead > 0) return;
    const cap = Math.min(6, 2 + Math.floor(this.cfg.world / 2)) - (this.boss ? 2 : 0);
    if ((this.spawnT -= dt) <= 0) { this.spawnT = 11; if (this.enemies.length < cap) this.spawnEnemy(this.pickEnemy(), this.cfg.world > 1 && this.rng.next() < 0.12); }
  }

  // ───────────────────────────── bosses
  spawnBoss(): void {
    const d = BOSSES[this.world.boss], p = this.p;
    if (this.boss) return;
    const a = p.heading, x = clamp(p.x + Math.sin(a) * 34, -78, 78), z = clamp(p.z + Math.cos(a) * 34, -78, 78);
    const hp = Math.max(powerAt(worldEnd(this.cfg.world) - 1), powerAt(this.prof.level) * 0.9) * BAL.boss.hits * (1 + this.cfg.world * 0.05);
    const r = d.r * Math.max(1, Math.min(2, this.size / 2.2));
    this.boss = { def: d, x, y: 30, z, vx: 0, vz: 0, heading: a + Math.PI, hp, maxHp: hp, st: 'intro', t: 0, atk: 'charge', n: 0, hitCd: 0, phase: 0, r, dirX: 0, dirZ: 0 };
    this.emit({ t: 'bossIn', k: d.id, x, z });
  }

  hitBoss(dmg: number): void {
    const b = this.boss;
    if (!b || b.st === 'intro' || b.st === 'dying' || b.hitCd > 0) return;
    b.hitCd = 0.45;
    const weak = b.st === 'dizzy';
    b.hp -= Math.min(dmg * (weak ? BAL.boss.weakMult : 1), b.maxHp * BAL.boss.maxHitShare); // overlevelled players still get a show
    this.addCombo();
    this.emit({ t: 'bossHit', x: b.x, z: b.z, v: dmg, big: weak });
    this.spill(b.x, b.z, this.value * 14 * this.st.coinMul, 4, 3);
    const ph = b.hp < b.maxHp * 0.34 ? 2 : b.hp < b.maxHp * 0.67 ? 1 : 0;
    if (b.hp <= 0) { b.st = 'dying'; b.t = 0; b.hp = 0; this.emit({ t: 'bossDizzy' }); return; }
    if (ph > b.phase) { b.phase = ph; b.st = 'chase'; b.t = 0; this.emit({ t: 'bossPhase', n: ph + 1, x: b.x, z: b.z }); const dx = this.p.x - b.x, dz = this.p.z - b.z, l = Math.hypot(dx, dz) || 1; this.p.vx += (dx / l) * 26; this.p.vz += (dz / l) * 26; }
  }

  private bossTick(dt: number): void {
    const b = this.boss!, p = this.p, A = BAL.arena - b.r;
    b.t += dt; if (b.hitCd > 0) b.hitCd -= dt;
    const dx = p.x - b.x, dz = p.z - b.z, dd = Math.hypot(dx, dz) || 1, face = Math.atan2(dx, dz);
    const sp = b.def.speed * (1 + b.phase * 0.18);
    let want = 0;
    const set = (s: typeof b.st): void => { b.st = s; b.t = 0; };
    switch (b.st) {
      case 'intro':
        b.y = Math.max(0, 30 - b.t * b.t * 26);
        if (b.y <= 0 && b.vx === 0) { b.vx = 0.001; this.emit({ t: 'stomp', x: b.x, z: b.z, r: b.r * 2.4, big: true }); this.clearAround(b.x, b.z, b.r * 1.6); }
        if (b.t > 2.4) set('chase');
        break;
      case 'chase':
        b.heading += angDiff(b.heading, face) * dt * 2.4; want = dd > b.r + p.r + 1 ? sp : 0;
        if (b.t > 2.1 - b.phase * 0.35 && p.dead <= 0) {
          const list = b.def.attacks[b.phase]; b.atk = list[b.n++ % list.length];
          b.dirX = Math.sin(face); b.dirZ = Math.cos(face); set('tell');
          this.emit({ t: 'bossTell', k: b.atk, x: b.x, z: b.z });
        }
        break;
      case 'tell':
        if (b.atk === 'charge') { b.heading += angDiff(b.heading, face) * dt * 5; if (b.t < 0.6) { b.dirX = Math.sin(face); b.dirZ = Math.cos(face); } }
        if (b.t > (b.atk === 'slam' ? 1.15 : 0.9)) { set('act'); this.emit({ t: 'bossAct', k: b.atk, x: b.x, z: b.z, r: b.r }); this.bossAct(b); }
        break;
      case 'act': {
        const long = b.atk === 'charge' ? 1.25 : b.atk === 'spin' ? 3 : b.atk === 'suck' ? 2.6 : 0.35;
        if (b.atk === 'charge') { b.vx = b.dirX * 36; b.vz = b.dirZ * 36; b.heading = Math.atan2(b.dirX, b.dirZ); this.clearAround(b.x, b.z, b.r); if (Math.abs(b.x) >= A - 0.1 || Math.abs(b.z) >= A - 0.1) b.t = long + 1; }
        if (b.atk === 'spin') { b.heading += dt * 16; b.vx = damp(b.vx, (dx / dd) * sp * 1.7, 3, dt); b.vz = damp(b.vz, (dz / dd) * sp * 1.7, 3, dt); this.clearAround(b.x, b.z, b.r); }
        if (b.atk === 'suck') { const k = clamp(1 - dd / 46, 0.12, 0.8) * 62; p.vx -= (dx / dd) * k * dt; p.vz -= (dz / dd) * k * dt; b.heading += angDiff(b.heading, face) * dt * 3; }
        if (b.t > long) { set('dizzy'); this.emit({ t: 'bossDizzy', x: b.x, z: b.z }); }
        break;
      }
      case 'dizzy':
        if (b.t > (b.atk === 'charge' || b.atk === 'spin' ? 3.2 : 2.5) - b.phase * 0.25) set('chase');
        break;
      case 'dying':
        if (b.t > 1.8) {
          this.boss = null; this.stats.bosses++; this.stats.score += 5000;
          this.enemies.slice().forEach((e) => this.hitEnemy(e, 1e12, 1, 0));
          this.spill(b.x, b.z, this.value * BAL.boss.coinReward * this.st.coinMul, 12, 4);
          this.emit({ t: 'bossDown', x: b.x, z: b.z, k: b.def.id });
          if (this.cfg.mode === 'campaign') this.bossDone = true;
          this.addXp(this.value * 120);
        }
        return;
    }
    if (b.st !== 'act' || (b.atk !== 'charge' && b.atk !== 'spin')) { const k = b.st === 'chase' ? 3 : 5; b.vx = damp(b.vx, Math.sin(b.heading) * want, k, dt); b.vz = damp(b.vz, Math.cos(b.heading) * want, k, dt); }
    b.x = clamp(b.x + b.vx * dt, -A, A); b.z = clamp(b.z + b.vz * dt, -A, A);
    if (b.st === 'intro' || p.dead > 0 || p.y > b.r * 1.7) return;
    if (dd < b.r + p.r) {
      const nx = dx / dd, nz = dz / dd, into = -(p.vx * nx + p.vz * nz), m = b.r + p.r - dd;
      p.x += nx * m; p.z += nz * m;
      const fwd = -(nx * Math.sin(p.heading) + nz * Math.cos(p.heading));
      const danger = b.st === 'act' && (b.atk === 'charge' || b.atk === 'spin');
      if (danger && p.invuln <= 0) { this.hurt(18, b.x, b.z); p.vx += nx * 20; p.vz += nz * 20; return; }
      if (into > 5 && fwd > 0.3) { this.hitBoss(this.hitDamage()); p.vx = nx * Math.max(12, into * 0.8); p.vz = nz * Math.max(12, into * 0.8); } else if (into > 0) { p.vx += nx * into * 1.2; p.vz += nz * into * 1.2; }
    }
  }
  private clearAround(x: number, z: number, r: number): void {
    this.cause = 'chain'; this.chainDepth = 9;
    for (const o of this.near(x, z, r, [])) this.damage(o, o.maxHp * 2, o.x - x, o.z - z);
    this.cause = 'hit'; this.chainDepth = 0;
  }
  private bossAct(b: Boss): void {
    const p = this.p;
    if (b.atk === 'slam') {
      const R = b.r * 3.4;
      this.emit({ t: 'stomp', x: b.x, z: b.z, r: R, big: true });
      if (Math.hypot(p.x - b.x, p.z - b.z) < R + p.r * 0.5 && p.y < 1.4) this.hurt(20, b.x, b.z);
      this.clearAround(b.x, b.z, R);
    }
    if (b.atk === 'lob') for (let i = 0; i < 4 + b.phase * 2; i++) this.shots.push(this.shot(p.x + p.vx * (0.3 + i * 0.22) + this.rng.range(-3, 3) * i * 0.5, p.z + p.vz * (0.3 + i * 0.22) + this.rng.range(-3, 3) * i * 0.5, b.x, b.z, 1.05 + i * 0.2, 3.6, 13, 'boss'));
    if (b.atk === 'summon') for (let i = 0; i < 2 + b.phase; i++) { const e = this.spawnEnemy('chaser', false, 20); e.x = clamp(b.x + Math.sin(i * 2) * (b.r + 3), -90, 90); e.z = clamp(b.z + Math.cos(i * 2) * (b.r + 3), -90, 90); }
  }
}
