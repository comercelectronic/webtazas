const { site, catalog, BY_SLUG, CATEGORIES, CATEGORY_BY_ID, inCategory, esc, euro, PRICE, SHIPPING, SHIPPING_LINE, FREE_SHIPPING, DELIVERY, icon, productUrl, productImg, pricing, SHOP, igOrderButton, metaDescription, NINOTS, GEO, COLORS_AVAILABLE, teTassa, tema, tassaViva } = require('./lib');
const articles = require('./articles');
const { testBand } = require('./pages-test');
const { productCard, productGrid, newsletterForm, sectionHead, trustList, breadcrumb, breadcrumbLd, proposalBox } = require('./components');

const newProducts = catalog.filter((p) => p.new);
const offerProducts = catalog.filter((p) => pricing.hasOffer(p.slug));

const FAQ = [
  ['Quant costa cada tassa?', `${PRICE}, amb l'enviament inclòs. Algunes tasses tenen preu d'oferta, i els packs surten més barats que comprar les tasses per separat. La tassa personalitzada també costa ${PRICE}.`],
  ['Quant costa l\'enviament?', FREE_SHIPPING ? 'Res: l\'enviament és gratuït, tant si compres una tassa com si en compres deu.' : `${SHIPPING} per comanda, tant si compres una tassa com si en compres deu.`],
  ['Quant triga a arribar?', `El termini estimat és de ${DELIVERY} des del pagament. Enviem a ${site.shipping.countriesLabel}.`],
  ['Puc tornar una tassa?', `Sí. Tens 14 dies naturals des que la reps per desistir de la compra, sense haver de donar explicacions. ${site.customReturns ? 'També les tasses personalitzades. ' : 'L\'única excepció són les tasses personalitzades, que es fan a mida: no tenen desistiment, però sí la garantia legal si arriben amb defectes. '}${SHOP ? 'A la pàgina d\'enviaments i devolucions t\'expliquem com fer-ho.' : 'Escriu-nos per Instagram i t\'expliquem com fer-ho.'}`],
  ['Quina garantia tenen?', 'La garantia legal de 3 anys. Si una tassa arriba trencada o té un defecte, te la canviem o et retornem l\'import, sense cap cost. Si el defecte apareix durant els 2 primers anys, no has de demostrar res.'],
  SHOP ? ['Com es paga?', 'Amb targeta, a la pàgina de pagament segur de Stripe. Nosaltres no veiem ni guardem les dades de la teva targeta.']
    : ['Com puc comprar una tassa?', `Prem «La vull» a la tassa que t'agradi: s'obrirà un missatge directe a Instagram (@${site.instagram}) amb la tassa i el color ja escrits. T'hi responem amb el resum de la comanda i com pagar-la.`],
  ['Les opinions que publiqueu són reals?', "Sí. Només publiquem valoracions que ens envien persones a través de la web, i les revisem una a una abans de publicar-les. No n'inventem ni en paguem."],
];

