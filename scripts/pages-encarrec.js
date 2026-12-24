// Pàgina «La teva paraula»: tasses per encàrrec amb la paraula que defineix cada persona.
// És el centre de la venda: la persona ens diu com és qui rebrà la tassa (una paraula o dos o tres
// trets) i nosaltres proposem la paraula, la frase, el dibuix i la definició.
const { site, catalog, esc, PRICE, COLORS_AVAILABLE, SHIPPING_LINE, icon, igOrderButton, productImg, productUrl, teTassa, tema, tassaViva } = require('./lib');
const { sectionHead, breadcrumb, PROPOSAL_DM, proposalMailto } = require('./components');

const PATH = '/la-teva-paraula/';
const EXAMPLES = () => catalog.filter((p) => p.category === 'encarrec');

// Missatge que es copia en obrir el DM d'Instagram.
const DM = `${PROPOSAL_DM('')}
Quantes tasses:`;

function exampleCard(p) {
  return `<a class="encarrec-ex" href="${productUrl(p)}">
    ${teTassa(p) ? `<span class="card__media card__media--viva" style="${tema(p.defaultColor)}">${tassaViva(p)}</span>` : productImg(p, 'front', { sizes: 'card', alt: '' })}
    <span class="encarrec-ex__word">${esc(p.intro)} ${esc(p.name === 'Dr. Lactasa' ? p.name : p.name.toLowerCase())}</span>
    <span class="encarrec-ex__trait">«${esc(p.tagline)}»</span>
  </a>`;
}

// Formulari de proposta (Netlify Forms, com el de contacte): per a qui no vol fer servir Instagram.
function proposalForm() {
  return `<form class="form proposal-form" name="proposta" method="POST" action="/contacte-enviat/" data-netlify="true" netlify-honeypot="bot-field" data-contact-form data-success="Gràcies! Hem rebut la teva paraula. Et preparem la proposta i te l'enviem per correu, sense cap compromís.">
  <input type="hidden" name="form-name" value="proposta">
  <p class="hp" aria-hidden="true"><label>No omplis aquest camp <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
  <div class="field"><label for="p-paraula">La paraula, o com és la persona</label><textarea class="input" id="p-paraula" name="paraula" rows="4" required minlength="3" maxlength="2000" placeholder="Per exemple: «xerraire», o «no para de parlar, sempre arriba tard i li encanta el futbol»"></textarea></div>
  <div class="proposal-form__row">
    <div class="field"><label for="p-qui">És per a</label><input class="input" id="p-qui" name="per_a" maxlength="120" placeholder="La meva germana, el meu cap…"></div>
    <div class="field"><label for="p-color">Color</label><select class="input" id="p-color" name="color"><option value="">Que el proposeu vosaltres</option>${COLORS_AVAILABLE.map((c) => `<option>${esc(c.name)}</option>`).join('')}</select></div>
    <div class="field"><label for="p-qt">Quantes tasses</label><input class="input" id="p-qt" name="quantes" type="number" min="1" max="200" value="1" inputmode="numeric"></div>
  </div>
  <div class="proposal-form__row proposal-form__row--2">
    <div class="field"><label for="p-name">El teu nom</label><input class="input" id="p-name" name="nom" autocomplete="name" required maxlength="80"></div>
    <div class="field"><label for="p-email">Correu electrònic</label><input class="input" id="p-email" name="email" type="email" autocomplete="email" required maxlength="254"></div>
  </div>
  <label class="check" for="p-privacy"><input type="checkbox" id="p-privacy" name="privacitat" value="si" required><span>He llegit la informació sobre protecció de dades.</span></label>
  <p class="form-note">Responsable: el titular ${esc(site.brandOf)}. Finalitat: preparar-te la proposta i respondre't. Base legal: el teu consentiment. Les dades es desen a Netlify (allotjament). Drets i més informació a la <a href="/privacitat/">política de privacitat</a>.</p>
  <button class="btn btn--primary btn--lg" type="submit">Demana la proposta</button>
  <p class="form-status" role="status" aria-live="polite" data-form-status></p>
</form>`;
}

function encarrec() {
  const ex = EXAMPLES();
  const pick = (slug) => ex.find((p) => p.slug === slug) || ex[0];
  const hero = pick('lletraferit');
  const main = `
<section class="page-hero encarrec-hero" style="${tema(hero.defaultColor)}">
  <div class="container encarrec-hero__grid">
    <div>
      ${breadcrumb([{ name: 'Inici', path: '/' }, { name: 'La teva paraula', path: PATH }])}
      <p class="eyebrow">Tasses per encàrrec</p>
      <h1 class="page-title">Digues-nos com és.<br><em>Nosaltres hi posem la paraula.</em></h1>
      <p class="page-lead">Cada persona té una paraula que la defineix. Ens expliques com és qui rebrà la tassa i nosaltres en triem la paraula, n'escrivim la frase i la definició i n'hi fem el dibuix. Te la proposem i, si t'agrada, la fem.</p>
      <div class="hero__ctas">
        ${igOrderButton('Demana-la per Instagram', DM, { cls: 'btn--tema btn--lg' })}
        <a class="btn btn--vora btn--lg" href="#proposta">${icon('mail')}<span>Per correu o formulari</span></a>
      </div>
      <p class="encarrec-hero__price"><strong>Envia'ns la paraula per Instagram, per correu o amb el formulari i et fem una proposta gratuïta i sense compromís.</strong><br>${PRICE} per tassa · ${esc(SHIPPING_LINE)}</p>
    </div>
    <figure class="encarrec-hero__mug">
      ${teTassa(hero) ? tassaViva(hero, { eager: true, cls: 'surt', alt: `Tassa «${hero.intro} ${hero.name.toLowerCase()}»` }) : productImg(hero, 'front', { sizes: 'medium', eager: true, alt: `Tassa «${hero.intro} ${hero.name.toLowerCase()}»` })}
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
    <p class="section-cta">${igOrderButton('Demana una proposta per al grup', DM.replace('Quantes tasses:', 'Quantes tasses (i una línia per persona):'), { cls: 'btn--primary btn--lg' })} <a class="btn btn--ghost btn--lg" href="#proposta">${icon('mail')}<span>Per correu</span></a></p>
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

<section class="section section--white" id="proposta" aria-labelledby="proposta-title">
  <div class="container narrow">
    ${sectionHead('Demana la teva proposta', 'Quina és la paraula de la teva persona?', 'Sense compromís: te la preparem i només la fem si t\'agrada.', { id: 'proposta-title' })}
    <div class="proposal-ways">
      ${igOrderButton('Per Instagram', DM, { cls: 'btn--primary' })}
      <a class="btn btn--ghost" href="${esc(proposalMailto())}">${icon('mail')}<span>Per correu (${esc(site.contactEmail)})</span></a>
    </div>
    <p class="proposal-ways__or">o omple aquest formulari:</p>
    ${proposalForm()}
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
