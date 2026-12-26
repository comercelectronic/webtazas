// Pàgina «La teva paraula»: tasses per encàrrec amb la paraula que defineix cada persona.
// És el centre de la venda: la persona ens diu com és qui rebrà la tassa (una paraula o dos o tres
// trets) i nosaltres proposem la paraula, la frase, el dibuix i la definició.
const { NOTA_MIDA, site, catalog, esc, euro, PRICE, COLORS_AVAILABLE, SHIPPING_LINE, icon, igOrderButton, productImg, productUrl } = require('./lib');
const cfg = require('../data/configurator.json');
const PROPOSTA = require('../data/proposta');
const MOTOR = require('../assets/proposta-motor');
const { sectionHead, breadcrumb, PROPOSAL_DM, proposalMailto } = require('./components');

const PATH = '/la-teva-paraula/';
const EXAMPLES = () => catalog.filter((p) => p.category === 'encarrec');

// Missatge que es copia en obrir el DM d'Instagram.
const DM = `${PROPOSAL_DM('')}
Quantes tasses:`;

function exampleCard(p) {
  return `<a class="encarrec-ex" href="${productUrl(p)}">
    ${productImg(p, 'front', { sizes: 'card', alt: '' })}
    <span class="encarrec-ex__word">${esc(p.intro)} ${esc(p.name === 'Dr. Lactasa' ? p.name : p.name.toLowerCase())}</span>
    <span class="encarrec-ex__trait">«${esc(p.tagline)}»</span>
  </a>`;
}

