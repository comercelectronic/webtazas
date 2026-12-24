const { site, catalog, CATEGORIES, CATEGORY_BY_ID, esc, PRICE, SHIPPING_LINE, DELIVERY, icon, productUrl, productImg, jsonLd, priceHtml, pricing, offerBadge, SHOP, IG_PROFILE, igOrderButton, teTassa, tema, tassaViva } = require('./lib');

// Menú curt: el centre de la venda és l'encàrrec («La teva paraula»). Totes les categories
// són a /tasses/ (filtres) i al peu de pàgina.
const NAV = [
  { href: '/tasses/', label: 'Totes les tasses' },
  ...['amor', 'caracter', 'frases'].map((id) => CATEGORY_BY_ID[id]).filter(Boolean).map((c) => ({ href: c.path, label: c.name })),
  { href: '/#packs', label: 'Packs' },
  { href: '/crea-la-teva-tassa/', label: 'Dissenya-la tu' },
  { href: '/la-teva-paraula/', label: 'La teva paraula', highlight: true },
];

function head({ title, description, path, ogImage, jsonld = [], noindex = false, assetVersion, adminScript = false, pageScript = null, estampa = false }) {
  const url = site.siteUrl + path;
  const image = site.siteUrl + (ogImage || '/images/tasses/aixopluc/vermell-front.jpg');
  return `<!doctype html>
<html lang="ca" data-v="${assetVersion}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.brand)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F4EFE6">
<link rel="preload" href="/assets/fonts/lora.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css?v=${assetVersion}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${jsonld.map(jsonLd).join('\n')}
<script defer src="/assets/catalog.js?v=${assetVersion}"></script>
<script defer src="/assets/app.js?v=${assetVersion}"></script>
${adminScript ? `<script defer src="/assets/admin.js?v=${assetVersion}"></script>` : ''}
${estampa ? `<script defer src="/assets/estampa.js?v=${assetVersion}"></script>` : ''}
${pageScript ? `<script defer src="/assets/${pageScript}?v=${assetVersion}"></script>` : ''}
</head>`;
}

