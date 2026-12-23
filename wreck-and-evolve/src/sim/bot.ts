import { UPGRADE_MAX, UPGRADES, upgradeCost } from '../config/balance';
import { OBJECTS } from '../config/objects';
import { angDiff, clamp } from '../core/rng';
import type { Sim } from './sim';
import type { Input, Obj } from './types';

/**
 * A casual player made of ifs. Used by tests, the balance report and trailer capture.
 * `skill` 0..1 controls reaction time and how often it bothers with turbo.
 */
export class Bot {
  private target: { x: number; z: number } | null = null;
  private think = 0; private t = 0; private key: unknown = null; private chase = 0; private seen = -1; private readonly skip = new Set<unknown>();
  constructor(readonly skill = 0.6, readonly shop = true) {}

  act(sim: Sim, dt: number): Input {
    this.t += dt;
    const p = sim.p, b = sim.boss;
    if ((this.think -= dt) <= 0 || !this.target) {
      this.think = 0.7 - this.skill * 0.4;
      this.target = this.choose(sim);
      if (this.shop) this.buy(sim);
      // Nobody circles one garden chair for five minutes: give up on it and come back later.
      if (sim.stats.smashed !== this.seen) { this.seen = sim.stats.smashed; this.chase = this.t; } this.key = this.target; if (this.t - this.chase > 5) { this.skip.add(this.key); if (this.skip.size > 12) this.skip.delete(this.skip.values().next().value); }
    }
    let { x, z } = this.target;
    if (b && b.st !== 'intro') {
      const flee = b.st === 'act' || b.st === 'tell';
      if (flee) { const a = Math.atan2(p.x - b.x, p.z - b.z) + 0.9; x = p.x + Math.sin(a) * 20; z = p.z + Math.cos(a) * 20; if (Math.abs(x) > 85 || Math.abs(z) > 85) { x = 0; z = 0; } } else { x = b.x; z = b.z; }
    }
    const d = angDiff(p.heading, Math.atan2(x - p.x, z - p.z)), far = Math.hypot(x - p.x, z - p.z);
    const wob = Math.sin(this.t * 1.7) * 0.25 * (1 - this.skill);
    return {
      steer: clamp(d * 2.2 + wob, -1, 1),
      throttle: Math.abs(d) > 0.6 && far < 16 ? (Math.abs(d) > 1.5 ? 0.25 : 0.5) : 1,
      turbo: Math.abs(d) < 0.35 && far > 9 && p.energy > 40 * (1.2 - this.skill),
      ability: sim.battle ? sim.pile.length >= 10 && sim.battle.rivals.some((r) => r.alive && Math.hypot(r.x - p.x, r.z - p.z) < 26 && Math.abs(angDiff(p.heading, Math.atan2(r.x - p.x, r.z - p.z))) < 0.8) && Math.floor(this.t * 6) % 2 === 0 : sim.pile.length >= 16 ? Math.floor(this.t * 5) % 2 === 0 && (!!b || this.skill > 0.3) && sim.goat.happy <= 0 && Math.floor(this.t / 20) % 2 === 0 : sim.pile.length < 4 && sim.ab.cd <= 0 && !sim.ab.on && Math.floor(this.t * 10) % 3 === 0 && this.t % 4 < 4 * this.skill,
      recover: false,
    };
  }

  private choose(sim: Sim): { x: number; z: number } {
    const p = sim.p, o = sim.current, bt = sim.battle;
    if (bt) { const s = bt.storm; if (Math.hypot(p.x - s.tx, p.z - s.tz) > s.tr * 0.9 && (s.moving || s.t > s.hold - 6)) return { x: s.tx, z: s.tz }; if (sim.pile.length > 11) { const r = bt.rivals.filter((q) => q.alive).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; if (r) return r; } }
    if ((!bt && sim.cargo >= sim.st.cargo) || (o?.t === 'sell' && sim.cargo > sim.st.cargo * 0.3)) return sim.goat;
    if (o?.t === 'mech') {
      const q = sim.zones.filter((k) => k.t === 'geyser' || k.t === 'boost' || k.t === 'tornado').sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z)).find((k) => k.t === 'tornado' || Math.hypot(k.x - p.x, k.z - p.z) > 12);
      if (q) return q;
    }
    let best: Obj | null = null, bs = -1e9;
    for (const q of sim.objs) {
      if (q.state !== 'up' || this.skip.has(q)) continue;
      const dd = Math.hypot(q.x - p.x, q.z - p.z);
      if (dd > 95) continue;
      const a = Math.abs(angDiff(p.heading, Math.atan2(q.x - p.x, q.z - p.z))), d = OBJECTS[q.def];
      let s = -dd - a * 9 + (sim.scared(q) ? d.tier * 5 : -25);
      if (o?.t === 'smash' && o.id === d.id) s += 70;
      if (s > bs) { bs = s; best = q; }
    }
    return best ?? { x: 0, z: 0 };
  }

  private buy(sim: Sim): void {
    const u = UPGRADES.map((k) => ({ id: k.id, c: upgradeCost(k.id, sim.prof.upgrades[k.id]) })).sort((a, b) => a.c - b.c)[0];
    sim.buy(u.id, u.c, UPGRADE_MAX);
  }
}