function packCard(pack) {
  const items = pack.slugs.map((s) => BY_SLUG[s]);
  const price = pricing.packPriceCents(pack);
  const saving = pricing.packSeparateCents(pack) - price;
  return `<article class="pack pack--${pack.id}" style="${tema(items[0].defaultColor)}">
  <div class="pack__media" aria-hidden="true">${items.map((p) => (teTassa(p) ? tassaViva(p, { cls: 'pack__tz' }) : `<span class="pack__mug">${productImg(p, 'front', { sizes: 'small', alt: '' })}</span>`)).join('')}</div>
  <div class="pack__body">
    <p class="pack__count">${items.length} tasses${saving > 0 ? ` · <span class="pack__save">Estalvies ${euro(saving)}</span>` : ''}</p>
    <h3 class="pack__title">${esc(pack.name)}</h3>
    <p class="pack__text">${esc(pack.text)}</p>
    <p class="pack__items">${items.map((p) => `<a href="${productUrl(p)}">${esc(p.name)}</a>`).join('<span aria-hidden="true"> · </span>')}</p>
    <div class="pack__foot">
      <p class="pack__price"><span class="price price--lg">${euro(price)}</span>${saving > 0 ? `<span class="pack__vs">per separat, ${euro(pricing.packSeparateCents(pack))}</span>` : ''}</p>
      ${SHOP ? `<button type="button" class="btn btn--primary" data-add-pack="${pack.id}">Afegeix el pack a la cistella<span class="sr-only"> (${esc(pack.name)}, ${euro(price)})</span></button>`
    : igOrderButton('Demana el pack per Instagram', `Hola! M'agradaria el ${pack.name} (${items.map((p) => p.name).join(', ')}).`, { srText: `(${esc(pack.name)}, ${euro(price)})`, soldOut: items.some((p) => p.soldOut) })}
    </div>
  </div>
</article>`;
}

function recommenderSlugs(r) {
  return catalog.filter((p) => r.categories.some((id) => inCategory(p, id)) || (p.tags || []).some((t) => r.tags.includes(t))).map((p) => p.slug);
}

function recommender() {
  const opts = site.recommender.map((r) => ({
    ...r,
    slugs: recommenderSlugs(r),
    href: r.categories.length === 1 ? CATEGORY_BY_ID[r.categories[0]].path : '/tasses/',
  }));
  const first = opts[0];
  const SHOW = 4;
  return `<section class="section finder" id="recomanador" aria-labelledby="finder-title">
  <div class="container">
    ${sectionHead('Recomanador', 'Troba la tassa perfecta', 'Per a qui busques una tassa?', { id: 'finder-title' })}
    <div class="finder__options" role="group" aria-label="Per a qui busques una tassa?">
      ${opts.map((r, i) => `<button type="button" class="finder__option" aria-pressed="${i === 0}" data-finder-option="${r.id}" data-slugs="${r.slugs.join(',')}" data-href="${r.href}">${esc(r.label)}</button>`).join('')}
    </div>
    <p class="finder__status" role="status" aria-live="polite" data-finder-status>${first.slugs.length} tasses ${esc(first.label.toLowerCase())}</p>
    <div class="grid finder__results" data-finder-results data-show="${SHOW}">${first.slugs.slice(0, SHOW).map((x) => productCard(BY_SLUG[x])).join('')}</div>
    <p class="section-cta"><a class="btn btn--ghost btn--lg" href="${first.href}" data-finder-more>Veure-les totes (${first.slugs.length}) ${icon('arrow')}</a></p>
  </div>
</section>`;
}

function contactSection() {
  return `<section class="section section--tint" id="contacte" aria-labelledby="contacte-title">
  <div class="container contact">
    <div>
      ${sectionHead('Contacte', 'Tens algun dubte?', "Escriu-nos i et respondrem per correu electrònic. També ens pots proposar paraules per a noves tasses.", { id: 'contacte-title' })}
    </div>
    <form class="form" name="contacte" method="POST" action="/contacte-enviat/" data-netlify="true" netlify-honeypot="bot-field" data-contact-form>
      <input type="hidden" name="form-name" value="contacte">
      <p class="hp" aria-hidden="true"><label>No omplis aquest camp <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="field"><label for="c-name">Nom</label><input class="input" id="c-name" name="nom" autocomplete="name" required maxlength="80"></div>
      <div class="field"><label for="c-email">Correu electrònic</label><input class="input" id="c-email" name="email" type="email" autocomplete="email" required maxlength="254"></div>
      <div class="field"><label for="c-msg">Missatge</label><textarea class="input" id="c-msg" name="missatge" rows="5" required minlength="10" maxlength="3000"></textarea></div>
      <label class="check" for="c-privacy"><input type="checkbox" id="c-privacy" name="privacitat" value="si" required><span>He llegit la informació sobre protecció de dades.</span></label>
      <p class="form-note">Responsable: el titular ${esc(site.brandOf)}. Finalitat: respondre la teva consulta. Base legal: el teu consentiment. Les dades es desen a Netlify (allotjament). Drets i més informació a la <a href="/privacitat/">política de privacitat</a>.</p>
      <button class="btn btn--primary" type="submit">Envia el missatge</button>
      <p class="form-status" role="status" aria-live="polite" data-form-status></p>
    </form>
  </div>
</section>`;
}

const minus = (p) => (p.intro || p.def1 ? p.name.toLowerCase() : p.name);
const fraseDe = (p) => (p.intro ? `${p.intro} ${p.name.toLowerCase()}` : p.name);
const demana = (p) => `Hola! M'agradaria la tassa «${fraseDe(p)}»`;

// Els començaments de les tasses personalitzades surten del configurador.
const COMENCAMENTS = pricing.configurator.structures.filter((x) => ['tendra', 'caracter', 'ets'].includes(x.id)).flatMap((x) => [[x.introM, 'm'], [x.introF, 'f']]);

/** Primera pantalla: una paraula gegant, la seva tassa en 3D i un lloc per escriure-hi la teva. */
function portada() {
  const P = site.heroWords.map((x) => BY_SLUG[x]).filter((p) => p && teTassa(p));
  const p0 = P[0];
  const dades = {
    geo: { a: GEO.a, b: GEO.b }, unitat: GEO.unitat,
    colors: Object.fromEntries(site.colors.map((c) => [c.id, [c.hex, c.fons, c.text, c.accent, c.name]])),
    preu: euro(pricing.customPriceCents()),
    paraules: P.map((p) => ({
      s: p.slug, n: minus(p), i: p.intro || '', f: p.phonetic || '', d: p.def2 || p.summary, c: p.defaultColor, m: NINOTS[p.slug], b: p.images.back ? 1 : 0, o: p.soldOut ? 1 : 0, p: euro(pricing.productPriceCents(p.slug)), t: fraseDe(p),
    })),
  };
  return `<section class="portada" data-portada aria-labelledby="hero-title" style="${tema(p0.defaultColor)}">
  <div class="portada__ona" aria-hidden="true" data-ona></div>
  <canvas class="portada__3d" data-tres aria-hidden="true" hidden></canvas>
  <div class="portada__text">
    <h1 class="portada__lema" id="hero-title">Cada persona té una paraula. <span>Nosaltres la posem en una tassa.</span></h1>
    <div class="portada__mot" aria-live="off" data-mot>
      <p class="portada__intro" data-p="intro">${esc(p0.intro)}</p>
      <p class="portada__paraula" data-p="paraula" style="--n:${minus(p0).length}">${esc(minus(p0))}</p>
    </div>
    <p class="portada__def"><span class="portada__fon" data-p="fon">${esc(p0.phonetic || '')}</span> <span data-p="def">${esc(p0.def2 || p0.summary)}</span></p>
    <div class="portada__accions">
      ${igOrderButton(`La vull · ${euro(pricing.productPriceCents(p0.slug))}`, demana(p0) + '.', { cls: 'btn--tema btn--lg', soldOut: false }).replace('data-ig-order', 'data-vull data-ig-order')}
      <button type="button" class="btn btn--vora" data-gira aria-pressed="false">Gira-la</button>
      <a class="btn btn--vora" href="${productUrl(p0)}" data-fitxa>La fitxa</a>
    </div>
  </div>
  <div class="portada__escena" data-escena>${tassaViva(p0, { eager: true, alt: `Tassa «${fraseDe(p0)}»`, cls: 'surt' })}<button type="button" class="portada__pausa" data-pausa hidden>${icon('pause')}<span class="sr-only">Atura el canvi de paraules</span></button><canvas class="portada__2d" data-dos width="1000" height="1000" hidden></canvas></div>
  <div class="portada__fila">
    <p class="sr-only" id="fila-titol" data-fila-titol>Tria una paraula</p>
    <div class="portada__ninots" role="group" aria-labelledby="fila-titol" data-ninots>${P.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}" aria-label="${esc(fraseDe(p))}"><img src="/images/ninots/petits/${p.slug}.webp" alt="" width="${Math.round(NINOTS[p.slug][0] / 4)}" height="${Math.round(NINOTS[p.slug][1] / 4)}"${i < 12 ? '' : ' loading="lazy"'} decoding="async"></button>`).join('')}</div>
    <button type="button" class="portada__mes" data-mes aria-label="Més paraules">${icon('arrow')}</button>
  </div>
  <form class="portada__barra" data-meva novalidate>
    <div class="portada__camp portada__camp--ini"><label for="pm-ini">Comença amb</label><select class="input" id="pm-ini" name="ini">${COMENCAMENTS.map(([t, g]) => `<option data-g="${g}">${esc(t)}</option>`).join('')}<option value="">(sense començament)</option></select></div>
    <div class="portada__camp portada__camp--mot"><label for="pm-mot">Escriu la teva paraula i mira-la a la tassa</label><input class="input" id="pm-mot" name="mot" maxlength="${pricing.configurator.limits.word}" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="tastaolletes, l'àvia Rosa…" list="pm-llista"><datalist id="pm-llista"></datalist></div>
    <fieldset class="portada__camp portada__camp--color"><legend>Color</legend><div class="portada__colors">${COLORS_AVAILABLE.map((c) => `<label title="${esc(c.name)}"><input type="radio" name="color" value="${c.id}"${c.id === p0.defaultColor ? ' checked' : ''}><span class="dot--${c.id}"></span><span class="sr-only">${esc(c.name)}</span></label>`).join('')}</div></fieldset>
    <button type="submit" class="btn btn--primary btn--lg" data-ig-url="https://ig.me/m/${esc(site.instagram)}">${icon('instagram')}<span>Demana la teva · ${euro(pricing.customPriceCents())}</span></button>
    <p class="portada__peu" role="status" data-estat>${SHIPPING_LINE} · ${DELIVERY} · ${SHOP ? 'Pagament segur' : 'La comanda es fa per Instagram'}</p>
  </form>
  <script type="application/json" id="portada-dades">${JSON.stringify(dades).replace(/</g, '\\u003c')}</script>
