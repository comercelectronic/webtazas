// Partida, animacions i pantalles.
import * as E3 from './escena.js';
import { nivell, repte, agafa, copia, lliures, destapa, encallat, MUR, MOLL } from './logica.js';
import { so, desperta, posaSo } from './so.js';

const $ = (id) => document.getElementById(id);
const { V, mon, casa, COLORS } = E3;
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const PREU = { desfes: 10, salt: 30, lloc: 40 };
const MAX_LLOC = 7;

// ---------- desat ----------
const CLAU = 'tots-a-bord-v1';
let d = { n: 1, monedes: 80, so: true, repte: 0, ratxa: 0, vist: {}, partida: null };
try { d = { ...d, ...JSON.parse(localStorage.getItem(CLAU) || '{}') }; } catch { /* sense desat */ }
const desa = () => { try { localStorage.setItem(CLAU, JSON.stringify(d)); } catch { /* sense desat */ } };
const avui = (mou = 0) => { const x = new Date(); x.setDate(x.getDate() + mou); return x.getFullYear() * 1e4 + (x.getMonth() + 1) * 100 + x.getDate(); };

// ---------- animacions ----------
let ara = 0, brut = true, moviments = [];
const surt = (k) => 1 - (1 - k) ** 3;
const rebot = (k) => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
function anima(ini, dura, pas, fi, comenca) { moviments.push({ ini, dura: quiet.matches ? Math.min(dura, .12) : dura, pas, fi, comenca, torn }); }
let torn = 0; // canvia en refer l'escena: els moviments vells ja no valen
const espera = (s, fn) => anima(ara + s, 0, null, fn);

// ---------- partida ----------
let e = null, mode = 'nivell', num = 1, historial = [], salt = false, tancat = false;
let bitxos = new Map(), barques = [], marques = [], caus = new Map(), moll3d, anella, cursor = -1;
let arriba = [], darrera = [];

const Z_MOLL = -1.72, Z_BAR = -3.3, PAS_BAR = 1.42;
const posCasella = (i) => V(i % e.w - (e.w - 1) / 2, .05, (i / e.w) | 0);
const posMoll = (s) => V((s - (e.moll.length - 1) / 2) * 1.06, .01, Z_MOLL);
const posBarca = (k) => V(0, -.12, Z_BAR - Math.min(k, 3) * PAS_BAR);

function refes() {
  torn++; moviments = [];
  mon.clear(); bitxos.clear(); caus.clear(); marques = []; barques = []; arriba = []; darrera = [];
  mon.add(E3.tauler(e.w, e.h));
  moll3d = E3.moll(e.moll.length); moll3d.position.z = Z_MOLL; mon.add(moll3d);
  anella = E3.anella(); mon.add(anella);
  const crea = (t, p) => { const o = E3.bitxo(t); o.position.copy(p); bitxos.set(t.id, o); mon.add(o); return o; };
  e.caselles.forEach((c, i) => {
    if (c === MUR) { const o = E3.palmera(); o.position.copy(posCasella(i)).setY(0); mon.add(o); return; }
    if (c && c.cua) { const o = E3.cau(c.cua.length); o.position.copy(posCasella(i)).setY(0); mon.add(o); caus.set(c.a, { o, c, i }); return; }
    const p = E3.marca(); p.position.copy(posCasella(i)).setY(.025); p.visible = false; mon.add(p); marques[i] = p;
    if (c) crea(c, posCasella(i));
  });
  e.moll.forEach((t, s) => t && crea(t, posMoll(s)));
  e.barques.forEach((c, n) => {
    if (n < e.actual) return;
    const o = E3.barca(c); o.position.copy(posBarca(n - e.actual)); o.visible = n - e.actual < 3; mon.add(o); barques[n] = o;
  });
  for (let k = 0; k < e.plenes; k++) { const o = E3.bitxo({ id: -1, c: e.barques[e.actual] }); o.position.copy(E3.llocBarca(k)); barques[e.actual].add(o); }
  llums(); enquadra(); marcador();
}

