// Regles del joc i generador de nivells. No toca ni el DOM ni el 3D: es prova amb Node.
import { TOTES, COMUNES } from './diccionari.js';

export const MUR = 'mur';
export const SEIENTS = 7; // lletres que hi caben en una barca
export const MOLL = 4;

export const VALOR = {};
for (const [v, l] of [[1, 'aeiostnlru'], [2, 'dg'], [3, 'bcmp'], [4, 'fhvy'], [5, 'q'], [8, 'jñx'], [10, 'z']]) for (const c of l) VALOR[c] = v;
export const EXTRA = { 5: 5, 6: 12, 7: 25 }; // punts de més per a les paraules llargues

const VALIDES = new Set(TOTES);
export const esParaula = (p) => VALIDES.has(p);
export const text = (barca) => barca.map((t) => t.l).join('');
export const punts = (barca, color) => barca.reduce((s, t) => s + VALOR[t.l] * (t.c === color ? 2 : 1), 0) + (EXTRA[barca.length] || 0);

export function atzar(llavor) { // mulberry32
  let a = llavor >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VEINS = [[0, -1], [0, 1], [-1, 0], [1, 0]];
const esBitxo = (c) => c && c !== MUR && !c.cua;

// Caselles amb camí lliure fins al moll (la fila 0): els bitxos desperts.
export function lliures(e) {
  const { w, h, caselles } = e;
  const vist = new Uint8Array(w * h);
  const pila = [], surt = [];
  const visita = (i) => {
    if (vist[i]) return;
    vist[i] = 1;
    if (caselles[i] === null) pila.push(i);
    else if (esBitxo(caselles[i])) surt.push(i);
  };
  for (let x = 0; x < w; x++) visita(x);
  while (pila.length) {
    const i = pila.pop(), x = i % w, y = (i / w) | 0;
    for (const [dx, dy] of VEINS) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < w && ny >= 0 && ny < h) visita(ny * w + nx);
    }
  }
  return surt;
}

export function copia(e) {
  return {
    ...e,
    caselles: e.caselles.map((c) => (c && c !== MUR ? (c.cua ? { ...c, cua: c.cua.map((t) => ({ ...t })) } : { ...c }) : c)),
    moll: e.moll.map((t) => t && { ...t }),
    barca: e.barca.map((t) => ({ ...t })),
    barques: e.barques.slice(),
  };
}

const cauDe = (e, i) => e.caselles.find((m) => m && m.cua && m.a === i);
const treu = (e, i) => { e.caselles[i] = cauDe(e, i)?.cua.shift() ?? null; };
export const destapa = (e) => { for (const i of lliures(e)) e.caselles[i].ou = false; };

// ---------- jugades: retornen si s'han pogut fer ----------
export function puja(e, i, salt = false) {
  const t = e.caselles[i];
  if (e.final || !esBitxo(t) || e.barca.length >= SEIENTS || (!salt && !lliures(e).includes(i))) return false;
  t.ou = false;
  e.barca.push(t);
  treu(e, i);
  destapa(e);
  return true;
}
export function pujaDelMoll(e, s) {
  if (e.final || !e.moll[s] || e.barca.length >= SEIENTS) return false;
  e.barca.push(e.moll[s]);
  e.moll[s] = null;
  return true;
}
export function baixaAlMoll(e, k) {
  const s = e.moll.indexOf(null);
  if (e.final || s < 0 || !e.barca[k]) return false;
  [e.moll[s]] = e.barca.splice(k, 1);
  return true;
}
export function salpa(e) {
  const p = text(e.barca);
  if (e.final || p.length < 3 || !esParaula(p)) return null;
  const v = punts(e.barca, e.barques[e.actual]);
  e.punts += v;
  e.actual++;
  e.barca = [];
  e.final = e.punts >= e.objectiu ? 'guanyat' : e.actual >= e.barques.length ? 'perdut' : encallat(e) ? 'encallat' : null;
  return { p, v };
}
// No es pot fer cap paraula ni apartar més lletres.
export function encallat(e) {
  if (e.moll.includes(null) && lliures(e).length && e.caselles.filter(esBitxo).length + e.moll.filter(Boolean).length > 3) return false;
  return !cerca(e, TOTES, { una: true });
}

