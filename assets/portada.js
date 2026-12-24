/* El Glopet — la tassa de la portada, en 3D: gira amb el dit i fa una volta quan canvia la paraula.
   Sense WebGL (o sense JavaScript) s'hi queda la foto de sempre. */
(function () {
  'use strict';
  var zona = document.querySelector('[data-hero-words]'), cv = zona && zona.querySelector('[data-hero-3d]');
  if (!cv) return;
  var P = Array.prototype.slice.call(zona.querySelectorAll('[data-hero-word]')), tres = null, ara = 0, torn = 0, cau = {};
  function imatge(src) {
    cau[src] = cau[src] || new Promise(function (ok, ko) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete cau[src]; ko(new Error(src)); }; i.src = src; });
    return cau[src];
  }
  function cares(n) { var s = '/images/estampes/' + P[n].getAttribute('data-hero-word'); return Promise.all([imatge(s + '-a.webp'), imatge(s + '-b.webp')]); }
  function posa(n) {
    var t = ++torn; ara = n;
    return cares(n).then(function (r) { if (t !== torn || !tres) return; tres.mira('a'); tres.canvia(r[0], r[1], P[n].getAttribute('data-hex')); cares((n + 1) % P.length).catch(function () {}); });
  }
  document.addEventListener('glopet:paraula', function (e) { ara = e.detail; if (tres) posa(ara).catch(function () {}); });

  function webgl() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } }
  function engega() {
    if (!webgl()) return;
    var s = document.createElement('script');
    s.src = '/assets/tassa3d.js?v=' + (cv.getAttribute('data-v') || '');
    s.onload = function () {
      cares(ara).then(function () {
        cv.hidden = false;
        tres = window.Tassa3D(cv, { lloc: function () { return { x: 0.5, y: 0.5, alt: 0.94, ample: 0.98 }; }, color: P[ara].getAttribute('data-hex') });
        zona.classList.add('te-3d'); window.TASSA = tres;
        return posa(ara);
      }).catch(function () { cv.hidden = true; zona.classList.remove('te-3d'); tres = null; });
    };
    document.head.appendChild(s);
  }
  if (document.readyState === 'complete') engega(); else window.addEventListener('load', engega);
})();
