/* El Glopet — la fitxa amb la tassa en 3D: gira, canvia de color i el dibuix en surt.
   Si no hi ha WebGL, es queden les fotos de sempre. */
(function () {
  'use strict';
  var g = document.querySelector('[data-viva]'), E = window.Estampa;
  if (!g || !E) return;
  var D = JSON.parse(g.getAttribute('data-viva')), cv = g.querySelector('[data-tres]'), pista = g.querySelector('[data-pista]'), marc = g.querySelector('.gallery__marc'), tres = null, color = D.c;
  var triat = document.querySelector('[data-color-input]:checked'); if (triat) color = triat.value;
  function tenyeix(ja) { var c = D.colors[color]; if (!c) return; g.style.setProperty('--f', c[1]); if (tres) tres.color(c[0], ja); }
  document.addEventListener('glopet:color', function (e) { color = e.detail; tenyeix(); });
  function comenca() {
    E.carrega().then(function () {
      return Promise.all([E.imatge('/images/estampes/' + D.s + '-a.webp'), D.b ? E.imatge('/images/estampes/' + D.s + '-b.webp') : null, E.imatge('/images/ninots/' + D.s + '.webp')]);
    }).then(function (r) {
      cv.hidden = false;
      tres = window.Tassa3D(cv, { lloc: function () { return { x: 0.5, y: 0.51, alt: 0.95, ample: 0.88 }; }, color: D.colors[color][0] });
      tenyeix(true); tres.canvia(r[0], r[1], r[2], { bw: D.m[0], bh: D.m[1], base: D.m[2] }); window.TASSA = tres;
      cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Tassa en 3D: es pot girar arrossegant-la');
      g.querySelector('[data-gallery-track]').setAttribute('inert', '');
      pista.hidden = false; cv.addEventListener('pointerdown', function () { pista.classList.add('fora'); }, { once: true });
      Array.prototype.forEach.call(g.querySelectorAll('.gallery__thumb'), function (b, i) { b.addEventListener('click', function () { tres.mira(i ? 'b' : 'a'); }); });
      var actiu = g.querySelector('.gallery__thumb.is-active'); if (actiu && actiu.getAttribute('data-slide') === '1') tres.mira('b');
    }).catch(function () { cv.hidden = true; pista.hidden = true; });
  }
  tenyeix();
  if (document.readyState === 'complete') setTimeout(comenca, 60); else addEventListener('load', function () { setTimeout(comenca, 60); });
})();
