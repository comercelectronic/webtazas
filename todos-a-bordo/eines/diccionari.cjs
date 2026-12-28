// Fa diccionari.js. Ús: node eines/diccionari.cjs <index.json de an-array-of-spanish-words> <es_50k.txt de FrequencyWords>
const fs = require('fs');
const net = (s) => s.normalize('NFD').replace(/n\u0303/g, 'ñ').replace(/[\u0300-\u036f]/g, '');
const bona = /^[a-jl-vx-zñ]{3,7}$/;
const totes = [...new Set(JSON.parse(fs.readFileSync(process.argv[2])).map(net).filter((w) => bona.test(w)))].sort();
const hi = new Set(totes);
// Paraules que el joc no ha de proposar mai (però que valen si algú les escriu).
const lletges = /^(put[aeo]|put(ill|it|on)|mierd|jod|foll|coñ|cojon|poll[aá]|cul[oa]|teta|pene|vagin|sex|porn|viol[aeo]|zorr|maric|cabron|verg|caga|cagu|mead|pedo|pedof|nazi|suicid|asesin|matar|mata|mate|muert|muer|morir|murio|droga|heroin|cocain|marihu|negrat|gilip|idiot|imbecil|estup|bastard|perra|ramer|prostit|desnud|orgas|eyacul|semen|cond[oó]n|violad|tortur|bomba|sangr|cadaver|sida|cancer|abort|jesu|dios|maldit|chup|mam[oa]n|carajo|pija|coger|pendej|puñet|escroto|testicul|nalg|erec|orin|racis|infiern|diabl|satan|demon|disp?ar|pistol|arma|guerr|drog|borrach|pechos|lujuri|amant|excit)/;
const noms = new Set('pedro maria jorge luis carlos marcos lucas mateo juan ana dan ben sam bel ala don san dia ese esa eso esta este esto eres era aca pues han has hay haz sus tus mis nos les las los del con una uno unos unas que por para como pero dude monsen virginia marcial angela carmen dolores julia julio rosa lola'.split(' '));
const comunes = [], vist = new Set();
for (const l of fs.readFileSync(process.argv[3], 'utf8').split('\n').slice(0, 11000)) {
  const w = net(l.split(' ')[0]);
  if (hi.has(w) && !vist.has(w) && !lletges.test(w) && !noms.has(w)) { vist.add(w); comunes.push(w); }
}
let ant = '', codi = '';
for (const w of totes) { let k = 0; while (k < ant.length && ant[k] === w[k]) k++; codi += k + w.slice(k); ant = w; }
fs.writeFileSync(__dirname + '/../diccionari.js', `// Generat per eines/diccionari.cjs. No l'editis a mà.
// TOTES: an-array-of-spanish-words (MIT). COMUNES: les de FrequencyWords d'Hermit Dave (CC BY-SA 4.0) que hi surten, de més a menys freqüent.
// Cada paraula: quantes lletres comparteix amb l'anterior i la resta.
const codi = '${codi}';
export const TOTES = [];
{ let a = ''; for (const [, k, r] of codi.matchAll(/(\\d)(\\D*)/g)) TOTES.push(a = a.slice(0, +k) + r); }
export const COMUNES = '${comunes.join(' ')}'.split(' ');
`);
console.log(totes.length, 'paraules;', comunes.length, 'comunes');