function llums() {
  const l = new Set(lliures(e));
  e.caselles.forEach((c, i) => {
    if (!c || c === MUR || c.cua) { if (marques[i]) marques[i].visible = false; return; }
    E3.pinta(bitxos.get(c.id), l.has(i) || salt);
    marques[i].visible = l.has(i);
  });
  brut = true;
}

const nomColor = (c) => COLORS[c].nom;
function marcador() {
  $('t-nivell').textContent = mode === 'repte' ? 'Repte del dia' : `Nivell ${num}`;
  const q = e.barques.length - e.actual;
  $('t-barques').textContent = q === 1 ? 'Última barca' : q ? `${q} barques` : 'Fet!';
  $('t-monedes').textContent = d.monedes;
  const no = (id, v) => $(id).setAttribute('aria-disabled', v);
  no('a-desfes', !historial.length || d.monedes < PREU.desfes);
  no('a-salt', d.monedes < PREU.salt);
  no('a-lloc', e.moll.length >= MAX_LLOC || d.monedes < PREU.lloc);
  $('a-salt').setAttribute('aria-pressed', salt);
}
const desaPartida = () => { d.partida = e.final === 'guanyat' ? null : { mode, num, dia: avui(), e }; desa(); };

function vola(o, fi, ini, dura, alt, aterra) {
  let p0;
  anima(ini, dura, (k) => {
    p0 ??= o.position.clone();
    const s = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2;
    o.position.lerpVectors(p0, fi, s); o.position.y += Math.sin(k * Math.PI) * alt;
    o.rotation.z = Math.sin(k * Math.PI * 2) * .16;
  }, () => { o.position.copy(fi); o.rotation.z = 0; aterra?.(); });
  o.lliure = ini + (quiet.matches ? Math.min(dura, .12) : dura);
  return o.lliure;
}
const xafa = (o, base = 1) => anima(ara, .22, (k) => { const q = Math.sin(k * Math.PI) * .14; o.scale.set(base * (1 + q), base * (1 - q), base * (1 + q)); }, () => o.scale.setScalar(base));

function representa(fets) {
  let fi = ara;
  for (const f of fets) {
    if (f.t === 'aBarca') {
      const o = bitxos.get(f.id), n = f.n;
      const ini = Math.max(ara, o.lliure, (arriba[n] || 0) - .18);
      o.t.ou = false; E3.pinta(o, true);
      const t = vola(o, posBarca(0).add(E3.llocBarca(f.lloc)), ini, .4, 1.7, () => {
        o.position.copy(E3.llocBarca(f.lloc)); barques[n].add(o); xafa(o); so('barca', f.lloc); vibra(8);
      });
      darrera[n] = Math.max(darrera[n] || 0, t); fi = Math.max(fi, t);
    } else if (f.t === 'aMoll') {
      const o = bitxos.get(f.id); E3.pinta(o, true);
      fi = Math.max(fi, vola(o, posMoll(f.lloc), Math.max(ara, o.lliure), .32, .9, () => { xafa(o); so('moll'); }));
    } else if (f.t === 'barca') {
      const n = f.n, o = barques[n], t = Math.max(darrera[n] || ara, ara) + .14;
      anima(t, .42, (k) => { o.position.y = -.12 + Math.sin(Math.min(1, k * 2) * Math.PI / 2) * .5; o.position.x = -13 * k * k; o.rotation.z = .12 * k; }, () => mon.remove(o), () => { so('plena'); vibra(25); });
      for (let k = n + 1; k < barques.length; k++) {
        const s = barques[k], a = posBarca(k - n), b = posBarca(k - n - 1);
        if (k - n > 3) continue;
        anima(t + .16 + (k - n) * .03, .32, (q) => { s.visible = true; s.position.lerpVectors(a, b, rebot(q)); }, () => s.position.copy(b));
      }
      arriba[n + 1] = t + .5; fi = Math.max(fi, t + .4);
    } else if (f.t === 'serveix') {
      const c = e.caselles[f.i], m = caus.get(f.i), o = E3.bitxo(c);
      bitxos.set(c.id, o); mon.add(o); o.position.copy(posCasella(m.i)); o.scale.setScalar(.01);
      anima(ara + .1, .2, (k) => o.scale.setScalar(.01 + .99 * k), () => o.scale.setScalar(1));
      vola(o, posCasella(f.i), ara + .1, .3, .5, () => m.o.posa(m.c.cua.length)); xafa(m.o);
    } else if (f.t === 'destapa') {
      espera(.12, () => so('destapa'));
      for (const id of f.ids) { const o = bitxos.get(id); anima(ara + .08, .34, (k) => { o.rotation.y = (1 - surt(k)) * Math.PI * 2; }, () => { o.rotation.y = 0; }); }
    }
  }
  return fi;
}