</section>`;
}

// Pàgines de diccionari a pantalla completa: què vols dir i la paraula que ho diu.
const CARTELLS = [
  ['niu', 'Per dir «amb tu soc a casa» sense posar-te vermell.'],
  ['baliga-balaga', 'Per a qui escriu «ja hi soc» quan surt de la dutxa.'],
  ['sha-acabat-el-broquil', 'Per quan ja ho has explicat tres vegades.'],
  ['setciencies', 'Per a qui corregeix fins i tot el corrector.'],
];
/** Reparteix una frase en dues línies semblants, sense deixar un article penjat al final. */
function linies(t) {
  const w = t.split(' ');
  if (w.length < 3 && t.length < 14) return [t];
  let millor = [t], cost = Infinity;
  for (let i = 1; i < w.length; i++) {
    const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')];
    const c = Math.max(l[0].length, l[1].length) + (/(^| )(el|la|un|una|a|al|de|no|que|i)$/i.test(l[0]) ? 6 : 0);
    if (c < cost) { millor = l; cost = c; }
  }
  return millor;
}
function cartells() {
  return `<section class="cartells" aria-label="Què vols dir i quina paraula ho diu">
  ${CARTELLS.map(([x, t]) => [BY_SLUG[x], t]).filter(([p]) => p && teTassa(p)).map(([p, t]) => `<article class="cartell" style="${tema(p.defaultColor)}">
    <div class="cartell__text">
      <p class="cartell__quan">${esc(t)}</p>
      <h2 class="cartell__mot">${p.intro ? `<i>${esc(p.intro)}</i> ` : ''}<span style="--n:${Math.max(...linies(minus(p)).map((l) => l.length))}">${linies(minus(p)).map((l) => `<b>${esc(l)}</b>`).join(' ')}</span></h2>
      <div class="cartell__accions">${igOrderButton(`La vull · ${euro(pricing.productPriceCents(p.slug))}`, demana(p) + '.', { cls: 'btn--tema btn--lg', srText: `«${esc(p.name)}»`, soldOut: p.soldOut })}<a class="btn btn--vora" href="${productUrl(p)}">Veure la tassa<span class="sr-only"> «${esc(p.name)}»</span></a></div>
    </div>
    ${tassaViva(p, { cls: 'cartell__tassa' })}
  </article>`).join('')}
