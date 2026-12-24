// Publicaciones de Instagram: un carrusel de 2 imágenes (1080 × 1350) por taza.
//   1) la frase, para que se reenvíe sola   2) la taza por los dos lados
// Crea ../instagram/*.jpg y ../instagram/calendario.md.  Uso: npm run instagram   (PARTE=1/3 para repartir)
const fs = require('fs'), path = require('path');
const { abrir } = require('./render');
const lee = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '../datos', f)));
const S = lee('sitio.json'), T = lee('tazas.json'), F = Object.fromEntries(lee('frases.json').map((f) => [f.slug, f])), DIS = Object.fromEntries(require('./disenos').map((d) => [d.slug, d]));
const [parte, partes] = (process.env.PARTE || '1/1').split('/').map(Number);
const OUT = path.join(__dirname, '../instagram'); fs.mkdirSync(OUT, { recursive: true });
const b64 = (f) => `data:image/webp;base64,${fs.readFileSync(path.join(__dirname, '../web/img', f)).toString('base64')}`;
const cat = (id) => S.categorias.find((c) => c.id === id);
// Cinco publicaciones por semana, cada una el día que más le pega.
const DIAS = [['Lunes', '08:00'], ['Martes', '13:30'], ['Miércoles', '20:30'], ['Jueves', '20:30'], ['Domingo', '11:00']];
const PLAN = `ctrl-z-a-este-lunes podria-ser-un-silencio no-me-da-la-vida te-mando-un-beso croquetas
hasta-los-huevos el-santo-al-cielo a-que-voy-yo-y-lo-encuentro y-mira-que-es-dificil la-siesta
cafe-solo bingo-de-la-reunion veneno-casero contigo-saltan-chispas madrugar-extinguio-dinosaurios
primero-cafe autonomos tonto-el-que-lo-lea ya-voy come-un-poco-mas
san-cafe funciona-no-lo-toques vete-a-la-mierda-con-carino desparejados-pero-juntos con-cebolla
inserte-cafe corrijo-luego-existo apaga-la-luz sabes-demasiado chocolate-de-mis-churros
peligro-sin-cafe-muerdo paciencia-2-por-ciento muy-de-la-n de-todos-los-universos salchicha-interminable
anatomia-de-un-buen-dia hoy-no el-favorito-soy-yo mi-sitio-favorito me-abduce-el-sofa
idiomas-que-hablo empanada-mental lo-he-hecho-queriendo mas-que-al-jamon a-quien-madruga
esto-no-es-una-taza sin-prisa abrazos-los-justos sardinas-en-lata supervisor-de-obras`.split('\n').map((l) => l.split(' '));
const ORDEN = PLAN.flat(); if (new Set(ORDEN).size !== T.length || !ORDEN.every((s) => F[s])) throw new Error('El plan no cubre todas las tazas');
const MARCA = '<svg viewBox="0 0 126 138" style="display:inline-block;width:auto;height:1.25em;vertical-align:-.36em"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#2b0710" stroke-width="7"/><circle cx="50" cy="50" r="33" fill="#7a2e1d"/><path d="M26 42A26 26 0 0 1 44 25" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/><rect x="92" y="37" width="30" height="26" rx="11" fill="none" stroke="#2b0710" stroke-width="8"/><path d="M50 92V108" stroke="#7a2e1d" stroke-width="13" stroke-linecap="round"/><circle cx="50" cy="127" r="7.5" fill="#7a2e1d"/></svg>';
const LOGO = /o$/.test(S.marca) ? S.marca.slice(0, -1) + MARCA : S.marca;
const taza = (t, l, st) => `<div class="tz" style="${st}"><img src="${b64(`base/${DIS[t.slug].color}-${l}.webp`)}"><img class="m" src="${b64(`tazas/${t.slug}-${l}.webp`)}"></div>`;
const CSS = `<style>.p{position:relative;width:1080px;height:1350px;overflow:hidden;color:#2b0710;font-family:Dela}.logo{position:absolute;left:70px;top:64px;font-size:40px;line-height:1}.tz{position:absolute;isolation:isolate}.tz img{position:absolute;inset:0;width:100%}.m{mix-blend-mode:multiply}#q{position:absolute;left:70px;top:170px;width:940px;line-height:1.12;white-space:normal}#q span{display:block;text-wrap:balance}#q .k{margin-top:.32em}.f{position:absolute;left:70px;bottom:70px;width:480px;font:600 34px/1.25 Figtree}.h{position:absolute;left:70px;right:70px;top:160px;font-size:84px;line-height:1.08}</style>`;
const pie = (t) => `Mándasela a ${F[t.slug].para}.`.replace(' a el ', ' al ');
(async () => {
  if (parte === 1) {
    const TAG = { 'mala-leche': '#malaleche #ironia', humor: '#humor #frasesdivertidas', amor: '#amor #frasesdeamor', cafe: '#cafe #cafeteros', curro: '#trabajo #humordeoficina', familia: '#familia #amigas' };
    fs.writeFileSync(path.join(OUT, 'calendario.md'), `# Calendario de Instagram · ${S.marca}\n\n${ORDEN.length} publicaciones, 5 por semana, ${PLAN.length} semanas. Cada una es un carrusel: \`-1.jpg\` (la frase) y \`-2.jpg\` (la taza).\nLas horas son una propuesta de partida: ajústalas cuando Instagram te enseñe cuándo se conecta tu gente.\n\n**Lo que más importa mirar es «Compartidos», no los «me gusta».** Si una frase se reenvía mucho, repítela en historias y haz otra parecida.\n${PLAN.map((w, i) => `\n## Semana ${i + 1}\n${w.map((s, j) => { const t = T.find((x) => x.slug === s), n = String(ORDEN.indexOf(s) + 1).padStart(2, '0'), f = F[s]; return `\n### ${n} · ${DIAS[j][0]} ${DIAS[j][1]} · ${t.nombre}\n\nImágenes: \`${n}-${s}-1.jpg\`, \`${n}-${s}-2.jpg\`\n\n\`\`\`text\n${f.a} ${f.b}\n\n${pie(t)}\n\nY sí, tiene su taza: «${t.nombre}». Desliza para verla.\n\n#tazas #frases ${TAG[t.cat]}\n\`\`\`\n`; }).join('')}`).join('')}`);
  }
  const { b, pg } = await abrir({ width: 1080, height: 1350 });
  const foto = async (html, f) => { await pg.evaluate(async (h) => { document.body.innerHTML = h; await Promise.all([...document.images].map((i) => i.decode())); const q = document.querySelector('#q'); if (q) { let z = 150; do { q.style.fontSize = --z + 'px'; } while (z > 40 && (q.offsetHeight > +q.dataset.alto || q.scrollWidth > 940)); } }, CSS + html); await pg.screenshot({ path: path.join(OUT, f), type: 'jpeg', quality: 86 }); };
  for (const [i, s] of ORDEN.entries()) { if (i % partes !== parte - 1) continue; const t = T.find((x) => x.slug === s), f = F[s], c = cat(t.cat), n = String(i + 1).padStart(2, '0');
    await foto(`<div class="p" style="background:${c.fondo}"><div class="logo">${LOGO}</div><div id="q" data-alto="690"><span>${f.a}</span><span class="k" style="color:${c.acento}">${f.b}</span></div>${taza(t, 'a', 'width:520px;height:520px;right:-20px;bottom:-30px')}<div class="f">${pie(t)}</div></div>`, `${n}-${s}-1.jpg`);
    await foto(`<div class="p" style="background:${c.fondo}"><div class="logo">${LOGO}</div><div class="h">${t.nombre}</div>${taza(t, 'a', 'width:760px;height:760px;left:-20px;top:350px')}${taza(t, 'b', 'width:560px;height:560px;right:-10px;bottom:30px')}<div class="f" style="width:420px">Dibujo por delante, remate por detrás.</div></div>`, `${n}-${s}-2.jpg`); }
  await b.close();
})();
