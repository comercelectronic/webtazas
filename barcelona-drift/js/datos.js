// Vehículos, economía, zonas, trabajos y eventos. Todo lo que se ajusta para equilibrar el juego está aquí.
export const LAT = 41.402, LON = 2.155, KX = 111320 * Math.cos(LAT * Math.PI / 180), KY = 111132;
export const ll = (lon, lat) => [(lon - LON) * KX, (LAT - lat) * KY];
export const ESTRELLA = [1255, 1665], INICI = [1263, 1677], MIRA = [1241, 1642];       // centro de la estrella, dónde apareces y hacia dónde miras
/** ¿Está en el pasillo de salida? 85 m en línea recta desde donde apareces: ahí no se pone ni público ni peatones. */
export const sortida = (x, z, m = 0) => { const dx = MIRA[0] - INICI[0], dz = MIRA[1] - INICI[1], l = Math.hypot(dx, dz), f = ((x - INICI[0]) * dx + (z - INICI[1]) * dz) / l, r = ((x - INICI[0]) * dz - (z - INICI[1]) * dx) / l; return f > -8 && f < 85 && Math.abs(r) < 9 + m; };

// Los siete tipos de patinete (la gaviota no se vende: se gana el cuarto día). v = velocidad punta (m/s), a = aceleración, g = giro, d = facilidad de derrape, m = peso (empujones), j = salto, w = velocidad en el agua
export const VEH = {
  gat: { price: 0, up: 600, v: 21, a: 10, g: 2.7, d: 1.0, m: .5, j: 1, w: .72, bars: [2, 2, 3, 2], forms: ['Gat de Carrer', 'Gat Esquerp', 'Gran Gat del Raval'], col: 0xff7a1f, acc: [0x2a2230, 0x3a1d10, 0xfff1d6], neon: [0xffc04d, 0xff9a1f, 0xffc21a], eye: [0xf6ffb0, 0xc6ff3a, 0x8dff2a], pal: ['#ff7a1f', '#ffb52e', '#e4451a', '#3a2033', '#fff1d6'] },
  colom: { price: 0, up: 600, v: 21, a: 10.5, g: 2.8, d: .95, m: .4, j: 1.4, w: .7, bars: [2, 2, 2, 4], forms: ['Colom', 'Colom Aviador', 'Colom de Plaça'], col: 0x8d9ab0, acc: [0xe86a5a, 0xf07a5a, 0xffc21a], neon: [0x6fd0b0, 0x46d8a8, 0xb06aff], eye: [0xffd27a, 0xffb02a, 0xff7a2a], pal: ['#8d9ab0', '#b8c3d2', '#4fae96', '#8a5ac0', '#e86a5a'] },
  rata: { price: 4500, up: 800, v: 22.5, a: 13, g: 3.0, d: 1.05, m: .45, j: 1.1, w: .65, bars: [2, 4, 3, 2], forms: ['Rata', 'Rata de Claveguera', 'Rei de les Clavegueres'], col: 0x8a7a86, acc: [0xf08aa0, 0xf0708c, 0xffc21a], neon: [0xa8e04a, 0x8dff2a, 0x7bff1a], eye: [0xffe0e0, 0xff5a5a, 0xff2a2a], pal: ['#7d6e7c', '#a89aa6', '#f08aa0', '#9ad02a', '#4a3f4a'] },
  cotorra: { price: 9000, up: 1200, v: 23, a: 12, g: 3.1, d: 1.05, m: .4, j: 1.6, w: .7, bars: [2, 3, 3, 5], forms: ['Cotorra', 'Cotorra Punk', 'Reina Cotorra'], col: 0x39c21f, acc: [0x1f6fe0, 0xffd21a, 0xffd21a], neon: [0xd8ff3a, 0xff3d8b, 0xff2f8f], eye: [0xffffff, 0xfff27a, 0xffe23a], pal: ['#35b51d', '#8be02a', '#1f6fe0', '#ff3d8b', '#ffe14a'] },
  gavina: { price: 0, dia: 4, up: 1400, v: 25, a: 13, g: 3.0, d: 1.1, m: .6, j: 2.0, w: 1.0, bars: [3, 3, 3, 5], forms: ['Gavina', 'Gavina Lladre', 'Almiralla del Port'], col: 0xf1f3f0, acc: [0xffb21a, 0xffa41a, 0xffc21a], neon: [0x7fd0e8, 0x35c8ee, 0xff5a3c], eye: [0xfff0a0, 0xffe23a, 0xff7a2a], pal: ['#f4f5f0', '#dfe6e8', '#2f8fc2', '#8b99a6', '#ffb21a'] },
  senglar: { price: 18000, up: 1800, v: 24, a: 13, g: 2.45, d: 1.15, m: 1.7, j: 1.25, w: .62, bars: [3, 4, 3, 3], forms: ['Garrí', 'Senglar', 'Bèstia de Collserola'], col: 0x7a4a30, acc: [0x2f6b45, 0x2f8a52, 0x37a862], neon: [0xe07a5a, 0xff6a2a, 0xff5a1a], eye: [0xffe9b8, 0xffb02a, 0xff3a1a], pal: ['#6b3f2a', '#a86c42', '#2f7d4c', '#d9a066', '#f0e2c8'] },
  tauro: { price: 35000, up: 2600, v: 27, a: 13, g: 2.6, d: 1.4, m: .9, j: .9, w: 1.25, bars: [3, 3, 5, 2], forms: ['Tauronet', 'Tauró', 'Megalodon'], col: 0x2f7fc2, acc: [0x173a5e, 0x0fd6d0, 0xff5a4a], neon: [0x6fe0ff, 0x18e0ff, 0x18f0e0], eye: [0xffffff, 0x9dfff2, 0xff4a3a], pal: ['#1f6fb5', '#4fb3e0', '#0f3f73', '#18c9c0', '#f2f6f4'] },
  goril: { price: 55000, up: 3500, v: 28, a: 14, g: 2.4, d: 1.2, m: 2.4, j: 1.2, w: .6, bars: [4, 4, 3, 3], forms: ['Goril·la Petit', 'Goril·la Blanc', 'Rei de les Neus'], col: 0xf2efe6, acc: [0xe89a9a, 0x3fa0e0, 0x35c8ff], neon: [0x9fd8ff, 0x5ac8ff, 0x35e0ff], eye: [0xbfe6ff, 0x7fd0ff, 0x35c8ff], pal: ['#f5f2ea', '#dfe6ee', '#a8d4f0', '#e89a9a', '#6a7a90'] },
  ratpenat: { price: 75000, up: 4500, v: 33, a: 17, g: 2.6, d: 1.15, m: .8, j: 1.1, w: .75, bars: [5, 5, 3, 3], forms: ['Ratpenat', 'Ratpenat Caçador', 'Rei de la Nit'], col: 0x3a2466, acc: [0x15101f, 0x8a3df0, 0x1a1228], neon: [0xb04fff, 0xc23dff, 0xff2fd0], eye: [0xffe9b8, 0xff6ad8, 0xff2f7d], pal: ['#36205f', '#6a3bc0', '#e0389f', '#17122a', '#b9a4ff'] },
  drac: { price: 150000, up: 8000, v: 37, a: 18, g: 2.7, d: 1.45, m: 1.4, j: 1.3, w: .95, bars: [5, 5, 5, 4], forms: ['Sargantana', 'Drac', 'Drac de Trencadís'], col: 0x14a37c, acc: [0x0e5a4a, 0xffb703, 0xffb703], neon: [0xff9a3d, 0xff5a1f, 0xff4a12], eye: [0xfff2c4, 0xffc02a, 0xff7a12], pal: ['#12926f', '#25b8c8', '#f3a712', '#e4502e', '#f7f0dc'] },
  fenix: { price: 0, temp: 1, up: 6000, v: 35, a: 18, g: 2.8, d: 1.3, m: .9, j: 1.8, w: 1.1, bars: [5, 5, 4, 5], forms: ['Cria de Fènix', 'Fènix', 'Fènix de Foc'], col: 0xe8351a, acc: [0xffb21a, 0xffc21a, 0xffd23a], neon: [0xff9a2a, 0xff7a1a, 0xffb01a], eye: [0xfff2c4, 0xffe23a, 0xffffff], pal: ['#e8351a', '#ff7a1a', '#ffc21a', '#8a1420', '#fff0c0'] },
};
export const ORDER = Object.keys(VEH);
export const UPS = ['motor', 'ruedas', 'nitro'], UPK = [1, 2.5, 6], EVO = [0, 3, 7];     // niveles acumulados para evolucionar
export const upCost = (id, lvl) => Math.round(VEH[id].up * UPK[lvl] / 10) * 10;
export const levels = o => UPS.reduce((s, k) => s + (o[k] || 0), 0);
export const form = o => { const n = levels(o); return n >= EVO[2] ? 3 : n >= EVO[1] ? 2 : 1; };
export function evolveCost(id, o) {        // lo mínimo que falta gastar para la forma siguiente (0 si ya es la última)
  const f = form(o); if (f === 3) return 0; let n = levels(o), c = 0; const l = UPS.map(k => o[k] || 0);
  while (n < EVO[f]) { let b = -1; for (let i = 0; i < 3; i++) if (l[i] < 3 && (b < 0 || l[i] < l[b])) b = i; c += upCost(id, l[b]); l[b]++; n++; } return c;
}
export const PAINTS = [null, 0xf5f3ec, 0x17181d, 0x1c4fa0, 0xffc21a, 0xe8402a, 0x18a999, 0xf06ba8, 0x7bd13a, 0x9a9da3], PAINT_PRICE = 400;

