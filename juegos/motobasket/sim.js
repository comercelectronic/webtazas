/* Moto Dunk — reglas y física (sin dibujo). Vista lateral: x horizontal, y altura.
   El equipo 0 ataca la canasta derecha y el 1 la izquierda. */
(function (root) {
  'use strict';
  var WALL = 16, RAMP = 12.5, RIM_Y = 6.2, RIM_X = 11.9, RIM_R = .95, BOARD_X = 13.1, BALL_R = .5;
  var G = 30, BG = 22, VMAX = 13;
  var floor = function (x) { var d = Math.abs(x) - RAMP; return d > 0 ? d * d * .28 : 0; };
  var slope = function (x) { var d = Math.abs(x) - RAMP; return d > 0 ? Math.sign(x) * d * .56 : 0; };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var side = function (team) { return team === 0 ? 1 : -1; };

  function Match(opts) {
    this.time = opts.time || 75;
    this.rng = opts.rng || Math.random;
    this.score = [0, 0];
    this.events = [];
    this.bikes = [this.bike(0), this.bike(1)];
    this.ball = { x: 0, y: 9, vx: 0, vy: 0, holder: -1, last: -1, lastT: 9, dist: 0, bonus: 0, sure: false, dead: false };
    this.pause = 0; this.over = false; this.golden = false; this.started = false;
    this.reset(-1);
  }
  Match.prototype = {
    bike: function (team) { return { team: team, x: 0, y: 0, vx: 0, vy: 0, dir: 1, ang: 0, flip: 0, flipDir: 1, ground: true, jumps: 0, stun: 0, dash: 0, dashCd: 0, safe: 0, charge: -1, bonus: 0, speed: 1, pj: false, pa: false }; },
    emit: function (type, data) { this.events.push(Object.assign({ type: type }, data)); },
    /** Coloca las motos. to: equipo que saca con el balón, o -1 para salto entre dos. */
    reset: function (to) {
      var self = this;
      this.bikes.forEach(function (b) {
        var s = side(b.team);
        Object.assign(b, { x: -s * (to === b.team ? 11 : to < 0 ? 7 : 2), y: 0, vx: 0, vy: 0, dir: s, ang: 0, flip: 0, ground: true, jumps: 0, stun: 0, dash: 0, dashCd: 0, safe: 1.5, charge: -1, bonus: 0 });
        b.y = floor(b.x);
        // Quien defiende sale delante de su propio campo, nunca encima del que saca.
        if (to >= 0 && to !== b.team) { b.x = -s * 2; b.dir = s; }
        void self;
      });
      Object.assign(this.ball, { x: 0, y: 8, vx: 0, vy: 3, holder: to, last: -1, lastT: 9, bonus: 0, sure: false, dead: false });
    },
    /** Franja verde de la barra de tiro: más estrecha cuanto más lejos. */
    zone: function (b) {
      var d = Math.abs(side(b.team) * RIM_X - b.x);
      return { c: .74, w: clamp(.36 - d * .0105, .12, .36) };
    },
    meter: function (b) { var t = (b.charge / .62) % 2; return t < 1 ? t : 2 - t; },

    shoot: function (b) {
      var z = this.zone(b), m = this.meter(b), ball = this.ball;
      var off = Math.max(0, Math.abs(m - z.c) - z.w / 2), good = off === 0;
      var tx = side(b.team) * RIM_X, d = Math.abs(tx - b.x);
      // Un fallo por poco puede entrar de rebote; uno grande se va lejos.
      if (!good) tx += (m < z.c ? -1 : 1) * side(b.team) * (.55 + off * 5) * (.8 + this.rng() * .4);
      var x0 = b.x, y0 = b.y + 2.1, top = Math.max(y0, RIM_Y) + 1.7 + d * .11;
      var vy = Math.sqrt(2 * BG * (top - y0)), t = vy / BG + Math.sqrt(2 * (top - RIM_Y) / BG);
      Object.assign(ball, { holder: -1, x: x0, y: y0, vy: vy, vx: (tx - x0) / t, last: b.team, lastT: 0, dist: d, bonus: b.bonus, sure: good });
      b.charge = -1; b.bonus = 0;
      this.emit('shot', { team: b.team, good: good });
    },
    drop: function (b) {
      var ball = this.ball;
      if (ball.holder !== b.team) return;
      Object.assign(ball, { holder: -1, x: b.x, y: b.y + 2, vx: -b.vx * .3 + (this.rng() - .5) * 6, vy: 9, last: b.team, lastT: 0, sure: false, bonus: 0, dist: 0 });
      b.charge = -1; b.bonus = 0;
    },
    basket: function (team, pts, kind) {
      this.score[team] += pts;
      this.ball.dead = true;
      this.pause = 1.9; this.nextTo = 1 - team;
      this.emit('basket', { team: team, pts: pts, kind: kind });
      if (this.golden) this.finish();
    },
    finish: function () { if (this.over) return; this.over = true; this.emit('end', { score: this.score.slice() }); },

    stepBike: function (b, inp, dt) {
      var ball = this.ball, has = ball.holder === b.team;
      var jump = inp.j && !b.pj, act = inp.a && !b.pa, rel = !inp.a && b.pa;
      b.pj = !!inp.j; b.pa = !!inp.a;
      b.stun = Math.max(0, b.stun - dt); b.safe = Math.max(0, b.safe - dt);
      b.dash = Math.max(0, b.dash - dt); b.dashCd = Math.max(0, b.dashCd - dt);
      var ok = b.stun <= 0, mx = ok ? (inp.r ? 1 : 0) - (inp.l ? 1 : 0) : 0;
      if (mx) b.dir = mx;

      if (b.dash > 0) b.vx = b.dir * 21;
      else {
        var top = VMAX * b.speed * (b.charge >= 0 ? .5 : has ? .84 : 1), acc = b.ground ? (mx ? 38 : 20) : (mx ? 24 : 3);
        var want = mx * top, dv = want - b.vx;
        b.vx += clamp(dv, -acc * dt, acc * dt);
      }
      if (ok && jump) {
        if (b.ground) { b.vy = 14 + Math.max(0, slope(b.x) * b.vx * .5); b.ground = false; b.jumps = 1; this.emit('jump', { team: b.team }); }
        else if (b.jumps < 2) { b.vy = 13; b.jumps = 2; b.flip = .001; b.flipDir = mx ? (mx === b.dir ? 1 : -1) : -1; this.emit('flip', { team: b.team }); }
      }
      if (ok && has) {
        if (act) b.charge = 0;
        else if (b.charge >= 0) { b.charge += dt; if (rel || b.charge > 3) this.shoot(b); }
      } else {
        b.charge = -1;
        if (ok && act && b.dashCd <= 0) { b.dash = .17; b.dashCd = 2.2; this.emit('dash', { team: b.team }); }
      }

      b.x += b.vx * dt;
      if (Math.abs(b.x) > WALL - .9) { b.x = Math.sign(b.x) * (WALL - .9); b.vx *= -.25; }
      var f = floor(b.x);
      if (b.ground) {
        b.y = f; b.vy = slope(b.x) * b.vx;
        b.ang += (Math.atan(slope(b.x)) - b.ang) * Math.min(1, dt * 14);
      } else {
        b.vy -= G * dt; b.y += b.vy * dt;
        b.ang += (clamp(b.vy * .02 * b.dir, -.3, .3) - b.ang) * Math.min(1, dt * 6);
        if (b.flip > 0 && b.flip < 1) {
          b.flip = Math.min(1, b.flip + dt / .55);
          if (b.flip === 1) { b.flip = 0; b.bonus = 1; this.emit('trick', { team: b.team }); }
        }
        if (b.y <= f && b.vy < slope(b.x) * b.vx + .01) {
          b.y = f; b.ground = true; b.jumps = 0;
          var bad = b.flip > .18 && b.flip < .8;
          if (!bad && b.flip >= .8) { b.bonus = 1; this.emit('trick', { team: b.team }); }
          b.flip = 0;
          if (bad) { this.drop(b); b.stun = .9; b.vx *= .3; this.emit('crash', { team: b.team }); } else this.emit('land', { team: b.team, v: -b.vy });
          // El premio de la voltereta solo dura en el suelo si llevas el balón.
          if (ball.holder !== b.team) b.bonus = 0;
        }
      }
    },

    step: function (dt, inputs) {
      var self = this, A = this.bikes[0], B = this.bikes[1], ball = this.ball;
      if (this.over) inputs = [{}, {}];
      if (this.pause > 0) {
        this.pause -= dt;
        if (this.pause <= 0 && !this.over) { this.reset(this.nextTo); this.emit('restart', {}); }
      } else if (!this.over && !this.golden) {
        this.time -= dt;
        // Un tiro en el aire cuenta aunque suene la bocina.
        if (this.time <= 0) {
          this.time = 0;
          if (ball.holder >= 0 || ball.lastT > 1.6 || ball.last < 0) {
            if (this.score[0] === this.score[1]) { this.golden = true; this.emit('golden', {}); } else this.finish();
          }
        }
      }
      this.bikes.forEach(function (b, i) { self.stepBike(b, inputs[i] || {}, dt); });

      // Choque entre motos y robo con embestida.
      var dx = B.x - A.x, dy = B.y - A.y;
      if (Math.abs(dx) < 1.9 && Math.abs(dy) < 1.7) {
        this.bikes.forEach(function (b, i) {
          var o = self.bikes[1 - i];
          if (b.dash > 0 && o.safe <= 0 && o.stun <= 0) {
            o.stun = .55; o.safe = 1.5; o.vx = b.dir * 9;
            if (ball.holder === o.team) { o.charge = -1; o.bonus = 0; ball.holder = b.team; b.safe = 1.8; self.emit('steal', { team: b.team }); } else self.emit('hit', { team: b.team });
            b.dash = 0;
          }
        });
        // Tapón: en el aire, quien llega más alto le quita el balón al que lo lleva.
        this.bikes.forEach(function (b) {
          var o = self.bikes[1 - b.team];
          if (ball.holder === o.team && o.safe <= 0 && b.stun <= 0 && !b.ground && !o.ground && b.y > o.y + .15) { o.safe = 1; self.drop(o); ball.lastT = 0; self.emit('block', { team: b.team }); }
        });
        if (Math.abs(dx) < 1.4) { var p = (1.4 - Math.abs(dx)) * (dx < 0 ? -1 : 1) * Math.min(1, dt * 12); A.x -= p / 2; B.x += p / 2; }
      }
      this.stepBall(dt);
    },

    stepBall: function (dt) {
      var ball = this.ball, self = this;
      ball.lastT += dt;
      if (ball.holder >= 0) {
        var h = this.bikes[ball.holder], s = side(h.team);
        ball.x = h.x + h.dir * .25; ball.y = h.y + 2.35; ball.vx = h.vx; ball.vy = h.vy;
        // Mate: llegar con el balón por encima del aro.
        if (!ball.dead && this.pause <= 0 && !this.over && Math.abs(ball.x - s * RIM_X) < 1.05 && ball.y > RIM_Y + .6 && h.stun <= 0) {
          Object.assign(ball, { holder: -1, x: s * RIM_X, y: RIM_Y, vx: 0, vy: -13, last: h.team, lastT: 0 });
          h.charge = -1; h.bonus = 0; h.flip = 0; h.vy = Math.max(h.vy, 3);
          this.basket(h.team, 3, 'dunk');
        }
        return;
      }
      var py = ball.y;
      ball.vy -= BG * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      [1, -1].forEach(function (s) {
        var cx = s * RIM_X;
        if (py >= RIM_Y && ball.y < RIM_Y && Math.abs(ball.x - cx) < RIM_R - .12) {
          if (!ball.dead && self.pause <= 0 && !self.over) {
            var team = s === 1 ? 0 : 1, own = ball.last !== team;
            var pts = (own ? 2 : ball.dist > 13 ? 3 : 2) + (own ? 0 : ball.bonus);
            ball.vx *= .15; ball.vy *= .55; ball.sure = false;
            self.basket(team, pts, own ? 'own' : ball.dist > 13 ? 'three' : 'two');
          }
          return;
        }
        if (ball.sure || ball.dead) return;
        [cx - RIM_R, cx + RIM_R].forEach(function (rx) {
          var ax = ball.x - rx, ay = ball.y - RIM_Y, l = Math.hypot(ax, ay);
          if (l < BALL_R && l > 0) {
            ax /= l; ay /= l; ball.x = rx + ax * BALL_R; ball.y = RIM_Y + ay * BALL_R;
            var vn = ball.vx * ax + ball.vy * ay;
            if (vn < 0) { ball.vx -= 1.6 * vn * ax; ball.vy -= 1.6 * vn * ay; self.emit('rim', {}); }
          }
        });
        if (ball.y > RIM_Y - .2 && ball.y < 9.2 && Math.abs(ball.x - s * BOARD_X) < BALL_R && ball.vx * s > 0) { ball.x = s * (BOARD_X - BALL_R); ball.vx *= -.55; self.emit('rim', {}); }
      });
      if (Math.abs(ball.x) > WALL - BALL_R) { ball.x = Math.sign(ball.x) * (WALL - BALL_R); ball.vx *= -.6; }
      var f = floor(ball.x) + BALL_R;
      if (ball.y < f) {
        ball.y = f; ball.sure = false; ball.bonus = 0; ball.dist = 0;
        if (ball.vy < -2) this.emit('bounce', { v: -ball.vy });
        ball.vy = Math.abs(ball.vy) * .68; ball.vx = ball.vx * .8 - slope(ball.x) * 3;
        if (ball.vy < 1.2) ball.vy = 0;
      }
      if (ball.dead || this.pause > 0 || this.over) return;
      this.bikes.forEach(function (b) {
        if (ball.holder >= 0 || b.stun > 0 || (ball.last === b.team && ball.lastT < .55)) return;
        if (Math.hypot(ball.x - b.x, (ball.y - b.y - 1.5) * .9) < 1.55) {
          var block = ball.last === 1 - b.team && ball.lastT < 1.6 && ball.y > 2.5;
          ball.holder = b.team; b.safe = 1;
          self.emit(block ? 'block' : 'pick', { team: b.team });
        }
      });
    },
  };

  /** Rival. s: de 0 (torpe) a 1 (muy bueno). */
  function Bot(team, s, rng) { this.team = team; this.s = s; this.rng = rng || Math.random; this.t = 0; this.plan = null; this.in = {}; this.tap = 0; }
  Bot.prototype.think = function (m, dt) {
    var b = m.bikes[this.team], o = m.bikes[1 - this.team], ball = m.ball, s = this.s, r = this.rng, inp = this.in;
    var sd = side(this.team), rim = sd * RIM_X;
    if (inp.j) { this.tap -= dt; if (this.tap <= 0) inp.j = false; }
    var self = this, hop = function () { if (!inp.j) { inp.j = true; self.tap = .06; } };
    var go = function (x) { var d = x - b.x; inp.l = d < -.5; inp.r = d > .5; };
    var mine = ball.holder === this.team;
    if (!mine) { this.plan = null; if (inp.a && b.dash <= 0) inp.a = false; }
    this.t -= dt;
    var tick = this.t <= 0;
    if (tick) this.t = .34 - .24 * s;

    if (mine) {
      if (!this.plan) this.plan = { dunk: r() < .12 + .3 * s, d: r() < .15 + .2 * s ? 14 + r() * 2 : 4 + r() * 6, flip: r() < s * .6, aim: 0 };
      var d = Math.abs(rim - b.x), p = this.plan;
      if (b.charge >= 0) {
        inp.l = inp.r = false;
        var z = m.zone(b), me = m.meter(b);
        if (b.charge > .3 && Math.abs(me - (z.c + p.aim)) < .035) inp.a = false;
        return inp;
      }
      if (p.dunk) {
        go(rim);
        if (b.ground && d < 6.6 && d > 3.2 && b.vx * sd > 6) hop();
        else if (!b.ground && b.jumps === 1 && b.vy < 3) hop();
        else if (b.ground && d < 2.4) { p.dunk = false; p.d = 5; }
      } else if (d > p.d + 1 || d < 2.5) go(d < 2.5 ? rim - sd * 5 : rim);
      else if (p.flip && b.ground && !b.bonus) { hop(); }
      else if (p.flip && !b.ground && b.jumps === 1 && b.vy < 6) { hop(); p.flip = false; }
      else if (b.ground) { p.aim = (r() - .5) * 2 * (.34 - .27 * s); inp.a = true; }
      // Esquiva la embestida saltando.
      if (tick && b.ground && o.dash > 0 && Math.abs(o.x - b.x) < 5 && r() < s) hop();
      return inp;
    }
    if (ball.holder >= 0) {
      if (tick) {
        this.lead = o.x + o.vx * .25 * s + side(1 - this.team) * 1.2;
        var dx = o.x - b.x;
        if (Math.abs(dx) < 4 && Math.abs(o.y - b.y) < 1.6 && b.dashCd <= 0 && (Math.sign(dx) === b.dir || Math.abs(dx) < 1.6) && o.safe <= 0 && r() < .08 + .38 * s) inp.a = true;
        if (!o.ground && b.ground && Math.abs(dx) < 4.5 && r() < s * .8) hop();
        else if (!o.ground && !b.ground && b.jumps === 1 && o.y > b.y - .5 && Math.abs(dx) < 3 && r() < s * .7) hop();
      }
      go(this.lead === undefined ? 0 : this.lead);
    } else {
      // Va adonde caerá el balón.
      if (tick || this.land === undefined) { var fall = Math.max(0, (ball.vy + Math.sqrt(Math.max(0, ball.vy * ball.vy + 2 * BG * Math.max(0, ball.y - 1.5)))) / BG); this.land = clamp(ball.x + ball.vx * fall * (.5 + .5 * s), -14, 14); }
      go(this.land);
      if (tick && b.ground && Math.abs(ball.x - b.x) < 2 && ball.y > b.y + 2.5 && ball.y < 7 && r() < .3 + .5 * s) hop();
    }
    return inp;
  };

  var api = { Match: Match, Bot: Bot, floor: floor, slope: slope, side: side, WALL: WALL, RAMP: RAMP, RIM_X: RIM_X, RIM_Y: RIM_Y, RIM_R: RIM_R, BOARD_X: BOARD_X, BALL_R: BALL_R };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SIM = api;
})(this);