function juga(i) {
  if (tancat || !e || e.final === 'guanyat' || i < 0) return;
  const t = e.caselles[i];
  if (!t || t === MUR || t.cua) return;
  const abans = copia(e), o = bitxos.get(t.id);
  if (o.lliure > ara) return;
  const ambSalt = salt && !lliures(e).includes(i);
  const fets = agafa(e, i, ambSalt);
  if (!fets) {
    so('no'); vibra(15);
    const x = posCasella(i).x;
    anima(ara, .28, (k) => { o.position.x = x + Math.sin(k * 19) * .07 * (1 - k); }, () => { o.position.x = x; });
    if (!e.moll.includes(null)) { xafa(moll3d); diu('El moll és ple. Busca un bitxo per a la barca.'); }
    else diu('Aquest dorm: té el pas tapat. Primer mou els que estan desperts.');
    return;
  }
  historial.push(abans); if (historial.length > 60) historial.shift();
  if (ambSalt) d.monedes -= PREU.salt;
  salt = false;
  so('agafa');
  const fi = representa(fets);
  llums(); marcador(); guia(fets); desaPartida();
  if (e.final === 'guanyat') { tancat = true; premia(); espera(fi - ara + .15, fesFesta); espera(fi - ara + 1, fullGuanyat); }
  else if (e.final === 'encallat') { tancat = true; espera(fi - ara + .3, fullEncallat); }
}

function obre(m, n) {
  mode = m; num = n; historial = []; salt = false; tancat = false; cursor = -1; tanca();
  const p = d.partida;
  if (p && p.mode === m && (m === 'repte' ? p.dia === avui() : p.num === n)) e = p.e;
  else { e = (m === 'repte' ? repte(avui()) : nivell(n)).e; e.nova = true; }
  comenca();
}
function comenca() {
  document.body.dataset.vista = 'joc'; casa.visible = false; mon.visible = true;
  refes();
  if (e.nova) {
    delete e.nova;
    for (const [, o] of bitxos) { const y = o.position.y, z = o.position.z; o.position.y = 7; anima(ara + .04 * z + Math.random() * .12, .42, (k) => { o.position.y = y + (1 - k * k) * 7 * (1 - k); }, () => { o.position.y = y; }); }
  }
  desaPartida(); guia(null);
  if (e.final === 'encallat') { tancat = true; espera(.4, fullEncallat); }
}
function reinicia() { d.partida = null; obre(mode, num); }

// ---------- ajudes ----------
const paga = (q) => { if (d.monedes < q) { diu(`Et falten monedes: en val ${q}. Se'n guanyen acabant nivells.`); so('no'); return false; } return true; };
function desfes() {
  if (!historial.length) { diu('Encara no has mogut cap bitxo.'); return; }
  if (!paga(PREU.desfes)) return;
  d.monedes -= PREU.desfes; e = historial.pop(); salt = false; tancat = false; tanca(); refes(); desaPartida(); so('destapa');
}
function mesLloc() {
  if (e.moll.length >= MAX_LLOC) { diu('El moll ja no pot ser més llarg.'); return; }
  if (!paga(PREU.lloc)) return;
  d.monedes -= PREU.lloc; e.moll.push(null);
  historial.forEach((h) => { h.moll.push(null); if (h.final === 'encallat') h.final = null; });
  e.final = null; destapa(e); tancat = false; tanca(); refes(); xafa(moll3d); desaPartida(); so('moll');
}
function agafaSalt() {
  if (!salt && !paga(PREU.salt)) return;
  salt = !salt; llums(); marcador();
  diu(salt ? 'Toca qualsevol bitxo, encara que dormi.' : '');
}

