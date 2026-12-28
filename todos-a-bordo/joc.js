// Partida, animacions i pantalles. Els textos que es veuen són en castellà.
import * as E3 from './escena.js';
import * as L from './logica.js';
import { so, desperta, posaSo } from './so.js';

const $ = (id) => document.getElementById(id);
const { V, mon, casa, COLORS } = E3;
const { MUR } = L;
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const PREU = { pista: 20, salto: 30, barco: 40, mezcla: 30 };

// ---------- desat ----------
const CLAU = 'todos-a-bordo-v1';
let d = { n: 1, monedes: 80, so: true, repte: 0, ratxa: 0, vist: {}, millor: null, estrelles: {}, partida: null };
try { d = { ...d, ...JSON.parse(localStorage.getItem(CLAU) || '{}') };   if (d.partida && !d.partida.e.premis) d.partida = null; // partida d'una versió anterior
} catch { /* sense desat */ }
const desa = () => { try { localStorage.setItem(CLAU, JSON.stringify(d)); } catch { /* sense desat */ } };
const avui = (mou = 0) => { const x = new Date(); x.setDate(x.getDate() + mou); return x.getFullYear() * 1e4 + (x.getMonth() + 1) * 100 + x.getDate(); };

// ---------- animacions ----------
let ara = 0, brut = true, moviments = [], torn = 0; // torn canvia en refer l'escena: els moviments vells ja no valen
const surt = (k) => 1 - (1 - k) ** 3;
const rebot = (k) => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
const dura_ = (s) => (quiet.matches ? Math.min(s, .12) : s);
function anima(ini, dura, pas, fi) { moviments.push({ ini, dura: dura_(dura), pas, fi, torn }); }
const espera = (s, fn) => anima(ara + s, 0, null, fn);

// ---------- partida ----------
let e = null, mode = 'nivell', num = 1, historial = [], salt = false, tancat = false, dites = [], extres = 0;
let bitxos = new Map(), barques = [], marques = [], caus = [], illa, arriba = 0;

const Z_MOLL = -1.72, Z_BAR = -3.3, PAS_BAR = 1.42;
const posCasella = (i) => V(i % e.w - (e.w - 1) / 2, .05, ((i / e.w) | 0) * E3.FILA);
const posMoll = (s) => V((s - (L.MOLL - 1) / 2) * 1.06, .01, Z_MOLL);
const posBarca = (k) => V(0, -.12, Z_BAR - Math.min(k, 3) * PAS_BAR);
const posSeient = (k) => posBarca(0).add(E3.llocBarca(k, e.seients));
const monDe = (n) => Math.floor((n - 1) / 10) % E3.MONS.length;

function refes() {
  torn++; moviments = []; arriba = 0;
  E3.posaMon(mode === 'repte' ? avui() % E3.MONS.length : monDe(num));
  if (illa) E3.allibera(illa);
  mon.clear(); bitxos.clear(); caus = []; marques = []; barques = [];
  illa = E3.tauler(e.w, e.h); mon.add(illa);
  const m = E3.moll(L.MOLL); m.position.z = Z_MOLL; mon.add(m);
  e.caselles.forEach((c, i) => {
    if (c === MUR) { const o = E3.palmera(); o.position.copy(posCasella(i)).setY(0); mon.add(o); return; }
    if (c && c.cua) { const o = E3.cau(c.cua.length); o.position.copy(posCasella(i)).setY(0); mon.add(o); caus.push({ o, i }); return; }
    const p = E3.marca(); p.position.copy(posCasella(i)).setY(.025); p.visible = false; mon.add(p); marques[i] = p;
  });
  e.barques.forEach((c, n) => { if (n >= e.actual) posaBarca(c, n); });
  sincronitza(true); enquadra();
}
function posaBarca(c, n) {
  const o = E3.barca(c, e.seients, e.premis[n]); o.position.copy(posBarca(n - e.actual)); o.visible = n - e.actual < 2; mon.add(o); barques[n] = o;
}

