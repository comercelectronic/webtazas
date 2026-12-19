// Pàgina «La teva paraula»: tasses per encàrrec amb la paraula que defineix cada persona.
// És el centre de la venda: la persona ens diu com és qui rebrà la tassa (una paraula o dos o tres
// trets) i nosaltres proposem la paraula, la frase, el dibuix i la definició.
const { site, catalog, esc, PRICE, SHIPPING_LINE, icon, igOrderButton, productImg, productUrl } = require('./lib');
const { sectionHead, breadcrumb } = require('./components');

const PATH = '/la-teva-paraula/';
const EXAMPLES = () => catalog.filter((p) => p.category === 'encarrec');

// Missatge que es copia en obrir el DM d'Instagram.
const DM = `Hola! Vull una tassa amb la paraula que defineix una persona.
Per a qui és:
Com és (2 o 3 trets, o la paraula si ja la tens):
Color que li agrada:
Quantes tasses:`;

function exampleCard(p) {
  return `<a class="encarrec-ex" href="${productUrl(p)}">
    ${productImg(p, 'front', { sizes: 'card', alt: '' })}
    <span class="encarrec-ex__word">${esc(p.intro)} ${esc(p.name === 'Dr. Lactasa' ? p.name : p.name.toLowerCase())}</span>
    <span class="encarrec-ex__trait">«${esc(p.tagline)}»</span>
  </a>`;
}

