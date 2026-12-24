/* Palazoo — bucle del juego, cámara, marcador, menús, torneo y repeticiones. Las reglas están en sim.mjs. */
import * as THREE from 'three';
import * as S from './sim.mjs';
import { Bot } from './bots.mjs';
import { makeAnimal, loadBaked } from './animales.js';
import { Puppet, SCALE } from './anima.js';
import { makeCourt, TEAM } from './pista.js';
import { Stage, LEVEL } from './motor.js';
import { Magic, POWC } from './magia.js';
import { initInput, readInput, clearKeys, tin } from './mandos.js';
import { audio, wake, setMute, sleep, crowd, tone, noise, pop, glass, jingle, music, duck } from './sonido.js';
import { TXT } from './textos.js';
import { PALAS, OWN, palaOf, palaIcon } from './palas.js';

const $ = (id) => document.getElementById(id), { clamp, side } = S, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const IDS = S.CAST.map((c) => c.id), PLACES = ['playa', 'selva', 'nieve', 'feria'], FREE = ['gorila', 'rana', 'zorro', 'panda'], PRIZE = ['pulpo', 'pinguino', 'camaleon', 'elefante'], ORDER = [...FREE, ...PRIZE];
const RIVALS = [[['rana', 'panda'], ['zorro', 'gorila'], ['rana', 'pulpo']], [['panda', 'zorro'], ['gorila', 'pulpo'], ['rana', 'pinguino']], [['pinguino', 'zorro'], ['pulpo', 'gorila'], ['panda', 'camaleon']], [['camaleon', 'pulpo'], ['pinguino', 'gorila'], ['zorro', 'elefante']]];
const CUP_S = [.06, .3, .52, .74], LEV_S = [.08, .36, .64, .95];
let save = { lang: /^ca/.test(navigator.language || '') ? 'ca' : /^(es|gl|eu)/.test(navigator.language || '') ? 'es' : 'en', mute: false, q: touch ? 1 : 0, who: 'zorro', mate: 'panda', size: 1, lev: 0, place: 'playa', cup: 0, round: 0, open: 0, tips: {}, games: 0, wins: 0, pala: 'coco' };
try { Object.assign(save, JSON.parse(localStorage.getItem('palazoo') || '{}')); } catch (e) { /* sin memoria */ }
for (const [k, m] of [['q', 4], ['size', 1], ['lev', 3], ['cup', 3], ['round', 2], ['open', 4]]) save[k] = clamp(save[k] | 0, 0, m); if (!TXT[save.lang]) save.lang = 'es'; if (!PLACES.includes(save.place)) save.place = 'playa'; if (!save.tips || typeof save.tips !== 'object') save.tips = {}; save.cup = Math.min(save.cup, save.open, 3); save.wins |= 0; const hasP = (p) => save.wins >= (p.wins || 0); if (!hasP(palaOf(save.pala))) save.pala = 'coco'; save.pala = palaOf(save.pala).id;
const store = () => { try { localStorage.setItem('palazoo', JSON.stringify(save)); } catch (e) { /* sin memoria */ } }, has = (k) => FREE.includes(k) || PRIZE.indexOf(k) > -1 && PRIZE.indexOf(k) < save.open;
if (!has(save.who)) save.who = 'zorro'; if (!has(save.mate) || save.mate === save.who) save.mate = FREE.find((k) => k !== save.who);
const force = /[?&]q=(\d)/.exec(location.search); if (force) save.q = Math.min(4, +force[1]); let L = TXT[save.lang];
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }, faceX = (k) => IDS.indexOf(k) / 7 * 100 + '%', face = (k) => { const f = el('i', 'face'); f.style.setProperty('--x', faceX(k)); return f; };

// ---------- Estado ----------
let stage, mg, mode = 'load', kind = 'cup', M = null, bots = [], guide = null, views = [], time = 0, acc = 0, slow = 0, slowK = .3, shake = 0, flash = 0, hype = 0, paused = false, sayT = 0, rec = [], replay = null, wantRep = null, sinceRep = 9, plan = null, planOf = null, tk = 0, yawF = 0, cam0 = null, vsT = 0, ending = null, cutT = 0, casts = [], cur = null, shP = null, starTip = 0, tipK = '', tipT = 0, zoom = 0, sinceCut = 0, full = 0;

/** Un personaje en pantalla. */
class View {
  constructor(k, team, pala = OWN[k]) { this.pala = pala; this.kind = k; this.team = team; this.A = makeAnimal(k, TEAM[team], undefined, pala); this.P = new Puppet(this.A); stage.scene.add(this.A.root); this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), mg.blob); this.blob.rotation.x = -Math.PI / 2; this.blob.renderOrder = 1; stage.scene.add(this.blob); this.st = new THREE.Group(); for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(mg.sg, mg.sm); s.scale.setScalar(.09); s.position.set(Math.cos(i * 2.09) * .42, 0, Math.sin(i * 2.09) * .42); this.st.add(s); } this.st.visible = false; stage.scene.add(this.st); this.yaw = team ? 0 : Math.PI; this.dust = 0; this.fl = 0; }
  draw(dt, s) { this.P.update(dt, s); const v = this.A.mat.userData.u; this.blob.position.set(s.x, .027, s.z); this.blob.visible = !stage.lv.shadow; this.st.visible = s.stun > 0; if (s.stun > 0) { this.st.position.set(s.x, s.y + this.top + .15, s.z); this.st.rotation.y = time * 6; } this.fl = Math.max(0, this.fl - dt * 3.2); const g = s.sup ? .32 + Math.sin(time * 14) * .16 : s.fast > 0 ? .4 : 0; const ch = s.want ? clamp((s.ch || 0) / .55, 0, 1) : 0; v.fl.value.w = Math.max(this.fl, g, ch >= 1 ? .3 + Math.sin(time * 26) * .12 : ch * .16); if (ch > 0 && !s.sup && !(s.fast > 0)) v.fl.value.set(1.1, .92, .35, v.fl.value.w); else if (!s.sup && !(s.fast > 0)) v.fl.value.set(1, 1, 1, v.fl.value.w); if (s.sup || s.fast > 0) v.fl.value.set(...new THREE.Color(POWC[this.kind]).toArray(), v.fl.value.w); }
  get top() { const g = this.A.mesh.geometry; if (!g.boundingBox) g.computeBoundingBox(); return g.boundingBox.max.y * SCALE; }
  kill() { stage.scene.remove(this.A.root, this.blob, this.st); this.A.root.traverse((o) => { if (o.isSkinnedMesh) { o.skeleton.dispose(); o.material.dispose(); } else if (o.isMesh) { if (!o.parent.userData.shared) o.geometry.dispose(); o.material.dispose(); } }); this.blob.geometry.dispose(); }
}
function setViews(list) { const old = views; views = list.map(([k, t, p = OWN[k]]) => { const i = old.findIndex((v) => v && v.kind === k && v.team === t && v.pala === p); if (i < 0) return new View(k, t, p); const v = old[i]; old[i] = null; return v; }); for (const v of old) if (v) v.kill(); }
function court(name) { if (stage.court && stage.court.name === name) return; stage.setCourt(makeCourt(name, { hi: !touch, shadow: stage.lv.shadow || 1024, crowd: touch ? 420 : 800 })); }
function wipe(fn) { const w = $('wipe'); w.classList.remove('open'); setTimeout(() => { fn(); stage.render(0); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('open'))); }, calm ? 20 : 430); }
const go = (m) => { mode = m; document.body.dataset.mode = m; };
const click = () => { wake(); tone(620, .07, 'triangle', .13, 880); };