</section>`;
}

// Franja de la portada: el servei per encàrrec, amb exemples reals.
function encarrecBand() {
  const ex = catalog.filter((p) => p.category === 'encarrec').slice(0, 8);
  if (!ex.length) return '';
  return `<section class="section section--white" aria-labelledby="encarrec-title">
  <div class="container">
    ${sectionHead('Per encàrrec', 'Ens dius com és. Nosaltres hi posem la paraula.', '«Llegeix fins i tot les etiquetes del xampú» → lletraferit. «Corregeix fins i tot el corrector» → setciències. Explica\'ns com és la teva persona i te\'n proposem una.', { id: 'encarrec-title' })}
    <div class="rail" tabindex="0" role="region" aria-label="Exemples de tasses per encàrrec (llisca per veure\'n més)">${ex.map((p) => productCard(p)).join('')}</div>
    ${proposalBox()}
  </div>
</section>`;
}

// Color i dibuixos que treuen el cap a cada categoria.
const TILES = {
  amor: ['rosa', 'moixaina', 'niu', 'rosada'],
  caracter: ['blau-cel', 'bufanuvols', 'cagadubtes', 'corco'],
  insults: ['groc', 'gamarus', 'mes-cara-que-esquena', 'mes-pesat-que-una-vaca-en-bracos'],
  humor: ['negre', 'mala-llet', 'tros-de-pa', 'cafe-sol'],
  frases: ['verd', 'sha-acabat-el-broquil', 'qui-no-te-feina-el-gat-pentina', 'tenir-mala-pell'],
  encarrec: ['taronja', 'somiador', 'pinxo', 'dr-lactasa', 'planeta-piruleta'],
};

function home() {
  const flip = BY_SLUG.caliu;
  const fresh = newProducts.slice(0, 6);
  // Es genera la promoció de sempre; app.js hi posa la de temporada segons el dia de la visita.
  const promo = site.promos.default;

  const main = `
