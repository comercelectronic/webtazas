// Pàgina «La teva comanda» (/demanar/): formulari directe amb les tasses que la persona ha triat
// o la que ha dissenyat al configurador. Arriba per Netlify Forms (formulari «comanda»), com el de
// contacte. No és un pagament: es confirma després per correu. El comportament és a assets/demanar.js.
const { NOTA_MIDA, site, catalog, esc, SHIPPING_LINE, DELIVERY, icon, IG_DM, IG_PROFILE } = require('./lib');
const { breadcrumb } = require('./components');

const PATH = '/demanar/';
// Amb "pickup" a data/site.json, la comanda s'envia a un punt de recollida del transportista: cal el mòbil per avisar.
const PUNT = site.shipping.pickup ? site.shipping.carrier : null;
const PAISOS = { ES: 'Espanya', AD: 'Andorra', FR: 'França', PT: 'Portugal', IT: 'Itàlia', DE: 'Alemanya' };

function demanar() {
  const dades = {
    ig: IG_DM,
    correu: site.contactEmail,
    noms: Object.fromEntries(catalog.map((p) => [p.slug, p.intro ? `${p.intro} ${p.name === 'Dr. Lactasa' ? p.name : p.name.toLowerCase()}` : p.name])),
  };
  const opcions = catalog.filter((p) => !p.soldOut).map((p) => [dades.noms[p.slug], p.slug]).sort((a, b) => a[0].localeCompare(b[0], 'ca'));
  const main = `
<section class="container comanda" data-comanda>
  ${breadcrumb([{ name: 'Inici', path: '/' }, { name: 'La teva comanda', path: PATH }])}
  <h1 class="page-title">La teva comanda</h1>
  <p class="page-lead">Omple les dades i envia-la. Ara no pagues res: t'escrivim per correu per confirmar-la i dir-te com pagar-la.</p>
  <noscript><p class="form-status is-error">Per fer servir aquesta pàgina cal JavaScript. També pots demanar la tassa per <a href="${IG_PROFILE}">Instagram</a> o a <a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a>.</p></noscript>
  <form class="comanda__grid" name="comanda" method="POST" action="/contacte-enviat/" data-netlify="true" netlify-honeypot="bot-field" data-comanda-form novalidate>
    <input type="hidden" name="form-name" value="comanda">
    <input type="hidden" name="subject" value="Comanda nova a El Glopet">
    <p class="hp" aria-hidden="true"><label>No omplis aquest camp <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
    <textarea name="comanda" hidden aria-hidden="true" data-comanda-text></textarea>
    <input type="hidden" name="total" data-comanda-total-camp>
    <textarea name="fitxers_impressio" hidden aria-hidden="true" data-comanda-fitxers></textarea>
    <div class="comanda__tasses">
      <h2 class="h3" id="tasses-title">Les tasses</h2>
      <ul class="comanda__llista" aria-labelledby="tasses-title" data-comanda-llista></ul>
      <p class="comanda__buida" data-comanda-buida hidden>Encara no has triat cap tassa. Tria-la aquí sota, <a href="/tasses/">mira-les totes</a> o <a href="/la-teva-paraula/#bot">fes-ne una amb la teva paraula</a>.</p>
      <div class="field comanda__afegir"><label for="co-afegir">Afegeix una altra tassa</label><select class="input" id="co-afegir" data-comanda-afegir><option value="">Tria-la…</option>${opcions.map(([n, s]) => `<option value="${s}">${esc(n)}</option>`).join('')}</select></div>
      <p class="comanda__total" role="status" aria-live="polite"><span>Total</span> <strong data-comanda-total>0,00 €</strong></p>
      <p class="comanda__nota">${icon('truck')} <span>${esc(SHIPPING_LINE)} · ${DELIVERY} des del pagament</span></p>
      <p class="comanda__nota" data-comanda-cataleg hidden>${icon('return')} <span>Les tasses del catàleg les pots tornar en 14 dies</span></p>
      <p class="comanda__nota comanda__nota--mida" data-comanda-mida hidden>${icon('return')} <span><b>Tassa personalitzada.</b> ${NOTA_MIDA}</span></p>
    </div>
    <div class="form comanda__dades">
      <h2 class="h3">${PUNT ? 'On ho vols recollir?' : 'On te les enviem?'}</h2>${PUNT ? `
      <p class="comanda__punt">T'ho enviem gratis a un punt de recollida ${esc(PUNT)} a prop teu. Quan hi arribi, t'avisaran al mòbil o per correu.</p>` : ''}
      <div class="field"><label for="co-nom">Nom i cognoms</label><input class="input" id="co-nom" name="nom" autocomplete="name" required maxlength="100"></div>
      <div class="comanda__fila">
        <div class="field"><label for="co-email">Correu electrònic</label><input class="input" id="co-email" name="email" type="email" inputmode="email" autocomplete="email" required maxlength="254"></div>
        <div class="field">${PUNT ? '<label for="co-tel">Telèfon mòbil</label>' : '<label for="co-tel">Telèfon <small>(opcional)</small></label>'}<input class="input" id="co-tel" name="telefon" type="tel" autocomplete="tel" ${PUNT ? 'required minlength="9" ' : ''}maxlength="30"></div>
      </div>
      <div class="field"><label for="co-adreca">Adreça</label><input class="input" id="co-adreca" name="adreca" autocomplete="street-address" required maxlength="200" placeholder="Carrer, número, pis i porta"></div>
      <div class="comanda__fila${site.shipping.countries.length > 1 ? ' comanda__fila--3' : ''}">
        <div class="field"><label for="co-cp">Codi postal</label><input class="input" id="co-cp" name="codi_postal" autocomplete="postal-code" required ${site.shipping.countries.length > 1 ? 'maxlength="12"' : 'maxlength="5" inputmode="numeric" pattern="[0-9]{5}" title="Cinc xifres"'}></div>
        <div class="field"><label for="co-poblacio">Població</label><input class="input" id="co-poblacio" name="poblacio" autocomplete="address-level2" required maxlength="80"></div>
${site.shipping.countries.length > 1 ? `        <div class="field"><label for="co-pais">País</label><select class="input" id="co-pais" name="pais" autocomplete="country-name">${site.shipping.countries.map((c) => '<option>' + (PAISOS[c] || c) + '</option>').join('')}</select></div>` : `        <input type="hidden" name="pais" value="${PAISOS[site.shipping.countries[0]]}">`}
      </div>
      ${site.shipping.countries.length > 1 ? '' : '<p class="form-note">Només enviem a Espanya.' + (PUNT ? ' A les Canàries, Ceuta i Melilla no hi arribem amb aquest sistema: escriu-nos abans de demanar-la.' : '') + '</p>'}${PUNT ? `
      <div class="field"><label for="co-punt">Punt ${esc(PUNT)} que prefereixes <small>(opcional)</small></label><input class="input" id="co-punt" name="punt_recollida" maxlength="200" placeholder="Nom de la botiga o carrer" aria-describedby="co-punt-nota"><p class="form-note" id="co-punt-nota">Si no en saps cap, deixa-ho en blanc: busquem el més proper a la teva adreça i t'ho diem abans d'enviar-la.</p></div>` : ''}
      <div class="field"><label for="co-notes">Vols dir-nos alguna cosa? <small>(opcional)</small></label><textarea class="input" id="co-notes" name="comentaris" rows="3" maxlength="1500" placeholder="Per exemple: és un regal i l'hauria de tenir el dia 14"></textarea></div>
      <label class="check" for="co-privacitat"><input type="checkbox" id="co-privacitat" name="privacitat" value="si" required><span>He llegit la informació sobre protecció de dades.</span></label>
      <p class="form-note">Responsable: el titular ${esc(site.brandOf)}. Finalitat: gestionar la teva comanda. Base legal: aplicar les mesures que ens demanes abans del contracte i executar-lo. Les dades es desen a Netlify (allotjament). Drets i més informació a la <a href="/privacitat/">política de privacitat</a>.</p>
      <button class="btn btn--primary btn--lg" type="submit" data-comanda-envia>Envia la comanda</button>
      <p class="form-status" role="status" aria-live="polite" data-form-status></p>
      <div class="comanda__alternativa" data-comanda-alternativa hidden>
        <p>No s'ha pogut enviar des d'aquí, però no has perdut res. Envia'ns-la així, amb tot el que ja has escrit:</p>
        <p class="comanda__alternativa-btns"><a class="btn btn--primary" href="mailto:${esc(site.contactEmail)}" data-comanda-correu>${icon('mail')}<span>Per correu</span></a> <a class="btn btn--ghost" href="${IG_DM}" target="_blank" rel="noopener" data-comanda-ig>${icon('instagram')}<span>Per Instagram</span></a></p>
      </div>
      <p class="ig-note">Prefereixes parlar-ne? Escriu-nos per <a href="${IG_PROFILE}" target="_blank" rel="noopener">Instagram, @${esc(site.instagram)}</a>.</p>
    </div>
  </form>
  <div class="comanda__feta" data-comanda-feta hidden tabindex="-1">
    <h2>Rebuda. Moltes gràcies!</h2>
    <p>T'escriurem a <strong data-comanda-feta-correu></strong> per confirmar-la i dir-te com pagar-la. Si no veus el correu, mira a la carpeta de correu brossa.</p>
    <pre class="comanda__resum" data-comanda-resum></pre>
    <p><a class="btn btn--primary" href="/frase-del-dia/">Mentrestant, juga a la frase del dia ${icon('arrow')}</a></p>
  </div>
</section>
<script type="application/json" data-comanda-dades>${JSON.stringify(dades).replace(/</g, '\\u003c')}</script>`;
  return {
    path: PATH,
    title: `La teva comanda · ${site.brand}`,
    description: 'Envia la comanda de les teves tasses amb paraules catalanes. Sense registre i sense pagar res fins que te la confirmem.',
    noindex: true,
    pageScript: ['estampa.js', 'demanar.js'],
    main,
  };
}