// ---------- Textos y menús ----------
const CUP = (c) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${c}" d="M6 3h12v2h3v3a4 4 0 0 1-4 4 5 5 0 0 1-4 3v3h3v3H8v-3h3v-3a5 5 0 0 1-4-3 4 4 0 0 1-4-4V5h3zm0 4H5v1a2 2 0 0 0 1 1.700zm12 2.700A2 2 0 0 0 19 8V7h-1z"/></svg>`;
function seg(id, list, val, fn) { $(id).replaceChildren(...list.map(([v, t]) => { const b = el('button', '', t); b.setAttribute('aria-pressed', v === val); b.onclick = () => { click(); fn(v); store(); pick(); }; return b; })); }
function labels() {
  L = TXT[save.lang]; document.documentElement.lang = save.lang; $('tag').textContent = L.tag; $('hCup').textContent = L.cup; $('hQuick').textContent = L.quick; $('hHow').textContent = $('oT').textContent = L.how; $('hSnd').textContent = $('dS').textContent = save.mute ? L.soff : L.son; $('hLang').textContent = L.other; $('pBack').textContent = L.back; $('pGo').textContent = L.play; $('dT').textContent = L.pause; $('dC').textContent = L.cont; $('oC').textContent = L.back; $('dQ').textContent = L.quit; $('oR').textContent = L.rules; $('bPause').setAttribute('aria-label', L.pause); $('rep').textContent = L.replay; $('skip').textContent = L.skip;
  for (const [i, t] of [['bH', L.hit], ['bL', L.lob], ['bP', L.power]]) $(i).querySelector('b').textContent = t; const keys = (touch ? L.keysT : L.keys).flatMap(([a, b]) => [el('dt', '', a), el('dd', '', b)]); $('k1').replaceChildren(...keys); $('k2').replaceChildren(...keys.map((k) => k.cloneNode(true)));
}
function pick() { // pantalla de elección
  const n = save.who, c = S.kindOf(n); $('faces').replaceChildren(...ORDER.map((k) => { const b = el('button', has(k) ? '' : 'lk'); b.style.setProperty('--x', faceX(k)); b.setAttribute('aria-label', L.names[k] + (has(k) ? '' : '. ' + L.lockC(L.cups[PRIZE.indexOf(k)]))); b.setAttribute('aria-pressed', k === (cur || n)); b.onclick = () => { click(); cur = k; if (has(k)) { save.who = k; if (save.mate === k) save.mate = ORDER.find((m) => m !== k && has(m)); store(); } pick(); if (views[0]) { views[0].P.sqv += 3; views[0].joy = 1.1; } }; return b; }));
  const sh = cur || n, sc = S.kindOf(sh), ok = has(sh); void c; $('wN').textContent = L.names[sh]; $('wP').textContent = L.pow[sh][0]; $('wD').textContent = ok ? L.pow[sh][1] : L.lockC(L.cups[PRIZE.indexOf(sh)]); $('stats').replaceChildren(...L.st.map((t, i) => { const d = el('div'), dd = el('dd'); const plus = ['', 'power', 'reach', 'control'][i] === palaOf(save.pala).up ? 1 : 0; for (let k = 0; k < 6; k++) dd.append(el('i', k < sc.st[i] ? 'y' : k < sc.st[i] + plus ? 'y p' : '')); dd.setAttribute('aria-label', sc.st[i] + plus + '/6'); d.append(el('dt', '', t), dd); return d; }));
  const cup = kind === 'cup'; $('cups').hidden = !cup; for (const i of ['sSize', 'sLev', 'sPlace']) $(i).hidden = cup;
  if (cup) $('cups').replaceChildren(...L.cups.map((t, i) => { const b = el('button'), lock = i > save.open; b.innerHTML = CUP(lock ? '#aab3d6' : i < save.open ? '#ffb300' : save.cup === i ? '#fff' : '#22a7ff'); b.append(el('span', '', t), el('small', '', lock ? '' : i < save.open ? L.won : i === save.cup && save.round ? L.round[save.round] : L.names[PRIZE[i]])); b.disabled = lock; if (lock) b.title = L.locked; b.setAttribute('aria-pressed', i === save.cup); b.onclick = () => { click(); if (save.cup !== i) save.round = 0; save.cup = i; store(); pick(); }; return b; }));
  else { seg('sSize', L.size.map((t, i) => [i, t]), save.size, (v) => { save.size = v; }); seg('sLev', L.lev.map((t, i) => [i, t]), save.lev, (v) => { save.lev = v; }); seg('sPlace', PLACES.map((p) => [p, L.place[p]]), save.place, (v) => { save.place = v; }); }
  const duo = cup || save.size === 1; $('mate').hidden = !duo; $('mate').querySelector('.face').style.setProperty('--x', faceX(save.mate)); $('mate').querySelector('span').textContent = `${L.mate}: ${L.names[save.mate]}`; $('pGo').disabled = !ok; $('pGo').style.opacity = ok ? 1 : .45; if (mode === 'pick') setViews([[sh, 0, save.pala]]);
  const pl = palaOf(shP || save.pala); $('palas').replaceChildren(...PALAS.map((p) => { const b = el('button', hasP(p) ? '' : 'lk'), im = el('img'); im.src = palaIcon(p.id); im.alt = ''; b.append(im); b.setAttribute('aria-label', L.palas[p.id] + ', ' + L.shape[p.f]); b.setAttribute('aria-pressed', p === pl); b.onclick = () => { click(); shP = p.id; if (hasP(p)) { save.pala = p.id; store(); } pick(); }; return b; })); $('palaT').textContent = hasP(pl) ? `${L.palas[pl.id]}: ${L.shape[pl.f]}` : `${L.palas[pl.id]}: ${L.lockP(pl.wins - save.wins)}`;
}
function home() { go('home'); M = null; replay = null; paused = false; ending = null; mg.hide(); clearKeys(); labels(); $('hud').classList.remove('re'); $('ink').classList.remove('on'); const o = ['zorro', 'gorila', 'rana', 'panda']; setViews(o.map((k, i) => [k, i % 2])); cam0 = null; stage.court.near(0); stage.court.led('PALAZOO'); music('menu'); }
function toPick(k) { kind = k; cur = shP = null; go('pick'); mg.hide(); pick(); cam0 = null; music('menu'); }