// ---------- cercador de paraules ----------
// Recorre alhora el tauler i la llista ordenada: només segueix prefixos que existeixen.
// Té en compte que cada bitxo que marxa en desperta d'altres.
export function cerca(e0, llista, { una = false, ous = true } = {}) {
  const e = copia(e0), color = e.barques[Math.min(e.actual, e.barques.length - 1)];
  const cami = [], barca = [];
  let millor = null;
  const busca = (lo, hi, k, ch) => { // primera posició amb la lletra k >= ch
    while (lo < hi) { const m = (lo + hi) >> 1; if ((llista[m][k] || '') < ch) lo = m + 1; else hi = m; }
    return lo;
  };
  const baixa = (lo, hi) => {
    const k = barca.length;
    if (k >= 3 && llista[lo].length === k) {
      const v = punts(barca, color);
      if (!millor || v > millor.v) millor = { v, p: text(barca), cami: cami.map((x) => ({ ...x })) };
      if (una) return true;
    }
    if (k >= SEIENTS) return false;
    const opcions = lliures(e).filter((i) => ous || !e.caselles[i].ou).map((i) => ({ i, t: e.caselles[i] }));
    e.moll.forEach((t, s) => t && opcions.push({ s, t }));
    const fet = new Set();
    for (const { i, s, t } of opcions) {
      if (s !== undefined && fet.has(t.l + t.c)) continue;
      if (s !== undefined) fet.add(t.l + t.c);
      const a = busca(lo, hi, k, t.l);
      if (a >= hi || llista[a][k] !== t.l) continue;
      const b = busca(a, hi, k, t.l + '\uffff');
      barca.push(t);
      let ja;
      if (s !== undefined) {
        cami.push({ moll: s, id: t.id }); e.moll[s] = null;
        ja = baixa(a, b);
        e.moll[s] = t;
      } else {
        const cau = cauDe(e, i), nou = cau?.cua.shift();
        cami.push({ i, id: t.id }); e.caselles[i] = nou ?? null;
        ja = baixa(a, b);
        if (nou) cau.cua.unshift(nou);
        e.caselles[i] = t;
      }
      barca.pop(); cami.pop();
      if (ja) return true;
    }
    return false;
  };
  if (llista.length) baixa(0, llista.length);
  return millor;
}
export const COMUNES_ORD = COMUNES.slice().sort();
export const pista = (e) => cerca(e, COMUNES_ORD, { ous: false }) || cerca(e, COMUNES_ORD) || cerca(e, TOTES);

// Barreja les lletres que queden fins que es pugui fer alguna paraula.
export function remena(e, rnd) {
  const tots = [];
  for (const c of e.caselles) if (esBitxo(c)) tots.push(c); else if (c && c.cua) tots.push(...c.cua);
  tots.push(...e.moll.filter(Boolean));
  for (let k = 0; k < 40; k++) {
    const l = tots.map((t) => t.l);
    if (k > 8) l[Math.floor(rnd() * l.length)] = 'aeo'[k % 3]; // si només queden consonants, cal alguna vocal
    tots.forEach((t) => { t.l = l.splice(Math.floor(rnd() * l.length), 1)[0]; });
    if (cerca(e, COMUNES_ORD, { una: true })) { e.final = null; return true; }
  }
  return false;
}

// ---------- generador ----------
export function recepta(n) {
  const dur = n >= 10 && n % 5 === 0;
  const suau = n > 10 && n % 5 === 1;
  const puja01 = Math.min(1, (n - 1) / 45);
  const mides = [[3, 3], [4, 4], [5, 4], [5, 5], [6, 5], [6, 6], [7, 6], [7, 7]];
  const m = mides[n < 2 ? 0 : Math.min(mides.length - 1, n < 6 ? 1 + ((n - 2) >> 1) : 3 + Math.floor((n - 6) / 7))];
  return {
    n, dur, w: m[0], h: m[1],
    colors: n < 3 ? 2 : Math.min(6, 3 + Math.floor(n / 9)),
    barques: n < 2 ? 3 : Math.min(6, 3 + Math.floor(n / 8)) + (n > 45 ? 1 : 0),
    ous: n < 8 || suau ? 0 : 0.1 + 0.14 * puja01,
    caus: n < 12 || suau ? 0 : n > 24 ? 2 : 1,
    palmeres: n < 4 ? 0 : 1 + Math.floor(puja01 * 4),
    lletres: n < 3 ? [3, 4] : n < 8 ? [3, 5] : [4, 6],
    vocab: Math.round(900 + 2600 * puja01),
    exigencia: 0.4 + 0.25 * puja01 + (dur ? 0.1 : 0) - (suau ? 0.08 : 0),
  };
}

