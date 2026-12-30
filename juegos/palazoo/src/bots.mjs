/* Rivales y compañeros. Leen el recorrido previsto de la bola, se reparten quién va,
   se colocan como una pareja de pádel y eligen golpe. s va de 0 (novato) a 1 (muy bueno). */
import * as S from './sim.mjs';
const { clamp, side, W, L } = S, hyp = Math.hypot;

export class Bot {
  /** suave: de 0 a 1, cuánto se lo ponen fácil a quien está empezando: se la tiran cerca, sin globos ni trucos, y fallan más cuando va perdiendo. */
  constructor(id, s, rng = Math.random) { Object.assign(this, { id, s, rng, in: {}, seen: -1, plan: null, t: 0, wait: 0, suave: 0 }); }
  think(m, dt) {
    const b = m.men[this.id], inp = this.in, s = this.s, r = this.rng, sd = side(b.team), q = m.ball, c = m.cans; b.bot = true; b.err = Math.min(.75, (1 - s) * .75 + c * .45); b.wild = c * .25 + (.035 + (1 - s) * .1) * (m.men.filter((k) => k.team === b.team).length === 1 && !b.boss ? 1 + (1 - s) * 1.1 : 1) + (m.rule.type === 'points' ? this.suave : 0) * (m.pts[b.team] > m.pts[1 - b.team] ? .3 : m.pts[b.team] === m.pts[1 - b.team] ? .16 : .06);
    Object.assign(inp, { mx: 0, mz: 0, hit: false, lob: false, smash: false, power: false });
    if (m.gym && b.team) { inp.ax = 0; inp.hit = m.phase === 'serve' && m.phaseT > .55 && m.phaseT < .7; return inp; }
    if (m.phase === 'serve') { if (m.serverId !== b.id) return inp; if (!this.wait) this.wait = m.rule.type === 'sets' ? .7 + r() * .5 : .52 + r() * .2; if (m.phaseT > this.wait) { inp.hit = m.phaseT < this.wait + .15 + s * .4; inp.ax = this.sx === undefined ? (this.sx = r() * 2 - 1) : this.sx; } return inp; }
    this.wait = 0; this.sx = undefined; if (m.phase !== 'play') { this.plan = null; if (this.jug) { this.jug = false; this.quien = ''; this.glo = false; } return inp; } this.jug = true;
    // Reacción: tarda un poco en leer cada golpe del rival.
    if (this.seen !== m.hitAt) { if (m.last === b.team && m.rally > 1) { this.quien = ''; if (m.lastId === b.id) this.glo = false; } this.seen = m.hitAt; // lo pedido vale para una bola
      this.falla = m.last !== b.team && c > 0 && (c >= 1 || r() < c * c * .5); this.dicho = false; /* cansados: ver SOLO y LARGO en sim.mjs */
      this.react = m.last === b.team ? .1 : c * .2 + .42 - s * .22 + r() * .14 + (q.hid && m.last !== b.team ? .4 : 0) + (m.dark ? .1 : 0); this.plan = null; this.t = 0; this.off = [(r() - .5) * 2 * (1 - s) * (q.hid ? 1.9 : .85), (r() - .5) * 2 * (1 - s) * (q.hid ? 1.9 : .7)]; }
    const now = m.t - m.hitAt; if (this.path !== m.path) { if (q.cut && this.cutAt !== m.hitAt && m.last !== b.team) { this.cutAt = m.hitAt; this.react = now + .4 - s * .16 + r() * .12; } this.path = m.path; if (m.gim !== 'tren' || !this.plan) this.plan = null; }
    if (q.pow === 'cuervo' && m.last !== b.team && this.fool !== m.hitAt) { this.fool = m.hitAt; const l = m.fx.filter((f) => f.type === 'deco'); this.fk = l.length && r() < .82 - s * .36 ? l[Math.floor(r() * l.length)].k : -1; } let to; const mates = m.men.filter((k) => k.team === b.team), mate = mates.find((k) => k !== b);
    const dc = q.pow === 'cuervo' && this.fk >= 0 && m.last !== b.team ? m.fx.find((f) => f.type === 'deco' && f.k === this.fk) : null;
    if (now < this.react) to = [b.x + b.vx * .1, b.z]; else if (dc) { this.plan = null; to = [clamp(dc.x + dc.vx * .7, -W + .8, W - .8), clamp((dc.z + dc.vz * .7) * sd, 2, L - 1.4) * sd]; }
    else if (m.last !== b.team) {
      this.t -= dt; if (!this.plan || this.t <= 0) { this.t = .12; this.plan = this.choose(m, b, mate); }
      const p = this.plan;
      if (p) {
        const e = p.t - (now - m.pathT); to = [p.x + this.off[0] * clamp(e, 0, 1), p.z + this.off[1] * clamp(e, 0, 1)];
        const lead = .2 + s * .42; if (this.falla && !b.sup) { if (e < lead && !this.dicho) { this.dicho = true; m.emit('agota', { id: b.id }); } } else if (e < lead && e > -.25 && (p.mine || (b.sup && b.kind === 'rana'))) { const k = p.pared && !b.sup && b.z * sd > S.GLASS + .4 ? 'smash' : p.lob ? 'lob' : 'hit'; inp[k] = true; if (!b.want) this.aim(m, b, p); }
        if (b.want) { inp[b.want] = true; inp.ax = this.ax; inp.az = this.az; }
      } else to = this.post(m, b, mate);
    } else { this.plan = null; to = this.post(m, b, mate); }
    to = this.ruta(b, to, sd); const dx = to[0] - b.x, dz = to[1] - b.z, d = hyp(dx, dz); if (d > .12) { const k = Math.min(1, d / .55) * (.8 + .2 * s); inp.mx = dx / d * k; inp.mz = dz / d * k; if (inp.ax === undefined) inp.ax = 0; }
    if (inp.az === undefined) inp.az = 0;
    if (m.haz.length && s > .25 && !b.boss) for (const h of m.haz) { if (h.k === 'bola') { const X = b.x - h.x, Z = b.z - h.z; if (h.team === b.team && Math.abs(Z) < 1.2 && X * h.v > 0 && Math.abs(X) < 4.4 && this.dodge(h, s)) { inp.mx *= .5; inp.mz = Z < 0 ? -1 : 1; break; } continue; } const X = b.x - h.x, Z = b.z - h.z, D = hyp(X, Z); if (h.team === b.team && D < (h.k === 'ban' ? .95 : 1.5) && this.dodge(h, s)) { const k = D || 1; inp.mx = clamp(inp.mx * .4 + (X || .3) / k, -1, 1); inp.mz = clamp(inp.mz * .4 + Z / k, -1, 1); break; } }
    this.full = b.energy >= 100 ? (this.full || 0) + dt : 0; if (b.energy < 100) this.pod = false;
    if (this.pod && !b.sup) inp.power = true; else if (b.energy >= 100 && !b.sup && (!this.mand || this.full > 6)) { const incoming = m.last !== b.team && now > .2; if ((S.NEXT[b.kind] ? incoming : b.kind === 'zorro' ? incoming : m.last === b.team && now < .3) && r() < .006 + s * .05) inp.power = true; }
    return inp;
  }
  /** Para salir de la pista o volver a entrar hay que pasar por la puerta. */
  ruta(b, to, sd) {
    const f = Math.abs(b.x) > W - .4, t = Math.abs(to[0]) > W; if (!f && !t) return to; const D = S.DOOR, Z = b.z * sd, sx = Math.sign(f ? b.x : to[0]); if (f && t && Math.abs(b.x) > W + .4) return to;
    if (Z < D[0] + .15 || Z > D[1] - .15) return [sx * (Math.abs(b.x) > W ? W + .7 : W - .6), (D[0] + D[1]) / 2 * sd]; return [sx * (t ? W + 1.3 : W - 1.5), clamp(to[1] * sd, D[0] + .3, D[1] - .3) * sd];
  }
  /** Cada trampa la ve o no la ve, según lo bueno que sea. */
  dodge(h, s) { const k = this.id; h.see = h.see || {}; if (h.see[k] === undefined) h.see[k] = this.rng() < s * .85; return h.see[k]; }
  /** Dónde y cuándo cortar la bola, y a quién le toca. */
  choose(m, b, mate) {
    const sd = side(b.team), pts = m.path.pts, now = m.t - m.hitAt - m.pathT, q = m.ball, s = this.s, want = m.gym ? m.gym.want : ''; if (q.out && (q.out !== 2 || b.boss)) return null;
    const fu = q.out === 2, D = (S.DOOR[0] + S.DOOR[1]) / 2; if (fu) { if (this.saleA !== m.hitAt) { this.saleA = m.hitAt; this.sale = this.rng() < .22 + s * .6; } if (!this.sale && this.quien !== 'tuya') return null; }
    const best = (k) => {
      let c = null, cs = 1e9; const v = k.speed * (k.fast > 0 ? 1.7 : 1) * (k.slow ? .5 : 1) * .92;
      for (let i = Math.max(0, Math.floor(now * 60)); i < pts.length; i += 3) {
        const o = pts[i]; if (o.p[2] * sd < .2 || o.n > 1 || (m.serve && o.n === 0)) continue; const h = o.p[1], hi = k.jump + (s > .3 ? .8 : .3); if (h > hi || h < .22) continue; if (want && !b.team && (want === 'air' ? o.n > 0 : want === 'wall' ? o.n !== 1 || o.v[2] * sd > 0 || o.p[2] * sd > L - 1.9 : h < 2.05)) continue; const t = o.t - now, x = o.p[0], z = clamp(o.p[2] * sd + .35, .7, L - .5) * sd, d = Math.max(0, (fu && Math.abs(k.x) < W ? hyp(Math.sign(x) * W - k.x, D * sd - k.z) + hyp(x - Math.sign(x) * W, z - D * sd) : hyp(x - k.x, z - k.z)) - k.reach * .55), need = d / v + .04; if (need > t + .06) continue;
        // Prefiere la bola cómoda a la altura de la cintura; de cerca, la volea; y si viene alta, el remate.
        const smash = h > 2.05 && o.v[1] < 2, near = Math.abs(z) < 5; let c0 = t * .55 + Math.abs(h - 1) * .7; if (smash) c0 = near ? .1 - s * .5 + t * .3 : 1.2 - s * .5 + t * .4; else if (o.n === 0) c0 = near ? .5 + t * .4 + Math.abs(h - 1.2) * .3 : 1.5 + t; c0 += Math.max(0, need - t * .8) * 2;
        if (c0 < cs) { cs = c0; c = { x: x - (x >= k.x ? .55 : -.55), z, t: o.t, h, smash, near, late: need > t * .85, n: o.n }; }
      }
      return c && { ...c, cost: cs };
    };
    const tuya = this.quien === 'tuya'; if (mate && this.quien === 'mia') return null; // «¡Mía!»: se aparta
    const mine = best(b); let me = !!mine; if (mate) { const o = tuya ? null : best(mate); if (o && mine) { const land = pts[Math.min(pts.length - 1, Math.max(0, Math.round(mine.t * 60)))].p[0], bias = (land * b.home > 0 ? -.35 : .35) + (mate.bot ? 0 : land * mate.home > 0 ? .5 : -.1) + (mate.bot ? 0 : clamp((m.sola - 5) / 5, 0, 1) * .9); /* si hace rato que quien juega no toca bola, se la deja */ me = mine.cost + bias < o.cost || (mine.cost + bias === o.cost && b.id < mate.id); } else if (!mine && !o) { const e = pts[pts.length - 1].p; me = tuya || hyp(e[0] - b.x, e[2] - b.z) < hyp(e[0] - mate.x, e[2] - mate.z); if (me) return { x: e[0], z: clamp(e[2] * sd, .7, L - .5) * sd, t: pts[pts.length - 1].t, mine: true, late: true, h: .5 }; } } else if (!mine) { const e = pts[pts.length - 1].p; return { x: e[0], z: clamp(e[2] * sd, .7, L - .5) * sd, t: pts[pts.length - 1].t, mine: true, late: true, h: .5 }; }
    if (!me || !mine) return null; const foes = m.men.filter((k) => k.team !== b.team), up = foes.every((k) => Math.abs(k.z) < 5.6);
    if (this.lobFor !== m.hitAt) { this.lobFor = m.hitAt; this.lob = this.rng() < (mine.smash ? 0 : up ? .2 + s * .35 : mine.late ? .4 : .07); this.short = this.rng() < (up ? 0 : s * .13); this.pared = this.rng() < (mine.late ? .16 + s * .3 : .05 + s * .07); } if (this.suave) { const f = this.suave > this.rng(); if (f) this.lob = this.short = this.pared = false; } if (this.glo) this.short = false; return { ...mine, mine: true, lob: this.glo || this.lob || this.short, pared: this.pared && !this.glo && !mine.smash && mine.n === 1 };
  }
  /** Al hueco: tan lejos como se pueda del rival mejor colocado. */
  aim(m, b, p) {
    const foes = m.men.filter((k) => k.team !== b.team), sd = side(b.team), r = this.rng, yo = foes.find((f) => !f.bot); if (yo && m.sola > 5 && r() < (m.sola - 5) / 4) { /* que la persona vuelva a tocarla */ this.ax = clamp(yo.x / (W * S.AIM) + (r() - .5) * .5, -1, 1); this.az = 0; return; } if (this.suave && r() < this.suave) { const k = foes.find((f) => !f.bot) || foes[0]; this.ax = clamp(k.x / (W * S.AIM) + (r() - .5) * .3, -1, 1); this.az = 0; return; } let bx = 0, bs = -9; for (const x of [-1, -.6, -.2, .2, .6, 1]) { const X = x * W * .8, d = Math.min(...foes.map((k) => hyp(k.x + k.vx * .3 - X, (k.z + sd * 8.5) * .35))) + r() * (1 - this.s) * 7; if (d > bs) { bs = d; bx = x; } } this.ax = bx; this.az = this.short && p.lob ? -sd : 0;
  }
  /** Posición de espera: la pareja sube y baja junta. */
  post(m, b, mate) {
    const sd = side(b.team), q = m.ball, foes = m.men.filter((k) => k.team !== b.team); let x, z; const theirs = m.last !== b.team;
    const deep = foes.some((k) => Math.abs(k.z) > 7.6), land = m.path && m.path.land, lobbed = m.last === b.team && land && Math.abs(land.p[2]) > 9.4;
    z = theirs ? (Math.abs(b.z) < 5.2 ? 3.7 : 9) : lobbed || deep ? 3.5 + (1 - this.s) * 1.6 : 8.4; if (this.s < .2) z = Math.max(z, 6);
    if (this.ord) z = this.ord > 0 ? 3.2 : 9; // lo que le ha pedido su pareja: a la red o atrás
    if (mate) { const own = mate.bot ? b.home : (Math.sign(mate.x - (b.home > 0 ? .8 : -.8)) || 1) * -1; if (!mate.bot) b.home = own; x = own * (this.quien === 'tuya' ? 1.2 : 3) + clamp(q.p[0], -4, 4) * .28; } else { x = clamp(q.p[0], -5, 5) * .3; z = Math.max(z, theirs ? 7.6 : 5.4); }
    return [x, z * sd];
  }
}
