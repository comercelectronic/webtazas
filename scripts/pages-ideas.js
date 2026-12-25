// Secció «Idees de regal»: articles pensats per a les cerques de Google
// (amic invisible, regals de Nadal en català...). El contingut és a scripts/articles.js.
const { site, esc, BY_SLUG, productUrl } = require('./lib');
const { breadcrumb, breadcrumbLd, productGrid } = require('./components');
const articles = require('./articles');
const VIDEOS = require('../data/videos.json');
const { jugarCards } = require('./pages-jugar');

const BASE = '/idees-de-regal/';
const fmtDate = (d) => new Intl.DateTimeFormat('ca-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' }).format(new Date(`${d}T12:00:00Z`));

function readingMinutes(a) {
  const text = [a.lead, ...a.sections.map((s) => `${s.html || ''} ${(s.words || []).map((w) => `${w[0]} ${w[1]}`).join(' ')}`)].join(' ').replace(/<[^>]+>/g, ' ');
  return Math.max(2, Math.round(text.split(/\s+/).filter(Boolean).length / 200) + 1);
}

function productsOf(section) {
  return (section.products || []).map((s) => {
    const p = BY_SLUG[s];
    if (!p) throw new Error(`Article: tassa desconeguda «${s}»`);
    return p;
  });
}

function wordList(section) {
  if (!section.words) return '';
  return `<dl class="word-list">${section.words.map(([word, meaning, slug]) => {
    if (slug && !BY_SLUG[slug]) throw new Error(`Article: tassa desconeguda «${slug}»`);
    return `<div><dt>${esc(word)}</dt><dd>${esc(meaning)}${slug ? ` <a href="${productUrl(BY_SLUG[slug])}">Té tassa<span class="sr-only">: ${esc(word)}</span></a>` : ''}</dd></div>`;
  }).join('')}</dl>`;
}

/** Vídeos curts dins d'una guia: no es baixen fins que es toquen (només se'n carrega la portada). */
function videoList(section) {
  if (!section.videos) return '';
  return `<div class="guia-videos">${section.videos.map((n) => {
    if (!VIDEOS[n]) throw new Error(`Article: vídeo desconegut «${n}»`);
    return `<figure><video controls playsinline preload="none" width="540" height="960" poster="/videos/${n}.jpg" src="/videos/${n}.mp4" aria-label="Vídeo: ${esc(VIDEOS[n].titol)}"></video><figcaption>${esc(VIDEOS[n].titol)}</figcaption></figure>`;
  }).join('')}</div>`;
}
const videoLd = (a) => a.sections.flatMap((s) => s.videos || []).map((n) => ({ '@type': 'VideoObject', name: VIDEOS[n].titol, description: VIDEOS[n].text, thumbnailUrl: `${site.siteUrl}/videos/${n}.jpg`, contentUrl: `${site.siteUrl}/videos/${n}.mp4`, uploadDate: `${a.published}T09:00:00+01:00`, duration: `PT${VIDEOS[n].segons}S`, inLanguage: 'ca' }));

// Índex per grups. Les guies de llengua es llegeixen tot l'any; les de dates, en ordre de calendari.
const GRUPS = [
  ['El català de cada dia', ['les-hores-en-catala', 'com-es-diu-a-cada-lloc', 'com-dir-que-plou-en-catala', 'embarbussaments-en-catala', 'costums-catalans-d-hivern']],
  ['Paraules i expressions', ['paraules-boniques-en-catala', 'paraules-catalanes-que-es-perden', 'insults-en-catala', 'frases-fetes-en-catala', 'refranys-catalans', 'castellanismes-en-catala']],
  ['Què dir i què escriure', ['frases-d-amor-en-catala', 'felicitar-l-aniversari-en-catala']],
  ['Regals segons la data', ['regals-de-reis-en-catala', 'regals-de-sant-valenti-en-catala', 'regals-dia-del-pare-en-catala', 'regals-de-sant-jordi-en-catala', 'regals-dia-de-la-mare-en-catala', 'regals-per-a-mestres-en-catala', 'amic-invisible-en-catala', 'regals-de-nadal-en-catala']],
].map(([name, slugs]) => [name, slugs.map((x) => articles.find((a) => a.slug === x))]);
for (const a of articles) if (!GRUPS.some(([, L]) => L.includes(a))) throw new Error(`Article sense grup: ${a.slug}`);

/** Tres guies més: les següents del mateix grup i, si no n'hi ha prou, de les altres. */
function moreFrom(a) {
  const own = GRUPS.find(([, L]) => L.includes(a))[1];
  const i = own.indexOf(a);
  const rest = GRUPS.filter(([, L]) => L !== own).map(([, L]) => L[i % L.length]);
  return [...own.slice(i + 1), ...own.slice(0, i)].slice(0, 2).concat(rest).filter((x, k, L) => x !== a && L.indexOf(x) === k).slice(0, 3);
}
const guideCard = (a) => `<li class="article-card">
        <a href="${BASE}${a.slug}/">
          <img src="${a.image}" alt="" width="600" height="600" loading="lazy">
          <span>
            <strong>${esc(a.title)}</strong>
            <span>${esc(a.description)}</span>
          </span>
        </a>
      </li>`;

