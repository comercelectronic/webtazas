import { BAL, MAX_LEVEL, UPGRADE_MAX, UPGRADES, upgradeCost, xpNeed, type UpgradeId } from '../config/balance';
import { STYLE, TROPHIES, type Trophy } from '../config/meta';
import { ABILITIES, nextVehicleAfter, VEHICLES, vehicleById, type VehicleDef } from '../config/vehicles';
import { OBJECTS } from '../config/objects';
import { WORLDS, type Objective } from '../config/worlds';
import { fmt } from '../core/rng';
import type { Cosmetics } from '../graphics/vehicles';
import { getLang, news, NEWS_COUNT, monsterName, objName, tr } from '../localization/i18n';
import { dailyConfig } from '../progression/missions';
import type { Mission, SaveData } from '../save/save';
import type { Sim } from '../sim/sim';
import type { Mode } from '../sim/types';
import { icon, UP_ICON } from './icons';
import { pics } from './pics';

export interface ResultInfo { place?: number; kills?: number; kind: 'world' | 'time' | 'dead'; record: boolean; dailyDone: boolean; photo?: { src: string; name: string; n: number }; canDouble: boolean; canRevive: boolean; nextWorld: number | null; ending: boolean }
type Tab = 'upgrades' | 'vehicles' | 'style';
const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document): T => r.querySelector(s) as T;
const hex = (n: number): string => '#' + n.toString(16).padStart(6, '0');

export class UI {
  readonly hud: HTMLElement; readonly pad: HTMLElement; readonly screen: HTMLElement;
  onAct: (a: string, v: string) => void = () => {};
  private cache = new Map<string, string>(); private floats: { el: HTMLElement; t: number; x: number; y: number; z: number }[] = []; private fi = 0;
  private toastQ: string[] = []; private toastT = 0; private tab: Tab = 'upgrades'; private slot: keyof Cosmetics = 'paint'; private newsT = 0; private comboT = 0;
  current = '';