// Estilos de caballito: meta de ahorro larga. Multiplican lo que paga cada segundo sobre una rueda.
export const STYLES = [[1, 0], [1.5, 7500], [2, 25000], [3, 75000]];
// Regla de la economía: conducir paga poco a poco; lo grande llega de la diaria, los retos, los niveles y la semana (entre 10 y 20 veces más por minuto).
export const PAY = {
  venda: 8,          // cartel de Voltor Capital arrancado
  home: [60, 500],       // «mi calle»: euros de derrape que hacen falta y premio diario
  welcome: 200,          // lo que llevas al empezar: la primera mejora cuesta el triple
  base: 3.8,             // €/s de un derrape con la aguja en verde a 11 m/s (unos 5–6)
  chainUp: .03, chainMax: 1.5, chainHold: 3.2,
  whee: 6,               // da unos 8 €/s con el patinete de salida y la rueda en la zona dulce
  first: 50,             // premio del primer derrape y del primer caballito
  order: 160, tipSec: 3, mission: 260,       // pedido, propina por segundo que sobra, otros trabajos
  caravana: 3000, papers: 2500, papersCut: .5,
  escape: 200, escMes: 50, escDia: 2000, escT: [20, 2.5],      // escapar y lo que suma cada estrella de más; la primera huida del día es reto diario; segundos sin que te cojan con una estrella y cada una más
  bustCut: .15, bustMax: [250, 150],      // si te pillan: parte de lo que llevas encima, con tope fijo y por estrella
  event: 2000, daily: [1000, 2500, 5000, 7500, 10000, 25000, 50000], dailyVeh: { 4: 'gavina' },      // el cuarto día, patinete exclusivo; si ya lo tienes, el dinero
  dayOne: 300,           // el primer día de todos, la recompensa diaria llega a los 5 minutos de juego: hay algo que esperar
  level: [150, 50],      // € al subir de nivel: fijo y por número de nivel; los múltiplos de 5, el doble
  prova: 300,            // segundos de prueba de un patinete que aún no es tuyo, una al día
  junts: 1.25, rang: [10000, 5000, 2500, 1000], graceSec: [10, 12, 8],      // segundos sin policía al empezar cada sesión; en la primera la trae el tutorial
};