// El bot és aquí: el client omple el que vol i assets/bot.js completa la resta amb el motor de
// assets/proposta-motor.js i les paraules de data/proposta.js. Amb la variable PROPOSTA_IA=1 a Netlify,
// primer ho demana a la funció netlify/functions/proposta.js (intel·ligència artificial, amb cost); si falla, al motor.
const IA = process.env.PROPOSTA_IA === '1';
const TRETS = ['no para de parlar', 'sempre arriba tard', 'té el cap als núvols', 'ho sap tot', 'sempre hi és', 'li encanta el futbol'];
function bot() {
  const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const colors = COLORS_AVAILABLE;
  const D = {
    ...MOTOR.prepara(PROPOSTA, cfg, colors.map((c) => c.id)), ia: IA, llavor: '',
    hex: Object.fromEntries(site.colors.map((c) => [c.id, c.hex])), noms: Object.fromEntries(site.colors.map((c) => [c.id, c.name])),
    fetes: Object.fromEntries(catalog.filter((p) => !p.soldOut).map((p) => [norm(p.name), productUrl(p)])),
  };
  const camp = (name, label, max, place, { area = false, ajuda = '' } = {}) => `<div class="field bot-camp"><label for="bot-${name}"><span>${label}</span> <small data-marca>Opcional</small></label>${area
    ? `<textarea class="input" id="bot-${name}" name="${name}" rows="1" maxlength="${max}" placeholder="${esc(place)}"></textarea>` : `<input class="input" id="bot-${name}" name="${name}" maxlength="${max}" placeholder="${esc(place)}" autocomplete="off">`}${ajuda}</div>`;
  const L = cfg.limits;
  return `<div class="bot" data-bot>
  <form class="bot__form" data-bot-form novalidate>
    <div class="bot__inici">
      <div class="field"><label for="bot-com">Com és la persona?</label><textarea class="input" id="bot-com" name="com" rows="3" maxlength="400" placeholder="No para de parlar, sempre arriba tard i li encanta el futbol"></textarea></div>
      <p class="bot__trets"><span>Per exemple:</span> ${TRETS.map((t) => `<button type="button" class="pill" data-bot-tret>${t}</button>`).join(' ')}</p>
      <div class="bot__fila">
        <div class="field"><label for="bot-per">Per a qui és?</label><select class="input" id="bot-per" name="per"><option value="">Tant és</option>${PROPOSTA.relacions.map((x) => `<option value="${x[0]}">${esc(x[1])}</option>`).join('')}</select></div>
        <div class="field"><label for="bot-to">Com la vols?</label><select class="input" id="bot-to" name="to"><option value="">Com surti</option><option value="tendra">Tendra</option><option value="divertida">Divertida</option></select></div>
      </div>
      <button class="btn btn--primary btn--lg" type="submit" data-bot-genera>Genera la proposta</button>
      <p class="form-note">No cal omplir-ho tot. El que escriguis ho respectem tal com és, i el que deixis en blanc ho posem nosaltres, sempre amb dibuix. ${IA ? 'El que escrius aquí es processa amb intel·ligència artificial: no hi posis noms ni dades personals.' : 'El que escrius aquí no surt del teu navegador fins que ens ho envies.'}</p>
    </div>
    <details class="bot__camps" data-bot-camps open>
      <summary>Ja tens alguna part pensada? <small>Escriu només el que vulguis decidir tu</small></summary>
      <div class="bot__graella">
        ${camp('intro', 'Com comença', L.intro, 'Soc un…, Tu ets el meu…')}
        ${camp('word', 'La paraula o la frase', 40, 'xerraire, aixopluc…')}
        ${camp('sub', 'La frase de sota', L.sub, 'no callo, optimitzo converses')}
        ${camp('dibuix', 'El dibuix', 80, 'un gat, una guitarra…')}
        <details class="bot__mostra" data-bot-mostra><summary>Tria'l d'entre els nostres dibuixos</summary><div class="bot__dibuixos" role="group" aria-label="Dibuixos" data-bot-dibuixos></div></details>
        ${camp('def1', 'Darrere: primera definició', L.def, 'Que parla molt, sovint sense aturador.', { area: true })}
        ${camp('def2', 'Darrere: segona definició', L.def, 'Qui converteix qualsevol silenci en una oportunitat.', { area: true })}
        <div class="field bot-camp bot-camp--color"><span class="bot__etiqueta" id="bot-color">Color de l'interior i la nansa</span><div class="colors__row" role="radiogroup" aria-labelledby="bot-color">${colors.map((c) => `<label class="swatch" title="${esc(c.name)}"><input type="radio" name="color" value="${c.id}"><span class="swatch__dot dot--${c.id}"></span><span class="sr-only">${esc(c.name)}</span></label>`).join('')}</div></div>
      </div>
      <button class="btn btn--ghost" type="submit" data-bot-genera>Completa la resta</button>
    </details>
  </form>
  <div class="bot__resultat">
    <div class="bot__escena" data-bot-escena data-cara="a">
      <canvas class="tassa3d" data-bot-3d aria-hidden="true" hidden></canvas>
      <div class="bot__pla"><img src="/images/tassa-en-blanc/vermell.jpg" alt="" width="760" height="760" loading="lazy" data-bot-foto><div data-bot-pla="a"></div><div data-bot-pla="b"></div></div>
      <p class="bot__buit">Aquí hi veuràs la teva tassa, per davant i per darrere.</p>
      <div class="bot__cares"><button type="button" class="pill" data-bot-cara="a" aria-pressed="true">Davant</button> <button type="button" class="pill" data-bot-cara="b" aria-pressed="false">Darrere</button></div>
    </div>
    <p class="bot__estat" role="status" aria-live="polite" data-bot-estat></p>
    <div class="bot__accions" data-bot-accions hidden>
      <div class="bot__botons">
        <button type="button" class="btn btn--primary btn--lg" data-bot-vull>La vull · ${euro(site.customPriceCents || site.unitPriceCents)}</button>
        <button type="button" class="btn btn--ghost btn--lg" data-bot-altra>Una altra proposta</button>
      </div>
      <p class="bot__mes"><button type="button" class="btn--link" data-bot-retoca>Retoca-la</button> <button type="button" class="btn--link" data-bot-genere hidden>Posa-la en femení</button> <a href="#proposta" data-bot-envia>Prefereixo que ho penseu vosaltres</a></p>
      <p class="bot__feta" data-bot-feta hidden>Aquesta paraula ja la tenim feta: <a href="/tasses/"></a>.${site.customReturns ? '' : ' Aquella sí que la pots tornar en 14 dies.'}</p>
      <p class="form-note">Ara no pagues res. Quan ens arriba la comanda, la revisem, t'escrivim per confirmar-la i només llavors la fem.</p>
      <p class="form-note">${NOTA_MIDA}</p>
    </div>
  </div>
  <script type="application/json" data-bot-dades>${JSON.stringify(D).replace(/</g, '\\u003c')}</script>
</div>`;
}

