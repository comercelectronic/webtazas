/* El Glopet — pinta l'estampat d'una tassa (davant i darrere, 10 × 9 cm) en un llenç.
   El fan servir la portada i el configurador per a les paraules que escriu qui ens visita. */
window.Estampa = (function () {
  'use strict';
  var W = 1400, H = 1260, INK = '#1F2A37', TERRA = '#A0533A', RATLLA = '#B66F54', GRIS = '#3A3F47';
  var EMOJI = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  function nou() { var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
  function font(x, estil, pes, mida, fam) { x.font = estil + ' ' + pes + ' ' + mida + 'px ' + (fam || 'Lora, Georgia, serif'); }
  function cap(x, text, estil, pes, mida, min, ample) { font(x, estil, pes, mida); while (mida > min && x.measureText(text).width > ample) { mida -= 2; font(x, estil, pes, mida); } return mida; }
  function talla(x, text, ample) {
    var out = [], l = '';
    String(text).split(/\s+/).forEach(function (w) { var t = l ? l + ' ' + w : w; if (l && x.measureText(t).width > ample) { out.push(l); l = w; } else l = t; });
    if (l) out.push(l); return out;
  }
  function dibuix(x, d, cx, base, ample, alt) {
    if (!d) return;
    if (typeof d === 'string') { x.textAlign = 'center'; font(x, 'normal', 400, alt * 0.86, EMOJI); x.fillStyle = '#000'; x.fillText(d, cx, base - alt * 0.12); return; }
    var w = d.naturalWidth || d.width, h = d.naturalHeight || d.height, k = Math.min(ample / w, alt / h);
    x.drawImage(d, cx - w * k / 2, base - h * k, w * k, h * k);
  }
  /** o: {intro, word, sub, d (imatge o emoji)} → llenç del davant */
  function davant(o) {
    var c = nou(), x = c.getContext('2d'), top = o.d ? 0 : -210, cx = W / 2; x.textBaseline = 'alphabetic';
    dibuix(x, o.d, cx, 640, 900, 540); x.textAlign = 'center';
    x.fillStyle = TERRA; if (o.intro) { cap(x, o.intro, 'italic', 400, 124, 40, 1120); x.fillText(o.intro, cx, 810 + top); }
    x.fillStyle = INK; var m = cap(x, o.word, 'normal', 500, 290, 60, 1130), y = 1040 + top - (290 - m) * 0.22;
    // Una frase llarga es reparteix en dues línies en comptes d'encongir-se.
    if (m < 130 && /\s/.test(o.word)) { font(x, 'normal', 500, 150); var L = talla(x, o.word, 1130); if (L.length > 1) { var g = 150; L.slice(0, 2).forEach(function (l) { g = Math.min(g, cap(x, l, 'normal', 500, 150, 60, 1130)); }); font(x, 'normal', 500, g); L.slice(0, 2).forEach(function (l, i) { x.fillText(l, cx, 950 + top + i * g * 1.08); }); y = 950 + top + g * 1.08; m = 0; } }
    if (m) { font(x, 'normal', 500, m); x.fillText(o.word, cx, y); }
    x.fillStyle = TERRA; if (o.sub) { cap(x, o.sub, 'italic', 400, 84, 30, 1220); x.fillText(o.sub, cx, Math.min(1190, y + 135)); }
    return c;
  }
  /** o: {word, defs: [], d, buit} → llenç del darrere */
  function darrere(o) {
    var c = nou(), x = c.getContext('2d'), top = o.d ? 0 : -120, e = 90, y = 560 + top; x.textBaseline = 'alphabetic';
    dibuix(x, o.d, W / 2, 410, 400, 230); x.textAlign = 'left'; x.fillStyle = INK; cap(x, o.word, 'normal', 500, 176, 60, 1180); x.fillText(o.word, e, y);
    x.strokeStyle = RATLLA; x.lineWidth = 5; x.beginPath(); x.moveTo(e, y + 62); x.lineTo(W - e, y + 62); x.stroke(); y += 150;
    var defs = (o.defs || []).filter(Boolean); font(x, 'normal', 400, 52, 'Inter, system-ui, sans-serif');
    if (!defs.length && o.buit) { x.fillStyle = '#8A857C'; x.fillText(o.buit, e, y); }
    defs.forEach(function (d, i) { x.fillStyle = RATLLA; x.fillText((i + 1) + '.', e, y); x.fillStyle = GRIS; talla(x, d, W - 2 * e - 66).forEach(function (l) { x.fillText(l, e + 66, y); y += 72; }); y += 22; });
    return c;
  }
  // Mateixa càmera que la tassa 3D (scripts/3d/tassa.js), per a navegadors sense WebGL.
  var CY = 13.6, CZ = 43, LY = 4.45, DL = Math.hypot(CY - LY, CZ), S = (CY - LY) / DL, C = CZ / DL, HH = 2 * Math.tan(8.5 * Math.PI / 180);
  /** Embolica un estampat sobre la foto de la tassa blanca. geo: [x, y, escala] de scripts/3d/fotos.js */
  function sobre(llenc, foto, estampat, geo) {
    var x = llenc.getContext('2d'), n = llenc.width, R = 4.114, N = 240; x.clearRect(0, 0, n, n); x.drawImage(foto, 0, 0, n, n);
    var p = function (th, y) { var dy = geo[1] + geo[2] * y - CY, dz = geo[2] * R * Math.cos(th) - CZ, prof = -(dy * S + dz * C); return [n / 2 + (geo[0] + geo[2] * R * Math.sin(th)) / prof / HH * n, n / 2 - (dy * C - dz * S) / prof / HH * n]; };
    for (var i = 0; i < N; i++) {
      var th = (i / N - 0.5) * 10 / R, a = p(th, 9.37), b = p(th, 0.37), q = p(th + 10 / R / N, 9.37); if (q[0] <= a[0]) continue;
      x.globalAlpha = 0.5 + 0.5 * Math.max(0, Math.cos(th)); x.drawImage(estampat, i / N * W, 0, W / N, H, a[0], a[1], q[0] - a[0] + 0.7, b[1] - a[1]);
    }
    x.globalAlpha = 1;
  }
  var cau = {};
  function imatge(src) { return cau[src] || (cau[src] = new Promise(function (ok, ko) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete cau[src]; ko(new Error(src)); }; i.src = src; })); }
  /** Un símbol de drawings.svg com a imatge, per poder-lo pintar en un llenç. */
  var full; function simbol(id) {
    full = full || fetch('/assets/drawings.svg').then(function (r) { return r.text(); }).then(function (t) { return new DOMParser().parseFromString(t, 'image/svg+xml'); });
    return cau['#' + id] || (cau['#' + id] = full.then(function (doc) {
      var s = doc.getElementById('d-' + id); if (!s) return null; var defs = doc.querySelector('defs, style'), v = s.getAttribute('viewBox') || '0 0 100 100', attrs = Array.prototype.filter.call(s.attributes, function (a) { return a.name !== 'id' && a.name !== 'viewBox' && a.name.indexOf('xmlns') !== 0; }).map(function (a) { return a.name + '="' + a.value + '"'; }).join(' ');
      return imatge('data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + v + '" width="900" height="900" ' + attrs + '>' + (defs ? new XMLSerializer().serializeToString(defs) : '') + s.innerHTML + '</svg>'));
    }));
  }
  /** Dibuix amb vora blanca d'adhesiu, perquè surti de la tassa. */
  function adhesiu(d) {
    var c = document.createElement('canvas'), n = 760, m = 60, x = c.getContext('2d'); c.width = c.height = n;
    var t = document.createElement('canvas'); t.width = t.height = n; var y = t.getContext('2d');
    if (typeof d === 'string') { y.textAlign = 'center'; y.textBaseline = 'middle'; font(y, 'normal', 400, 540, EMOJI); y.fillText(d, n / 2, n / 2 + 30); } else y.drawImage(d, m, m, n - 2 * m, n - 2 * m);
    var s = document.createElement('canvas'); s.width = s.height = n; var z = s.getContext('2d'); z.drawImage(t, 0, 0); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#fff'; z.fillRect(0, 0, n, n);
    for (var i = 0; i < 40; i++) { var a = i / 40 * 2 * Math.PI; x.drawImage(s, Math.cos(a) * 26, Math.sin(a) * 26); x.drawImage(s, Math.cos(a) * 13, Math.sin(a) * 13); }
    x.drawImage(t, 0, 0); return c;
  }
  function lletres() { return document.fonts && document.fonts.load ? Promise.all(['500 60px Lora', 'italic 400 60px Lora', '400 30px Inter'].map(function (f) { return document.fonts.load(f); })).catch(function () {}) : Promise.resolve(); }
  function webgl() { try { var c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')); } catch (e) { return false; } }
  var motor; function carrega() {
    motor = motor || new Promise(function (ok, ko) { if (window.Tassa3D) return ok(); if (!webgl()) return ko(new Error('sense WebGL')); var s = document.createElement('script'); s.src = '/assets/tassa3d.js?v=' + (document.documentElement.getAttribute('data-v') || ''); s.onload = function () { ok(); }; s.onerror = ko; document.head.appendChild(s); });
    return motor;
  }
  return { davant: davant, darrere: darrere, sobre: sobre, imatge: imatge, simbol: simbol, adhesiu: adhesiu, lletres: lletres, carrega: carrega };
})();
