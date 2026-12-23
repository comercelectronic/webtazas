import scans from '../assets/scans.json';
/**
 * Destructible catalogue: physics data and looks in one place.
 * Most things are photographed objects (src/assets/scans.json). What nobody could scan, such as a
 * street of houses, is a flat list of primitives dressed in photographed surfaces.
 */
export type Surf = 'plaster' | 'oak' | 'darkwood' | 'plank' | 'greenmetal' | 'bluemetal' | 'rust' | 'corrugated' | 'brick' | 'brownbrick' | 'concrete' | 'clayroof' | 'linen' | 'leather' | 'facade' | 'sandstone' | 'marble' | 'snow' | 'bark' | 'rock' | 'slate' | 'thatch' | 'plate' | 'container'
  | 'glass' | 'window' | 'paint' | 'chrome' | 'rubber' | 'lamp' | 'ice' | 'flat';
type V3 = [number, number, number];
/** m: surface. i: takes the colour of its instance. */
export interface Part { k: 'b' | 'c' | 's' | 't' | 'p' | 'l'; c: number; s: V3; p: V3; r?: V3; n?: number; m?: Surf; i?: boolean; q?: [number, number][] }

/** box(color, w,h,d, x,y,z, rot) */
export const b = (c: number, w: number, h: number, d: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): Part => ({ k: 'b', c, s: [w, h, d], p: [x, y, z], r: [rx, ry, rz] });
/** cylinder(color, rTop, rBottom, h, x,y,z, rot, sides) */
export const c = (col: number, rt: number, rb: number, h: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, n = 10): Part => ({ k: 'c', c: col, s: [rt, rb, h], p: [x, y, z], r: [rx, ry, rz], n });
/** ellipsoid(color, rx,ry,rz, x,y,z) */
export const s = (col: number, x1: number, y1: number, z1: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): Part => ({ k: 's', c: col, s: [x1, y1, z1], p: [x, y, z], r: [rx, ry, rz] });
/** torus(color, R, r, arc, x,y,z, rot) */
export const t = (col: number, R: number, r: number, arc = 6.2832, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): Part => ({ k: 't', c: col, s: [R, r, arc], p: [x, y, z], r: [rx, ry, rz] });
/** gable prism, ridge along x (color, w,h,d, x, base y, z) */
export const prism = (c: number, w: number, h: number, d: number, x = 0, y = 0, z = 0): Part => ({ k: 'p', c, s: [w, h, d], p: [x, y, z], r: [0, 0, 0] });
/** turned shape: outline [radius, y][], stretched by sx, sz */
export const turned = (c: number, q: [number, number][], sx = 1, sz = 1, x = 0, y = 0, z = 0): Part => ({ k: 'l', c, s: [sx, 1, sz], p: [x, y, z], r: [0, 0, 0], q });
/** Dress parts in a surface. White keeps the photographed colour, anything else repaints it. */
export const on = (m: Surf, ...parts: Part[]): Part[] => parts.map((p) => ({ ...p, m }));
export const inst = (parts: Part[]): Part[] => parts.map((p) => ({ ...p, i: true }));

export type Mat = 'wood' | 'metal' | 'glass' | 'plastic' | 'stone' | 'squeak' | 'soft' | 'paper' | 'ice' | 'plant';
/** punt: flies away whole. shatter: bursts. collapse: sinks in dust. topple: falls on the neighbours. boom: explodes. */
export type Kind = 'punt' | 'shatter' | 'collapse' | 'topple' | 'boom';
export type CarKind = 'taxi' | 'van' | 'bus' | 'sport' | 'racer';
export type Plant = 'tree' | 'pine' | 'palm' | 'hedge';

export interface ObjDef {
  id: string; tier: number; mat: Mat; kind: Kind;
  hx: number; hz: number; h: number;
  mob?: number; // wandering speed
  voice?: 'moo' | 'quack' | 'honk' | 'scream';
  en: string; es: string;
  /** Exactly one of these says what it looks like. */
  scan?: string; parts: Part[]; car?: CarKind; plant?: Plant;
}

const W = 0xffffff, K = 0x17181a, R = 0xb0241c;
const S = scans as unknown as Record<string, { w: number; d: number }>;
const o = (id: string, tier: number, mat: Mat, kind: Kind, dims: V3, en: string, es: string, parts: Part[], x: Partial<ObjDef> = {}): ObjDef => ({ id, tier, mat, kind, hx: dims[0], hz: dims[1], h: dims[2], en, es, parts, ...x });
/** A photographed thing, h units tall. Its footprint is whatever it was in real life. */
const ph = (id: string, tier: number, mat: Mat, kind: Kind, h: number, en: string, es: string, x: Partial<ObjDef> = {}): ObjDef => o(id, tier, mat, kind, [+(S[id].w * h * 0.47).toFixed(2), +(S[id].d * h * 0.47).toFixed(2), h], en, es, [], { scan: id, ...x });