function start() {
  const cup = kind === 'cup', per = cup || save.size === 1 ? 2 : 1, place = cup ? PLACES[save.cup] : save.place, sk = cup ? CUP_S[save.cup] + save.round * .08 : LEV_S[save.lev]; let foes;
  if (cup) { const used = [save.who, save.mate]; foes = RIVALS[save.cup][save.round].map((k) => k); foes = foes.map((k, i) => { if (!used.includes(k) || (save.round === 2 && i === 1)) return k; const n = FREE.concat(PRIZE.slice(0, save.cup + 1)).find((m) => !used.includes(m) && !foes.includes(m)) || k; used.push(n); return n; }); } else { const pool = IDS.filter((k) => k !== save.who && k !== save.mate).sort(() => Math.random() - .5); foes = pool.slice(0, per); }
  const cast = [save.who, ...(per === 2 ? [save.mate] : []), ...foes]; clearKeys(); if (document.activeElement) document.activeElement.blur();
  wipe(() => {
    court(place); mg.hide(); M = new S.Match({ cast, mod: palaOf(save.pala).up }); M.men.forEach((b) => { if (b.team) b.speed *= .84 + .16 * Math.min(1, sk * 1.4); }); { const b = M.men[0], e = 1 - Math.min(1, sk * 1.25); b.speed *= 1 + e * (per === 1 ? .2 : .08); b.reach += e * (per === 1 ? .3 : .12); if (per === 1) M.men[1].speed *= 1 - e * .16; } bots = M.men.map((b) => (b.id ? new Bot(b.id, b.team ? sk : Math.min(1, sk + .16)) : null)); guide = new Bot(0, .72); setViews(M.men.map((b) => (b.id ? [b.kind, b.team] : [b.kind, 0, save.pala]))); casts = M.men.map(() => 0); M.sk = sk;
    go('vs'); vsT = 0; const box = (id, l) => $(id).replaceChildren(...l.map((k) => { const d = el('div'); d.append(face(k), el('span', '', L.names[k])); return d; })); box('vA', cast.slice(0, per)); box('vB', foes); $('vR').textContent = cup ? `${L.cups[save.cup]}. ${L.round[save.round]}` : `${L.place[place]}. ${L.lev[save.lev]}`;
    acc = 0; slow = 0; rec = []; replay = null; wantRep = null; sinceRep = 9; plan = planOf = null; cam0 = null; ending = null; hype = 0; tipK = ''; board(); music('play', { playa: 0, selva: -3, nieve: 2, feria: -5 }[place]); stage.court.near(.3); $('say').className = ''; $('tip').hidden = true;
  });
}
function board() {
  const rows = [0, 1].map((t) => { const d = el('div'); d.style.setProperty('--c', TEAM[t]); for (const b of M.men.filter((k) => k.team === t)) { const e = el('span', 'en'); e.append(face(b.kind)); e.id = 'en' + b.id; d.append(e); } d.append(el('b', '', '0'), el('u', '', '0'), el('span', 'sv')); return d; }); $('sc').replaceChildren(...rows); $('bP').querySelector('b').textContent = L.power; hud.k = '';
}
function hud() {
  const s = M.men[M.serverId].team, k = [M.games, M.pts, s, M.phase === 'serve'].join(); if (k !== hud.k) { hud.k = k; [0, 1].forEach((t) => { const r = $('sc').children[t]; r.querySelector('b').textContent = M.games[t]; r.querySelector('u').textContent = M.label(t); r.querySelector('.sv').className = s === t ? 'sv s' : 'sv'; }); }
  for (const b of M.men) { const e = $('en' + b.id), v = Math.round(b.energy); if (e.v !== v) { e.v = v; e.style.setProperty('--e', v); e.classList.toggle('full', v >= 100); if (!b.id) { $('bP').style.setProperty('--e', v); $('bP').classList.toggle('full', v >= 100); } } }
}
function say(big, small = '', t = 1.2, color = '#fff') { const e = $('say'); $('sB').textContent = big; $('sS').textContent = small; $('sS').hidden = !small; e.style.setProperty('--c', color); e.className = ''; void e.offsetWidth; e.className = 'on'; sayT = t; }
const pv = new THREE.Vector3();
function fly(txt, p, color) { pv.set(...p).project(stage.cam); if (pv.z > 1) return; const f = el('span', 'fly', txt), x = clamp((pv.x * .5 + .5) * stage.W, 80, stage.W - 80), y = (.5 - pv.y * .5) * stage.H; f.style.color = color; f.style.transform = `translate(calc(${x}px - 50%),${y}px)`; $('flys').append(f); setTimeout(() => f.remove(), 1000); }
function cutIn(b) { const c = $('cut'); c.className = ''; void c.offsetWidth; c.style.setProperty('--c', TEAM[b.team]); c.querySelector('.face').style.setProperty('--x', faceX(b.kind)); c.querySelector('span').textContent = `¡${L.pow[b.kind][0]}!`.replace('¡', save.lang === 'es' ? '¡' : ''); c.className = b.id ? 'on min' : 'on'; clearTimeout(cutIn.t); cutIn.t = setTimeout(() => { c.className = ''; }, b.id ? 1250 : 950); }

