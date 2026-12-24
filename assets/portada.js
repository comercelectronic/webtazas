/* El Glopet — primera pantalla: la paraula gegant, la tassa 3D i «escriu la teva».
   Sense WebGL (o amb el moviment reduït) tot funciona igual amb imatges. */
(function () {
  'use strict';
  var zona = document.querySelector('[data-portada]'), dataEl = document.getElementById('portada-dades');
  if (!zona || !dataEl || !window.Estampa) return;
  var D = JSON.parse(dataEl.textContent), P = D.paraules, E = window.Estampa;
  var $ = function (s, r) { return (r || zona).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || zona).querySelectorAll(s)); };
  var quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc3 = $('[data-escena]'), tz = $('.tz'), cos = $('.tz__cos'), ninot = $('.tz__ninot'), dos = $('[data-dos]'), cv = $('[data-tres]'), form = $('[data-meva]');
  var el = {}; $$('[data-p]').forEach(function (n) { el[n.getAttribute('data-p')] = n; });
  var vull = $('[data-vull]'), fitxa = $('[data-fitxa]'), gira = $('[data-gira]'), pausa = $('[data-pausa]'), estat = $('[data-estat]'), botons = $$('[data-ninots] button'), titol = $('[data-fila-titol]');
  var i = 0, color = P[0].c, cara = 'a', tres = null, torn = 0, meva = false, dib = null, tocat = false, llista = null, estatInicial = estat.textContent;

  // ---------- Color: entra com una onada des de la tassa ----------
  var tenyit = color;
  function tenyeix(c) {
    if (c === tenyit) return; tenyit = c;
    var k = D.colors[c], b = document.body, ona = $('[data-ona]'), posa = function (n, v) { b.style.setProperty(n, v); zona.style.setProperty(n, v); };
    posa('--t', k[2]); posa('--a', k[3]); posa('--k', k[1]);
    if (quiet || !ona.animate || scrollY > zona.offsetHeight * 0.6) { posa('--f', k[1]); return; }
    var z = zona.getBoundingClientRect(), e = esc3.getBoundingClientRect(), o = 'at ' + (e.left + e.width / 2 - z.left) + 'px ' + (e.top + e.height * 0.6 - z.top) + 'px';
    ona.style.background = k[1]; ona.style.opacity = 1;
    ona.animate({ clipPath: ['circle(0 ' + o + ')', 'circle(' + Math.hypot(z.width, z.height) + 'px ' + o + ')'] }, { duration: 800, easing: 'cubic-bezier(.3,.1,.3,1)' }).onfinish = function () { if (tenyit === c) { posa('--f', k[1]); ona.style.opacity = 0; } };
  }

  // ---------- La paraula, tan gran com hi càpiga ----------
  var regla = document.createElement('canvas').getContext('2d');
  var FLUIX = /(^| )(qui|el|la|els|les|un|una|i|a|al|de|del|en|no|que|per|amb|fer|estar|tenir|més|o)$/i; // no es deixa mai una paraula d'aquestes a final de línia
  function parts(mots, n) { // reparteix les paraules en n línies tan iguals com es pugui
    var millor = null;
    (function prova(des, queden, fet) {
      if (queden === 1) { var l = fet.concat([mots.slice(des).join(' ')]), m = Math.max.apply(null, l.map(function (t) { return regla.measureText(t).width; })), q = m; l.slice(0, -1).forEach(function (t) { if (FLUIX.test(t)) q *= 1.35; else if (/,$/.test(t)) q *= 0.8; }); if (!millor || q < millor.q) millor = { m: m, q: q, l: l }; return; }
      for (var k = des + 1; k <= mots.length - queden + 1; k++) prova(k, queden - 1, fet.concat([mots.slice(des, k).join(' ')]));
    })(0, n, []);
    return millor;
  }
  function ajusta() {
    var mot = $('[data-mot]'), text = el.paraula.getAttribute('data-text') || el.paraula.textContent, W = mot.clientWidth, petit = innerWidth < 900, H = petit ? Math.min(innerHeight * 0.19, 170) : Math.max(150, Math.min(innerHeight - 612, 440)), mots = text.split(/\s+/), sol = null;
    regla.font = '500 100px Lora, Georgia, serif';
    for (var n = 1; n <= Math.min(4, mots.length); n++) { var q = parts(mots, n), t = Math.min(W / q.m * 100 * 0.97, H / (n * 0.92 + 0.1)), v = t * Math.min(1, q.m / q.q); if (!sol || v > sol.v) sol = { t: t, v: v, l: q.l }; }
    el.paraula.style.fontSize = Math.floor(sol.t) + 'px'; el.paraula.textContent = ''; sol.l.forEach(function (l, k) { if (k) el.paraula.appendChild(document.createTextNode(' ')); var s = document.createElement('span'); s.textContent = l; el.paraula.appendChild(s); });
  }
  function escriu(o) {
    el.intro.textContent = o.i || ''; el.intro.hidden = !o.i; el.paraula.setAttribute('data-text', o.n); el.paraula.textContent = o.n; el.fon.textContent = o.f || ''; el.fon.hidden = !o.f; el.def.textContent = o.d; ajusta();
    if (!quiet && el.paraula.animate && !meva) [el.intro, el.paraula].forEach(function (n, k) { n.animate([{ transform: 'translateY(26%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: k * 60, easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'backwards' }); });
  }

  // ---------- La tassa ----------
  var geo = { x: 0, y: 0, k: 1 };
  function lloc() { var z = zona.getBoundingClientRect(), e = esc3.getBoundingClientRect(); return { x: (e.left + e.width / 2 - z.left) / z.width, y: (e.top + e.height / 2 - z.top) / z.height, alt: e.height / z.height, ample: e.width / z.width }; }
  function cares(p) { return Promise.all([E.imatge('/images/estampes/' + p.s + '-a.webp'), p.b ? E.imatge('/images/estampes/' + p.s + '-b.webp') : null, E.imatge('/images/ninots/' + p.s + '.webp')]); }
  function pintaMeva(ja) {
    var o = meves(), t = ++torn;
    return Promise.all([dib, E.lletres(), dib ? null : E.imatge('/images/ninots/' + P[i].s + '.webp')]).then(function (r) {
      if (t !== torn) return; var d = r[0] || r[2], a = E.davant({ intro: o.i, word: o.n, d: d }), b = E.darrere({ word: o.n, defs: [o.def], d: d, buit: 'La definició la pensem per a tu.' });
      if (tres) { tres.dibuix(true); tres.pinta(a, b); return; }
      E.imatge('/images/tasses3d/blanc-' + color + '-' + cara + '.webp').then(function (f) { if (t !== torn) return; dos.hidden = false; tz.classList.add('tz--dos'); E.sobre(dos, f, cara === 'a' ? a : b, D.geo[cara]); });
    }).catch(function () {});
  }
  function mostra(ja) { // la tassa de la paraula triada
    var p = P[i], t = ++torn; dos.hidden = true; tz.classList.remove('tz--dos');
    if (tres) { cares(p).then(function (r) { if (t === torn) { tres.color(D.colors[color][0], ja); tres.canvia(r[0], r[1], r[2], { bw: p.m[0], bh: p.m[1], base: p.m[2] }); tres.mira(cara); } }).catch(function () {}); return; }
    tz.classList.remove('surt'); var c = cara === 'b' && p.b ? 'b' : 'a';
    Promise.all([E.imatge('/images/tasses3d/' + p.s + '-' + c + '.webp'), E.imatge('/images/ninots/' + p.s + '.webp')]).then(function () { if (t !== torn) return; cos.src = '/images/tasses3d/' + p.s + '-' + c + '.webp'; cos.alt = 'Tassa «' + p.t + '»'; tz.classList.toggle('tz--b', c === 'b'); ninot.src = '/images/ninots/' + p.s + '.webp'; var pr = p.m[1] / p.m[0]; ninot.style.setProperty('--w', Math.min(7.1 / Math.max(p.m[2], 0.5), 9.2, 8.2 / (pr * 0.86)) * D.unitat + '%'); requestAnimationFrame(function () { tz.classList.add('surt'); }); }).catch(function () {});
  }

  // ---------- Triar una paraula ----------
  function tria(n, auto) {
    if (meva) { dib = E.imatge('/images/ninots/' + P[n].s + '.webp'); marca(n); if (tres) { var p = P[n]; dib.then(function (im) { tres.canvia(null, null, im, { bw: p.m[0], bh: p.m[1], base: p.m[2] }, function () { pintaMeva(); }); }); i = n; } else { i = n; pintaMeva(); } return; }
    i = n; var q = P[n]; color = q.c; escriu(q); marca(n); tenyeix(color); radio(); if (cara === 'b' && !q.b) mira('a'); gira.hidden = !q.b;
    vull.hidden = !!q.o; vull.setAttribute('data-ig-order', 'Hola! M\'agradaria la tassa «' + q.t + '».'); vull.querySelector('span').textContent = 'La vull · ' + q.p; fitxa.href = '/tasses/' + q.s + '/'; mostra();
    // La següent, ja a punt.
    if (auto) { var s = P[(n + 1) % P.length]; cares(s).catch(function () {}); }
  }
  function marca(n) { botons.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === n)); }); var b = botons[n], f = b.parentNode; if (f.scrollWidth > f.clientWidth) f.scrollTo({ left: b.offsetLeft - f.clientWidth / 2 + 50, behavior: quiet ? 'auto' : 'smooth' }); }
  function radio() { var r = form.querySelector('[name=color][value="' + color + '"]'); if (r) r.checked = true; }
  function mira(c) { cara = c; gira.setAttribute('aria-pressed', String(c === 'b')); if (tres) { tres.mira(c); return; } if (meva) pintaMeva(); else mostra(); }
  gira.addEventListener('click', function () { atura(); mira(cara === 'a' ? 'b' : 'a'); });
  $('[data-ninots]').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { atura(); tria(+b.getAttribute('data-i')); } });
  $('[data-mes]').addEventListener('click', function () { var f = $('[data-ninots]'), fi = f.scrollLeft + f.clientWidth >= f.scrollWidth - 8; f.scrollTo({ left: fi ? 0 : f.scrollLeft + f.clientWidth * 0.8, behavior: quiet ? 'auto' : 'smooth' }); });

  // ---------- Escriu la teva ----------
  function meves() {
    var ini = form.ini, mot = form.mot.value.trim(), w = llista && llista.filter(function (x) { return x[0].toLowerCase() === mot.toLowerCase(); })[0];
    return { i: ini.value, n: mot || '…', def: w ? w[2] : '', d: w ? w[2] : 'La definició la pensem per a tu i te l\'ensenyem abans de fer la tassa.', g: w && w[1] };
  }
  function obre() { if (llista) return; llista = []; fetch('/assets/paraules.json').then(function (r) { return r.json(); }).then(function (l) { llista = l; var dl = document.getElementById('pm-llista'); dl.innerHTML = ''; l.forEach(function (x) { var o = document.createElement('option'); o.value = x[0]; dl.appendChild(o); }); if (meva) actualitza(); }).catch(function () {}); }
  function actualitza() {
    var mot = form.mot.value.trim(); estat.textContent = estatInicial; estat.classList.remove('is-error');
    if (!mot) { if (meva) { meva = false; dib = null; zona.classList.remove('es-meva'); titol.textContent = 'Tria una paraula'; vull.hidden = fitxa.hidden = false; tria(i); } return; }
    var nova = !meva; meva = true; atura(); if (nova) { zona.classList.add('es-meva'); titol.textContent = 'Tria el dibuix'; vull.hidden = fitxa.hidden = true; gira.hidden = false; dib = E.imatge('/images/ninots/' + P[i].s + '.webp'); if (cara === 'b') mira('a'); }
    var o = meves(); if (o.g && form.ini.value) { var op = Array.prototype.slice.call(form.ini.options), ara = form.ini.selectedIndex, g = op[ara].getAttribute('data-g'); if (g && g !== o.g && !form.ini.dataset.fix) { form.ini.selectedIndex = g === 'm' ? ara + 1 : ara - 1; o = meves(); } }
    escriu(o); pintaMeva();
  }
  form.mot.addEventListener('focus', obre); form.mot.addEventListener('input', actualitza);
  form.ini.addEventListener('change', function () { form.ini.dataset.fix = 1; if (form.mot.value.trim()) actualitza(); });
  form.addEventListener('change', function (e) { if (e.target.name !== 'color') return; atura(); color = e.target.value; tenyeix(color); if (tres) tres.color(D.colors[color][0]); if (meva) pintaMeva(); else if (!tres) { E.imatge('/images/tasses3d/blanc-' + color + '-' + cara + '.webp').then(function (f) { return E.imatge('/images/estampes/' + P[i].s + '-' + cara + '.webp').then(function (s) { dos.hidden = false; tz.classList.add('tz--dos'); E.sobre(dos, f, s, D.geo[cara]); }); }).catch(function () {}); } vull.setAttribute('data-ig-order', 'Hola! M\'agradaria la tassa «' + P[i].t + '», amb l\'interior i la nansa de color ' + D.colors[color][4].toLowerCase() + '.'); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var o = meves(), url = form.querySelector('[data-ig-url]').getAttribute('data-ig-url');
    if (!form.mot.value.trim()) { estat.textContent = 'Escriu primer la paraula: la veuràs a la tassa.'; estat.classList.add('is-error'); form.mot.focus(); return; }
    var text = ['Hola! M\'agradaria aquesta tassa personalitzada:', 'Davant: «' + [o.i, o.n].filter(Boolean).join(' ') + '»', 'Dibuix: el de la tassa «' + P[i].t + '»', 'Color de l\'interior i la nansa: ' + D.colors[color][4].toLowerCase(), o.def ? 'Darrere: ' + o.def : 'Darrere: espero la vostra proposta de definició.'].join('\n');
    var win = window.open(url, '_blank'); if (win) win.opener = null;
    var fet = function (ok) { estat.textContent = ok ? 'Hem copiat el disseny: enganxa\'l al xat d\'Instagram.' : 'Copia això al xat d\'Instagram: ' + text.replace(/\n/g, ' · '); };
    try { navigator.clipboard.writeText(text).then(function () { fet(true); }, function () { fet(false); }); } catch (err) { fet(false); }
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'instagram', item: 'personalitzada' });
    if (!win) location.href = url;
  });

  // ---------- Desfilada: canvia sola fins que algú toca res ----------
  var rellotge = null;
  function pas() { if (document.hidden || scrollY > zona.offsetHeight * 0.5) return; tria((i + 1) % P.length, true); }
  function engega() { if (quiet || tocat || rellotge) return; rellotge = setInterval(pas, 5200); pausa.hidden = false; }
  function atura() { tocat = true; clearInterval(rellotge); rellotge = null; pausa.hidden = true; }
  pausa.addEventListener('click', function () { atura(); gira.hidden || gira.focus(); });
  form.addEventListener('focusin', atura); cv.addEventListener('pointerdown', atura);

  // ---------- Arrencada ----------
  var refa; function mida() { cancelAnimationFrame(refa); refa = requestAnimationFrame(ajusta); }
  addEventListener('resize', mida); E.lletres().then(ajusta); ajusta();
  function amb3D() {
    E.carrega().then(function () {
      return cares(P[i]).then(function (r) {
        cv.hidden = false; tres = window.Tassa3D(cv, { lloc: lloc, color: D.colors[color][0] }); esc3.classList.add('te-3d');
        var p = P[i]; tres.color(D.colors[color][0], true); if (cara === 'b') tres.mira('b'); tres.canvia(r[0], r[1], r[2], { bw: p.m[0], bh: p.m[1], base: p.m[2] }, meva ? pintaMeva : null); window.TASSA = tres; engega();
      });
    }).catch(function () { cv.hidden = true; esc3.classList.remove('te-3d'); tres = null; engega(); });
  }
  if (document.readyState === 'complete') setTimeout(amb3D, 60); else addEventListener('load', function () { setTimeout(amb3D, 60); });
})();