function vola(o, fi, ini, dura, alt, aterra) {
  let p0; const meu = o.vol = (o.vol || 0) + 1;
  anima(ini, dura, (k) => {
    if (o.vol !== meu) return;
    p0 ??= o.position.clone();
    o.position.lerpVectors(p0, fi, k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2); o.position.y += Math.sin(k * Math.PI) * alt;
    o.rotation.z = Math.sin(k * Math.PI * 2) * .16;
  }, () => { if (o.vol !== meu) return; o.position.copy(fi); o.rotation.z = 0; aterra?.(); });
  o.lliure = ini + dura_(dura);
}
const xafa = (o) => anima(ara, .22, (k) => { const q = Math.sin(k * Math.PI) * .14; o.scale.set(1 + q, 1 - q, 1 + q); }, () => o.scale.setScalar(1));
const brinca = (o, ini) => { const y = o.position.y; anima(ini, .34, (k) => { o.position.y = y + Math.sin(k * Math.PI) * .5; }, () => { o.position.y = y; }); };

// Porta cada bitxo allà on diu l'estat. Serveix per a totes les jugades i també per desfer-les.
function sincronitza(cop = false) {
  const vius = new Set();
  const posa = (t, on, p, casella) => {
    vius.add(t.id);
    let o = bitxos.get(t.id);
    if (!o) {
      o = E3.bitxo(t); bitxos.set(t.id, o); mon.add(o); o.on = on; o.ou = t.ou; o.position.copy(p);
      const c = !cop && caus.find((x) => e.caselles[x.i].a === casella);
      if (c) {
        o.position.copy(posCasella(c.i)); o.scale.setScalar(.01);
        anima(ara + .1, .2, (k) => o.scale.setScalar(.01 + .99 * k), () => o.scale.setScalar(1));
        vola(o, p, ara + .1, .3, .5);
      }
    }
    o.t = t;
    if (o.on !== on) {
      o.on = on;
      const barca = on[0] === 'b', k = +on.slice(1);
      vola(o, p, barca ? Math.max(ara, arriba - .2) : ara, barca ? .36 : .3, barca ? 1.5 : .9, () => { xafa(o); so(barca ? 'barca' : 'moll', k); vibra(8); });
    }
    if (o.ou && !t.ou && !cop) { so('destapa'); anima(ara + .08, .34, (k) => { o.rotation.y = (1 - surt(k)) * Math.PI * 2; }, () => { o.rotation.y = 0; }); }
    o.ou = t.ou;
  };
  e.caselles.forEach((c, i) => { if (c && c !== MUR && !c.cua) posa(c, 'c' + i, posCasella(i), i); });
  e.moll.forEach((t, s) => t && posa(t, 'm' + s, posMoll(s)));
  e.barca.forEach((t, k) => posa(t, 'b' + k, posSeient(k)));
  for (const [id, o] of bitxos) if (!vius.has(id)) { mon.remove(o); bitxos.delete(id); }
  const l = new Set(L.lliures(e));
  for (const [, o] of bitxos) E3.pinta(o, o.on[0] !== 'c' || l.has(+o.on.slice(1)) || salt);
  marques.forEach((m, i) => { m.visible = l.has(i); });
  caus.forEach((c) => c.o.posa(e.caselles[c.i].cua.length));
  marcador(); brut = true;
}

function marcador() {
  $('t-nivell').textContent = mode === 'repte' ? 'Reto del día' : `Nivel ${num}`;
  const q = e.barques.length - e.actual;
  $('t-barques').textContent = q === 1 ? 'Último barco' : q ? `${q} barcos` : 'Sin barcos';
  $('t-monedes').textContent = d.monedes;
  $('t-punts').textContent = `${e.punts} de ${e.objectiu} puntos`;
  $('meta-ple').style.width = `${Math.min(100, e.punts / e.objectiu * 100)}%`;
  $('meta').className = e.punts >= e.objectiu ? 'fet' : '';
  const r = L.paraula(e.barca), p = r || L.text(e.barca).replaceAll('*', '★'), z = $('a-zarpa'), ok = !!r;
  z.dataset.ok = ok ? 'si' : 'no'; z.classList.toggle('buit', !p); z.setAttribute('aria-disabled', !ok);
  $('t-paraula').textContent = p ? p.toUpperCase() : 'Forma una palabra';
  $('t-valor').textContent = p ? (ok ? `¡Zarpar! +${L.valBarca(e)}` : p.length < 3 ? 'Mínimo 3' : 'No existe') : '';
  const no = (id, v) => $(id).setAttribute('aria-disabled', v);
  no('a-borra', !historial.length); no('a-pista', d.monedes < PREU.pista); no('a-salto', d.monedes < PREU.salto);
  $('a-salto').setAttribute('aria-pressed', salt);
}
const desaPartida = () => { d.partida = e.final === 'guanyat' ? null : { mode, num, dia: avui(), e, dites, extres }; desa(); };

