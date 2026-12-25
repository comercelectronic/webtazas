/* Rivales del ordenador con nombre, ropa, pala y baile propios, para que cada partido sea contra alguien. Sin dibujo.
   En la sala en línea se dice siempre qué sitios lleva el ordenador (bot: 1). */
import { CAST } from './sim.mjs';
import { divOf } from './liga.mjs';
export const NICKS = ['Kiko07', 'laura.pdl', 'NachoGG', 'Vega', 'izan_10', 'Leo.smash', 'ona_bcn', 'PauPadel', 'Nerea.x', 'Hugo77', 'Yago', 'martina_', 'Unax', 'noa.k', 'iker.sz', 'lucas.fr', 'emma_v', 'Theo', 'Mia22', 'Noah_7', 'Jonas', 'Finn', 'zoe.b', 'Luca', 'Sofi', 'max_99', 'Kai', 'Ella.m', 'omar10', 'Yuki', 'mateo.r', 'Bruna', 'enzo_jr', 'Rayan', 'lina.p', 'Tomi', 'Chloe', 'Biel', 'Jana', 'Roc_13', 'Aina', 'Nil', 'Carla', 'dani_g', 'Saul', 'irene.t', 'Gael', 'Abril', 'Alex_08', 'Lola', 'marco.v', 'Ines', 'Dylan', 'jade_x', 'Oscar', 'Teo', 'Ruben_4', 'nico.w', 'Elsa', 'Samu'];
const HAT = ['gorra', 'gorra', 'gorro', 'banda', 'banda', 'cascos', 'gafas', 'vikingo', 'aureola', 'corona'], SKIN = ['sombra', 'toxico', 'hielo', 'lava', 'neon'], PALA = ['carbono', 'rayo', 'volcan', 'calavera', 'galaxia', 'oro'], DAN = ['vaiven', 'aleteo', 'disco', 'robot', 'ondas', 'peonza', 'estrella'], TRA = ['', 'acido', 'hielo', 'lava', 'glitch', 'arcoiris', 'vacio'];
/** n rivales distintos con unos trofeos parecidos a cup: kinds fija los animales, skip los que no pueden salir y no los nombres ya usados.
    Cuanto más arriba, mejor vestidos. */
export function rivales(n, { cup = 0, no = [], kinds = [], skip = [], r = Math.random } = {}) {
  const used = new Set(no), ks = [...skip, ...kinds], one = (l) => l[Math.floor(r() * l.length)], out = []; for (let i = 0; i < n; i++) {
    let k = kinds[i]; if (!k) { const l = CAST.map((c) => c.id).filter((q) => !ks.includes(q)); k = one(l.length ? l : CAST.map((c) => c.id)); ks.push(k); } let nm = one(NICKS); for (let j = 0; used.has(nm) && j < 200; j++) nm = one(NICKS); used.add(nm);
    const c = Math.max(0, Math.round(cup + (r() - .5) * 90 + (cup < 60 ? 20 : 0))), d = divOf(c), up = .2 + d * .11; out.push({ n: nm, w: k, h: r() < up ? one(HAT.slice(0, 4 + d)) : '', s: r() < up * .8 ? one(SKIN) : '', pala: PALA[Math.min(5, Math.floor(r() * (2 + d * .75)))], e: d ? TRA[1 + Math.floor(r() * d)] : '', d: r() < .25 + up ? one(DAN) : '', cup: c, lv: Math.min(10, 1 + Math.floor(r() * 3 + d * 1.1)), bot: 1 });
  } return out;
}