// Lugares: destinos de entregas y de turistas, y rótulos del mapa. mir = mirador
export const PLACES = [
  ['Sagrada Família', 2.1756, 41.4040], ['Arc de Triomf', 2.1809, 41.3906], ['Mirador de Colom', 2.1786, 41.3762, 1], ['Torre Glòries', 2.1883, 41.4031], ['Casa Batlló', 2.1652, 41.3918],
  ['La Pedrera', 2.1622, 41.3951], ['Plaça de Catalunya', 2.1701, 41.3878], ['La Boqueria', 2.1724, 41.3820], ['Barceloneta', 2.1921, 41.3793], ['Hotel Vela', 2.1893, 41.3702], ['El Peix', 2.1961, 41.3862],
  ['Font Màgica', 2.1512, 41.3718], ["Plaça d'Espanya", 2.1493, 41.3752], ['Castell de Montjuïc', 2.1650, 41.3646, 1], ['Mirador de Miramar', 2.1722, 41.3706, 1], ['Estadi Olímpic', 2.1537, 41.3660],
  ['Park Güell', 2.1530, 41.4133, 1], ['Búnkers del Carmel', 2.1609, 41.4186, 1], ['Tibidabo', 2.1196, 41.4214, 1], ['Camp Nou', 2.1204, 41.3825], ['Hospital de Sant Pau', 2.1744, 41.4116], ['Estació de Sants', 2.1409, 41.3802],
  ['Fòrum', 2.2195, 41.4113], ['Catedral', 2.1752, 41.3846], ['Plaça del Sol', 2.1569, 41.4013], ['Mercat del Born', 2.1836, 41.3853], ['Platja del Bogatell', 2.2047, 41.3940], ['La Sagrera', 2.1905, 41.4210], ["Parc de la Ciutadella", 2.1868, 41.3895], ['Plaça de Lesseps', 2.1500, 41.4065], ['Francesc Macià', 2.1439, 41.3925], ['Vallvidrera', 2.1052, 41.4158, 1], ['Observatori Fabra', 2.1247, 41.4182, 1], ['Carretera de les Aigües', 2.1180, 41.4110, 1], ['Torre de Collserola', 2.1147, 41.4168], ['Sant Pere Màrtir', 2.1000, 41.3945, 1], ['Port Olímpic', 2.2000, 41.3880], ['Palau Reial', 2.1182, 41.3862], ['Vall d’Hebron', 2.1425, 41.4275], ['Virrei Amat', 2.1745, 41.4299],
].map(([n, a, b, m]) => ({ n, p: ll(a, b), mir: !!m }));