// ---------- Fin del partido ----------
function finish() {
  const win = M.games[0] > M.games[1], cup = kind === 'cup', last = cup && win && save.round === 2; let info = ''; save.games++; const was = save.cup;
  if (cup && win) { if (last) { info = L.champ(L.cups[save.cup]); if (save.cup === save.open) { info += ' ' + L.unlock(L.names[PRIZE[save.cup]]); save.open++; } save.round = 0; if (save.cup < 3) save.cup++; } else { save.round++; info = `${L.cups[was]}. ${L.round[save.round]}`; } } if (win) { save.wins++; const p = PALAS.find((k) => k.wins === save.wins); if (p) { info += (info ? '. ' : '') + L.newP(L.palas[p.id]); save.pala = p.id; } } store();
  ending = { win, last, t: 0 }; go('end'); $('eT').textContent = win ? L.win : L.lose; $('eT').style.color = win ? '#ffd02e' : '#fff'; $('eS').textContent = `${M.games[0]} – ${M.games[1]}`; $('eI').textContent = info; $('eI').hidden = !info; const tb = $('eB'); tb.replaceChildren(); const h = el('tr'); L.cols.forEach((c) => h.append(el('th', '', c))); tb.append(h);
  for (const b of M.men) { const r = el('tr'), a = el('td'); r.style.setProperty('--c', TEAM[b.team]); a.append(face(b.kind), el('span', '', b.id ? L.names[b.kind] : L.you)); r.append(a, ...[b.stats.win, b.stats.smash, b.stats.pow].map((v) => el('td', '', v))); tb.append(r); } $('eL').textContent = `${L.best}: ${M.longest}`; { const nx = PALAS.find((p) => p.wins > save.wins), pv = nx ? Math.max(0, ...PALAS.filter((p) => (p.wins || 0) <= save.wins).map((p) => p.wins || 0)) : 0; $('eP').hidden = !nx; if (nx) { $('eP').querySelector('img').src = palaIcon(nx.id); $('eP').querySelector('span').textContent = `${L.palas[nx.id]}: ${L.lockP(nx.wins - save.wins)}`; $('eP').querySelector('i').style.width = Math.max(6, (save.wins - pv) / (nx.wins - pv) * 100) + '%'; } } $('eM').textContent = L.menu; $('eG').textContent = win && cup ? L.next : L.again; $('eG').onclick = () => { click(); if (last) toPick('cup'); else start(); };
  const w = win ? 0 : 1, list = M.men.filter((b) => b.team === w).map((b) => (b.id ? [b.kind, w] : [b.kind, w, save.pala])); setViews(list); mg.hide(); mg.cup.visible = last; stage.court.near(0); music(null); jingle(win ? [523, 659, 784, 1047, 0, 784, 1047] : [440, 415, 392, 330], win ? .13 : .22); if (win) mg.conf.burst([0, 4, 3], [...TEAM, '#ffffff', '#22a7ff'], 260, 13); setTimeout(() => { if (mode === 'end') music('menu'); }, 2600); cam0 = null; hype = win ? 2 : .5; $('ink').classList.remove('on'); $('say').className = ''; $('tip').hidden = true;
}

// ---------- Sucesos del partido ----------
function events() {
  for (const e of M.events) {
    const b = e.id >= 0 ? M.men[e.id] : null, v = b && views[b.id], p = e.p, me = e.id === 0;
    if (e.type === 'hit') {
      const sm = /smash|kick/.test(e.kind), k = b.team ? .75 : 1; pop(clamp(e.v / 26, 0, 1), k); if (sm) { noise(.25, .25, 500, 'bandpass', 120); hype = Math.max(hype, .8); zoom = 1; if (!calm) { slow = .1; slowK = .12; shake = Math.max(shake, .32); } mg.stars(p, 16, TEAM[b.team], 7); fly(L.smash, [b.x, 2.5 + b.y, b.z], TEAM[b.team]); } else mg.stars(p, e.perfect ? 10 : 4, TEAM[b.team], 4);
      if (e.kind === 'dive') mg.puff([b.x, 0, b.z], 9, { v: 3 }); if (e.perfect && me && !sm) { fly(L.perfect, [b.x, 2.5, b.z], '#ffd02e'); tone(1320, .12, 'triangle', .12); tone(1760, .18, 'triangle', .1, 0, .06); } if (e.pow) { v.fl = 1; mg.shock.fire(p, POWC[e.pow], false); noise(.4, .3, 300, 'lowpass', 80); } if (b.team === 0 && b.id) save.tips.m = 1; if (me) { if (e.kind === 'serve') save.tips.serve = 1; else save.tips.hit = (save.tips.hit | 0) + 1; }
      if (M.rally >= 5) { const c = $('cnt'); c.textContent = M.rally; c.style.color = M.rally >= 16 ? '#ff6a9c' : M.rally >= 10 ? '#ffd02e' : '#fff'; c.className = ''; void c.offsetWidth; c.className = 'on'; tone(440 * 2 ** (Math.min(M.rally, 24) / 12), .07, 'sine', .045); }
      if (M.rally === 12 || M.rally === 20) hype = Math.max(hype, 1.1); if (me) { full = 0; if (navigator.vibrate && touch) try { navigator.vibrate(sm ? 30 : e.perfect ? 18 : 8); } catch (x) { /* nada */ } }
    } else if (e.type === 'power') { cutIn(b); casts[b.id] = .8; if (!calm) { slow = me ? .85 : .22; slowK = me ? .05 : .25; } if (me) save.tips.pow = 1; hype = Math.max(hype, 1); tone(180, .5, 'sawtooth', .09, 880); tone(270, .5, 'square', .04, 1320); mg.shock.fire([b.x, 1, b.z], POWC[b.kind], false); if (b.kind === 'elefante') { noise(2.6, .4, 500, 'bandpass', 900); tone(330, .5, 'sawtooth', .1, 620, .2); } if (b.kind === 'pinguino') [1568, 2093, 2637].forEach((f, i) => tone(f, .4, 'sine', .07, 0, .2 + i * .07)); if (b.kind === 'pulpo') { noise(.4, .4, 260, 'lowpass', 90, .2); if (b.team) { $('ink').classList.add('on'); setTimeout(() => $('ink').classList.remove('on'), 1500); } } }
    else if (e.type === 'starOn') { [1175, 1568, 1976].forEach((f, i) => tone(f, .16, 'sine', .06, 0, i * .06)); if (!save.tips.star) starTip = 4; }
    else if (e.type === 'star') { mg.stars(p, 26, '#ffd21f', 8); jingle([1047, 1319, 1568, 2093], .06, 'triangle', .15); fly(L.star, [p[0], p[1] + .4, 0], TEAM[e.team]); hype = Math.max(hype, .9); if (me) save.tips.star = 1; }
    else if (e.type === 'ready') { if (me) { jingle([784, 988, 1319], .07); v.fl = .55; } }
    else if (e.type === 'tongue') { mg.tongue([b.x, b.y + 1.6, b.z - .35 * side(b.team)], p); tone(300, .2, 'sine', .25, 1500); noise(.12, .2, 1400); }
    else if (e.type === 'quake') { shake = Math.max(shake, 1); mg.shock.fire([p[0], .1, p[2]], '#ff6a1f', false); mg.puff(p, 26, { v: 6, up: 3, s: .7, a: .8 }); mg.stars(p, 14, '#ff6a1f', 7); tone(70, .7, 'sine', .7, 28); noise(.7, .5, 160, 'lowpass', 50); hype = 1.3; }
    else if (e.type === 'jump') noise(.12, .07, 700, 'bandpass', 1500); else if (e.type === 'land') mg.puff([b.x, 0, b.z], 6, { v: 2 }); else if (e.type === 'dive') { noise(.25, .14, 500, 'bandpass', 220); mg.puff([b.x, 0, b.z], 6); }
    else if (e.type === 'bounce') { const k = clamp(e.v / 9, .15, 1); tone(190, .09, 'sine', .3 * k, 80); noise(.035, .13 * k, 850); mg.puff(p, 4, { v: 1.2, s: .28 }); if (M.ball.big) { shake = Math.max(shake, .35); tone(80, .3, 'sine', .5, 40); mg.puff(p, 12, { v: 4, s: .6 }); } }
    else if (e.type === 'wall') { glass(clamp(e.v / 16, .2, 1)); stage.court.glassHit(p); mg.stars(p, 4, '#ffffff', 2.5); } else if (e.type === 'net') { noise(.16, .2, 380); mg.puff(p, 4, { v: 1 }); } else if (e.type === 'cord') { tone(240, .14, 'triangle', .2, 160); noise(.08, .15, 700); }
    else if (e.type === 'over') noise(.5, .15, 900, 'bandpass', 300);
    else if (e.type === 'point') {
      $('cnt').className = ''; const us = e.team === 0, col = TEAM[e.team], big = e.end ? L.match : e.game ? L.game : e.why === 'double' && us && e.by === 0 ? L.yours : L.why[e.why]; say(big, e.rally >= 12 ? L.long(e.rally) : '', 1.7, col); hype = Math.max(hype, us ? 1.6 : .8, e.rally / 12); stage.court.led(us ? '¡PALAZO!' : 'PALAZOO', col, [us ? '#1a1b4b' : '#ffffff']); jingle(us ? (e.game ? [523, 659, 784, 1047] : [659, 784, 1047]) : [392, 330], .09, 'triangle', .14); if (us) mg.conf.burst([0, 3.4, -1], [...TEAM, '#ffffff'], e.game ? 160 : 60, 9);
      const h = M.men[M.lastId], fine = h && h.team === e.team && (e.why === 'over' || e.why === 'back' || /smash|kick|super|dive/.test((h.swing || {}).kind) || e.rally >= 14); if (fine && (sinceRep >= 2 || e.end) && !calm && rec.length > 60) { wantRep = { at: rec.length - 1, team: e.team, id: h.id, hit: Math.round((M.t - M.hitAt) * 60), wait: .75 }; sinceRep = 0; } else sinceRep++;
    } else if (e.type === 'setup') { rec = []; stage.court.led('PALAZOO'); plan = null; const sv = M.men[M.serverId], who = `${L.serve}: ${sv.id ? L.names[sv.kind] : L.you}`; if (M.golden) say(L.golden, who, 1.4, '#ffd02e'); else if (M.pts[0] + M.pts[1]) say(`${M.label(0)} – ${M.label(1)}`, who, 1); else say(`${L.game} ${M.games[0]} – ${M.games[1]}`, who, 1.2); } else if (e.type === 'end') { finish(); }
  }
  M.events.length = 0;
}

