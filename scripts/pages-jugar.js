// Pàgines per jugar: «La frase del dia» (/frase-del-dia/) i el test de parlars
// «D'on és el teu català?» (/d-on-es-el-teu-catala/), amb una pàgina per resultat.
// Contingut: data/frase-del-dia.json i data/parlars.json. Imatges: scripts/jugar-imatges.js.
const fs = require('fs');
const path = require('path');
const { site, BY_SLUG, esc, icon } = require('./lib');
const { breadcrumbLd, breadcrumb, sectionHead } = require('./components');
const FRASES = require('../data/frase-del-dia.json');
const parlars = require('../data/parlars.json');

const FRASE_PATH = '/frase-del-dia/';
const PARLA_PATH = '/d-on-es-el-teu-catala/';
const json = (x) => JSON.stringify(x).replace(/</g, '\\u003c');

for (const [frase, emojis, , slug] of FRASES) {
  if (slug && !BY_SLUG[slug]) throw new Error(`Frase del dia: tassa desconeguda «${slug}» (${frase})`);
  for (const e of emojis) if (!fs.existsSync(path.join(__dirname, `../images/emoji/${e}.webp`))) throw new Error(`Frase del dia: falta images/emoji/${e}.webp (${frase})`);
}

function frasePage() {
  const crumbs = [{ name: 'Inici', path: '/' }, { name: 'La frase del dia', path: FRASE_PATH }];
  const main = `
<section class="joc-hero">
  <div class="container narrow">
    <div class="joc" data-joc data-url="${site.siteUrl}${FRASE_PATH}">
      <div class="joc__cap"><h1 class="joc__titol">La frase del dia</h1><p class="joc__num" data-joc-num></p></div>
      <noscript><p>El joc necessita JavaScript. També pots llegir les <a href="/idees-de-regal/frases-fetes-en-catala/">frases fetes en català</a>.</p></noscript>
      <div data-joc-taula hidden>
        <div class="joc__emojis" data-joc-emojis role="img" aria-label="Pista en emojis de la frase feta"></div>
        <p class="joc__paraules" data-joc-paraules aria-label="La frase"></p>
        <p class="sr-only" role="status" data-joc-avis></p>
        <p class="joc__vol" data-joc-vol hidden></p>
        <div class="joc__estat"><span data-joc-vides></span><button type="button" class="btn btn--link" data-joc-pista>Què vol dir? (pista)</button></div>
        <div class="joc__tecles" data-joc-tecles role="group" aria-label="Lletres"></div>
        <div class="joc__final" data-joc-final hidden>
          <h2 class="joc__final-titol" tabindex="-1" data-joc-titol></h2>
          <p class="joc__marca" data-joc-marca aria-hidden="true"></p>
          <p class="joc__dies" data-joc-dies></p>
          <div class="joc__botons">
            <button type="button" class="btn btn--light" data-joc-comparteix>Comparteix el resultat</button>
            <button type="button" class="btn btn--outline-light" data-joc-altra>Juga'n una altra</button>
          </div>
          <p class="joc__dema" data-joc-dema>Demà, una de nova. Torna quan facis el cafè.</p>
          <p class="joc__tassa" data-joc-tassa hidden>Aquesta frase també té tassa. <a href="/tasses/">Mira-la</a></p>
        </div>
      </div>
      <script type="application/json" data-joc-frases>${json(FRASES)}</script>
    </div>
  </div>
</section>
<section class="section">
  <div class="container narrow prose">
    <h2>Com es juga</h2>
    <p>Mira els emojis i endevina la frase feta. Tria lletres d'una en una: les que hi surten s'obren, i les que no compten com a error. En tens sis. Els accents no cal posar-los, i la ç és una lletra a part.</p>
    <p>Cada dia n'hi ha una de nova, la mateixa per a tothom. Quan acabis, pots compartir el resultat sense dir la resposta. El marcador es desa només al teu navegador.</p>
    <h2>Se t'ha quedat curt?</h2>
    <p>Llegeix <a href="/idees-de-regal/frases-fetes-en-catala/">24 frases fetes amb el que volen dir</a> i <a href="/idees-de-regal/refranys-catalans/">30 refranys</a>, prova <a href="/idees-de-regal/embarbussaments-en-catala/">els embarbussaments</a> o descobreix <a href="${PARLA_PATH}">d'on és el teu català</a>.</p>
  </div>
</section>`;
  return {
    path: FRASE_PATH,
    title: `Endevina la frase feta del dia · ${site.brand}`,
    description: 'Cada dia, una frase feta en català amagada en emojis. Endevina-la lletra a lletra, amb sis errors com a màxim, i comparteix el resultat. Gratuït i sense registre.',
    ogImage: '/images/jugar/frase-del-dia-og.jpg',
    jsonld: [breadcrumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'Game', name: 'La frase del dia', url: site.siteUrl + FRASE_PATH, inLanguage: 'ca', description: 'Joc diari per endevinar frases fetes en català a partir d\'emojis.', isAccessibleForFree: true, publisher: { '@type': 'Organization', name: site.brand, url: site.siteUrl + '/' } }],
    bodyClass: 'page-joc',
    pageScript: 'frase.js',
    main,
  };
}