export const BARRIOS = [['Sagrada Família', 2.1745, 41.4040], ["Dreta de l'Eixample", 2.1690, 41.3945], ["Esquerra de l'Eixample", 2.1555, 41.3880], ['Gòtic', 2.1765, 41.3825], ['El Raval', 2.1690, 41.3800], ['El Born', 2.1825, 41.3850], ['La Barceloneta', 2.1895, 41.3795], ['Port Vell', 2.1815, 41.3765], ['Vila Olímpica', 2.1965, 41.3895], ['Poblenou', 2.2020, 41.4000], ['Glòries', 2.1880, 41.4035], ['Fòrum', 2.2190, 41.4110], ['Montjuïc', 2.1600, 41.3655], ['Poble-sec', 2.1640, 41.3735], ['Sants', 2.1360, 41.3765], ['Les Corts', 2.1310, 41.3850], ['Gràcia', 2.1570, 41.4030], ['Park Güell', 2.1530, 41.4140], ['El Carmel', 2.1600, 41.4215], ['Sant Gervasi', 2.1400, 41.4030], ['Sarrià', 2.1210, 41.3990], ['Tibidabo', 2.1190, 41.4215], ['Horta', 2.1600, 41.4310], ['El Guinardó', 2.1720, 41.4170], ['El Clot', 2.1870, 41.4105], ['La Sagrera', 2.1900, 41.4220], ['Sant Andreu', 2.1900, 41.4350], ['Nou Barris', 2.1750, 41.4400], ['Collserola', 2.1100, 41.4300], ['Collserola', 2.0950, 41.4180], ['Collserola', 2.1300, 41.4400], ['Vallvidrera', 2.1050, 41.4150], ["L'Hospitalet", 2.1050, 41.3640], ['Esplugues', 2.0880, 41.3780], ['Santa Coloma', 2.2080, 41.4480], ['Badalona', 2.2280, 41.4380], ['Mediterrani', 2.2100, 41.3780], ['Mediterrani', 2.2250, 41.3900], ['Mediterrani', 2.2050, 41.3600], ['Zona Franca', 2.1400, 41.3580], ['Port', 2.1750, 41.3580], ['Pedralbes', 2.1130, 41.3900], ['Diagonal Mar', 2.2130, 41.4070]].map(([n, a, b]) => ({ n, p: ll(a, b) }));

