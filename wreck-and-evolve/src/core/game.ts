import { Vector3 } from 'three';
import { Analytics } from '../analytics/analytics';
import { AudioEngine } from '../audio/audio';
import { BAL, UPGRADE_MAX, upgradeCost, type UpgradeId } from '../config/balance';
import { paintOf, STYLE } from '../config/meta';
import { OBJECTS } from '../config/objects';
import { bestVehicleAt, VEHICLES, vehicleById } from '../config/vehicles';
import { WORLDS } from '../config/worlds';
import type { Cosmetics } from '../graphics/vehicles';
import { View, type Quality } from '../graphics/view';
import { Controls } from '../input/input';
import { detectLang, monsterName, setLang, tr } from '../localization/i18n';
import type { Platform } from '../platform/platform';
import { absorb, claim, dailyConfig, dayKey, refreshMissions } from '../progression/missions';
import { freshProfile, SaveSystem } from '../save/save';
import { Bot } from '../sim/bot';
import { Sim } from '../sim/sim';
import type { Ev, Input, Mode, RunConfig, RunStats } from '../sim/types';
import { UI, type ResultInfo } from '../ui/ui';
import { clamp, fmt } from './rng';

const STEP = 1 / 60;
type State = 'menu' | 'load' | 'play' | 'pause' | 'results' | 'ad';

export class Game {
  readonly save: SaveSystem; readonly view: View; readonly ui: UI; readonly audio = new AudioEngine(); readonly stats = new Analytics(); readonly controls: Controls;
  sim: Sim | null = null; state: State = 'menu'; bot: Bot | null = null; speed = 1;
  private acc = 0; private prev = 0; private absorbed: Partial<RunStats> = {}; private saveT = 0; private uiT = 0; private hitstop = 0; private cine = 0; private coinRun = 0; private coinT = 0; private runT = 0; private slow = 0; private doubled = false; private selWorld = 0; private hintLeft = 0; private hintNow = ''; private target: { x: number; z: number } | null = null; private bossT = 0; private runs = 0; private perfT = 0;