// ---------- missatges ----------
let rellotge;
function diu(t, fix) {
  clearTimeout(rellotge);
  $('consell').textContent = t || $('consell').textContent;
  $('consell').classList.toggle('hi', !!t);
  if (t && !fix) rellotge = setTimeout(() => $('consell').classList.remove('hi'), 3200);
}
function guia(fets) {
  const un = (k, t) => { if (!d.vist[k]) { d.vist[k] = 1; diu(t, true); return true; } };
  if (mode === 'nivell' && num === 1 && e.final !== 'guanyat') {
    if (fets?.some((f) => f.t === 'aMoll')) return diu(`Si no és del color de la barca, espera al moll. N'hi caben ${MOLL}!`, true);
    return diu(`La barca espera bitxos de color ${nomColor(e.barques[e.actual])}. Toca'ls!`, true);
  }
  if (fets) { if (!salt) diu(''); return; }
  if (num === 2 && un('cua', 'Al darrere veus les barques que vindran. Pensa-hi abans de tocar.')) return;
  if (e.caselles.some((c) => c && c.ou) && un('ou', 'Els ous es trenquen quan tenen el pas lliure. Qui hi deu haver a dins?')) return;
  if (e.caselles.some((c) => c && c.cua) && un('cau', 'Del cau van sortint bitxos per darrere. El número diu quants en queden.')) return;
  if (mode === 'nivell' && num % 5 === 0 && num >= 10) return diu('Nivell difícil: deixa sempre un lloc lliure al moll.');
  diu('');
}

function full(titol, cos, botons) {
  $('full-titol').textContent = titol;
  $('full-cos').replaceChildren(...cos);
  $('full-botons').replaceChildren(...botons.map(([t, fn, c]) => { const b = document.createElement('button'); b.className = c || 'mig'; b.textContent = t; b.onclick = fn; return b; }));
  $('tel').hidden = false; $('full-cos').scrollTop = 0; $('full').focus(); diu('');
}
function tanca() { $('tel').hidden = true; }
const el = (t, text, c) => { const x = document.createElement(t); x.textContent = text; if (c) x.className = c; return x; };
let premi = null;
function premia() { // es desa de seguida, encara que es tanqui el joc abans de veure el full
  const q = mode === 'repte' ? 40 : num >= 10 && num % 5 === 0 ? 30 : 15;
  premi = { q };
  if (mode === 'repte') {
    if (d.repte !== avui()) { d.ratxa = d.repte === avui(-1) ? d.ratxa + 1 : 1; d.repte = avui(); } else premi.q = 0;
  } else if (num === d.n) {
    d.n++;
  }
  d.monedes += premi.q; d.partida = null; desa();
}
function fesFesta() {
  so('guanya'); vibra([20, 40, 20, 40, 60]); marcador();
  if (quiet.matches) return;
  const c = E3.confeti(); mon.add(c);
  anima(ara, 2.4, (k) => c.mou(k * 2.4), () => mon.remove(c));
}
function fullGuanyat() {
  const cos = [];
  if (premi.q) { const p = el('p', ''); p.append(el('span', `+${premi.q}`, 'premi')); cos.push(p); }
  if (mode === 'repte') {
    cos.push(el('p', d.ratxa > 1 ? `Portes ${d.ratxa} dies seguits. Demà n'hi haurà un altre.` : "Demà n'hi haurà un altre."));
    full('Repte superat!', cos, [['Portada', portada, 'gran']]);
  } else full(['Molt bé!', 'Bon viatge!', 'Oli en un llum!', 'Rodó!'][num % 4], cos, [[`Nivell ${num + 1}`, () => obre('nivell', num + 1), 'gran'], ['Portada', portada]]);
}
function fullEncallat() {
  so('perd');
  const b = [];
  if (historial.length && d.monedes >= PREU.desfes) b.push([`Desfés · ${PREU.desfes} monedes`, desfes, 'gran']);
  if (e.moll.length < MAX_LLOC && d.monedes >= PREU.lloc) b.push([`Un lloc més · ${PREU.lloc} monedes`, mesLloc]);
  b.push(['Torna a començar', reinicia, b.length ? 'mig' : 'gran']);
  full('Moll ple', [el('p', `La barca vol bitxos de color ${nomColor(e.barques[e.actual])} i ara no n'hi ha cap de despert.`)], b);
}
function fullAjuda() {
  full('Com es juga', [
    el('p', 'Cada barca vol tres bitxos del seu color. Toca un bitxo despert i hi saltarà.'),
    el('p', 'Si no és del color de la barca, espera al moll. Quan el moll és ple i ningú pot embarcar, has perdut.'),
    el('p', 'Els que dormen tenen el pas tapat: es desperten quan els obres camí.'),
  ], [['Som-hi!', tanca, 'gran']]);
}

