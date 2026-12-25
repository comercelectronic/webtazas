/* El Glopet — fitxers per imprimir d'una tassa personalitzada (/impressio/#<disseny>). */
(function () {
  'use strict';
  var root = document.querySelector('[data-impressio]'), E = window.GlopetEstampa;
  if (!root || !E) return;
  var $ = function (s) { return root.querySelector(s); }, estat = $('[data-impressio-estat]'), nom = '', llenc = {};
  var COLORS = JSON.parse(document.querySelector('[data-impressio-colors]').textContent);

  // Un PNG del navegador no diu a quina mida s'ha d'imprimir: s'hi afegeix (pHYs), i així entra a 10 x 9 cm.
  function crc(b) { var c = -1; for (var i = 0; i < b.length; i++) { c ^= b[i]; for (var k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xEDB88320 : c >>> 1; } return ~c >>> 0; }
  function ambMida(buf, puntsPerMetre) {
    var b = new Uint8Array(buf), t = new Uint8Array(21), v = new DataView(t.buffer);
    v.setUint32(0, 9); t.set([112, 72, 89, 115], 4); v.setUint32(8, puntsPerMetre); v.setUint32(12, puntsPerMetre); t[16] = 1; v.setUint32(17, crc(t.subarray(4, 17)));
    return new Blob([b.subarray(0, 33), t, b.subarray(33)], { type: 'image/png' }); // darrere de la capçalera (IHDR)
  }
  function baixa(cara) {
    llenc[cara].toBlob(function (bl) {
      bl.arrayBuffer().then(function (buf) {
        var a = document.createElement('a'); a.href = URL.createObjectURL(ambMida(buf, 28000)); a.download = nom + '-' + (cara === 'a' ? 'davant' : 'darrere') + '.png';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
      });
    }, 'image/png');
  }
  function obre() {
    var t = location.hash.slice(1), d; if (!t) return;
    try { d = E.descodifica(t); if (!d.word) throw new Error('buit'); } catch (e) { estat.className = 'form-status is-error'; estat.textContent = 'Aquest enllaç no és complet. Copia\'l sencer del correu.'; return; }
    estat.className = 'form-status'; estat.textContent = 'Preparant els fitxers…';
    nom = String(d.word).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'tassa';
    E.dues(d, 2).then(function (r) {
      ['a', 'b'].forEach(function (c, i) { llenc[c] = r[i]; var f = $('[data-full="' + c + '"]'); f.textContent = ''; f.appendChild(r[i]); });
      $('[data-impressio-titol]').textContent = '«' + [d.intro, d.word].filter(Boolean).join(' ') + '», interior i nansa de color ' + (COLORS[d.color] || d.color || '').toLowerCase() + '.';
      $('[data-impressio-text]').hidden = false; $('pre').textContent = E.resum(d, COLORS).split('\n').slice(0, -1).join('\n');
      $('[data-impressio-cares]').hidden = false; estat.textContent = '';
    }).catch(function () { estat.className = 'form-status is-error'; estat.textContent = 'No s\'han pogut preparar els fitxers. Torna a carregar la pàgina.'; });
  }
  root.addEventListener('click', function (e) { var b = e.target.closest('[data-baixa]'); if (b) baixa(b.getAttribute('data-baixa')); });
  window.addEventListener('hashchange', obre); obre();
})();
