// Test «Quina paraula catalana ets?» (/quina-paraula-ets/) i una pàgina per
// resultat, pensada per compartir. El contingut és a data/test.json.
const { site, BY_SLUG, esc, icon, productUrl, productImg, priceHtml, igOrderButton, SHOP, SHIPPING_LINE, DELIVERY, NINOTS, tema, teTassa, tassaViva } = require('./lib');
const { breadcrumb, breadcrumbLd, sectionHead, proposalBox } = require('./components');
const test = require('../data/test.json');

const BASE = '/quina-paraula-ets/';
const TITLE = 'Quina paraula catalana ets?';
const SLUGS = Object.keys(test.results);

const wordOf = (slug) => {
  if (!BY_SLUG[slug]) throw new Error(`Test: tassa desconeguda «${slug}»`);
  return BY_SLUG[slug].name.toLowerCase();
};
for (const { main, also } of test.questions.flatMap((q) => q.answers)) {
  for (const s of [main, also]) if (!test.results[s]) throw new Error(`Test: falta el resultat «${s}»`);
}

const resultUrl = (slug) => `${BASE}${slug}/`;
const imageUrl = (slug, kind) => `/images/test/${slug}-${kind}.jpg`;

function wordList(current) {
  return `<ul class="quiz-words">${SLUGS.filter((s) => s !== current).map((s) => `<li><a href="${resultUrl(s)}">${esc(wordOf(s))}</a></li>`).join('')}</ul>`;
}

function quizPage() {
  const crumbs = [{ name: 'Inici', path: '/' }, { name: TITLE, path: BASE }];
  const n = test.questions.length;
  const main = `
<section class="quiz-hero">
  <div class="container narrow">
    <div class="quiz" data-quiz>
      <div data-quiz-intro>
        <h1 class="quiz__heading">${TITLE}</h1>
        <p class="quiz__lead">Lletraferit, cagadubtes, cap de trons o tros de pa? Contesta ${n} preguntes i et direm quina paraula et defineix. Sense correu ni registre.</p>
        <button type="button" class="btn btn--light btn--lg" data-quiz-start>Comença el test ${icon('arrow')}</button>
        <noscript><p class="quiz__lead">El test necessita JavaScript. Més avall pots llegir totes les paraules.</p></noscript>
      </div>
      <div data-quiz-play hidden>
        <p class="quiz__count" data-quiz-count></p>
        <div class="quiz__track" aria-hidden="true"><span data-quiz-bar></span></div>
        <h2 class="quiz__question" tabindex="-1" data-quiz-title></h2>
        <div class="quiz__answers" data-quiz-answers></div>
        <button type="button" class="btn btn--link" data-quiz-back>Torna enrere</button>
      </div>
    </div>
    <script type="application/json" data-quiz-data>${JSON.stringify(test.questions).replace(/</g, '\\u003c')}</script>
  </div>
</section>
<section class="section" aria-labelledby="words-title">
  <div class="container narrow">
    ${sectionHead('', 'Ja saps quina paraula és algú altre?', 'Tria-la i envia-l\'hi. Segur que s\'hi reconeix.', { id: 'words-title' })}
    ${wordList()}
  </div>
</section>`;
  return {
    path: BASE,
    title: `${TITLE} Fes el test · ${site.brand}`,
    description: `Lletraferit, cagadubtes, somiador, cap de trons…? Contesta ${n} preguntes i descobreix quina paraula catalana et defineix. Test gratuït i sense registre.`,
    ogImage: '/images/test/portada-og.jpg',
    jsonld: [breadcrumbLd(crumbs)],
    bodyClass: 'page-quiz',
    pageScript: 'test.js',
    main,
  };
}

