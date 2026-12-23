import type { Mat } from '../config/objects';
import type { VehicleDef } from '../config/vehicles';
import { WORLDS } from '../config/worlds';
import { clamp } from '../core/rng';

const hz = (n: number): number => 440 * Math.pow(2, (n - 69) / 12);

/** Everything you hear is synthesised here. Zero samples, zero licences, zero kilobytes of audio. */
export class AudioEngine {
  private ctx: AudioContext | null = null; private master!: GainNode; private mus!: GainNode; private fx!: GainNode; private noise!: AudioBuffer;
  private eng: { a: OscillatorNode; b: OscillatorNode; lfo: OscillatorNode; lg: GainNode; f: BiquadFilterNode; g: GainNode; ng: GainNode } | null = null;
  private vMusic = 0.6; private vFx = 0.9; private muted = new Set<string>(); private last = new Map<string, number>(); private voices = 0;
  private next = 0; private step = 0; private world = 0; private playing = false; heat = 0; bossMode = false; private bar = 0; private mel: number[] = [];

  /** Must be called from a user gesture. Safe to call often. */
  unlock(): void {
    if (!this.ctx) {
      const C = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; if (!C) return;
      const c = (this.ctx = new C()); const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5;
      this.master = c.createGain(); this.mus = c.createGain(); this.fx = c.createGain(); this.mus.connect(this.master); this.fx.connect(this.master); this.master.connect(comp); comp.connect(c.destination);
      this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.volumes(this.vMusic, this.vFx); this.apply();
    }
    if (this.ctx.state === 'suspended' && !this.muted.size) void this.ctx.resume();
  }
  volumes(m: number, f: number): void { this.vMusic = m; this.vFx = f; if (this.ctx) { this.mus.gain.value = m * m * 0.5; this.fx.gain.value = f * f * 0.9; } }
  /** Several things may want silence at once (ad, hidden tab, platform). All of them must let go. */
  mute(why: string, on: boolean): void { if (on) this.muted.add(why); else this.muted.delete(why); this.apply(); }
  private apply(): void { if (!this.ctx) return; const off = this.muted.size > 0; this.master.gain.value = off ? 0 : 1; if (off) void this.ctx.suspend(); else void this.ctx.resume(); }
  get silent(): boolean { return this.muted.size > 0; }