function encarrec() {
  const ex = EXAMPLES();
  const pick = (slug) => ex.find((p) => p.slug === slug) || ex[0];
  const hero = pick('lletraferit');
  const main = `
<section class="page-hero encarrec-hero">
  <div class="container encarrec-hero__grid">
    <div>
      ${breadcrumb([{ name: 'Inici', path: '/' }, { name: 'La teva paraula', path: PATH }])}
      <p class="eyebrow">Tasses per encàrrec</p>
      <h1 class="page-title">Digues-nos com és.<br><em>Nosaltres hi posem la paraula.</em></h1>
      <p class="page-lead">Cada persona té una paraula que la defineix. Ens expliques com és qui rebrà la tassa i nosaltres en triem la paraula, n'escrivim la frase i la definició i n'hi fem el dibuix. Te la proposem i, si t'agrada, la fem.</p>
      <div class="hero__ctas">
        ${igOrderButton('Demana la teva paraula', DM, { cls: 'btn--primary btn--lg' })}
        <a class="btn btn--ghost btn--lg" href="#exemples">Mira exemples ${icon('arrow')}</a>
      </div>
      <p class="encarrec-hero__price"><strong>${PRICE}</strong> per tassa · ${esc(SHIPPING_LINE)} · Proposta sense compromís</p>
    </div>
    <figure class="encarrec-hero__mug">
      ${productImg(hero, 'front', { sizes: 'medium', eager: true, alt: `Tassa «${hero.intro} ${hero.name.toLowerCase()}»` })}
      <figcaption>Ens van dir: <em>«llegeix fins i tot les etiquetes del xampú»</em>. Nosaltres hi vam posar: <strong>lletraferit</strong>.</figcaption>
    </figure>
  </div>
</section>

<section class="section section--white" aria-labelledby="com-title">
  <div class="container narrow">
    ${sectionHead('Com funciona', 'Tres passos, i nosaltres fem la feina.', '', { id: 'com-title' })}
    <ol class="steps">
      <li><span class="steps__n">1</span><div><h3>Ens dius per a qui és</h3><p>Per Instagram ens dius la paraula, si ja la tens, o dos o tres trets de la persona: què li agrada, quines manies té, com és. «No para de parlar», «sempre té el cap als núvols», «corregeix tothom»… Amb això ja en tenim prou.</p></div></li>
      <li><span class="steps__n">2</span><div><h3>Et preparem la proposta</h3><p>Triem la paraula, escrivim la frase del davant («Soc un…») i la definició del darrere, com en un diccionari, i hi dibuixem un detall que la representi. Te l'enviem amb cada tassa per davant i per darrere, en el color que hagis triat.</p></div></li>
      <li><span class="steps__n">3</span><div><h3>La revises i la fem</h3><p>Hi pots canviar el que vulguis: la paraula, la frase, el dibuix o el color. Quan ens donis el vistiplau, fem les tasses i te les enviem a casa en una capsa a punt per regalar.</p></div></li>
    </ol>
  </div>
</section>

<section class="section" id="exemples" aria-labelledby="ex-title">
  <div class="container">
    ${sectionHead('Exemples reals', 'Paraules que hem fet per encàrrec.', 'Una família ens va dir com era cadascú i aquestes en van sortir. Les pots demanar tal com són o fer-ne una de nova.', { id: 'ex-title' })}
    <div class="encarrec-grid">${ex.map(exampleCard).join('')}</div>
  </div>
</section>

<section class="section section--white" aria-labelledby="grup-title">
  <div class="container narrow encarrec-grup">
    ${sectionHead('Per a famílies, colles i equips', 'Una tassa per a cadascú.', '', { id: 'grup-title' })}
    <p>Les comandes de grup són les que més ens agraden: per a tota la família per Nadal, per als companys de feina, per a la colla o per a l'equip. Ens passes la llista amb un nom i dos o tres trets de cada persona, i et fem una proposta amb totes les tasses juntes perquè les puguis revisar d'una ullada.</p>
    <p>L'última comanda de grup va ser de <strong>21 tasses per a cinc famílies</strong>.</p>
    <p class="section-cta">${igOrderButton('Demana una proposta per al grup', DM.replace('Quantes tasses:', 'Quantes tasses (i una línia per persona):'), { cls: 'btn--primary btn--lg' })}</p>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="container narrow">
    ${sectionHead('Preguntes freqüents', 'El que ens pregunten més.', '', { id: 'faq-title' })}
    <div class="faq">
      <details><summary>Quant costa?</summary><p>El mateix que qualsevol altra tassa: ${PRICE}, amb l'enviament gratuït. La proposta és gratuïta i sense compromís.</p></details>
      <details><summary>I si no sé quina paraula posar?</summary><p>Millor! Explica'ns com és la persona i nosaltres te'n proposem una. Si no t'acaba de convèncer, en busquem una altra.</p></details>
      <details><summary>Puc triar el color?</summary><p>Sí: l'interior i la nansa poden ser vermell, taronja, groc, verd llima, verd, blau cel, blau, rosa o negre. Si no ho tens clar, te'n proposem un que combini amb el dibuix.</p></details>
      <details><summary>La paraula ha d'existir al diccionari?</summary><p>No cal. Fem servir paraules i expressions catalanes, però també en podem inventar una per a la persona (com el «Dr. Lactasa»). Això sí: sempre en bon català.</p></details>
      <details><summary>Prefereixo dissenyar-la jo</summary><p>També pots fer-ho tu mateix amb el <a href="/crea-la-teva-tassa/">configurador «Crea la teva tassa»</a>: hi tries la paraula, la frase, el dibuix i el color i veus el resultat al moment.</p></details>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container narrow" style="text-align:center">
    <h2 class="section-title">Quina és la paraula de la teva persona?</h2>
    <p class="section-text">Escriu-nos per Instagram i te la proposem.</p>
    <p class="section-cta">${igOrderButton('Demana la teva paraula', DM, { cls: 'btn--primary btn--lg' })}</p>
  </div>
</section>`;
  return {
    path: PATH,
    title: `Tasses personalitzades amb la paraula que defineix cada persona · ${site.brand}`,
    description: `Ens dius com és la persona i nosaltres hi posem la paraula catalana, la frase, el dibuix i la definició. Proposta gratuïta. ${PRICE} per tassa amb enviament gratuït.`,
    ogImage: hero.images.front,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Service', name: 'Tasses per encàrrec amb la paraula que defineix cada persona', provider: { '@type': 'Organization', name: site.brand, url: site.siteUrl }, areaServed: 'ES', url: site.siteUrl + PATH }],
    main,
  };
}

module.exports = { encarrec, ENCARREC_PATH: PATH };
