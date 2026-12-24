/* Moto Dunk — dibujo, cámara, mandos, menús y repeticiones. Las reglas están en sim.mjs. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import * as S from './sim.mjs';
import { makeMoto, TEAM, hatNames } from './moto.js';
import { makeStadium } from './estadio.js';
import { Sparks, Trail, Confetti, Shock } from './efectos.js';
import { audio, wake, setMute, ambient, tone, noise } from './sonido.js';
import { TXT } from './textos.js';

const $ = (id) => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const SKILL = [.05, .2, .37, .55, .76, .98], NEED = [0, 1, 2, 4, 6, 10], SUITS = ['#20232b', '#e9ecf2', '#3a1220', '#123a34', '#3b2a10'];
let save = { league: 0, open: 0, size: 1, wins: 0, hat: 0, suit: 0, mute: false, cam: false, games: 0, q: touch ? 1 : 0, lang: /^(es|ca|gl|eu)/.test(navigator.language || '') ? 'es' : 'en' };
try { Object.assign(save, JSON.parse(localStorage.getItem('motodunk3d') || '{}')); } catch (e) { /* sin memoria */ }
for (const [k, m] of [['league', 5], ['open', 5], ['size', 2], ['hat', 5], ['suit', 4], ['q', 4]]) save[k] = Math.max(0, Math.min(m, save[k] | 0)); if (!TXT[save.lang]) save.lang = 'es'; save.league = Math.min(save.league, save.open);
const store = () => { try { localStorage.setItem('motodunk3d', JSON.stringify(save)); } catch (e) { /* sin memoria */ } };
let L = TXT[save.lang];

// ---------- Calidad: baja sola si el aparato no llega ----------
const LEVEL = [{ px: 2, shadow: 2048, refl: .6, bloom: true, msaa: 4 }, { px: 1.6, shadow: 1024, refl: .42, bloom: true, msaa: 4 }, { px: 1.3, shadow: 1024, refl: 0, bloom: true, msaa: 2 }, { px: 1, shadow: 1024, refl: 0, bloom: true, msaa: 0 }, { px: .75, shadow: 0, refl: 0, bloom: false, msaa: 0 }];
const force = /[?&]q=(\d)/.exec(location.search); if (force) save.q = Math.min(4, +force[1]);
let lv = LEVEL[save.q];

const R = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' });
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NoToneMapping; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.info.autoReset = false;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, .15, 420), mcam = cam.clone();
let composer, bloom, fin, reflRT = null, stad, sparks, smoke, conf, shock, ballM, ballSpot, trailB, W = 1, H = 1;

