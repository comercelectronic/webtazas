/* Tests «Quina paraula catalana ets?» i «D'on és el teu català?». Les preguntes arriben
   dins la pàgina (generades des de data/). No es desa ni s'envia cap resposta. */
(function (root) {
  'use strict';

  /** Paraula guanyadora: més punts; en cas d'empat, la que ha sortit més recentment. */
  function winner(questions, picks) {
    var points = {};
    var last = {};
    picks.forEach(function (pick, i) {
      var a = questions[i].answers[pick];
      var won = a.punts || {};
      if (a.main) { won = {}; won[a.main] = 2; won[a.also] = 1; }
      Object.keys(won).forEach(function (k) {
        points[k] = (points[k] || 0) + won[k];
        if (won[k] > 1) last[k] = i;
      });
    });
    return Object.keys(points).sort(function (a, b) {
      var la = a in last ? last[a] : -1;
      var lb = b in last ? last[b] : -1;
      return points[b] - points[a] || lb - la;
    })[0];
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = { winner: winner }; return; }

  var doc = root.document;
  var $ = function (sel, el) { return (el || doc).querySelector(sel); };
  var ga = function (name, params) { if (root.gtag) root.gtag('event', name, params); };

  // ---------- Preguntes ----------
  var quiz = $('[data-quiz]');
  var BASE = (quiz || $('[data-result]') || doc.body).getAttribute('data-base') || '/quina-paraula-ets/';
  if (quiz) {
    var questions = JSON.parse($('[data-quiz-data]').textContent);
    var picks = [];
    var intro = $('[data-quiz-intro]', quiz);
    var play = $('[data-quiz-play]', quiz);
    var title = $('[data-quiz-title]', quiz);
    var list = $('[data-quiz-answers]', quiz);
    var count = $('[data-quiz-count]', quiz);
    var bar = $('[data-quiz-bar]', quiz);

    var show = function () {
      var n = picks.length;
      var q = questions[n];
      count.textContent = 'Pregunta ' + (n + 1) + ' de ' + questions.length;
      bar.style.transform = 'scaleX(' + n / questions.length + ')';
      title.textContent = q.q;
      list.textContent = '';
      q.answers.forEach(function (a, i) {
        var b = doc.createElement('button');
        b.type = 'button';
        b.className = 'quiz__answer';
        b.textContent = a.text;
        b.addEventListener('click', function () { choose(i); });
        list.appendChild(b);
      });
      title.focus({ preventScroll: true });
      if (quiz.getBoundingClientRect().top < 0) quiz.scrollIntoView();
    };

    var choose = function (i) {
      picks.push(i);
      if (picks.length < questions.length) { show(); return; }
      var slug = winner(questions, picks);
      if (!slug) { toIntro(); return; }
      ga('test_complet', { paraula: slug });
      root.location.href = BASE + slug + '/#meva';
    };

    var toIntro = function () { picks = []; play.hidden = true; intro.hidden = false; };

    $('[data-quiz-start]', quiz).addEventListener('click', function () {
      picks = [];
      intro.hidden = true;
      play.hidden = false;
      ga('test_inici', {});
      show();
    });
    $('[data-quiz-back]', quiz).addEventListener('click', function () {
      if (!picks.length) { toIntro(); $('[data-quiz-start]', quiz).focus(); return; }
      picks.pop();
      show();
    });
    // En tornar enrere des del resultat, el navegador pot recuperar la pàgina ja contestada.
    root.addEventListener('pageshow', function (e) { if (e.persisted) toIntro(); });
  }

  // ---------- Resultat ----------
  var result = $('[data-result]');
  if (!result) return;
  var slug = result.getAttribute('data-result');

  // «#meva»: acaba de fer el test. Sense, hi arriba per un enllaç compartit.
  if (root.location.hash === '#meva') {
    result.classList.add('is-mine');
    $('[data-result-eyebrow]').textContent = result.getAttribute('data-meva') || 'La teva paraula és';
    root.history.replaceState(null, '', root.location.pathname);
  }

  var share = $('[data-share]', result);
  if (root.navigator.share) {
    share.hidden = false;
    // La imatge es baixa abans del clic: si no, Safari no deixa compartir-la.
    var file = null;
    if (root.navigator.canShare && root.fetch) {
      root.fetch(share.getAttribute('data-image')).then(function (r) { return r.ok ? r.blob() : null; }).then(function (blob) {
        if (!blob) return;
        var f = new File([blob], BASE.replace(/\//g, '') + '-' + slug + '.jpg', { type: 'image/jpeg' });
        if (root.navigator.canShare({ files: [f] })) file = f;
      }).catch(function () { /* es comparteix només l'enllaç */ });
    }
    share.addEventListener('click', function () {
      var text = share.getAttribute('data-text');
      var url = share.getAttribute('data-url');
      ga('test_compartit', { paraula: slug, via: 'mobil' });
      root.navigator.share(file ? { files: [file], text: text + ' ' + url } : { text: text, url: url }).catch(function () { /* cancel·lat */ });
    });
  }
  $('[data-share-wa]', result).addEventListener('click', function () { ga('test_compartit', { paraula: slug, via: 'whatsapp' }); });
  $('[data-share-img]', result).addEventListener('click', function () { ga('test_compartit', { paraula: slug, via: 'imatge' }); });
})(typeof window !== 'undefined' ? window : this);
