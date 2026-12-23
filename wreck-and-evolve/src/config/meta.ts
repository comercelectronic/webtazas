import type { Cosmetics } from '../graphics/vehicles';
import type { SaveData, Totals } from '../save/save';

export interface Item { id: string; cost: number; color?: number }
/** Cosmetics cost rubber ducks. Every one of them can be earned by playing. */
export const STYLE: Record<keyof Cosmetics, Item[]> = {
  paint: [{ id: 'stock', cost: 0 }, { id: 'red', cost: 2, color: 0xf23b4b }, { id: 'orange', cost: 2, color: 0xff8a1f }, { id: 'yellow', cost: 2, color: 0xffd21f }, { id: 'lime', cost: 3, color: 0x8ae63c }, { id: 'teal', cost: 3, color: 0x1fc7b6 }, { id: 'blue', cost: 3, color: 0x2f8dff }, { id: 'purple', cost: 4, color: 0x8a3ffc }, { id: 'pink', cost: 4, color: 0xff7ac0 }, { id: 'white', cost: 5, color: 0xf6f4ff }, { id: 'night', cost: 6, color: 0x3a2f5c }, { id: 'gold', cost: 15, color: 0xffb800 }],
  wheels: [{ id: 'stock', cost: 0 }, { id: 'donut', cost: 6 }, { id: 'pizza', cost: 8 }, { id: 'neon', cost: 12 }, { id: 'square', cost: 15 }],
  topper: [{ id: 'none', cost: 0 }, { id: 'cone', cost: 3 }, { id: 'egg', cost: 5 }, { id: 'propeller', cost: 7 }, { id: 'duck', cost: 9 }, { id: 'gnome', cost: 10 }, { id: 'crown', cost: 18 }, { id: 'goldgnome', cost: 30 }],
  spoiler: [{ id: 'none', cost: 0 }, { id: 'sport', cost: 4 }, { id: 'ironing', cost: 7 }, { id: 'wings', cost: 12 }],
  sticker: [{ id: 'none', cost: 0 }, { id: 'moustache', cost: 4 }, { id: 'lips', cost: 5 }, { id: 'bolt', cost: 6 }],
  trail: [{ id: 'none', cost: 0 }, { id: 'sun', cost: 4 }, { id: 'candy', cost: 6 }, { id: 'slime', cost: 6 }, { id: 'neon', cost: 10 }, { id: 'rainbow', cost: 14 }],
  fx: [{ id: 'none', cost: 0 }, { id: 'confetti', cost: 6 }, { id: 'hearts', cost: 9 }, { id: 'toast', cost: 12 }, { id: 'ducks', cost: 16 }],
};
export const paintOf = (c: Cosmetics): number | null => STYLE.paint.find((x) => x.id === c.paint)?.color ?? null;

export interface Trophy { id: string; en: [string, string]; es: [string, string]; ducks: number; v: (s: SaveData) => number; n: number }
const tot = (k: keyof Totals) => (s: SaveData): number => s.totals[k];
const tp = (id: string, n: number, ducks: number, v: Trophy['v'], en: [string, string], es: [string, string]): Trophy => ({ id, n, ducks, v, en, es });
export const TROPHIES: Trophy[] = [
  tp('first', 1, 1, tot('smashed'), ['It was like that already', 'Smash one thing'], ['Ya estaba así', 'Rompe una cosa']),
  tp('s500', 500, 2, tot('smashed'), ['Mild inconvenience', 'Smash 500 things'], ['Leve molestia', 'Rompe 500 cosas']),
  tp('s5k', 5000, 5, tot('smashed'), ['Natural disaster', 'Smash 5,000 things'], ['Desastre natural', 'Rompe 5000 cosas']),
  tp('s25k', 25000, 12, tot('smashed'), ['Geological era', 'Smash 25,000 things'], ['Era geológica', 'Rompe 25 000 cosas']),
  tp('c20', 20, 2, tot('bestCombo'), ['On a roll', 'Combo 20'], ['En racha', 'Combo 20']),
  tp('c100', 100, 5, tot('bestCombo'), ['Please stop', 'Combo 100'], ['Para, por favor', 'Combo 100']),
  tp('c300', 300, 10, tot('bestCombo'), ['We asked nicely', 'Combo 300'], ['Te lo pedimos bien', 'Combo 300']),
  tp('e25', 25, 2, tot('enemies'), ['Warranty void', 'Wreck 25 cleaners'], ['Sin garantía', 'Destroza 25 limpiadores']),
  tp('e300', 300, 8, tot('enemies'), ['Appliance of science', 'Wreck 300 cleaners'], ['Plan renove', 'Destroza 300 limpiadores']),
  tp('b1', 1, 2, tot('bosses'), ['Bagless', 'Defeat a boss'], ['Sin bolsa', 'Derrota a un jefe']),
  tp('b10', 10, 8, tot('bosses'), ['Restructuring', 'Defeat 10 bosses'], ['Reestructuración', 'Derrota a 10 jefes']),
  tp('g5', 5, 2, tot('sells'), ['Goat of all time', 'Feed the goat 5 times'], ['Más cabra que nadie', 'Alimenta a la cabra 5 veces']),
  tp('g60', 60, 6, tot('sells'), ['Balanced diet', 'Feed the goat 60 times'], ['Dieta equilibrada', 'Alimenta a la cabra 60 veces']),
  tp('n3', 3, 3, tot('secrets'), ['Gnome sweet gnome', 'Find 3 golden gnomes'], ['Gnomo dulce gnomo', 'Encuentra 3 gnomos de oro']),
  tp('n30', 30, 15, (s) => s.secrets.reduce((a, b) => a + (b & 1) + ((b >> 1) & 1) + ((b >> 2) & 1), 0), ['Full garden', 'Find all 30 golden gnomes'], ['Jardín completo', 'Encuentra los 30 gnomos de oro']),
  tp('a120', 120, 3, tot('airtime'), ['Frequent flyer', '120 seconds airborne'], ['Viajero frecuente', '120 segundos en el aire']),
  tp('t50', 50, 4, tot('tier4'), ['Real estate', 'Smash 50 huge things'], ['Sector inmobiliario', 'Rompe 50 cosas enormes']),
  tp('l8', 8, 2, (s) => s.prof.level, ['Gym membership', 'Reach level 8'], ['Cuota del gimnasio', 'Llega al nivel 8']),
  tp('l30', 30, 5, (s) => s.prof.level, ['Something fishy', 'Reach level 30'], ['Aquí huele a pescado', 'Llega al nivel 30']),
  tp('l100', 100, 20, (s) => s.prof.level, ['Planetary', 'Reach level 100'], ['Planetario', 'Llega al nivel 100']),
  tp('d10', 10, 2, tot('deaths'), ['Learning experience', 'Get wrecked 10 times'], ['Aprendizaje', 'Acaba destrozado 10 veces']),
  tp('w5', 5, 6, (s) => s.cleared.filter(Boolean).length, ['Halfway to nothing', 'Wreck 5 worlds'], ['A medio camino de la nada', 'Destroza 5 mundos']),
  tp('w10', 10, 20, (s) => s.cleared.filter(Boolean).length, ['Ministry of Rubble', 'Wreck all 10 worlds'], ['Ministerio del Escombro', 'Destroza los 10 mundos']),
  tp('p1', 1, 10, (s) => s.prof.prestige, ['Learned nothing', 'Start over once'], ['No he aprendido nada', 'Empieza de nuevo una vez']),
];
