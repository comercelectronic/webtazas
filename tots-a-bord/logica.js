// Regles del joc i generador de nivells. No toca ni el DOM ni el 3D: es prova amb Node.

export const MUR = 'mur';
export const PER_BARCA = 3;
export const MOLL = 5;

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

// Caselles que tenen camí lliure fins al moll (la fila 0): bitxos que es poden agafar.
export function lliures(e) {
  const { w, h, caselles } = e;
  const vist = new Uint8Array(w * h);
  const pila = [];
  const surt = [];
  const visita = (i) => {
    if (vist[i]) return;
    vist[i] = 1;
    const c = caselles[i];
    if (c === null) pila.push(i);
    else if (c !== MUR && !c.cua) surt.push(i);
  };
  for (let x = 0; x < w; x++) visita(x);
  while (pila.length) {
    const i = pila.pop();
    const x = i % w, y = (i / w) | 0;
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
    caselles: e.caselles.map((c) => (c && c !== MUR ? (c.cua ? { ...c, cua: c.cua.slice() } : { ...c }) : c)),
    moll: e.moll.map((t) => t && { ...t }),
    barques: e.barques.slice(),
  };
}

const buida = (e, i, fets) => {
  e.caselles[i] = null;
  for (const m of e.caselles) {
    if (m && m.cua && m.a === i && m.cua.length) {
      const t = m.cua.shift();
      e.caselles[i] = t;
      fets.push({ t: 'serveix', id: t.id, i });
    }
  }
};

const omple = (e, fets) => {
  while (e.plenes === PER_BARCA) {
    fets.push({ t: 'barca', n: e.actual });
    e.actual++;
    e.plenes = 0;
    if (e.actual >= e.barques.length) { e.final = 'guanyat'; return; }
    for (let s = 0; s < e.moll.length && e.plenes < PER_BARCA; s++) {
      const t = e.moll[s];
      if (t && t.c === e.barques[e.actual]) {
        e.moll[s] = null;
        fets.push({ t: 'aBarca', id: t.id, n: e.actual, lloc: e.plenes++ });
      }
    }
  }
};

export function destapa(e) {
  const ids = [];
  for (const i of lliures(e)) if (e.caselles[i].ou) { e.caselles[i].ou = false; ids.push(e.caselles[i].id); }
  return ids;
}

export function encallat(e) {
  if (e.moll.includes(null)) return false;
  const c = e.barques[e.actual];
  return !lliures(e).some((i) => e.caselles[i].c === c);
}

// Agafa el bitxo de la casella i. Retorna els fets, en ordre, o null si no es pot.
export function agafa(e, i, salt = false) {
  const t = e.caselles[i];
  if (e.final === 'guanyat' || !t || t === MUR || t.cua) return null;
  if (!salt && !lliures(e).includes(i)) return null;
  const fets = [];
  if (t.c === e.barques[e.actual]) fets.push({ t: 'aBarca', id: t.id, n: e.actual, lloc: e.plenes++ });
  else {
    const s = e.moll.indexOf(null);
    if (s < 0) return null;
    t.ou = false;
    e.moll[s] = t;
    fets.push({ t: 'aMoll', id: t.id, lloc: s });
  }
  buida(e, i, fets);
  omple(e, fets);
  const ids = destapa(e);
  if (ids.length) fets.push({ t: 'destapa', ids });
  e.final = e.final === 'guanyat' ? 'guanyat' : encallat(e) ? 'encallat' : null;
  return fets;
}

// ---------- generador ----------

export function recepta(n) {
  const dur = n >= 10 && n % 5 === 0;
  const suau = n > 10 && n % 5 === 1;
  const puja = Math.min(1, n / 45);
  const mides = [[3, 4], [4, 4], [4, 5], [5, 5], [5, 6], [6, 6], [6, 7], [7, 7]];
  const m = mides[Math.min(mides.length - 1, n < 7 ? (n - 1) >> 1 : 3 + Math.floor((n - 7) / 6))];
  return {
    n, dur,
    w: m[0], h: m[1],
    colors: Math.min(8, n < 3 ? 3 : 4 + Math.floor((n - 3) / 6)),
    marge: Math.min(4, 1 + Math.floor(n / 6) + (dur ? 1 : 0)),
    ous: n < 9 || suau ? 0 : 0.12 + 0.18 * puja,
    caus: n < 14 || suau ? 0 : 1 + (n > 26 ? 1 : 0),
    palmeres: n < 5 ? 0 : 1 + Math.floor(puja * 4),
    objectiu: n <= 3 ? 1 : dur ? 0.25 : suau ? 0.75 : 0.85 - 0.45 * puja,
  };
}

