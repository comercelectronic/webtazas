/* «La frase del dia» (/frase-del-dia/): una frase feta amb emojis i una lletra cada vegada. Tothom té la mateixa
   frase el mateix dia. Les frases arriben dins la pàgina (data/frase-del-dia.json). El marcador es desa només al navegador. */
(function (root) {
  'use strict';
  var DIA_1 = Date.UTC(2026, 11, 26); // la frase núm. 1
  var ERRORS = 6;

  /** Dies des de la frase núm. 1, segons el calendari de qui juga. */
  function dayIndex(date) { return Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - DIA_1) / 864e5); }
  /** La lletra sense accent (la ç es conserva), en majúscula. Torna '' si no és una lletra. */
  function plain(ch) {
    var c = ch.toUpperCase();
    if (c === 'Ç') return c;
    c = c.normalize('NFD').charAt(0);
    return c >= 'A' && c <= 'Z' ? c : '';
  }
  function letters(text) { var L = {}; text.split('').forEach(function (c) { var p = plain(c); if (p) L[p] = 1; }); return L; }
  /** Estat de la partida a partir de les lletres provades. */
  function state(text, tried) {
    var need = letters(text), miss = 0, left = Object.keys(need).length;
    tried.split('').forEach(function (c) { if (need[c]) left -= 1; else miss += 1; });
    return { errors: miss, won: left === 0, lost: left > 0 && miss >= ERRORS };
  }
  /** Fila de quadrets per compartir: no diu cap lletra. */
  function squares(text, tried, hint) {
    var need = letters(text);
    return (hint ? '💡' : '') + tried.split('').map(function (c) { return need[c] ? '🟩' : '🟥'; }).join('');
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { dayIndex: dayIndex, plain: plain, state: state, squares: squares, ERRORS: ERRORS }; return; }

  var doc = root.document;
  var game = doc.querySelector('[data-joc]');
  if (!game) return;
  var $ = function (sel) { return game.querySelector(sel); };
  var ga = function (name, params) { if (root.gtag) root.gtag('event', name, params); };
  var FRASES = JSON.parse($('[data-joc-frases]').textContent);
  var N = FRASES.length;
  var KEY = 'eg-frase';
  var today = dayIndex(new Date());
  var mem = { jugades: 0, encertades: 0, ratxa: 0 };
  try { mem = JSON.parse(root.localStorage.getItem(KEY)) || mem; } catch (e) { /* sense emmagatzematge */ }
  var save = function () { try { root.localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* res */ } };

  var cur, tried, hint, extra; // partida en marxa; «extra» = d'entrenament, no compta
  var keys = {};
  'QWERTYUIOPASDFGHJKLÇZXCVBNM'.split('').forEach(function (c) {
    var b = doc.createElement('button');
    b.type = 'button'; b.className = 'joc__tecla'; b.textContent = c;
    b.addEventListener('click', function () { play(c); });
    $('[data-joc-tecles]').appendChild(b);
    keys[c] = b;
  });

  function draw() {
    var text = FRASES[cur][0], st = state(text, tried), end = st.won || st.lost;
    var box = $('[data-joc-paraules]');
    box.textContent = '';
    text.split(' ').forEach(function (w) {
      var word = doc.createElement('span');
      word.className = 'joc__paraula';
      w.split('').forEach(function (ch) {
        var p = plain(ch), s = doc.createElement('span'), open = !p || tried.indexOf(p) >= 0;
        s.className = p ? 'joc__lletra' : 'joc__signe';
        if (p && !open && end) s.className += ' is-falta';
        s.textContent = open || end ? ch : '\u00a0';
        word.appendChild(s);
      });
      box.appendChild(word);
    });
    var need = letters(text);
    Object.keys(keys).forEach(function (c) {
      var t = tried.indexOf(c) >= 0;
      keys[c].disabled = t || end;
      keys[c].classList.toggle('is-si', t && !!need[c]);
      keys[c].classList.toggle('is-no', t && !need[c]);
    });
    var left = ERRORS - st.errors;
    $('[data-joc-vides]').textContent = end ? '' : left === 1 ? 'Et queda 1 error' : 'Et queden ' + left + ' errors';
    $('[data-joc-pista]').hidden = hint || end;
    $('[data-joc-vol]').hidden = !(hint || end);
    $('[data-joc-vol]').textContent = FRASES[cur][2] + '.';
    $('[data-joc-tecles]').hidden = end;
    $('.joc__estat').hidden = end;
    $('[data-joc-final]').hidden = !end;
    if (end) finish(st);
    return st;
  }

  function finish(st) {
    var f = FRASES[cur];
    $('[data-joc-titol]').textContent = st.won ? (st.errors === 0 && !hint ? 'Perfecte!' : st.errors < 3 ? 'Molt bé!' : 'Pels pèls!') : 'Aquesta se t\'ha escapat.';
    $('[data-joc-marca]').textContent = squares(f[0], tried, hint);
    $('[data-joc-dies]').textContent = extra ? 'Partida d\'entrenament: no compta per al marcador.' : mem.jugades + (mem.jugades === 1 ? ' jugada' : ' jugades') + ' · ' + mem.encertades + (mem.encertades === 1 ? ' encertada' : ' encertades') + ' · ' + (mem.ratxa === 1 ? '1 dia seguit' : mem.ratxa + ' dies seguits');
    $('[data-joc-dema]').hidden = !!extra;
    $('[data-joc-comparteix]').hidden = !!extra;
    var mug = $('[data-joc-tassa]');
    mug.hidden = !f[3];
    if (f[3]) mug.querySelector('a').href = '/tasses/' + f[3] + '/';
  }

  function play(c) {
    if (!keys[c] || keys[c].disabled || tried.indexOf(c) >= 0) return;
    if (!tried && !extra) ga('joc_inici', {});
    tried += c;
    var text = FRASES[cur][0], hit = 0;
    text.split('').forEach(function (ch) { if (plain(ch) === c) hit += 1; });
    var st = state(text, tried);
    if ((st.won || st.lost) && !extra) {
      mem.jugades += 1;
      mem.encertades += st.won ? 1 : 0;
      mem.ratxa = st.won ? (mem.ultim === today - 1 ? mem.ratxa + 1 : 1) : 0;
      if (st.won) mem.ultim = today;
      ga('joc_final', { encertada: st.won, errors: st.errors });
    }
    if (!extra) { mem.dia = today; mem.lletres = tried; mem.pista = hint; save(); }
    draw();
    $('[data-joc-avis]').textContent = st.won ? 'Encertada: ' + text : st.lost ? 'S\'han acabat els errors. Era: ' + text : hit ? 'La ' + c + ' hi surt ' + (hit === 1 ? '1 vegada.' : hit + ' vegades.') : 'La ' + c + ' no hi és. ' + $('[data-joc-vides]').textContent + '.';
    if (st.won || st.lost) $('[data-joc-titol]').focus({ preventScroll: true });
  }

  function start(i, t, h, isExtra) {
    cur = i; tried = t; hint = h; extra = isExtra;
    var row = $('[data-joc-emojis]');
    row.textContent = '';
    FRASES[i][1].forEach(function (e) {
      var img = doc.createElement('img');
      img.src = '/images/emoji/' + e + '.webp'; img.alt = ''; img.width = 160; img.height = 160;
      row.appendChild(img);
    });
    $('[data-joc-num]').textContent = isExtra ? 'Entrenament' : 'Frase núm. ' + Math.max(1, today + 1);
    draw();
  }

  var mod = function (n) { return ((n % N) + N) % N; };
  var same = mem.dia === today;
  start(mod(today), same ? mem.lletres || '' : '', same && !!mem.pista, false);
  $('[data-joc-taula]').hidden = false;

  $('[data-joc-pista]').addEventListener('click', function () {
    hint = true;
    if (!extra) { mem.dia = today; mem.lletres = tried; mem.pista = true; save(); }
    draw();
    $('[data-joc-avis]').textContent = 'Vol dir: ' + FRASES[cur][2] + '.';
  });
  $('[data-joc-altra]').addEventListener('click', function () {
    var i = cur;
    // Entrenament: qualsevol frase que no sigui la d'avui ni la de demà.
    while (i === cur || i === mod(today) || i === mod(today + 1)) i = Math.floor(Math.random() * N);
    start(i, '', false, true);
    game.scrollIntoView({ block: 'start' });
  });
  doc.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.key.length !== 1) return;
    var c = plain(e.key);
    if (c) play(c);
  });

  var shareText = function () {
    var text = FRASES[cur][0], st = state(text, tried);
    return 'La frase del dia, núm. ' + Math.max(1, today + 1) + '\n' + squares(text, tried, hint) + '\n' + (st.won ? (st.errors === 0 ? 'Sense cap error.' : st.errors === 1 ? 'Amb 1 error.' : 'Amb ' + st.errors + ' errors.') : 'Se m\'ha escapat.') + ' I tu?\n' + game.getAttribute('data-url');
  };
  $('[data-joc-comparteix]').addEventListener('click', function () {
    var b = this, t = shareText();
    ga('joc_compartit', {});
    if (root.navigator.share) { root.navigator.share({ text: t }).catch(function () { /* cancel·lat */ }); return; }
    var done = function (ok) { b.textContent = ok ? 'Copiat: enganxa-ho on vulguis' : 'No s\'ha pogut copiar'; setTimeout(function () { b.textContent = 'Comparteix el resultat'; }, 2600); };
    if (root.navigator.clipboard) root.navigator.clipboard.writeText(t).then(function () { done(true); }, function () { done(false); }); else done(false);
  });
})(typeof window !== 'undefined' ? window : this);