// ---------- portada ----------
const passatge = [];
function muntaCasa() {
  const b = E3.barca(1); casa.add(b);
  [5, 2, 6].forEach((c, k) => {
    const o = E3.bitxo({ id: -1, c }); o.position.copy(E3.llocBarca(k)); o.scale.setScalar(1.25); o.fase = k * 1.3; casa.add(o); passatge.push(o);
  });
}
function portada() {
  tanca(); diu(''); tancat = true; salt = false;
  document.body.dataset.vista = 'portada'; mon.visible = false; casa.visible = true;
  $('b-juga').textContent = `Juga al nivell ${d.n}`;
  $('b-repte').textContent = d.repte === avui() ? 'Repte fet!' : 'Repte del dia';
  $('t-monedes').textContent = d.monedes;
  enquadra(); brut = true;
}

function enquadra() {
  if (document.body.dataset.vista === 'portada') {
    const a = document.querySelector('#portada p').getBoundingClientRect().bottom || document.querySelector('#portada h1').getBoundingClientRect().bottom;
    const b = document.querySelector('.botons').getBoundingClientRect().top, m = Math.max(18, (innerWidth - 640) / 2);
    E3.enquadra([V(-2.35, -.2, .7), V(2.1, -.2, .7), V(-2, 1.75, 0), V(2, 1.75, 0)], { x0: m, x1: innerWidth - m, y0: a + 8, y1: Math.max(a + 60, b - 22) }, .5);
  } else {
    const t = $('barra').getBoundingClientRect().bottom, b = $('ajudes').getBoundingClientRect().top;
    const x = Math.max(e.w / 2 + .35, e.moll.length * .53 + .2), z = e.h - .15;
    E3.enquadra([V(-x, 0, z), V(x, 0, z), V(-x, 0, Z_MOLL), V(x, 0, Z_MOLL), V(0, 0, Z_BAR - 2.6 * PAS_BAR), V(-e.w / 2, .6, 0)], { x0: 8, x1: innerWidth - 8, y0: t + 2, y1: b - 66 }, 1);
  }
  brut = true;
}