const TITOL = 'D\'on és el teu català?';
const IDS = Object.keys(parlars.resultats);
const url = (id) => `${PARLA_PATH}${id}/`;
const img = (id, k) => `/images/jugar/${id}-${k}.jpg`;
for (const q of parlars.preguntes) for (const a of q.answers) for (const k of Object.keys(a.punts)) if (!parlars.resultats[k]) throw new Error(`Test de parlars: falta el resultat «${k}»`);
const NOTA = 'És un joc, no un examen. Els parlars es barregen, i a cada poble hi ha qui ho diu d\'una altra manera.';
const llista = (sense) => `<ul class="quiz-words">${IDS.filter((x) => x !== sense).map((x) => `<li><a href="${url(x)}">${esc(parlars.resultats[x].nom)}</a></li>`).join('')}</ul>`;

function parlaPage() {
  const crumbs = [{ name: 'Inici', path: '/' }, { name: TITOL, path: PARLA_PATH }];
  const n = parlars.preguntes.length;
  const main = `
<section class="quiz-hero">
  <div class="container narrow">
    <div class="quiz" data-quiz data-base="${PARLA_PATH}">
      <div data-quiz-intro>
        <h1 class="quiz__heading">${TITOL}</h1>
        <p class="quiz__lead">Tomàquet, tomata, tomaca o tomàtiga? Contesta ${n} preguntes com parles a casa i et direm d'on ve el teu català. Sense correu ni registre.</p>
        <button type="button" class="btn btn--light btn--lg" data-quiz-start>Comença el test ${icon('arrow')}</button>
        <noscript><p class="quiz__lead">El test necessita JavaScript. Més avall pots llegir com és cada parlar.</p></noscript>
      </div>
      <div data-quiz-play hidden>
        <p class="quiz__count" data-quiz-count></p>
        <div class="quiz__track" aria-hidden="true"><span data-quiz-bar></span></div>
        <h2 class="quiz__question" tabindex="-1" data-quiz-title></h2>
        <div class="quiz__answers" data-quiz-answers></div>
        <button type="button" class="btn btn--link" data-quiz-back>Torna enrere</button>
      </div>
    </div>
    <script type="application/json" data-quiz-data>${json(parlars.preguntes)}</script>
  </div>
</section>
<section class="section" aria-labelledby="parlars-title">
  <div class="container narrow">
    ${sectionHead('', 'Una llengua, molts accents', 'Cinc maneres de parlar català. Mira què té de propi cadascuna.', { id: 'parlars-title' })}
    ${llista()}
    <div class="prose"><p>${NOTA} Hi falta l'alguerès, que es parla a l'Alguer, a l'illa de Sardenya: allà, del tomàquet, en diuen <em>pomata</em>.</p>
    <p>Vols més paraules? Mira <a href="/idees-de-regal/com-es-diu-a-cada-lloc/">com es diu a cada lloc</a>.</p></div>
  </div>
</section>`;
  return {
    path: PARLA_PATH,
    title: `${TITOL} Test de parlars · ${site.brand}`,
    description: `Tomàquet, tomata, tomaca o tomàtiga? Contesta ${n} preguntes i descobreix si el teu català és central, nord-occidental, valencià, balear o rossellonès.`,
    ogImage: '/images/jugar/parlars-og.jpg',
    jsonld: [breadcrumbLd(crumbs)],
    bodyClass: 'page-quiz',
    pageScript: 'test.js',
    main,
  };
}