// ---------- Ayuda al jugador ----------
/** Mira a dónde conviene ir y, según el nivel, acompaña un poco el movimiento. */
function assist(inp, dt) {
  const b = M.men[0]; void dt; if (M.path !== planOf) { planOf = M.path; plan = null; } if (M.phase === 'play' && M.last === 1 && M.path) { const now = M.t - M.hitAt - M.pathT; if (now > .1 && (!plan || now > plan.t + .05 || (!plan.mine && now > (plan.next || 0)))) { const mate = M.men.find((k) => k.team === 0 && k.id); plan = guide.choose(M, b, mate) || { mine: false, t: now + .2, next: now + .15 }; } } else plan = null;
  inp.ax = inp.mx; inp.az = inp.mz; if (M.size === 1 && M.sk < .7 && M.phase === 'play' && M.last === 0 && !inp.mx && !inp.mz) { const x = -b.x, z = 7.4 - b.z, d = Math.hypot(x, z); if (d > .5) { inp.mx = x / d * .75; inp.mz = z / d * .75; } return inp; } if (!plan || !plan.mine || b.stun > 0) return inp; const dx = plan.x - b.x, dz = plan.z - b.z, d = Math.hypot(dx, dz), l = Math.hypot(inp.mx, inp.mz), k = M.sk < .4 ? .62 : M.sk < .7 ? .45 : .3;
  if (l > .3 && d > .15) { const dot = (dx * inp.mx + dz * inp.mz) / d / l; if (dot > .35) { inp.mx += (dx / d * l - inp.mx) * k; inp.mz += (dz / d * l - inp.mz) * k; } } else if (l <= .3 && d > .12 && d < (M.sk < .4 ? 3 : 1.4)) { const q = Math.min(1, d / .5) * (M.sk < .4 ? .85 : .6); inp.mx = dx / d * q; inp.mz = dz / d * q; }
  if (b.want && d < 1.3 && d > .1) { const q = Math.min(1, d / .4); inp.mx = dx / d * q; inp.mz = dz / d * q; } return inp;
}
function marks(rp) {
  const b = M.men[0], live = M.phase === 'play' && !rp, u = mg.u; const on = live && plan && plan.mine, now = M.t - M.hitAt - M.pathT; u.a.value += ((on ? 1 : 0) - u.a.value) * .3; mg.spot.visible = u.a.value > .02; if (on) { mg.spot.position.x = plan.x; mg.spot.position.z = plan.z; u.k.value = clamp((plan.t - now) / 1.1, 0, 1); u.st.value = plan.smash ? 1 : 0; u.c.value.set(plan.smash ? '#ff3b7d' : '#ffd02e'); }
  const ld = live && M.path && M.path.land && M.bounces === 0 && !M.ball.hid && M.path.land.t > now; mg.land.visible = !!ld; if (ld) { mg.land.position.x = M.path.land.p[0]; mg.land.position.z = M.path.land.p[2]; mg.lu.a.value = .85; mg.lu.c.value.set(M.last ? '#ff3b7d' : '#ffffff'); }
  const ai = !rp && b.want && (M.phase === 'play' || (M.phase === 'serve' && M.serverId === 0)); mg.aim.visible = !!ai; if (ai) { const ch = clamp(b.charge / .55, 0, 1), sv = M.phase === 'serve', sx = Math.sign(M.boxX); mg.aim.position.x = sv ? sx * clamp(3 + b.ax * sx * 2.1, .8, 5.2) : (b.ax || 0) * S.W * .85; mg.aim.position.z = sv ? -(5.6 + ch * 1.5) : b.want === 'lob' ? (b.az < -.45 ? -2.3 : -10.6) : -(9.2 + ch * 1.6); mg.au.a.value = .9; mg.au.c.value.set(ch >= 1 ? '#ffd02e' : '#ffffff'); mg.aim.scale.setScalar(.95 - ch * .3); }
  mg.arrow.visible = !rp && M.phase !== 'end'; mg.arrow.position.set(b.x, b.y + views[0].top + .42 + Math.sin(time * 5) * .07, b.z);
}
function hints(dt) {
  const b = M.men[0], t = save.tips; let k = ''; if (M.phase === 'serve' && M.serverId === 0 && !t.serve && M.phaseT > .4) k = 'serve'; else if (M.phase === 'play' && plan && plan.mine && (t.hit | 0) < 6) { const d = Math.hypot(plan.x - b.x, plan.z - b.z); k = d > 1.2 ? 'move' : 'hit'; } else if (M.phase === 'play' && b.energy >= 100 && !t.pow) k = 'pow'; else if (M.star && starTip > 0) { starTip -= dt; k = 'star'; } else if (M.phase === 'play' && (t.hit | 0) >= 6 && (t.hit | 0) < 10 && plan && plan.mine) k = 'aim';
  tipT -= dt; if (k !== tipK && (k || tipT < 0)) { tipK = k; tipT = .9; $('tip').hidden = !k; if (k) $('tip').textContent = L.tip[k][touch ? 0 : 1]; }
}