function tauler(r, rnd) {
  const { w, h } = r;
  const caselles = Array(w * h).fill(0);
  const tria = (y0) => {
    for (let k = 0; k < 40; k++) {
      const x = Math.floor(rnd() * w), y = y0 + Math.floor(rnd() * (h - y0));
      if (caselles[y * w + x] === 0) return y * w + x;
    }
    return -1;
  };
  const caus = [];
  for (let k = 0; k < r.caus; k++) {
    const i = tria(2);
    if (i < 0) continue;
    const a = i - w; // la cau serveix cap endavant
    if (caselles[a] !== 0 || caus.some((m) => m.i === a)) continue;
    const m = { cua: [], a, i, llarg: 2 + Math.floor(rnd() * 3) };
    caselles[i] = m;
    caus.push(m);
  }
  for (let k = 0; k < r.palmeres; k++) {
    const i = tria(0);
    if (i < 0 || caus.some((m) => m.a === i)) continue;
    caselles[i] = MUR;
  }
  let id = 0;
  const bitxos = [];
  const nova = () => { const t = { id: id++, c: 0, ou: false }; bitxos.push(t); return t; };
  for (let i = 0; i < caselles.length; i++) if (caselles[i] === 0) caselles[i] = nova();
  for (const m of caus) for (let k = 0; k < m.llarg; k++) m.cua.push(nova());
  // El total ha de ser múltiple de tres: es treuen bitxos de la primera fila.
  let sobren = bitxos.length % PER_BARCA;
  for (let x = 0; x < w && sobren; x++) {
    const i = x % 2 ? w - 1 - (x >> 1) : x >> 1;
    const c = caselles[i];
    if (c && c !== MUR && !c.cua && !caus.some((m) => m.a === i)) {
      caselles[i] = null; bitxos.splice(bitxos.indexOf(c), 1); sobren--;
    }
  }
  return sobren ? null : { caselles, bitxos };
}

// Primer es buida el tauler a l'atzar i després es pinten els bitxos seguint aquell ordre,
// sense passar mai del marge del moll. Així cada nivell té, segur, una solució.
function intent(r, rnd) {
  const t = tauler(r, rnd);
  if (!t) return null;
  const e = { w: r.w, h: r.h, caselles: t.caselles, moll: Array(MOLL).fill(null), barques: [], actual: 0, plenes: 0, final: null };
  const prova = copia(e);
  const perId = new Map(t.bitxos.map((x) => [x.id, x]));
  const ordre = [], cami = [];
  while (ordre.length < t.bitxos.length) {
    const l = lliures(prova);
    if (!l.length) return null;
    const i = l[Math.floor(rnd() * l.length)];
    ordre.push(prova.caselles[i].id);
    cami.push(i);
    buida(prova, i, []);
  }
  const n = ordre.length / PER_BARCA;
  const bossa = [];
  while (bossa.length < n) {
    const tots = [...Array(r.colors).keys()];
    while (tots.length) bossa.push(tots.splice(Math.floor(rnd() * tots.length), 1)[0]);
  }
  e.barques = bossa.slice(0, n);
  const falten = Array(n).fill(PER_BARCA);
  let cur = 0, ocupat = 0;
  for (const id of ordre) {
    while (falten[cur] === 0) { cur++; ocupat -= PER_BARCA - (falten[cur] ?? 0); }
    const mes = [];
    for (let k = cur + 1; k < Math.min(n, cur + 4); k++) if (falten[k]) mes.push(k);
    let tr = cur;
    if (mes.length && ocupat < r.marge && rnd() < 0.62) { tr = mes[Math.floor(rnd() * mes.length)]; ocupat++; }
    falten[tr]--;
    perId.get(id).c = e.barques[tr];
  }
  const l = new Set(lliures(e));
  e.caselles.forEach((c, i) => { if (c && c !== MUR && !c.cua && !l.has(i) && rnd() < r.ous) c.ou = true; });
  return { e, cami };
}

// Jugador simulat: va per la barca d'ara, després per les que veu venir. Mesura la dificultat.
// Amb pensa = false toca a l'atzar: serveix per descartar els nivells que surten sols.
export function simula(e0, rnd, pensa = true) {
  const e = copia(e0);
  while (!e.final) {
    const l = lliures(e);
    const val = (i) => {
      const c = e.caselles[i].c;
      if (!pensa && e.moll.includes(null)) return 0;
      return c === e.barques[e.actual] ? 0 : c === e.barques[e.actual + 1] ? 1 : c === e.barques[e.actual + 2] ? 2 : 3;
    };
    const millor = Math.min(...l.map(val));
    const bons = l.filter((i) => val(i) === millor);
    if (!agafa(e, bons[Math.floor(rnd() * bons.length)])) return false;
  }
  return e.final === 'guanyat';
}

export function genera(r, llavor) {
  let millor = null;
  for (let k = 0; k < 26 || !millor; k++) {
    const rnd = atzar(llavor * 7919 + k * 104729 + 17);
    const g = intent(r, rnd);
    if (!g) continue;
    let v = 0, a = 0;
    const N = 24;
    for (let j = 0; j < N; j++) { v += simula(g.e, rnd); a += simula(g.e, rnd, false); }
    const sort = r.objectiu === 1 ? 0 : Math.max(0, a / N - r.objectiu * 0.4);
    const dif = Math.abs(v / N - r.objectiu) + sort;
    if (!millor || dif < millor.dif) millor = { ...g, dif, taxa: v / N };
    if (dif < 0.07) break;
  }
  return millor;
}

export const nivell = (n) => genera(recepta(n), n);

export function repte(dia) { // dia: AAAAMMDD
  return genera({ ...recepta(34), n: 0, dur: true, objectiu: 0.3 }, dia);
}