function tauler(r, rnd) {
  const { w, h } = r, caselles = Array(w * h).fill(0), caus = [];
  const tria = (y0) => {
    for (let k = 0; k < 40; k++) {
      const i = (y0 + Math.floor(rnd() * (h - y0))) * w + Math.floor(rnd() * w);
      if (caselles[i] === 0) return i;
    }
    return -1;
  };
  for (let k = 0; k < r.caus; k++) {
    const i = tria(2), a = i - w; // surten cap al moll
    if (i < 0 || caselles[a] !== 0 || caus.some((m) => m.a === i)) continue;
    caus.push(caselles[i] = { cua: [], a, llarg: 2 + Math.floor(rnd() * 3) });
  }
  for (let k = 0; k < r.palmeres; k++) {
    const i = tria(0);
    if (i >= 0 && !caus.some((m) => m.a === i)) caselles[i] = MUR;
  }
  let id = 0;
  const nou = () => ({ id: id++, c: Math.floor(rnd() * r.colors), l: '', ou: false });
  for (let i = 0; i < caselles.length; i++) if (caselles[i] === 0) caselles[i] = nou();
  for (const m of caus) { for (let k = 0; k < m.llarg; k++) m.cua.push(nou()); delete m.llarg; }
  return caselles;
}

// Es buida el tauler a l'atzar i, seguint aquell ordre, s'hi reparteixen paraules senceres:
// així les lletres surten equilibrades i sempre n'hi ha per triar.
function intent(r, rnd) {
  const e = { w: r.w, h: r.h, caselles: tauler(r, rnd), moll: Array(MOLL).fill(null), barca: [], barques: [], actual: 0, punts: 0, objectiu: 1e9, final: null };
  const prova = copia(e), perId = new Map(), ordre = [];
  for (const c of e.caselles) if (esBitxo(c)) perId.set(c.id, c); else if (c && c.cua) c.cua.forEach((t) => perId.set(t.id, t));
  while (ordre.length < perId.size) {
    const l = lliures(prova);
    if (!l.length) return null;
    const i = r.n === 1 ? Math.min(...l) : l[Math.floor(rnd() * l.length)];
    ordre.push(prova.caselles[i].id);
    treu(prova, i);
  }
  const [a, b] = r.lletres, bossa = COMUNES.slice(0, r.vocab).filter((p) => p.length >= a && p.length <= b);
  let lletres = r.n === 1 ? 'solmarpez' : '';
  while (lletres.length < ordre.length) lletres += bossa[Math.floor(rnd() * bossa.length)];
  ordre.forEach((id, k) => { perId.get(id).l = lletres[k]; });
  while (e.barques.length < r.barques) {
    const tots = [...Array(r.colors).keys()];
    while (tots.length && e.barques.length < r.barques) e.barques.push(tots.splice(Math.floor(rnd() * tots.length), 1)[0]);
  }
  const l = new Set(lliures(e));
  e.caselles.forEach((c, i) => { if (esBitxo(c) && !l.has(i) && rnd() < r.ous) c.ou = true; });
  return e;
}

// Fa jugar l'ordinador amb paraules corrents. L'objectiu és una part del que treu ell:
// per això sempre s'hi pot arribar. `cami` n'és la prova.
export function genera(r, llavor) {
  const vocab = r.n === 1 ? ['mar', 'pez', 'sol'] : COMUNES.slice(0, r.vocab).sort();
  for (let k = 0; ; k++) {
    const e = intent(r, atzar(llavor * 7919 + k * 104729 + 17));
    if (!e) continue;
    const x = copia(e), cami = [];
    while (!x.final && x.actual < x.barques.length) {
      const m = cerca(x, vocab);
      if (!m) break;
      for (const p of m.cami) if (p.moll === undefined) puja(x, p.i); else pujaDelMoll(x, p.moll);
      cami.push(m);
      salpa(x);
    }
    if (cami.length < r.barques) continue;
    e.objectiu = r.n === 1 ? 12 : Math.max(10, Math.round(x.punts * r.exigencia));
    return { e, cami, sostre: x.punts };
  }
}
export const nivell = (n) => genera(recepta(n), n);
export const repte = (dia) => genera({ ...recepta(30), n: 0 }, dia); // dia: AAAAMMDD