// ---------- Repeticiones ----------
const snap = () => ({ q: { p: M.ball.p.slice(), v: M.ball.v.slice(), big: M.ball.big, hid: M.ball.hid, pow: M.ball.pow, team: M.ball.team, held: M.ball.held, out: M.ball.out }, m: M.men.map((b, i) => ({ x: b.x, y: b.y, z: b.z, vx: b.vx, vz: b.vz, want: b.want, ch: b.charge, hitT: b.hitT, swing: b.swing, dive: b.dive, stun: b.stun, mood: M.phase === 'point' ? b.mood : 0, sup: b.sup, fast: b.fast, cast: casts[i] })), fx: M.fx.length ? M.fx.map((f) => ({ ...f })) : [], star: M.star && { ...M.star } });
const mix = (a, b, t) => { const l = (u, v) => u + (v - u) * t, near = Math.hypot(a.q.p[0] - b.q.p[0], a.q.p[2] - b.q.p[2]) < 2; return { ...a, q: { ...a.q, p: near ? a.q.p.map((v, i) => l(v, b.q.p[i])) : a.q.p }, m: a.m.map((m, i) => { const n = b.m[i]; return { ...m, x: l(m.x, n.x), y: l(m.y, n.y), z: l(m.z, n.z), hitT: n.hitT > m.hitT ? l(m.hitT, n.hitT) : m.hitT }; }) }; };
function startReplay() { const w = wantRep; wantRep = null; const fr = rec.slice(), hit = Math.max(0, w.at - w.hit); replay = { fr, t: Math.max(0, hit - 62), hit, end: Math.min(fr.length - 1, w.at + 34), id: w.id, team: w.team, ang: Math.random() < .5 ? 1 : -1 }; $('hud').classList.add('re'); $('rep').hidden = $('skip').hidden = false; $('say').className = ''; mg.trail.clear(); music(null); noise(.4, .2, 1200, 'bandpass', 300); cam0 = null; }
function endReplay() { if (!replay) return; replay = null; $('hud').classList.remove('re'); $('rep').hidden = $('skip').hidden = true; mg.trail.clear(); cam0 = null; music('play', { playa: 0, selva: -3, nieve: 2, feria: -5 }[stage.court.name]); }

// ---------- Cámara ----------
const cp = new THREE.Vector3(), ct = new THREE.Vector3(), cv = { p: new THREE.Vector3(), t: new THREE.Vector3(), f: 40 };
function camera(dt, s) {
  const { cam, W, H } = stage, a = W / H, por = clamp((1.2 - a) / .7, 0, 1); let f = 40, ox = 0, oy = 0, k = 5;
  const show = (z, h, dist, y) => { // encuadra a los personajes en el hueco que deja el menú
    let r = { x: 0, y: 0, w: W, h: H }; if (mode === 'pick') { const c = $('card').getBoundingClientRect(); r = c.width < W - 4 ? { x: 0, y: 0, w: W - c.width, h: H } : { x: 0, y: 0, w: W, h: H - c.height }; } if (mode === 'home') r = a > 1 ? { x: W * .4, y: 0, w: W * .6, h: H } : { x: 0, y: H * .2, w: W, h: H * .47 }; if (mode === 'end') { const c = $('eC').getBoundingClientRect(); r = a > 1 ? { x: 0, y: H * .1, w: c.left, h: H * .9 } : { x: 0, y: H * .08, w: W, h: c.top - H * .08 }; }
    f = 30; const tn = Math.tan(f * Math.PI / 360), d = Math.max(h / (2 * tn) * (H / r.h), dist / (2 * tn) * (H / r.w)); ox = W / 2 - (r.x + r.w / 2); oy = H / 2 - (r.y + r.h / 2); const an = Math.sin(time * .25) * .16; cp.set(Math.sin(an) * d, y + d * .07, z + Math.cos(an) * d); ct.set(0, y, z); };
  if (mode === 'home') show(3.5, 3.7, 6.5, 1.25); else if (mode === 'pick') show(3.5, 3, 2.7, 1.24); else if (mode === 'end') show(3.5, 3.7, ending.last ? 5.2 : 4, 1.25);
  else if (mode === 'vs') { const u = Math.min(1, vsT / 2.6), e = u * u * (3 - 2 * u); cp.set(Math.sin(1.1 - e * 1.1) * 15, 5 + e * 5, Math.cos(1.1 - e * 1.1) * 21); ct.set(0, 1, 0); f = 42; k = 60; }
  else if (replay) { const h = s.m[replay.id], q = s.q.p, u = replay.ang, sd = side(replay.team); cp.set(clamp(h.x + u * 4.6, -5.9, 5.9), 1.5 + clamp(q[1] * .16, 0, 1.2), h.z + sd * (Math.abs(h.z) > 9 ? -3.4 : 3.6)); const near = clamp(1 - Math.hypot(q[0] - h.x, q[2] - h.z) / 9, .15, .5); ct.set(h.x * (1 - near) + q[0] * near, 1.1 + h.y * .45 + clamp(q[1] - 1, 0, 4) * .3, h.z * (1 - near) + q[2] * near); f = 54 + por * 16; k = cam0 ? 3.5 : 99; }
  else { const b = s.m[0], q = s.q.p, fx = clamp(b.x * .3 + q[0] * .1, -2.6, 2.6) * (1 + por * .7); zoom = Math.max(0, zoom - dt * 2.2); const zc = clamp(Math.max(b.z, s.m.length > 2 ? s.m[1].z - .6 : 0) + 10.6, 17.2, 21.8), hi = clamp((q[1] - 3.2) * .16, 0, .7); f = 40 + por * 13 - zoom * 1.8; sinceCut += dt; cp.set(fx, 6.7 + (zc - 17.2) * .2 + por * 8.7, zc + por * 3.2 + por * (21.8 - zc) * .7); ct.set(fx * .82, .35 - por * .5 + hi * (1 - por), zc - 23.2 + por * 1.6); oy = -H * .012 + por * H * (.11 + clamp((740 - H) / 100, 0, 1) * .012); k = 6; }
  if (!cam0) { cam0 = 1; k = 1e4; } const m = 1 - Math.exp(-k * dt); cv.p.lerp(cp, m); cv.t.lerp(ct, m); cv.f += (f - cv.f) * m; shake = Math.max(0, shake - dt * 2.4); const sh = calm ? 0 : shake * shake * .3; cam.position.set(cv.p.x + Math.sin(time * 61) * sh, cv.p.y + Math.sin(time * 73) * sh, cv.p.z); cam.up.set(0, 1, 0); cam.lookAt(cv.t); if (Math.abs(cam.fov - cv.f) > .01) cam.fov = cv.f; cam.setViewOffset(W, H, ox, oy, W, H);
}