const actiu = () => e && !tancat && !e.final && document.body.dataset.vista === 'joc';
function prova(fn) { // fa una jugada i la guarda per poder-la esborrar
  const abans = L.copia(e);
  if (!fn()) return false;
  historial.push(abans); sincronitza(); desaPartida();
  return true;
}
const nega = (o, t) => {
  so('no'); vibra(15); diu(t);
  if (!o || o.lliure > ara) return;
  const x = o.position.x; o.lliure = ara + .28;
  anima(ara, .28, (k) => { o.position.x = x + Math.sin(k * 19) * .07 * (1 - k); }, () => { o.position.x = x; });
};
const pleBarca = () => e.barca.length >= e.seients;

function tocaCasella(i) {
  const t = e.caselles[i];
  if (!t || t === MUR || t.cua) return;
  const o = bitxos.get(t.id);
  if (pleBarca()) return nega(o, 'El barco está lleno: zarpa o borra alguna letra.');
  const dorm = !L.lliures(e).includes(i);
  if (dorm && !salt) return nega(o, 'Este duerme: tiene el paso tapado. Mueve antes a los despiertos.');
  if (!prova(() => L.puja(e, i, salt))) return;
  if (dorm) { d.monedes -= PREU.salto; historial = []; } // un cop pagat, ja no s'esborra
  if (salt) { salt = false; sincronitza(); }
  desaPartida(); so('agafa'); guia();
}
function tocaMoll(s) {
  if (!e.moll[s]) return diu('Toca una letra del barco para dejarla en el muelle.');
  if (pleBarca()) return nega(bitxos.get(e.moll[s].id), 'El barco está lleno: zarpa o borra alguna letra.');
  prova(() => L.pujaDelMoll(e, s)); so('agafa'); guia();
}
function tocaBarca(k) {
  if (!e.barca[k]) return;
  if (!prova(() => L.baixaAlMoll(e, k))) nega(bitxos.get(e.barca[k].id), 'El muelle está lleno.');
  else guia();
}
function borra() {
  if (!actiu()) return;
  if (!historial.length) return diu('No hay nada que borrar en este barco.');
  e = historial.pop(); salt = false; sincronitza(); desaPartida(); so('moll'); guia();
}