  constructor(root: HTMLElement) {
    root.innerHTML = `
<div id="pad"></div><div id="speed"></div><div id="flash"></div><div id="hurt"></div>
<div id="hud" hidden>
  <div class="tl"><button class="sq" data-a="pause" aria-label="Pause">${icon('pause')}</button><div id="obj" class="chip"><img alt=""><div><span></span><div class="bar"><i></i></div></div><em></em></div></div>
  <div class="tc"><div id="lvl"><b></b><div class="bar xp"><i></i></div><div id="nextv"><img alt=""><small></small></div></div><div id="timer" hidden></div><div id="bossbar" hidden><span></span><div class="bar"><i></i></div></div></div>
  <div class="tr"><div id="coins" class="chip">${icon('coin')}<b></b></div><div id="cargo">${icon('goat')}<div class="bar"><i></i></div></div><div id="mon"></div><div id="map" hidden><canvas width="176" height="176"></canvas><div><b></b><span></span></div></div><div id="score" hidden></div></div>
  <div id="combo"><b></b><span></span><div class="bar"><i></i></div></div>
  <div id="quick"></div>
  <div class="bl"><div class="hp">${icon('heart')}<div class="bar"><i></i></div></div><div class="en">${icon('bolt')}<div class="bar"><i></i></div></div><div id="spd"><b></b><small>km/h</small></div></div>
  <div class="br"><button id="tRec" class="tb s" aria-label="Recover">${icon('redo')}</button><button id="tTurbo" class="tb" aria-label="Turbo">${icon('bolt')}</button><button id="abil" class="tb a" aria-label="Ability"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/></svg>${icon('star')}<kbd></kbd><em id="ammo"></em></button></div>
  <div id="stick"><i></i></div>
</div>
<div id="feed"></div><div id="floats"></div><div id="shout"></div><div id="banner"></div><div id="hint"></div><div id="news"><span></span></div><div id="toasts"></div>
<div id="screen" hidden></div><div id="load" hidden><b></b><span></span><div class="bar"><i></i></div></div>`;
    this.hud = $('#hud', root); this.pad = $('#pad', root); this.screen = $('#screen', root);
    const f = $('#floats', root); for (let i = 0; i < 14; i++) { const el = document.createElement('div'); f.append(el); this.floats.push({ el, t: 0, x: 0, y: 0, z: 0 }); }
    root.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-a]'); if (b && !(b as HTMLButtonElement).disabled) this.onAct(b.dataset.a!, b.dataset.v ?? ''); });
    root.addEventListener('input', (e) => { const b = e.target as HTMLInputElement; if (b.dataset.i) this.onAct('set:' + b.dataset.i, b.type === 'checkbox' ? String(b.checked) : b.value); });
  }

  private set(id: string, v: string, f: (el: HTMLElement) => void): void { if (this.cache.get(id) === v) return; this.cache.set(id, v); f($(id.split('|')[0])); }
  private text(sel: string, v: string): void { this.set(sel, v, (e) => { e.textContent = v; }); }
  private width(sel: string, f: number): void { const v = Math.round(Math.max(0, Math.min(1, f)) * 200) / 2 + '%'; this.set(sel, v, (e) => { e.style.width = v; }); }
  private show(sel: string, on: boolean): void { this.set(sel + '|h', String(on), (e) => { e.hidden = !on; }); }
  resetHud(): void { this.cache.clear(); $('#quick').innerHTML = ''; $('#combo').className = ''; this.floats.forEach((f) => { f.t = 0; f.el.style.opacity = '0'; }); }

  // ───────────────────────────── HUD
  objectiveText(o: Objective | null, sim: Sim): string {
    if (!o) return sim.boss ? tr('o_boss', { x: tr('b_' + sim.world.boss) }) : tr('o_free');
    if (o.t === 'smash') return tr('o_smash', { x: objName(o.id) });
    if (o.t === 'mech') return tr('o_mech_' + sim.world.mech);
    return tr('o_' + o.t, { n: o.n });
  }
  updateHud(sim: Sim, dt: number, touch: boolean, project: (x: number, y: number, z: number) => { x: number; y: number; ok: boolean }): void {
    const p = sim.prof, st = sim.st, m = sim.cfg.mode;
    this.text('#lvl b', String(p.level)); this.width('#lvl .xp i', p.level >= MAX_LEVEL ? 1 : p.xp / xpNeed(p.level));
    const nv = nextVehicleAfter(p.level);
    this.set('#nextv', nv ? nv.id : '-', (e) => { e.hidden = !nv; if (nv) { ($('img', e) as HTMLImageElement).src = pics.vehicle(nv.id); $('small', e).textContent = tr('level') + ' ' + nv.level; } });
    this.text('#coins b', fmt(p.coins)); const pn = sim.pile.length; this.show('#map', !!sim.battle); this.show('#cargo', !sim.battle); this.show('#obj', !sim.battle); if (sim.battle) this.map(sim, dt); this.text('#ammo', pn >= BAL.pile.min ? '×' + pn : ''); this.text('#mon', pn >= 3 ? monsterName(sim.pile.map((q) => OBJECTS[q.def].id)) : ''); this.width('#cargo .bar i', sim.cargo / st.cargo); this.set('#cargo|c', String(sim.cargo >= st.cargo), (e) => { e.classList.toggle('full', sim.cargo >= st.cargo); });
    this.width('.hp .bar i', sim.p.hp / st.maxHp); this.set('.hp|l', String(sim.p.hp < st.maxHp * 0.35), (e) => { e.classList.toggle('low', sim.p.hp < st.maxHp * 0.35); }); this.width('.en .bar i', sim.p.energy / BAL.player.energyMax);
    this.text('#spd b', String(Math.round(Math.hypot(sim.p.vx, sim.p.vz) * 3.6)));

    // objective chip
    const camp = m === 'campaign'; this.show('#obj', camp);
    if (camp) {
      const o = sim.current, key = o ? JSON.stringify(o) : sim.boss ? 'boss' : 'free';
      this.set('#obj|k', key + getLang(), (e) => {
        const img = $('img', e) as HTMLImageElement; const src = !o ? (sim.boss ? pics.boss(sim.world.boss) : '') : o.t === 'smash' ? pics.object(o.id) : o.t === 'any' ? pics.object('block') : '';
        img.hidden = !src; if (src) img.src = src; $('span', e).textContent = this.objectiveText(o, sim); $('.bar', e).hidden = !o; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop');
      });
      if (o) { this.width('#obj .bar i', o.t === 'level' ? p.level / o.n : sim.objCount / o.n); this.text('#obj em', o.t === 'level' ? '' : `${Math.min(sim.objCount, o.n)}/${o.n}`); } else this.text('#obj em', '');
    }
    const timed = !!sim.cfg.time; this.show('#timer', timed || m === 'survival' || m === 'endless');
    if (timed) { const left = Math.max(0, sim.cfg.time! - sim.time); this.text('#timer', left.toFixed(left < 10 ? 1 : 0)); this.set('#timer|w', String(left < 10), (e) => { e.classList.toggle('warn', left < 10); }); } else if (m === 'survival') this.text('#timer', tr('wave', { n: Math.max(1, sim.wave) })); else if (m === 'endless') this.text('#timer', `${Math.floor(sim.time / 60)}:${String(Math.floor(sim.time % 60)).padStart(2, '0')}`);
    this.show('#score', !camp && m !== 'free'); if (!camp) this.text('#score', fmt(sim.stats.score) + (sim.cfg.scoreGoal ? ' / ' + fmt(sim.cfg.scoreGoal) : ''));
    const b = sim.boss; this.show('#bossbar', !!b && b.st !== 'intro'); if (b) { this.width('#bossbar .bar i', b.hp / b.maxHp); this.text('#bossbar span', b.st === 'dizzy' ? tr('dizzy') : tr('b_' + b.def.id)); this.set('#bossbar|d', b.st, (e) => { e.classList.toggle('dizzy', b.st === 'dizzy'); }); }

    // combo
    const c = sim.combo; this.set('#combo|v', c >= 2 ? String(c) : '', (e) => { e.classList.toggle('on', c >= 2); if (c >= 2) { $('b', e).textContent = String(c); $('span', e).textContent = `${tr('combo')} ×${sim.mult}`; e.style.setProperty('--h', String(48 - Math.min(c, 60) * 1.6)); e.style.setProperty('--s', String(1 + Math.min(c, 60) * 0.008)); const n = $('b', e); n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; } });
    if (c >= 2) this.width('#combo .bar i', sim.comboT / BAL.combo.window);

    // ability
    const a = ABILITIES[sim.veh.ability], ab = sim.ab, ready = ab.cd <= 0 && !ab.on, frac = ab.on ? ab.left / Math.max(0.01, a.dur * st.dur) : 1 - Math.max(0, ab.cd) / (a.cd * st.cd);
    this.set('#abil|r', ready + ',' + ab.on, (e) => { e.classList.toggle('ready', ready); e.classList.toggle('on', ab.on); }); this.set('#abil circle', String(Math.round(frac * 60)), (e) => { (e as unknown as SVGElement).style.strokeDashoffset = String(276 * (1 - Math.max(0, Math.min(1, frac)))); });
    this.set('#abil|c', a.id, (e) => { e.style.setProperty('--c', hex(a.color)); });
    this.set('#abil kbd', String(touch), (e) => { e.textContent = getLang() === 'es' ? 'ESPACIO' : 'SPACE'; document.body.classList.toggle('touch', touch); });

    // floating numbers
    for (const f of this.floats) { if (f.t <= 0) continue; f.t -= dt; f.y += dt * 3.4; const q = project(f.x, f.y, f.z); f.el.style.transform = `translate(${q.x.toFixed(0)}px,${q.y.toFixed(0)}px) translate(-50%,-50%) scale(${(0.75 + Math.min(0.35, (0.9 - f.t) * 3)).toFixed(2)})`; f.el.style.opacity = !q.ok || f.t <= 0 ? '0' : String(Math.min(1, f.t * 3)); }
    if (this.comboT > 0) this.comboT -= dt;
    this.set('#speed', String(Math.round((sim.p.turbo || sim.p.boost > 0 ? 1 : 0) * 10)), (e) => { e.style.opacity = sim.p.turbo || sim.p.boost > 0 ? '.45' : '0'; });
  }
  float(x: number, y: number, z: number, s: string, cls = ''): void { const f = this.floats[this.fi]; this.fi = (this.fi + 1) % this.floats.length; f.x = x; f.y = y; f.z = z; f.t = 0.9; f.el.textContent = s; f.el.className = cls; }

  private quickKey = '';
  /** Up to three affordable upgrades, one tap away, no pause. */
  quick(sim: Sim, touch: boolean): boolean {
    const p = sim.prof, list = UPGRADES.filter((u) => p.upgrades[u.id] < UPGRADE_MAX).map((u) => ({ id: u.id, c: upgradeCost(u.id, p.upgrades[u.id]) })).filter((u) => u.c <= p.coins).sort((a, b) => PRIO.indexOf(a.id) * 0.18 + Math.log(a.c) - (PRIO.indexOf(b.id) * 0.18 + Math.log(b.c))).slice(0, 3);
    const k = list.map((u) => u.id + p.upgrades[u.id]).join() + getLang(); if (k === this.quickKey && $('#quick').childElementCount === list.length) return list.length > 0;
    this.quickKey = k; this.quickIds = list.map((u) => u.id);
    $('#quick').innerHTML = list.map((u, i) => `<button data-a="quick" data-v="${i}">${touch ? '' : `<kbd>${i + 1}</kbd>`}${icon(UP_ICON[u.id])}<span>${tr('u_' + u.id)}<small>${icon('coin')}${fmt(u.c)}</small></span>${icon('up', 'up')}</button>`).join('');
    return list.length > 0;
  }
  quickIds: UpgradeId[] = [];

  feed(k: string, v: string, mine: boolean): void { const e = $('#feed'), d = document.createElement('div'); d.className = mine ? 'me' : ''; d.innerHTML = `<b>${k === '@' ? tr('you') : k === '~' ? tr('theStorm') : k}</b>${icon('skull')}<span>${v}</span>`; e.prepend(d); while (e.children.length > 4) e.lastChild!.remove(); setTimeout(() => d.remove(), 5000); }
  private mapT = 0;
  private map(sim: Sim, dt: number): void {
    const b = sim.battle!; if ((this.mapT -= dt) > 0) return; this.mapT = 0.08; const c = $<HTMLCanvasElement>('#map canvas'), g = c.getContext('2d')!, p = sim.p, k = 88 / 62, s = b.storm, yaw = Math.PI - p.heading, cs = Math.cos(yaw), sn = Math.sin(yaw), at = (x: number, z: number): [number, number] => { const dx = (x - p.x) * k, dz = (z - p.z) * k; return [88 - (dx * cs - dz * -sn) * -1, 88 + (dz * cs - dx * sn)]; };
    g.clearRect(0, 0, 176, 176); g.save(); g.beginPath(); g.arc(88, 88, 86, 0, 7); g.clip(); g.fillStyle = 'rgba(70,40,150,.85)'; g.fillRect(0, 0, 176, 176); g.beginPath(); const [sx, sy] = at(s.x, s.z); g.arc(sx, sy, s.r * k, 0, 7); g.fillStyle = 'rgba(18,20,26,.92)'; g.fill(); g.strokeStyle = '#a07aff'; g.lineWidth = 3; g.stroke(); const [tx, ty] = at(s.tx, s.tz); g.beginPath(); g.arc(tx, ty, s.tr * k, 0, 7); g.strokeStyle = '#ffffffb0'; g.setLineDash([6, 5]); g.lineWidth = 2; g.stroke(); g.setLineDash([]);
    for (const r of b.rivals) if (r.alive) { const [x, y] = at(r.x, r.z); g.beginPath(); g.arc(x, y, 5 + r.pile.length * 0.12, 0, 7); g.fillStyle = r.prey === 0 ? '#ff4a2a' : '#ffb03a'; g.fill(); }
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(88, 78); g.lineTo(95, 95); g.lineTo(88, 91); g.lineTo(81, 95); g.fill(); g.restore();
    this.text('#map b', String(b.alive)); const left = Math.max(0, Math.ceil(s.moving ? s.hold + s.shrink - s.t : s.hold - s.t)); this.text('#map span', (s.moving ? '⚠ ' : '') + left + 's');
  }
  shout(s: string, sub = '', cls = ''): void { const e = $('#shout'); e.className = ''; void e.offsetWidth; e.innerHTML = `<b>${s}</b>${sub ? `<span>${sub}</span>` : ''}`; e.className = 'on ' + cls; }
  banner(v: VehicleDef): void { const e = $('#banner'); e.className = ''; void e.offsetWidth; e.innerHTML = `<small>${tr('evolved')}</small><b>${tr('v_' + v.id)}</b><span>${tr('vd_' + v.id)}</span><em>${icon('star')}${tr('a_' + v.ability)} · ${tr('ad_' + v.ability)}</em>`; e.className = 'on'; }
  hideBanner(): void { $('#banner').className = ''; }
  hint(html: string | null): void { const e = $('#hint'); if (html === null) { if (e.className) e.className = ''; return; } this.set('#hint|t', html, () => { e.innerHTML = html; }); if (!e.className) e.className = 'on'; }
  flash(c = '#fff'): void { const e = $('#flash'); e.style.background = c; e.className = ''; void e.offsetWidth; e.className = 'on'; }
  hurt(): void { const e = $('#hurt'); e.className = ''; void e.offsetWidth; e.className = 'on'; }
  toast(html: string): void { this.toastQ.push(html); }
  tickToasts(dt: number): void { this.toastT -= dt; if (this.toastT > 0 || !this.toastQ.length) return; this.toastT = 1.5; const d = document.createElement('div'); d.innerHTML = this.toastQ.shift()!; $('#toasts').append(d); setTimeout(() => d.remove(), 3400); }
  tickNews(dt: number, playing: boolean): void { this.newsT -= dt; if (this.newsT > 0 || !playing) return; this.newsT = 34; const e = $('#news'); e.className = ''; void e.offsetWidth; $('span', e).textContent = news(Math.floor(Math.random() * NEWS_COUNT)); e.className = 'on'; }
  trophyToast(t: Trophy): void { this.toast(`${icon('cup')}<div><b>${t[getLang()][0]}</b><span>${t[getLang()][1]}</span></div><em>+${t.ducks}${icon('duck')}</em>`); }

  // ───────────────────────────── screens
  open(name: string, html: string, cls = ''): void { this.current = name; this.screen.className = name + ' ' + cls; this.screen.innerHTML = html; this.screen.hidden = false; document.body.dataset.s = name; }
  shut(): void { this.current = ''; this.screen.hidden = true; this.screen.innerHTML = ''; document.body.dataset.s = ''; }
  logo(): string { return `<h1 class="logo"><span>WRECK</span><i>&amp;</i><span>EVOLVE</span></h1>`; }
  /** Between places. null hides it. */
  loading(f: number | null, world = 0): void { const e = $('#load'); e.hidden = f === null; if (f === null) return; this.set('#load|w', world + getLang(), () => { $('b', e).textContent = tr('w_' + WORLDS[world].id); $('span', e).textContent = tr('wd_' + WORLDS[world].id); e.style.backgroundImage = `linear-gradient(#0a0b0e66,#0a0b0ef0),url(${pics.world(WORLDS[world].id)})`; }); $('i', e).style.transform = `scaleX(${f})`; }
  private wallet(s: SaveData): string { return `<div class="wallet"><div class="chip">${icon('coin')}<b>${fmt(s.prof.coins)}</b></div><div class="chip" title="${tr('ducks')}">${icon('duck')}<b>${s.ducks}</b></div></div>`; }
  private head(title: string, s: SaveData): string { return `<header><button class="sq" data-a="back" aria-label="${tr('back')}">${icon('back')}</button><h2>${title}</h2>${this.wallet(s)}</header>`; }

  menu(s: SaveData, _world: number): void {
    const dot = [...s.daily.list, ...s.weekly.list].some((m) => !m.got && m.v >= m.n), can = UPGRADES.some((u) => s.prof.upgrades[u.id] < UPGRADE_MAX && upgradeCost(u.id, s.prof.upgrades[u.id]) <= s.prof.coins);
    const nav = (a: string, i: string, k: string, d = false): string => `<button class="nav" data-a="${a}">${icon(i)}<span>${tr(k)}</span>${d ? '<i class="dot"></i>' : ''}</button>`;
    this.open('menu', `${this.wallet(s)}<button class="sq gear" data-a="settings" aria-label="${tr('settings')}">${icon('gear')}</button><div class="title">${this.logo()}<p>${tr('tagline')}</p></div>
<div class="veh"><small>${tr('level')} ${s.prof.level}${s.prof.prestige ? ' · ★' + s.prof.prestige : ''}</small><b>${tr('v_' + s.prof.vehicle)}</b></div>
<div class="foot"><button class="big" data-a="play">${icon('play')}<span>${tr('mode_battle')}<small>${tr('md_battle')}</small></span></button><nav>${nav('garage', 'wrench', 'garage', can)}${nav('worlds', 'globe', 'worlds')}${nav('modes', 'flag', 'modes')}${nav('missions', 'list', 'missions', dot)}${nav('trophies', 'cup', 'trophies')}</nav></div>`);
  }

  setTab(t: string): void { if (t === 'upgrades' || t === 'vehicles' || t === 'style') this.tab = t; else this.slot = t as keyof Cosmetics; }
  garage(s: SaveData): void {
    const p = s.prof, v = vehicleById(p.vehicle); let body = '';
    if (this.tab === 'upgrades') body = `<div class="grid up">${UPGRADES.map((u) => { const l = p.upgrades[u.id], c = upgradeCost(u.id, l), mx = l >= UPGRADE_MAX, eff = (n: number): string => '+' + Math.round(n * u.per * 100) + '%'; return `<button class="card" data-a="upgrade" data-v="${u.id}" ${mx || c > p.coins ? 'data-poor' : ''} ${mx ? 'disabled' : ''}>${icon(UP_ICON[u.id])}<div><b>${tr('u_' + u.id)} <small>${l}/${UPGRADE_MAX}</small></b><span>${tr('ud_' + u.id)}</span><div class="cmp"><i style="width:${(l / UPGRADE_MAX) * 100}%"></i><i class="n" style="width:${mx ? 0 : 100 / UPGRADE_MAX}%"></i></div><em>${mx ? eff(l) : `${eff(l)} → <b>${eff(l + 1)}</b>`}</em></div><strong>${mx ? tr('max') : icon('coin') + fmt(c)}</strong></button>`; }).join('')}</div>`;
    else if (this.tab === 'vehicles') body = `<div class="grid ve">${VEHICLES.map((x) => { const ok = p.level >= x.level, on = x.id === p.vehicle; return `<button class="card ${on ? 'sel' : ''}" data-a="vehicle" data-v="${x.id}" ${ok ? '' : 'disabled'}><img class="${ok ? '' : 'dark'}" src="${pics.vehicle(x.id)}" alt=""><b>${ok ? tr('v_' + x.id) : icon('lock') + tr('locked', { n: x.level })}</b></button>`; }).join('')}</div>`;
    else body = `<div class="slots">${(Object.keys(STYLE) as (keyof Cosmetics)[]).map((k) => `<button class="${k === this.slot ? 'on' : ''}" data-a="tab" data-v="${k}">${tr('c_' + k)}</button>`).join('')}</div><div class="grid st">${STYLE[this.slot].map((it) => { const own = it.cost === 0 || s.owned.includes(this.slot + ':' + it.id), on = s.cos[this.slot] === it.id; const pic = this.slot === 'paint' ? `<i class="sw" style="background:${hex(it.color ?? v.paint)}"></i>` : this.slot === 'trail' || this.slot === 'fx' ? `<i class="sw t-${it.id}"></i>` : `<img src="${pics.style(this.slot, it.id)}" alt="">`; return `<button class="card ${on ? 'sel' : ''}" data-a="style" data-v="${this.slot}:${it.id}" ${!own && s.ducks < it.cost ? 'data-poor' : ''}>${pic}<b>${on ? icon('check') : own ? tr('equip') : icon('duck') + it.cost}</b></button>`; }).join('')}</div><p class="note">${icon('duck')}${tr('ducks')}</p>`;
    const cmp = (k: string, val: number, mx: number): string => `<label>${tr(k)}<div class="bar"><i style="width:${Math.min(100, (val / mx) * 100)}%"></i></div></label>`, u = (id: UpgradeId): number => 1 + p.upgrades[id] * UPGRADES.find((x) => x.id === id)!.per;
    const old = $('.panel .scroll', this.screen)?.scrollTop ?? 0, same = this.current === 'garage';
    this.open('garage', `${this.head(tr('garage'), s)}<div class="info"><b>${tr('v_' + v.id)}</b><span>${tr('vd_' + v.id)}</span><div class="stats">${cmp('s_speed', v.speed * u('engine'), 60)}${cmp('s_power', v.impact * u('impact'), 6)}${cmp('s_hp', v.res * u('armor'), 10)}${cmp('s_turn', v.turn, 4.6)}${cmp('s_cargo', v.cargo * u('cargo'), 12)}</div><em>${icon('star')}<b>${tr('a_' + v.ability)}</b> ${tr('ad_' + v.ability)}</em></div><div class="panel"><div class="tabs">${(['upgrades', 'vehicles', 'style'] as Tab[]).map((k) => `<button class="${k === this.tab ? 'on' : ''}" data-a="tab" data-v="${k}">${tr(k)}</button>`).join('')}</div><div class="scroll">${body}</div></div>`);
    if (same) $('.panel .scroll', this.screen).scrollTop = old;
  }

  worlds(s: SaveData, unlocked: number, sel: number): void {
    this.open('worlds', `${this.head(tr('worlds'), s)}<div class="scroll"><div class="grid wo">${WORLDS.map((w, i) => { const ok = i <= unlocked, g = [0, 1, 2].map((k) => `<i class="${(s.secrets[i] >> k) & 1 ? 'on' : ''}"></i>`).join(''); return `<button class="world ${i === sel ? 'sel' : ''}" data-a="world" data-v="${i}" ${ok ? '' : 'disabled'} ><img class="bg" src="${pics.world(w.id)}" alt="" loading="lazy"><img class="bs" src="${pics.boss(w.boss)}" alt=""><div><b>${i + 1}. ${tr('w_' + w.id)}</b><span>${ok ? tr('wd_' + w.id) : icon('lock') + tr('unlockWorld')}</span><em>${icon('star')}${tr('m_' + w.mech)}<u class="gn">${g}</u>${s.cleared[i] ? icon('check') : `${s.objective[i]}/4`}</em></div></button>`; }).join('')}</div></div>`);
  }
  modes(s: SaveData, unlocked: number): void {
    const d = dailyConfig(unlocked), x = d.keys.map((k) => tr('mod_' + k)).join(', ');
    const M: [Mode, string, number][] = [['battle', 'trophy', 1], ['campaign', 'globe', 1], ['timetrial', 'clock', 2], ['daily', 'cal', 5], ['survival', 'skull', 6], ['endless', 'inf', 10], ['free', 'fist', 3]];
    this.open('modes', `${this.head(tr('modes'), s)}<div class="scroll"><div class="grid mo">${M.map(([m, i, l]) => { const ok = s.prof.level >= l, best = m === 'daily' ? s.dailyRun.score : m === 'battle' ? 0 : s.best[m]; return `<button class="card" data-a="mode" data-v="${m}" ${ok ? '' : 'disabled'}>${icon(ok ? i : 'lock')}<b>${tr('mode_' + m)}</b><span>${ok ? tr('md_' + m, { x }) : tr('unlockAt', { n: l })}</span>${best ? `<em>${tr('best')}: ${fmt(best)}${m === 'daily' && s.dailyRun.done ? icon('check') : ''}</em>` : ''}</button>`; }).join('')}</div></div>`);
  }
  missions(s: SaveData): void {
    const row = (m: Mission, k: string): string => `<div class="ms ${m.got ? 'got' : ''}"><div><b>${tr('ms_' + m.k, { n: fmt(m.n) })}</b><div class="bar"><i style="width:${Math.min(100, (m.v / m.n) * 100)}%"></i><span>${fmt(Math.min(m.v, m.n))}/${fmt(m.n)}</span></div></div><button data-a="claim" data-v="${k}" ${m.got || m.v < m.n ? 'disabled' : ''}>${m.got ? icon('check') : `+${m.d}${icon('duck')}`}</button></div>`;
    this.open('missions', `${this.head(tr('missions'), s)}<div class="scroll two"><section><h3>${tr('daily')}</h3>${s.daily.list.map((m, i) => row(m, 'd' + i)).join('')}</section><section><h3>${tr('weekly')}</h3>${s.weekly.list.map((m, i) => row(m, 'w' + i)).join('')}</section></div>`);
  }
  trophies(s: SaveData): void {
    const l = getLang(), t = s.totals, st: [string, string][] = [[tr('smashed'), fmt(t.smashed)], [tr('bestCombo'), fmt(t.bestCombo)], [tr('damage'), '$' + fmt(t.score * 137)], [tr('mode_timetrial'), fmt(s.best.timetrial ?? 0)], [tr('mode_survival'), fmt(s.best.survival ?? 0)], [tr('mode_endless'), fmt(s.best.endless ?? 0)]];
    this.open('trophies', `${this.head(`${tr('trophies')} ${s.trophies.length}/${TROPHIES.length}`, s)}<div class="scroll"><div class="statrow">${st.map(([a, b]) => `<div><b>${b}</b><span>${a}</span></div>`).join('')}</div><div class="grid tr_">${TROPHIES.map((x) => { const ok = s.trophies.includes(x.id), v = Math.min(x.n, x.v(s)); return `<div class="card ${ok ? 'sel' : ''}">${icon('cup')}<div><b>${x[l][0]}</b><span>${x[l][1]}</span>${ok ? '' : `<div class="bar"><i style="width:${(v / x.n) * 100}%"></i></div>`}</div><em>${ok ? icon('check') : `+${x.ducks}${icon('duck')}`}</em></div>`; }).join('')}</div>${s.prof.level >= BAL.prestige.minLevel ? `<div class="pres"><div><b>${tr('prestige')}</b><span>${tr('prestigeInfo')}</span></div><button class="mid" data-a="prestige">${tr('prestigeGo')}</button></div>` : ''}</div>`);
  }
  settings(s: SaveData, fullscreen: boolean, inGame: boolean): void {
    const q = s.settings, rg = (k: string, l: string, v: number, a = 0, b = 1): string => `<label class="row">${tr(l)}<input type="range" data-i="${k}" min="${a}" max="${b}" step="0.05" value="${v}"></label>`, ck = (k: string, l: string, v: boolean): string => `<label class="row">${tr(l)}<input type="checkbox" data-i="${k}" ${v ? 'checked' : ''}></label>`;
    this.open('settings', `${this.head(tr('settings'), s)}<div class="scroll"><div class="box">${rg('music', 'music', q.music)}${rg('sfx', 'sfx', q.sfx)}<div class="row">${tr('graphics')}<div class="seg">${(['auto', 'low', 'medium', 'high'] as const).map((k) => `<button class="${q.quality === k ? 'on' : ''}" data-a="quality" data-v="${k}">${tr('q_' + k)}</button>`).join('')}</div></div><div class="row">${tr('language')}<div class="seg">${[['en', 'English'], ['es', 'Español']].map(([k, n]) => `<button class="${getLang() === k ? 'on' : ''}" data-a="lang" data-v="${k}">${n}</button>`).join('')}</div></div>${rg('sens', 'sens', q.sens, 0.5, 1.6)}${ck('assist', 'assist', q.assist)}${ck('autoGas', 'autoGas', q.autoGas)}${ck('motion', 'motion', q.motion)}${fullscreen ? `<div class="row">${tr('fullscreen')}<button class="mid" data-a="fullscreen">${icon('full')}</button></div>` : ''}${inGame ? '' : `<div class="row"><span></span><button class="mid danger" data-a="reset">${tr('reset')}</button></div>`}</div></div>`);
  }
  confirm(text: string, act: string): void { this.open('confirm', `<div class="box"><h2>${text}</h2><div class="btns"><button class="mid" data-a="back">${tr('no')}</button><button class="mid danger" data-a="${act}">${tr('yes')}</button></div></div>`, 'modal'); }
  pause(sim: Sim, fullscreen: boolean): void { this.open('pause', `<div class="box"><h2>${tr('paused')}</h2><p>${tr('pausedSub')}</p><p class="ob">${this.objectiveText(sim.current, sim)}</p><button class="big" data-a="resume">${icon('play')}<span>${tr('resume')}</span></button><div class="btns"><button class="mid" data-a="settings">${icon('gear')}${tr('settings')}</button><button class="mid" data-a="menu">${icon('back')}${tr('quit')}</button>${fullscreen ? `<button class="mid" data-a="fullscreen" aria-label="${tr('fullscreen')}">${icon('full')}</button>` : ''}</div></div>`, 'modal'); }
  results(sim: Sim, r: ResultInfo): void {
    const s = sim.stats, row = (a: string, b: string): string => `<li><span>${a}</span><b>${b}</b></li>`;
    this.open('results', `<div class="box">${r.place ? `<div class="place p${r.place}"><b>#${r.place}</b><span>${r.place === 1 ? tr('crown') : tr('ofTen')}<small>${tr('kills', { n: r.kills! })}</small></span></div>` : ''}<h2 ${r.place ? 'hidden' : ''}>${tr(r.kind === 'world' ? 'resWorld' : r.kind === 'time' ? 'resTime' : 'resDead')}</h2>${r.record ? `<p class="rec">${tr('record')}</p>` : ''}${r.dailyDone ? `<p class="rec">${icon('duck')}${tr('dailyDone')}</p>` : ''}${r.ending ? `<p>${tr('ending')}</p>` : ''}${r.photo ? `<figure><img src="${r.photo.src}" alt=""><figcaption><small>${tr('monster')}</small><b>${r.photo.name}</b><span>${tr('pieces', { n: r.photo.n })}</span></figcaption></figure>` : ''}<div class="hero"><b>${fmt(s.score)}</b><span>${tr('score')}</span></div><ul>${row(tr('smashed'), fmt(s.smashed))}${row(tr('bestCombo'), '×' + s.bestCombo)}${row(tr('damage'), '$' + fmt(s.score * 137))}${row(tr('earned'), icon('coin') + fmt(s.coins))}</ul>${r.canDouble || r.canRevive ? `<div class="btns">${r.canRevive ? `<button class="mid ad" data-a="revive">${icon('ad')}${tr('adRevive')}</button>` : ''}${r.canDouble ? `<button class="mid ad" data-a="double">${icon('ad')}${tr('adDouble')}</button>` : ''}</div>` : ''}<button class="big" data-a="${r.nextWorld !== null ? 'next' : r.kind === 'world' ? 'stay' : 'retry'}">${icon(r.nextWorld !== null ? 'play' : 'redo')}<span>${tr(r.nextWorld !== null ? 'next' : r.kind === 'world' ? 'stay' : 'retry')}${r.nextWorld !== null ? `<small>${tr('w_' + WORLDS[r.nextWorld].id)}</small>` : ''}</span></button><div class="btns">${r.nextWorld !== null ? `<button class="mid" data-a="stay">${tr('stay')}</button>` : ''}<button class="mid" data-a="menu">${tr('quit')}</button></div></div>`, 'modal');
  }
}
const PRIO: UpgradeId[] = ['impact', 'engine', 'magnet', 'wheels', 'turbo', 'armor', 'coins', 'energy', 'cargo', 'ability'];