// Evento diario. kind d = derrapar X metros en la zona; r = llegar a un sitio en X segundos desde la salida
const Z = (id, n, a, b, r, goal) => ({ kind: 'd', id, n, a: ll(...a), b: ll(...b), r, goal }), R = (id, n, from, to, sec, fn) => ({ kind: 'r', id, n, from: ll(...from), to: ll(...to), sec, fn });
export const EVENTS = [
  Z('rambla', 'La Rambla', [2.1702, 41.3860], [2.1776, 41.3764], 55, 500),
  R('montjuic', 'Castell de Montjuïc', [2.1493, 41.3752], [2.1650, 41.3646], 220, "Plaça d'Espanya"),
  Z('sagrada', 'Sagrada Família', [2.1743, 41.4035], [2.1743, 41.4035], 210, 700),
  Z('barceloneta', 'La Barceloneta', [2.1885, 41.3755], [2.1960, 41.3855], 130, 600),
  R('guell', 'Park Güell', [2.1622, 41.3951], [2.1530, 41.4133], 175, 'La Pedrera'),
  Z('gracia', 'Passeig de Gràcia', [2.1690, 41.3885], [2.1590, 41.3975], 45, 700),
  Z('diagonal', 'Avinguda Diagonal', [2.1440, 41.3925], [2.1600, 41.3978], 60, 800),
  R('tibidabo', 'Tibidabo', [2.1325, 41.4110], [2.1196, 41.4214], 300, 'Avinguda del Tibidabo'),
  Z('glories', 'Glòries', [2.1880, 41.4035], [2.1880, 41.4035], 230, 700),
  Z('espanya', "Plaça d'Espanya", [2.1493, 41.3750], [2.1515, 41.3712], 120, 600),
  R('bunkers', 'Búnkers del Carmel', [2.1744, 41.4116], [2.1609, 41.4186], 190, 'Sant Pau'),
  R('mar', 'Fòrum', [2.1935, 41.3785], [2.2215, 41.4080], 260, 'Barceloneta'),
  Z('collserola', 'Collserola', [2.1190, 41.4215], [2.1250, 41.4180], 420, 800),
  Z('campnou', 'Camp Nou', [2.1228, 41.3809], [2.1228, 41.3809], 300, 700),
];
export const dayNo = (d = new Date()) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);      // día local
export const eventOf = n => EVENTS[(n * 7 + 3) % EVENTS.length];
export const toMidnight = () => { const d = new Date(), e = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); return Math.max(0, (e - d) / 1000 | 0); };

