/* El Glopet — «La teva comanda» (/demanar/).
   Hi arriba amb ?tassa=<slug>&color=<color>, ?pack=<id> o amb el disseny que deixa el configurador.
   La llista es guarda en aquest navegador (eg-comanda) fins que s'envia. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  api.start(root);
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var KEY = 'eg-comanda';
  var euro = function (c) { return (c / 100).toFixed(2).replace('.', ',') + ' €'; };

  // Una línia és { s: tassa, c: color, q }, { p: pack, q } o { d: disseny, q }.
  function clau(l) { return l.d ? 'd' + JSON.stringify(l.d) : l.p ? 'p' + l.p : l.s + '|' + l.c; }
  function afegeix(llista, l, max) {
    var igual = llista.filter(function (x) { return clau(x) === clau(l); })[0];
    if (igual) igual.q = Math.min(max, igual.q + l.q); else llista.push(l);
    return llista;
  }
  function neteja(llista, cat) {
    return (Array.isArray(llista) ? llista : []).filter(function (l) {
      if (!l || !(l.q > 0)) return false;
      l.q = Math.min(cat.maxQty, Math.round(l.q));
      if (l.d) return !!l.d.word;
      if (l.p) return !!cat.packs[l.p];
      var p = cat.products[l.s];
      if (!p) return false;
      if (p.colors.indexOf(l.c) < 0) l.c = p.defaultColor;
      return p.colors.length > 0;
    });
  }
  function preu(l, cat) { return l.d ? cat.customPriceCents : l.p ? cat.packs[l.p].priceCents : cat.products[l.s].priceCents; }
  function total(llista, cat) { return llista.reduce(function (t, l) { return t + l.q * preu(l, cat); }, cat.shippingCents || 0); }
  function nomColor(id, cat) { return (cat.colors.filter(function (c) { return c.id === id; })[0] || { name: id }).name; }
  function detall(d, cat) {
    var L = ['Davant: «' + [d.intro, d.word].filter(Boolean).join(' ') + '»' + (d.sub ? ' / «' + d.sub + '»' : ''),
      'Dibuix: ' + (d.drawingName || 'sense dibuix') + (d.demanat ? ' (demana: «' + d.demanat + '»)' : ''), 'Color: ' + nomColor(d.color, cat).toLowerCase()];
    if (d.def1 || d.def2) L.push('Darrere: ' + [d.def1 && '1. ' + d.def1, d.def2 && '2. ' + d.def2].filter(Boolean).join(' '));
    return L;
  }
  function text(llista, cat, noms) {
    return llista.map(function (l) {
      var cap = l.q + ' × ', cua = ': ' + euro(l.q * preu(l, cat));
      if (l.d) return cap + 'Tassa personalitzada' + cua + '\n' + detall(l.d, cat).map(function (x) { return '   ' + x; }).join('\n');
      if (l.p) return cap + cat.packs[l.p].name + ' (' + cat.packs[l.p].slugs.map(function (s) { return noms[s]; }).join(', ') + ')' + cua;
      return cap + noms[l.s] + ' (' + nomColor(l.c, cat).toLowerCase() + ')' + cua;
    }).join('\n') + '\nTotal: ' + euro(total(llista, cat)) + (cat.shippingCents ? '' : ', amb l\'enviament inclòs');
  }

  function start(win) {
    var doc = win.document;
    var $ = function (s, r) { return (r || doc).querySelector(s); };
    var box = $('[data-comanda]');
    if (!box) return;
    var cat = win.TDM_CATALOG;
    var dades = JSON.parse($('[data-comanda-dades]').textContent);
    var form = $('[data-comanda-form]'), ul = $('[data-comanda-llista]'), estat = $('[data-form-status]');
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var ga = function (n, p) { if (win.gtag) win.gtag('event', n, p); };
    var llista = [];
    try { llista = neteja(JSON.parse(win.localStorage.getItem(KEY)), cat); } catch (e) { /* sense emmagatzematge */ }
    var desa = function () { try { win.localStorage.setItem(KEY, JSON.stringify(llista)); } catch (e) { /* res */ } };

    // El que ve a l'adreça s'afegeix una sola vegada: després, l'adreça queda neta.
    var q = new win.URLSearchParams(win.location.search), nou = null;
    if (q.get('tassa')) nou = { s: q.get('tassa'), c: q.get('color') || (cat.products[q.get('tassa')] || {}).defaultColor, q: 1 };
    else if (q.get('pack')) nou = { p: q.get('pack'), q: 1 };
    if (nou) {
      nou = neteja([nou], cat)[0];
      // Tornar a prémer «La vull» a la mateixa tassa no n'ha d'afegir una altra sense voler.
      if (nou && !llista.some(function (l) { return clau(l) === clau(nou); })) afegeix(llista, nou, cat.maxQty);
      desa();
      try { win.history.replaceState(null, '', win.location.pathname); } catch (e) { /* res */ }
    }

    var foto = function (s, c) { return '/images/tasses/' + s + '/' + c + '-front.jpg'; };
    // El disseny propi, sobre la foto de la tassa en blanc (mateixes mides que el configurador: 760 px).
    function miniatura(d) {
      var t = function (txt, y, mida, cls) { return txt ? '<text x="304" y="' + y + '" text-anchor="middle" class="' + cls + '" font-size="' + Math.min(mida, 620 / txt.length).toFixed(0) + '">' + esc(txt) + '</text>' : ''; };
      var puja = d.drawing ? 0 : -80;
      var dib = function (id, x, y, m) {
        if (!id) return ''; if (id.slice(0, 2) === 'g-') return '<image href="/images/dibuixos/' + esc(id.slice(2)) + '.webp" x="' + (x - m * .75) + '" y="' + (y - m) + '" width="' + m * 1.5 + '" height="' + m + '"/>';
        return /^[a-z][a-z0-9-]*$/.test(id) ? '<use href="/assets/drawings.svg#d-' + id + '" x="' + (x - m / 2) + '" y="' + (y - m) + '" width="' + m + '" height="' + m + '"/>' : '<text x="' + x + '" y="' + (y - m * .25) + '" text-anchor="middle" font-size="' + m * .8 + '">' + esc(id) + '</text>';
      };
      return '<svg viewBox="0 0 760 760" aria-hidden="true">' + dib(d.drawing, 304, 376, 124) + (d.extres || []).slice(0, 2).map(function (id, i) { return dib(id, i ? 176 : 432, 376, 48); }).join('') +
        t(d.intro, 420 + puja, 34, 'mini-intro') + t(d.word, 484 + puja, 72, 'mini-word') + t(d.sub, 526 + puja, 26, 'mini-intro') + '</svg>';
    }
    function linia(l, i) {
      var nom, img, sota = '';
      if (l.d) {
        nom = 'La teva tassa: «' + [l.d.intro, l.d.word].filter(Boolean).join(' ') + '»'; img = '/images/tassa-en-blanc/' + l.d.color + '.jpg';
        sota = '<p class="comanda__disseny">' + detall(l.d, cat).map(esc).join('<br>') + '</p><p class="comanda__canvia"><a href="' + (l.d.extres ? '/la-teva-paraula/#bot' : '/crea-la-teva-tassa/') + '">Fes-ne una altra</a></p>';
      } else if (l.p) {
        var p = cat.packs[l.p]; nom = p.name; img = cat.products[p.slugs[0]].image;
        sota = '<p class="comanda__disseny">' + p.slugs.map(function (s) { return esc(dades.noms[s]); }).join(' · ') + '. En els colors de la foto: si en vols uns altres, digue\'ns-ho al comentari.</p>';
      } else {
        nom = dades.noms[l.s]; img = foto(l.s, l.c);
        sota = '<div class="colors__row comanda__colors" role="radiogroup" aria-label="Color de «' + esc(nom) + '»">' + cat.products[l.s].colors.map(function (c) {
          return '<label class="swatch" title="' + esc(nomColor(c, cat)) + '"><input type="radio" name="_color-' + i + '" value="' + c + '"' + (c === l.c ? ' checked' : '') + ' data-color><span class="swatch__dot dot--' + c + '"></span><span class="sr-only">' + esc(nomColor(c, cat)) + '</span></label>'; }).join('') + '</div>';
      }
      return '<li class="comanda__linia" data-i="' + i + '"><div class="comanda__foto"><img src="' + img + '" alt="" width="96" height="96">' + (l.d ? miniatura(l.d) : '') + '</div><div class="comanda__cos"><p class="comanda__nom">' + esc(nom) + '</p>' + sota +
        '<div class="comanda__peu"><div class="qty" role="group" aria-label="Quantitat"><button type="button" class="qty__btn" data-menys aria-label="' + (l.q > 1 ? 'Una menys' : 'Treu-la') + '">−</button><span class="comanda__q">' + l.q + '</span><button type="button" class="qty__btn" data-mes aria-label="Una més">+</button></div><strong>' + euro(l.q * preu(l, cat)) + '</strong><button type="button" class="btn btn--link comanda__treu" data-treu>Treu-la</button></div></div></li>';
    }
    function pinta() {
      ul.innerHTML = llista.map(linia).join('');
      $('[data-comanda-buida]').hidden = llista.length > 0;
      $('[data-comanda-total]').textContent = llista.length ? euro(total(llista, cat)) : euro(0);
      // Abans d'enviar: què es pot tornar i què no, segons el que hi ha a la llista.
      $('[data-comanda-mida]').hidden = !llista.some(function (l) { return l.d; });
      $('[data-comanda-cataleg]').hidden = !llista.some(function (l) { return !l.d; });
      desa();
    }
    ul.addEventListener('click', function (e) {
      var li = e.target.closest('[data-i]'), b = e.target.closest('button');
      if (!li || !b) return;
      var i = +li.getAttribute('data-i'), sel = b.hasAttribute('data-mes') ? '[data-mes]' : '[data-menys]';
      if (b.hasAttribute('data-mes')) llista[i].q = Math.min(cat.maxQty, llista[i].q + 1);
      else if (b.hasAttribute('data-menys') && llista[i].q > 1) llista[i].q -= 1;
      else { llista.splice(i, 1); sel = null; }
      pinta();
      var torna = sel ? $('[data-i="' + i + '"] ' + sel) : $('[data-comanda-afegir]');
      if (torna) torna.focus({ preventScroll: true });
    });
    ul.addEventListener('change', function (e) {
      if (!e.target.hasAttribute('data-color')) return;
      var li = e.target.closest('[data-i]'), i = +li.getAttribute('data-i');
      llista[i].c = e.target.value; $('img', li).src = foto(llista[i].s, llista[i].c); desa();
    });
    $('[data-comanda-afegir]').addEventListener('change', function (e) {
      var s = e.target.value; if (!s) return;
      afegeix(llista, { s: s, c: cat.products[s].defaultColor, q: 1 }, cat.maxQty); e.target.value = ''; pinta();
    });

    var diu = function (msg, ok) { estat.textContent = msg; estat.className = 'form-status' + (msg ? (ok ? ' is-ok' : ' is-error') : ''); };
    // Per a cada tassa personalitzada, l'enllaç als fitxers d'impressió (/impressio/), que només ens arriba a nosaltres.
    function fitxers() { var E = win.GlopetEstampa; return E ? llista.filter(function (l) { return l.d; }).map(function (l) { return '«' + [l.d.intro, l.d.word].filter(Boolean).join(' ') + '»: ' + E.enllac(l.d); }).join('\n') : ''; }
    function missatge() {
      var v = function (n) { return form.elements[n].value.trim(); };
      return ['Hola! Aquesta és la meva comanda:', '', text(llista, cat, dades.noms), '', 'Nom: ' + v('nom'), 'Correu: ' + v('email'), v('telefon') ? 'Telèfon: ' + v('telefon') : null,
        'Adreça: ' + [v('adreca'), v('codi_postal') + ' ' + v('poblacio'), v('pais')].join(', '), form.elements.punt_recollida && v('punt_recollida') ? 'Punt de recollida: ' + v('punt_recollida') : null, v('comentaris') ? 'Comentaris: ' + v('comentaris') : null].filter(function (x) { return x !== null; }).join('\n');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!llista.length) { diu('Tria almenys una tassa.', false); $('[data-comanda-afegir]').focus(); return; }
      if (!form.checkValidity()) { diu('Revisa els camps que falten.', false); form.reportValidity(); return; }
      var resum = text(llista, cat, dades.noms), envia = $('[data-comanda-envia]');
      $('[data-comanda-text]').value = resum; $('[data-comanda-total-camp]').value = euro(total(llista, cat)); $('[data-comanda-fitxers]').value = fitxers();
      var fd = new win.FormData(form), cos = new win.URLSearchParams();
      fd.forEach(function (v, k) { if (k.charAt(0) !== '_') cos.append(k, v); });
      envia.disabled = true; diu('Enviant la comanda…', true); $('[data-comanda-alternativa]').hidden = true;
      win.fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: cos.toString() }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        ga('generate_lead', { method: 'comanda', value: total(llista, cat) / 100, currency: 'EUR' });
        $('[data-comanda-feta-correu]').textContent = form.elements.email.value.trim(); $('[data-comanda-resum]').textContent = resum;
        form.hidden = true; $('.page-lead', box).hidden = true;
        var feta = $('[data-comanda-feta]'); feta.hidden = false; feta.focus({ preventScroll: true }); win.scrollTo({ top: 0, behavior: 'instant' });
        llista = []; desa(); form.reset();
      }).catch(function () {
        diu('', false);
        $('[data-comanda-correu]').href = 'mailto:' + dades.correu + '?subject=' + encodeURIComponent('Comanda a El Glopet') + '&body=' + encodeURIComponent(missatge() + (fitxers() ? '\n\nFitxers per imprimir:\n' + fitxers() : ''));
        var alt = $('[data-comanda-alternativa]'); alt.hidden = false; alt.scrollIntoView({ block: 'center' });
      }).then(function () { envia.disabled = false; });
    });
    $('[data-comanda-ig]').addEventListener('click', function () {
      try { win.navigator.clipboard.writeText(missatge()).then(function () { diu('Hem copiat la comanda: enganxa-la al xat d\'Instagram.', true); }, function () {}); } catch (e) { /* res */ }
    });
    pinta();
  }
  return { start: start, afegeix: afegeix, neteja: neteja, total: total, text: text };
});
