/* El Glopet — dibuixa l'estampat d'una tassa a partir del disseny (bot de propostes, configurador):
   davant, dibuix i paraula; darrere, com una entrada de diccionari. Mateixes mides que
   scripts/estampes: 1400 x 1260 punts, que són 10 x 9 cm. Amb k = 2 surt a mida d'impremta. */
(function () {
  'use strict';
  var W = 1400, H = 1260, INK = '#1f2733', TERRA = '#b4583f';
  var RATLLA = { vermell: '#b93b3c', taronja: '#d97c2d', groc: '#e6ae48', 'verd-llima': '#68aa7c', verd: '#68aa7c', 'blau-cel': '#74abdb', blau: '#4a7cb0', rosa: '#e0869f', negre: '#878e98' };
  var LORA = 'Lora, Georgia, serif', INTER = 'Inter, sans-serif', cau = {}, simbols = null;
  function imatge(src) {
    cau[src] = cau[src] || new Promise(function (ok, ko) {
      var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete cau[src]; ko(new Error(src)); }; i.src = src;
    });
    return cau[src];
  }
  var esGran = function (id) { return id.slice(0, 2) === 'g-'; }, esSimbol = function (id) { return /^[a-z][a-z0-9-]*$/.test(id); };
  /** Els dibuixos grans són imatges; els petits, símbols d'un SVG; la resta, emoticones. */
  function dibuix(id, k) {
    if (!id || !esSimbol(id)) return Promise.resolve(null);
    if (esGran(id)) return imatge('/images/dibuixos/' + (k > 1 ? 'gran/' : '') + id.slice(2) + '.webp');
    simbols = simbols || fetch('/assets/drawings.svg').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) { return new DOMParser().parseFromString(t, 'image/svg+xml'); }).catch(function (e) { simbols = null; throw e; });
    return simbols.then(function (doc) {
      var s = doc.getElementById('d-' + id); if (!s) return null;
      return imatge('data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="' + s.getAttribute('viewBox') + '">' + new XMLSerializer().serializeToString(s).replace(/^<symbol[^>]*>/, '').replace(/<\/symbol>$/, '') + '</svg>'));
    });
  }
  function posaDibuix(x, id, img, X, Y, w, h) {
    if (img) { x.drawImage(img, X, Y, w, h); return; }
    if (!esSimbol(id)) { x.font = Math.round(h * .82) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = INK; x.fillText(id, X + w / 2, Y + h * .53); x.textBaseline = 'alphabetic'; }
  }
  var fonts = null;
  function lletra() {
    fonts = fonts || Promise.all(['400 40px Lora', 'italic 400 40px Lora', '400 40px Inter'].map(function (f) { return document.fonts.load(f, 'aàçÇl·l«»'); })).catch(function () {});
    return fonts;
  }
  function parteix(x, text, max) {
    var o = [], li = '';
    text.split(' ').forEach(function (w) { var t = li ? li + ' ' + w : w; if (li && x.measureText(t).width > max) { o.push(li); li = w; } else li = t; });
    return li ? o.concat(li) : o;
  }

  /** Cada cara és una llista d'ordres amb l'alçada que ocupen; després se centra i, si cal, s'encongeix. */
  function davant(x, d, imgs) {
    var F = [], ids = [d.drawing].concat(d.extres || []).filter(Boolean), y = 0, dalt = 0;
    if (ids.length) {
      // Amb un o dos dibuixos petits al costat, el gran s'aparta una mica perquè es vegin tots de cara.
      var gran = esGran(ids[0]), sota = 614, k = [1, .84, .78][Math.min(ids.length, 3) - 1], mig = ids.length === 2 ? 610 : 700;
      if (gran) F.push(function () { posaDibuix(x, ids[0], imgs[0], mig - 450 * k, sota - 600 * k, 900 * k, 600 * k); }); else F.push(function () { posaDibuix(x, ids[0], imgs[0], 445, 84, 510, 510); });
      dalt = gran ? sota - 590 * k : 96;
      ids.slice(1, 3).forEach(function (id, i) {
        var g = esGran(id), w = g ? 285 : 190, h = 190, cx = gran ? (ids.length === 2 ? [1100] : [1150, 250]) : [1070, 330];
        F.push(function () { posaDibuix(x, id, imgs[i + 1], cx[i] - w / 2, sota - h - 6, w, h); });
      });
      y = sota;
    } else { y = -14; dalt = 40; }
    var linia = function (s, salt, m, max, c, estil) {
      x.font = estil + m + 'px ' + LORA; var a = x.measureText(s).width, m2 = a > max ? m * max / a : m; y += salt - (m - m2) * .72;
      var Y = y; F.push(function () { x.font = estil + m2 + 'px ' + LORA; x.fillStyle = c; x.textAlign = 'center'; x.fillText(s, 700, Y); }); return m2;
    };
    if (d.intro) linia(d.intro, 126, 104, 1180, TERRA, 'italic ');
    // Una frase llarga va en dues línies quan així es llegeix més gran.
    var w = d.word, salt = d.intro ? 222 : 200, L = [w], mida = 250; x.font = '250px ' + LORA;
    var una = Math.min(250, 250 * 1240 / x.measureText(w).width);
    if (una < 170 && w.indexOf(' ') > 0) {
      var P = w.split(' '), millor = null;
      for (var i = 1; i < P.length; i++) { var t = [P.slice(0, i).join(' '), P.slice(i).join(' ')], m = Math.max(x.measureText(t[0]).width, x.measureText(t[1]).width); if (!millor || m < millor.m) millor = { t: t, m: m }; }
      var dues = Math.min(200, 250 * 1240 / millor.m); if (dues > una * 1.2) { L = millor.t; mida = dues; }
    }
    var ultima = 0;
    L.forEach(function (t, i) { ultima = linia(t, i ? mida * 1.02 : salt - (250 - mida) * .72, mida, 1240, INK, ''); });
    var peu = ultima * (/[gjpqyç,;]/.test(L[L.length - 1]) ? .24 : .06);
    if (d.sub) { linia(d.sub, 144 - (250 - ultima) * .14, 84, 1240, TERRA, 'italic '); peu = 20; }
    return { F: F, dalt: dalt, baix: y + peu };
  }
  function darrere(x, d, imgs) {
    var F = [], L = 80, R = 1320, y = 440, dalt = 300, id = d.drawing;
    if (id) { var g = esGran(id); dalt = g ? -30 : 32; F.push(function () { if (g) posaDibuix(x, id, imgs[0], 443, -48, 514, 343); else posaDibuix(x, id, imgs[0], 570, 24, 260, 260); }); }
    var w = d.structure === 'coses' ? 'coses que ' + d.word : d.structure === 'lliure' ? d.word : d.word.charAt(0).toLowerCase() + d.word.slice(1);
    x.font = '168px ' + LORA; var a = x.measureText(w).width, m = Math.min(168, 168 * (R - L) / a), Y0 = y; if (!id) dalt = y - m * .8;
    F.push(function () { x.font = m + 'px ' + LORA; x.fillStyle = INK; x.textAlign = 'left'; x.fillText(w, L, Y0); });
    y += /[gjpqyç]/.test(w) ? 18 + m * .262 : 20 + m * .167;
    var Y1 = y; F.push(function () { x.beginPath(); x.moveTo(L, Y1); x.lineTo(R, Y1); x.strokeStyle = RATLLA[d.color] || TERRA; x.lineWidth = 7; x.lineCap = 'round'; x.stroke(); });
    var defs = [d.def1, d.def2].filter(Boolean); if (defs.length) y += 92; var baix = Y1 + 10;
    defs.forEach(function (t, i) {
      var max = R - L - 78; x.font = '400 56px ' + INTER; var l = parteix(x, t, max), n = l.length;
      while (n > 1 && max > 500) { var t2 = parteix(x, t, max - 20); if (t2.length > n) break; max -= 20; l = t2; }
      var Y = y; if (defs.length > 1) F.push(function () { x.font = '60px ' + LORA; x.fillStyle = TERRA; x.textAlign = 'left'; x.fillText((i + 1) + '.', L, Y); });
      l.forEach(function (s, k) { if (k) y += 74; var Y2 = y; F.push(function () { x.font = '400 56px ' + INTER; x.fillStyle = INK; x.textAlign = 'left'; x.fillText(s, defs.length > 1 ? L + 78 : L, Y2); }); });
      baix = y + 16; y += 104;
    });
    return { F: F, dalt: dalt, baix: baix };
  }

  /** Retorna una promesa amb el llenç de la cara 'a' (davant) o 'b' (darrere), amb el fons transparent. */
  function pinta(d, cara, k) {
    k = k || 1;
    var ids = cara === 'a' ? [d.drawing].concat(d.extres || []).slice(0, 3) : [d.drawing];
    return Promise.all([lletra()].concat(ids.map(function (id) { return dibuix(id, k).catch(function () { return null; }); }))).then(function (r) {
      var c = document.createElement('canvas'); c.width = W * k; c.height = H * k;
      var x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
      var o = (cara === 'a' ? davant : darrere)(x, d, r.slice(1)), alt = o.baix - o.dalt, e = Math.min(1, 1220 / alt);
      x.setTransform(k * e, 0, 0, k * e, k * W * (1 - e) / 2, k * ((H - alt * e) / 2 - o.dalt * e));
      o.F.forEach(function (f) { f(); });
      return c;
    });
  }
  // ---------- Del formulari al fitxer d'impressió: el disseny va dins de l'enllaç de /impressio/ ----------
  function codifica(d) { return btoa(unescape(encodeURIComponent(JSON.stringify(d)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function descodifica(t) { return JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/'))))); }
  function enllac(d) { return location.origin + '/impressio/#' + codifica(d); }
  function resum(d, colors) {
    return ['Davant: «' + [d.intro, d.word].filter(Boolean).join(' ') + '»' + (d.sub ? ' / «' + d.sub + '»' : ''), 'Dibuix: ' + (d.drawingName || 'sense dibuix') + (d.demanat ? ' (demana: «' + d.demanat + '»)' : ''),
      'Color: ' + (colors[d.color] || d.color).toLowerCase(), 'Darrere: 1. ' + (d.def1 || '-') + ' 2. ' + (d.def2 || '-'), 'Fitxers: ' + enllac(d)].join('\n');
  }
  window.GlopetEstampa = { codifica: codifica, descodifica: descodifica, enllac: enllac, resum: resum, pinta: pinta, dues: function (d, k) { return Promise.all([pinta(d, 'a', k), pinta(d, 'b', k)]); } };
})();
