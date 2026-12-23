import { NICKS } from '../config/nicks';
import { objDef } from '../config/objects';

/** key: [English, Spanish]. To add a language, append a column and register it in LANGS. */
export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
/** Prepared but not translated yet: pt, fr, de, it, tr, id, pl, ru fall back to English. */

const T: Record<string, [string, string]> = {
  tagline: ['Every upgrade is a terrible idea', 'Cada mejora es una pésima idea'],
  play: ['PLAY', 'JUGAR'], continue: ['CONTINUE', 'CONTINUAR'], garage: ['Garage', 'Garaje'], worlds: ['Worlds', 'Mundos'], modes: ['Modes', 'Modos'], missions: ['Missions', 'Misiones'], trophies: ['Trophies', 'Trofeos'], settings: ['Settings', 'Ajustes'], back: ['Back', 'Volver'], close: ['Close', 'Cerrar'],
  paused: ['Paused', 'Pausa'], pausedSub: ['The planet appreciates the break.', 'El planeta agradece el descanso.'], resume: ['Resume', 'Seguir'], quit: ['Main menu', 'Menú principal'], retry: ['Again!', '¡Otra vez!'], next: ['Next world', 'Siguiente mundo'], stay: ['Keep smashing', 'Seguir rompiendo'],
  level: ['LV', 'NV'], max: ['MAX', 'MÁX'], new: ['NEW', 'NUEVO'], locked: ['Level {n}', 'Nivel {n}'], unlockWorld: ['Beat the previous boss', 'Derrota al jefe anterior'], coins: ['Coins', 'Monedas'], buy: ['Buy', 'Comprar'], equip: ['Use', 'Usar'], equipped: ['In use', 'En uso'],
  // controls
  hintMove: ['Drive', 'Conduce'], hintTouch: ['Drag anywhere to drive', 'Arrastra para conducir'], hintTurbo: ['Turbo', 'Turbo'], hintAbility: ['Ability', 'Habilidad'], hintUpgrade: ['Buy upgrades while driving', 'Compra mejoras sin parar'], hintEyes: ['Green ring: smash it. Red ring: not yet.', 'Aro verde: rómpelo. Aro rojo: todavía no.'], hintGoat: ['Cargo full! Feed the goat', '¡Carga llena! Dale de comer a la cabra'], hintBoss: ['Dizzy boss = triple damage', 'Jefe mareado = daño triple'], skip: ['Skip hints', 'Saltar consejos'],
  // combos
  combo1: ['NICE!', '¡BIEN!'], combo2: ['AMAZING!', '¡INCREÍBLE!'], combo3: ['UNSTOPPABLE!', '¡IMPARABLE!'], combo4: ['MEGA CRUSH!', '¡MEGAGOLPE!'], combo5: ['TOTAL CHAOS!', '¡CAOS TOTAL!'], combo6: ['WORLD BREAKER!', '¡ROMPEMUNDOS!'], combo: ['COMBO', 'COMBO'],
  // vehicles: name and a completely accurate description
  v_racer: ['Tiny Racer', 'Mini Bólido'], vd_racer: ['Wind-up toy. Fully licensed. Not by anyone.', 'Juguete de cuerda. Con licencia. De nadie.'],
  v_kart: ['Turbo Kart', 'Turbo Carrito'], vd_kart: ['It is a shopping cart. The turbo is a fire extinguisher.', 'Es un carro de la compra. El turbo es un extintor.'],
  v_buggy: ['Bath Buggy', 'Buggy Bañera'], vd_buggy: ['Street-legal bathtub. Someone was still using it.', 'Bañera homologada. Alguien la estaba usando.'],
  v_muscle: ['Muscle Car', 'Coche Musculoso'], vd_muscle: ['A car. With muscles. We read the brief.', 'Un coche. Con músculos. Leímos el encargo.'],
  v_sofa: ['Offroad Sofa', 'Sofá Todoterreno'], vd_sofa: ['All-wheel drive. Seats three. Refuses to get up.', 'Tracción a todo. Tres plazas. Cero ganas.'],
  v_monster: ['Monster Under The Sheet', 'Monstruo Tapado'], vd_monster: ['Nobody has dared to take the cover off.', 'Nadie se ha atrevido a quitarle la funda.'],
  v_dozer: ['Bull Dozer', 'Toro Dormilón'], vd_dozer: ['A bull. Dozing. Do not press the horn.', 'Un toro. Echando la siesta. No pite.'],
  v_toaster: ['Armored Cooker', 'Cocina Blindada'], vd_toaster: ['Four burners, one oven and a stew with a grudge.', 'Cuatro fuegos, un horno y un cocido con rencor.'],
  v_tank: ['Mega Tank', 'Mega Pecera'], vd_tank: ['You said “tank”. The fish is driving.', 'Un «tank» es una pecera. Conduce el pez.'],
  v_duck: ['Cyber Duck', 'Ciberpato'], vd_duck: ['From a future where ducks won.', 'De un futuro en el que ganaron los patos.'],
  v_titan: ['Laundry Titan', 'Titán Lavadora'], vd_titan: ['1,400 rpm of justice. Eats left socks only.', '1400 rpm de justicia. Solo come calcetines izquierdos.'],
  v_coffee: ['Colossal Machine', 'Máquina Colosal'], vd_coffee: ['Coffee machine. Has not slept since 1987.', 'Cafetera. No duerme desde 1987.'],
  v_planet: ['World Breaker', 'Rompemundos'], vd_planet: ['A planet that breaks planets. Family dinners are tense.', 'Un planeta que rompe planetas. Cenas familiares tensas.'],
  evolved: ['PROMOTED!', '¡ASCENSO!'],
  // abilities
  a_hop: ['Hop', 'Salto'], ad_hop: ['Jump, then land on somebody', 'Salta y cae sobre alguien'], a_dash: ['Clean-up on aisle 3', 'Limpieza en pasillo 3'], ad_dash: ['Unstoppable charge', 'Embestida imparable'], a_wave: ['Tsunami', 'Tsunami'], ad_wave: ['Splash everything around you', 'Salpica todo a tu alrededor'], a_hammer: ['Leg day', 'Día de pierna'], ad_hammer: ['Hammer punch in front', 'Puñetazo martillo al frente'], a_magnet: ['Between the cushions', 'Entre los cojines'], ad_magnet: ['Giant magnet', 'Imán gigante'], a_giant: ['Growth spurt', 'Estirón'], ad_giant: ['Giant mode', 'Modo gigante'], a_shield: ['Do not disturb', 'No molestar'], ad_shield: ['Invulnerable nap', 'Siesta invulnerable'], a_thrusters: ['Toast launch', 'Tostada al aire'], ad_thrusters: ['Fly, then slam down', 'Vuela y aplasta'], a_lowgrav: ['Bubble', 'Burbuja'], ad_lowgrav: ['Gravity becomes optional', 'La gravedad es opcional'], a_multi: ['QUACK', 'CUAC'], ad_multi: ['Double rewards, loudly', 'Recompensas dobles, a gritos'], a_shred: ['Spin cycle', 'Centrifugado'], ad_shred: ['Shreds everything beside you', 'Tritura todo a tu lado'], a_caffeine: ['Triple espresso', 'Triple expreso'], ad_caffeine: ['Free turbo for a while', 'Turbo gratis un rato'], a_worldbreak: ['Identity crisis', 'Crisis de identidad'], ad_worldbreak: ['All of the above', 'Todo lo anterior'],
  // upgrades
  u_engine: ['Engine', 'Motor'], ud_engine: ['Faster', 'Más velocidad'], u_turbo: ['Turbo', 'Turbo'], ud_turbo: ['Stronger turbo', 'Turbo más fuerte'], u_wheels: ['Wheels', 'Ruedas'], ud_wheels: ['Grip and pickup', 'Agarre y salida'], u_armor: ['Armor', 'Blindaje'], ud_armor: ['More health', 'Más vida'], u_impact: ['Impact', 'Impacto'], ud_impact: ['Break bigger things', 'Rompe cosas más grandes'], u_cargo: ['Cargo', 'Carga'], ud_cargo: ['More goat food', 'Más comida para la cabra'], u_magnet: ['Magnet', 'Imán'], ud_magnet: ['Coins come to you', 'Las monedas vienen a ti'], u_coins: ['Greed', 'Avaricia'], ud_coins: ['More coins', 'Más monedas'], u_energy: ['Battery', 'Batería'], ud_energy: ['Turbo recharges faster', 'El turbo recarga antes'], u_ability: ['Talent', 'Talento'], ud_ability: ['Better ability', 'Mejor habilidad'],
  s_speed: ['Speed', 'Velocidad'], s_power: ['Power', 'Potencia'], s_hp: ['Health', 'Vida'], s_turn: ['Turning', 'Giro'], s_cargo: ['Cargo', 'Carga'],
  // worlds
  w_bedroom: ['Bedroom Chaos', 'Caos en el Cuarto'], wd_bedroom: ['Somebody said “tidy your room”.', 'Alguien dijo «ordena tu cuarto».'], w_backyard: ['Backyard Madness', 'Locura en el Jardín'], wd_backyard: ['The gnomes knew this day would come.', 'Los gnomos sabían que llegaría este día.'], w_suburbs: ['Suburban Crash', 'Choque Residencial'], wd_suburbs: ['Neighbourhood watch is watching. Helplessly.', 'La vigilancia vecinal vigila. Impotente.'], w_downtown: ['Downtown Rampage', 'Furia en el Centro'], wd_downtown: ['Tall buildings, poor balance.', 'Edificios altos, poco equilibrio.'], w_industrial: ['Industrial Mayhem', 'Caos Industrial'], wd_industrial: ['0 days since last accident.', '0 días desde el último accidente.'], w_desert: ['Desert Wasteland', 'Desierto Olvidado'], wd_desert: ['Nothing for miles. Now slightly less.', 'Nada en kilómetros. Y ahora, menos.'], w_neon: ['Neon City', 'Ciudad Neón'], wd_neon: ['The future is bright. Too bright. Ow.', 'El futuro brilla. Demasiado. Ay.'], w_frozen: ['Frozen Kingdom', 'Reino Helado'], wd_frozen: ['Brakes sold separately.', 'Frenos no incluidos.'], w_volcano: ['Volcano Island', 'Isla Volcán'], wd_volcano: ['All-inclusive. Including lava.', 'Todo incluido. Lava también.'], w_orbital: ['Orbital Base', 'Base Orbital'], wd_orbital: ['Ministry headquarters. Bring a planet.', 'Sede del Ministerio. Traiga un planeta.'],
  m_ramps: ['Ramps', 'Rampas'], m_geysers: ['Geysers', 'Géiseres'], m_traffic: ['Traffic', 'Tráfico'], m_domino: ['Falling towers', 'Torres dominó'], m_conveyor: ['Chain reactions', 'Reacciones en cadena'], m_tornado: ['Tornadoes', 'Tornados'], m_boost: ['Boost lanes', 'Aceleradores'], m_ice: ['Ice', 'Hielo'], m_lava: ['Lava', 'Lava'], m_lowgrav: ['Low gravity', 'Baja gravedad'],
  // objectives
  o_any: ['Smash things', 'Rompe cosas'], o_smash: ['Smash: {x}', 'Rompe: {x}'], o_tier: ['Smash something huge', 'Rompe algo enorme'], o_combo: ['Reach combo {n}', 'Llega a combo {n}'], o_sell: ['Feed cargo to the goat', 'Dale tu carga a la cabra'], o_enemy: ['Wreck Ministry cleaners', 'Destroza limpiadores del Ministerio'], o_level: ['Reach level {n}', 'Llega al nivel {n}'],
  o_mech_geysers: ['Ride the geysers', 'Vuela con los géiseres'], o_mech_domino: ['Let towers do the work', 'Que las torres trabajen por ti'], o_mech_conveyor: ['Smash with explosions', 'Rompe con explosiones'], o_mech_tornado: ['Fly in a tornado', 'Vuela en un tornado'], o_mech_boost: ['Use boost lanes', 'Usa los aceleradores'], o_mech_ice: ['Drift on ice (seconds)', 'Derrapa en hielo (segundos)'], o_mech_lava: ['Survive eruptions', 'Sobrevive a erupciones'], o_mech_lowgrav: ['Big jumps', 'Saltos largos'],
  o_boss: ['Defeat {x}', 'Derrota a {x}'], o_free: ['World wrecked. Smash freely!', 'Mundo destrozado. ¡Rompe a gusto!'], objectiveDone: ['Done! +{n}', '¡Hecho! +{n}'],
  // enemies and bosses
  b_vacuum: ['Sir Sucks-a-Lot', 'Don Aspirón'], bd_vacuum: ['Head of Carpets', 'Jefe de Alfombras'], b_digger: ['Digby, Who Lost His Keys', 'Cavador, el de las llaves perdidas'], bd_digger: ['Has dug up three countries', 'Ha levantado tres países'], b_shredder: ['The Red-Tape Reaper', 'La Segadora de Papeleo'], bd_shredder: ['Shreds first, reads later', 'Primero tritura, luego lee'], b_fortress: ['The Chairman', 'El Sillón Presidencial'], bd_fortress: ['Castle. Rented by the hour.', 'Castillo. Alquilado por horas.'], b_hrbot: ['Overtime', 'Don Horas Extra'], bd_hrbot: ['“We need to talk.”', '«Tenemos que hablar».'], b_cactusking: ['King Palm', 'El Rey Palmera'], bd_cactusking: ['Wanted for hugging', 'Buscado por dar abrazos'], b_djball: ['DJ Mandatory Fun', 'DJ Diversión Obligatoria'], bd_djball: ['Plays only the first ten seconds', 'Solo pone los primeros diez segundos'], b_penguin: ['The Founder', 'El Fundador'], bd_penguin: ['He is late for a meeting', 'Llega tarde a una reunión'], b_volcanolegs: ['Hot Desk', 'Bidón Calentito'], bd_volcanolegs: ['Nobody asked for the legs', 'Nadie pidió las patas'], b_machine: ['The Minister of Order', 'El Ministro del Orden'], bd_machine: ['Alphabetised himself', 'Se ordenó a sí mismo alfabéticamente'],
  boss: ['BOSS', 'JEFE'], phase: ['PHASE {n}', 'FASE {n}'], dizzy: ['DIZZY! HIT IT!', '¡MAREADO! ¡DALE!'], wave: ['WAVE {n}', 'OLEADA {n}'], erupt: ['ERUPTION!', '¡ERUPCIÓN!'], recovered: ['Recovered', 'Recuperado'], wrecked: ['WRECKED', 'DESTROZADO'], cargoFull: ['Nothing else fits! Fire it or sell it', '¡No cabe más! Dispáralo o véndelo'], bought: ['Gary bought your {x}! +{n}', '¡Te ha comprado el {x}! +{n}'], monster: ['YOU BECAME A', 'TE CONVERTISTE EN'], pieces: ['{n} pieces of evidence', '{n} pruebas del delito'], fireAll: ['FIRE EVERYTHING!', '¡FUEGO A TODO!'], hintStick: ['You wear what you wreck. More junk, more power', 'Llevas puesto lo que rompes. Más trastos, más fuerza'], hintFire: ['Fire everything you are wearing', 'Dispara todo lo que llevas encima'], goatPaid: ['Gary ate it! +{n}', '¡Se lo ha comido! +{n}'], secret: ['Golden gnome! +5 ducks', '¡Gnomo de oro! +5 patos'], secretOld: ['Golden gnome!', '¡Gnomo de oro!'],
  // modes
  mode_battle: ['Battle', 'Batalla'], md_battle: ['10 junk monsters. One leaves.', '10 monstruos de chatarra. Sale uno.'], stormMoves: ['The storm is closing!', '¡La tormenta se cierra!'], elim: ['WRECKED!', '¡DESTROZADO!'], leftN: ['{n} left', 'Quedan {n}'], crown: ['LAST JUNK STANDING', 'EL ÚLTIMO TRASTO EN PIE'], you: ['YOU', 'TÚ'], theStorm: ['The storm', 'La tormenta'], ofTen: ['of 10', 'de 10'], kills: ['{n} wrecked', '{n} destrozados'],
  mode_campaign: ['Campaign', 'Campaña'], md_campaign: ['Ten worlds, ten bosses', 'Diez mundos, diez jefes'], mode_timetrial: ['Time Attack', 'Contrarreloj'], md_timetrial: ['90 seconds of nonsense', '90 segundos de disparate'], mode_survival: ['Survival', 'Supervivencia'], md_survival: ['Waves of furious appliances', 'Oleadas de electrodomésticos furiosos'], mode_endless: ['Endless', 'Infinito'], md_endless: ['It only gets worse', 'Solo puede ir a peor'], mode_free: ['Free Smash', 'Destrucción libre'], md_free: ['No timer, no enemies, no regrets', 'Sin reloj, sin enemigos, sin remordimientos'], mode_daily: ['Daily Nonsense', 'Disparate diario'], md_daily: ['Different every day: {x}', 'Distinto cada día: {x}'], best: ['Best', 'Récord'], goal: ['Goal', 'Meta'], unlockAt: ['Level {n}', 'Nivel {n}'],
  mod_giant: ['you are huge', 'eres enorme'], mod_lowgrav: ['low gravity', 'baja gravedad'], mod_ice: ['ice everywhere', 'hielo por todas partes'], mod_fast: ['too fast', 'demasiado rápido'], mod_boomy: ['things explode', 'las cosas explotan'], mod_coins: ['double coins', 'monedas dobles'],
  // results
  resWorld: ['WORLD WRECKED!', '¡MUNDO DESTROZADO!'], resTime: ['TIME!', '¡TIEMPO!'], resDead: ['YOU GOT TIDIED UP', 'TE HAN RECOGIDO'], score: ['Score', 'Puntos'], smashed: ['Things smashed', 'Cosas rotas'], bestCombo: ['Best combo', 'Mejor combo'], earned: ['Coins earned', 'Monedas'], record: ['NEW RECORD!', '¡NUEVO RÉCORD!'], dailyDone: ['Daily goal reached! +5 ducks', '¡Meta diaria superada! +5 patos'], ending: ['The Ministry of Excessive Order is now a pile. A tidy pile, somehow.', 'El Ministerio del Orden Excesivo es ahora un montón. Ordenado, curiosamente.'],
  adDouble: ['Double coins', 'Duplicar monedas'], adRevive: ['Revive', 'Revivir'], adFail: ['No ad available right now', 'No hay anuncio disponible'],
  damage: ['Property damage', 'Daños materiales'],
  // missions & trophies
  daily: ['Today', 'Hoy'], weekly: ['This week', 'Esta semana'], claim: ['Claim', 'Cobrar'], done: ['Done', 'Hecho'], ms_smashed: ['Smash {n} things', 'Rompe {n} cosas'], ms_enemies: ['Wreck {n} cleaners', 'Destroza {n} limpiadores'], ms_sells: ['Feed the goat {n} times', 'Alimenta a la cabra {n} veces'], ms_bestCombo: ['Reach combo {n}', 'Llega a combo {n}'], ms_levels: ['Gain {n} levels', 'Sube {n} niveles'], ms_tier4: ['Smash {n} huge things', 'Rompe {n} cosas enormes'], ms_airtime: ['{n} seconds in the air', '{n} segundos en el aire'], ms_bosses: ['Defeat {n} bosses', 'Derrota a {n} jefes'], ms_score: ['Score {n} in one run', 'Haz {n} puntos en una partida'],
  gift: ['The goat saved you some coins: +{n}', 'La cabra te ha guardado monedas: +{n}'],
  // customisation
  c_paint: ['Paint', 'Pintura'], c_wheels: ['Wheels', 'Ruedas'], c_topper: ['Hat', 'Sombrero'], c_spoiler: ['Spoiler', 'Alerón'], c_sticker: ['Face', 'Cara'], c_trail: ['Trail', 'Estela'], c_fx: ['Smash effect', 'Efecto'], upgrades: ['Upgrades', 'Mejoras'], vehicles: ['Vehicles', 'Vehículos'], style: ['Style', 'Estilo'], ducks: ['Rubber ducks: earned from bosses, missions and golden gnomes', 'Patitos: se ganan con jefes, misiones y gnomos de oro'],
  // settings
  music: ['Music', 'Música'], sfx: ['Effects', 'Efectos'], graphics: ['Graphics', 'Gráficos'], q_auto: ['Auto', 'Auto'], q_low: ['Low', 'Baja'], q_medium: ['Medium', 'Media'], q_high: ['High', 'Alta'], motion: ['Reduce camera motion', 'Reducir movimiento de cámara'], assist: ['Driving assist', 'Asistencia de conducción'], autoGas: ['Auto-accelerate (touch)', 'Acelerar solo (táctil)'], sens: ['Steering sensitivity', 'Sensibilidad de giro'], language: ['Language', 'Idioma'], fullscreen: ['Fullscreen', 'Pantalla completa'], reset: ['Erase progress', 'Borrar progreso'], resetSure: ['Erase everything? This cannot be undone.', '¿Borrarlo todo? No se puede deshacer.'], yes: ['Yes, erase it', 'Sí, borrar'], no: ['No!', '¡No!'],
  prestige: ['Start over, richer', 'Empezar de nuevo, con más dinero'], prestigeInfo: ['Back to level 1 with +25% coins forever. You keep your style and trophies.', 'Vuelves al nivel 1 con +25 % de monedas para siempre. Conservas estilo y trofeos.'], prestigeGo: ['Do it', 'Hazlo'],
  loadFail: ['Could not load that place. Check your connection.', 'No se ha podido cargar ese lugar. Revisa tu conexión.'],
  noWebgl: ['This game needs WebGL. Try another browser.', 'Este juego necesita WebGL. Prueba otro navegador.'],
};