const FINAL = {
  uniforms: { tDiffuse: { value: null }, sp: { value: 0 }, asp: { value: 1 }, fl: { value: 0 }, fc: { value: new THREE.Color() }, bw: { value: 0 } },
  vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse; uniform float sp,asp,fl,bw; uniform vec3 fc;
    vec3 aces(vec3 v){ v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
    void main(){ vec2 d=u-.5; float r=length(d*vec2(asp,1.)*1.1/max(1.,asp*.7)); vec3 c;
      if(sp>.01){ c=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5); float k=sp*.075*smoothstep(.18,.85,r); for(int i=0;i<7;i++){ float f=(float(i)+n)/7.; vec2 q=u-d*k*f; c+=vec3(texture2D(tDiffuse,q-d*k*.12).r,texture2D(tDiffuse,q).g,texture2D(tDiffuse,q+d*k*.12).b); } c/=7.; } else c=texture2D(tDiffuse,u).rgb;
      c=aces(c*1.32); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.14); c=mix(c,c*c*(3.-2.*c),.22); c*=1.-.42*smoothstep(.42,1.15,r); c=mix(c,fc,fl); c=mix(c,vec3(l)*vec3(1.05,1.,.92),bw);
      c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(sin(dot(gl_FragCoord.xy,vec2(63.72,10.87)))*43758.5)-.5)/255.; gl_FragColor=vec4(c,1.); }`,
};
function setup() {
  const px = Math.min(lv.px, devicePixelRatio || 1); W = innerWidth; H = innerHeight; R.setPixelRatio(px); R.setSize(W, H, false); cam.aspect = W / H;
  if (composer) composer.dispose(); const w = Math.max(2, Math.floor(W * px)), h = Math.max(2, Math.floor(H * px));
  composer = new EffectComposer(R, new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: lv.msaa })); composer.setPixelRatio(1); composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, cam)); if (lv.bloom) { bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .42, .55, 1.05); composer.addPass(bloom); } fin = new ShaderPass(FINAL); fin.uniforms.asp.value = W / H; composer.addPass(fin);
  if (reflRT) { reflRT.dispose(); reflRT = null; } if (lv.refl) reflRT = new THREE.WebGLRenderTarget(Math.floor(w * lv.refl), Math.floor(h * lv.refl), { type: THREE.HalfFloatType, samples: 0 });
  if (stad) { stad.crowd.count = Math.floor(stad.crowdMax * [1, 1, .8, .6, .35][save.q]); stad.refl.on.value = lv.refl ? 1 : 0; stad.refl.tex.value = reflRT && reflRT.texture; const s = stad.key; if (!lv.shadow) s.castShadow = false; else if (s.shadow.mapSize.x !== lv.shadow) { s.shadow.mapSize.set(lv.shadow, lv.shadow); if (s.shadow.map) { s.shadow.map.dispose(); s.shadow.map = null; } } }
  for (const p of [sparks, smoke]) if (p) p.u.h.value = h * .75;
}
const bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
function reflect() {
  if (!reflRT || cam.position.y < .1) return;
  cam.updateMatrixWorld(); mcam.position.copy(cam.position); mcam.position.y *= -1; cam.getWorldDirection(v1); v1.y *= -1; v2.set(0, 1, 0).applyQuaternion(cam.quaternion); v2.y *= -1; mcam.up.copy(v2); mcam.lookAt(v1.add(mcam.position)); mcam.projectionMatrix.copy(cam.projectionMatrix); mcam.updateMatrixWorld();
  stad.refl.mat.value.copy(bias).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
  const a = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; stad.floor.visible = stad.crowd.visible = false; R.setRenderTarget(reflRT); R.clear(); R.render(scene, mcam); R.setRenderTarget(null); stad.floor.visible = stad.crowd.visible = true; R.shadowMap.autoUpdate = a;
}

// ---------- Balón ----------
function makeBall() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'), b = document.createElement('canvas'); b.width = 1024; b.height = 512; const y = b.getContext('2d');
  x.fillStyle = '#e8711c'; x.fillRect(0, 0, 1024, 512); y.fillStyle = '#888'; y.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 15000; i++) { const v = Math.random() * 512, k = 1 / Math.max(.15, Math.sin(v / 512 * Math.PI)), u = Math.random() * 1024; y.fillStyle = Math.random() < .5 ? '#fff' : '#444'; y.beginPath(); y.ellipse(u, v, 2.4 * k, 2.4, 0, 0, 7); y.fill(); if (i % 3 === 0) { x.fillStyle = i % 2 ? 'rgba(120,40,0,.16)' : 'rgba(255,190,110,.13)'; x.beginPath(); x.ellipse(u, v, 3 * k, 3, 0, 0, 7); x.fill(); } }
  for (const [k, col] of [[x, '#1b1210'], [y, '#000']]) { k.strokeStyle = col; k.lineWidth = 9; k.beginPath(); k.moveTo(0, 256); k.lineTo(1024, 256); for (const u of [256, 768]) { k.moveTo(u, 0); k.lineTo(u, 512); } k.stroke(); for (const s of [1, -1]) { k.beginPath(); for (let u = 0; u <= 1024; u += 8) { const v = 256 + s * (60 + 105 * Math.pow(Math.cos(u / 1024 * Math.PI * 2), 2)); u ? k.lineTo(u, v) : k.moveTo(u, v); } k.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.Mesh(new THREE.SphereGeometry(S.BALL_R, 40, 28), new THREE.MeshStandardMaterial({ map: t, bumpMap: new THREE.CanvasTexture(b), bumpScale: 1.2, roughness: .52, emissive: '#ff7a1c', emissiveIntensity: .1 })); m.castShadow = true; scene.add(m); return m;
}

// ---------- Estado ----------
let mode = 'load', M = null, bots = [], views = [], human = null, time = 0, acc = 0, slow = 0, shake = 0, flash = 0, hype = 0, endT = 0, paused = false, sayT = 0, camFull = save.cam, rec = [], replay = null, basketAt = null, hint = { t: 0, i: 0 }, count = 0, pad = false, shot = 0;
const names = () => M.bikes.map((b) => (b.id === 0 ? L.you : b.team === 0 ? L.mate + (M.size > 2 ? ' ' + b.slot : '') : L.foe + (M.size > 1 ? ' ' + (b.slot + 1) : '')));
function say(big, small = '', t = 1.1, color = '') { const e = $('say'); $('sB').textContent = big; $('sS').textContent = small; $('sS').hidden = !small; e.style.setProperty('--c', color || '#fff'); e.className = 'on'; void e.offsetWidth; e.classList.add('pop'); sayT = t; }
function tip(t) { $('tip').textContent = t; $('tip').hidden = !t; }
function setViews(list) { for (const v of views) { scene.remove(v.root, v.trail.m); v.root.traverse((o) => { if (o.material) o.material.dispose(); }); v.trail.g.dispose(); } views = list.map((o) => { const v = makeMoto(o, lv.shadow > 0); v.trail = new Trail(scene, TEAM[o.team].glow); scene.add(v.root); return v; }); }
const mine = () => ({ team: 0, hat: hatNames[save.hat], second: SUITS[save.suit] });

function labels() {
  document.documentElement.lang = save.lang; L = TXT[save.lang];
  $('pitch').textContent = L.pitch; $('play').textContent = L.play; $('lang').textContent = L.other; $('snd').textContent = $('snd2').textContent = save.mute ? L.soff : L.son; $('how').textContent = L.how; $('kq').textContent = L.quit; $('kc').textContent = L.cont; $('pT').textContent = L.pause; $('menu').textContent = L.menu; $('bJ').textContent = L.jump; $('bB').firstChild.textContent = L.boost;
  const seg = (box, list, cur, dis, fn) => $(box).replaceChildren(...list.map((t, i) => { const b = document.createElement('button'); b.textContent = t; b.setAttribute('aria-pressed', i === cur); b.disabled = dis(i); if (b.disabled) b.title = L.locked; b.onclick = () => { fn(i); store(); labels(); }; return b; }));
  seg('sizes', L.size, save.size, () => false, (i) => { save.size = i; }); seg('leagues', L.league, save.league, (i) => i > save.open, (i) => { save.league = i; });
  $('hat').textContent = `${L.helmet}: ${L.hats[hatNames[save.hat]]}`; $('suit').textContent = L.suit; $('suit').style.setProperty('--s', SUITS[save.suit]); const nx = NEED.find((n) => n > save.wins); $('nextHat').textContent = nx ? L.wins(nx - save.wins) : ''; $('nextHat').hidden = !nx;
  for (const id of ['keyL', 'keyP']) $(id).replaceChildren(...(touch ? L.keysT : L.keys).flatMap(([a, b]) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; }));
}
function home() {
  mode = 'home'; M = null; human = null; paused = false; replay = null; document.body.dataset.mode = 'home'; $('say').className = ''; tip(''); setViews([mine()]); ballSpot.visible = false; labels(); stad.board(0, 0, 'DUNK'); clearKeys();
}
function start() {
  wake(); if (document.activeElement) document.activeElement.blur(); clearKeys();
  const size = save.size + 1, sk = SKILL[save.league]; M = new S.Match({ size, time: 120, count: 3.6 }); human = M.bikes[0]; human.human = true;
  bots = M.bikes.map((b) => (b.id ? new S.Bot(b.id, b.team ? sk : Math.min(1, sk + .12)) : null)); M.bikes.forEach((b) => { if (b.team) b.speed = .82 + .18 * Math.min(1, sk * 1.3); });
  const hats = hatNames.slice(1); setViews(M.bikes.map((b) => (b.id ? { team: b.team, hat: hats[(b.id * 3 + save.league) % hats.length], second: SUITS[(b.id + save.league) % SUITS.length] } : mine())));
  mode = 'play'; document.body.dataset.mode = 'play'; paused = false; acc = 0; slow = 0; rec = []; replay = null; basketAt = null; endT = 0; count = 0; hint = { t: 0, i: 0 }; camInit = true; hud(true); $('say').className = '';
}
function finish() {
  mode = 'end'; document.body.dataset.mode = 'end'; tip(''); const [a, b] = M.score, win = a > b; let t = ''; save.games++;
  if (win) { save.wins++; if (save.league === save.open) { if (save.open < 5) { save.open++; t = L.unl(L.league[save.open]); } else t = L.champ; } const h = NEED.indexOf(save.wins); if (h > 0) { t += ' ' + L.newHat(L.hats[hatNames[h]]); save.hat = h; } }
  store(); $('eT').textContent = win ? L.win : L.lose; $('eS').textContent = `${a} – ${b}`; $('eI').textContent = t; $('eI').hidden = !t; const nm = names(), tb = $('eB'); tb.replaceChildren();
  const row = (cells, tag, cls) => { const r = document.createElement('tr'); if (cls) r.className = cls; cells.forEach((c) => { const d = document.createElement(tag); d.textContent = c; r.append(d); }); tb.append(r); }; row(L.cols, 'th'); [...M.bikes].sort((p, q) => q.stats.pts - p.stats.pts).forEach((k) => row([nm[k.id], k.stats.pts, k.stats.dunk, k.stats.steal, k.stats.block], 'td', k.team ? 'b' : 'a'));
  const adv = win && save.league < save.open; $('next').textContent = adv ? L.next : L.again; $('next').onclick = () => { if (adv) save.league++; store(); start(); };
  const best = M.bikes.filter((k) => k.team === (win ? 0 : 1)).sort((p, q) => q.stats.pts - p.stats.pts)[0]; hero = best.id;
  if (win) { conf.burst([0, 9, 0], ['#ff5a1f', '#ffc53a', '#ffffff'], 300, 20); hype = 3; } [0, 1, 2, 3].forEach((i) => tone(win ? [392, 494, 587, 784][i] : [392, 370, 330, 262][i], .4, 'sawtooth', .07, 0, i * .15));
}
let hero = 0, camInit = true;

function hud(force) {
  if (!M) return; const s = Math.ceil(M.time), t = M.golden ? '+1' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, key = M.score + t; if (force || key !== hud.k) { hud.k = key; $('s0').textContent = M.score[0]; $('s1').textContent = M.score[1]; $('clk').textContent = t; $('clk').classList.toggle('hot', s <= 10 && !M.golden); if (M.phase !== 'goal') stad.board(M.score[0], M.score[1], t); if (s <= 5 && s > 0 && !M.golden && !force) tone(660, .08, 'square', .05); }
  const has = M.ball.holder === 0, b = Math.round(human.boost); $('bst').style.setProperty('--b', b / 100); $('bstN').textContent = b; $('bB').style.setProperty('--b', b / 100); $('bS').textContent = has ? L.shoot : L.steal; $('bS').classList.toggle('cd', !has && human.dashCd > 0); $('bP').textContent = has ? L.pass : L.call; $('bP').hidden = M.size === 1; $('spd').textContent = Math.round(S.len(human.v) * 5.2);
  const on = human.charge >= 0; $('met').hidden = !on; if (on) { const z = M.zone(human), m = M.meter(human); $('mz').style.left = (z.c - z.w / 2) * 100 + '%'; $('mz').style.width = z.w * 100 + '%'; $('mp').style.left = m * 100 + '%'; $('met').classList.toggle('ok', Math.abs(m - z.c) < z.w / 2); }
}

// ---------- Sucesos ----------
const rgb = (c, k = 1) => { const q = new THREE.Color(c).multiplyScalar(k); return [q.r, q.g, q.b]; }, FIRE = [[2.4, 1.1, .3], [1.3, .16, .02]], GLOW = TEAM.map((t) => rgb(t.glow, 1.5));
const near = (id) => id === 0 || !human || S.len(S.add(M.bikes[id].p, human.p, -1)) < 14;
const vol = (p) => (human ? Math.max(.12, 1 - S.len(S.add(p, human.p, -1)) / 45) : .5);
const spray = (sys, p, n, pow, life, size, c0, c1, o) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, z = Math.random() * 2 - 1, r = Math.sqrt(1 - z * z), k = pow * (.3 + Math.random() * .7); sys.add(p, [Math.cos(a) * r * k, z * k + pow * .25, Math.sin(a) * r * k], life * (.5 + Math.random() * .5), size * (.6 + Math.random() * .8), c0, c1, o); } };
function boom(team, dunk) { const h = S.hoop(team), c = TEAM[team].glow; shock.fire(h, c, dunk); stad.hoops[team].swish(); spray(sparks, h, dunk ? 130 : 60, dunk ? 25 : 14, 1.1, .3, [2.6, 2.1, 1.5], GLOW[team], { g: 14, drag: 1.2 }); conf.burst(h, [TEAM[team].main, '#ffffff', '#ffc53a'], dunk ? 190 : 90, dunk ? 17 : 11); if (dunk && !calm) { shake = 1; flash = .38; fin.uniforms.fc.value.set(c); } }
function events() {
  for (const e of M.events) {
    const b = e.id === undefined ? null : M.bikes[e.id], me = e.id === 0, k = b ? vol(b.p) : 1, up = b && S.add(b.p, b.u, 1);
    switch (e.type) {
      case 'basket': {
        const dunk = e.kind === 'dunk'; boom(e.team, dunk); basketAt = { i: rec.length, team: e.team, dunk, id: e.id }; hype = dunk ? 3 : 2; stad.crowdU.hype.value.setComponent(e.team, 1.2);
        const txt = dunk ? (e.pts > 3 ? L.dunkHot : L.dunk) : e.kind === 'three' ? L.three : e.kind === 'own' ? L.own : L.two; say(txt, '+' + e.pts, 1.6, TEAM[e.team].glow); stad.board(M.score[0], M.score[1], '', [txt, TEAM[e.team].main]); stad.led(txt.replace(/[¡!]/g, ''), TEAM[e.team].glow, '#ffffff'); setTimeout(() => stad.led('MOTO DUNK', '#ffb27a', '#8fd0ff'), 2600);
        if (dunk) { slow = calm ? 0 : .95; noise(.9, .7, 220, 'lowpass', 50); tone(90, .9, 'sine', .55, 30); if (navigator.vibrate) try { navigator.vibrate(80); } catch (x) { /* nada */ } } noise(.35, .16, 2400, 'highpass'); (e.team === 0 ? [523, 659, 784, 1046] : [392, 330, 294]).forEach((f, i) => tone(f, .28, 'sawtooth', .06, 0, i * .08)); break;
      }
      case 'jump': tone(170, .16, 'triangle', .16 * k, 380); spray(smoke, b.p, 7, 4, .5, .8, [.5, .5, .55], [.3, .3, .34], { a: .3, grow: 1.6, drag: 3 }); break;
      case 'flip': noise(.28, .16 * k, 500, 'bandpass', 2200); break;
      case 'trick': if (me) { say(L.trick, L.trickS, 1.1, '#ffc53a'); tone(700, .25, 'square', .07, 1400); } break;
      case 'land': if (e.v > 6) { noise(.12, .3 * k, 180, 'lowpass'); spray(smoke, b.p, 8, 4, .55, .9, [.5, .5, .55], [.3, .3, .34], { a: .32, grow: 1.8, drag: 3 }); if (me && !calm) shake = Math.max(shake, .22); } break;
      case 'dash': noise(.25, .22 * k, 900, 'bandpass', 300); spray(sparks, up, 14, 7, .35, .4, GLOW[b.team], GLOW[b.team], { drag: 3 }); break;
      case 'steal': tone(220, .12, 'square', .13 * k); tone(440, .16, 'square', .13 * k, 0, .08); spray(sparks, up, 40, 13, .6, .35, [4, 4, 4], GLOW[b.team], { g: 10, drag: 1 }); if (me) say(L.stealBig, '', .8); if (me || e.to === 0) shake = calm ? 0 : .5; break;
      case 'demo': noise(.6, .55 * k, 400, 'lowpass', 90); tone(120, .4, 'sawtooth', .16 * k, 40); { const p = S.add(M.bikes[e.to].p, M.bikes[e.to].u, 1); spray(sparks, p, 60, 17, .7, .24, FIRE[0], FIRE[1], { g: 12, drag: 1 }); spray(smoke, p, 14, 6, 1.2, 1.8, [.25, .22, .2], [.08, .08, .08], { a: .5, grow: 2, drag: 2 }); } if (me) { say(L.demo, '', .9, '#ffc53a'); hype = Math.max(hype, 1); } else if (e.to === 0) say(L.demoMe, '', .9); if (me || e.to === 0) shake = calm ? 0 : .8; break;
      case 'hit': noise(.15, .3 * k, 500); spray(sparks, up, 20, 9, .4, .3, [4, 3, 1.5], FIRE[1], { g: 12 }); break;
      case 'block': if (near(e.id)) { say(L.block, '', .8, TEAM[b.team].glow); hype = Math.max(hype, .9); } tone(150, .2, 'square', .16 * k, 80); break;
      case 'shot': noise(.2, .1 * k, 1200, 'bandpass', 3000); if (me) { tone(e.good ? 880 : 300, .2, 'triangle', .13, e.good ? 1320 : 220); if (e.good) spray(sparks, M.ball.p, 24, 7, .5, .35, [.6, 4, 1.4], [.1, 1.6, .5], { drag: 2 }); } break;
      case 'pick': tone(260, .08, 'triangle', .16 * k, 340); break; case 'pass': noise(.16, .12 * k, 1500); break; case 'call': if (me) tone(980, .1, 'square', .06, 0); break;
      case 'pad': { const c = [4, 2.6, .5]; spray(sparks, S.add(e.p, [0, 1, 0]), e.big ? 34 : 10, e.big ? 9 : 5, .5, e.big ? .45 : .3, c, [2, .8, .1], { drag: 2 }); if (me) { tone(e.big ? 420 : 620, e.big ? .35 : .1, 'triangle', .11, e.big ? 1250 : 840); } break; }
      case 'rim': tone(310, .3, 'triangle', .1 * vol(M.ball.p) * Math.min(1.5, e.v / 8), 240); tone(523, .18, 'sine', .07 * vol(M.ball.p)); break;
      case 'bounce': tone(125, .13, 'sine', Math.min(.45, e.v * .03) * vol(M.ball.p), 65); { const s = S.surface(M.ball.p, S.BALL_R); if (s.n[1] < .5 && M.ball.p[1] > S.R * .8) { stad.glassMat.uniforms.hit.value.set(...M.ball.p); stad.glassMat.uniforms.hk.value = 1; } } break;
      case 'go': say(L.go, '', .6); tone(880, .4, 'square', .09); rec = []; basketAt = null; break;
      case 'throw': rec = []; basketAt = null; break;
      case 'golden': say(L.golden, L.goldenS, 2.2, '#ffc53a'); break;
      case 'kickoff': camInit = true; if (basketAt && (basketAt.id === 0 || M.golden) && rec.length > 60 && !calm) { const from = Math.max(0, basketAt.i - 150), fr = rec.slice(from, basketAt.i + 70); replay = { fr, t: 0, at: basketAt.i - from, ...basketAt, done: false, ang: Math.random() < .5 ? 1 : -1 }; document.body.dataset.replay = '1'; $('say').className = ''; tip(L.skip); } rec = []; count = 0; break;
      case 'end': endT = 1.4; tone(330, 1.1, 'sawtooth', .12, 320); break;
    }
  }
  M.events.length = 0;
}

// ---------- Mandos ----------
const keys = {}, tin = { steer: 0, throttle: 0 }, inp = {};
function clearKeys() { for (const k in keys) delete keys[k]; Object.assign(tin, { steer: 0, throttle: 0, jump: false, boost: false, shoot: false, pass: false }); document.querySelectorAll('#pads .on').forEach((b) => b.classList.remove('on')); $('nub').style.transform = ''; }
function readInput() {
  const h = (...c) => c.some((k) => keys[k]), g = navigator.getGamepads ? [...navigator.getGamepads()].find((x) => x && x.connected && x.mapping === 'standard') : null, bt = (i) => !!g && g.buttons[i] && g.buttons[i].value > .3; let ax = g ? g.axes[0] : 0; if (Math.abs(ax) < .16) ax = 0;
  if (g && (ax || g.buttons.some((b) => b.pressed))) pad = true;
  inp.steer = Math.max(-1, Math.min(1, (h('KeyD', 'ArrowRight') ? 1 : 0) - (h('KeyA', 'ArrowLeft') ? 1 : 0) + tin.steer + ax));
  inp.throttle = Math.max(-1, Math.min(1, (h('KeyW', 'ArrowUp') ? 1 : 0) - (h('KeyS', 'ArrowDown') ? 1 : 0) + tin.throttle + (g ? g.buttons[7].value - g.buttons[6].value : 0)));
  inp.jump = h('Space') || tin.jump || bt(0); inp.boost = h('ShiftLeft', 'ShiftRight') || tin.boost || bt(1) || bt(5); inp.shoot = h('KeyE', 'KeyJ', 'Mouse', 'Enter') || tin.shoot || bt(2); inp.pass = h('KeyQ', 'KeyK') || tin.pass || bt(3);
  const c = bt(4); if (c && !readInput.c) toggleCam(); readInput.c = c; const s = bt(9); if (s && !readInput.s) pause(!paused); readInput.s = s; if (replay && bt(0)) endReplay();
  return inp;
}
function toggleCam() { camFull = save.cam = !camFull; store(); }
function pause(v) { if (mode !== 'play') return; paused = v; document.body.dataset.pause = v ? '1' : ''; if (v) { clearKeys(); $('kc').focus(); } else if (document.activeElement) document.activeElement.blur(); }
addEventListener('keydown', (e) => { if (mode !== 'play') return; if (e.code === 'Escape' || e.code === 'KeyP') { pause(!paused); return; } if (paused) return; if (/^(Arrow|Space|Enter|Tab)/.test(e.code)) e.preventDefault(); if (e.repeat) return; wake(); if (replay) { if (/Space|Enter|KeyE/.test(e.code)) endReplay(); return; } keys[e.code] = true; if (e.code === 'KeyC') toggleCam(); });
addEventListener('keyup', (e) => { delete keys[e.code]; });
$('c').addEventListener('pointerdown', (e) => { if (mode !== 'play' || paused) return; wake(); if (replay) { endReplay(); return; } if (e.pointerType === 'mouse' && e.button === 0) keys.Mouse = true; });
addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') delete keys.Mouse; });
addEventListener('blur', () => { if (mode === 'play') pause(true); }); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') pause(true); });
{ // Pulgar izquierdo: la palanca aparece donde tocas.
  const z = $('stick'); let id = null, ox = 0, oy = 0; const RAD = 52;
  const mv = (e) => { let x = e.clientX - ox, y = e.clientY - oy; const l = Math.hypot(x, y); if (l > RAD) { x *= RAD / l; y *= RAD / l; } $('nub').style.transform = `translate(${x}px,${y}px)`; const s = x / RAD; tin.steer = Math.abs(s) < .12 ? 0 : Math.sign(s) * Math.pow((Math.abs(s) - .12) / .88, 1.25); tin.throttle = y / RAD > .62 && Math.abs(s) < .7 ? -1 : 1; };
  z.addEventListener('pointerdown', (e) => { e.preventDefault(); wake(); if (replay) { endReplay(); return; } if (id !== null) return; id = e.pointerId; try { z.setPointerCapture(id); } catch (x) { /* nada */ } ox = e.clientX; oy = e.clientY; const r = z.getBoundingClientRect(); $('base').style.left = ox - r.left + 'px'; $('base').style.top = oy - r.top + 'px'; $('base').classList.add('on'); mv(e); });
  z.addEventListener('pointermove', (e) => { if (e.pointerId === id) mv(e); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) z.addEventListener(t, (e) => { if (e.pointerId !== id) return; id = null; tin.steer = tin.throttle = 0; $('nub').style.transform = ''; $('base').classList.remove('on'); $('base').style.left = $('base').style.top = ''; });
  for (const [i, k] of [['bJ', 'jump'], ['bB', 'boost'], ['bS', 'shoot'], ['bP', 'pass']]) { const b = $(i), set = (v) => { tin[k] = v; b.classList.toggle('on', v); }; b.addEventListener('pointerdown', (e) => { e.preventDefault(); wake(); if (replay) { endReplay(); return; } try { b.setPointerCapture(e.pointerId); } catch (x) { /* nada */ } set(true); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => set(false)); }
}
document.addEventListener('contextmenu', (e) => e.preventDefault());
$('play').onclick = start; $('menu').onclick = $('kq').onclick = () => { document.body.dataset.pause = ''; endReplay(); home(); }; $('kc').onclick = () => pause(false); $('pz').onclick = () => pause(true);
$('snd').onclick = $('snd2').onclick = () => { save.mute = !save.mute; wake(); setMute(save.mute); store(); labels(); }; $('lang').onclick = () => { save.lang = save.lang === 'es' ? 'en' : 'es'; store(); labels(); }; $('how').onclick = (e) => { e.stopPropagation(); $('keyL').hidden = !$('keyL').hidden; }; document.addEventListener('click', () => { $('keyL').hidden = true; });
$('hat').onclick = () => { do save.hat = (save.hat + 1) % 6; while (NEED[save.hat] > save.wins); store(); setViews([mine()]); labels(); }; $('suit').onclick = () => { save.suit = (save.suit + 1) % SUITS.length; store(); setViews([mine()]); labels(); };

// ---------- Dibujo de una moto ----------
const mat4 = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), tmp = new THREE.Vector3();
const snap = (m) => ({ q: { p: m.ball.p, v: m.ball.v, h: m.ball.holder, hot: m.ball.hot, shot: m.ball.shot, last: m.ball.last, r: ballM.quaternion.toArray() }, b: m.bikes.map((b) => ({ p: b.p, v: b.v, f: b.f, u: b.u, steer: b.steer, flip: b.flip, fa: b.fa, bo: b.boosting, st: b.stun, g: b.ground, hot: b.hot, d: b.dash })) });
function drawBike(v, s, dt) {
  const x = S.cross(s.u, s.f); mat4.makeBasis(X.set(...x), Y.set(...s.u), Z.set(...s.f)); v.root.position.set(...s.p); v.root.quaternion.setFromRotationMatrix(mat4);
  const sp = S.dot(s.v, s.f), k = Math.min(1, dt * 11); v.lean += ((s.g ? s.steer * Math.min(1, Math.abs(sp) / 13) * .72 : s.steer * .35) - v.lean) * k; v.whl += ((s.bo && s.g ? -.13 : 0) - v.whl) * Math.min(1, dt * 7); v.spin += sp * dt / .52;
  const e = s.flip > 0 ? s.flip * s.flip * (3 - 2 * s.flip) * Math.PI * 2 : 0; v.lift.rotation.set(v.whl + e * s.fa[0], s.st > .05 ? s.st * 9 : 0, v.lean + e * s.fa[1] + (s.st > 0 ? Math.sin(time * 30) * .2 : 0));
  v.wheels[0].rotation.set(0, -s.steer * .32, 0); v.wheels[0].children.forEach((c) => { c.rotation.x = v.spin; }); v.wheels[1].rotation.x = v.spin;
  v.root.updateMatrixWorld(true);
  if (s.bo && dt > 0) for (const sd of [1, -1]) { tmp.set(sd * .14, .985, -1.06).applyMatrix4(v.body.matrixWorld); const p = [tmp.x, tmp.y, tmp.z]; for (let i = 0; i < 2; i++) sparks.add(p, [s.v[0] * .55 - s.f[0] * 13 + (Math.random() - .5) * 2.4, s.v[1] * .55 - s.f[1] * 13 + (Math.random() - .5) * 2.4, s.v[2] * .55 - s.f[2] * 13 + (Math.random() - .5) * 2.4], .1 + Math.random() * .13, .3, v.team ? [.5, 1.3, 2.6] : [2.4, 1.1, .3], v.team ? [.05, .2, 1.2] : [1.1, .14, .02], { a: .42, grow: .8 }); }
  if (s.hot > 0 && dt > 0 && Math.random() < .8) spray(sparks, S.add(s.p, s.u, 1.2), 1, 3, .45, .6, FIRE[0], FIRE[1], { a: .6 });
  if (s.g && Math.abs(s.steer) > .7 && Math.abs(sp) > 15 && dt > 0 && Math.random() < .5) smoke.add(S.add(s.p, s.f, -1), [0, .8, 0], .6, .9, [.55, .55, .6], [.4, .4, .45], { a: .16, grow: 2 });
  tmp.set(0, .45, -1.2).applyMatrix4(v.body.matrixWorld); if (dt > 0) v.trail.tick([tmp.x, tmp.y, tmp.z], s.u, S.len(s.v) > 24 || s.d > 0, .2);
}
const qa = new THREE.Quaternion(), ax = new THREE.Vector3();
function drawBall(q, dt, rep) {
  ballM.position.set(...q.p); if (rep) ballM.quaternion.fromArray(q.r); else { const sp = Math.hypot(q.v[0], q.v[2]); ax.set(q.v[2], 0, -q.v[0]); if (sp > .5) ballM.quaternion.premultiply(qa.setFromAxisAngle(ax.normalize(), sp * dt * (q.h >= 0 ? .35 : .55))); }
  const hot = q.hot || (q.h >= 0 && M.bikes[q.h].hot > 0); ballM.material.emissiveIntensity = hot ? .9 : .12;
  if (dt > 0) { if (hot) spray(sparks, q.p, 2, 2.5, .4, .9, FIRE[0], FIRE[1], { a: .55 }); else if (q.shot && q.last >= 0) sparks.add(q.p, [0, 0, 0], .45, 1.1, GLOW[q.last], GLOW[q.last], { a: .3 }); }
  ballSpot.visible = q.h < 0 && q.p[1] > 1.2; ballSpot.position.set(q.p[0], .06, q.p[2]); ballSpot.scale.setScalar(1 + q.p[1] * .07);
}

// ---------- Cámara ----------
const cp = new THREE.Vector3(0, 6, 20), cl = new THREE.Vector3(), cu = new THREE.Vector3(0, 1, 0); let cd = [0, 0, 1], fov = 70;
function chase(dt) {
  const b = human, has = M.ball.holder === 0, port = W / H < .8; let t = has ? S.hoop(0) : M.ball.p; const up = b.ground ? b.u : [0, 1, 0], k = camInit ? 1 : 1 - Math.exp(-dt * 7);
  // La cámara va detrás de la moto, pero se gira hacia lo que importa: el balón o tu canasta.
  let f = b.ground ? b.f : S.norm(S.flat(S.len(S.flat(b.v, up)) > 4 ? b.v : b.f, up)); const to = S.flat(S.add(t, b.p, -1), up), d = S.len(to), r = S.cross(f, up), a = Math.atan2(S.dot(to, r), S.dot(to, f)), lim = camFull ? Math.PI : .62, w = S.clamp((d - 2) / 6, 0, 1);
  let yaw = Math.abs(a) > 2.4 && !camFull ? 0 : S.clamp(a, -lim, lim) * (camFull ? 1 : .75) * w; f = S.rotate(f, up, -yaw); if (camInit) cd = f; cd = S.norm(S.add(cd, S.add(f, cd, -1), k)); cu.lerp(v1.set(...up), camInit ? 1 : 1 - Math.exp(-dt * 5)).normalize();
  const u = cu.toArray(), sp = S.len(b.v), dist = (port ? 8.6 : 6.9) + sp * .035, hgt = port ? 3.7 : 2.95; let p = S.add(S.add(b.p, cd, -dist), u, hgt); const e = S.surface(p, .7); if (e.d < 0) p = S.add(p, e.n, -e.d);
  const lk = S.add(S.add(b.p, u, port ? 1.4 : 1.9), cd, 5), high = !has && d < 22 ? S.clamp((M.ball.p[1] - b.p[1] - 4) * .22, 0, 2.6) : has && d < 18 ? 1.3 : 0; lk[1] += high;
  const kp = camInit ? 1 : 1 - Math.exp(-dt * 15); cp.lerp(v1.set(...p), kp); cl.lerp(v1.set(...lk), kp); fov += ((port ? 78 : 68) + (b.boosting ? 13 : 0) + sp * .16 - fov) * Math.min(1, dt * 5); camInit = false; cam.up.copy(cu);
}
function camera(dt, f) {
  const port = W / H < .8;
  if (mode === 'home') { const a = time * .16 + .7, d = port ? 6.6 : 5; cp.set(Math.sin(a) * d, port ? 2.1 : 1.35, Math.cos(a) * d); cam.up.set(0, 1, 0); fov = port ? 52 : 42; cl.set(0, port ? .7 : 1.15, 0); if (!port) { v1.set(Math.cos(a), 0, -Math.sin(a)); cl.addScaledVector(v1, -1.35); } }
  else if (mode === 'end') { const a = time * .22; cp.set(Math.sin(a) * (port ? 7.5 : 5.6), 1.8, Math.cos(a) * (port ? 7.5 : 5.6)); cl.set(0, port ? .5 : 1.2, 0); if (!port) { v1.set(Math.cos(a), 0, -Math.sin(a)); cl.addScaledVector(v1, -1.55); } cam.up.set(0, 1, 0); fov = port ? 55 : 45; }
  else if (f) { const h = S.hoop(f.team), s = S.side(f.team), k = f.r, sh = f.s.b[f.id] || f.s.b[0]; cam.up.set(0, 1, 0); cp.lerp(v1.set(f.ang * (10 - k * 3), 3.2 + k * 3, h[2] - s * (9 - k * 5)), f.first ? 1 : .08); cl.lerp(v1.set(sh.p[0] * .6 + f.s.q.p[0] * .4, sh.p[1] * .6 + f.s.q.p[1] * .4 + .6, sh.p[2] * .6 + f.s.q.p[2] * .4), f.first ? 1 : .16); fov = 48; }
  else if (M.phase === 'count' && M.phaseT > 2 && M.t < 4) { const k = (M.phaseT - 2) / 1.6, e = k * k * (3 - 2 * k), tm = camInit; chase(dt); if (tm) camInit = true; const a = cp.clone(), b = cl.clone(); cam.position.copy(a).lerp(v1.set(17 * e, 13, -6), e); cam.lookAt(b.lerp(v2.set(0, 4, 10), e)); cam.fov = 68; cam.updateProjectionMatrix(); return; }
  else chase(dt);
  cam.position.copy(cp); if (shake > 0) { shake = Math.max(0, shake - dt * 2); const q = shake * shake * .5; cam.position.add(v1.set(Math.sin(time * 71) * q, Math.sin(time * 83) * q, Math.sin(time * 67) * q)); }
  cam.lookAt(cl); if (Math.abs(cam.fov - fov) > .01) { cam.fov = fov; } cam.updateProjectionMatrix();
}
function endReplay() { if (!replay) return; replay = null; document.body.dataset.replay = ''; tip(''); camInit = true; acc = 0; clearKeys(); }

// ---------- Ayudas de la primera partida ----------
function hints(dt) {
  if (save.games > 1 || M.phase !== 'play') { if (!replay && M.phase !== 'play') tip(''); return; }
  hint.t += dt; const h = M.ball.holder, H2 = L.hint, k = pad ? 'G' : touch ? 'T' : 'K'; let t = '';
  if (h === 0) t = hint.t % 9 < 5 ? H2['shoot' + k] : H2.dunk; else if (h >= 0 && M.bikes[h].team) t = hint.t % 9 < 5 ? H2['steal' + k] : H2.boost; else if (h < 0 && hint.t < 12) t = H2.ball; if (t !== $('tip').textContent) tip(t);
}

// ---------- Bucle ----------
let last = 0, ft = 0, fn = 0, tick = 0, manual = false, nodraw = false;
function frame(now) { if (!manual) requestAnimationFrame(frame); const real = Math.min(.05, (now - last) / 1000 || 0); last = now; step(real); measure(real); }
function measure(real) {
  if (force || document.hidden || paused) return; ft += real; fn++; if (ft < 2.5) return; const ms = ft / fn * 1000; ft = fn = 0;
  measure.bad = ms > 25 ? (measure.bad || 0) + 1 : 0; if (measure.bad >= 2 && save.q < 4) { measure.bad = 0; save.q++; lv = LEVEL[save.q]; store(); setup(); }
}
function step(real) {
  time += real; let dt = paused ? 0 : real, f = null;
  if (mode === 'play' && !paused) {
    if (replay) {
      replay.t += real * 60 * (Math.abs(replay.t - replay.at) < 26 ? .32 : .85); const i = Math.floor(replay.t); if (i >= replay.fr.length) endReplay();
      else { f = { s: replay.fr[i], first: !replay.on, team: replay.team, id: replay.id, ang: replay.ang, r: i / replay.fr.length }; replay.on = true; if (!replay.done && i >= replay.at) { replay.done = true; boom(replay.team, true); hype = 2; noise(.9, .6, 220, 'lowpass', 50); } }
    }
    if (!replay) {
      if (slow > 0) { slow -= real; dt *= .28; } acc += dt; const h = 1 / 120, i0 = readInput();
      if (M.phase === 'count') { const c = Math.ceil(M.phaseT); if (c !== count && c <= 3) { count = c; say(String(c), '', .8); tone(440, .14, 'square', .07); } }
      while (acc >= h) { acc -= h; tick++; M.step(h, M.bikes.map((b, i) => (i ? bots[i].think(M, h) : i0))); if (tick % 2 === 0 && M.phase !== 'count') { rec.push(snap(M)); if (rec.length > 420) { rec.shift(); if (basketAt) basketAt.i--; } } }
      events(); hud(); if (!replay) hints(dt); if (M.over) { endT -= real; if (endT <= 0) { finish(); } }
    }
  }
  if (sayT > 0) { sayT -= real; if (sayT <= 0) $('say').className = ''; }
  if (mode === 'home') { drawBike(views[0], { p: [0, 0, 0], v: [0, 0, 0], f: [0, 0, 1], u: [0, 1, 0], steer: Math.sin(time * .7) * .25, flip: 0, fa: [1, 0], bo: false, st: 0, g: true, hot: 0, d: 0 }, dt); ballM.position.set(-1.5, S.BALL_R, .9); ballM.rotation.y += real * .3; ballSpot.visible = false; }
  else if (mode === 'end') { views.forEach((v, i) => { v.root.visible = i === hero; v.trail.m.visible = false; }); drawBike(views[hero], { p: [0, 0, 0], v: [0, 0, 0], f: [0, 0, 1], u: [0, 1, 0], steer: 0, flip: 0, fa: [1, 0], bo: false, st: 0, g: true, hot: 0, d: 0 }, dt); views[hero].lift.rotation.x = -.55 + Math.sin(time * 3) * .05; views[hero].lift.position.y = 1.02; ballM.position.set(1.5, S.BALL_R, .8); ballSpot.visible = false; if (M.score[0] > M.score[1] && Math.random() < real * 1.2) conf.burst([(Math.random() - .5) * 8, 7, (Math.random() - .5) * 8], ['#ff5a1f', '#ffc53a', '#ffffff'], 40, 9); }
  else { const s = f ? f.s : snap(M), k = replay ? real * .5 : dt; views.forEach((v, i) => drawBike(v, s.b[i], k)); drawBall(s.q, k, !!f); }
  camera(real, f); hype = Math.max(0, hype - real * .8); const v = human && mode === 'play' && !replay ? S.len(human.v) : 0;
  for (const x of [0, 1]) if (hype > .2) stad.crowdU.hype.value.setComponent(x, Math.max(stad.crowdU.hype.value.getComponent(x), Math.min(.6, hype * .3)));
  ambient(mode === 'play' && !paused && !replay, v, human && human.boosting, human && !human.ground, Math.min(1, hype / 2)); stad.tick(real, time, M); stad.hoops.forEach((h, i) => h.tick(real, time, M && human && M.ball.holder === 0 && i === 0));
  const fx = replay ? real * .5 : dt || (mode === 'play' ? 0 : real); sparks.tick(fx); smoke.tick(fx); conf.tick(fx); shock.tick(fx);
  // Flecha hacia el balón cuando no se ve.
  let ar = false; if (mode === 'play' && !replay && !paused && M.ball.holder !== 0) { cam.updateMatrixWorld(); v1.set(...M.ball.p).project(cam); const back = v1.z > 1; if (back || Math.abs(v1.x) > .96 || Math.abs(v1.y) > .96) { ar = true; let x = v1.x, y = v1.y; if (back) { x = -x; y = -Math.abs(y) - .2; } const m = Math.max(Math.abs(x), Math.abs(y)) || 1; x = x / m * .82; y = y / m * .62; $('arr').style.transform = `translate(${(x * .5 + .5) * W}px,${(.5 - y * .5) * H}px) rotate(${Math.atan2(-y * H, x * W)}rad)`; } } $('arr').hidden = !ar;
  shot += ((v > 22 ? (v - 22) / 11 : 0) + (human && human.boosting && v ? .35 : 0) - shot) * Math.min(1, real * 6); fin.uniforms.sp.value = calm ? 0 : Math.min(1.2, shot); flash = Math.max(0, flash - real * 2.2); fin.uniforms.fl.value = flash * flash; fin.uniforms.bw.value = 0;
  if (nodraw) return; R.info.reset(); reflect(); composer.render(real);
}

(async () => {
  labels(); $('ld').textContent = L.load; $('rep').textContent = L.replay;
  await Promise.race([document.fonts ? Promise.all([document.fonts.load('italic 900 40px "Barlow Condensed"'), document.fonts.load('700 16px "Barlow Condensed"')]).catch(() => {}) : 0, new Promise((r) => setTimeout(r, 2500))]);
  try {
    stad = await makeStadium(scene, R, { hi: !touch, shadow: lv.shadow, crowd: touch ? 1100 : 2600 });
    sparks = new Sparks(scene, 1500, THREE.AdditiveBlending); smoke = new Sparks(scene, 260, THREE.NormalBlending); conf = new Confetti(scene); shock = new Shock(scene); ballM = makeBall();
    ballSpot = new THREE.Mesh(new THREE.RingGeometry(.7, .9, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 2, 2), transparent: true, opacity: .7, depthWrite: false, toneMapped: false })); ballSpot.rotation.x = -Math.PI / 2; ballSpot.renderOrder = 3; scene.add(ballSpot);
    setup(); addEventListener('resize', setup); audio.mute = save.mute; home(); requestAnimationFrame(frame);
  } catch (e) { $('ld').textContent = save.lang === 'es' ? 'Este navegador no puede mostrar gráficos 3D.' : 'This browser cannot show 3D graphics.'; console.error(e); }
})();
window.MD = { get M() { return M; }, get mode() { return mode; }, get replay() { return replay; }, get info() { return R.info.render; }, get q() { return save.q; }, tin, bots, start, save,
  /** Para pruebas: detiene el reloj y avanza a mano. */ hold(v) { manual = v; if (!v) { last = performance.now(); requestAnimationFrame(frame); } }, step, set nodraw(v) { nodraw = v; }, setBot(b) { bots[0] = b; } };