  constructor(canvas: HTMLCanvasElement, root: HTMLElement, readonly platform: Platform) {
    this.save = new SaveSystem(platform.store()); const s = this.save.data;
    setLang(s.settings.lang || detectLang());
    this.ui = new UI(root);
    this.view = new View(canvas, s.cos); this.view.setCosmetics(s.cos, paintOf(s.cos)); this.view.reduceMotion = s.settings.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.applyQuality();
    this.controls = new Controls(this.ui.pad, document.getElementById('stick')!, document.querySelector('#stick i')!);
    this.controls.sens = s.settings.sens; this.controls.autoGas = s.settings.autoGas;
    this.controls.onPause = () => { if (this.state === 'play') this.pause(); else if (this.state === 'pause') { if (this.ui.current === 'pause') this.resume(); else this.act('back', ''); } };
    this.controls.onQuick = (i) => this.quickBuy(i);
    this.audio.volumes(s.settings.music, s.settings.sfx); platform.onMute((m) => this.audio.mute('platform', m));
    this.ui.onAct = (a, v) => this.act(a, v);
    refreshMissions(s); this.selWorld = this.defaultWorld();
    this.bind();
  }
  private bind(): void {
    const wake = (): void => this.audio.unlock(); for (const e of ['pointerdown', 'keydown', 'touchend']) addEventListener(e, wake, { passive: true });
    const skip = (): void => { if (this.cine > 0.25 && this.cine < 1.5) this.cine = 0.25; }; addEventListener('pointerdown', skip); addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'Enter') skip(); });
    addEventListener('resize', () => this.view.resize());
    document.addEventListener('visibilitychange', () => { const h = document.hidden; this.audio.mute('hidden', h); if (h) { if (this.state === 'play') this.pause(); this.persist(); } });
    addEventListener('blur', () => { if (this.state === 'play' && !this.bot) this.pause(); }); addEventListener('pagehide', () => { this.stats.track('session_ended', { seconds: Math.round(performance.now() / 1000) }); this.persist(); });
    this.view.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (this.state === 'play') this.pause(); });
    const hold = (id: string, f: (on: boolean) => void): void => { const b = document.getElementById(id)!; b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('hold'); f(true); }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(k, () => { b.classList.remove('hold'); f(false); }); b.addEventListener('contextmenu', (e) => e.preventDefault()); };
    hold('tTurbo', (on) => { this.controls.touchTurbo = on; }); hold('abil', (on) => { this.controls.touchAbility = on; }); hold('tRec', (on) => { this.controls.touchRecover = on; });
    let drag = 0; this.ui.screen.addEventListener('pointerdown', (e) => { drag = e.clientX; }); this.ui.screen.addEventListener('pointermove', (e) => { if (e.buttons && this.view.staged) { this.view.stageDrag = (e.clientX - drag) * 0.006; drag = e.clientX; } });
  }

  // ───────────────────────────── helpers
  get unlocked(): number { let n = 0; while (n < WORLDS.length - 1 && this.save.data.cleared[n]) n++; return n; }
  private defaultWorld(): number { return this.unlocked; }
  private applyQuality(): void {
    const q = this.save.data.settings.quality; let r: Quality = q === 'auto' ? 'medium' : q;
    if (q === 'auto') { const mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 8, cores = navigator.hardwareConcurrency ?? 4, mobile = matchMedia('(pointer: coarse)').matches; r = mem <= 3 || cores <= 2 ? 'low' : mobile ? (cores >= 8 && mem >= 6 ? 'medium' : 'low') : cores >= 8 ? 'high' : 'medium'; }
    this.view.autoRes = q === 'auto'; this.view.resScale = 1; this.view.setQuality(r);
  }
  persist(): void { if (this.sim) this.absorb(); this.save.write(); }
  private absorb(): void { if (!this.sim) return; for (const t of absorb(this.save.data, this.sim.stats, this.absorbed)) { this.ui.trophyToast(t); this.stats.track('mission_completed', { id: t.id }); } }

  // ───────────────────────────── flow
  async start(step: (f: number) => void): Promise<void> {
    const s = this.save.data; this.prev = performance.now(); this.booting = step;
    if (this.save.isNew) await this.play('battle', 0); else { await this.view.prepareStage(s.prof.vehicle, s.cos, step); this.welcome(); }
    this.booting = null; this.platform.loaded(); this.stats.track('game_loaded', { ms: Math.round(performance.now()), platform: this.platform.name });
    this.prev = performance.now(); requestAnimationFrame(this.loop);
  }
  private booting: ((f: number) => void) | null = null;
  private welcome(): void {
    const s = this.save.data, h = (Date.now() - s.lastSeen) / 3.6e6;
      if (s.lastSeen && h >= BAL.offlineGift.hours) { const g = Math.round(BAL.offlineGift.value * BAL.worldValue[this.unlocked]); s.prof.coins += g; this.ui.toast(`<div><b>${tr('gift', { n: fmt(g) })}</b></div>`); }
      this.menu();
  }
  /** The house bot takes the wheel: soak tests and trailer capture. Only reachable with ?debug. */
  autoplay(on: boolean, skill = 0.6, shop = true): void { this.bot = on ? new Bot(skill, shop) : null; }
  menu(): void {
    this.persist(); this.platform.gameplay(false); this.state = 'menu'; this.sim = null; this.controls.enabled = false; this.controls.release(); this.audio.engine(false); this.audio.bossMode = false; this.audio.heat = 0.1; this.audio.music(this.selWorld);
    this.ui.hud.hidden = true; this.ui.hint(null); this.ui.hideBanner(); this.selWorld = Math.min(this.selWorld, this.unlocked); this.stage(); this.ui.menu(this.save.data, this.selWorld);
  }
  private stage(): void { const s = this.save.data; this.view.showStage(s.prof.vehicle, s.cos, paintOf(s.cos)); }

  private turn = 0;
  async play(mode: Mode, world: number): Promise<void> {
    if (this.state === 'load') return; const mine = ++this.turn; this.persist(); const s = this.save.data; refreshMissions(s);
    let cfg: RunConfig = { mode, world, seed: 1 + Math.floor(Math.random() * 99999) };
    if (mode === 'campaign') { if (this.save.isNew && s.totals.runs === 0) cfg.seed = 5; cfg.objective = s.objective[world]; cfg.cleared = s.cleared[world]; }
    if (mode === 'battle') cfg = this.dropZone(s, cfg.seed);
    if (mode === 'timetrial') cfg.time = BAL.modes.timetrialSeconds;
    if (mode === 'daily') { const d = dailyConfig(this.unlocked); cfg = { mode, world: d.world, seed: d.seed, mods: d.mods, time: BAL.modes.dailySeconds, scoreGoal: d.goal }; }
    this.selWorld = cfg.world; s.totals.runs++; this.runs++;
    const best = VEHICLES.filter((v) => v.level <= s.prof.level).at(-1)!; if (!s.prof.vehicle) s.prof.vehicle = best.id;
    const sim = new Sim(cfg, s.prof); sim.assist = s.settings.assist;
    // golden gnomes already collected stay collected
    if (mode === 'campaign') for (const k of sim.pickups) if (k.kind === 'secret' && (s.secrets[cfg.world] >> k.id) & 1) k.on = false;
    if (mode !== 'campaign') for (const k of sim.pickups) if (k.kind === 'secret') k.on = false;
    this.sim = sim; this.absorbed = {}; this.doubled = false; this.acc = 0; this.cine = 0; this.runT = 0; this.bossT = 0; this.coinRun = 0; this.photo = null;
    this.state = 'load'; this.controls.enabled = false; const step = this.booting ?? ((f: number): void => this.ui.loading(f, cfg.world)); step(0);
    try { await this.view.prepare(cfg.world, s.prof.vehicle, s.prof.level, step, sim.battle ? sim.battle.rivals.map((r) => r.vehicle) : []); } catch (e) { console.error(e); this.state = 'menu'; this.sim = null; this.ui.loading(null); if (this.booting) throw e; this.menu(); this.ui.toast(`<div>${tr('loadFail')}</div>`); return; }
    if (mine !== this.turn) return;
    this.view.load(sim); this.ui.loading(null); this.prev = performance.now(); this.ui.shut(); this.ui.resetHud(); this.ui.hud.hidden = false; this.state = 'play'; this.controls.enabled = true; this.controls.release();
    this.audio.unlock(); this.audio.music(cfg.world); this.audio.bossMode = false; this.platform.gameplay(true); this.stats.track('gameplay_started', { mode }); this.stats.track('level_started', { world: cfg.world, mode });
    if (this.runs > 1 || cfg.world > 0) this.ui.shout(mode === 'campaign' || mode === 'free' ? tr('w_' + WORLDS[cfg.world].id) : tr('mode_' + mode), tr('wd_' + WORLDS[cfg.world].id), 'long');
  }
  /** Any place your level can cope with, never the same one twice running. */
  private dropZone(s: typeof this.save.data, seed: number): RunConfig { const ok = WORLDS.map((_, i) => i).filter((i) => BAL.worldStart[i] <= Math.max(1, s.prof.level) + 1), l = ok.length > 1 ? ok.filter((i) => i !== this.lastZone) : ok, world = l[seed % l.length]; this.lastZone = world; const n = s.battles, w = s.wins; return { mode: 'battle', world, seed, skill: clamp(n === 0 ? 0.05 : 0.12 + w * 0.07 - Math.max(0, n - w) * 0.015, 0.08, 1) }; }
  private lastZone = -1;
  pause(): void { if (this.state !== 'play' || !this.sim) return; this.state = 'pause'; this.controls.release(); this.controls.enabled = false; this.audio.engine(false); this.platform.gameplay(false); this.persist(); this.ui.pause(this.sim, this.canFull); }
  resume(): void { if (this.state !== 'pause') return; this.state = 'play'; this.ui.shut(); this.controls.enabled = true; this.prev = performance.now(); this.acc = 0; this.platform.gameplay(true); }
  private get canFull(): boolean { return this.platform.ownFullscreen && !!document.documentElement.requestFullscreen; }

  private finish(kind: ResultInfo['kind']): void {
    const sim = this.sim!, s = this.save.data, m = sim.cfg.mode; this.absorb();
    this.state = 'results'; this.controls.enabled = false; this.controls.release(); this.audio.engine(false); this.platform.gameplay(false); this.ui.hint(null);
    let record = false, dailyDone = false;
    if (m === 'timetrial' || m === 'survival' || m === 'endless') { record = sim.stats.score > (s.best[m] ?? 0) && sim.stats.score > 0; if (record) s.best[m] = sim.stats.score; }
    if (m === 'battle') { s.battles++; if (sim.battle!.place === 1) { s.wins++; s.ducks += 3; } record = sim.battle!.place < (s.best.battle || 99); if (record) s.best.battle = sim.battle!.place; }
    if (m === 'daily') { const k = dayKey(); if (s.dailyRun.key !== k) s.dailyRun = { key: k, score: 0, done: false }; record = sim.stats.score > s.dailyRun.score; s.dailyRun.score = Math.max(s.dailyRun.score, sim.stats.score); if (!s.dailyRun.done && sim.stats.score >= sim.cfg.scoreGoal!) { s.dailyRun.done = dailyDone = true; s.ducks += 5; } }
    if (kind === 'dead' && !(sim.battle && sim.battle.place <= 3)) this.audio.sad(); else this.audio.fanfare();
    this.stats.track('level_completed', { mode: m, world: sim.cfg.world, score: sim.stats.score, seconds: Math.round(sim.time), won: kind !== 'dead' }); this.save.write();
    this.resInfo = { kind, photo: this.photo ?? undefined, record, dailyDone, canDouble: this.platform.rewarded && !this.doubled && sim.stats.coins > 0, place: sim.battle?.place, kills: sim.battle?.kills, canRevive: this.platform.rewarded && m !== 'battle' && kind === 'dead' && !sim.revived, nextWorld: kind === 'world' && sim.cfg.world < WORLDS.length - 1 ? sim.cfg.world + 1 : null, ending: kind === 'world' && sim.cfg.world === WORLDS.length - 1 };
    if (this.resInfo.ending) this.platform.happy();
    this.ui.results(sim, this.resInfo);
  }
  private resInfo: ResultInfo | null = null;

  /** Pauses, mutes, shows, restores. The caller only gets 'done' when the platform said so. */
  private async ad(kind: 'midgame' | 'rewarded'): Promise<boolean> {
    if (this.state === 'ad') return false;
    const back = this.state; this.state = 'ad';
    const r = await this.platform.ad(kind, () => this.audio.mute('ad', true));
    this.audio.mute('ad', false); this.state = back; this.prev = performance.now(); this.acc = 0;
    if (kind === 'rewarded') { if (r === 'done') this.stats.track('rewarded_ad_completed'); else this.ui.toast(`<div>${tr('adFail')}</div>`); }
    return r === 'done';
  }
  /** A natural break: only between runs, never in a first session. */
  private async breather(): Promise<void> { if (this.save.data.totals.runs > 3) await this.ad('midgame'); }

  private quickBuy(i: number): void { const id = this.ui.quickIds[i]; if (!this.sim || this.state !== 'play' || !id) return; this.buy(id, this.sim); }
  private buy(id: UpgradeId, sim: Sim | null): boolean {
    const p = this.save.data.prof, c = upgradeCost(id, p.upgrades[id]); let ok: boolean;
    if (sim) ok = sim.buy(id, c, UPGRADE_MAX); else { ok = p.upgrades[id] < UPGRADE_MAX && p.coins >= c; if (ok) { p.coins -= c; p.upgrades[id]++; } }
    this.audio.ui(ok ? 'buy' : 'no'); if (ok) { this.stats.first('first_upgrade', { id }); this.doneHint('upgrade'); if (sim) { this.ui.float(sim.p.x, sim.p.y + 3 * sim.size, sim.p.z, `${tr('u_' + id)} ${p.upgrades[id]}`, 'lg'); this.view.vehicle?.bump(0.8); } }
    return ok;
  }

  act(a: string, v: string): void {
    const s = this.save.data, ui = this.ui; if (this.state === 'ad') return;
    if (a.startsWith('set:')) { const k = a.slice(4); if (k === 'music' || k === 'sfx' || k === 'sens') s.settings[k] = Number(v); if (k === 'assist' || k === 'autoGas' || k === 'motion') s.settings[k] = v === 'true'; this.audio.volumes(s.settings.music, s.settings.sfx); this.controls.sens = s.settings.sens; this.controls.autoGas = s.settings.autoGas; this.view.reduceMotion = s.settings.motion; if (this.sim) this.sim.assist = s.settings.assist; if (k === 'sfx') this.audio.coin(1); this.save.write(); return; }
    if (!['upgrade', 'style', 'quick', 'vehicle'].includes(a)) this.audio.ui('tap');
    switch (a) {
      case 'play': void this.play('battle', 0); break;
      case 'pause': this.pause(); break;
      case 'resume': this.resume(); break;
      case 'menu': if (this.state === 'results') void this.breather().then(() => this.menu()); else this.menu(); break;
      case 'garage': ui.garage(s); break;
      case 'worlds': ui.worlds(s, this.unlocked, this.selWorld); break;
      case 'modes': ui.modes(s, this.unlocked); break;
      case 'missions': refreshMissions(s); ui.missions(s); break;
      case 'trophies': ui.trophies(s); break;
      case 'settings': ui.settings(s, this.canFull, this.state === 'pause'); break;
      case 'back': if (this.state === 'pause' && this.sim) ui.pause(this.sim, this.canFull); else { this.stage(); ui.menu(s, this.selWorld); } break;
      case 'world': this.selWorld = Number(v); void this.play('campaign', this.selWorld); break;
      case 'mode': { const m = v as Mode; void this.play(m, m === 'campaign' ? this.selWorld : m === 'daily' ? 0 : this.selWorld); break; }
      case 'tab': ui.setTab(v); ui.garage(s); break;
      case 'upgrade': this.buy(v as UpgradeId, null); this.view.stageVehicle?.bump(1); this.save.write(); ui.garage(s); break;
      case 'vehicle': s.prof.vehicle = v; this.audio.ui('equip'); this.stage(); this.save.write(); ui.garage(s); break;
      case 'style': { const [slot, id] = v.split(':') as [keyof Cosmetics, string], it = STYLE[slot].find((x) => x.id === id)!; if (it.cost > 0 && !s.owned.includes(v)) { if (s.ducks < it.cost) { this.audio.ui('no'); break; } s.ducks -= it.cost; s.owned.push(v); this.audio.ui('buy'); } else this.audio.ui('equip'); s.cos = { ...s.cos, [slot]: id }; this.view.setCosmetics(s.cos, paintOf(s.cos)); this.stage(); this.save.write(); ui.garage(s); break; }
      case 'claim': { const m = (v[0] === 'd' ? s.daily : s.weekly).list[Number(v[1])]; if (m && claim(s, m)) { this.audio.ui('buy'); this.stats.track('mission_completed', { id: m.k }); this.save.write(); } ui.missions(s); break; }
      case 'quality': s.settings.quality = v as 'auto'; this.applyQuality(); if (this.sim) this.view.load(this.sim); else this.stage(); this.save.write(); ui.settings(s, this.canFull, this.state === 'pause'); break;
      case 'lang': s.settings.lang = v; setLang(v); ui.resetHud(); this.save.write(); ui.settings(s, this.canFull, this.state === 'pause'); break;
      case 'fullscreen': if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen().catch(() => {}); break;
      case 'reset': ui.confirm(tr('resetSure'), 'resetYes'); break;
      case 'resetYes': this.save.erase(); this.view.setCosmetics(this.save.data.cos, null); this.selWorld = 0; refreshMissions(this.save.data); this.menu(); break;
      case 'prestige': ui.confirm(tr('prestigeInfo'), 'prestigeYes'); break;
      case 'prestigeYes': { const n = s.prof.prestige + 1; Object.assign(s.prof, freshProfile(), { prestige: n }); s.objective.fill(0); s.cleared.fill(false); this.selWorld = 0; this.audio.fanfare(); this.menu(); break; }
      case 'retry': this.stats.track('retry_selected'); void this.breather().then(() => this.play(this.sim!.cfg.mode, this.sim!.cfg.world)); break;
      case 'next': void this.breather().then(() => { this.selWorld = this.resInfo!.nextWorld!; void this.play('campaign', this.selWorld); }); break;
      case 'stay': this.state = 'play'; ui.shut(); this.controls.enabled = true; this.platform.gameplay(true); break;
      case 'double': void this.ad('rewarded').then((ok) => { if (ok && this.sim && !this.doubled) { this.doubled = true; s.prof.coins += this.sim.stats.coins; this.audio.fanfare(); this.save.write(); } if (this.resInfo && this.sim) { this.resInfo.canDouble = !this.doubled; ui.results(this.sim, this.resInfo); } }); break;
      case 'revive': void this.ad('rewarded').then((ok) => { if (ok && this.sim?.reviveRun()) this.act('stay', ''); }); break;
      case 'quick': this.quickBuy(Number(v)); break;
      case 'skip': s.hints = ['stick', 'fire', 'move', 'eyes', 'turbo', 'ability', 'upgrade', 'goat', 'boss']; this.hintNow = ''; ui.hint(null); this.stats.track('hints_skipped'); break;
    }
  }

  // ───────────────────────────── events
  private on(e: Ev): void {
    const sim = this.sim!, s = this.save.data, a = this.audio, ui = this.ui, x = e.x ?? 0, y = e.y ?? 2, z = e.z ?? 0; this.view.on(e);
    switch (e.t) {
      case 'smash': { const d = OBJECTS[e.o!.def]; a.smash(d.mat, d.tier, sim.combo, d.voice); if (d.tier >= 2) { ui.float(x, y + 2, z, '+' + fmt(e.v!), d.tier >= 3 ? 'lg' : ''); this.hitstop = Math.max(this.hitstop, d.tier >= 4 ? 0.085 : d.tier === 3 ? 0.045 : 0); } this.stats.first('first_destruction'); if (d.tier >= 3) navigator.vibrate?.(d.tier * 10); break; }
      case 'dmg': ui.float(x, 3.5 * sim.size, z, String(e.v), e.big ? 'dmg lg' : 'dmg'); if (e.big) this.hitstop = Math.max(this.hitstop, 0.045); a.clank(16, 'metal'); break;
      case 'clash': a.clank(26, 'metal'); a.thud(); this.hitstop = Math.max(this.hitstop, 0.06); break;
      case 'storm': ui.shout(tr('stormMoves'), '', 'red'); a.alarm(); this.audio.heat = 1; break;
      case 'elim': { const [k, v] = e.k!.split('|'); ui.feed(k, v, !!e.big); if (e.big) { ui.shout(tr('elim'), v, 'gold'); a.boom(true); a.combo(Math.min(5, sim.battle!.kills)); this.slow = Math.max(this.slow, 0.45); } if (e.n! > 1 && e.n! <= 3) ui.shout(tr('leftN', { n: e.n! }), '', ''); break; }
      case 'crown': if (e.n === 1) { ui.shout(tr('crown'), '', 'gold long'); a.fanfare(); this.slow = 1.6; ui.flash('#ffd98a'); } break;
      case 'stick': { const t = OBJECTS.find((q) => q.id === e.k)!.tier; if (t > 0) ui.float(x || sim.p.x, sim.p.y + 3.2 * sim.size, sim.p.z, '+ ' + monsterName([e.k!]), 'r' + t); } if (e.n === 3) this.pushHint('stick', 0); if (e.n === 10) this.pushHint('fire', 0); a.stick(e.n!); break;
      case 'launch': ui.shout(tr('fireAll'), '', 'red'); a.voice('honk'); this.doneHint('fire'); break; case 'fire': a.fire(e.n!); { const v = OBJECTS.find((q) => q.id === e.k)?.voice; if (v) a.voice(v); } break; case 'junk': a.smash(OBJECTS[e.n!].mat, Math.min(2, OBJECTS[e.n!].tier), sim.combo); break;
      case 'clank': a.clank(e.v ?? 5, e.k ?? 'wood'); if (e.o && (e.v ?? 0) > 5) ui.float(x, OBJECTS[e.o.def].h * 0.8 + 1, z, Math.max(1, Math.round((e.n ?? 1) * 100)) + '%', 'no'); break;
      case 'coin': this.coinRun = this.coinT > 0 ? this.coinRun + 1 : 0; this.coinT = 0.5; a.coin(this.coinRun); this.stats.first('first_reward'); break;
      case 'combo': { const i = BAL.combo.steps.findIndex((q) => q.at === e.n); ui.shout(tr(e.k!), `×${e.v}`, i >= 4 ? 'pink' : ''); a.combo(i); break; }
      case 'level': a.level(); if (e.n! < 100) ui.float(sim.p.x, sim.p.y + 4 * sim.size, sim.p.z, `${tr('level')} ${e.n}!`, 'lg'); break;
      case 'evolve': { const v = vehicleById(e.k!); this.cine = 2.4; ui.flash(); ui.banner(v); a.evolve(); this.hintNow === 'ability' || this.pushHint('ability', 3); this.stats.first('first_evolution'); this.stats.track('vehicle_unlocked', { id: v.id }); this.save.write(); break; }
      case 'ability': a.ability(e.ab!); this.doneHint('ability'); break;
      case 'stomp': a.thud(); break; case 'boom': a.boom(!!e.big); break; case 'topple': a.whoosh(); break; case 'spring': case 'geyser': a.spring(); break; case 'warp': case 'boost': case 'tornado': a.whoosh(); break; case 'wall': a.clank(e.v ?? 9, 'wood'); break; case 'land': if ((e.v ?? 0) > 9) a.thud(); break; case 'quack': a.voice('quack'); break;
      case 'hurt': a.hurt(); ui.hurt(); navigator.vibrate?.(35); break;
      case 'wreck': a.boom(true); if (!sim.battle && sim.cfg.mode !== 'survival' && sim.cfg.mode !== 'endless') { ui.shout(tr('wrecked'), '', 'red'); a.sad(); } break;
      case 'heart': a.ui('equip'); break;
      case 'sell': a.goat(); ui.shout(e.n! > 2 ? tr('bought', { x: this.monster, n: fmt(e.v!) }) : tr('goatPaid', { n: fmt(e.v!) }), '', 'long'); this.doneHint('goat'); break;
      case 'cargoFull': if (!s.hints.includes('goat')) this.pushHint('goat', 0); else ui.toast(`<div>${tr('cargoFull')}</div>`); break;
      case 'objective': a.fanfare(); ui.toast(`<div><b>${tr('objectiveDone', { n: fmt(e.v!) })}</b></div>`); if (sim.cfg.mode === 'campaign') { s.objective[sim.cfg.world] = e.n!; this.persist(); } break;
      case 'secret': { const bit = 1 << e.n!; const old = s.secrets[sim.cfg.world] & bit; s.secrets[sim.cfg.world] |= bit; if (!old) s.ducks += 5; ui.shout(tr(old ? 'secretOld' : 'secret'), '', 'long'); a.fanfare(); this.save.write(); break; }
      case 'bossIn': ui.shout(tr('b_' + e.k), tr('bd_' + e.k), 'red long'); a.alarm(); a.bossMode = true; this.pushHint('boss', 5); break;
      case 'bossTell': a.tell(); break; case 'bossAct': a.whoosh(); if (e.k === 'charge') a.voice('honk'); break; case 'bossDizzy': a.dizzy(); break; case 'bossPhase': ui.shout(tr('phase', { n: e.n! }), '', 'red'); a.alarm(); break;
      case 'bossHit': a.clank(26, 'metal'); a.boom(false); ui.float(x, 7, z, e.big ? '×3!' : '−', e.big ? 'weak' : 'lg'); this.hitstop = Math.max(this.hitstop, e.big ? 0.09 : 0.04); break;
      case 'bossDown': a.boom(true); a.fanfare(); a.bossMode = false; this.slow = 1.2; this.doneHint('boss'); s.ducks += BAL.boss.ducks; this.stats.track('boss_defeated', { id: e.k! }); if (sim.cfg.mode === 'campaign') { s.cleared[sim.cfg.world] = true; s.objective[sim.cfg.world] = 4; this.bossT = 3; } this.persist(); break;
      case 'enemyIn': if (e.k === 'wave') { ui.shout(tr('wave', { n: e.n! }), '', 'red'); a.alarm(); } break;
      case 'enemyHit': a.clank(16, 'metal'); break; case 'enemyDown': a.smash('metal', 2, sim.combo); ui.float(x, 3, z, 'K.O.', 'lg'); this.hitstop = Math.max(this.hitstop, 0.04); break;
      case 'erupt': ui.shout(tr('erupt'), '', 'red'); a.boom(true); a.alarm(); break;
      case 'respawn': this.view.snap(); break;
      case 'end': this.bossT = sim.battle ? (e.n ? 2.6 : 1.5) : e.n ? 0.01 : 1.3; break;
      default: break;
    }
  }

  // ───────────────────────────── hints: shown in context, gone once done
  private pushHint(k: string, delay: number): void { if (this.save.data.hints.includes(k)) return; setTimeout(() => { if (this.state === 'play' && !this.save.data.hints.includes(k)) { this.hintNow = k; this.hintLeft = k === 'eyes' || k === 'stick' ? 5 : k === 'boss' ? 7 : 14; } }, delay * 1000); }
  private doneHint(k: string): void { const h = this.save.data.hints; if (!h.includes(k) && (this.hintNow === k || k === 'ability' || k === 'upgrade' || k === 'goat' || k === 'fire')) h.push(k); if (this.hintNow === k) this.hintNow = ''; }
  private hints(dt: number, afford: boolean): void {
    const c = this.controls, h = this.save.data.hints, t = this.runT, touch = c.touch, sk = `<button data-a="skip">${tr('skip')}</button>`;
    if (this.bot) { this.ui.hint(null); return; }
    if (!this.hintNow) { if (!h.includes('move')) this.hintNow = 'move'; else if (t > 7 && !h.includes('eyes')) { this.hintNow = 'eyes'; this.hintLeft = 5; } else if (afford && t > 10 && !h.includes('upgrade')) { this.hintNow = 'upgrade'; this.hintLeft = 12; } else if (t > 20 && !h.includes('turbo')) { this.hintNow = 'turbo'; this.hintLeft = 12; } }
    if (this.hintNow === 'move' && c.moved) { this.stats.first('first_movement'); this.doneHint('move'); } if (this.hintNow === 'turbo' && c.usedTurbo) this.doneHint('turbo');
    if (this.hintNow && this.hintNow !== 'move' && (this.hintLeft -= dt) <= 0) this.doneHint(this.hintNow);
    const keys = `<span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>`;
    const H: Record<string, string> = { move: touch ? tr('hintTouch') + sk : keys + tr('hintMove') + sk, eyes: `<i class="rg"></i>${tr('hintEyes')}`, turbo: touch ? tr('hintTurbo') + ' ⚡' : `<kbd>SHIFT</kbd>${tr('hintTurbo')}`, ability: touch ? tr('hintAbility') + ' ★' : `<kbd>${tr('hintAbility') === 'Habilidad' ? 'ESPACIO' : 'SPACE'}</kbd>${tr('hintAbility')}`, upgrade: touch ? tr('hintUpgrade') : `<kbd>1</kbd><kbd>2</kbd><kbd>3</kbd>${tr('hintUpgrade')}`, goat: tr('hintGoat'), boss: tr('hintBoss'), stick: tr('hintStick'), fire: touch ? tr('hintFire') + ' ★' : `<kbd>${tr('hintAbility') === 'Habilidad' ? 'ESPACIO' : 'SPACE'}</kbd>${tr('hintFire')}` };
    this.ui.hint(this.hintNow && this.cine <= 0 ? H[this.hintNow] : null);
  }

  private aim(sim: Sim): { x: number; z: number } | null {
    const p = sim.p, o = sim.current, near = <T extends { x: number; z: number }>(l: T[], min = 0): T | null => { let b: T | null = null, d = 1e9; for (const q of l) { const k = Math.hypot(q.x - p.x, q.z - p.z); if (k < d) { d = k; b = q; } } return b && d > min ? b : null; };
    if (sim.battle) { const s = sim.battle.storm; return sim.battle.outside(p.x, p.z) || (s.t > s.hold - 5 && Math.hypot(p.x - s.tx, p.z - s.tz) > s.tr) ? { x: s.tx, z: s.tz } : null; }
    if (sim.boss) return near([sim.boss], 22); if (sim.cargo >= sim.st.cargo || o?.t === 'sell') return sim.cargo > sim.st.cargo * 0.25 ? near([sim.goat], 9) : null;
    if (!o) return null; if (o.t === 'smash') return near(sim.objs.filter((q) => q.state === 'up' && OBJECTS[q.def].id === o.id), 12); if (o.t === 'enemy') return near(sim.enemies, 10);
    if (o.t === 'mech') return near(sim.zones.filter((q) => (sim.world.mech === 'geysers' && q.t === 'geyser') || (sim.world.mech === 'boost' && q.t === 'boost') || (sim.world.mech === 'tornado' && q.t === 'tornado')), 9);
    return null;
  }

  // ───────────────────────────── loop
  private loop = (now: number): void => { requestAnimationFrame(this.loop); if (!this.manual) this.tick(now); };
  /** Capture scripts step the clock themselves. */
  manual = false;
  tick(now: number): void {
    const raw = now - this.prev; this.prev = now; const dt = clamp(raw / 1000, 0, 0.1), sim = this.sim;
    this.audio.tick(); this.ui.tickToasts(dt);
    if (this.state === 'load') return;
    if (this.state === 'menu' || !sim) { if (this.view.staged) this.view.renderStage(dt, this.ui.current === 'garage' ? 0.24 : 0); return; }
    if (this.state === 'play') {
      this.cine = Math.max(0, this.cine - dt); this.hitstop = Math.max(0, this.hitstop - dt); this.slow = Math.max(0, this.slow - dt); this.coinT -= dt; this.runT += dt;
      const scale = (this.cine > 0 ? 0.04 : this.hitstop > 0 ? 0.05 : this.slow > 0 ? 0.3 : 1) * this.speed;
      this.acc += dt * scale; let n = 0;
      const yaw = Math.atan2(this.view.camera.getWorldDirection(this.dir).x, this.dir.z);
      while (this.acc >= STEP && n < 6 * this.speed) { const p = sim.p, inp: Input = this.bot ? this.bot.act(sim, STEP) : this.controls.read(yaw, p.heading, p.vx * Math.sin(p.heading) + p.vz * Math.cos(p.heading) < -0.5); if (this.cine > 0) inp.ability = false; sim.step(STEP, inp); this.acc -= STEP; n++; }
      if (n >= 6 * this.speed) this.acc = 0;
      for (const e of sim.drain()) this.on(e);
      if (sim.p.dead <= 0) this.audio.engine(true, sim.veh, Math.hypot(sim.p.vx, sim.p.vz) / sim.st.speed, sim.p.turbo, sim.p.drift); else this.audio.engine(false);
      this.audio.heat = sim.boss ? 1 : clamp(sim.combo / 30, 0, 1);
      if ((this.uiT -= dt) <= 0) { this.uiT = 0.12; this.target = this.aim(sim); this.afford = this.ui.quick(sim, this.controls.touch); }
      this.hints(dt, this.afford); this.ui.updateHud(sim, dt, this.controls.touch, (x, y, z) => this.view.project(x, y, z)); this.ui.tickNews(dt, this.runT > 14 && !sim.boss && !this.hintNow && this.cine <= 0);
      if ((this.saveT += dt) > 6) { this.saveT = 0; this.persist(); }
      if (this.bossT > 0 && (this.bossT -= dt) <= 0) { this.finish(sim.battle ? (sim.won ? 'time' : 'dead') : sim.over ? (sim.won ? 'time' : 'dead') : 'world'); }
      if (this.view.govern(raw, dt)) { this.view.setQuality(this.view.quality === 'high' ? 'medium' : 'low'); this.view.resScale = 0.8; this.view.load(sim); }
      if ((this.perfT += dt) > 60) { this.perfT = 0; const i = this.view.info; this.stats.track('perf_sample', { ms: Math.round(i.ms * 10) / 10, q: this.view.quality, scale: i.scale }); }
      this.view.frame(dt * (this.cine > 0 ? 0.8 : this.slow > 0 ? 0.45 : 1), this.acc, this.target, this.cine); this.snapshot(sim);
    } else if (this.state === 'pause' || this.state === 'results') this.view.frame(0, 0, null, 0);
  }
  /** Every menu picture the art script has to take. */
  catalogue(): string[][] { return [...VEHICLES.map((v) => ['v', v.id]), ...[...new Set(['block', ...WORLDS.flatMap((w) => w.objectives.flatMap((o) => (o.t === 'smash' ? [o.id] : [])))])].map((o) => ['o', o]), ...WORLDS.map((w) => ['b', w.boss]), ...Object.entries(STYLE).filter(([k]) => !['paint', 'trail', 'fx'].includes(k)).flatMap(([k, l]) => l.map((i) => ['s', i.id, k])), ...WORLDS.map((w, i) => ['w', w.id, String(BAL.worldStart[i] + 1), bestVehicleAt(BAL.worldStart[i] + 1).id])]; }
  private monster = ''; private photo: { src: string; name: string; n: number } | null = null;
  /** Keeps a picture of the most ridiculous thing you have been this run. */
  private snapshot(sim: Sim): void {
    const n = sim.pile.length; if (n >= 3) this.monster = monsterName(sim.pile.map((q) => OBJECTS[q.def].id));
    if (n < 6 || n < (this.photo?.n ?? 0) + 4 || this.cine > 0 || sim.pile[n - 1].t < 0.3) return;
    const c = this.view.canvas, p = this.view.project(sim.p.x, sim.p.y + sim.p.r, sim.p.z), k = c.width / innerWidth, w = Math.min(c.width, c.height * 1.1), h = (w * 9) / 16, o = document.createElement('canvas'); o.width = 512; o.height = 288;
    o.getContext('2d')!.drawImage(c, clamp(p.x * k - w / 2, 0, c.width - w), clamp(p.y * k - h * 0.52, 0, Math.max(0, c.height - h)), w, h, 0, 0, 512, 288); this.photo = { src: o.toDataURL('image/jpeg', 0.82), name: this.monster, n };
  }
  private afford = false; private dir = new Vector3();
}