const span = (n: number, w: number): number[] => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * w);
/** Sash window with frame, sill and lintel, facing +z. */
const sash = (x: number, y: number, z: number, w: number, h: number, f = 1): Part[] => [...on('window', b(W, w, h, 0.1, x, y, z)), ...on('paint', b(0xe8e4da, w + 0.16, 0.09, 0.2, x, y + h / 2, z), b(0xe8e4da, 0.09, h, 0.2, x - w / 2, y, z), b(0xe8e4da, 0.09, h, 0.2, x + w / 2, y, z), b(0xe8e4da, w, 0.06, 0.16, x, y, z), b(0xe8e4da, 0.05, h, 0.15, x, y, z)), ...on('concrete', b(0xc8c4bc, w + 0.4, 0.13, 0.36, x, y - h / 2 - 0.06, z + 0.04 * f), b(0xc8c4bc, w + 0.3, 0.2, 0.2, x, y + h / 2 + 0.14, z))];
const back = (ps: Part[]): Part[] => ps.map((p) => ({ ...p, p: [p.p[0], p.p[1], -p.p[2]] as V3 }));
const side = (ps: Part[], sg: number): Part[] => ps.map((p) => ({ ...p, s: [p.s[2], p.s[1], p.s[0]] as V3, p: [sg * p.p[2], p.p[1], p.p[0]] as V3 }));
/** Glass block behind a grid of piers and slabs: every window ends up properly recessed. */
const tower = (hx: number, hz: number, h: number, floor: number, m: Surf, col: number, bays: number, base = 0): Part[] => {
  const n = Math.round((h - base) / floor), f = (h - base) / n;
  return [...on('window', b(W, hx * 2 - 0.34, h - 0.2, hz * 2 - 0.34, 0, h / 2)), ...inst(on(m, ...Array.from({ length: n + 1 }, (_, i) => b(col, hx * 2, i && i < n ? f * 0.3 : f * 0.42, hz * 2, 0, base + i * f)), ...span(bays + 1, (hx * 2 - 0.4) / bays).map((x) => b(col, 0.4, h, hz * 2 + 0.08, x, h / 2)), ...span(bays + 1, (hz * 2 - 0.4) / bays).map((z) => b(col, hx * 2 + 0.08, h, 0.4, 0, h / 2, z)))),
    ...on('concrete', b(0xb8b4ac, hx * 2 + 0.3, 0.5, hz * 2 + 0.3, 0, h + 0.1), b(0x8a8780, hx * 0.7, 1.3, hz * 0.8, hx * 0.2, h + 0.8, 0)), ...on('plate', b(W, 0.9, 0.7, 0.9, -hx * 0.45, h + 0.6, hz * 0.3), c(0xb0b0b0, 0.05, 0.05, 3, -hx * 0.5, h + 1.6, -hz * 0.5))];
};
const posts = (h: number, x: number, r = 0.14): Part[] => on('rust', c(W, r, r, h, -x, h / 2), c(W, r, r, h, x, h / 2));

