const { site, catalog, BY_SLUG, CATEGORY_BY_ID, esc, euro, PRICE, SHIPPING, SHIPPING_LINE, FREE_SHIPPING, DELIVERY, icon, productUrl, productImg, priceHtml, pricing, offerBadge, SHOP, igOrderButton, orderButton, colorStock, LOW_STOCK, metaDescription, te3D, hexDe, llenc3D } = require('./lib');
const PARAULES = require('../data/paraules.json');
const articles = require('./articles');
const { productGrid, sectionHead, trustList, breadcrumb, breadcrumbLd, proposalBox } = require('./components');

function relatedFor(p) {
  const list = p.related.map((s) => BY_SLUG[s]);
  for (const other of catalog) {
    if (list.length >= 4) break;
    if (other.slug !== p.slug && other.category === p.category && !list.includes(other)) list.push(other);
  }
  for (const other of catalog) {
    if (list.length >= 4) break;
    if (other.slug !== p.slug && !list.includes(other)) list.push(other);
  }
  return list.slice(0, 4);
}

function definition(p) {
  if (!p.def1) {
    return `<div class="dictionary">${p.description.map((d) => `<p>${esc(d)}</p>`).join('')}</div>`;
  }
  return `<div class="dictionary" aria-label="Definició de ${esc(p.name.toLowerCase())}">
  <p class="dictionary__head"><span class="dictionary__word">${esc(p.name.toLowerCase())}</span> <span class="dictionary__ipa">${esc(p.phonetic)}</span></p>
  <ol class="dictionary__defs"><li>${esc(p.def1)}</li><li>${esc(p.def2)}</li></ol>
</div>`;
}

const lowText = (n) => (n === 1 ? 'Només en queda 1 en aquest color.' : `Només en queden ${n} en aquest color.`);

function colorPicker(p) {
  if (!(p.colors || []).length) return '';
  const COLORS = Object.fromEntries(site.colors.map((c) => [c.id, c]));
  return `<fieldset class="colors" data-color-picker>
  <legend>Color de l'interior i la nansa: <strong data-color-name>${esc(COLORS[p.defaultColor].name)}</strong></legend>
  <div class="colors__row">
    ${p.colors.map((c) => `<label class="swatch" title="${esc(COLORS[c].name)}">
      <input type="radio" name="color" value="${c}" data-color-input data-hex="${hexDe(c)}" data-name="${esc(COLORS[c].name)}"${colorStock(c) <= LOW_STOCK ? ` data-left="${colorStock(c)}"` : ''} data-front="/images/tasses/${p.slug}/${c}-front.jpg" ${p.images.back ? ` data-back="/images/tasses/${p.slug}/${c}-back.jpg"` : ''}${c === p.defaultColor ? ' checked' : ''}>
      <span class="swatch__dot dot--${c}"></span><span class="sr-only">${esc(COLORS[c].name)}${c === p.defaultColor ? ' (el que millor hi combina)' : ''}</span>
    </label>`).join('')}
  </div>
  <p class="colors__hint">El color de la portada és el que millor combina amb el dibuix.</p>
  <p class="colors__left" data-color-left aria-live="polite"${colorStock(p.defaultColor) <= LOW_STOCK ? '' : ' hidden'}>${colorStock(p.defaultColor) <= LOW_STOCK ? lowText(colorStock(p.defaultColor)) : ''}</p>
</fieldset>`;
}

function specs() {
  const known = site.productSpecs.filter((s) => s.value);
  return known.length ? `<dl class="specs">${known.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('')}</dl>` : '';
}

function reviewForm(p) {
  return `<form class="form review-form" data-review-form data-slug="${p.slug}" novalidate>
  <h3 class="review-form__title">Escriu una valoració</h3>
  <fieldset class="stars-input">
    <legend>Puntuació</legend>
    <div class="stars-input__row">
    ${[5, 4, 3, 2, 1].map((n) => `<input type="radio" id="r-${n}" name="rating" value="${n}" required><label for="r-${n}" title="${n} de 5">${icon('star', 'icon--fill')}<span class="sr-only">${n} ${n === 1 ? 'estrella' : 'estrelles'}</span></label>`).join('')}
    </div>
  </fieldset>
  <div class="field"><label for="rv-name">Nom o pseudònim</label><input class="input" id="rv-name" name="name" required minlength="2" maxlength="40" autocomplete="nickname"></div>
  <div class="field"><label for="rv-comment">Comentari</label><textarea class="input" id="rv-comment" name="comment" rows="4" required minlength="10" maxlength="1000"></textarea></div>
  <div class="hp" aria-hidden="true"><label>No omplis aquest camp <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <p class="form-note">Revisem totes les valoracions abans de publicar-les. Només es publiquen el nom o pseudònim, la puntuació, el comentari i la data. No s'hi poden posar enllaços ni dades de contacte. Més informació a les <a href="/avis-legal/">normes de valoració</a> i a la <a href="/privacitat/">política de privacitat</a>.</p>
  <button class="btn btn--primary" type="submit">Envia la valoració</button>
  <p class="form-status" role="status" aria-live="polite" data-form-status></p>
</form>`;
}