// ---------- Bucle ----------
const FACE = { x: 0, y: 0, z: 3.5, vx: 0, vz: 0, yaw: 0, want: '', hitT: 9, swing: null, dive: 0, stun: 0, mood: 0, cast: 0, ball: null, phase: 'idle', scale: 1.34 };
function drawMen(s, dt) {
  const q = s.q.p, pt = M.phase === 'point'; views.forEach((v, i) => {
    const b = s.m[i], base = v.team ? 0 : Math.PI, party = b.mood && pt && !replay && M.phaseT < 1.75; let y = base; const dz = (q[2] - b.z) * (v.team ? 1 : -1), dx = (q[0] - b.x) * (v.team ? 1 : -1); if (!s.q.held) y += clamp(Math.atan2(dx, Math.max(.8, dz)), -.75, .75) * .7; if (party && v.team === 0) y = Math.PI * 2; if (b.dive > 0) y = Math.atan2(b.vx, b.vz); let d = Math.atan2(Math.sin(y - v.yaw), Math.cos(y - v.yaw)); v.yaw += d * Math.min(1, dt * 10);
    const sw = b.swing; if (sw) sw.fh = sw.side * side(v.team) > 0; const wind = s.fx.some((f) => f.type === 'wind' && f.team !== v.team) && v.kind === 'elefante' ? 1 : 0; v.draw(dt, { ...b, mood: party || replay ? b.mood : 0, yaw: v.yaw, ball: q, phase: M.phase === 'serve' ? 'ready' : 'play', wind });
    const sp = Math.hypot(b.vx, b.vz); v.dust -= sp * dt; if (v.dust < 0 && sp > 4 && b.y < .05) { v.dust = 1.5; mg.puff([b.x, 0, b.z], 1, { v: .6, s: .34, a: .4 }); } });
}
let last = performance.now(), ft = 0, fn = 0, bad = 0, manual = false, nodraw = false;
function frame(now) { if (!manual) requestAnimationFrame(frame); const real = Math.min(.05, (now - last) / 1000 || 0), raw = (now - last) / 1000; last = now; step(real); if (!force && !document.hidden && !paused && raw < .4) { ft += raw; fn++; if (ft > 2.5) { const ms = ft / fn * 1000; ft = fn = 0; bad = ms > 25 ? bad + 1 : 0; if (bad >= 2 && save.q < LEVEL.length - 1) { bad = 0; save.q++; stage.q = save.q; store(); stage.size(); } } } }
function step(real) {
  time += real; let s = null, vdt = paused ? 0 : real;
  if (mode === 'vs') { vsT += real; if (vsT > 2.7) { go('play'); cam0 = 1; labels(); hud(); } }
  if ((mode === 'play' || mode === 'vs') && M) {
    if (mode === 'play' && !paused) {
      if (replay) { replay.t += real * 60 * (Math.abs(replay.t - replay.hit) < 16 ? .3 : .8); vdt = real * .5; const i = Math.floor(replay.t); if (i >= replay.end) endReplay(); else { if (!replay.did && i >= replay.hit) { replay.did = 1; pop(.9, .8); mg.stars(replay.fr[i].q.p, 14, TEAM[replay.team], 6); } s = mix(replay.fr[i], replay.fr[i + 1] || replay.fr[i], replay.t - i); } }
      if (!replay) {
        let dt = real; if (slow > 0) { slow -= real; dt *= slowK; } vdt = dt; acc += dt; const h = 1 / 120, inp = readInput(); if (inp.start) pause(true); let ran = false; assist(inp, dt);
        while (acc >= h && mode === 'play') { acc -= h; tk++; ran = true; for (let i = 0; i < casts.length; i++) casts[i] = Math.max(0, casts[i] - h); M.step(h, M.men.map((b, i) => (bots[i] ? bots[i].think(M, h) : inp))); if (tk % 2 === 0 && (M.phase === 'play' || M.phase === 'point')) { rec.push(snap()); if (rec.length > 420) { rec.shift(); if (wantRep) wantRep.at--; } } if (M.events.length) events(); }
        void ran; { const b = M.men[0]; if (b.want && b.charge > .55 && !full) { full = 1; tone(1175, .09, 'sine', .07, 1568); } if (!b.want) full = 0; } if (mode === 'play') { hud(); hints(dt); if (wantRep && (wantRep.wait -= real) < 0) startReplay(); }
      }
    }
    if (mode !== 'end') { if (!s) s = snap(); drawMen(s, vdt); mg.drawBall(s.q, vdt, { cam: stage.cam.position, mine: s.q.team === 0, over: M.phase === 'point' }); mg.drawStar(s.star, vdt); mg.field(s.fx, s.m.map((b, i) => ({ ...b, kind: M.men[i].kind })), vdt); marks(!!replay || mode === 'vs'); }
  }
  if (sayT > 0) { sayT -= real; if (sayT <= 0) $('say').className = ''; }
  if (mode === 'home') { const n = views.length; views.forEach((v, i) => { const x = (i - (n - 1) / 2) * 1.55, t = time + i * 1.7, c = t % 7; v.draw(real, { ...FACE, x, z: 3.5 - Math.abs(i - 1.5) * .5, yaw: -x * .1, mood: c < 1.1 ? 1 : 0, gaze: [Math.sin(t * .7) * .35, Math.sin(t * .5) * .12 - .05], pose: c < 1.1 ? '' : c > 4 && c < 4.6 ? 'fh0' : c >= 4.6 && c < 4.9 ? 'fh2' : 'show' }); }); }
  else if (mode === 'pick' && views[0]) { const v = views[0]; v.joy = Math.max(0, (v.joy || 0) - real); v.draw(real, { ...FACE, yaw: Math.sin(time * .6) * .55, mood: v.joy > 0 ? 1 : 0, gaze: [Math.sin(time * .9) * -.3, -.05], pose: v.joy > 0 ? '' : time % 9 < 3.4 ? 'show' : time % 9 < 4 ? 'fh0' : 'show' }); }
  else if (mode === 'end') { ending.t += real; const n = views.length; views.forEach((v, i) => { const x = n > 1 ? (i ? 1 : -1) * (ending.last ? 1.55 : .95) : ending.last ? -1.2 : 0; v.draw(real, { ...FACE, x, yaw: 0, mood: 1 }); }); if (ending.last) { mg.cup.position.set(n > 1 ? 0 : 1, .35 + Math.sin(time * 2) * .06, 3.6); mg.cup.rotation.y = time * 1.1; mg.cup.scale.setScalar(1.15); if (Math.random() < real * 26) mg.glow.add([mg.cup.position.x + (Math.random() - .5) * 1.4, .4 + Math.random() * 1.8, 3.9], [0, .4, 0], .6, .3, [1.5, 1.4, 1], [1.6, 1, .2]); } if (ending.win && Math.random() < real * 1.6) mg.conf.burst([(Math.random() - .5) * 8, 5, 1], [...TEAM, '#ffffff', '#22a7ff'], 30, 7); }
  if (paused) { stage.render(0); return; } camera(real, s); hype = Math.max(0, hype - real * .7); if (hype > .15) stage.court.cheer(Math.min(1, hype * .75)); crowd(mode === 'play' || mode === 'end' ? .15 + Math.min(1, hype * .6) : .06, 0); stage.court.tick(real, time); mg.tick(replay ? real * .5 : mode === 'play' ? vdt : real); flash = Math.max(0, flash - real * 3); const u = stage.fin.uniforms; u.fl.value = flash * .5; u.sp.value = calm ? 0 : slow > .15 ? .4 : zoom * .35; if (!nodraw) stage.render(real);
}
function pause(v) { if (mode !== 'play' || paused === v) return; paused = v; $('dPause').hidden = !v; clearKeys(); duck(v ? .25 : 1); if (v) $('dC').focus(); else if (document.activeElement) document.activeElement.blur(); }
function esc() { if (!$('dHow').hidden) { $('dHow').hidden = true; return true; } if (mode === 'play') { pause(!paused); return true; } if (mode === 'pick') { home(); return true; } return false; }

