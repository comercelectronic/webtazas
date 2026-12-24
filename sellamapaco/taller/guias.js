// Páginas pensadas para quien llega desde un buscador: nombres, regalos y recuerdo. Las llama web.js.
const fs = require('fs'), path = require('path'), lee = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '../datos', f), 'utf8'));
const NOMBRES = lee('nombres.json'), TEXTOS = lee('textos.json'), FRASES = lee('frases.json').frases;
const limpio = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');

module.exports = (u) => {
  const { pagina, esc, S, RZ, TODAS, precio, tema, card, dentro, escena, barra, mandos, propia } = u, por = (k) => RZ.find((t) => t.slug === k);
  // ---- Nombres para perros y para perras
  const nombres = (x) => {
    const N = NOMBRES[x], otro = NOMBRES[x === 'm' ? 'h' : 'm'], t = por(N.muestra), total = N.grupos.reduce((n, g) => n + g[2].split(', ').length, 0), f = (k) => `${limpio(NOMBRES[k].titulo)}.html`;
    pagina(f(x), { img: t.slug, color: t, t: `${N.t.replace('180', total)}`, d: N.d, migas: [[N.titulo, f(x)]], cuerpo: `
<section class="hero" data-zona><div class="ola" aria-hidden="true"></div><div class="dice"><h1><span>${N.titulo}. Se llama</span> <em data-nombre>${esc(t.nombre)}.</em></h1><p class="frase" data-frase>${esc(t.nombre)} es un ejemplo. <b>Abajo tienes ${total} más.</b></p>${mandos}</div>${escena(t, '')}
${barra(t)}</section>
<section class="band nombres"><div class="in"><p class="intro">${esc(N.intro)}</p>${N.grupos.map(([h, p, L]) => `<section><h2>${esc(h)}</h2><p>${esc(p)}</p><ul>${L.split(', ').map((n) => `<li><button type="button" data-pon="${esc(n)}" data-es="${x}">${esc(n)}</button></li>`).join('')}</ul></section>`).join('')}</div></section>
<section class="band como"><div class="in"><h2>Cómo elegirlo sin arrepentirse</h2><ol>${NOMBRES.consejos.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol></div></section>
<section class="band herm"><div class="in"><div><h2>¿Y si es ${x === 'm' ? 'perra' : 'perro'}?</h2><p>Hay otra lista entera, igual de larga.</p></div><a class="btn" href="${f(x === 'm' ? 'h' : 'm')}">${otro.titulo}</a></div></section>${propia('')}` });
  };
  nombres('m'); nombres('h');

  // ---- Regalos
  const fila = (L) => `<ul class="lista">${L.map((k) => card(por(k), '')).join('')}</ul>`;
  const preguntas = [
    ['No tengo una foto buena. ¿Vale cualquiera?', 'Casi. Que se le vea la cara de cerca y con luz. Si es una sorpresa, pídesela a alguien de la casa o búscala en su Instagram: seguro que hay cuatrocientas.'],
    ['¿Y si no sé qué frase poner?', 'Ponemos la de su raza. Si es un mestizo, «¿De qué raza es? De la familia» no falla.'],
    ['¿Cuánto tarda?', `De ${S.envio.min} a ${S.envio.max} días laborables. Si es para una fecha, dínoslo al pedirla y te confirmamos si llega.`],
  ];
  pagina('regalos-para-amantes-de-los-perros.html', { img: 'golden', t: `Regalos para amantes de los perros: 6 ideas por ${precio}`, d: `Regalos originales para quien quiere a su perro más que a su cuñado. Una taza con su perro, su nombre y su frase: ${precio}, envío incluido.`, migas: [['Regalos para amantes de los perros', 'regalos-para-amantes-de-los-perros.html']], cuerpo: `
<section class="band guia"><div class="in"><h1>Regalos para quien quiere más a su perro que a su cuñado</h1><p class="intro">A alguien que tiene perro no le regales nada para él. Regálale a su perro, pero en taza. Aquí tienes ideas según a quién se la vayas a dar.</p>
<h2>Para tu pareja, que dice que no le mima</h2><p>Lo dice con el perro encima, tapados los dos con la misma manta. Una frase que le pille y su foto con cara de no haber sido.</p>${fila(['galgo', 'cavalier', 'frances', 'labrador'])}
<h2>Para tu madre, que no quería perro</h2><p>Ahora le cocina arroz con pollo y te pregunta por él antes que por ti. Ponle el nombre del perro y, detrás, «Le gusta: la abuela».</p>${fila(['maltes', 'golden', 'cocker', 'caniche'])}
<h2>Para ese amigo que habla de su perro sin que nadie pregunte</h2><p>Ya que lo va a enseñar igual, que lo enseñe con una taza en la mano. Cuanta más mala leche tenga la frase, mejor.</p>${fila(['chihuahua', 'bullterrier', 'husky', 'ingles'])}
<h2>Para quien adoptó</h2><p>Los mestizos no salen en los catálogos, y por eso mismo esta taza les va tan bien. Se hace con su foto, así que sale él y no uno parecido.</p>${fila(['mestizo', 'galgo', 'podenco', 'bodeguero'])}
<h2>Para la veterinaria, la peluquera o el que te lo pasea</h2><p>Hay gente que conoce a tu perro mejor que tu familia. Una taza suya en el mostrador da las gracias todos los días.</p>
<h2>Para quien lo echa de menos</h2><p>Hay regalos que no van de reírse. Si su perro ya no está, mira <a href="recuerdo.html">cómo hacer una taza para recordarlo</a>.</p>
<h2>Lo que se suele preguntar</h2>${preguntas.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>${propia('')}` });

  // ---- Recuerdo: aquí no se bromea
  pagina('recuerdo.html', { img: 'mestizo', t: `Una taza para recordar a tu perro · ${S.marca}`, d: `Una taza con el retrato de tu perro, su nombre y las cosas que le gustaban. Para recordarlo cada mañana. ${precio}, envío incluido.`, migas: [['Una taza para recordarlo', 'recuerdo.html']], cuerpo: `
<section class="band guia"><div class="in"><h1>Una taza para recordarlo</h1><p class="intro">Cuando un perro se va, la casa hace menos ruido y se nota mucho. Hay quien guarda la correa y hay quien quiere verlo cada mañana. Para eso también hacemos tazas.</p>
<div class="paso">${dentro(TODAS.find((t) => t.slug === 'mestizo-lanudo'), '', { alt: 'Ejemplo de taza con el retrato de un perro' })}</div>
<h2>Sin bromas, si no quieres</h2><p>La frase la eliges tú. Puede ser una de las suyas de siempre o algo sencillo. Estas son algunas ideas:</p>
<ul class="ideas"><li>Aquí sigue. <b>En su sitio.</b></li><li>Catorce años <b>al lado.</b></li><li>El mejor perro. <b>El nuestro.</b></li><li>Nos enseñó <b>a salir a pasear.</b></li><li>Se llama Lola. <b>No se llamaba.</b></li></ul>
<h2>Detrás, lo que le gustaba</h2><p>Su nombre, su trabajo en la casa, lo que más le gustaba y lo que no soportaba. Son las cosas pequeñas que se olvidan antes, y da gusto tenerlas escritas.</p>
<h2>Si la foto es antigua</h2><p>No pasa nada si es de un móvil de hace diez años o de papel. Mándanos las que tengas y te diremos con sinceridad si se puede dibujar bien. Antes de imprimir te enseñamos el dibujo, y no seguimos hasta que lo reconozcas.</p>
<p><a class="btn" href="tu-perro.html">Empezar con su foto</a></p><p class="peque">${precio}, envío incluido. Si es un regalo para alguien, dínoslo y lo tratamos con cuidado.</p></div></section>` });

  // ---- Bloque de cada raza: texto propio y enlaces
  const raza = (t) => `<section class="band texto"><div class="in"><h2>Si tienes un ${esc(t.slug === 'mestizo' ? 'mestizo' : t.raza[0].toLowerCase() + t.raza.slice(1))}, ya lo sabes</h2><p>${esc(TEXTOS[t.slug])}</p><p>¿Es para regalar? Mira <a href="../regalos-para-amantes-de-los-perros.html">más ideas para quien tiene perro</a>. ¿Acaba de llegar y aún no se llama nada? Aquí hay <a href="../nombres-para-perros.html">nombres para perros</a> y <a href="../nombres-para-perras.html">nombres para perras</a>.</p></div></section>`;
  // ---- Frases que valen para cualquiera
  const sueltas = `<section class="band sueltas"><div class="in"><h2>Y estas valen para cualquiera</h2><p>Cortas, para un mensaje, un estado o el grupo de la familia.</p><ul>${FRASES.map((f) => { const s = `${f.a} ${f.b.join(' ')}`; return `<li><q>${esc(f.a)} <b>${esc(f.b.join(' '))}</b></q> <a href="https://wa.me/?text=${encodeURIComponent(s)}" target="_blank" rel="noopener" aria-label="Enviar por WhatsApp: ${esc(s)}">Enviar</a></li>`; }).join('')}</ul></div></section>`;
  return { raza, sueltas, extra: ['nombres-para-perros.html', 'nombres-para-perras.html', 'regalos-para-amantes-de-los-perros.html', 'recuerdo.html'] };
};
