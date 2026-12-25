// El text de cada estampat: surt del catàleg, i aquí només hi ha com es reparteix.
const TERRA = '#b4583f';
const cur = (s, y, m = 104, max = 1180) => [s, 700, y, m, { i: 1, c: TERRA, max }];
const gran = (s, y, m = 250, max = 1240) => [s, 700, y, m, { max }];
const nota = (w, s, y) => [`${w} · ${s}`, 700, y, 46, { fam: 'Inter', c: '#4b5361', max: 1200 }];
const ESPECIAL = {
  'coses-que-s-escalfen-de-seguida': ["Coses que s'escalfen", 'de seguida'], 'coses-que-es-veuen-millor-de-lluny': ['Coses que es veuen', 'millor de lluny'],
  'coses-que-no-serveixen-per-a-res': ['Coses que no serveixen', 'per a res'], 'coses-que-perden-el-fil': ['Coses que perden', 'el fil'],
};
const DUES = { 'mes-inutil-que-un-cendrer-de-moto': ['Ets més inútil que', 'un cendrer de moto'], gamarus: ['Sembles un mussol savi,', 'però ets un gamarús'], 'mes-cara-que-esquena': ['Tens més cara', 'que esquena'], 'mes-pesat-que-una-vaca-en-bracos': ['Ets més pesat que', 'una vaca en braços'] };
const FEMENI = { apalancat: 'apalancada', incompres: 'incompresa', lletraferit: 'lletraferida', pinxo: 'pinxa', somiador: 'somiadora' };

exports.davant = (p, minus) => {
  const s = p.slug;
  if (ESPECIAL[s]) return { dib: '100 330', linies: [gran(ESPECIAL[s][0], 130, 128), cur(ESPECIAL[s][1], 262, 122)] };
  if (DUES[s]) return { linies: [cur(DUES[s][0], 740), gran(DUES[s][1], 940, 220)] };
  if (s === 'sense-cafe-no-soc-persona') return { linies: [gran('Sense cafè no soc persona.', 780, 200), cur('Amb cafè, tampoc gaire.', 910, 96)] };
  if (s === 'picaflor-desorientat') return { esc: .9, dib: '295 76', linies: [cur('Soc un', 730), gran('picaflor', 934, 226), ['desorientat', 700, 1058, 130, { i: 1, max: 1240 }], cur(p.tagline, 1166, 74)] };
  const L = [cur(p.intro, 740), gran(minus(p), 962)];
  if (p.tagline) L.push(p.category === 'amor' ? nota(minus(p), p.tagline, 1100) : cur(p.tagline, 1106, 84, 1240));
  return { linies: L };
};
exports.darrere = (p, minus) => {
  const m = (p.phonetic || '').match(/^(\[[^\]]*\])?\s*(.*)$/); const fem = FEMENI[p.slug];
  return { word: p.slug === 'planeta-piruleta' ? 'viure al planeta piruleta' : minus(p), ipa: m[1] || '', cat: (fem ? fem + ', ' : '') + m[2], def1: p.def1, def2: p.def2 };
};