(async () => {
  labels(); $('ld').textContent = L.load; const bar = $('bar').firstChild, pr = (v) => { bar.style.width = v + '%'; }, rest = () => new Promise((r) => setTimeout(r, 16)); $('logo').replaceChildren(...[...'PALAZOO'].map((c, i) => { const b = el('b', '', c); b.style.transform = `rotate(${[-7, 4, -3, 5, -4, 6, -5][i]}deg) translateY(${[2, -3, 2, -2, 3, -4, 1][i]}%)`; b.style.color = ['#ffd02e', '#fff', '#ff6a9c', '#fff', '#ffd02e', '#5fd0ff', '#7df0b4'][i]; return b; }));
  document.body.classList.toggle('touch', touch);
  try {
    await Promise.race([Promise.all([loadBaked('animales.json'), document.fonts ? Promise.all([document.fonts.load('40px "Lilita One"'), document.fonts.load('800 16px Nunito')]).catch(() => {}) : 0]), new Promise((r) => setTimeout(r, 20000))]); pr(45); await rest();
    stage = new Stage($('c'), save.q); mg = new Magic(stage); stage.size(); audio.mute = save.mute; pr(60); await rest(); court(PLACES[Math.min(save.cup, 3)]); pr(80); await rest();
    initInput($('c'), { live: () => mode === 'play' && !paused, any: () => { wake(); if (replay) { endReplay(); return true; } return false; }, esc }); home(); pr(100); addEventListener('resize', () => { stage.size(); cam0 = null; }); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); sleep(document.hidden); });
    const on = (id, fn) => { $(id).onclick = () => { click(); fn(); }; }; on('hCup', () => toPick('cup')); on('hQuick', () => toPick('quick')); on('pBack', home); on('pGo', () => { if (has(cur || save.who)) start(); }); on('hHow', () => { $('dHow').hidden = false; $('oC').focus(); }); on('oC', () => { $('dHow').hidden = true; }); for (const i of ['hSnd', 'dS']) on(i, () => { save.mute = !save.mute; setMute(save.mute); store(); labels(); }); on('hLang', () => { const l = Object.keys(TXT); save.lang = l[(l.indexOf(save.lang) + 1) % l.length]; store(); labels(); }); on('bPause', () => pause(true)); on('dC', () => pause(false)); on('dQ', () => { $('dPause').hidden = true; duck(1); wipe(home); }); on('eM', () => wipe(home));
    on('mate', () => { const l = ORDER.filter((k) => has(k) && k !== save.who); save.mate = l[(l.indexOf(save.mate) + 1) % l.length]; store(); pick(); }); $('vs').onclick = () => { vsT = Math.max(vsT, 2.6); }; $('hud').addEventListener('pointerdown', () => wake()); addEventListener('pointerdown', wake, { once: true });
    step(.016); await rest(); $('load').hidden = true; requestAnimationFrame(frame);
  } catch (e) { $('ld').textContent = save.lang === 'es' ? 'Este navegador no puede mostrar gráficos 3D.' : 'This browser cannot show 3D graphics.'; console.error(e); }
})();
/** Para pruebas: permite parar el reloj y avanzar a mano. */
window.PZ = { get M() { return M; }, get mode() { return mode; }, get replay() { return replay; }, get plan() { return plan; }, get stage() { return stage; }, get views() { return views; }, tin, save, step, start, finish, get bots() { return bots; }, auto(s) { bots[0] = new Bot(0, s); }, get mg() { return mg; }, hold(v) { manual = v; if (!v) { last = performance.now(); requestAnimationFrame(frame); } }, set nodraw(v) { nodraw = v; } };
