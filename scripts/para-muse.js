// Acaba el paquet d'Instagram: posa a cada carpeta de para-muse/ el text i el text alternatiu, i en fa la taula (CSV i JSON) i el calendari visual (HTML).
// Execució: node scripts/para-muse.js  (després de scripts/calendari.js, calendari-reels.js, reels-nous.js i els dos de sellamapaco/taller)
const fs = require('fs'), path = require('path');
const G = require('./calendari'), K = require('../sellamapaco/taller/calendario'), { creditos, razas, pelajes } = require('../sellamapaco/taller/datos'), { sexo } = require('../sellamapaco/web/assets/pinta.js');
const { REELS, carpetaReel } = require('./reels-nous');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'para-muse'), COL = Object.fromEntries(require('../data/site.json').colors.map((c) => [c.id, c.name.toLowerCase()]));
const DIES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], dia = (d) => DIES[new Date(`${d}T12:00:00Z`).getUTCDay()];

// ---- El Glopet
const cita = (x) => (x.includes('«') ? `“${x}”` : `«${x}»`);
const nomTassa = (s) => { const c = G.CAT[s]; return c.intro ? `${c.intro} ${c.name.toLowerCase()}` : c.name; };
const altTassa = (s) => `Tassa blanca amb l'interior i la nansa de color ${COL[G.CAT[s].defaultColor]} i el text «${nomTassa(s)}»`;
function altG(p) {
  const c = G.CAT[p.tassa];
  if (p.tipus === 'paraula') return [p.ganxo, `Definició de «${c.name.toLowerCase()}»: 1. ${c.def1} 2. ${c.def2}`, `${altTassa(p.tassa)}.`, `«${p.final}» i la mateixa tassa vista per darrere.`];
  if (p.tipus === 'frase') return [`${cita(`${p.frase} ${p.cop}`)}, amb una tassa a sota.`, `${altTassa(p.tassa)}.`];
  if (p.tipus === 'llista') return [`${p.titol}${/[?!]$/.test(p.titol) ? '' : '.'} Portada amb una tassa.`, ...p.elements.map(([a, b]) => (p.compara ? `En lloc de «${a}», digues «${b}».` : `${/^«/.test(a) ? a : `«${a}»`} ${b}`)), `«${p.final}» i una tassa.`];
  if (p.tipus === 'endevina') return [`Què vol dir «${p.paraula}»? ${p.opcions.map((o, i) => `${'ABC'[i]}. ${o}.`).join(' ')}`, `Resposta: ${'ABC'[p.bona]}. ${p.explica}`, p.final];
  return [p.mode === 'rafega' ? `Vídeo: una tassa gira i canvia de paraula: ${p.paraules.map(([s, d]) => `${G.CAT[s].name.toLowerCase()} (${d})`).join(', ')}.` : p.mode === 'endevina' ? `Vídeo: endevinalla. Què vol dir «${G.CAT[p.tassa].name.toLowerCase()}»? ${p.opcions.map((o, i) => `${'ABC'[i]}. ${o}.`).join(' ')} La tassa gira i surt la resposta.` : `Vídeo: ${altTassa(p.tassa).toLowerCase()} gira i ensenya la definició.`];
}
const HIST_G = { paraula: 'Compártela en la historia y añade la pegatina de mención con el texto «Etiqueta\'l».', frase: 'Compártela en la historia tal cual.', llista: 'Compártela en la historia con una encuesta: «En sabies totes?» Sí / No.', endevina: 'Sube la primera imagen a la historia con la pegatina de cuestionario (A, B, C).', reel: 'Comparte el reel en la historia al día siguiente por la mañana.' };
const glopet = G.CAL.map((p) => ({ cuenta: '@elglopet', web: 'El Glopet', idioma: 'catalán', fecha: p.data, hora: p.hora, formato: p.tipus === 'reel' ? 'Reel' : 'Carrusel', sonido: p.tipus === 'reel' ? 'añadir' : undefined, tema: p.portada || p.titol || p.ganxo || (p.frase && `${p.frase} ${p.cop}`) || `Què vol dir «${p.paraula}»?`, texto: `${p.text}\n\n${p.tags.join(' ')}`, alt: altG(p), historia: HIST_G[p.tipus], dir: G.carpeta(p) }));

