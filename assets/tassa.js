/* El Glopet — la tassa en 3D: portada, «Una paraula, dues definicions» i fitxes.
   Es gira arrossegant-la. Sense WebGL (o sense JavaScript) s'hi queden les fotos de sempre. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cau = {}, motor = null;
  function imatge(src) {
    cau[src] = cau[src] || new Promise(function (ok, ko) {
      var i = new Image();
      i.onload = function () { ok(i); };
      i.onerror = function () { delete cau[src]; ko(new Error(src)); };
      i.src = src;
    });
    return cau[src];
  }
  function cares(slug, dues) {
    var s = '/images/estampes/' + slug;
    return Promise.all([imatge(s + '-a.webp'), dues ? imatge(s + '-b.webp') : null]);
  }
  function carrega(v) {
    motor = motor || new Promise(function (ok, ko) {
      try { if (!document.createElement('canvas').getContext('webgl2')) return ko(new Error('sense WebGL')); } catch (e) { return ko(e); }
      var s = document.createElement('script');
      s.src = '/assets/tassa3d.js?v=' + v; s.onload = ok; s.onerror = ko;
      document.head.appendChild(s);
    });
    return motor;
  }
  /** Posa la tassa a la capsa quan hi arriba la pantalla; `fet` rep la tassa quan ja es veu. */
  function posa(caixa, slug, dues, hex, opcions, fet) {
    var cv = $('[data-tassa3d]', caixa);
    if (!cv) return;
    var engega = function () {
      Promise.all([carrega(document.documentElement.getAttribute('data-v')), cares(slug(), dues)]).then(function (r) {
        cv.hidden = false;
        var t = window.Tassa3D(cv, Object.assign({ lloc: function () { return { x: 0.5, y: 0.5, alt: 0.8, ample: 0.86 }; }, color: hex() }, opcions));
        t.canvia(r[1][0], r[1][1], hex());
        caixa.classList.add('te-3d'); window.TASSA = t; fet(t);
      }).catch(function () { cv.hidden = true; caixa.classList.remove('te-3d'); });
    };
    var observa = function () {
      var o = new IntersectionObserver(function (l) { if (l[l.length - 1].isIntersecting) { o.disconnect(); engega(); } }, { rootMargin: '300px' });
      o.observe(caixa);
    };
    if (document.readyState === 'complete') observa(); else window.addEventListener('load', observa);
  }

  // ---------- Portada: fa una volta cada cop que canvia la paraula ----------
  var hero = $('[data-hero-words]');
  if (hero) {
    var P = $$('[data-hero-word]', hero), ara = 0, torn = 0, th = null;
    var slug = function (n) { return P[n].getAttribute('data-hero-word'); };
    var hex = function (n) { return P[n].getAttribute('data-hex'); };
    var canvia = function () {
      var t = ++torn, n = ara;
      cares(slug(n), true).then(function (r) {
        if (t !== torn) return;
        th.mira('a'); th.canvia(r[0], r[1], hex(n));
        cares(slug((n + 1) % P.length), true).catch(function () {}); // la següent, ja a punt
      }).catch(function () {});
    };
    document.addEventListener('glopet:paraula', function (e) { ara = e.detail; if (th) canvia(); });
    posa(hero, function () { return slug(ara); }, true, function () { return hex(ara); }, { lloc: function () { return { x: 0.5, y: 0.5, alt: 0.94, ample: 0.7 }; } }, function (t) { th = t; cares(slug((ara + 1) % P.length), true).catch(function () {}); });
  }

  // ---------- «Una paraula, dues definicions» ----------
  var flip = $('[data-flip][data-slug]');
  if (flip) {
    var boto = $('[data-flip-toggle]', flip);
    posa(flip, function () { return flip.getAttribute('data-slug'); }, true, function () { return flip.getAttribute('data-hex'); }, { toc: function () { boto.click(); } }, function (t) {
      var mira = function () { t.mira(flip.classList.contains('is-flipped') ? 'b' : 'a'); };
      boto.addEventListener('click', function () { setTimeout(mira, 0); });
      mira();
    });
  }

  // ---------- Fitxa: gira i canvia de color ----------
  var gal = $('[data-gallery][data-slug]');
  if (gal) {
    var botons = $$('.gallery__thumb', gal);
    var color = function () { var c = $('[data-color-input]:checked'); return (c && c.getAttribute('data-hex')) || gal.getAttribute('data-hex'); };
    var cara = function () { var b = $('.gallery__thumb.is-active', gal); return b && b.getAttribute('data-slide') === '1' ? 'b' : 'a'; };
    posa(gal, function () { return gal.getAttribute('data-slug'); }, gal.hasAttribute('data-dues'), color, { toc: function () { if (botons[1]) botons[cara() === 'a' ? 1 : 0].click(); } }, function (t) {
      $('[data-gallery-track]', gal).setAttribute('inert', '');
      t.mira(cara());
      botons.forEach(function (b) { b.addEventListener('click', function () { t.mira(b.getAttribute('data-slide') === '1' ? 'b' : 'a'); }); });
      $$('[data-color-input]').forEach(function (i) { i.addEventListener('change', function () { t.color(color()); }); });
    });
  }
})();