  private ok(k: string, gap: number): boolean { if (!this.ctx || this.muted.size || this.vFx <= 0 || this.voices > 26) return false; const t = this.ctx.currentTime; if (t - (this.last.get(k) ?? -9) < gap) return false; this.last.set(k, t); return true; }
  private tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, when = 0, out: AudioNode = this.fx, attack = 0.004): void {
    const c = this.ctx!, t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.max(20, f0), t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02); if (out === this.fx) { this.voices++; o.onended = () => { this.voices--; }; }
  }
  private hiss(type: BiquadFilterType, f0: number, f1: number, dur: number, vol: number, q = 1, when = 0, out: AudioNode = this.fx): void {
    const c = this.ctx!, t = c.currentTime + when, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + dur + 0.02); if (out === this.fx) { this.voices++; s.onended = () => { this.voices--; }; }
  }

  smash(m: Mat, tier: number, combo: number, voice?: string): void {
    if (!this.ok('smash' + tier, 0.035)) return;
    const p = Math.random() * 0.24 + 0.88, big = 1 - tier * 0.11, v = 0.2 + tier * 0.07;
    switch (m) {
      case 'wood': this.hiss('bandpass', 1500 * p * big, 240, 0.13 + tier * 0.05, v * 1.7, 1.4); this.tone('triangle', 330 * p * big, 90, 0.12, v); this.hiss('bandpass', 900 * p, 300, 0.08, v, 3, 0.05); break;
      case 'metal': for (const k of [1, 1.51, 2.37]) this.tone('square', 520 * k * p * big, 500 * k * p * big, 0.22 + tier * 0.07, v * 0.24); this.hiss('highpass', 3200, 1600, 0.07, v); break;
      case 'glass': this.hiss('highpass', 5200, 2600, 0.24, v * 0.9); for (let i = 0; i < 5; i++) this.tone('sine', (1900 + Math.random() * 2800) * big, 1500, 0.12, v * 0.3, i * 0.026); break;
      case 'plastic': this.tone('square', 420 * p * big, 150, 0.09, v * 0.55); this.hiss('bandpass', 2100 * p, 800, 0.06, v, 2); break;
      case 'stone': this.hiss('lowpass', 1300 * big, 160, 0.22 + tier * 0.09, v * 1.9); this.tone('sine', 150 * p * big, 48, 0.18 + tier * 0.05, v * 1.4); break;
      case 'squeak': this.tone('sine', 900 * p, 1700 * p, 0.09, v * 0.9); this.tone('sine', 1500 * p, 620 * p, 0.13, v * 0.8, 0.09); break;
      case 'soft': this.tone('sine', 260 * p, 110, 0.13, v * 1.3); this.hiss('lowpass', 700, 200, 0.1, v); break;
      case 'paper': for (let i = 0; i < 3; i++) this.hiss('highpass', 2400 * p, 3800, 0.05, v * 0.9, 1, i * 0.035); break;
      case 'ice': this.hiss('highpass', 4200, 6400, 0.11, v * 0.8); this.tone('triangle', 1300 * p * big, 2100, 0.09, v * 0.5); this.tone('triangle', 1750 * p * big, 900, 0.1, v * 0.4, 0.05); break;
      case 'plant': this.hiss('bandpass', 2600 * p, 700, 0.15, v * 1.1, 0.8); this.tone('triangle', 210 * p, 80, 0.08, v * 0.7); break;
    }
    if (tier >= 3) { this.tone('sine', 95, 28, 0.42 + tier * 0.09, 0.4 + tier * 0.05); this.hiss('lowpass', 700, 70, 0.5 + tier * 0.1, 0.4); }
    // the combo hides a scale: a good streak plays itself a tune
    if (combo > 1) { const sc = WORLDS[this.world].music.scale, n = Math.min(combo - 2, 19); this.tone('triangle', hz(WORLDS[this.world].music.root + 24 + sc[n % sc.length] + 12 * Math.floor(n / sc.length)), hz(WORLDS[this.world].music.root + 24 + sc[n % sc.length] + 12 * Math.floor(n / sc.length)), 0.13, 0.1); }
    if (voice) this.voice(voice);
  }
  /** A piece joins the band: one step up the scale each time. */
  stick(n: number): void { if (this.ok('stick', 0.05)) this.tone('triangle', 190 * Math.pow(2, [0, 2, 4, 7, 9][n % 5] / 12 + Math.floor(n / 5) / 4), 90, 0.09, 0.2); }
  fire(left: number): void { if (this.ok('fire', 0.03)) { this.hiss('bandpass', 900 - left * 8, 260, 0.13, 0.4); this.tone('square', 130 + left * 4, 45, 0.1, 0.22); } }
  voice(k: string): void {
    if (!this.ok('voice', 0.16)) return; const p = 0.85 + Math.random() * 0.4;
    if (k === 'moo') { this.tone('sawtooth', 150 * p, 205 * p, 0.2, 0.13); this.tone('sawtooth', 205 * p, 105 * p, 0.5, 0.13, 0.18); }
    if (k === 'quack') { this.tone('sawtooth', 640 * p, 380 * p, 0.09, 0.13); this.tone('square', 560 * p, 330 * p, 0.1, 0.07, 0.11); }
    if (k === 'honk') { this.tone('square', 392 * p, 385 * p, 0.17, 0.1); this.tone('square', 494 * p, 488 * p, 0.17, 0.1); }
    if (k === 'scream') this.tone('triangle', 780 * p, 1650 * p, 0.28, 0.17);
  }
  clank(v: number, m: string): void { if (!this.ok('clank', 0.09)) return; const q = clamp(v / 30, 0.15, 1); this.tone('sine', m === 'metal' || m === 'glass' ? 210 : 130, 55, 0.14, 0.45 * q); this.tone('square', 300, 270, 0.07, 0.08 * q); this.hiss('bandpass', 900, 300, 0.07, 0.3 * q, 2); }
  coin(n: number): void { if (!this.ok('coin', 0.045)) return; const f = 988 * Math.pow(2, Math.min(n, 12) / 24); this.tone('square', f, f, 0.05, 0.045); this.tone('square', f * 1.335, f * 1.335, 0.12, 0.045, 0.05); }
  boom(big: boolean): void { if (!this.ok('boom', 0.06)) return; this.hiss('lowpass', big ? 1500 : 2200, 60, big ? 0.9 : 0.45, big ? 0.9 : 0.55); this.tone('sine', big ? 110 : 160, 26, big ? 0.7 : 0.35, 0.7); }
  thud(): void { if (this.ok('thud', 0.1)) { this.tone('sine', 120, 38, 0.22, 0.5); this.hiss('lowpass', 500, 90, 0.16, 0.35); } }
  spring(): void { if (this.ok('spring', 0.1)) { this.tone('sine', 190, 880, 0.26, 0.3); this.tone('triangle', 380, 1500, 0.2, 0.1, 0.04); } }
  ui(k: 'tap' | 'no' | 'buy' | 'equip'): void { if (!this.ok('ui', 0.03)) return; if (k === 'tap') this.tone('triangle', 520, 780, 0.07, 0.2); if (k === 'no') { this.tone('square', 190, 150, 0.12, 0.1); this.tone('square', 150, 115, 0.14, 0.1, 0.1); } if (k === 'buy') { [659, 880, 1319].forEach((f, i) => this.tone('square', f, f, 0.09, 0.07, i * 0.06)); this.hiss('highpass', 5000, 7000, 0.12, 0.08); } if (k === 'equip') { this.tone('triangle', 440, 440, 0.06, 0.2); this.tone('triangle', 660, 660, 0.1, 0.2, 0.06); } }
  combo(i: number): void { if (!this.ctx || this.muted.size) return; const r = 60 + i * 2; [0, 4, 7, 12].slice(0, 2 + Math.min(2, i)).forEach((n, k) => this.tone('sawtooth', hz(r + n), hz(r + n), 0.2, 0.075, k * 0.05)); this.kazoo(hz(r + 12), 0.25, 0.1); }
  /** Official instrument of the resistance. */
  private kazoo(f: number, d: number, when = 0, vol = 0.07): void { this.tone('sawtooth', f * 0.96, f * 1.01, d, vol, when); this.tone('square', f * 1.005, f * 0.995, d, vol * 0.5, when); }
  level(): void { if (!this.ctx || this.muted.size) return; [0, 4, 7, 12, 16].forEach((n, i) => this.tone('square', hz(67 + n), hz(67 + n), 0.13, 0.08, i * 0.06)); }
  evolve(): void { if (!this.ctx || this.muted.size) return; this.hiss('bandpass', 300, 5200, 0.7, 0.35, 1.5); this.tone('sawtooth', 80, 640, 0.7, 0.13); [0, 4, 7, 12, 7, 12, 16].forEach((n, i) => this.kazoo(hz(60 + n), i === 6 ? 0.6 : 0.13, 0.65 + i * 0.11, 0.1)); this.boom(true); }
  fanfare(): void { if (!this.ctx || this.muted.size) return; [0, 0, 0, 4, 7, 4, 7, 12].forEach((n, i) => { this.kazoo(hz(60 + n), i === 7 ? 0.7 : 0.13, i * 0.14, 0.11); this.tone('square', hz(48 + n), hz(48 + n), 0.13, 0.06, i * 0.14); }); }
  sad(): void { if (!this.ctx || this.muted.size) return; [7, 6, 5, 4].forEach((n, i) => this.kazoo(hz(55 + n), i === 3 ? 0.8 : 0.24, i * 0.27, 0.13)); }
  hurt(): void { if (this.ok('hurt', 0.15)) { this.tone('sawtooth', 320, 90, 0.22, 0.22); this.hiss('bandpass', 800, 300, 0.14, 0.4); } }
  alarm(): void { if (!this.ctx || this.muted.size) return; for (let i = 0; i < 3; i++) { this.tone('square', 440, 660, 0.2, 0.09, i * 0.42); this.tone('square', 660, 440, 0.2, 0.09, i * 0.42 + 0.21); } }
  tell(): void { if (this.ok('tell', 0.3)) { this.tone('sawtooth', 220, 440, 0.5, 0.13); } }
  dizzy(): void { if (this.ok('dizzy', 0.3)) for (let i = 0; i < 5; i++) this.tone('sine', 1250 + (i % 2) * 320, 1150 + (i % 2) * 320, 0.1, 0.12, i * 0.1); }
  ability(id: string): void {
    if (!this.ctx || this.muted.size) return;
    if (id === 'hop' || id === 'lowgrav') this.spring(); else if (id === 'wave') { this.hiss('lowpass', 400, 3200, 0.5, 0.6); this.tone('sine', 300, 90, 0.4, 0.3); } else if (id === 'hammer') { this.thud(); this.boom(false); } else if (id === 'multi') { this.voice('quack'); this.tone('sawtooth', 330, 200, 0.3, 0.2, 0.1); } else if (id === 'shield') { this.tone('sine', 220, 330, 0.5, 0.25); this.tone('sawtooth', 65, 55, 0.7, 0.12); } else if (id === 'giant' || id === 'worldbreak') { this.tone('sawtooth', 70, 210, 0.8, 0.25); this.hiss('lowpass', 200, 900, 0.8, 0.5); } else { this.hiss('bandpass', 500, 3400, 0.5, 0.5, 1.2); this.tone('sawtooth', 110, 440, 0.4, 0.13); }
  }
  whoosh(): void { if (this.ok('whoosh', 0.3)) this.hiss('bandpass', 600, 3400, 0.4, 0.42, 1); }
  goat(): void { if (!this.ctx || this.muted.size) return; for (let i = 0; i < 8; i++) this.tone('sawtooth', 390 + (i % 2) * 65, 370 + (i % 2) * 65, 0.075, 0.11, 0.05 + i * 0.07); for (let i = 0; i < 7; i++) this.coinAt(0.5 + i * 0.05, i); }
  private coinAt(w: number, i: number): void { const f = 988 * Math.pow(2, i / 12); this.tone('square', f, f * 1.33, 0.09, 0.05, w); }

  // engine: two detuned oscillators, a wobble and some road noise
  engine(on: boolean, v?: VehicleDef, speed = 0, turbo = false, drift = 0): void {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    if (!this.eng) {
      if (!on) return; const a = c.createOscillator(), b = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), f = c.createBiquadFilter(), g = c.createGain(), n = c.createBufferSource(), nf = c.createBiquadFilter(), ng = c.createGain();
      f.type = 'lowpass'; g.gain.value = 0; ng.gain.value = 0; n.buffer = this.noise; n.loop = true; nf.type = 'bandpass'; nf.frequency.value = 2300; nf.Q.value = 3.2; lfo.connect(lg); lg.connect(a.frequency); lg.connect(b.frequency); a.connect(f); b.connect(f); f.connect(g).connect(this.fx); n.connect(nf).connect(ng).connect(this.fx); a.start(); b.start(); lfo.start(); n.start(); this.eng = { a, b, lfo, lg, f, g, ng };
    }
    const e = this.eng;
    if (!on || !v) { e.g.gain.setTargetAtTime(0, t, 0.06); e.ng.gain.setTargetAtTime(0, t, 0.05); return; }
    const s = clamp(speed, 0, 1.8), base = v.engine.freq * (0.7 + s * 0.95 + (turbo ? 0.35 : 0));
    if (e.a.type !== v.engine.type) { e.a.type = v.engine.type; e.b.type = v.engine.type; }
    e.a.frequency.setTargetAtTime(base, t, 0.05); e.b.frequency.setTargetAtTime(base * 1.503, t, 0.05); e.lfo.frequency.setTargetAtTime(v.engine.wobble * (0.7 + s), t, 0.1); e.lg.gain.setTargetAtTime(base * 0.07, t, 0.1);
    e.f.frequency.setTargetAtTime(260 + s * 750 + (turbo ? 900 : 0), t, 0.08); e.g.gain.setTargetAtTime(0.055 + s * 0.035 + (turbo ? 0.03 : 0), t, 0.08); e.ng.gain.setTargetAtTime(clamp((Math.abs(drift) - 4) * 0.012, 0, 0.12), t, 0.05);
  }

  // music: a 16-step sequencer that gets busier as the player does
  music(world: number): void { this.world = world; if (!this.playing) { this.playing = true; this.step = 0; this.bar = 0; if (this.ctx) this.next = this.ctx.currentTime + 0.1; } this.mel = []; }
  stopMusic(): void { this.playing = false; }
  tick(): void {
    const c = this.ctx; if (!c || !this.playing || this.muted.size) return; if (this.vMusic <= 0) { this.next = 0; return; }
    if (this.next < c.currentTime - 0.2) this.next = c.currentTime + 0.05;
    const m = WORLDS[this.world].music, bpm = m.bpm * (this.bossMode ? 1.12 : 1), sp = 60 / bpm / 4;
    while (this.next < c.currentTime + 0.14) { this.note(this.step, this.next - c.currentTime, m, sp); this.step++; if (this.step === 16) { this.step = 0; this.bar++; } this.next += sp * (this.step % 2 ? 1.12 : 0.88); }
  }
  private note(i: number, w: number, m: (typeof WORLDS)[number]['music'], sp: number): void {
    const o = this.mus, h = this.heat, deg = [0, 0, 3, 4][Math.floor(this.bar / 2) % 4], sc = m.scale, at = (n: number): number => sc[((n % sc.length) + sc.length) % sc.length] + 12 * Math.floor(n / sc.length), root = m.root + (this.bossMode ? -2 : 0);
    if (i % 4 === 0 || (h > 0.6 && i === 14)) { this.tone('sine', 150, 42, 0.17, 0.85, w, o); }
    if (i === 4 || i === 12) { this.hiss('bandpass', 1900, 1200, 0.13, 0.55, 0.8, w, o); this.tone('triangle', 230, 150, 0.08, 0.3, w, o); }
    if (i % 2 === 0 || h > 0.35) this.hiss('highpass', 7500, 9000, i % 4 === 2 ? 0.09 : 0.03, 0.17, 1, w, o);
    if ([0, 3, 6, 8, 11, 14].includes(i)) { const f = hz(root - 12 + at(deg) + (i === 14 ? 7 : i === 6 ? 12 : 0)); this.tone('sawtooth', f, f, sp * 1.7, 0.24, w, o); this.tone('square', f, f, sp * 1.2, 0.09, w, o); }
    if (i % 4 === 2) for (const n of [0, 2, 4]) { const f = hz(root + 12 + at(deg + n)); this.tone('triangle', f, f, sp * 1.3, 0.12, w, o); }
    // tuba oom-pah and kazoo lead: this is a serious game
    if (i === 0) { if (this.bar % 4 === 0 || !this.mel.length) { let n = 4; this.mel = Array.from({ length: 32 }, (_, k) => { if (k % 2 && Math.random() < 0.62) return -99; if (k % 8 === 7) return -99; n = clamp(n + Math.round((Math.random() - 0.5) * 4), 0, 9); return n; }); } }
    const k = this.mel[(this.bar % 2) * 16 + i]; const rest = this.bar % 8 < 2 && h < 0.3;
    if (k !== undefined && k > -99 && !rest) { const f = hz(root + 12 + at(k + (deg === 0 ? 0 : 1))); this.tone(m.lead, f * 0.985, f, sp * 1.5, 0.095, w, o, 0.012); if (h > 0.45) this.tone('sawtooth', f * 2.01, f * 2, sp * 0.8, 0.028, w, o); }
    if (h > 0.7 && i % 2) { const f = hz(root + 24 + at(deg + (i % 5))); this.tone('square', f, f, sp * 0.7, 0.045, w, o); }
  }
}