function zarpa() {
  if (!actiu()) return;
  const p = L.text(e.barca).replaceAll('*', '★');
  if (p.length < 3) return diu('La palabra necesita al menos tres letras.');
  if (!L.paraula(e.barca)) { e.barca.forEach((t) => nega(bitxos.get(t.id), `«${p.toUpperCase()}» no está en el diccionario.`)); return; }
  const n = e.actual, o = barques[n], colla = e.barca.map((t) => bitxos.get(t.id));
  const t = Math.max(ara, ...colla.map((x) => x.lliure)) + .12;
  const color = e.barques[n], premi = e.premis[n], lletres = e.barca.map((x, k) => L.puntsLletra(x, k, color, premi)), per = L.vegades(e.barca.length, premi);
  const r = L.salpa(e); historial = []; salt = false;
  dites.push(r);
  if (!d.millor || r.v > d.millor.v) d.millor = r;
  colla.forEach((x) => { bitxos.delete(x.t.id); });
  // Recompte: cada lletra bota i suma els seus punts; després, la paraula doble i el premi per llargada.
  const cartell = el('b', '', 'punts'), lloc = E3.pantalla(posBarca(0).setY(1.3));
  cartell.style.top = `${Math.max(96, lloc[1] - (L.EXTRA[colla.length] || per > 1 ? 118 : 76))}px`; cartell.hidden = true; document.body.append(cartell);
  const mostra = (v, nota) => { cartell.hidden = false; cartell.replaceChildren(String(v), ...(nota ? [el('small', nota)] : [])); cartell.getAnimations?.().forEach((a) => a.cancel()); if (!quiet.matches) cartell.animate([{ transform: 'translate(-50%,0) scale(1.3)' }, { transform: 'translate(-50%,0) scale(1)' }], 160); };
  const PASL = .13; let suma = 0, q = t;
  colla.forEach((x, k) => { brinca(x, q); anima(q, 0, null, () => { suma += lletres[k]; mostra(suma); so('barca', k); }); q += PASL; });
  if (per > 1) { q += .12; anima(q, 0, null, () => { suma *= per; mostra(suma, 'palabra ×2'); so('plena', 3); }); q += .3; }
  if (L.EXTRA[colla.length]) { q += .12; const x = L.EXTRA[colla.length]; anima(q, 0, null, () => { suma += x; mostra(suma, `+${x} por larga`); so('plena', 4); }); q += .3; }
  const s = q + .22; setTimeout(() => cartell.remove(), (s - ara + .7) * 1000);
  let dins = false;
  anima(s, .55, (k) => {
    if (!dins) { dins = true; so('plena', r.p.length); vibra(25); colla.forEach((x, i) => { x.position.copy(E3.llocBarca(i, e.seients)); o.add(x); }); }
    o.position.y = -.12 + Math.sin(Math.min(1, k * 2) * Math.PI / 2) * .4; o.position.x = -15 * k * k; o.rotation.z = .08 * k;
  }, () => mon.remove(o));
  for (let k = n + 1; k < barques.length && k - n < 3; k++) {
    const b = barques[k], a = posBarca(k - n), z = posBarca(k - n - 1);
    anima(s + .2 + (k - n) * .03, .32, (q) => { b.visible = true; b.position.lerpVectors(a, z, rebot(q)); }, () => b.position.copy(z));
  }
  arriba = s + .5;
  sincronitza(); diu(''); desaPartida();
  if (e.final) {
    tancat = true;
    if (e.final === 'guanyat') { premia(); espera(s - ara + .4, fesFesta); espera(s - ara + 1.3, fullGuanyat); }
    else espera(s - ara + .8, fullPerdut);
  } else espera(s - ara + .5, () => { if (!e.barca.length) guia(true); });
}

function obre(m, n) {
  mode = m; num = n; historial = []; salt = false; tancat = false; dites = []; extres = 0; tanca();
  const p = d.partida; let nova = false;
  if (p && p.mode === m && (m === 'repte' ? p.dia === avui() : p.num === n)) { e = p.e; dites = p.dites; extres = p.extres; }
  else { e = (m === 'repte' ? L.repte(avui()) : L.nivell(n)).e; nova = true; }
  document.body.dataset.vista = 'joc'; casa.visible = false; mon.visible = true;
  refes();
  if (nova) for (const [, o] of bitxos) { const y = o.position.y; o.position.y = 7; anima(ara + .04 * o.position.z + Math.random() * .12, .42, (k) => { o.position.y = y + (1 - k * k) * 7 * (1 - k); }, () => { o.position.y = y; }); }
  desaPartida(); guia();
  if (e.final) { tancat = true; espera(.4, fullPerdut); }
}
function reinicia() { d.partida = null; obre(mode, num); }

// ---------- ajudes ----------
const paga = (q) => { if (d.monedes < q) { diu(`Te faltan monedas: cuesta ${q}. Se ganan superando niveles.`); so('no'); return false; } d.monedes -= q; return true; };
function pista() {
  if (!actiu()) return;
  const base = historial.length ? historial[0] : e; // la pista parteix de la barca buida
  const m = L.pista(base);
  if (!m) return diu('No veo ninguna palabra. Prueba a dejar letras en el muelle o usa el salto.');
  if (!paga(PREU.pista)) return;
  if (historial.length) { e = historial[0]; historial = []; }
  salt = false; sincronitza();
  m.cami.forEach((c, k) => { const o = bitxos.get(c.id); if (o) brinca(o, Math.max(ara, o.lliure) + .1 + k * .16); });
  so('destapa'); desaPartida(); diu(`Prueba con «${m.p.toUpperCase()}»: ${m.v} puntos.`, true);
}
function agafaSalt() {
  if (!actiu()) return;
  if (!salt && d.monedes < PREU.salto) return paga(PREU.salto);
  salt = !salt; sincronitza(); diu(salt ? 'Toca cualquier bicho, aunque esté dormido.' : '');
}
function barcoMes() {
  if (!paga(PREU.barco)) return;
  extres++; e.barques.push(e.barques[0]); e.premis.push(e.premis[0]); e.final = null; tancat = false; tanca(); refes(); desaPartida(); so('plena', 3);
}
function mescla() {
  if (d.monedes < PREU.mezcla) return paga(PREU.mezcla);
  if (!L.remena(e, Math.random)) return diu('Quedan muy pocas letras para seguir.');
  paga(PREU.mezcla); tancat = false; tanca(); refes(); desaPartida(); so('destapa');
}