// Pàgina de treball: els dos fitxers per imprimir d'una tassa personalitzada. L'enllaç, amb el disseny
// a dins, arriba amb cada comanda i cada proposta. No envia ni desa res. Comportament: assets/impressio.js.
function impressio() {
  const main = `
<section class="container impressio" data-impressio>
  <p class="eyebrow">Per al taller</p>
  <h1 class="page-title">Fitxers per imprimir</h1>
  <p class="page-lead" data-impressio-titol>Obre l'enllaç que arriba amb cada comanda personalitzada i aquí hi trobaràs els dos costats de la tassa.</p>
  <div class="impressio__cares" data-impressio-cares hidden>
    <figure><div class="impressio__full" data-full="a"></div><figcaption><strong>Davant</strong> <button type="button" class="btn btn--primary" data-baixa="a">Baixa el PNG</button></figcaption></figure>
    <figure><div class="impressio__full" data-full="b"></div><figcaption><strong>Darrere</strong> <button type="button" class="btn btn--primary" data-baixa="b">Baixa el PNG</button></figcaption></figure>
  </div>
  <p class="form-status" role="status" aria-live="polite" data-impressio-estat></p>
  <div data-impressio-text hidden><h2 class="h3">El disseny</h2><pre class="comanda__resum"></pre><p>Mida: 10 × 9 cm cada costat, al 100 %. PNG amb el fons transparent, 2800 × 2520 punts (711 ppp). Repassa'n el text i el dibuix abans d'imprimir.</p></div>
</section>
<script type="application/json" data-impressio-colors>${JSON.stringify(Object.fromEntries(site.colors.map((c) => [c.id, c.name])))}</script>`;
  return { path: '/impressio/', title: `Fitxers per imprimir · ${site.brand}`, description: 'Fitxers d\'impressió de les tasses personalitzades.', noindex: true, pageScript: ['estampa.js', 'impressio.js'], main };
}

module.exports = { demanar, impressio, DEMANAR_PATH: PATH };