export const OBJECTS: ObjDef[] = [
  // ───────────── 1 Bedroom
  ph('block', 0, 'soft', 'punt', 1.3, 'Baseball', 'Pelota de béisbol'),
  ph('crayon', 0, 'glass', 'shatter', 1.9, 'Bright idea', 'Idea brillante'),
  ph('duckling', 0, 'squeak', 'punt', 1.6, 'Rubber duck', 'Patito de goma', { voice: 'quack' }),
  ph('sock', 0, 'soft', 'punt', 1.7, 'Boots going nowhere', 'Botas sin destino'),
  o('domino', 1, 'plastic', 'topple', [0.7, 0.24, 2.6], 'Domino', 'Dominó', [...on('marble', b(0xf4efe2, 1.4, 2.6, 0.44, 0, 1.3)), ...on('flat', b(K, 1.2, 0.05, 0.47, 0, 1.3), ...[-0.35, 0.35].flatMap((x) => [0.5, 0.95, 1.75, 2.2].map((y) => c(K, 0.13, 0.13, 0.47, x, y, 0, 1.5708))), c(K, 0.13, 0.13, 0.47, 0, 0.72, 0, 1.5708))]),
  ph('mug', 1, 'stone', 'shatter', 1.8, 'Grandma\'s good jug', 'La jarra buena de la abuela'),
  ph('robot', 1, 'metal', 'shatter', 2.7, 'Monday alarm clock', 'Despertador de lunes'),
  ph('books', 2, 'paper', 'collapse', 2.6, 'Unread encyclopedia', 'Enciclopedia sin leer'),
  ph('piggy', 2, 'wood', 'shatter', 2.6, 'Savings account', 'Cuenta de ahorros'),
  ph('lamp', 2, 'metal', 'topple', 6, 'Dramatic lamp', 'Lámpara dramática'),
  ph('chair', 3, 'wood', 'shatter', 7.4, 'Judgmental chair', 'Silla que te juzga'),
  ph('dollhouse', 3, 'glass', 'collapse', 5, 'TV (nothing on)', 'Tele (no echan nada)'),
  ph('nightstand', 4, 'wood', 'collapse', 7.6, 'One-night stand', 'Mesita de una noche'),
  ph('wardrobe', 5, 'wood', 'topple', 16, 'Wardrobe (no lion inside)', 'Armario (sin león)'),
  // ───────────── 2 Backyard
  ph('gnome', 0, 'stone', 'punt', 2.2, 'Garden gnome', 'Gnomo de jardín', { voice: 'scream' }),
  ph('flamingo', 0, 'soft', 'punt', 1.5, 'Retired football', 'Balón jubilado'),
  ph('pot', 0, 'stone', 'shatter', 2, 'Emotional support plant', 'Planta de apoyo emocional'),
  ph('chicken', 0, 'soft', 'punt', 0.8, 'Free-range croissant', 'Cruasán de corral', { mob: 5, voice: 'quack' }),
  ph('wateringcan', 1, 'metal', 'shatter', 1.8, 'Watering can', 'Regadera'),
  ph('birdhouse', 1, 'wood', 'shatter', 2.8, 'Bucket list', 'Cubo de tareas pendientes'),
  ph('bbq', 1, 'metal', 'boom', 2.6, 'Nervous gas bottle', 'Bombona nerviosa'),
  ph('lawnchair', 2, 'plastic', 'shatter', 3.4, 'The only chair on Earth', 'La silla de todos los bares'),
  ph('pumpkin', 2, 'wood', 'shatter', 3, 'Barrel of good decisions', 'Barril de buenas decisiones'),
  o('tree', 3, 'plant', 'topple', [1.3, 1.3, 9.5], 'Tree with opinions', 'Árbol con opiniones', on('bark', c(W, 0.24, 0.46, 5, 0, 2.5, 0, 0, 0, 0, 9), c(W, 0.1, 0.2, 3, 0.7, 5, 0.2, 0.15, 0, -0.55, 7), c(W, 0.1, 0.2, 3, -0.6, 5.2, -0.3, -0.2, 0, 0.5, 7), c(W, 0.08, 0.2, 3.2, 0, 5.8, 0.5, 0.35, 0, 0, 7)), { plant: 'tree' }),
  ph('doghouse', 3, 'wood', 'collapse', 1.5, 'Picnic table (reserved)', 'Mesa de pícnic (reservada)', { hx: 2.1, hz: 2.8 }),
  o('shed', 4, 'wood', 'collapse', [3.4, 2.8, 7.2], 'Shed of secrets', 'Cobertizo de los secretos', [...on('plank', b(W, 6.4, 4.6, 5.2, 0, 2.5), { ...prism(W, 6.4, 2.2, 5.2, 0, 4.8), m: 'plank' }), ...on('concrete', b(W, 6.8, 0.3, 5.6, 0, 0.15)), ...on('darkwood', b(W, 1.9, 3.5, 0.16, -1.2, 2, 2.64), b(W, 2.1, 0.16, 0.24, -1.2, 3.85, 2.66), b(W, 0.14, 3.6, 0.24, -2.24, 2.05, 2.66), b(W, 0.14, 3.6, 0.24, -0.16, 2.05, 2.66), ...[-3.2, 3.2].flatMap((x) => [b(W, 0.2, 4.7, 0.2, x, 2.4, 2.6), b(W, 0.2, 4.7, 0.2, x, 2.4, -2.6)])), ...on('chrome', s(0xc8b070, 0.09, 0.09, 0.09, -0.5, 2, 2.8)), ...sash(1.7, 2.7, 2.66, 1.4, 1.2), ...on('slate', b(W, 7.2, 0.18, 3.75, 0, 5.95, 1.5, 0.7), b(W, 7.2, 0.18, 3.75, 0, 5.95, -1.5, -0.7))]),
  o('greenhouse', 5, 'glass', 'collapse', [5, 7, 9.5], 'Smug greenhouse', 'Invernadero presumido', [...on('glass', b(0xa8c0b8, 9.4, 5.6, 13.4, 0, 3), { ...prism(0xa8c0b8, 13.4, 3.2, 9.4, 0, 5.8), r: [0, 1.5708, 0] }), ...on('brick', b(W, 9.8, 1.2, 13.8, 0, 0.6)), ...on('paint', ...span(6, 2.66).flatMap((z) => [b(0xe4e8e4, 9.7, 0.14, 0.14, 0, 5.8, z), b(0xe4e8e4, 0.14, 5.6, 0.14, -4.75, 3, z), b(0xe4e8e4, 0.14, 5.6, 0.14, 4.75, 3, z), b(0xe4e8e4, 0.14, 5.75, 0.14, -2.4, 7.4, z, 0, 0, -0.972), b(0xe4e8e4, 0.14, 5.75, 0.14, 2.4, 7.4, z, 0, 0, 0.972)]), ...[-4.75, -1.6, 1.6, 4.75].flatMap((x) => [b(0xe4e8e4, 0.14, 5.6, 0.14, x, 3, 6.75), b(0xe4e8e4, 0.14, 5.6, 0.14, x, 3, -6.75)]), b(0xe4e8e4, 0.2, 0.2, 13.8, 0, 9.05), ...[-4.75, 4.75].flatMap((x) => [b(0xe4e8e4, 0.16, 0.16, 13.6, x, 5.8), b(0xe4e8e4, 0.1, 0.1, 13.6, x, 3.4)])), ...on('darkwood', b(W, 7.6, 1.1, 1.4, 0, 1.5, 3), b(W, 7.6, 1.1, 1.4, 0, 1.5, -3))]),
  // ───────────── 3 Suburbs
  ph('cone', 0, 'plastic', 'punt', 2, 'Slippery when wrecked', 'Resbala si lo rompes'),
  ph('mailbox', 0, 'metal', 'punt', 2.2, 'Box that hums', 'Caja que zumba'),
  ph('trash', 0, 'metal', 'punt', 1.9, 'Trash can', 'Cubo de basura'),
  ph('hydrant', 1, 'metal', 'punt', 2.1, 'Hydrant', 'Hidrante'),
  ph('cow', 1, 'soft', 'punt', 2.4, 'Rest of cow missing', 'Falta el resto de la vaca', { mob: 4, voice: 'moo' }),
  o('hedge', 1, 'plant', 'shatter', [1.6, 0.7, 1.8], 'Passive-aggressive hedge', 'Seto pasivo-agresivo', on('bark', b(0x3a3a20, 2.7, 1.3, 0.9, 0, 0.7)), { plant: 'hedge' }),
  ph('streetlamp', 2, 'metal', 'topple', 9, 'Streetlamp', 'Farola', { hx: 0.45, hz: 0.45 }),
  ph('car', 2, 'metal', 'shatter', 1.75, 'Car in pyjamas', 'Coche en pijama', { mob: 8, voice: 'honk' }),
  o('icecream', 3, 'metal', 'shatter', [1.35, 3, 3.6], 'Van with free candy', 'Furgoneta de caramelos gratis', [], { car: 'van', mob: 6, voice: 'honk' }),
  o('house', 4, 'stone', 'collapse', [4.3, 3.7, 8.6], 'House (mortgaged)', 'Casa (hipotecada)', [...inst(on('brick', b(W, 8, 5.4, 6.8, 0, 2.9), { ...prism(W, 8, 3, 6.8, 0, 5.6), m: 'brick' as Surf })), ...on('concrete', b(W, 8.4, 0.5, 7.2, 0, 0.25), b(W, 2.4, 0.3, 1.2, 0, 0.35, 3.9)), ...on('slate', b(W, 8.8, 0.2, 4.9, 0, 7.05, 1.86, 0.725), b(W, 8.8, 0.2, 4.9, 0, 7.05, -1.86, -0.725)), ...on('paint', b(0xe8e4da, 8.9, 0.26, 0.2, 0, 5.42, 3.78), b(0xe8e4da, 8.9, 0.26, 0.2, 0, 5.42, -3.78), b(0x24402e, 1.3, 2.7, 0.16, 0, 1.75, 3.44), b(0xe8e4da, 1.6, 0.16, 0.26, 0, 3.16, 3.46), b(0xe8e4da, 0.14, 2.8, 0.26, -0.75, 1.75, 3.46), b(0xe8e4da, 0.14, 2.8, 0.26, 0.75, 1.75, 3.46), b(0xe8e4da, 2.6, 0.18, 1.4, 0, 3.4, 4)), ...on('chrome', s(0xd0b060, 0.08, 0.08, 0.08, 0.46, 1.7, 3.58)), ...sash(-2.5, 1.9, 3.44, 1.4, 1.5), ...sash(2.5, 1.9, 3.44, 1.4, 1.5), ...[-2.5, 0, 2.5].flatMap((x) => [...sash(x, 4.35, 3.44, 1.2, 1.3), ...back(sash(x, 4.35, 3.44, 1.2, 1.3)), ...back(sash(x, 1.9, 3.44, 1.2, 1.4))]), ...[-1, 1].flatMap((k) => side([...sash(-1.6, 1.9, 4.04, 1.2, 1.4), ...sash(1.6, 1.9, 4.04, 1.2, 1.4), ...sash(0, 4.6, 4.04, 1.2, 1.3)], k)), ...on('brownbrick', b(W, 1, 3, 1, 2.6, 8, -1.2)), ...on('clayroof', c(W, 0.2, 0.25, 0.6, 2.4, 9.7, -1.2), c(W, 0.2, 0.25, 0.6, 2.85, 9.7, -1.2))]),
  ph('watertower', 5, 'metal', 'topple', 18, 'Stove with ambition', 'Estufa con ambición'),
  // ───────────── 4 Downtown
  ph('meter', 0, 'metal', 'punt', 1.9, 'Somebody else\'s problem', 'Problema de otro'),
  ph('pigeon', 0, 'soft', 'punt', 0.75, 'Rat (management)', 'Rata (dirección)', { mob: 5, voice: 'quack', hx: 0.5, hz: 1.2 }),
  ph('phonebooth', 1, 'metal', 'topple', 3.4, 'Phone, but attached', 'Teléfono, pero atado'),
  ph('newsstand', 1, 'metal', 'shatter', 2.6, 'Economy, collapsing', 'La economía, hundiéndose'),
  o('taxi', 1, 'metal', 'shatter', [1.1, 2.5, 1.9], 'Taxi', 'Taxi', [], { car: 'taxi', mob: 10, voice: 'honk' }),
  ph('hotdog', 2, 'plastic', 'shatter', 2.8, 'Boombox', 'Radiocasete'),
  o('bus', 2, 'metal', 'shatter', [1.5, 5, 3.6], 'Bus that never comes', 'El bus que nunca llega', [], { car: 'bus', mob: 7, voice: 'honk' }),
  o('billboard', 2, 'metal', 'topple', [3.2, 0.5, 7.4], 'Billboard (“Buy billboards”)', 'Valla («Compre vallas»)', [...posts(4.4, 2), ...on('rust', b(W, 6.4, 3.4, 0.3, 0, 5.6), b(W, 6.6, 0.12, 0.9, 0, 3.8, 0.3)), ...on('paint', b(0xd8d4c8, 6, 3, 0.36, 0, 5.6), b(0xa8281e, 6, 0.9, 0.38, 0, 4.5)), ...on('flat', b(K, 4.6, 0.42, 0.4, 0, 6.4), b(K, 3.4, 0.42, 0.4, 0, 5.7), b(0xe8e4da, 2.6, 0.3, 0.42, 0, 4.5))]),
  ph('donutshop', 3, 'soft', 'collapse', 2.6, 'Cake (load-bearing)', 'Tarta de carga'),
  o('office', 4, 'stone', 'topple', [3.6, 3.6, 13], 'Office (Monday inside)', 'Oficina (dentro es lunes)', [...tower(3.6, 3.6, 13, 1.7, 'brownbrick', W, 4, 1), ...on('concrete', b(W, 7.6, 1, 7.6, 0, 0.5)), ...on('paint', b(0x1c2a24, 3, 0.5, 0.5, 0, 2.5, 3.7))]),
  o('skyscraper', 5, 'glass', 'topple', [5.5, 5.5, 34], 'Skyscraper with vertigo', 'Rascacielos con vértigo', [...tower(5.4, 5.4, 34, 1.9, 'plate', 0xb8bcc0, 7), ...on('marble', b(W, 11.6, 1.2, 11.6, 0, 0.6))]),
  // ───────────── 5 Industrial
  ph('crate', 0, 'wood', 'shatter', 1.2, 'Crate of smaller crates', 'Caja de cajas'),
  ph('barrel', 0, 'metal', 'boom', 2, 'Barrel labelled “fine”', 'Barril «no pasa nada»'),
  ph('pallet', 0, 'paper', 'punt', 0.65, 'Bag of heavy nothing', 'Saco de nada pesada'),
  ph('forklift', 1, 'metal', 'shatter', 2, 'Generator on the run', 'Generador a la fuga', { mob: 7, voice: 'honk' }),
  ph('pipes', 1, 'plastic', 'punt', 2.6, 'Tyre (tired)', 'Neumático cansado'),
  o('container', 2, 'metal', 'collapse', [1.7, 3.8, 3.5], 'Container of regrets', 'Contenedor de arrepentimientos', [...inst(on('container', b(0xffffff, 3.2, 3.2, 7.4, 0, 1.75))), ...on('rust', ...[-1.62, 1.62].flatMap((x) => [b(W, 0.16, 0.2, 7.6, x, 0.2), b(W, 0.16, 0.2, 7.6, x, 3.36), b(W, 0.2, 3.3, 0.2, x, 1.75, 3.7), b(W, 0.2, 3.3, 0.2, x, 1.75, -3.7)]), b(W, 3.3, 0.2, 0.2, 0, 3.36, 3.7), b(W, 3.3, 0.2, 0.2, 0, 0.2, 3.7)), ...on('chrome', ...[-0.9, -0.3, 0.3, 0.9].map((x) => c(0xa8aab0, 0.04, 0.04, 3, x, 1.75, 3.78)))]),
  o('silo', 3, 'metal', 'boom', [2.2, 2.2, 9.6], 'Silo of glitter', 'Silo de purpurina', [...on('corrugated', c(0xd0d4d8, 2.1, 2.1, 7, 0, 4.6, 0, 0, 0, 0, 28)), ...on('plate', c(W, 0.3, 2.2, 1.4, 0, 8.8, 0, 0, 0, 0, 28), c(W, 2.1, 0.8, 1, 0, 0.7, 0, 0, 0, 0, 28)), ...on('rust', ...[0, 1.57, 3.14, 4.71].map((a) => c(W, 0.1, 0.1, 9.2, Math.sin(a) * 2.2, 4.6, Math.cos(a) * 2.2)), ...Array.from({ length: 12 }, (_, i) => b(W, 0.6, 0.05, 0.05, 0, 0.8 + i * 0.7, 2.3)))]),
  ph('crane', 3, 'metal', 'topple', 12, 'Drill, comma, big', 'Taladro, pero grande'),
  o('chimney', 4, 'stone', 'topple', [2, 2, 17], 'Chain-smoking chimney', 'Chimenea fumadora', [...on('brick', c(W, 1.25, 1.9, 16, 0, 8.2, 0, 0, 0, 0, 24)), ...on('concrete', c(W, 1.5, 1.4, 0.8, 0, 16.4, 0, 0, 0, 0, 24), b(W, 4.4, 1, 4.4, 0, 0.5)), ...on('rust', ...[5, 9, 13].map((y) => c(W, 1.93 - y * 0.041, 1.93 - y * 0.041, 0.2, 0, y, 0, 0, 0, 0, 24)))]),
  o('factory', 5, 'stone', 'collapse', [8, 6, 14], 'Factory of factories', 'Fábrica de fábricas', [...on('brownbrick', b(W, 15.6, 8, 11.6, 0, 4)), ...[-5.2, 0, 5.2].flatMap((x) => on('corrugated', { ...prism(0x9aa0a4, 11.8, 2.6, 5.2, x, 8), r: [0, 1.5708, 0] as V3 })), ...on('window', ...[-5.2, 0, 5.2].flatMap((x) => [b(W, 3.4, 3.4, 11.8, x, 5)]), b(W, 15.8, 3, 7, 0, 5.2)), ...on('concrete', b(W, 16.2, 0.7, 12.2, 0, 0.35), b(W, 16, 0.5, 12, 0, 8)), ...on('rust', ...[-5.2, 0, 5.2].flatMap((x) => [b(W, 0.14, 3.4, 11.94, x, 5), b(W, 3.5, 0.14, 11.94, x, 5), b(W, 3.5, 0.14, 11.94, x, 5.9)]), b(W, 4, 3.4, 12, 0, 1.7)), ...on('brick', c(W, 0.9, 1.2, 8, 5.5, 11, -3, 0, 0, 0, 18))]),
  // ───────────── 6 Desert
  ph('cactus', 0, 'plant', 'punt', 2, 'Plant, hydrated once', 'Planta regada una vez'),
  ph('skull', 0, 'stone', 'shatter', 2, 'Yorick', 'Yorick'),
  ph('tumbleweed', 0, 'plant', 'punt', 1.3, 'Ambitious stick', 'Palo con ambición', { mob: 9 }),
  o('roadsign', 1, 'metal', 'topple', [1.1, 0.25, 3.6], '“Nothing, 200 km”', '«Nada, a 200 km»', [...posts(3.4, 0.7, 0.06), ...on('plate', b(W, 2.3, 1.3, 0.08, 0, 2.9)), ...on('paint', b(0x1c5a34, 2.2, 1.2, 0.12, 0, 2.9), b(0xe8e8e0, 1.6, 0.16, 0.14, 0, 3.15), b(0xe8e8e0, 1, 0.16, 0.14, -0.3, 2.7))]),
  ph('bigcactus', 1, 'plant', 'topple', 6.5, 'Tree that ran the numbers', 'Árbol que echó cuentas', { hx: 0.8, hz: 0.8 }),
  ph('rv', 2, 'metal', 'boom', 3, 'Trailer full of pressure', 'Remolque con mucha presión'),
  o('motelsign', 2, 'metal', 'topple', [1.6, 0.4, 7.5], '“No vacancy” sign', 'Letrero «completo»', [...posts(6.4, 1.1, 0.12), ...on('rust', b(W, 3.2, 2.6, 0.5, 0, 5.8)), ...on('paint', b(0x1d4a56, 3, 1.2, 0.56, 0, 6.4), b(0xd8ccb0, 3, 0.8, 0.56, 0, 5.1)), ...on('lamp', b(0xff5a30, 2.2, 0.12, 0.62, 0, 6.6), b(0xff5a30, 1.6, 0.12, 0.62, 0, 6.2), b(0xffd0a0, 2, 0.1, 0.62, 0, 5.1))]),
  ph('ufo', 3, 'metal', 'boom', 5, 'UFO (allegedly)', 'Ovni (presuntamente)'),
  ph('dino', 3, 'metal', 'collapse', 5.4, 'Shark, badly lost', 'Tiburón muy perdido'),
  ph('gasstation', 4, 'metal', 'boom', 9, 'Last gas for 200 km', 'La última gasolina en 200 km'),
  ph('bigtoaster', 5, 'metal', 'collapse', 9, 'World\'s largest microwave', 'El microondas más grande del mundo'),
  // ───────────── 7 Neon
  ph('holocone', 0, 'metal', 'boom', 2.1, 'Art supplies', 'Material artístico'),
  ph('robodog', 0, 'plastic', 'shatter', 1.4, 'Laptop, updating', 'Portátil actualizándose', { mob: 9, voice: 'quack' }),
  ph('noodles', 0, 'metal', 'punt', 1.5, 'Pot of leftovers', 'Olla con sobras'),
  ph('arcade', 1, 'glass', 'shatter', 2.6, 'Television', 'Televisor'),
  o('vending', 1, 'glass', 'shatter', [0.95, 0.75, 3.4], 'Vending machine (lonely)', 'Máquina expendedora (sola)', [...inst(on('plate', b(0xffffff, 1.9, 3.3, 1.4, 0, 1.75))), ...on('flat', b(K, 1.4, 2.2, 0.1, -0.15, 2.1, 0.7)), ...on('lamp', b(0xdff2ff, 1.8, 0.4, 0.1, 0, 3.15, 0.7)), ...[1.3, 1.8, 2.3, 2.8].flatMap((y, i) => on('paint', ...[-0.62, -0.38, -0.14, 0.1, 0.34].map((x, k) => c([0xc02a20, 0x2060b0, 0xe0a020, 0x3a8a3a, 0xe8e8e8][(i + k * 2) % 5], 0.085, 0.085, 0.32, x, y, 0.76)))), ...on('chrome', b(0xa0a4a8, 0.3, 0.5, 0.1, 0.75, 1.9, 0.72)), ...on('flat', b(K, 1.3, 0.35, 0.1, -0.1, 0.55, 0.7))]),
  o('hovercar', 2, 'metal', 'shatter', [1.15, 2.4, 1.8], 'Flying car (in traffic)', 'Coche volador (en atasco)', [], { car: 'sport', mob: 12, voice: 'honk' }),
  ph('speaker', 2, 'plastic', 'topple', 4.6, 'Cassette of whale noises', 'Casete con cantos de ballena'),
  ph('catsign', 3, 'stone', 'collapse', 7, 'Lucky cat, unlucky day', 'Gato de la suerte, mal día'),
  o('neontower', 4, 'glass', 'topple', [3, 3, 17], 'Tower of apps', 'Torre de apps', [...tower(3, 3, 17, 1.7, 'concrete', 0x6a6c72, 4), ...on('lamp', b(0xff3aa0, 0.14, 11, 0.5, 3.25, 9, 2.4), b(0x30d8ff, 1.6, 0.14, 0.14, 0, 15.4, 3.15), b(0x30d8ff, 0.14, 1.6, 0.14, -0.8, 14.6, 3.15), b(0x30d8ff, 0.14, 1.6, 0.14, 0.8, 14.6, 3.15), b(0xffb040, 4.4, 0.4, 0.12, 0, 2.3, 3.1))]),
  o('discoball', 5, 'glass', 'shatter', [6, 6, 17], 'Mandatory disco ball', 'Bola de discoteca obligatoria', [...on('ice', s(0xf4f8ff, 6, 6, 6, 0, 9.4)), ...on('chrome', c(W, 0.5, 0.5, 1.4, 0, 16), c(0x9a9ca4, 1.4, 3.4, 3.6, 0, 1.8, 0, 0, 0, 0, 24))]),
  // ───────────── 8 Frozen
  o('snowman', 0, 'ice', 'shatter', [0.8, 0.8, 2.9], 'Snowman on a break', 'Muñeco de nieve en su descanso', [...on('snow', s(W, 0.85, 0.75, 0.85, 0, 0.62), s(W, 0.62, 0.58, 0.62, 0, 1.62), s(W, 0.42, 0.42, 0.42, 0, 2.38)), ...on('bark', c(W, 0.03, 0.04, 1.2, -0.95, 1.9, 0, 0, 0, 0.95, 6), c(W, 0.03, 0.04, 1.2, 0.95, 1.9, 0, 0, 0, -0.95, 6)), ...on('flat', c(0xd06a1c, 0.01, 0.07, 0.5, 0, 2.38, 0.6, 1.5708), ...[[-0.14, 2.5, 0.38], [0.14, 2.5, 0.38], [0, 1.85, 0.58], [0, 1.55, 0.62]].map(([x, y, z]) => s(K, 0.05, 0.05, 0.05, x, y, z))), ...on('linen', t(R, 0.4, 0.1, 6.283, 0, 2.04, 0, 1.5708), b(R, 0.2, 0.7, 0.08, 0.25, 1.7, 0.6))]),
  ph('penguin', 0, 'soft', 'punt', 1.9, 'Life jacket (unsaved)', 'Chaleco sin salvar', { mob: 6, voice: 'quack', hz: 0.4 }),
  o('icecube', 0, 'ice', 'shatter', [0.75, 0.75, 1.5], 'Ice cube with no drink', 'Cubito sin copa', on('ice', b(0xc8e4f0, 1.45, 1.4, 1.45, 0, 0.72))),
  o('pine', 1, 'plant', 'topple', [0.8, 0.8, 7], 'Pine that gave up', 'Pino rendido', on('bark', c(W, 0.05, 0.24, 6.6, 0, 3.3, 0, 0, 0, 0, 8)), { plant: 'pine' }),
  ph('sled', 1, 'wood', 'shatter', 1.2, 'Box marked “spring”', 'Caja con «primavera»'),
  ph('fridge', 2, 'metal', 'topple', 3.4, 'Cold tools', 'Herramientas frías'),
  o('igloo', 2, 'ice', 'collapse', [2.3, 2.6, 2.6], 'Igloo with heating', 'Iglú con calefacción', [...on('snow', s(W, 2.4, 2.5, 2.4, 0, 0.1), c(W, 0.95, 0.95, 1.6, 0, 0.5, 2.6, 1.5708, 0, 0, 20)), ...on('flat', c(K, 0.66, 0.66, 1.64, 0, 0.45, 2.62, 1.5708, 0, 0, 20))]),
  ph('mammoth', 3, 'wood', 'shatter', 5.4, 'Mammoth, carved', 'Mamut tallado'),
  ph('icecastle', 4, 'wood', 'collapse', 13, 'Ship, parked', 'Barco aparcado'),
  ph('giantcone', 5, 'metal', 'topple', 21, 'Buoy with no sea', 'Boya sin mar'),
  // ───────────── 9 Volcano
  ph('tiki', 0, 'wood', 'punt', 2.2, 'Mood lighting', 'Luz ambiental'),
  ph('coconut', 0, 'wood', 'shatter', 1.3, 'Coconut (is a kiwi)', 'Coco (es un kiwi)'),
  ph('crab', 0, 'stone', 'shatter', 0.9, 'Shell with a grudge', 'Caracola rencorosa', { mob: 7 }),
  o('palm', 1, 'plant', 'topple', [0.7, 0.7, 7.5], 'Palm tree', 'Palmera', on('bark', c(W, 0.2, 0.26, 2.5, 0, 1.2, 0, 0, 0, 0.06, 9), c(W, 0.17, 0.2, 2.5, -0.2, 3.6, 0, 0, 0, 0.1, 9), c(W, 0.14, 0.17, 2.5, -0.5, 6, 0, 0, 0, 0.14, 9)), { plant: 'palm' }),
  ph('lavalamp', 1, 'glass', 'boom', 3.2, 'Actual lava lamp', 'Lámpara de lava, literal'),
  ph('moai', 2, 'metal', 'topple', 4.4, 'Statue (listens to podcasts)', 'Estatua (oye pódcasts)'),
  o('hut', 2, 'wood', 'collapse', [2, 2, 4.6], 'Beach hut', 'Chiringuito', [...on('plank', b(W, 3.4, 1.2, 3.4, 0, 0.9)), ...on('darkwood', b(W, 3.8, 0.2, 3.8, 0, 0.2), b(W, 3.7, 0.14, 0.7, 0, 1.55, 1.75), ...[[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]].map(([x, z]) => c(W, 0.1, 0.12, 3, x, 1.6, z))), ...on('thatch', c(W, 0.15, 3.1, 1.9, 0, 3.8, 0, 0, 0, 0, 22))]),
  ph('banana', 3, 'soft', 'topple', 6, 'Bananas for scale', 'Plátanos para escala'),
  ph('trex', 3, 'metal', 'shatter', 5.6, 'Whale on vacation', 'Ballena de vacaciones', { mob: 7, voice: 'moo' }),
  o('temple', 4, 'stone', 'collapse', [4.4, 4.4, 9], 'Temple of naps', 'Templo de la siesta', [...on('sandstone', b(W, 8.6, 1.4, 8.6, 0, 0.7), b(W, 7, 1.4, 7, 0, 2.1), b(W, 5.4, 1.4, 5.4, 0, 3.5), b(W, 3.8, 3.2, 3.8, 0, 5.8), b(W, 4.4, 0.6, 4.4, 0, 7.6), b(W, 2.8, 0.8, 2.8, 0, 8.3), ...Array.from({ length: 7 }, (_, i) => b(W, 1.9, 0.6, 0.62, 0, 0.3 + i * 0.6, 4.5 - i * 0.42))), ...on('flat', b(K, 1.3, 2.1, 0.2, 0, 5.3, 1.86))]),
  o('minivolcano', 5, 'stone', 'boom', [6.4, 6.4, 13], 'Volcano with heartburn', 'Volcán con acidez', [...on('rock', c(0x8a7a72, 1.8, 7.2, 12, 0, 6, 0, 0, 0, 0, 40), c(0x7a6a64, 2.1, 2.3, 1.2, 0, 12, 0, 0, 0, 0, 40), ...[0.3, 1.5, 2.6, 3.7, 4.8, 5.7].map((a, i) => s(0x7a6c66, 1.6 + (i % 3) * 0.3, 1.2, 1.5, Math.sin(a) * 6.4, 0.6, Math.cos(a) * 6.4))), ...on('lamp', c(0xff5a18, 1.75, 1.75, 0.3, 0, 12.6, 0, 0, 0, 0, 28), c(0xff4a10, 0.14, 0.3, 6, 2.9, 9.4, 1.4, 0.2, 0, 0.42), c(0xff4a10, 0.12, 0.24, 5, -2.7, 9.8, -1.2, -0.17, 0, -0.42))]),
  // ───────────── 10 Orbital
  ph('o2', 0, 'metal', 'boom', 2, 'Put out by this', 'Sofocado por esto'),
  ph('spacecow', 0, 'metal', 'punt', 1.9, 'Coffee, orbiting', 'Café en órbita', { mob: 5, voice: 'moo' }),
  ph('alienplant', 0, 'stone', 'shatter', 1, 'Rock that is a lawyer', 'Roca abogada'),
  ph('satellite', 1, 'metal', 'shatter', 2, 'Fallen satellite', 'Satélite caído'),
  ph('rover', 1, 'metal', 'shatter', 2.6, 'Trolley with road rage', 'Carrito con mal genio', { mob: 8, voice: 'honk' }),
  ph('cabinet', 2, 'wood', 'topple', 3.6, 'Filing cabinet of order', 'Archivador del Orden'),
  ph('cheese', 2, 'wood', 'collapse', 1.6, 'Moon cheese', 'Queso lunar'),
  o('dome', 3, 'glass', 'shatter', [3, 3, 4.2], 'Dome sweet dome', 'Cúpula, dulce cúpula', [...on('plate', c(W, 3.1, 3.3, 1, 0, 0.5, 0, 0, 0, 0, 32), b(W, 1.7, 2, 1.2, 0, 1, 3)), ...on('glass', s(0x6a7c88, 2.9, 3.1, 2.9, 0, 1)), ...on('chrome', ...[0, 1.047, 2.094].map((a) => t(0xc0c4c8, 2.93, 0.06, 3.1416, 0, 1, 0, 0, a)), t(0xc0c4c8, 2.6, 0.06, 6.283, 0, 2.4, 0, 1.5708)), ...on('flat', b(K, 1.2, 1.5, 0.1, 0, 0.9, 3.6))]),
  ph('dish', 3, 'metal', 'topple', 5, 'Torch the size of a car', 'Linterna tamaño coche'),
  o('rocket', 4, 'metal', 'boom', [2.6, 2.6, 16], 'Rocket (return ticket)', 'Cohete (con billete de vuelta)', [...on('plate', c(0xf4f4f0, 1.7, 1.8, 9, 0, 6.4, 0, 0, 0, 0, 32), c(0xf4f4f0, 0.9, 1.7, 2.6, 0, 12.2, 0, 0, 0, 0, 32), c(0x2a2c30, 0.06, 0.9, 1.9, 0, 14.4, 0, 0, 0, 0, 32)), ...on('paint', c(0x202226, 1.76, 1.78, 0.9, 0, 9.4, 0, 0, 0, 0, 32), c(0xa8281e, 1.8, 1.82, 0.5, 0, 4.2, 0, 0, 0, 0, 32), ...[0, 1.5708, 3.1416, 4.7124].map((a) => b(0x202226, 0.14, 3, 1.9, Math.sin(a) * 2.4, 2.2, Math.cos(a) * 2.4, 0, a))), ...on('window', c(W, 0.45, 0.45, 0.2, 0, 7.6, 1.72, 1.5708, 0, 0, 20)), ...on('rust', c(W, 0.8, 1.3, 1.5, 0, 1.2, 0, 0, 0, 0, 24))]),
  o('ministry', 5, 'stone', 'collapse', [8, 6, 17], 'Ministry branch office', 'Delegación del Ministerio', [...on('marble', b(W, 16, 0.7, 12, 0, 0.35), b(W, 15.2, 0.7, 11.2, 0, 1.05), b(W, 14.6, 1.6, 10.6, 0, 11.2), ...[-6, -3.6, -1.2, 1.2, 3.6, 6].flatMap((x) => [c(W, 0.55, 0.66, 8.4, x, 6.1, 4.6, 0, 0, 0, 20), b(W, 1.5, 0.4, 1.5, x, 10.4, 4.6), b(W, 1.5, 0.4, 1.5, x, 1.7, 4.6)]), { ...prism(W, 14.8, 3, 10.8, 0, 12), r: [0, 0, 0] as V3 }), ...on('sandstone', b(W, 13, 9.2, 7, 0, 6, -0.6)), ...on('window', ...[-4.8, -2.4, 2.4, 4.8].map((x) => b(W, 1.3, 4, 0.2, x, 6, 2.95))), ...on('darkwood', b(W, 2, 5, 0.3, 0, 4, 2.95)), ...on('chrome', c(0xd0b060, 0.9, 0.9, 0.2, 0, 13.2, 5.42, 1.5708, 0, 0, 28))]),
];

export const OBJ_INDEX: Record<string, number> = Object.fromEntries(OBJECTS.map((d, i) => [d.id, i]));
export const objDef = (id: string): ObjDef => OBJECTS[OBJ_INDEX[id]];
