/* Rivales del ordenador con nombre, ropa, pala y baile propios, para que cada partido sea contra alguien. Sin dibujo.
   En la sala en línea se dice siempre qué sitios lleva el ordenador (bot: 1). */
import { CAST } from './sim.mjs';
import { divOf } from './liga.mjs';
export const NICKS = ['Kiko07', 'laura.pdl', 'NachoGG', 'Vega', 'izan_10', 'Leo.smash', 'ona_bcn', 'PauPadel', 'Nerea.x', 'Hugo77', 'Yago', 'martina_', 'Unax', 'noa.k', 'iker.sz', 'lucas.fr', 'emma_v', 'Theo', 'Mia22', 'Noah_7', 'Jonas', 'Finn', 'zoe.b', 'Luca', 'Sofi', 'max_99', 'Kai', 'Ella.m', 'omar10', 'Yuki', 'mateo.r', 'Bruna', 'enzo_jr', 'Rayan', 'lina.p', 'Tomi', 'Chloe', 'Biel', 'Jana', 'Roc_13', 'Aina', 'Nil', 'Carla', 'dani_g', 'Saul', 'irene.t', 'Gael', 'Abril', 'Alex_08', 'Lola', 'marco.v', 'Ines', 'Dylan', 'jade_x', 'Oscar', 'Teo', 'Ruben_4', 'nico.w', 'Elsa', 'Samu'];
/** Los 999 rivales del ranking mundial: los de siempre y muchos más, siempre los mismos. */
const NOM = 'Adri,Aitor,Alba,Aleix,Ali,Amine,Ana,Andrea,Anton,Arda,Ariel,Asher,Axel,Bea,Ben,Blanca,Bogdan,Caio,Candela,Cesar,Cleo,Cris,Dario,Davi,Diego,Dina,Duna,Eder,Eli,Elio,Emil,Eric,Eva,Fabio,Fede,Felix,Gabi,Gala,Gian,Gio,Greta,Hana,Hector,Iago,Ian,Ida,Igor,Ilyas,Inigo,Iria,Isak,Ivet,Jan,Javi,Jia,Joao,Joel,Jordi,Julia,Kamil,Karim,Kenji,Kim,Lara,Lars,Lea,Lena,Levi,Lia,Liam,Lior,Lluc,Lucia,Luis,Luz,Maks,Malak,Manu,Mara,Marc,Marina,Mario,Mati,Mauro,Max,Mika,Mila,Milo,Mina,Moha,Naia,Nahia,Neo,Nico,Nina,Noe,Nora,Nuno,Oier,Olga,Oli,Omer,Otto,Pablo,Paula,Pere,Petra,Pol,Quim,Rafa,Raul,Rita,Rocco,Romeo,Rui,Sacha,Sami,Santi,Sara,Selim,Sergi,Sven,Tariq,Tess,Tina,Tom,Toni,Uri,Vera,Vic,Vito,Wei,Xavi,Yara,Yoel,Youssef,Zane,Zoe'.split(','), COLA = ['07', '_10', '.pdl', 'GG', '.smash', '_x', '99', '.bcn', '22', '_pro', '11', '.r', 'ito', '_09', '.gz', '2k', '88', '.mx', '_vlc', 'TV', '33', '.br'];
export const MIL = (() => { const l = NICKS.slice(), hay = new Set(l); let h = 77; const r = () => (h = (h * 48271) % 2147483647) / 2147483647; while (l.length < 999) { const q = NOM[Math.floor(r() * NOM.length)], a = r() < .45 ? q.toLowerCase() : q, n = r() < .05 ? a : a + COLA[Math.floor(r() * COLA.length)]; if (!hay.has(n)) { hay.add(n); l.push(n); } } return l; })();
const HAY = new Set(MIL);
const HAT = ['gorra', 'gorra', 'gorro', 'banda', 'banda', 'cascos', 'gafas', 'vikingo', 'aureola', 'corona'], SKIN = ['sombra', 'toxico', 'hielo', 'lava', 'neon'], PALA = ['carbono', 'rayo', 'volcan', 'calavera', 'galaxia', 'oro'], DAN = ['vaiven', 'aleteo', 'disco', 'robot', 'ondas', 'peonza', 'estrella'], TRA = ['', 'acido', 'hielo', 'lava', 'glitch', 'arcoiris', 'vacio'];
/** Ficha de un rival: ropa, pala, estela y baile según sus trofeos, que rondan cup. */
export function vestir(n, w, cup, r = Math.random) {
  const one = (l) => l[Math.floor(r() * l.length)], c = Math.max(0, Math.round(cup + (r() - .5) * 90 + (cup < 60 ? 20 : 0))), d = divOf(c), up = .2 + d * .11; return { n, w, h: r() < up ? one(HAT.slice(0, 4 + d)) : '', s: r() < up * .8 ? one(SKIN) : '', pala: PALA[Math.min(5, Math.floor(r() * (2 + d * .75)))], e: d ? TRA[1 + Math.floor(r() * d)] : '', d: r() < .25 + up ? one(DAN) : '', cup: c, lv: Math.min(10, 1 + Math.floor(r() * 3 + d * 1.1)), bot: 1 };
}
/** n rivales distintos con unos trofeos parecidos a cup: kinds fija los animales, skip los que no pueden salir y no los nombres ya usados.
    Cuanto más arriba, mejor vestidos. */