function header(path) {
  const links = NAV.map((n) => `<li><a href="${n.href}"${n.highlight ? ' class="nav-cta"' : ''}${path === n.href ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`).join('');
  return `<a class="skip-link" href="#main">Salta al contingut</a>
<div class="announce"><div class="container announce__inner">
  <span>Tasses a <strong>${PRICE}</strong> amb <strong>enviament gratuït</strong></span>
  <span class="announce__sep" aria-hidden="true">·</span>
  <span>${SHOP ? 'Pagament segur amb Stripe' : `Comandes per Instagram: <strong>@${esc(site.instagram)}</strong>`}</span>
  <span class="announce__sep" aria-hidden="true">·</span>
  <span>14 dies per retornar-la</span>
</div></div>
<header class="site-header">
  <div class="container site-header__inner">
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
      ${icon('menu')}<span class="sr-only">Menú</span>
    </button>
    <a class="logo" href="/"><img src="/assets/brand/el-glopet-logo.svg" alt="${esc(site.brand)}, inici" width="148" height="36"></a>
    <nav class="site-nav" id="site-nav" aria-label="Principal"><ul>${links}</ul></nav>
    ${SHOP ? `<button class="cart-btn" type="button" data-cart-open aria-label="Obre la cistella (0 productes)">
      ${icon('bag')}<span class="cart-btn__count" data-cart-count>0</span>
    </button>` : `<a class="cart-btn" href="${IG_PROFILE}" target="_blank" rel="noopener" aria-label="${esc(site.brand)} a Instagram">${icon('instagram')}</a>`}
  </div>
</header>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      <a class="logo logo--light" href="/"><img src="/assets/brand/el-glopet-logo-light.svg" alt="${esc(site.brand)}" width="164" height="40" loading="lazy"></a>
      <p>Tasses amb paraules i expressions catalanes per regalar. Una paraula, dues definicions.</p>
      <p class="site-footer__pay">${SHOP ? `${icon('lock')} Pagament segur amb Stripe` : `${icon('instagram')} Comandes per Instagram @${esc(site.instagram)}`}</p>
    </div>
    <nav aria-label="Botiga">
      <h2 class="site-footer__title">Botiga</h2>
      <ul>
        <li><a href="/tasses/">Totes les tasses</a></li>
        ${CATEGORIES.map((c) => `<li><a href="${c.path}">${esc(c.name)}</a></li>`).join('')}
        <li><a href="/tasses/ofertes/">Ofertes</a></li>
        <li><a href="/#packs">Packs per regalar</a></li>
        <li><a href="/la-teva-paraula/">La teva paraula (per encàrrec)</a></li>
        <li><a href="/crea-la-teva-tassa/">Crea la teva tassa</a></li>
        <li><a href="/idees-de-regal/">Idees de regal</a></li>
        <li><a href="/quina-paraula-ets/">Test: quina paraula ets?</a></li>
        <li><a href="/targeta-de-regal/">Targeta de regal per imprimir</a></li>
      </ul>
    </nav>
    <nav aria-label="Ajuda">
      <h2 class="site-footer__title">Ajuda</h2>
      <ul>
        ${SHOP ? `<li><a href="/enviaments-i-devolucions/">Enviaments i devolucions</a></li>
        <li><a href="/condicions-venda/">Condicions de venda</a></li>` : `<li><a href="${IG_PROFILE}" target="_blank" rel="noopener">Instagram @${esc(site.instagram)}</a></li>`}
        <li><a href="/#contacte">Contacte</a></li>
        <li><a href="/newsletter/">Newsletter</a></li>
      </ul>
    </nav>
    <nav aria-label="Informació legal">
      <h2 class="site-footer__title">Legal</h2>
      <ul>
        <li><a href="/avis-legal/">Avís legal</a></li>
        <li><a href="/privacitat/">Política de privacitat</a></li>
        <li><a href="/cookies/">Política de cookies</a></li>
        ${(site.cookies && site.cookies.optional || []).length ? '<li><button type="button" class="link-btn" data-cookie-settings>Configura les cookies</button></li>' : ''}
      </ul>
    </nav>
  </div>
  <div class="container site-footer__bottom">
    <p>© ${year} ${esc(site.brand)}. Preus en euros.</p>
  </div>
</footer>`;
}

function cartDrawer() {
  return `<div class="drawer-backdrop" data-cart-close hidden></div>
<aside class="drawer" id="cart" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true" data-cart>
  <div class="drawer__head">
    <h2 id="cart-title">La teva cistella</h2>
    <button type="button" class="icon-btn" data-cart-close aria-label="Tanca la cistella">${icon('close')}</button>
  </div>
  <div class="drawer__body" data-cart-items></div>
  <div class="drawer__upsell" data-cart-upsell hidden></div>
  <div class="drawer__foot" data-cart-foot hidden>
    <dl class="totals">
      <div><dt>Subtotal</dt><dd data-cart-subtotal></dd></div>
      <div><dt>Enviament</dt><dd data-cart-shipping></dd></div>
      <div class="totals__grand"><dt>Total</dt><dd data-cart-total></dd></div>
    </dl>
    <button type="button" class="btn btn--primary btn--block btn--lg" data-checkout>Finalitza la compra</button>
    <p class="drawer__legal">${icon('lock')} Pagament segur amb Stripe. En continuar acceptes les <a href="/condicions-venda/">condicions de venda</a>.</p>
  </div>
</aside>
<div class="toast" role="status" aria-live="polite" data-toast></div>`;
}

function page(opts, main) {
  return `${head(opts)}
<body class="${opts.bodyClass || ''}"${opts.bodyStyle ? ` style="${opts.bodyStyle}"` : ''}>
${header(opts.path)}
<main id="main">
${main}
</main>
${footer()}
${SHOP ? cartDrawer() : '<div class="toast" role="status" aria-live="polite" data-toast></div>'}
</body>
</html>
`;
}