// Els reels divulgatius (data/reels.js): el vídeo explicat amb paraules, per a qui no el pot veure
const net = (x) => x.replace(/\*\*/g, ''), parells = (L, u) => L.map(([a, b]) => `${a} ${u} ${b}`).join(' ');
const VIDEO = {
  mapa: (p) => `mapa animat. ${p.llocs.map(([l, , , m]) => `${l}: ${m}`).join('. ')}.`, traductor: (p) => `${p.fixa ? `la resposta sempre és «${p.fixa}». ` : ''}${p.parells.map(([a, b]) => `${p.diu}: ${a} ${p.vol}: ${b}`).join(' ')}`,
  marxem: (p) => `un rellotge avança. ${p.hores.map((h) => `A les ${h[0]}, ${h[1]} ${h[2]}`).join(' ')}`, trucada: (p) => `una trucada que no s'acaba mai. ${p.frases.join(' ')}`, emoji: (p) => `endevinalla amb emojis. Les respostes: ${p.reptes.map((r) => r[1].toLowerCase()).join(', ')}.`,
  tortell: (p) => `un tortell de Reis. ${p.passos.map(net).join(' ')}`, tombs: (p) => `animals que donen tres voltes a una església. ${p.passos.map(net).join(' ')}`, candelera: (p) => `pluja i sol. ${p.passos.map(net).join(' ')}`, quaresma: (p) => `la Vella Quaresma perd les set cames, una per una. ${p.passos.map(net).join(' ')}`, crema: (p) => `una crema catalana que es trenca amb la cullera. ${p.passos.map(net).join(' ')}`,
  bateria: (p) => `una bateria que es buida. ${p.nivells.map(([n, a, b]) => `${n} %: ${a.toLowerCase()}. ${b}`).join(' ')}`, fred: (p) => `un termòmetre que baixa. ${p.nivells.map(([n, a, b]) => `${n} graus: ${a.toLowerCase()}. ${b}`).join(' ')}`, menjar: (p) => `una taula plena de menjar que es va buidant. ${p.nivells.map(([, a, b]) => `${a}: ${b}`).join(' ')}`, quantitat: (p) => `cada vegada cauen més croissants. ${p.nivells.map(([, a, b]) => `${a}: ${b}`).join(' ')}`, pluja: (p) => `cada vegada plou més. ${p.nivells.map(([, a, b]) => `${a.replace('!', '')}: ${b}`).join(' ')}`,
  hores: (p) => `un rellotge avança quart a quart. ${p.passos.map(([h, m, a, b]) => `${h}.${String(m).padStart(2, '0')}: ${a.toLowerCase()}. ${b}`).join(' ')}`, horesrepte: (p) => `quatre rellotges i la seva resposta. ${p.rondes.map(([h, m, a]) => `${h}.${m}: ${a.toLowerCase()}`).join('. ')}.`,
  karaoke: (p) => `un embarbussament per dir en veu alta, primer a poc a poc i després de pressa. ${p.linies.map((l) => l.join(' ').replace(/\|/g, '')).join(' ')}`, tria: (p) => `dues paraules i una de bona. Les bones: ${p.rondes.map((r) => r[r[2]].toLowerCase()).join(', ')}.`, animals: (p) => `animals i el so que fan en català. ${p.animals.map((a) => `${a[2]} ${a[3]}`).join(' ')}`,
  berenar: () => 'conversa per mòbil entre la Laia, de Barcelona, i l\'Aina, de Palma. Queden per berenar: l\'Aina hi va a les nou del matí i la Laia, a dos quarts de sis de la tarda.', encongeix: (p) => `frases llargues que es fan curtes. ${parells(p.passos, '→')}`,
};
glopet.push(...REELS.map((p) => ({ cuenta: '@elglopet', web: 'El Glopet', idioma: 'catalán', fecha: p.data, hora: p.hora, formato: 'Reel', serie: p.nomSerie, sonido: 'propio', tema: p.titol, texto: `${p.text}\n\n${p.tags.join(' ')}`, alt: [`Vídeo ${cita(p.titol)}: ${VIDEO[p.motor](p)} ${p.final}`], historia: p.historia, dir: carpetaReel(p) })));