${portada()}

${cartells()}

${encarrecBand()}

${testBand()}

<section class="promo" aria-labelledby="promo-title">
  <div class="container promo__inner">
    <p class="promo__tag" data-promo="tag">${esc(promo.tag)}</p>
    <h2 class="promo__title" id="promo-title" data-promo="title">${esc(promo.title)}</h2>
    <p class="promo__text" data-promo="text">${esc(promo.text)}</p>
    <a class="btn btn--light" href="${promo.href}" data-promo="href"><span data-promo="cta">${esc(promo.cta)}</span> ${icon('arrow')}</a>
    <script type="application/json" data-promo-seasons>${JSON.stringify(site.promos.seasons).replace(/</g, '\\u003c')}</script>
  </div>
</section>

<section class="section explain" aria-labelledby="explain-title">
  <div class="container explain__grid">
    <figure class="flip" data-flip style="${tema(flip.defaultColor)}">
      <div class="flip__stage">
        <img class="flip__img flip__img--front" src="/images/tasses3d/caliu-a.webp" width="900" height="900" loading="lazy" decoding="async" alt="Davant de la tassa: «${esc(flip.intro)} ${esc(flip.name.toLowerCase())}»">
        <img class="flip__img flip__img--back" src="/images/tasses3d/caliu-b.webp" width="900" height="900" loading="lazy" decoding="async" alt="Darrere de la tassa: definició de «${esc(flip.name.toLowerCase())}»">
      </div>
      <figcaption class="flip__bar">
        <span class="flip__label" data-flip-label>Davant: el missatge</span>
        <button type="button" class="btn btn--small" data-flip-toggle aria-pressed="false">Gira la tassa</button>
      </figcaption>
    </figure>
    <div>
      ${sectionHead('Què fa diferent una tassa d\'El Glopet', 'Una paraula, dues definicions.', '', { id: 'explain-title' })}
      <ol class="steps">
        <li><span class="steps__n">1</span><div><h3>Paraules catalanes que es mereixen una segona vida</h3><p>Caliu, aixopluc, bocamoll, llepafils… Paraules i expressions de sempre que diuen molt amb molt poc.</p></div></li>
        <li><span class="steps__n">2</span><div><h3>Una definició de diccionari i una amb personalitat</h3><p>La del diccionari, per si de cas. I una de nostra, pensada per a la persona que tindrà la tassa a les mans.</p></div></li>
        <li><span class="steps__n">3</span><div><h3>Un regal que explica alguna cosa sense haver de dir-la</h3><p>Per dir «tu ets el meu caliu» sense posar-te vermell. O per confessar, amb tota la calma, que ets un cagadubtes.</p></div></li>
      </ol>
    </div>
  </div>
</section>