function trustList(cls = '') {
  return `<ul class="trust ${cls}">
  <li>${SHOP ? `${icon('lock')}<span>Pagament segur amb Stripe</span>` : `${icon('instagram')}<span>Comanda per missatge directe a Instagram</span>`}</li>
  <li>${icon('truck')}<span>${SHIPPING_LINE} · ${DELIVERY}</span></li>
  <li>${icon('return')}<span>14 dies per retornar-la i 3 anys de garantia</span></li>
</ul>`;
}

function productCard(p, { eager = false, headingLevel = 3 } = {}) {
  const cat = CATEGORY_BY_ID[p.category];
  const h = `h${headingLevel}`;
  const viva = teTassa(p);
  return `<article class="card" data-product="${p.slug}" data-category="${p.category}">
  <a class="card__media${viva ? ' card__media--viva' : ''}" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"${viva ? ` style="${tema(p.defaultColor)}"` : ''}>
    ${viva ? tassaViva(p, { eager, back: true }) : `${productImg(p, 'front', { eager, cls: 'card__img' })}
    ${p.images.back ? productImg(p, 'back', { cls: 'card__img card__img--back', alt: '' }) : ''}`}
    ${pricing.hasOffer(p.slug) ? `<span class="card__badge">${offerBadge(p.slug)}</span>` : ''}
    <span class="card__stock" data-stock-badge${p.soldOut ? '' : ' hidden'}>${p.soldOut ? 'Exhaurida' : ''}</span>
  </a>
  <div class="card__body">
    <p class="chip chip--${p.category}">${esc(cat.singular)}</p>
    <${h} class="card__title"><a href="${productUrl(p)}">${esc(p.name)}</a></${h}>
    <p class="card__text">${esc(p.summary)}</p>
    ${(p.colors || []).length ? `<p class="card__colors"><span class="sr-only">Disponible en ${p.colors.length} colors</span>${p.colors.map((c) => `<span class="dot dot--${c}" aria-hidden="true"></span>`).join('')}</p>` : ''}
    <p class="card__rating" data-rating hidden></p>
    <div class="card__foot${viva ? ' card__foot--viva' : ''}">
      ${priceHtml(p.slug)}
      ${viva && p.images.back ? `<button type="button" class="card__gira" data-gira-card aria-pressed="false"><span>Darrere</span><span class="sr-only"> de «${esc(p.name)}»</span></button>` : ''}
      ${SHOP ? `<button type="button" class="btn btn--small" data-add="${p.slug}">Afegeix<span class="sr-only"> «${esc(p.name)}» a la cistella</span></button>`
    : igOrderButton('La vull', `Hola! M'agradaria la tassa «${p.intro ? `${p.intro} ${p.name.toLowerCase()}` : p.name}».`, { cls: 'btn--small', srText: `«${esc(p.name)}»: demana-la per Instagram`, soldOut: p.soldOut })}
    </div>
  </div>
</article>`;
}

function productGrid(products, opts) {
  return `<div class="grid">${products.map((p, i) => productCard(p, { ...opts, eager: opts && opts.eagerFirst && i < 4 })).join('\n')}</div>`;
}

function newsletterForm(source, idSuffix) {
  const id = `nl-${idSuffix}`;
  return `<form class="nl-form" data-newsletter-form data-source="${source}" novalidate>
  <div class="nl-form__row">
    <label class="sr-only" for="${id}-email">Correu electrònic</label>
    <input class="input" id="${id}-email" type="email" name="email" autocomplete="email" required placeholder="El teu correu electrònic">
    <button class="btn btn--primary" type="submit">Subscriu-me</button>
  </div>
  <label class="check" for="${id}-consent">
    <input type="checkbox" id="${id}-consent" name="consent" required>
    <span>${esc(site.newsletterConsent.text)}</span>
  </label>
  <div class="hp" aria-hidden="true"><label>No omplis aquest camp <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <p class="form-note">Rebràs un correu per confirmar la subscripció. Responsable: el titular ${esc(site.brandOf)} (vegeu l'<a href="/avis-legal/">avís legal</a>). Finalitat: enviar-te la newsletter. Base legal: el teu consentiment. Proveïdor d'enviament: Resend. Pots exercir els teus drets i consultar-ne més detalls a la <a href="/privacitat/">política de privacitat</a>.</p>
  <p class="form-status" role="status" aria-live="polite" data-form-status></p>
</form>`;
}

function sectionHead(eyebrow, title, text, { id, level = 2 } = {}) {
  return `<div class="section-head">
  ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
  <h${level} class="section-title"${id ? ` id="${id}"` : ''}>${title}</h${level}>
  ${text ? `<p class="section-text">${text}</p>` : ''}
</div>`;
}

function breadcrumb(items) {
  return `<nav class="breadcrumb" aria-label="Ruta de navegació"><ol>${items.map((it, i) =>
    i === items.length - 1 ? `<li aria-current="page">${esc(it.name)}</li>` : `<li><a href="${it.path}">${esc(it.name)}</a></li>`).join('')}</ol></nav>`;
}

const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: site.siteUrl + it.path })),
});

// Missatge per demanar una proposta per encàrrec (es copia en obrir el DM d'Instagram).
const PROPOSAL_DM = (base) => `Hola! M'agradaria una proposta de tassa, sense compromís.${base ? ` Com la tassa «${base}», però amb una altra paraula.` : ''}
La paraula (o com és la persona):
És per a:
Color que li agrada:`;

// Caixa «Envia'ns la paraula i et fem una proposta sense compromís». variant: 'band' (ampla) o 'box' (dins la fitxa).
// Enllaç de correu amb el mateix missatge ja escrit.
function proposalMailto(base = '') {
  const q = `subject=${encodeURIComponent('Proposta de tassa' + (base ? ` (com «${base}»)` : ''))}&body=${encodeURIComponent(PROPOSAL_DM(base))}`;
  return `mailto:${site.contactEmail}?${q}`;
}
function mailButton(base, cls) {
  return `<a class="btn ${cls}" href="${esc(proposalMailto(base))}">${icon('mail')}<span>Per correu</span></a>`;
}

function proposalBox({ variant = 'band', base = '' } = {}) {
  const btn = igOrderButton('Envia\'ns la paraula per Instagram', PROPOSAL_DM(base), { cls: variant === 'band' ? 'btn--primary btn--lg' : 'btn--ghost btn--grow' })
    + mailButton(base, variant === 'band' ? 'btn--ghost btn--lg' : 'btn--ghost');
  if (variant === 'box') {
    return `<div class="proposal-box">
  <p class="proposal-box__title">Vols una altra paraula?</p>
  <p class="proposal-box__text">Envia'ns per Instagram o per correu la paraula que vols, o com és la persona, i et fem una <strong>proposta gratuïta i sense compromís</strong>: frase, dibuix i definició.</p>
  <div class="proposal-box__actions">${btn}</div>
</div>`;
  }
  return `<div class="proposal-band">
  <div>
    <p class="proposal-band__title">No hi trobes la paraula?</p>
    <p class="proposal-band__text">Envia'ns-la per Instagram o per correu (o explica'ns com és la persona) i et fem una <strong>proposta gratuïta i sense compromís</strong>. Només la fem si t'agrada.</p>
  </div>
  <div class="proposal-band__actions">${btn}<a class="btn btn--link" href="/la-teva-paraula/">Com funciona</a></div>
</div>`;
}

module.exports = { proposalBox, PROPOSAL_DM, proposalMailto, page, productCard, productGrid, newsletterForm, sectionHead, trustList, breadcrumb, breadcrumbLd, NAV, catalog };