// Guies on surt aquesta tassa; si n'hi ha poques, s'hi afegeixen les de la seva col·lecció.
const GUIES_DE = {
  amor: ['paraules-boniques-en-catala', 'frases-d-amor-en-catala'],
  caracter: ['insults-en-catala', 'paraules-catalanes-que-es-perden'],
  insults: ['insults-en-catala', 'amic-invisible-en-catala'],
  frases: ['frases-fetes-en-catala', 'refranys-catalans'],
  humor: ['frases-fetes-en-catala', 'felicitar-l-aniversari-en-catala'],
  encarrec: ['felicitar-l-aniversari-en-catala', 'regals-per-a-mestres-en-catala'],
};
function guidesFor(p) {
  const mentions = articles.filter((a) => a.sections.some((s) => (s.products || []).includes(p.slug) || (s.words || []).some((w) => w[2] === p.slug)));
  const words = mentions.filter((a) => a.sections.some((s) => (s.words || []).some((w) => w[2] === p.slug)));
  const base = GUIES_DE[p.category].map((slug) => articles.find((a) => a.slug === slug));
  return [...new Set([...words, ...base, ...mentions])].slice(0, 3);
}

// «Què vol dir…?»: definició, exemple, sinònims i equivalent en castellà (data/paraules.json).
const upper = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function meaning(p) {
  const w = PARAULES[p.slug];
  if (!w) return '';
  const def = p.def1 ? `<p>${esc(p.def1)} ${esc(p.def2)}</p>` : `<p>${esc(p.summary)}</p>`;
  return `<section class="section section--flush significat" aria-labelledby="significat-title">
  <div class="container narrow prose">
    <h2 id="significat-title">Què vol dir «${esc(w.terme)}»?</h2>
    ${def}
    <dl class="word-list">
      <div><dt>Exemple</dt><dd>«${esc(w.exemple)}»</dd></div>
      <div><dt>${w.sinonims.length > 1 ? 'Sinònims' : 'Sinònim'}</dt><dd>${esc(upper(w.sinonims.join(', ')))}.</dd></div>
      <div><dt>En castellà</dt><dd lang="es">${esc(upper(w.castella))}.</dd></div>
    </dl>
    <p>Per llegir-ne més: ${guidesFor(p).map((a) => `<a href="/idees-de-regal/${a.slug}/">${esc(a.short || a.title)}</a>`).join(' · ')}</p>
  </div>
</section>
`;
}

// Al títol de Google hi va també la pregunta que fa la gent («què vol dir…»), si hi cap.
function seoTitle(p, title) {
  const w = PARAULES[p.slug];
  const options = [w && `Tassa «${title}»: què vol dir ${w.terme}`, w && `${upper(w.terme)}: què vol dir i tassa`, `Tassa «${title}»`].filter(Boolean);
  const best = options.find((t) => t.length <= 60) || options[options.length - 1];
  return best.length <= 52 ? `${best} · ${site.brand}` : best;
}