<section class="section section--white" id="categories" aria-labelledby="cat-title">
  <div class="container">
    ${sectionHead('Categories', 'Quina paraula busques?', '', { id: 'cat-title' })}
    <div class="wordtiles">
      ${CATEGORIES.map((c) => `<a class="wordtile wordtile--${c.id}" href="${c.path}" style="${tema(TILES[c.id][0])}">
        <span class="wordtile__ninots" aria-hidden="true">${TILES[c.id].slice(1).map((x) => `<img src="/images/ninots/${x}.webp" width="${NINOTS[x][0]}" height="${NINOTS[x][1]}" alt="" loading="lazy" decoding="async">`).join('')}</span>
        <span class="wordtile__word" aria-hidden="true">${esc(c.word)}</span>
        <span class="wordtile__name">${esc(c.name)}</span>
        <span class="wordtile__text">${esc(c.text)}</span>
        <span class="wordtile__count">${c.products.length} tasses ${icon('arrow')}</span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="section packs-section" id="packs" aria-labelledby="packs-title">
  <div class="container">
    ${sectionHead('Packs per regalar', 'Un regal, diverses paraules.', 'Hi ha persones que es mereixen més d\'una tassa.', { id: 'packs-title' })}
    <div class="packs">${site.packs.map(packCard).join('')}</div>
    <p class="packs__note">Els packs inclouen les tasses amb el color de portada i l'enviament gratuït.</p>
  </div>
</section>

${recommender()}

${offerProducts.length ? `<section class="section offers-band" aria-labelledby="offers-title">
  <div class="container">
    ${sectionHead('Ofertes', 'Tasses en oferta', `${offerProducts.length} paraules rebaixades fins a un ${Math.max(...offerProducts.map((p) => Math.round((1 - pricing.productPriceCents(p.slug) / site.unitPriceCents) * 100)))} %, amb l'enviament gratuït.`, { id: 'offers-title' })}
    <div class="rail" tabindex="0" role="region" aria-label="Tasses en oferta (llisca per veure'n més)">${offerProducts.map((p) => productCard(p)).join('')}</div>
    <p class="section-cta"><a class="btn btn--ghost btn--lg" href="/tasses/ofertes/">Veure totes les ofertes ${icon('arrow')}</a></p>
  </div>
</section>` : ''}

<section class="section section--white" aria-labelledby="new-title">
  <div class="container">
    ${sectionHead('Novetats', 'Acabades d\'arribar.', `Frases enginyoses, expressions de tota la vida i un tros de pa.`, { id: 'new-title' })}
    <div class="rail" tabindex="0" role="region" aria-label="Novetats (llisca per veure'n més)">${fresh.map((p) => productCard(p)).join('')}</div>
    <p class="section-cta"><a class="btn btn--ghost btn--lg" href="/tasses/">Veure les ${catalog.length} tasses ${icon('arrow')}</a></p>
  </div>
</section>

<section class="section" aria-labelledby="ideas-title">
  <div class="container narrow">
    ${sectionHead('Per llegir', 'Paraules que val la pena saber', 'Insults, paraules boniques i frases fetes, amb el que volen dir.', { id: 'ideas-title' })}
    <ul class="article-list">
      ${['paraules-boniques-en-catala', 'insults-en-catala', 'frases-fetes-en-catala'].map((x) => articles.find((a) => a.slug === x)).map((a) => `<li class="article-card"><a href="/idees-de-regal/${a.slug}/"><img src="${a.image}" alt="" width="600" height="600" loading="lazy"><span><strong>${esc(a.title)}</strong><span>${esc(a.description)}</span></span></a></li>`).join('')}
    </ul>
    <p class="section-cta"><a class="btn btn--ghost btn--lg" href="/idees-de-regal/">Totes les guies ${icon('arrow')}</a></p>
  </div>
</section>

<section class="section" aria-labelledby="best-title" data-bestsellers hidden>
  <div class="container">
    ${sectionHead('Més venudes', 'Les que més s\'emporten.', 'Calculat a partir de les comandes pagades a la botiga.', { id: 'best-title' })}
    <div class="grid" data-bestsellers-grid></div>
  </div>
</section>
${catalog.map((p) => `<template data-card-template="${p.slug}">${productCard(p)}</template>`).join('')}

<section class="section" aria-labelledby="reviews-title" data-reviews-section hidden>
  <div class="container">
    ${sectionHead('Opinions', 'El que en diuen.', '', { id: 'reviews-title' })}
    <div class="latest-reviews" data-latest-reviews>
      <div class="empty-note empty-note--invite">
        <p class="empty-note__title">Encara no hi ha opinions publicades.</p>
        <p>Si ja tens la teva tassa, ens encantarà saber què en penses. Pots deixar la teva opinió a la fitxa de la tassa: les llegim totes abans de publicar-les i no n'inventem cap.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--white" aria-labelledby="faq-title">
  <div class="container narrow">
    ${sectionHead('Preguntes freqüents', 'Abans de comprar', '', { id: 'faq-title' })}
    <div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="section newsletter-band" aria-labelledby="nl-title">
  <div class="container newsletter-band__inner">
    <div>
      <p class="eyebrow eyebrow--light">Newsletter</p>
      <h2 class="section-title" id="nl-title">Paraules noves, abans que ningú.</h2>
      <p>Subscriu-te i descobreix les noves paraules, dissenys i novetats d'El Glopet.</p>
    </div>
    ${newsletterForm('inici', 'home')}
  </div>
</section>

${contactSection()}`;

  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': 'Organization', name: site.brand, url: site.siteUrl + '/',
      logo: site.siteUrl + '/assets/brand/el-glopet-mark-512.png',
    },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: site.brand, url: site.siteUrl + '/', inLanguage: 'ca' },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];

  return {
    path: '/',
    title: `Tasses amb paraules catalanes per regalar · ${site.brand}`,
    description: `Tasses originals amb paraules i expressions catalanes: regals en català per a parelles, amics, família o la feina. ${PRICE} amb enviament gratuït.`,
    jsonld,
    bodyClass: 'page-home',
    bodyStyle: tema(BY_SLUG[site.heroWords[0]].defaultColor),
    pageScript: 'portada.js',
    estampa: true,
    main,
  };
}