// Imanes de guiris: [lon, lat, radio en metros, fuerza]. De aquí salen los turistas, las terrazas a tope y las compras del fondo buitre.
const IMANS = [[2.1743, 41.4036, 330, 1], [2.1708, 41.3870, 260, 1], [2.1733, 41.3822, 260, 1], [2.1757, 41.3790, 240, 1], [2.1760, 41.3834, 330, 1], [2.1825, 41.3848, 260, .9], [2.1890, 41.3790, 360, .95], [2.1945, 41.3805, 330, .9], [2.1786, 41.3760, 260, .9], [2.1652, 41.3918, 220, 1], [2.1622, 41.3951, 200, .9], [2.1530, 41.4135, 260, 1], [2.1809, 41.3906, 240, .6], [2.1512, 41.3718, 240, .7], [2.1650, 41.3646, 200, .6], [2.1204, 41.3815, 300, .6], [2.1609, 41.4186, 150, .8], [2.1190, 41.4220, 220, .6], [2.1893, 41.3702, 240, .8], [2.2000, 41.3875, 260, .7], [2.1648, 41.3738, 190, .6], [2.1744, 41.4085, 220, .5], [2.1690, 41.3800, 240, .6], [2.1572, 41.4008, 230, .5], [2.1950, 41.3920, 260, .5], [2.1640, 41.3890, 260, .7]].map(([a, b, r, k]) => [...ll(a, b), r, k]);
/** Paredes pintadas: el centro, Gràcia, el Poblenou y Poble-sec; en el resto, alguna suelta. */
const PINT = [[2.1690, 41.3805, 520, 1], [2.1775, 41.3820, 420, .85], [2.1830, 41.3865, 380, .9], [2.1570, 41.4030, 560, .7], [2.2000, 41.3990, 780, .75], [2.1640, 41.3730, 420, .6], [2.1890, 41.4045, 380, .6], [2.1370, 41.3750, 420, .45]].map(([a, b, r, k]) => [...ll(a, b), r, k]);
export const graf = (x, z) => { let m = .10; for (const [a, b, r, k] of PINT) { const d = Math.hypot(x - a, z - b); if (d < r * 1.4) m = Math.max(m, k * Math.min(1, (r * 1.4 - d) / (r * .4))); } return m; };
/** Terrazas de plaza y de paseo: [x, z, giro, mesas a lo largo, filas, color de la sombrilla]. */
export const TERR = [[2.1751, 41.3799, .6, 7, 5, 0xe23b2e], [2.1754, 41.3802, .6, 5, 4, 0xf4ead2], [2.1738, 41.3824, .4, 5, 3, 0x1f7a5c], [2.15658, 41.40146, 2.09, 7, 4, 0xffc21a], [2.1576, 41.40005, 2.09, 6, 4, 0xf4ead2], [2.1573, 41.40479, .52, 6, 4, 0xff5436], [2.15516, 41.40432, .52, 5, 3, 0x18b7b0], [2.1583, 41.4076, .3, 5, 3, 0xffc21a], [2.1829, 41.38491, 1.05, 9, 2, 0x22302c], [2.18395, 41.38528, 2.09, 7, 3, 0xe23b2e], [2.1817, 41.3834, .5, 4, 3, 0xf4ead2], [2.16925, 41.37888, 2.09, 9, 3, 0xff9d1c], [2.1703, 41.3802, 2.09, 8, 3, 0x1f7a5c], [2.18806, 41.3786, 1.57, 12, 2, 0x1d6fd1], [2.18933, 41.37746, 2.09, 10, 2, 0xf4ead2], [2.20104, 41.40073, 0, 9, 2, 0xe23b2e], [2.2032, 41.39898, 0, 9, 2, 0xffc21a], [2.16299, 41.39238, .52, 10, 2, 0x1f7a5c], [2.1648, 41.39051, .52, 10, 2, 0xf4ead2], [2.16039, 41.39477, .52, 9, 2, 0xe23b2e], [2.15916, 41.38967, .52, 8, 2, 0xff9d1c], [2.1648, 41.37357, 2.62, 9, 2, 0x22302c], [2.1749, 41.40541, 2.09, 8, 2, 0xffc21a], [2.17459, 41.40788, 1.57, 8, 2, 0xf4ead2], [2.17208, 41.40284, 0, 6, 3, 0xe23b2e], [2.162, 41.37628, 0, 6, 2, 0x18b7b0], [2.1480, 41.3746, .2, 6, 3, 0xff5436], [2.18991, 41.43527, 0, 6, 3, 0x1f7a5c], [2.16196, 41.42889, 1.57, 6, 3, 0xffc21a], [2.1212, 41.39949, .52, 5, 3, 0xe23b2e], [2.13201, 41.38558, 0, 6, 3, 0xf4ead2], [2.1735, 41.38131, .52, 8, 1, 0xe23b2e], [2.1752, 41.37896, 2.09, 8, 1, 0xf4ead2], [2.1925, 41.3800, .9, 9, 3, 0xffffff], [2.1909, 41.38064, 1.05, 5, 3, 0xff9d1c]].map(([a, b, ...r]) => [...ll(a, b), ...r]);
/** Alrededores del estadio: 1 a sus puertas, 0 a más de un kilómetro. */
const [FX, FZ] = ll(2.1228, 41.3809); export const fans = (x, z) => Math.min(1, Math.max(0, (980 - Math.hypot(x - FX, z - FZ)) / 420));
/** Cuánto turismo hay en un punto, de 0 (barrio tranquilo) a 1 (la Rambla en agosto). */
export const tur = (x, z) => { let m = .05; for (const [a, b, r, k] of IMANS) { const d = Math.hypot(x - a, z - b); if (d < r * 1.7) m = Math.max(m, k * Math.min(1, Math.max(0, (r * 1.7 - d) / (r * .7)))); } return m; };