function product(p) {
  const cat = CATEGORY_BY_ID[p.category];
  const crumbs = [
    { name: 'Inici', path: '/' },
    { name: cat.name, path: cat.path },
    { name: p.name, path: productUrl(p) },
  ];
  const combo = BY_SLUG[p.related[0]];
  const related = relatedFor(p);
  const views = ['Davant', 'Darrere'];
  const hasBack = !!p.images.back;
  const viva = te3D(p);
  const title = p.intro ? `${p.intro} ${p.name.toLowerCase()}` : p.name;

  const main = `
<div class="container">${breadcrumb(crumbs)}</div>
<section class="product container">
  <div class="gallery" data-gallery${viva ? ` data-slug="${p.slug}" data-hex="${hexDe(p.defaultColor)}"${hasBack ? ' data-dues' : ''}` : ''}>
    <div class="gallery__marc">
    <div class="gallery__track" data-gallery-track tabindex="0" role="region" aria-label="Fotos de la tassa (llisca per veure-les totes)">
      <figure class="gallery__slide">${productImg(p, 'front', { eager: true, cls: 'gallery__img', sizes: 'gallery' })}<figcaption class="gallery__label">${views[0]}</figcaption></figure>
      ${hasBack ? `<figure class="gallery__slide">${productImg(p, 'back', { cls: 'gallery__img', sizes: 'gallery' })}<figcaption class="gallery__label">${views[1]}</figcaption></figure>` : ''}
    </div>
    ${viva ? `${llenc3D('gallery__3d')}<p class="gallery__label gallery__pista" aria-hidden="true">Arrossega per girar-la</p>` : ''}
    </div>
    ${hasBack ? `<div class="gallery__thumbs" role="group" aria-label="Tria la foto">
      <button type="button" class="gallery__thumb is-active" aria-pressed="true" data-slide="0">${productImg(p, 'front', { alt: '', sizes: 'thumb' })}<span>${views[0]}</span></button>
      <button type="button" class="gallery__thumb" aria-pressed="false" data-slide="1">${productImg(p, 'back', { alt: '', sizes: 'thumb' })}<span>${views[1]}</span></button>
    </div>` : ''}
  </div>

  <div class="buybox" data-product-page="${p.slug}">
    <a class="chip chip--${p.category}" href="${cat.path}">${esc(cat.singular)}</a>${(p.alsoIn || []).map((id) => CATEGORY_BY_ID[id]).filter(Boolean).map((c) => ` <a class="chip chip--${c.id}" href="${c.path}">${esc(c.singular)}</a>`).join('')}
    ${p.intro ? `<p class="buybox__intro">${esc(p.intro)}</p>` : ''}
    <h1 class="buybox__title">${esc(p.name)}</h1>
    ${p.tagline ? `<p class="buybox__tagline">${esc(p.tagline)}</p>` : ''}
    <a class="rating-summary" href="#valoracions" data-rating-summary>Encara no té valoracions</a>
    <p class="buybox__price">${pricing.hasOffer(p.slug) ? `<span class="badge-offer">${offerBadge(p.slug)}</span>` : ''}${priceHtml(p.slug, { large: true })}<span class="buybox__ship">${FREE_SHIPPING ? 'Enviament gratuït inclòs' : `+ ${SHIPPING} d'enviament per comanda`}</span></p>
    ${colorPicker(p)}
    ${definition(p)}
    <p class="stock-note" data-stock-note hidden></p>
    ${SHOP ? '' : `<div class="buybox__actions" data-main-actions>
      ${orderButton('La vull', { slug: p.slug, cls: 'btn--primary btn--lg btn--grow', withColor: true, soldOut: p.soldOut })}
      ${p.soldOut ? '' : igOrderButton('Per Instagram', `Hola! M'agradaria la tassa «${title}»`, { cls: 'btn--ghost btn--lg', withColor: true })}
    </div>
    <p class="ig-note">Omples l'adreça i ja està: no pagues res fins que te la confirmem per correu.</p>`}
    ${proposalBox({ variant: 'box', base: title })}
    ${SHOP ? `<div class="buybox__actions" data-main-actions>
      <div class="qty" data-qty>
        <button type="button" class="qty__btn" data-qty-step="-1" aria-label="Una unitat menys">${icon('minus')}</button>
        <label class="sr-only" for="qty">Quantitat</label>
        <input class="qty__input" id="qty" type="number" inputmode="numeric" min="1" max="${site.maxQtyPerItem}" value="1" data-qty-input>
        <button type="button" class="qty__btn" data-qty-step="1" aria-label="Una unitat més">${icon('plus')}</button>
      </div>
      <button type="button" class="btn btn--primary btn--lg btn--grow" data-add="${p.slug}" data-with-qty>Afegeix a la cistella</button>
    </div>` : ''}
    ${trustList()}
    ${combo ? `<div class="combo">
      <a class="combo__img" href="${productUrl(combo)}" tabindex="-1" aria-hidden="true">${productImg(combo, 'front', { alt: '' })}</a>
      <div class="combo__body">
        <p class="combo__title">Combina-la amb <a href="${productUrl(combo)}">${esc(combo.name)}</a></p>
        <p class="combo__text">Les dues per ${euro(pricing.productPriceCents(p.slug) + pricing.productPriceCents(combo.slug))}</p>
      </div>
      ${SHOP ? `<button type="button" class="btn btn--small btn--ghost" data-add-both="${p.slug},${combo.slug}">Afegeix les dues</button>` : ''}
    </div>` : ''}
    <div class="details">
      <details open>
        <summary>Característiques</summary>
        ${specs()}
        <p>${p.sides === 1 ? 'Missatge i il·lustració originals d\'El Glopet.' : 'Disseny imprès al davant i al darrere de la tassa: el missatge i la definició.'}</p>
      </details>
      <details>
        <summary>Enviament</summary>
        <p>${FREE_SHIPPING ? 'Gratuït, sigui quin sigui el nombre de tasses.' : `${SHIPPING} per comanda, sigui quin sigui el nombre de tasses.`}${site.shipping.pickup ? ` T'arriba a un punt de recollida ${site.shipping.carrier} a prop teu.` : ''} Termini estimat: ${DELIVERY}. Enviem a ${esc(site.shipping.countriesLabel)}.</p>
      </details>
      <details>
        <summary>Devolucions i garantia</summary>
        <p>Aquesta tassa la pots tornar: tens 14 dies naturals des que la reps, sense donar explicacions. Garantia legal de 3 anys.${SHOP ? ' <a href="/enviaments-i-devolucions/">Com fer una devolució</a>.' : ` Escriu-nos a ${esc(site.contactEmail)} o per Instagram i t'expliquem com fer-ho.`}</p>
      </details>
    </div>
  </div>
</section>

${meaning(p)}
<section class="section section--tint" id="valoracions" aria-labelledby="rv-title">
  <div class="container reviews">
    <div>
      <h2 class="section-title" id="rv-title">Valoracions</h2>
      <div data-reviews-summary><p class="empty-note">Aquesta tassa encara no té valoracions. Si ja la tens, pots ser la primera persona a opinar.</p></div>
      <div class="review-list" data-reviews-list></div>
    </div>
    ${reviewForm(p)}
  </div>
</section>

<section class="section" aria-labelledby="related-title">
  <div class="container">
    ${sectionHead('', 'També et pot agradar', '', { id: 'related-title' })}
    ${productGrid(related)}
  </div>
</section>

<div class="sticky-buy" data-sticky-buy hidden>
  <div class="sticky-buy__info"><span class="sticky-buy__name">${esc(p.name)}</span>${priceHtml(p.slug)}</div>
  ${SHOP ? `<button type="button" class="btn btn--primary" data-add="${p.slug}" data-with-qty>Afegeix a la cistella</button>` : orderButton('La vull', { slug: p.slug, withColor: true, soldOut: p.soldOut })}
</div>`;

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Tassa «${title}»`,
    description: p.metaDescription,
    sku: p.slug,
    image: [p.images.front, p.images.back].filter(Boolean).map((i) => site.siteUrl + i),
    brand: { '@type': 'Brand', name: site.brand },
    category: cat.name,
    offers: {
      '@type': 'Offer',
      url: site.siteUrl + productUrl(p),
      priceCurrency: site.currency,
      price: (pricing.productPriceCents(p.slug) / 100).toFixed(2),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: (site.shipping.costCents / 100).toFixed(2), currency: site.currency },
        shippingDestination: site.shipping.countries.map((c) => ({ '@type': 'DefinedRegion', addressCountry: c })),
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          transitTime: { '@type': 'QuantitativeValue', minValue: site.shipping.minBusinessDays, maxValue: site.shipping.maxBusinessDays, unitCode: 'DAY' },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: site.shipping.countries,
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
      },
    },
  };

  return {
    path: productUrl(p),
    pageScript: viva ? 'tassa.js' : null,
    title: seoTitle(p, title),
    description: metaDescription(p.metaDescription, `${euro(pricing.productPriceCents(p.slug))}, enviament gratuït.`),
    ogImage: p.images.front,
    images: [p.images.front, p.images.back].filter(Boolean),
    jsonld: [productLd, breadcrumbLd(crumbs)],
    bodyClass: 'page-product',
    main,
  };
}

module.exports = { product };