function article(a) {
  const path = `${BASE}${a.slug}/`;
  const crumbs = [{ name: 'Inici', path: '/' }, { name: 'Idees de regal', path: BASE }, { name: a.title, path }];
  const mentioned = a.sections.flatMap(productsOf);
  const main = `
<article>
  <section class="page-hero">
    <div class="container narrow">
      ${breadcrumb(crumbs)}
      <h1 class="page-title">${esc(a.title)}</h1>
      <p class="article-meta"><time datetime="${a.published}">${fmtDate(a.published)}</time> · ${readingMinutes(a)} min de lectura</p>
      <p class="page-lead">${esc(a.lead)}</p>
    </div>
  </section>
  ${a.sections.map((s) => {
    const prods = productsOf(s);
    return `<section class="section section--flush article-section">
    <div class="container narrow prose">
      <h2>${esc(s.h2)}</h2>
      ${s.html || ''}
      ${wordList(s)}
      ${videoList(s)}
    </div>
    ${prods.length ? `<div class="container">${productGrid(prods, { headingLevel: 3 })}</div>` : ''}
  </section>`;
  }).join('\n')}
  <section class="section section--flush" aria-labelledby="mes-title">
    <div class="container narrow">
      <h2 id="mes-title" class="article-group">Continua llegint</h2>
      <ul class="article-list">
      ${moreFrom(a).map(guideCard).join('\n')}
      </ul>
    </div>
  </section>
  <section class="section">
    <div class="container narrow prose">
      <p>Totes les tasses: <a href="/tasses/">tasses amb paraules catalanes</a> · <a href="/crea-la-teva-tassa/">crea la teva</a> · <a href="/quina-paraula-ets/">quina paraula ets?</a> · <a href="${BASE}">més idees de regal</a></p>
    </div>
  </section>
</article>`;

  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.description,
      datePublished: a.published,
      dateModified: a.updated || a.published,
      inLanguage: 'ca',
      image: site.siteUrl + a.image,
      mainEntityOfPage: site.siteUrl + path,
      author: { '@type': 'Organization', name: site.brand, url: site.siteUrl + '/' },
      publisher: { '@type': 'Organization', name: site.brand, logo: { '@type': 'ImageObject', url: `${site.siteUrl}/assets/brand/el-glopet-mark-512.png` } },
      ...(videoLd(a).length ? { video: videoLd(a) } : {}),
      mentions: mentioned.map((p) => ({ '@type': 'Product', name: p.name, url: site.siteUrl + productUrl(p) })),
    },
    breadcrumbLd(crumbs),
  ];

  return {
    path,
    title: (a.metaTitle || a.title).length <= 50 ? `${a.metaTitle || a.title} · ${site.brand}` : a.metaTitle || a.title,
    lastmod: a.updated || a.published,
    description: a.description,
    ogImage: a.image,
    jsonld,
    bodyClass: 'page-article',
    main,
  };
}

function index() {
  const crumbs = [{ name: 'Inici', path: '/' }, { name: 'Idees de regal', path: BASE }];
  const main = `
<section class="page-hero">
  <div class="container narrow">
    ${breadcrumb(crumbs)}
    <h1 class="page-title">Idees de regal en català</h1>
    <p class="page-lead">Guies per encertar el regal segons la data i la persona, llistes de paraules, insults i frases fetes amb el que volen dir, i un parell de jocs per passar l'estona en català.</p>
  </div>
</section>
<section class="section section--flush">
  <div class="container narrow">
    <h2 class="article-group">Per jugar</h2>
    <ul class="article-list">${jugarCards()}</ul>
    ${GRUPS.map(([name, list]) => `<h2 class="article-group">${esc(name)}</h2>
    <ul class="article-list">
      ${list.map(guideCard).join('\n')}
    </ul>`).join('\n')}
  </div>
</section>`;
  return {
    path: BASE,
    title: `Idees de regal i paraules en català · ${site.brand}`,
    description: 'Guies en català: refranys, frases fetes, insults i paraules boniques amb el significat, i idees de regal per a cada data i cada persona.',
    jsonld: [breadcrumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: GRUPS.flatMap(([, L]) => L).map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: `${site.siteUrl}${BASE}${a.slug}/` })) }],
    main,
  };
}

const ideasPages = () => [index(), ...articles.map(article)];

module.exports = { ideasPages, IDEAS_PATH: BASE };