// ---------- entrada ----------
const vibra = (p) => { try { if (d.so) navigator.vibrate?.(p); } catch { /* sense vibració */ } };
const tela = $('escena');
const casellaDe = (ev) => {
  const p = E3.toca(ev.clientX, ev.clientY); if (!p) return -1;
  const x = Math.round(p.x + (e.w - 1) / 2), y = Math.round(p.z);
  return x < 0 || y < 0 || x >= e.w || y >= e.h ? -1 : y * e.w + x;
};
addEventListener('pointerdown', desperta, true);
addEventListener('keydown', desperta, true);
tela.addEventListener('pointerdown', (ev) => { if (document.body.dataset.vista === 'joc' && !tancat) { cursor = -1; anella.visible = false; juga(casellaDe(ev)); } });
addEventListener('keydown', (ev) => {
  if (!$('tel').hidden) {
    if (ev.key === 'Tab') { const b = [...$('full').querySelectorAll('button')], i = b.indexOf(document.activeElement); ev.preventDefault(); b[(i + (ev.shiftKey ? b.length - 1 : 1) + b.length) % b.length]?.focus(); }
    return;
  }
  if (document.body.dataset.vista !== 'joc' || document.activeElement.tagName === 'BUTTON' && ev.key === 'Enter') return;
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
  if (m) {
    ev.preventDefault(); tela.focus();
    if (cursor < 0) cursor = e.w >> 1; else {
      const x = Math.max(0, Math.min(e.w - 1, cursor % e.w + m[0])), y = Math.max(0, Math.min(e.h - 1, ((cursor / e.w) | 0) + m[1]));
      cursor = y * e.w + x;
    }
    anella.visible = true; anella.position.copy(posCasella(cursor)).setY(.08); brut = true;
  } else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); juga(cursor); } else if (ev.key === 'z') desfes();
});
$('b-juga').onclick = () => obre('nivell', d.n);
$('b-repte').onclick = () => { if (d.repte === avui()) full('Repte fet!', [el('p', `Ratxa: ${d.ratxa} ${d.ratxa === 1 ? 'dia' : 'dies'}. Demà n'hi haurà un altre.`)], [['Tanca', tanca, 'gran']]); else obre('repte', 0); };
$('b-ajuda').onclick = fullAjuda;
$('b-casa').onclick = portada;
$('b-torna').onclick = () => { if (!moviments.some((m) => m.dura) || !tancat) reinicia(); };
$('a-desfes').onclick = () => tancat || desfes();
$('a-salt').onclick = () => tancat || agafaSalt();
$('a-lloc').onclick = () => tancat || mesLloc();
const icona = () => { $('b-so').querySelector('use').setAttribute('href', d.so ? '#i-so' : '#i-mut'); $('b-so').setAttribute('aria-pressed', d.so); posaSo(d.so); };
$('b-so').onclick = () => { d.so = !d.so; icona(); desa(); };
for (const [k, v] of Object.entries(PREU)) $(`a-${k}`).querySelector('.preu').textContent = v;
addEventListener('resize', enquadra);

// ---------- bucle ----------
let abans = 0;
function bucle(t) {
  requestAnimationFrame(bucle);
  ara += Math.min(.1, (t - abans) / 1000); abans = t;
  if (moviments.length) {
    brut = true;
    const llista = moviments; moviments = [];
    const meu = torn;
    for (const m of llista) {
      if (m.torn !== torn) continue;
      if (ara < m.ini) { moviments.push(m); continue; }
      if (m.comenca) { m.comenca(); m.comenca = null; }
      const k = m.dura ? Math.min(1, (ara - m.ini) / m.dura) : 1;
      m.pas?.(k);
      if (k < 1) moviments.push(m); else m.fi?.();
    }
    if (meu !== torn) moviments = moviments.filter((m) => m.torn === torn);
  }
  if (casa.visible && !quiet.matches) {
    casa.rotation.y = .1 + Math.sin(t / 1900) * .1; casa.rotation.z = Math.sin(t / 1300) * .03;
    for (const o of passatge) { const k = (t / 1700 + o.fase) % 3; o.position.y = E3.llocBarca(0).y + (k < .35 ? Math.sin(k / .35 * Math.PI) * .45 : 0); o.respira(t); }
    brut = true;
  }
  if (mon.visible && !quiet.matches) { // les barques es gronxen i els bitxos desperts respiren
    barques.forEach((b, n) => { if (b.visible) b.gronxa.rotation.x = Math.sin(t / 900 + n) * .035; });
    for (const [, o] of bitxos) o.respira(t);
    brut = true;
  }
  if (brut) { brut = false; E3.dibuixaEscena(); }
}

try {
  await document.fonts.load('900 40px Grandstander').catch(() => {});
  E3.munta(tela); muntaCasa(); icona(); portada();
  requestAnimationFrame(bucle);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {});
} catch (err) {
  console.error(err);
  full("No s'ha pogut obrir", [el('p', 'Aquest navegador no pot mostrar el joc en 3D. Prova-ho amb un altre navegador o actualitza aquest.')], []);
}
// Per a les proves.
window.__joc = { get e() { return e; }, juga, obre, d, get quiet() { return !moviments.length; }, get tancat() { return tancat; } };