/** The Ministry of Excessive Order press office. */
const NEWS: [string, string][] = [
  ['MINISTRY OF EXCESSIVE ORDER: “The planet was perfectly tidy until this morning.”', 'MINISTERIO DEL ORDEN EXCESIVO: «El planeta estaba perfectamente ordenado hasta esta mañana».'],
  ['Local goat eats evidence, asks for dessert.', 'Una cabra se come las pruebas y pide postre.'],
  ['Experts confirm: that was load-bearing.', 'Los expertos lo confirman: eso sujetaba algo.'],
  ['Traffic cone resigns: “I was not told about the monster.”', 'Dimite un cono de tráfico: «Nadie me habló del monstruo».'],
  ['Weather: cloudy with a chance of furniture.', 'El tiempo: nuboso con posibilidad de muebles.'],
  ['Insurance company changes name, moves to the sea.', 'Aseguradora cambia de nombre y se muda al mar.'],
  ['Gnome union calls emergency meeting. Nobody can reach the table.', 'El sindicato de gnomos convoca reunión urgente. Nadie llega a la mesa.'],
  ['Scientists baffled: sofa overtakes ambulance.', 'Científicos perplejos: un sofá adelanta a una ambulancia.'],
  ['Lost sock found. It asks for privacy.', 'Aparece el calcetín perdido. Pide intimidad.'],
  ['Ministry deploys 400 vacuum cleaners. 399 are stuck under a sofa.', 'El Ministerio despliega 400 aspiradoras. 399, atascadas bajo un sofá.'],
  ['Cow denies everything.', 'Una vaca lo niega todo.'],
  ['Poll: 9 in 10 buildings would rather not.', 'Encuesta: 9 de cada 10 edificios prefieren que no.'],
  ['Sun admits it “saw everything”, will not testify.', 'El sol admite que «lo vio todo», pero no declarará.'],
  ['Breaking: yes.', 'Última hora: roto.'],
];