// Formulari de proposta (Netlify Forms, com el de contacte): per a qui no vol fer servir Instagram.
function proposalForm() {
  return `<form class="form proposal-form" name="proposta" method="POST" action="/contacte-enviat/" data-netlify="true" netlify-honeypot="bot-field" data-contact-form data-success="Gràcies! Hem rebut la teva paraula. Et preparem la proposta i te l'enviem per correu, sense cap compromís.">
  <input type="hidden" name="form-name" value="proposta">
  <input type="hidden" name="subject" value="Proposta de tassa a El Glopet">
  <textarea name="proposta_del_bot" hidden aria-hidden="true"></textarea>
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
<section class="page-hero encarrec-hero">
  <div class="container encarrec-hero__grid">
    <div>
      ${breadcrumb([{ name: 'Inici', path: '/' }, { name: 'La teva paraula', path: PATH }])}
      <p class="eyebrow">Tasses per encàrrec</p>
      <h1 class="page-title">Digues-nos com és.<br><em>Nosaltres hi posem la paraula.</em></h1>
      <p class="page-lead">Cada persona té una paraula que la defineix. Explica'ns com és qui rebrà la tassa i en un moment veuràs una proposta amb la paraula, la frase, la definició i el dibuix. Si t'agrada, la demanes; si no, la canvies o en fas una altra.</p>
      <div class="hero__ctas">
        <a class="btn btn--primary btn--lg" href="#bot">Fes la proposta ara</a>
        <a class="btn btn--ghost btn--lg" href="#proposta">${icon('mail')}<span>Prefereixo escriure-us</span></a>
      </div>
      <p class="encarrec-hero__price"><strong>La proposta és gratuïta i sense compromís.</strong><br>${PRICE} per tassa · ${esc(SHIPPING_LINE)}</p>
    </div>
    <figure class="encarrec-hero__mug">
      ${productImg(hero, 'front', { sizes: 'medium', eager: true, alt: `Tassa «${hero.intro} ${hero.name.toLowerCase()}»` })}
      <figcaption>Ens van dir: <em>«llegeix fins i tot les etiquetes del xampú»</em>. Nosaltres hi vam posar: <strong>lletraferit</strong>.</figcaption>
    </figure>
  </div>
</section>

<section class="section section--white" id="bot" aria-labelledby="bot-title">
  <div class="container">
    ${sectionHead('Fes-la ara mateix', 'Omple el que vulguis. La resta la posem nosaltres.', 'Una paraula, dos trets de la persona, la frase sencera o res de res: amb el que ens donis en fem la tassa completa.', { id: 'bot-title' })}
    ${bot()}
  </div>
</section>

<section class="section" aria-labelledby="com-title">
  <div class="container narrow">
    ${sectionHead('Com funciona', 'Tres passos, i nosaltres fem la feina.', '', { id: 'com-title' })}
    <ol class="steps">
      <li><span class="steps__n">1</span><div><h3>Ens dius per a qui és</h3><p>Ens dius la paraula, si ja la tens, o dos o tres trets de la persona: què li agrada, quines manies té, com és. «No para de parlar», «sempre té el cap als núvols», «corregeix tothom»… Amb això ja en tenim prou.</p></div></li>
      <li><span class="steps__n">2</span><div><h3>Veus la proposta al moment</h3><p>Hi trobaràs la paraula, la frase del davant («Soc un…»), la definició del darrere, com en un diccionari, i un dibuix que la representa. Hi pots canviar el que vulguis o demanar-ne una altra. I si t'estimes més que la pensem amb calma, <a href="#proposta">escriu-nos</a> i te la preparem nosaltres.</p></div></li>
      <li><span class="steps__n">3</span><div><h3>La revisem i la fem</h3><p>Quan ens arriba la comanda la mirem de dalt a baix i t'escrivim per confirmar-la. Amb el teu vistiplau, fem les tasses i te les enviem ${site.shipping.pickup ? 'a un punt de recollida a prop teu,' : 'a casa'} en una capsa a punt per regalar.</p></div></li>
    </ol>
  </div>
</section>

<section class="section section--white" id="exemples" aria-labelledby="ex-title">
  <div class="container">
    ${sectionHead('Exemples reals', 'Paraules que hem fet per encàrrec.', 'Una família ens va dir com era cadascú i aquestes en van sortir. Les pots demanar tal com són o fer-ne una de nova.', { id: 'ex-title' })}
    <div class="encarrec-grid">${ex.map(exampleCard).join('')}</div>
  </div>
</section>

<section class="section" aria-labelledby="grup-title">
  <div class="container narrow encarrec-grup">
    ${sectionHead('Per a famílies, colles i equips', 'Una tassa per a cadascú.', '', { id: 'grup-title' })}
    <p>Les comandes de grup són les que més ens agraden: per a tota la família per Nadal, per als companys de feina, per a la colla o per a l'equip. Ens passes la llista amb un nom i dos o tres trets de cada persona, i et fem una proposta amb totes les tasses juntes perquè les puguis revisar d'una ullada.</p>
    <p>L'última comanda de grup va ser de <strong>21 tasses per a cinc famílies</strong>.</p>
    <p class="section-cta">${igOrderButton('Demana una proposta per al grup', DM.replace('Quantes tasses:', 'Quantes tasses (i una línia per persona):'), { cls: 'btn--primary btn--lg' })} <a class="btn btn--ghost btn--lg" href="#proposta">${icon('mail')}<span>Per correu</span></a></p>
  </div>
</section>

<section class="section section--white" aria-labelledby="faq-title">
  <div class="container narrow">
    ${sectionHead('Preguntes freqüents', 'El que ens pregunten més.', '', { id: 'faq-title' })}
    <div class="faq">
      <details><summary>Quant costa?</summary><p>El mateix que qualsevol altra tassa: ${PRICE}, amb l'enviament gratuït. La proposta és gratuïta i sense compromís.</p></details>
      <details><summary>I si no sé quina paraula posar?</summary><p>Millor! <a href="#bot">Explica'ns com és la persona</a> i te'n proposem una al moment. Si no t'acaba de convèncer, demana'n una altra o <a href="#proposta">escriu-nos</a> i la busquem nosaltres.</p></details>
      <details><summary>He d'omplir tot el formulari?</summary><p>No. Pots omplir-lo tot, només una part o res. El que escriguis ho deixem tal com ho has posat, i completem la resta: la paraula, la frase, les definicions, el color i, sempre, un dibuix.</p></details>
      <details><summary>I si vull un dibuix que no teniu?</summary><p>Escriu-lo igualment. El bot t'ensenya el que s'hi assembla més dels nostres i a nosaltres ens arriba el que has demanat. Te n'ensenyem el dibuix abans de fer la tassa.</p></details>
      <details><summary>Puc triar el color?</summary><p>Sí: l'interior i la nansa poden ser vermell, taronja, groc, verd llima, verd, blau cel, blau, rosa o negre. Si no ho tens clar, te'n proposem un que combini amb el dibuix.</p></details>
      <details><summary>La paraula ha d'existir al diccionari?</summary><p>No cal. Fem servir paraules i expressions catalanes, però també en podem inventar una per a la persona (com el «Dr. Lactasa»). Això sí: sempre en bon català.</p></details>
      <details><summary>La puc tornar?</summary><p>${NOTA_MIDA} Per això te l'ensenyem abans de fer-la. Les tasses <a href="/tasses/">que ja tenim a la web</a> sí que les pots tornar en 14 dies.</p></details>
      <details><summary>Prefereixo dissenyar-la jo</summary><p>També pots fer-ho tu mateix amb el <a href="/crea-la-teva-tassa/">configurador «Crea la teva tassa»</a>: hi tries la paraula, la frase, el dibuix i el color i veus el resultat al moment.</p></details>
    </div>
  </div>
</section>

<section class="section" id="proposta" aria-labelledby="proposta-title">
  <div class="container narrow">
    ${sectionHead('Prefereixes que la pensem nosaltres?', 'Escriu-nos i te la preparem amb calma.', 'Sense compromís: només la fem si t\'agrada.', { id: 'proposta-title' })}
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
    title: `Tasses personalitzades en català per encàrrec · ${site.brand}`,
    description: `Digues com és la persona i veuràs al moment una proposta de tassa amb la paraula catalana, la frase, el dibuix i la definició. ${PRICE}, enviament gratuït.`,
    ogImage: hero.images.front,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Service', name: 'Tasses per encàrrec amb la paraula que defineix cada persona', provider: { '@type': 'Organization', name: site.brand, url: site.siteUrl }, areaServed: 'ES', url: site.siteUrl + PATH }],
    pageScript: ['proposta-motor.js', 'estampa.js', 'bot.js'],
    main,
  };
}

module.exports = { encarrec, ENCARREC_PATH: PATH };