function parlaResult(id) {
  const r = parlars.resultats[id];
  const p = url(id);
  const full = site.siteUrl + p;
  const text = `El meu català és ${r.nom}, segons el test. I el teu?`;
  const crumbs = [{ name: 'Inici', path: '/' }, { name: TITOL, path: PARLA_PATH }, { name: r.nom.charAt(0).toUpperCase() + r.nom.slice(1), path: p }];
  const main = `
<div class="container">${breadcrumb(crumbs)}</div>
<section class="container result" data-result="${id}" data-base="${PARLA_PATH}" data-meva="El teu català és">
  <div class="result__copy">
    <p class="result__eyebrow" data-result-eyebrow>Resultat del test: català</p>
    <h1 class="result__word">${esc(r.nom)}</h1>
    <p class="result__def">Es parla ${esc(r.on.startsWith('el ') ? `al ${r.on.slice(3)}` : `a ${r.on}`)}.</p>
    <p class="result__text">${esc(r.text)}</p>
    <p class="result__text">${esc(r.tret)}</p>
    <p class="result__try"><a class="btn btn--primary btn--lg" href="${PARLA_PATH}">I el teu? Fes el test ${icon('arrow')}</a></p>
    <div class="result__share">
      <h2 class="result__share-title">Envia-ho a algú que parli diferent de tu</h2>
      <div class="result__share-row">
        <button type="button" class="btn btn--primary" data-share data-text="${esc(text)}" data-url="${full}" data-image="${img(id, 'story')}" hidden>Comparteix</button>
        <a class="btn btn--ghost" href="https://wa.me/?text=${encodeURIComponent(`${text} ${full}`)}" target="_blank" rel="noopener" data-share-wa>Envia per WhatsApp</a>
        <a class="btn btn--ghost" href="${img(id, 'story')}" download="el-meu-catala-${id}.jpg" data-share-img>Baixa la imatge per a stories</a>
      </div>
    </div>
  </div>
  <aside class="parla-mots" aria-labelledby="mots-title">
    <h2 id="mots-title">Paraules que et delaten</h2>
    <dl>${r.mots.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
    <p>A la dreta, com ho diuen en altres llocs.</p>
  </aside>
</section>
<section class="section section--tint" aria-labelledby="altres-title">
  <div class="container narrow">
    ${sectionHead('', 'Els altres parlars', NOTA, { id: 'altres-title' })}
    ${llista(id)}
    <p class="section-cta"><a class="btn btn--ghost btn--lg" href="${FRASE_PATH}">Juga a la frase del dia ${icon('arrow')}</a></p>
  </div>
</section>`;
  return {
    path: p,
    title: `El meu català és ${r.nom}. I el teu?`,
    description: `${r.tret} Fes el test i descobreix d'on és el teu català.`,
    ogImage: img(id, 'og'),
    noindex: true,
    bodyClass: 'page-result',
    pageScript: 'test.js',
    main,
  };
}

// Targetes per a la portada i l'índex de guies.
const JUGAR = [
  { href: FRASE_PATH, image: '/images/jugar/frase-del-dia.jpg', title: 'La frase del dia', text: 'Una frase feta amagada en emojis. Cada dia, una de nova.' },
  { href: PARLA_PATH, image: '/images/jugar/parlars.jpg', title: TITOL, text: `Tomàquet, tomata o tomaca? ${parlars.preguntes.length} preguntes i et direm d'on ve la teva manera de parlar.` },
];
const jugarCards = () => JUGAR.map((c) => `<li class="article-card"><a href="${c.href}"><img src="${c.image}" alt="" width="600" height="600" loading="lazy"><span><strong>${esc(c.title)}</strong><span>${esc(c.text)}</span></span></a></li>`).join('');

const jugarPages = () => [frasePage(), parlaPage(), ...IDS.map(parlaResult)];

module.exports = { jugarPages, jugarCards, FRASE_PATH, PARLA_PATH };
