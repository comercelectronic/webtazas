// Targeta de regal per imprimir (/targeta-de-regal/): per a qui ha demanat la
// tassa i encara no li ha arribat. Es dibuixa al navegador (assets/targeta.js):
// els noms que s'hi escriuen no surten del dispositiu.
const { site, catalog, CATEGORIES, esc, icon, orderButton, SHOP, productUrl, BY_SLUG } = require('./lib');
const { breadcrumb, breadcrumbLd } = require('./components');

const PATH = '/targeta-de-regal/';
const FIRST = 'caliu';

const data = (p) => ({
  intro: p.intro || '',
  word: p.intro ? p.name.toLowerCase() : p.name,
  def: p.def2 || p.tagline || '',
  image: p.images.front,
  url: productUrl(p),
  soldOut: !!p.soldOut,
});

function targeta() {
  const crumbs = [{ name: 'Inici', path: '/' }, { name: 'Targeta de regal', path: PATH }];
  const mugs = Object.fromEntries(catalog.map((p) => [p.slug, data(p)]));
  const main = `
<section class="page-hero">
  <div class="container">
    ${breadcrumb(crumbs)}
    <h1 class="page-title">Targeta de regal per imprimir</h1>
    <p class="page-lead">La tassa encara no ha arribat i el regal és avui? Omple la targeta, imprimeix-la o envia-la pel mòbil, i ja tens alguna cosa per donar.</p>
  </div>
</section>
<section class="section section--flush">
  <div class="container giftcard" data-giftcard>
    <form class="form giftcard__form" data-giftcard-form>
      <div class="field"><label for="gc-mug">Quina tassa regales?</label>
        <select class="input" id="gc-mug" name="mug">
          ${CATEGORIES.map((c) => `<optgroup label="${esc(c.name)}">${catalog.filter((p) => p.category === c.id).map((p) => `<option value="${p.slug}"${p.slug === FIRST ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>`).join('')}
        </select></div>
      <div class="field"><label for="gc-to">Per a qui és? (opcional)</label><input class="input" id="gc-to" name="to" maxlength="30" autocomplete="off"></div>
      <div class="field"><label for="gc-from">Qui la regala? (opcional)</label><input class="input" id="gc-from" name="from" maxlength="30" autocomplete="off"></div>
      <div class="field"><label for="gc-note">Missatge</label><textarea class="input" id="gc-note" name="note" rows="2" maxlength="110">La tassa ve de camí. La paraula ja és teva.</textarea></div>
      <p class="form-note">Els noms no s'envien enlloc: la targeta es fa al teu dispositiu.</p>
      <div class="giftcard__actions">
        <button type="button" class="btn btn--primary" data-giftcard-print>Imprimeix-la</button>
        <button type="button" class="btn btn--ghost" data-giftcard-share hidden>Envia-la</button>
        <a class="btn btn--ghost" href="#" download="targeta-el-glopet.png" data-giftcard-download>Baixa la imatge</a>
      </div>
      <div class="giftcard__order">
        <h2 class="h3">Encara no has demanat la tassa?</h2>
        <p>La targeta és gratuïta, però la tassa s'ha de demanar a part.</p>
        ${SHOP ? `<a class="btn btn--primary" href="${productUrl(BY_SLUG[FIRST])}" data-giftcard-buy>Ves a la tassa ${icon('arrow')}</a>` : `<span data-giftcard-order>${orderButton('Demana la tassa', { slug: FIRST })}</span><p class="form-note" data-giftcard-soldout hidden>Aquesta tassa està exhaurida ara mateix. Escriu-nos i et direm quan torna.</p>`}
      </div>
    </form>
    <div class="giftcard__preview"><canvas width="1240" height="1748" role="img" aria-label="Previsualització de la targeta" data-giftcard-canvas></canvas></div>
  </div>
  <script type="application/json" data-giftcard-data>${JSON.stringify(mugs).replace(/</g, '\\u003c')}</script>
</section>`;
  return {
    path: PATH,
    title: `Targeta de regal per imprimir en català · ${site.brand}`,
    description: 'Fes una targeta de regal en català, gratis: tria la paraula, escriu-hi els noms i imprimeix-la o envia-la pel mòbil mentre la tassa no arriba.',
    ogImage: BY_SLUG[FIRST].images.front,
    jsonld: [breadcrumbLd(crumbs)],
    bodyClass: 'page-giftcard',
    pageScript: 'targeta.js',
    main,
  };
}

module.exports = { targeta };