// ---- Se llama Paco
const HIST_K = { raza: 'Compártela en la historia con la pegatina de pregunta: «¿Cómo se llama el tuyo?».', frase: 'Compártela en la historia tal cual.', nombres: 'Sube la portada a la historia con la pegatina de pregunta: «¿Cómo se llama el tuyo?».', reel: 'Comparte el reel en la historia al día siguiente por la mañana.' };
const autores = (L) => [...new Set(L.map((s) => creditos[s].autor))].join(', ');
function paco(p) {
  const t = K.por(p.perro), s = (x) => sexo(x, t.sexo), fr = `${s(t.inicio)} ${s(t.remate.join(' '))}`, P = p.tipo === 'raza' ? pelajes(t) : [t];
  const texto = `${p.texto}\n\nIlustración a partir de ${P.length > 1 ? 'fotos' : 'una foto'} de ${autores(P.map((x) => x.slug))} (CC BY 2.0).\n\n${p.tags.join(' ')}`, dibujo = `dibujo de un perro (${t.raza.toLowerCase()})`;
  const lista = (q, g) => K.NOM[q].grupos[g][2];
  const alt = p.tipo === 'raza' ? [`Cartel: «${fr}», con el ${dibujo}.`, `Ficha: Se llama ${t.nombre}. Trabajo: ${s(t.trabajo)} Le gusta: ${s(t.gusta)} No soporta: ${s(t.odia)}`, `Taza blanca con el cartel impreso. Texto: ${t.sexo === 'h' ? 'la tuya' : 'el tuyo'} sale de su foto.`, ...(P.length > 1 ? [`Tazas con otros ejemplos de ${t.raza.toLowerCase()}.`] : [])]
    : p.tipo === 'frase' ? [`Cartel: ${cita(`${p.a} ${p.b.join(' ')}`)}, con el ${dibujo}.`, `¿Y ${t.sexo === 'h' ? 'la tuya' : 'el tuyo'}, cómo se llama? Taza blanca con el ${dibujo}.`]
      : p.tipo === 'nombres' ? [`${p.titulo}. Portada con el ${dibujo}.`, `Nombres para perro: ${lista(...p.grupo)}.`, `Nombres para perra: ${lista(...p.grupo2)}.`, '¿Cuál le pega? Taza blanca con la ficha «Se llama…».'].map((x, i) => (i === 1 && p.grupo[0] === 'h' ? `Nombres para perra: ${lista(...p.grupo)}.` : i === 2 && p.grupo2[0] === 'm' ? `Nombres para perro: ${lista(...p.grupo2)}.` : x))
        : [`Vídeo: un ${dibujo} sale de su taza con la frase «${fr}». La taza gira y enseña su ficha: se llama ${t.nombre}.`];
  return { cuenta: 'Se llama Paco', web: 'Se llama Paco', idioma: 'castellano', fecha: p.fecha, hora: p.hora, formato: p.tipo === 'reel' ? 'Reel' : 'Carrusel', sonido: p.tipo === 'reel' ? 'añadir' : undefined, tema: p.titulo || (p.a ? `${p.a} ${p.b.join(' ')}` : fr), texto, alt, historia: HIST_K[p.tipo], dir: K.carpeta(p) };
}
const totes = [...glopet, ...K.CAL.map(paco)].sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora)), avisos = [];
for (const p of totes) {
  const F = fs.existsSync(p.dir) ? fs.readdirSync(p.dir) : []; p.archivos = p.formato === 'Reel' ? ['reel.mp4', 'portada.jpg'] : F.filter((f) => /^\d+\.jpg$/.test(f)).sort((a, b) => parseInt(a) - parseInt(b));
  const falta = p.formato === 'Reel' ? p.archivos.filter((f) => !F.includes(f)) : p.archivos.length === p.alt.length ? [] : [`${p.archivos.length} imágenes y ${p.alt.length} textos alternativos`];
  if (falta.length) avisos.push(`${path.basename(p.dir)}: falta ${falta.join(', ')}`); if (p.texto.length > 2200) avisos.push(`${p.fecha}: texto de ${p.texto.length} caracteres`); if (!fs.existsSync(p.dir)) continue;
  p.carpeta = path.relative(OUT, p.dir); fs.writeFileSync(path.join(p.dir, 'texto.txt'), p.texto + '\n'); fs.writeFileSync(path.join(p.dir, 'alt.txt'), p.alt.map((a, i) => (p.formato === 'Reel' ? a : `${i + 1}.jpg: ${a}`)).join('\n') + '\n');
}
for (const p of totes) if (totes.some((q) => q !== p && q.cuenta === p.cuenta && q.fecha === p.fecha)) avisos.push(`${p.fecha}: dues publicacions el mateix dia a ${p.cuenta}`);
const Q = (s) => `"${String(s).replace(/"/g, '""')}"`, cap = ['fecha', 'dia', 'hora', 'cuenta', 'formato', 'carpeta', 'archivos', 'texto', 'texto_alternativo', 'historia', 'sonido'];
fs.writeFileSync(path.join(OUT, 'calendario.csv'), '\ufeff' + [cap.join(','), ...totes.map((p) => [p.fecha, dia(p.fecha), p.hora, p.cuenta, p.formato, p.carpeta, p.archivos.join(' '), p.texto, p.alt.join(' | '), p.historia, p.sonido === 'propio' ? 'Ya lleva sonido: no añadas música' : p.sonido ? 'Añade música de la biblioteca de Instagram, baja' : ''].map(Q).join(','))].join('\r\n') + '\r\n');
const dades = totes.map(({ dir, web, ...p }) => ({ ...p, dia: dia(p.fecha) })); fs.writeFileSync(path.join(OUT, 'calendario.json'), JSON.stringify({ zona_horaria: 'Europe/Madrid', publicaciones: dades }, null, 1) + '\n');

// ---- Calendari visual
const plantilla = fs.readFileSync(path.join(__dirname, 'para-muse.html'), 'utf8');
fs.writeFileSync(path.join(OUT, 'calendario.html'), plantilla.replace('/*DATOS*/', `const DATOS=${JSON.stringify(dades).replace(/</g, '\\u003c')};`));
console.log(`${totes.length} publicaciones, del ${totes[0].fecha} al ${totes[totes.length - 1].fecha}.${avisos.length ? `\nAvisos:\n- ${avisos.join('\n- ')}` : ' Sin avisos.'}`);