let lang: Lang = 'en';
export const setLang = (l: string): void => { lang = (LANGS as readonly string[]).includes(l) ? (l as Lang) : 'en'; if (typeof document !== 'undefined') document.documentElement.lang = lang; };
export const getLang = (): Lang => lang;
export const detectLang = (): Lang => { for (const l of navigator.languages ?? [navigator.language]) { const k = l.slice(0, 2).toLowerCase(); if ((LANGS as readonly string[]).includes(k)) return k as Lang; if (['ca', 'gl', 'eu'].includes(k)) return 'es'; } return 'en'; };
const col = (): number => LANGS.indexOf(lang);
export const tr = (key: string, v?: Record<string, string | number>): string => {
  let s = T[key]?.[col()] ?? T[key]?.[0] ?? key;
  if (v) for (const k in v) s = s.replace(`{${k}}`, String(v[k]));
  return s;
};
export const objName = (id: string): string => objDef(id)[lang];
/** Names whatever the player has turned into: the three most impressive things they are wearing. */
export const monsterName = (ids: string[]): string => {
  const n = new Map<string, number>(); for (const i of ids) n.set(i, (n.get(i) ?? 0) + 1);
  const seen = new Set<string>(), top: string[] = []; for (const [i] of [...n].sort((a, b) => objDef(b[0]).tier - objDef(a[0]).tier || b[1] - a[1])) { const w = NICKS[i]?.[col()] ?? i; if (!seen.has(w)) { seen.add(w); top.push(w); } if (top.length === 3) break; }
  return top.join('-');
};
export const news = (i: number): string => NEWS[i % NEWS.length][col()];
export const NEWS_COUNT = NEWS.length;
export const allKeys = T;
