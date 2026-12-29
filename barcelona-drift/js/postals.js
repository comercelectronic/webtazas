// Postales: para quien no conoce Barcelona. Cada sitio famoso es una foto, qué es y un dato que no te esperas.
// También da nombre a los tipos de lugar («iglesia», «estadio», «playa»…) que salen en el mapa, el buscador y los encargos.
import { ruta } from './dades.js';
import { lang, t, eur } from './textos.js';
import { ll, PLACES, VEH } from './datos.js';
const L3 = a => a[{ es: 0, ca: 1, en: 2 }[lang()] ?? 2];
// tipo → [es, ca, en, palabras para buscarlo]
const K = {
  igl: ['Iglesia', 'Església', 'Church', 'basilica temple church'], gau: ['Casa de Gaudí', 'Casa de Gaudí', 'Gaudí house', 'casa house gaudi modernismo'], par: ['Parque', 'Parc', 'Park', 'parque park parc jardin garden'], tor: ['Rascacielos', 'Gratacel', 'Skyscraper', 'torre tower rascacielos'], hot: ['Hotel en el mar', 'Hotel al mar', 'Seaside hotel', 'hotel'], mon: ['Monumento', 'Monument', 'Monument', 'monumento monument estatua statue'], cat: ['Catedral gótica', 'Catedral gòtica', 'Gothic cathedral', 'iglesia church catedral cathedral'], pas: ['Paseo famoso', 'Passeig famós', 'Famous street', 'paseo passeig street calle shopping'], mer: ['Mercado', 'Mercat', 'Food market', 'mercado mercat market comida food'], pla: ['Playa', 'Platja', 'Beach', 'playa platja beach mar sea'], esc: ['Escultura gigante', 'Escultura gegant', 'Giant sculpture', 'escultura sculpture art'], est: ['Estadio de fútbol', 'Estadi de futbol', 'Football stadium', 'estadio estadi stadium futbol football soccer barça'], oli: ['Estadio olímpico', 'Estadi olímpic', 'Olympic stadium', 'estadio stadium olimpico olympic'], cas: ['Castillo', 'Castell', 'Castle', 'castillo castell castle fortaleza'], fon: ['Fuente gigante', 'Font gegant', 'Giant fountain', 'fuente font fountain'], mir: ['Mirador', 'Mirador', 'Viewpoint', 'mirador viewpoint view vistas'], fun: ['Parque de atracciones', 'Parc d’atraccions', 'Amusement park', 'atracciones atraccions amusement theme park noria'], hos: ['Hospital modernista', 'Hospital modernista', 'Art Nouveau hospital', 'hospital'], ska: ['Museo y skatepark', 'Museu i skatepark', 'Museum and skate spot', 'museo museum skate skatepark'], pz: ['Plaza', 'Plaça', 'Square', 'plaza square'], port: ['Puerto', 'Port', 'Harbour', 'puerto port harbour boats barcos'], tre: ['Estación de tren', 'Estació de tren', 'Train station', 'estacion train station tren'], ant: ['Torre de comunicaciones', 'Torre de comunicacions', 'Telecoms tower', 'torre tower antena'], cam: ['Camino de montaña', 'Camí de muntanya', 'Mountain trail', 'montaña muntanya mountain camino trail'], pal: ['Palacio', 'Palau', 'Palace', 'palacio palace palau'], obs: ['Observatorio', 'Observatori', 'Observatory', 'observatorio observatory'], bar: ['Barrio', 'Barri', 'Neighbourhood', 'barrio neighbourhood'], xam: ['Esquinas cortadas', 'Xamfrans', 'Chopped corners', 'esquina corner chaflan xamfra'], roc: ['Pared para escalar', 'Paret per escalar', 'Climbing wall', 'escalar escalada rocodromo rocodrom climbing climb wall'], tra: ['Torre humana', 'Torre humana', 'Human tower', 'casteller torre humana human tower'], met: ['Metro', 'Metro', 'Metro', 'metro subway underground'], fau: ['Vecinos de la montaña', 'Veïns de la muntanya', 'Mountain neighbours', 'jabali boar'],
};
// id: [tipo, sitio de PLACES o punto, radio, dato es, ca, en]
const D = {
  sagrada: ['igl', 'Sagrada Família', 150, 'Se empezó en 1882 y sigue en obras. Es la iglesia más alta del mundo.', 'Es va començar el 1882 i encara està en obres. És l’església més alta del món.', 'Started in 1882 and still not finished. It’s the tallest church in the world.'],
  batllo: ['gau', 'Casa Batlló', 60, 'El tejado es el lomo de un dragón y los balcones son máscaras.', 'La teulada és el llom d’un drac i els balcons són màscares.', 'The roof is a dragon’s back and the balconies are masks.'],
  pedrera: ['gau', 'La Pedrera', 60, 'Parece una roca con olas. En la fachada no hay casi ni una línea recta.', 'Sembla una roca amb onades. A la façana no hi ha gairebé cap línia recta.', 'It looks like a rock with waves. There’s hardly a straight line on it.'],
  guell: ['par', 'Park Güell', 170, 'Iba a ser una urbanización de lujo. Casi nadie compró y hoy es un parque.', 'Havia de ser una urbanització de luxe. Gairebé ningú va comprar i avui és un parc.', 'It was meant to be a luxury estate. Hardly anyone bought, so now it’s a park.'],
  glories: ['tor', 'Torre Glòries', 130, 'De noche se enciende con miles de luces. Aquí la llaman de muchas maneras…', 'De nit s’encén amb milers de llums. Aquí li diuen de moltes maneres…', 'It lights up at night with thousands of LEDs. Locals have many names for it…'],
  vela: ['hot', 'Hotel Vela', 170, 'Tiene forma de vela de barco y está sobre terreno ganado al mar.', 'Té forma de vela de vaixell i és sobre terreny guanyat al mar.', 'It’s shaped like a sail and stands on land won from the sea.'],
  arc: ['mon', 'Arc de Triomf', 90, 'No celebra ninguna batalla: era la puerta de la Exposición Universal de 1888.', 'No celebra cap batalla: era la porta de l’Exposició Universal del 1888.', 'It celebrates no battle: it was the gate to the 1888 World’s Fair.'],
  cate: ['cat', 'Catedral', 90, 'En su claustro viven trece ocas blancas. De verdad.', 'Al seu claustre hi viuen tretze oques blanques. De debò.', 'Thirteen white geese live in its cloister. Really.'],
  rambla: ['pas', [2.1737, 41.3812, 'La Rambla'], 60, 'Hace siglos era un arroyo. Hoy es el paseo más famoso de la ciudad.', 'Fa segles era un torrent. Avui és el passeig més famós de la ciutat.', 'Centuries ago it was a stream. Now it’s the city’s most famous walk.'],
  boqueria: ['mer', 'La Boqueria', 55, 'Aquí ya se vendía comida en la Edad Media.', 'Aquí ja s’hi venia menjar a l’edat mitjana.', 'People were already selling food here in the Middle Ages.'],
  colom: ['mon', 'Mirador de Colom', 100, 'Sesenta metros de columna. Colón señala con el dedo… y no hacia América.', 'Seixanta metres de columna. Colom assenyala amb el dit… i no cap a Amèrica.', 'A 60-metre column. Columbus is pointing… but not at America.'],
  platja: ['pla', 'Barceloneta', 170, 'Las playas de la ciudad se rehicieron para los Juegos Olímpicos de 1992.', 'Les platges de la ciutat es van refer per als Jocs Olímpics del 1992.', 'The city’s beaches were rebuilt for the 1992 Olympics.'],
  peix: ['esc', 'El Peix', 110, 'Un pez dorado de 56 metros. Cambia de color con el sol.', 'Un peix daurat de 56 metres. Canvia de color amb el sol.', 'A 56-metre golden fish. It changes colour with the sun.'],
  camp: ['est', 'Camp Nou', 210, 'El estadio de fútbol más grande de Europa.', 'L’estadi de futbol més gran d’Europa.', 'The biggest football stadium in Europe.'],
  castell: ['cas', 'Castell de Montjuïc', 150, 'Vigila el puerto desde lo alto. Durante años fue una prisión.', 'Vigila el port des de dalt. Durant anys va ser una presó.', 'It watches over the port. For years it was a prison.'],
  font: ['fon', 'Font Màgica', 100, 'Se estrenó en 1929. De noche baila con luces de colores.', 'Es va estrenar el 1929. De nit balla amb llums de colors.', 'Opened in 1929. At night it dances in coloured lights.'],
  bunkers: ['mir', 'Búnkers del Carmel', 110, 'Aquí hubo cañones en la Guerra Civil. Hoy la gente sube a ver la puesta de sol.', 'Aquí hi va haver canons a la Guerra Civil. Avui la gent hi puja a veure la posta de sol.', 'There were guns here in the Civil War. Now people come for the sunset.'],
  tibi: ['fun', 'Tibidabo', 170, 'Un parque de atracciones con más de cien años, en lo más alto de la ciudad.', 'Un parc d’atraccions amb més de cent anys, al punt més alt de la ciutat.', 'An amusement park over 100 years old, on the city’s highest peak.'],
  pau: ['hos', 'Hospital de Sant Pau', 140, 'Parece un palacio, pero fue un hospital hasta 2009.', 'Sembla un palau, però va ser un hospital fins al 2009.', 'It looks like a palace, but it was a working hospital until 2009.'],
  macba: ['ska', [2.1669, 41.3829, 'MACBA'], 75, 'Un museo de arte. Fuera, una de las plazas de skate más famosas del mundo.', 'Un museu d’art. A fora, una de les places de skate més famoses del món.', 'An art museum. Outside, one of the world’s most famous skate spots.'],
  forum: ['mir', 'Fòrum', 170, 'Un edificio azul en triángulo y una placa solar gigante mirando al mar.', 'Un edifici blau en triangle i una placa solar gegant mirant al mar.', 'A blue triangle building and a giant solar panel facing the sea.'],
  ciuta: ['par', 'Parc de la Ciutadella', 190, 'Aquí había una fortaleza que todos odiaban. La derribaron y plantaron un parque. Busca el mamut.', 'Aquí hi havia una fortalesa que tothom odiava. La van enderrocar i hi van plantar un parc. Busca el mamut.', 'Everyone hated the fortress that stood here, so they tore it down and planted a park. Look for the mammoth.'],
  olimpic: ['oli', 'Estadi Olímpic', 170, 'En 1992 un arquero encendió la llama olímpica con una flecha.', 'El 1992 un arquer va encendre la flama olímpica amb una fletxa.', 'In 1992 an archer lit the Olympic flame with a burning arrow.'],
  espanya: ['mon', "Plaça d'Espanya", 100, 'Las dos torres copian el campanario de San Marcos, en Venecia.', 'Les dues torres copien el campanar de Sant Marc, a Venècia.', 'The two towers copy St Mark’s bell tower in Venice.'],
  collserola: ['ant', 'Torre de Collserola', 170, 'Una aguja de 288 metros que se ve desde toda la ciudad.', 'Una agulla de 288 metres que es veu des de tota la ciutat.', 'A 288-metre needle you can see from all over the city.'],
  aigues: ['cam', 'Carretera de les Aigües', 150, 'Un camino a media montaña con toda la ciudad a tus pies.', 'Un camí a mitja muntanya amb tota la ciutat als teus peus.', 'A path halfway up the mountain with the whole city at your feet.'],
  xamfra: ['xam', [2.1620, 41.4000, 'Eixample'], 26, 'En este barrio todas las esquinas están cortadas. Idea de 1859: se ve mejor y se gira mejor.', 'En aquest barri totes les cantonades estan tallades. Idea del 1859: s’hi veu millor i s’hi gira millor.', 'Every corner in this district is chopped off. An 1859 idea: see better, turn better.'],
  castellers: ['tra', [2.1769, 41.3827, 'Castellers'], 24, 'Torres hechas de personas. Quien sube arriba del todo es un niño o una niña.', 'Torres fetes de persones. Qui puja a dalt de tot és un nen o una nena.', 'Towers made of people. The one who climbs to the very top is a kid.'],
  port: ['port', [2.16642, 41.35034, 'Port · Zona Franca'], 210, 'Mueve el equivalente a 3,7 millones de contenedores al año. Alguno está abierto…', 'Mou l’equivalent a 3,7 milions de contenidors l’any. Algun és obert…', 'It handles the equivalent of 3.7 million containers a year. Some are left open…'],
  foixarda: ['roc', [2.14666, 41.36766, 'La Foixarda'], 40, 'Una antigua cantera donde la ciudad va a escalar. Se sube a pie.', 'Una antiga pedrera on la ciutat va a escalar. S’hi puja a peu.', 'An old quarry where the city comes to climb. You go up on foot.'],
  metro: ['met', [2.1701, 41.3870, 'Metro'], 0, 'Funciona desde 1924. En patinete por la vía, solo tú.', 'Funciona des del 1924. En patinet per la via, només tu.', 'Running since 1924. On a scooter along the track? Just you.'],
  senglar: ['fau', [2.1190, 41.4180, 'Senglars'], 0, 'Los jabalíes bajan de verdad a la ciudad a buscar comida en los contenedores.', 'Els senglars baixen de debò a la ciutat a buscar menjar als contenidors.', 'Wild boars really do come down to the city to raid the bins.'],
};
const REST = { "Plaça de Catalunya": 'pz', 'Mirador de Miramar': 'mir', 'Estació de Sants': 'tre', 'Plaça del Sol': 'pz', 'Mercat del Born': 'mer', 'Platja del Bogatell': 'pla', 'La Sagrera': 'bar', 'Plaça de Lesseps': 'pz', 'Francesc Macià': 'pz', 'Vallvidrera': 'bar', 'Observatori Fabra': 'obs', 'Sant Pere Màrtir': 'mir', 'Port Olímpic': 'port', 'Palau Reial': 'pal', 'Vall d’Hebron': 'bar', 'Virrei Amat': 'pz' };
export const kind = k => L3(K[k]);
/** Todas las postales con su sitio. */
export const POSTALS = Object.entries(D).map(([id, [k, w, r, ...d]]) => { const p = typeof w === 'string' ? PLACES.find(q => q.n === w) : null, [x, z] = p ? p.p : ll(w[0], w[1]); return { id, k, n: p ? p.n : w[2], x, z, r, d }; });
/** Tipo de un sitio por su nombre, en el idioma del jugador; '' si no es un sitio conocido. */
const BY = new Map(POSTALS.map(p => [p.n, p])); export const tipus = n => { const p = BY.get(n), k = p?.k || REST[n]; return k ? kind(k) : ''; };
export const dada = p => L3(p.d), foto = id => ruta(`img/p_${id}.webp`), postal = n => BY.get(n);
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** Sitios cuyo tipo o nombre casa con lo escrito: «playa», «beach», «stadium»… */
export function perTipus(s, x, z) {
  const q = norm(s.trim()); if (q.length < 3) return []; const all = [...POSTALS, ...Object.entries(REST).map(([n, k]) => { const p = PLACES.find(o => o.n === n); return { n, k, x: p.p[0], z: p.p[1] }; })];
  return all.filter(p => p.r !== 0 && (norm(K[p.k].join(' ')).split(' ').some(w => w.startsWith(q)) || norm(p.n).includes(q))).map(p => item(p, x, z)).sort((a, b) => a.m - b.m).slice(0, 5);
}
const km = m => m < 950 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace('.', lang() === 'en' ? '.' : ',')} km`;
const item = (p, x, z) => { const m = Math.hypot(p.x - x, p.z - z); return { n: p.n, b: `${kind(p.k)} · ${km(m)}`, x: p.x, z: p.z, m, place: 1 }; };
/** Los imprescindibles más cercanos que aún no tienes. */
export const aprop = (x, z, got, n = 5) => POSTALS.filter(p => p.r > 0 && !got.includes(p.id)).map(p => item(p, x, z)).sort((a, b) => a.m - b.m).slice(0, n);

/** Vigila si pasas junto a algo que merece foto. */
export class Postals {
  constructor(G) { this.G = G; this.got = G.S.p.pos ||= []; this.w = 6; this.t = 0; this.Q = []; }
  has(id) { return this.got.includes(id); }
  /** Consigue una postal: foto, dato y dinero. */
  win(id) {
    if (this.has(id)) return; const p = POSTALS.find(q => q.id === id), G = this.G, n = this.got.push(id), big = n % 10 === 0 ? [2000, 5000, 12000][n / 10 - 1] : 0; G.earn(150 + (big || 0)); G.prog.xp(60); this.Q.push(p); if (big) G.toast(t('posN', n, POSTALS.length), '+' + eur(big)); G.keep();
  }
  step(dt, P, o) {
    this.w -= dt; if (this.w <= 0 && this.Q.length && !o.busy) { const p = this.Q.shift(); this.w = 7.5; this.G.ui.postal({ img: foto(p.id), n: p.n, k: kind(p.k), d: dada(p), c: `${this.got.length}/${POSTALS.length}`, e: '+' + eur(150) }); this.G.snd.shutter?.(); }
    if ((this.t -= dt) > 0 || o.busy || !o.on) return; this.t = .4; if (o.sub) { if (o.via) this.win('metro'); return; } for (const p of POSTALS) if (p.r && !this.has(p.id) && Math.hypot(p.x - P.x, p.z - P.z) < p.r) return this.win(p.id);
    if (o.oct && !this.has('xamfra')) return this.win('xamfra'); if (o.boar) return this.win('senglar'); if (o.cast) this.win('castellers');
  }
}

// ---------- nombres de las bestias: en catalán son de aquí; en otros idiomas, que se entiendan ----------
const FORMS = {
  gat: { es: ['Gato Callejero', 'Gato Arisco', 'Gran Gato del Raval'], en: ['Alley Cat', 'Feisty Cat', 'Big Cat of El Raval'] }, cotorra: { es: ['Cotorra', 'Cotorra Punk', 'Reina Cotorra'], en: ['Parakeet', 'Punk Parakeet', 'Parakeet Queen'] },
  gavina: { es: ['Gaviota', 'Gaviota Ladrona', 'Almirante del Puerto'], en: ['Seagull', 'Snack Thief', 'Admiral of the Harbour'] },
  colom: { es: ['Paloma', 'Paloma Aviadora', 'Paloma de la Plaza'], en: ['Pigeon', 'Pilot Pigeon', 'Plaza Pigeon'] }, rata: { es: ['Rata', 'Rata de Alcantarilla', 'Rey de las Cloacas'], en: ['Rat', 'Sewer Rat', 'Sewer King'] },
  goril: { es: ['Gorila Joven', 'Gorila Blanco', 'Rey de las Nieves'], en: ['Young Gorilla', 'White Gorilla', 'Snow King'] }, fenix: { es: ['Cría de Fénix', 'Fénix', 'Fénix de Fuego'], en: ['Phoenix Chick', 'Phoenix', 'Fire Phoenix'] },
  senglar: { es: ['Jabato', 'Jabalí', 'Bestia de Collserola'], en: ['Piglet', 'Wild Boar', 'Beast of the Hills'] }, tauro: { es: ['Tiburoncito', 'Tiburón', 'Megalodón'], en: ['Little Shark', 'Shark', 'Megalodon'] },
  ratpenat: { es: ['Murciélago', 'Murciélago Cazador', 'Rey de la Noche'], en: ['Bat', 'Hunter Bat', 'King of the Night'] }, drac: { es: ['Lagartija', 'Dragón', 'Dragón de Mosaico'], en: ['Gecko', 'Dragon', 'Mosaic Dragon'] },
};
export const forma = (id, i) => (FORMS[id][lang()] || (lang() === 'ca' ? VEH[id].forms : FORMS[id].en))[i];
