/* El Glopet — bot de propostes de /la-teva-paraula/. El client omple el que vol (tot, una part o res)
   i el bot completa la resta, sempre amb dibuix. El que el client escriu no es canvia mai.
   Motor: assets/proposta-motor.js · Estampat: assets/estampa.js · Tassa: assets/tassa3d.js */
(function () {
  'use strict';
  var root = document.querySelector('[data-bot]');
  if (!root || !window.GlopetMotor || !window.GlopetEstampa) return;
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var D = JSON.parse($('[data-bot-dades]').textContent), M = window.GlopetMotor, E = window.GlopetEstampa;
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var form = $('[data-bot-form]'), estat = $('[data-bot-estat]'), escena = $('[data-bot-escena]'), accions = $('[data-bot-accions]');
  var CAMPS = ['intro', 'word', 'sub', 'def1', 'def2', 'dibuix'];
  var el = {}; CAMPS.forEach(function (c) { el[c] = form.elements[c]; });
  D.llavor = Math.random(); // sense cap pista, cada visita comença amb una paraula diferent
  var teu = {}, triat = '', genere = '', vistes = [], n = 0, ara = null, tassa = null, cara = 'a', torn = 0;
  var ga = function (e, p) { if (window.gtag) window.gtag('event', e, p || {}); };

  // ---------- Tassa: en 3D i, si no es pot, plana sobre la foto ----------
  var motor3d = null;
  function carrega() {
    motor3d = motor3d || new Promise(function (ok, ko) {
      try { if (!document.createElement('canvas').getContext('webgl2')) return ko(new Error('sense WebGL')); } catch (e) { return ko(e); }
      var s = document.createElement('script'); s.src = '/assets/tassa3d.js?v=' + document.documentElement.getAttribute('data-v'); s.onload = ok; s.onerror = ko; document.head.appendChild(s);
    }).then(function () {
      var cv = $('[data-bot-3d]'); cv.hidden = false;
      tassa = window.Tassa3D(cv, { lloc: function () { return { x: 0.5, y: 0.5, alt: 0.86, ample: 0.88 }; }, color: hex(ara ? ara.color : 'vermell'), toc: function () { mira(cara === 'a' ? 'b' : 'a'); } });
      escena.classList.add('te-3d'); window.TASSA = tassa;
    });
    return motor3d;
  }
  // Mentre no hi ha proposta, la tassa en blanc, que es carrega quan la pantalla hi arriba.
  if (window.IntersectionObserver) {
    var obs = new IntersectionObserver(function (l) { if (!l[l.length - 1].isIntersecting) return; obs.disconnect(); carrega().then(function () { if (!ara) tassa.canvia(null, null, hex(teu.color || 'vermell')); }, function () {}); }, { rootMargin: '200px' });
    var engega = function () { obs.observe(escena); };
    if (document.readyState === 'complete') engega(); else window.addEventListener('load', engega);
  }
  function hex(id) { return (D.hex[id] || '#B66F54'); }
  function mira(c) {
    cara = c; if (tassa) tassa.mira(c); escena.setAttribute('data-cara', c);
    $$('[data-bot-cara]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-bot-cara') === c)); });
  }
  function pinta(sensevolta) {
    var t = ++torn, d = ara;
    return E.dues(d).then(function (r) {
      if (t !== torn) return;
      return carrega().then(function () { tassa.canvia(r[0], r[1], hex(d.color), !!sensevolta); if (sensevolta) tassa.color(hex(d.color)); }, function () {
        $('[data-bot-foto]').src = '/images/tassa-en-blanc/' + d.color + '.jpg';
        r.forEach(function (c, i) { var lloc = $('[data-bot-pla="' + (i ? 'b' : 'a') + '"]'); lloc.textContent = ''; lloc.appendChild(c); });
      });
    });
  }

  // ---------- Camps ----------
  function marca(c) {
    var caixa = el[c].closest('.bot-camp'), m = $('[data-marca]', caixa), ple = !!el[c].value.trim();
    m.textContent = teu[c] && ple ? 'El teu text' : ple && ara ? 'Proposat' : 'Opcional';
    caixa.classList.toggle('es-proposat', !teu[c] && ple); caixa.classList.toggle('es-teu', !!teu[c] && ple);
  }
  function creix(t) { if (t.tagName === 'TEXTAREA') { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; } }
  function omple(d) {
    // Una frase llarga escrita a «La paraula» queda repartida: el començament va a dalt.
    if (teu.word && !teu.intro && d.intro && norm(el.word.value).indexOf(norm(d.intro)) === 0) { teu.intro = true; el.intro.value = d.intro; el.word.value = d.word; }
    ['intro', 'word', 'sub', 'def1', 'def2'].forEach(function (c) { if (!teu[c]) el[c].value = d[c]; marca(c); creix(el[c]); });
    if (!teu.dibuix) el.dibuix.value = d.drawingName; marca('dibuix');
    var r = $('input[name="color"][value="' + d.color + '"]'); if (r) r.checked = true;
    pintaDibuixos();
  }
  function entrada() {
    var e = { com: form.elements.com.value, per: form.elements.per.value, to: (form.elements.to.value || ''), color: teu.color || '' };
    CAMPS.forEach(function (c) { if (teu[c] && el[c].value.trim()) e[c] = el[c].value; });
    if (teu.dibuix && triat) e.dibuix = triat;
    return e;
  }
  function disseny() {
    // El que es veu ara mateix als camps, amb el dibuix i el color triats.
    var d = Object.assign({}, ara), t = function (c) { return el[c].value.replace(/\s+/g, ' ').trim(); };
    ['intro', 'word', 'sub', 'def1', 'def2'].forEach(function (c) { d[c] = t(c); });
    if (d.intro !== ara.intro) d.structure = M.estructura(d.intro);
    return d;
  }

  // ---------- Proposta ----------
  function local(e) { return M.proposa(e, D, { evita: vistes, n: n, genere: genere, llavor: String(D.llavor) + n }); }
  function proposta(e) {
    if (!D.ia) return Promise.resolve(local(e));
    var c = window.AbortController ? new AbortController() : null, rellotge = c && setTimeout(function () { c.abort(); }, 25000);
    return fetch('/.netlify/functions/proposta', { method: 'POST', signal: c ? c.signal : undefined, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ entrada: e, evita: vistes.slice(-12) }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { return Object.assign(d, { ia: true, drawingName: M.nomDibuixos([d.drawing].concat(d.extres || []), D) }); })
      .catch(function () { return local(e); }) // si la IA no respon, ho fa el motor de casa
      .then(function (d) { clearTimeout(rellotge); return d; });
  }
  function genera(mes) {
    var e = entrada(), botons = $$('[data-bot-genera], [data-bot-altra]'), abans = document.activeElement;
    if (!mes) { n = 0; vistes = []; } else n += 1;
    botons.forEach(function (b) { b.setAttribute('aria-busy', 'true'); b.disabled = true; });
    estat.textContent = 'Preparant la proposta…';
    return proposta(e).then(function (d) {
      ara = d; vistes.push(d.clau); if (!e.word && vistes.length > 30) vistes = [];
      omple(d); root.classList.add('te-proposta'); accions.hidden = false; mira('a');
      return pinta().then(function () {
        diu(e); ga('bot_proposta', { ia: !!d.ia });
        if (!mes && window.matchMedia('(max-width: 899px)').matches) escena.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      });
    }).catch(function () { estat.textContent = 'No s\'ha pogut generar la proposta. Torna-ho a provar.'; }).then(function () {
      botons.forEach(function (b) { b.removeAttribute('aria-busy'); b.disabled = false; });
      if (abans && abans.focus && botons.indexOf(abans) > -1) abans.focus({ preventScroll: true });
    });
  }
  function diu(e) {
    var d = ara, t = [d.motiu, d.demanat ? 'Ens apuntem el dibuix que demanes («' + d.demanat + '»): si el d\'aquí no és ben bé el que vols, te l\'ajustem i te l\'ensenyem abans de fer la tassa.' : ''];
    if (!d.ia && e.com && !d.pistes) t.push('Explica\'ns-en una mica més (què fa, quines manies té) i la proposta s\'hi assemblarà més.');
    if (d.ia) t.push('Proposta feta amb intel·ligència artificial: revisa-la abans de demanar-la.');
    estat.textContent = 'La teva proposta: «' + [d.intro, d.word].filter(Boolean).join(' ') + '». ' + t.filter(Boolean).join(' ');
    var g = $('[data-bot-genere]'); g.hidden = !d.genere || !!teu.word || !!teu.intro; g.textContent = d.genere === 'f' ? 'Posa-la en masculí' : 'Posa-la en femení';
    var f = $('[data-bot-feta]'), url = D.fetes[norm(d.clau)]; f.hidden = !url; if (url) { $('a', f).href = url; $('a', f).textContent = 'Mira la tassa «' + d.clau + '»'; }
  }

  // ---------- Dibuixos ----------
  var graella = $('[data-bot-dibuixos]');
  function pintaDibuixos() { $$('button', graella).forEach(function (b) { b.setAttribute('aria-pressed', String(!!ara && b.value === ara.drawing)); }); }
  function posaDibuix(ids, demanat) {
    ara.drawing = ids[0]; ara.extres = ids.slice(1); ara.demanat = demanat || ''; ara.drawingName = M.nomDibuixos(ids, D); pintaDibuixos();
  }
  $('[data-bot-mostra]').addEventListener('toggle', function () {
    if (!this.open || graella.firstChild) return;
    graella.innerHTML = D.dibuixos.map(function (d) {
      return '<button type="button" value="' + d.id + '" title="' + d.nom.replace(/"/g, '&quot;') + '" aria-label="' + d.nom.replace(/"/g, '&quot;') + '">' + (d.id.slice(0, 2) === 'g-' ? '<img src="/images/dibuixos/' + d.id.slice(2) + '.webp" alt="" width="84" height="56" loading="lazy">' : '<svg width="44" height="44" aria-hidden="true"><use href="/assets/drawings.svg#d-' + d.id + '"/></svg>') + '</button>';
    }).join(''); pintaDibuixos();
  });
  graella.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    triat = b.value; teu.dibuix = true; el.dibuix.value = b.getAttribute('aria-label');
    if (!ara) { marca('dibuix'); $$('button', graella).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); return; }
    posaDibuix([b.value]); marca('dibuix'); pinta(true);
  });

  // ---------- Esdeveniments ----------
  form.addEventListener('submit', function (e) { e.preventDefault(); genera(false); });
  $('[data-bot-altra]').addEventListener('click', function () { genera(true); });
  // Mateixa proposta, en masculí o en femení.
  $('[data-bot-genere]').addEventListener('click', function () {
    genere = ara.genere === 'f' ? 'm' : 'f';
    ara = M.proposa(entrada(), D, { clau: ara.clau, n: n, genere: genere }); omple(ara); pinta(); diu(entrada());
  });
  form.addEventListener('change', function (e) {
    if (e.target.name === 'color') { teu.color = e.target.value; if (ara) { ara.color = e.target.value; pinta(true); } else if (tassa) tassa.color(hex(e.target.value)); }
    if (e.target === el.dibuix && ara) {
      triat = ''; teu.dibuix = !!el.dibuix.value.trim();
      if (teu.dibuix) { var ids = M.buscaDibuix(el.dibuix.value, D); if (ids.length) posaDibuix(ids, el.dibuix.value.trim()); else ara.demanat = el.dibuix.value.trim(); pinta(true); diu(entrada()); }
    }
  });
  var espera = null;
  form.addEventListener('input', function (e) {
    var c = e.target.name; if (CAMPS.indexOf(c) < 0) return;
    teu[c] = !!e.target.value.trim(); if (c === 'dibuix') triat = ''; marca(c); creix(e.target);
    if (!ara || c === 'dibuix') return;
    clearTimeout(espera); espera = setTimeout(function () { if (!el.word.value.trim()) return; ara = disseny(); if (c === 'def1' || c === 'def2') mira('b'); else mira('a'); pinta(true); }, 260);
  });
  $$('[data-bot-tret]').forEach(function (b) {
    b.addEventListener('click', function () { var t = form.elements.com, v = t.value.trim().replace(/[,.]$/, ''); t.value = (v ? v + ', ' : '') + b.textContent; creix(t); t.focus(); });
  });
  $$('[data-bot-cara]').forEach(function (b) { b.addEventListener('click', function () { mira(b.getAttribute('data-bot-cara')); }); });
  $('[data-bot-retoca]').addEventListener('click', function () { var c = $('[data-bot-camps]'); c.open = true; c.scrollIntoView({ block: 'start', behavior: 'smooth' }); el.word.focus({ preventScroll: true }); });
  if (window.matchMedia('(max-width: 899px)').matches) $('[data-bot-camps]').open = false;

  function final() {
    var d = disseny(); return { structure: d.structure, intro: d.intro, word: d.word, sub: d.sub, def1: d.def1, def2: d.def2, drawing: d.drawing, extres: d.extres || [], color: d.color, drawingName: d.drawingName, demanat: d.demanat || '' };
  }
  $('[data-bot-vull]').addEventListener('click', function () {
    if (!el.word.value.trim()) { estat.textContent = 'Falta la paraula principal: escriu-la o demana una altra proposta.'; el.word.focus(); return; }
    var d = final();
    ga('bot_vull');
    try {
      var c = JSON.parse(localStorage.getItem('eg-comanda')) || [], igual = JSON.stringify(d);
      if (!c.some(function (l) { return l.d && JSON.stringify(l.d) === igual; })) c.push({ d: d, q: 1 });
      localStorage.setItem('eg-comanda', JSON.stringify(c));
      window.location.href = '/demanar/';
    } catch (e) { envia(); }
  });
  // «Prefereixo que ho penseu vosaltres»: el formulari de proposta, amb el que ja s'ha escrit aquí.
  function envia() {
    var f = document.querySelector('form[name="proposta"]'); if (!f) return;
    var com = form.elements.com.value.trim(), per = form.elements.per;
    if (com && !f.elements.paraula.value.trim()) f.elements.paraula.value = com; else if (ara && !f.elements.paraula.value.trim()) f.elements.paraula.value = [ara.intro, el.word.value].filter(Boolean).join(' ');
    if (per.value && !f.elements.per_a.value) f.elements.per_a.value = per.options[per.selectedIndex].text;
    if (ara) f.elements.proposta_del_bot.value = window.GlopetEstampa.resum(final(), D.noms);
  }
  $$('[data-bot-envia]').forEach(function (a) { a.addEventListener('click', envia); });
  document.addEventListener('submit', function (e) { if (e.target.name === 'proposta') envia(); }, true);
  CAMPS.forEach(marca);
})();