function resultPage(slug) {
  const p = BY_SLUG[slug];
  const r = test.results[slug];
  const word = wordOf(slug);
  const path = resultUrl(slug);
  const url = site.siteUrl + path;
  const said = `${p.intro} ${word}`;
  const shareText = `«${said}», segons el test de paraules catalanes. I tu, quina paraula ets?`;
  const crumbs = [{ name: 'Inici', path: '/' }, { name: TITLE, path: BASE }, { name: p.name, path }];
  const pal = (label, s) => `<div><dt>${label}</dt><dd><a href="${resultUrl(s)}">${esc(wordOf(s))}</a></dd></div>`;

  const main = `
<div class="container">${breadcrumb(crumbs)}</div>
<section class="container result" data-result="${slug}">
  <div class="result__copy">
    <p class="result__eyebrow" data-result-eyebrow>Resultat del test</p>
    <h1 class="result__word">${esc(p.name)}</h1>
    <p class="result__def">${esc(p.def1)}</p>
    <p class="result__text">${esc(r.text)}</p>
    <dl class="result__pals">${pal('Fa bon tàndem amb', r.good)}${pal('Xoca amb', r.bad)}</dl>
    <p class="result__try"><a class="btn btn--primary btn--lg" href="${BASE}">I tu, quina paraula ets? Fes el test ${icon('arrow')}</a></p>
    <div class="result__share">
      <h2 class="result__share-title">Comparteix-ho, o envia-ho a algú que sigui així</h2>
      <div class="result__share-row">
        <button type="button" class="btn btn--primary" data-share data-text="${esc(shareText)}" data-url="${url}" data-image="${imageUrl(slug, 'story')}" hidden>Comparteix</button>
        <a class="btn btn--ghost" href="https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}" target="_blank" rel="noopener" data-share-wa>Envia per WhatsApp</a>
        <a class="btn btn--ghost" href="${imageUrl(slug, 'story')}" download="quina-paraula-ets-${slug}.jpg" data-share-img>Baixa la imatge per a stories</a>
      </div>
    </div>
  </div>
  <aside class="result__mug" aria-label="La tassa">
    ${teTassa(p) ? `<a class="card__media card__media--viva" style="${tema(p.defaultColor)}" href="${productUrl(p)}">${tassaViva(p, { eager: true, cls: 'surt', alt: `Tassa «${said}»` })}</a>` : `<a href="${productUrl(p)}">${productImg(p, 'front', { eager: true, sizes: 'medium' })}</a>`}
    <div class="result__buy">
      <p class="result__buy-title">Aquesta paraula ja té tassa</p>
      <p class="result__price">${priceHtml(slug, { large: true })} <span>${SHIPPING_LINE} · ${DELIVERY}</span></p>
      <div class="result__buy-row">
        ${SHOP ? `<a class="btn btn--primary btn--grow" href="${productUrl(p)}">La vull</a>` : igOrderButton('La vull', `Hola! He fet el test de paraules i m'agradaria la tassa «${said}».`, { cls: 'btn--primary btn--grow', soldOut: p.soldOut })}
        <a class="btn btn--ghost" href="${productUrl(p)}">Tria'n el color</a>
      </div>
    </div>
  </aside>
</section>
<section class="section section--tint" aria-labelledby="words-title">
  <div class="container narrow">
    ${sectionHead('', 'Les altres paraules del test', '', { id: 'words-title' })}
    ${wordList(slug)}
    ${proposalBox()}
  </div>
</section>`;
  // noindex: a Google hi ha de sortir la fitxa de la tassa, no aquesta pàgina.
  return {
    path,
    title: `${said}. I tu, quina paraula ets?`,
    description: `${p.def1} Fes el test i descobreix quina paraula catalana et defineix.`,
    ogImage: imageUrl(slug, 'og'),
    noindex: true,
    bodyClass: 'page-result',
    pageScript: 'test.js',
    main,
  };
}

// Franja de la portada que convida a fer el test.
function testBand() {
  return `<section class="section" aria-labelledby="test-title">
  <div class="container">
    <div class="quiz-band" style="${tema('blau-cel')}">
      <div>
        <h2 class="quiz-band__title" id="test-title">I tu, quina paraula ets?</h2>
        <p class="quiz-band__text">${test.questions.length} preguntes per saber si ets lletraferit, cagadubtes o cap de trons.</p>
      </div>
      <span class="quiz-band__ninots" aria-hidden="true">${['bufanuvols', 'cagadubtes', 'cap-de-trons'].map((x) => `<img src="/images/ninots/${x}.webp" width="${NINOTS[x][0]}" height="${NINOTS[x][1]}" alt="" loading="lazy" decoding="async">`).join('')}</span>
      <a class="btn btn--tema btn--lg" href="${BASE}">Fes el test ${icon('arrow')}</a>
    </div>
  </div>
</section>`;
}

const testPages = () => [quizPage(), ...SLUGS.map(resultPage)];

module.exports = { testPages, testBand, TEST_PATH: BASE };