export function rivales(n, { cup = 0, no = [], kinds = [], skip = [], r = Math.random } = {}) {
  const used = new Set(no), ks = [...skip, ...kinds], one = (l) => l[Math.floor(r() * l.length)], out = []; for (let i = 0; i < n; i++) {
    let k = kinds[i]; if (!k) { const l = CAST.map((c) => c.id).filter((q) => !ks.includes(q)); k = one(l.length ? l : CAST.map((c) => c.id)); ks.push(k); } let nm = one(NICKS); for (let j = 0; used.has(nm) && j < 200; j++) nm = one(NICKS); used.add(nm);
    out.push(vestir(nm, k, cup, r));
  } return out;
}
/** Rivales de la Liga que ya conoces: g, los partidos que les has ganado y los que te han ganado; u, 1 si el último lo ganaste tú. */
const LISTA = 14;
export function conocidos(l) { return (Array.isArray(l) ? l : []).filter((c) => c && HAY.has(c.n) && CAST.some((k) => k.id === c.w) && Array.isArray(c.g)).slice(0, LISTA).map((c) => ({ ...c, cup: Math.max(0, c.cup | 0), lv: Math.max(1, Math.min(10, c.lv | 0)), g: [Math.max(0, c.g[0] | 0), Math.max(0, c.g[1] | 0)], u: c.u ? 1 : 0, dt: Math.max(-60, Math.min(60, c.dt | 0)), bot: 1 })); }
/** Apunta el partido con cada rival. Los últimos van delante. */
export function apuntaRival(l, foes, win) {
  const a = foes.map((c) => { const o = l.find((k) => k.n === c.n), g = o ? o.g.slice() : [0, 0]; g[win ? 0 : 1]++; return { ...c, g, u: win ? 1 : 0, dt: Math.max(-60, Math.min(60, ((o && o.dt) | 0) + (win ? -8 : 8))) }; }); return [...a, ...l.filter((k) => !a.some((c) => c.n === k.n))].slice(0, LISTA);
}
/** De vez en cuando vuelve alguien conocido: con más ganas quien perdió contra ti o quien te ganó hace poco. No repite a los del último partido, salvo que sea la revancha. */
export function vuelve(l, { cup = 0, skip = [], r = Math.random, p = .4 } = {}) {
  if (r() > p) return null; const q = l.filter((c, i) => !skip.includes(c.w) && Math.abs(c.cup - cup) < 260 && (i > 1 || !c.u)); if (!q.length) return null; return { ...q[Math.floor(r() ** 1.6 * q.length)] };
}
