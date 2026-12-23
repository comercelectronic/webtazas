/* Targeta de regal: es dibuixa en un canvas (A5 vertical a 210 ppp). Els noms no surten del dispositiu. */
(function () {
  'use strict';
  var $ = function (sel) { return document.querySelector(sel); };
  var MUGS = JSON.parse($('[data-giftcard-data]').textContent);
  var form = $('[data-giftcard-form]');
  var canvas = $('[data-giftcard-canvas]');
  var ctx = canvas.getContext('2d');
  var W = canvas.width;
  var H = canvas.height;
  var images = {};
  var file = null;
  var turn = 0;
  var ga = function (via) { if (window.gtag) window.gtag('event', 'targeta_regal', { via: via, tassa: form.mug.value }); };

  function loadImage(src) {
    if (!images[src]) {
      images[src] = new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () { resolve(img); };
        img.onerror = function () { resolve(null); };
        img.src = src;
      });
    }
    return images[src];
  }

  function wrap(text, maxWidth) {
    var lines = [''];
    text.split(/\s+/).forEach(function (word) {
      var next = (lines[lines.length - 1] + ' ' + word).trim();
      if (ctx.measureText(next).width > maxWidth && lines[lines.length - 1]) lines.push(word);
      else lines[lines.length - 1] = next;
    });
    return lines;
  }

  /** Escriu text centrat, reduint-lo fins que hi càpiga, i torna la línia base següent. */
  function write(text, y, o) {
    var size = o.size;
    var lines;
    do {
      ctx.font = (o.style || '') + ' ' + (o.weight || 400) + ' ' + size + 'px ' + o.family;
      lines = wrap(text, W - 220);
      size -= 4;
    } while (size > 26 && (lines.length > o.lines || lines.some(function (l) { return ctx.measureText(l).width > W - 220; })));
    size += 4;
    ctx.fillStyle = o.color;
    lines.forEach(function (l) { y += size * (o.leading || 1.2); ctx.fillText(l, W / 2, y); });
    return y;
  }

  function draw() {
    var mug = MUGS[form.mug.value];
    var mine = ++turn;
    var order = $('[data-ig-order]');
    var said = (mug.intro ? mug.intro + ' ' : '') + mug.word;
    if (order) {
      order.setAttribute('data-ig-order', 'Hola! Vull regalar la tassa «' + said + '».');
      $('[data-giftcard-order]').hidden = mug.soldOut;
      $('[data-giftcard-soldout]').hidden = !mug.soldOut;
    }
    var buy = $('[data-giftcard-buy]');
    if (buy) buy.href = mug.url;

    Promise.all([loadImage(mug.image), document.fonts.load('500 100px Lora'), document.fonts.load('italic 400 50px Lora'), document.fonts.load('400 40px Inter')]).then(function (r) {
      if (mine !== turn) return;
      var img = r[0];
      ctx.fillStyle = '#F4EFE6';
      ctx.fillRect(0, 0, W, H);
      ctx.textAlign = 'center';
      var y = 90;
      var to = form.to.value.trim();
      if (to) y = write('Per a ' + to, y, { size: 58, lines: 1, family: 'Lora', color: '#292823' }) + 20;
      if (mug.intro) y = write(mug.intro, y, { size: 50, lines: 1, family: 'Lora', style: 'italic', color: '#8A4A33' });
      y = write(mug.word, y, { size: 150, lines: mug.word.length > 16 ? 2 : 1, leading: 1.08, weight: 500, family: 'Lora', color: '#8A4A33' });
      if (mug.def) y = write(mug.def, y + 24, { size: 42, lines: 3, leading: 1.35, family: 'Lora', style: 'italic', color: '#4E4B44' });

      // La part de baix s'escriu de baix a dalt; la foto ocupa l'espai que queda.
      var from = form.from.value.trim();
      var note = form.note.value.trim();
      var bottom = H - 330;
      if (img) {
        var side = Math.min(760, bottom - y - 70);
        var x = (W - side) / 2;
        var top = y + 50 + (bottom - y - 70 - side) / 2;
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, top, side, side, 48); else ctx.rect(x, top, side, side);
        ctx.clip();
        ctx.drawImage(img, x, top, side, side);
        ctx.restore();
      }
      var ny = bottom + 10;
      if (note) ny = write(note, ny, { size: 44, lines: 2, leading: 1.35, family: 'Lora', color: '#292823' });
      if (from) write(from, ny + 14, { size: 44, lines: 1, family: 'Lora', style: 'italic', color: '#8A4A33' });
      write('elglopet.com', H - 104, { size: 30, lines: 1, family: 'Inter', color: '#5F5B53' });

      canvas.toBlob(function (blob) {
        if (!blob || mine !== turn) return;
        var link = $('[data-giftcard-download]');
        if (link.href.indexOf('blob:') === 0) URL.revokeObjectURL(link.href);
        link.href = URL.createObjectURL(blob);
        file = new File([blob], 'targeta-el-glopet.png', { type: 'image/png' });
        var share = $('[data-giftcard-share]');
        share.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
      }, 'image/png');
    });
  }

  form.addEventListener('input', draw);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  $('[data-giftcard-print]').addEventListener('click', function () { ga('imprimeix'); window.print(); });
  $('[data-giftcard-download]').addEventListener('click', function () { ga('baixa'); });
  $('[data-giftcard-share]').addEventListener('click', function () {
    ga('envia');
    navigator.share({ files: [file] }).catch(function () { /* cancel·lat */ });
  });
  draw();
})();