// ---------- missatges ----------
let rellotge;
function diu(t, fix) {
  clearTimeout(rellotge);
  if (t) $('consell').textContent = t;
  $('consell').classList.toggle('hi', !!t);
  if (t && !fix) rellotge = setTimeout(() => $("consell").classList.remove("hi"), t.length > 60 ? 6500 : 3400);
}
function guia(salpat) {
  const un = (k, t) => { if (!d.vist[k]) { d.vist[k] = 1; diu(t); return true; } };
  if (mode === 'nivell' && num === 1 && !e.actual) {
    const p = L.text(e.barca);
    return diu(p === '' ? 'Toca la S, la O y la L para subirlas al barco.' : p === 'sol' ? '¡SOL! Pulsa el botón amarillo para zarpar.' : 'sol'.startsWith(p) ? 'Muy bien, sigue: S-O-L.' : 'Con Borrar deshaces la última letra.', true);
  }
  if (mode === 'nivell' && num === 1 && salpat && un('color', `El barco ahora es ${COLORS[e.barques[e.actual]].nom}: las letras de su color valen el doble.`)) return;
  if (e.barca.length) return diu('');
  if (num === 2 && un('moll', '¿Te estorba una letra? Súbela al barco y tócala otra vez: esperará en el muelle.')) return;
  if (e.premis[e.actual]?.some((q) => q[0] === 'L') && un('premiL', 'Los asientos ×2 y ×3 multiplican la letra que se siente en ellos.')) return;
  if (e.premis[e.actual]?.includes('P2') && un('premiP', 'Si tu palabra llega al asiento oscuro, se duplica entera.')) return;
  if (e.caselles.some((c) => c && c.l === '*' && !c.ou) && un('comodi', 'La estrella es un comodín: vale por cualquier letra, pero no suma puntos.')) return;
  if (num === 3 && un('llarg', 'Las palabras largas dan más: +5 con cinco letras, +12 con seis y +25 con siete.')) return;
  if (e.caselles.some((c) => c && c.ou) && un('ou', 'Los huevos se abren cuando tienen el paso libre. ¿Qué letra llevarán dentro?')) return;
  if (caus.length && un('cau', 'De la madriguera van saliendo bichos por detrás. El número dice cuántos quedan.')) return;
  if (!salpat && mode === 'nivell' && num % 5 === 0 && num >= 10) return diu('Nivel difícil: busca palabras largas.');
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
const llistaDites = () => { const u = el('ul', '', 'llista'); dites.forEach((r) => { const l = el('li', ''); l.append(el('span', r.p.toUpperCase()), el('span', r.v)); u.append(l); }); return u; };

let premi = 0, estels = 0, sobrants = 0;
const dibEstels = (n) => { const o = el('p', '', 'estels'); o.setAttribute('role', 'img'); o.setAttribute('aria-label', `${n} de 3 estrellas`); for (let k = 0; k < 3; k++) o.append(el('i', '★', k < n ? 'ple' : '')); return o; };
function premia() { // es desa de seguida, encara que es tanqui el joc abans de veure el full
  const sobren = Math.max(0, e.barques.length - e.actual - extres);
  sobrants = sobren; estels = L.estrelles(sobren);
  premi = (mode === 'repte' ? 40 : num >= 10 && num % 5 === 0 ? 30 : 15) + 5 * sobren;
  if (mode === 'repte') {
    if (d.repte !== avui()) { d.ratxa = d.repte === avui(-1) ? d.ratxa + 1 : 1; d.repte = avui(); } else premi = 0;
  } else {
    const abans = d.estrelles[num] || 0;
    if (num === d.n) d.n++; else premi = 5 * Math.max(0, estels - abans); // en repetir, només es paga la millora
    d.estrelles[num] = Math.max(abans, estels);
  }
  d.monedes += premi; d.partida = null; desa();
}
function fesFesta() {
  so('guanya'); vibra([20, 40, 20, 40, 60]); marcador();
  if (quiet.matches) return;
  const c = E3.confeti(); mon.add(c);
  anima(ara, 2.4, (k) => c.mou(k * 2.4), () => mon.remove(c));
}
function fullGuanyat() {
  const cos = [dibEstels(estels), el('p', sobrants > 1 ? `Te han sobrado ${sobrants} barcos.` : sobrants ? 'Te ha sobrado 1 barco. Con 2, tres estrellas.' : 'Si te sobran barcos, ganas más estrellas.'), llistaDites()];
  if (premi) { const p = el('p', ''); p.append(el('span', `+${premi}`, 'premi')); cos.push(p); }
  if (mode === 'repte') {
    cos.push(el('p', d.ratxa > 1 ? `Llevas ${d.ratxa} días seguidos. Mañana habrá otro.` : 'Mañana habrá otro.'));
    full('¡Reto superado!', cos, [['Portada', portada, 'gran']]);
  } else full(['¡Muy bien!', '¡Buen viaje!', '¡Viento en popa!', '¡Redondo!'][num % 4], cos, [[`Nivel ${num + 1}`, () => obre('nivell', num + 1), 'gran'], ...(estels < 3 ? [['Repetir', () => obre('nivell', num)]] : []), ['Portada', portada]]);
}
function fullPerdut() {
  so('perd');
  const b = [], falten = e.objectiu - e.punts, enc = e.final === 'encallat';
  if (enc) { if (d.monedes >= PREU.mezcla) b.push([`Mezclar letras · ${PREU.mezcla}`, mescla, 'gran']); }
  else if (extres < 2 && d.monedes >= PREU.barco && L.cerca({ ...e, final: null }, L.COMUNES_ORD, { una: true })) b.push([`Un barco más · ${PREU.barco}`, barcoMes, 'gran']);
  b.push(['Empezar de nuevo', reinicia, b.length ? 'mig' : 'gran'], ['Portada', portada]);
  full(enc ? 'Sin palabras' : 'Se acabaron los barcos', [el('p', enc ? 'Con las letras que quedan no sale ninguna palabra.' : falten === 1 ? 'Te ha faltado 1 punto.' : `Te han faltado ${falten} puntos.`), llistaDites()], b);
}
function fullAjuda() {
  full('Cómo se juega', [
    el('p', 'Toca bichos despiertos para subir sus letras al barco, en orden. Cuando la palabra exista, zarpa.'),
    el('p', 'Suma los puntos que pide el nivel antes de quedarte sin barcos. Las letras del color del barco valen el doble.'),
    el('p', 'Los dormidos tienen el paso tapado: se despiertan cuando les abres camino.'),
    el('p', `Toca una letra del barco para dejarla en el muelle, donde caben ${L.MOLL}. Podrás usarla más tarde.`),
    el('p', 'Los asientos ×2 y ×3 multiplican su letra; el oscuro, toda la palabra. La estrella vale por cualquier letra.'),
    el('p', 'Las tildes no cuentan, pero la Ñ sí.'),
    el('p', 'Créditos: diccionario an-array-of-spanish-words (MIT). Palabras frecuentes adaptadas de FrequencyWords, de Hermit Dave (CC BY-SA 4.0). 3D con three.js (MIT). Letra Grandstander (OFL).', 'credits'),
  ], [['¡Vamos!', tanca, 'gran']]);
}

function fullNivells() {
  const cos = [], tot = Object.values(d.estrelles).reduce((a, b) => a + b, 0);
  cos.push(el('p', `${tot} ${tot === 1 ? 'estrella' : 'estrellas'} de ${3 * Math.max(1, d.n - 1)}`));
  const ultim = Math.ceil(d.n / 10) * 10;
  for (let a = ultim - 9; a > 0; a -= 10) {
    const m = E3.MONS[monDe(a)], s = el('section', '', 'illa'), g = el('div', '');
    s.style.background = m.mar; s.append(el('h3', m.nom));
    for (let n = a; n < a + 10; n++) {
      const b = el('button', String(n)); b.disabled = n > d.n; b.style.background = n > d.n ? '' : m.sorra;
      const k = d.estrelles[n] || 0; b.append(el('small', n < d.n ? '★'.repeat(k) || '·' : n === d.n ? 'Jugar' : ''));
      b.setAttribute('aria-label', n > d.n ? `Nivel ${n}, cerrado` : `Nivel ${n}, ${k} de 3 estrellas`);
      b.onclick = () => obre('nivell', n); g.append(b);
    }
    s.append(g); cos.push(s);
  }
  full('Niveles', cos, [['Cerrar', tanca, 'gran']]);
}

// ---------- portada ----------
const passatge = [];
function muntaCasa() {
  const b = E3.barca(1); casa.add(b);
  [...'aborda'].forEach((l, k) => {
    const o = E3.bitxo({ id: -1, c: [5, 2, 6, 3, 0, 4][k], l }); o.position.copy(E3.llocBarca(k)); o.scale.setScalar(1.12); o.fase = k * .5; casa.add(o); passatge.push(o);
  });
}
function portada() {
  tanca(); diu(''); tancat = true; salt = false; E3.posaMon(0);
  document.body.dataset.vista = 'portada'; mon.visible = false; casa.visible = true;
  $('b-juga').textContent = `Jugar al nivel ${d.n}`;
  $('b-repte').textContent = d.repte === avui() ? '¡Reto hecho!' : 'Reto del día';
  $('t-millor').textContent = d.millor ? `Tu mejor palabra: ${d.millor.p.toUpperCase()}, ${d.millor.v} puntos` : '';
  $('t-monedes').textContent = d.monedes;
  enquadra(); brut = true;
}

function enquadra() {
  if (document.body.dataset.vista === 'portada') {
    const caixa = (q) => document.querySelector(q).getBoundingClientRect();
    const a = Math.max(caixa('#portada h1').bottom, caixa('#portada > p').bottom), b = caixa('.botons').top, m = Math.max(10, (innerWidth - 760) / 2);
    E3.enquadra([V(-3.8, -.2, .7), V(3.5, -.2, .7), V(-3.5, 1.4, 0), V(3.4, 1.4, 0)], { x0: m, x1: innerWidth - m, y0: a + 6, y1: Math.max(a + 60, b - 16) }, .5);
  } else {
    const t = $('barra').getBoundingClientRect().bottom, b = $('ajudes').getBoundingClientRect().top, z = (Math.max(4, e.h) - 1) * E3.FILA + .85;
    const s = (7 - e.seients) * E3.PAS / 2;
    E3.enquadra([V(-3.8 + s, 0, Z_BAR), V(3.65 - s, 0, Z_BAR), V(-e.w / 2 - .3, 0, z), V(e.w / 2 + .3, 0, z), V(0, 0, Z_BAR - 1.55 * PAS_BAR)], { x0: 6, x1: innerWidth - 6, y0: t + (innerHeight < 800 ? 40 : 0), y1: b - 6 }, 1);
  }
  brut = true;
}

// ---------- entrada ----------
const vibra = (p) => { try { if (d.so) navigator.vibrate?.(p); } catch { /* sense vibració */ } };
const tela = $('escena');
addEventListener('pointerdown', desperta, true);
addEventListener('keydown', desperta, true);
tela.addEventListener('pointerdown', (ev) => {
  if (!actiu()) return;
  const p = E3.toca(ev.clientX, ev.clientY); if (!p) return;
  if (Math.abs(p.z - Z_BAR) < .7) return tocaBarca(Math.round((p.x - E3.llocBarca(0, e.seients).x) / E3.PAS));
  if (Math.abs(p.z - Z_MOLL) < .7) { const s = Math.round(p.x / 1.06 + (L.MOLL - 1) / 2); if (s >= 0 && s < L.MOLL) tocaMoll(s); return; }
  const x = Math.round(p.x + (e.w - 1) / 2), y = Math.round((p.z - .1) / E3.FILA);
  if (x >= 0 && y >= 0 && x < e.w && y < e.h) tocaCasella(y * e.w + x);
});
addEventListener('keydown', (ev) => {
  if (!$('tel').hidden) {
    if (ev.key === 'Tab') { const b = [...$('full').querySelectorAll('button')], i = b.indexOf(document.activeElement); ev.preventDefault(); b[(i + (ev.shiftKey ? b.length - 1 : 1) + b.length) % b.length]?.focus(); }
    return;
  }
  if (!actiu() || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (ev.key === 'Backspace') { ev.preventDefault(); return borra(); }
  if (ev.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') return zarpa();
  const l = ev.key.toLowerCase().replace(/[áéíóúü]/, (c) => 'aeiouu'['áéíóúü'.indexOf(c)]);
  if (!L.VALOR[l]) return;
  document.activeElement.blur?.();
  const c = e.barques[e.actual], op = L.lliures(e).filter((i) => e.caselles[i].l === l);
  let s = e.moll.findIndex((t) => t?.l === l);
  if (!op.length && s < 0) { op.push(...L.lliures(e).filter((i) => e.caselles[i].l === '*').slice(0, 1)); s = e.moll.findIndex((t) => t?.l === '*'); }
  if (op.length) tocaCasella(op.find((i) => e.caselles[i].c === c) ?? op[0]); else if (s >= 0) tocaMoll(s); else diu(`No hay ninguna ${l.toUpperCase()} despierta.`);
});
$('b-juga').onclick = () => obre('nivell', d.n);
$('b-repte').onclick = () => { if (d.repte === avui()) full('¡Reto hecho!', [el('p', `Racha: ${d.ratxa} ${d.ratxa === 1 ? 'día' : 'días'}. Mañana habrá otro.`)], [['Cerrar', tanca, 'gran']]); else obre('repte', 0); };
$('b-ajuda').onclick = fullAjuda;
$('b-nivells').onclick = fullNivells;
$('b-casa').onclick = portada;
$('b-torna').onclick = () => { if (e.final !== 'guanyat') reinicia(); };
$('a-zarpa').onclick = zarpa;
$('a-borra').onclick = borra;
$('a-pista').onclick = pista;
$('a-salto').onclick = agafaSalt;
const icona = () => { $('b-so').querySelector('use').setAttribute('href', d.so ? '#i-so' : '#i-mut'); $('b-so').setAttribute('aria-pressed', d.so); posaSo(d.so); };
$('b-so').onclick = () => { d.so = !d.so; icona(); desa(); };
for (const k of ['pista', 'salto']) $(`a-${k}`).querySelector('.preu').textContent = PREU[k];
addEventListener('resize', enquadra);

// ---------- bucle ----------
let abans = 0;
function bucle(t) {
  requestAnimationFrame(bucle);
  ara += Math.min(.1, (t - abans) / 1000); abans = t;
  if (moviments.length) {
    brut = true;
    const llista = moviments; moviments = [];
    for (const m of llista) {
      if (m.torn !== torn) continue;
      if (ara < m.ini) { moviments.push(m); continue; }
      const k = m.dura ? Math.min(1, (ara - m.ini) / m.dura) : 1;
      m.pas?.(k);
      if (k < 1) moviments.push(m); else m.fi?.();
    }
    moviments = moviments.filter((m) => m.torn === torn);
  }
  if (casa.visible && !quiet.matches) {
    casa.rotation.y = .04 + Math.sin(t / 1900) * .05; casa.rotation.z = Math.sin(t / 1300) * .02;
    for (const o of passatge) { const k = (t / 1500 + 3.5 - o.fase) % 3.5; o.position.y = E3.llocBarca(0).y + (k < .35 ? Math.sin(k / .35 * Math.PI) * .4 : 0); o.respira(t); }
    brut = true;
  }
  if (mon.visible && !quiet.matches) { // les barques que esperen es gronxen i els bitxos respiren
    barques.forEach((b, n) => { if (b.visible && n > e.actual) b.gronxa.rotation.x = Math.sin(t / 900 + n) * .035; });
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
  full('No se ha podido abrir', [el('p', 'Este navegador no puede mostrar el juego en 3D. Prueba con otro o actualízalo.')], []);
}
// Per a les proves.
window.__joc = { get e() { return e; }, d, obre, tocaCasella, tocaMoll, tocaBarca, zarpa, borra, get quiet() { return !moviments.length; } };