function listing({ path, title, h1, intro, products, crumbs, seoText, description }) {
  const chips = [{ path: '/tasses/', name: 'Totes' }, ...CATEGORIES.map((c) => ({ path: c.path, name: c.name })), ...(offerProducts.length ? [{ path: '/tasses/ofertes/', name: 'Ofertes' }] : [])];
  const main = `
<section class="page-hero">
  <div class="container">
    ${breadcrumb(crumbs)}
    <h1 class="page-title">${esc(h1)}</h1>
    <p class="page-lead">${esc(intro)}</p>
    <nav class="chips" aria-label="Categories">${chips.map((c) => `<a class="chips__item" href="${c.path}"${c.path === path ? ' aria-current="page"' : ''}>${esc(c.name)}</a>`).join('')}</nav>
  </div>
</section>
<section class="section section--flush">
  <div class="container">
    <p class="result-count">${products.length} ${products.length === 1 ? 'tassa' : 'tasses'} · ${PRICE} amb enviament gratuït</p>
    ${productGrid(products, { eagerFirst: true, headingLevel: 2 })}
    ${proposalBox()}
    ${seoText ? `<div class="seo-text">${seoText}</div>` : ''}
  </div>
</section>`;
  return {
    path, title, description: description || metaDescription(intro, `Tasses a ${PRICE} amb enviament gratuït.`),
    jsonld: [
      breadcrumbLd(crumbs),
      {
        '@context': 'https://schema.org', '@type': 'ItemList', name: h1,
        itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: site.siteUrl + productUrl(p), name: p.name })),
      },
    ],
    main,
  };
}

function catalogPages() {
  const out = [listing({
    path: '/tasses/',
    title: `Totes les tasses amb paraules catalanes · ${site.brand}`,
    h1: 'Totes les tasses',
    description: `Totes les tasses amb paraules catalanes: d'amor, de caràcter, insults d'autor i frases amb humor. ${PRICE} amb enviament gratuït.`,
    intro: 'Tasses amb paraules catalanes per regalar: per dir t\'estimo, per riure\'s de les manies de cadascú, per desfogar-se amb insults d\'autor o per començar el dia amb humor.',
    products: catalog,
    crumbs: [{ name: 'Inici', path: '/' }, { name: 'Totes les tasses', path: '/tasses/' }],
  })];
  for (const c of CATEGORIES) {
    out.push(listing({
      path: c.path,
      title: `${c.name}: tasses per regalar · ${site.brand}`,
      h1: c.name,
      intro: c.text,
      seoText: c.seoText,
      products: c.products,
      crumbs: [{ name: 'Inici', path: '/' }, { name: 'Totes les tasses', path: '/tasses/' }, { name: c.name, path: c.path }],
    }));
  }
  if (offerProducts.length) {
    out.push(listing({
      path: '/tasses/ofertes/',
      title: `Tasses en oferta · ${site.brand}`,
      h1: 'Tasses en oferta',
      intro: 'Algunes paraules a preu d\'oferta, amb l\'enviament gratuït com sempre.',
      products: offerProducts,
      crumbs: [{ name: 'Inici', path: '/' }, { name: 'Totes les tasses', path: '/tasses/' }, { name: 'Ofertes', path: '/tasses/ofertes/' }],
    }));
  }
  return out;
}

module.exports = { home, catalogPages, contactSection };
