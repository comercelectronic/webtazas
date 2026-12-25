/* El Glopet — motor del bot de propostes. Amb el que el client ha omplert (tot, una part o res),
   completa la tassa: entrada, paraula, frase de sota, definicions, color i, sempre, un dibuix.
   No demana res a ningú: treballa amb data/proposta.js, dins del navegador. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api; else root.GlopetMotor = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var norm = function (s) { return String(s || '').toLowerCase().replace(/’/g, "'").normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var net = function (s) { return String(s || '').replace(/’/g, "'").replace(/\s+/g, ' ').trim(); };
  var talla = function (s, n) { return s.length <= n ? s : s.slice(0, n + 1).replace(/\s+\S*$/, ''); };
  var maj = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  var hash = function (s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return (h % 997) / 997; };

  // ---------- El que ens expliquen ----------
  var CASTELLA = /\b(siempre|muy|mucho|habla|hablar|llega|tiene|esta|gusta|encanta el|pero|porque|los|las|con|nunca|tarde)\b/;
  // Verbs en tercera persona: només citem frases que hi comencen, perquè la definició surti ben escrita.
  var VERBS = {}; ('parla canta balla riu plora corre dorm menja beu llegeix escriu treballa cuina viatja somia pensa creu sap vol pot diu fa va ve te es esta dona posa treu porta compra gasta paga estalvia guarda perd troba busca mira escolta sent toca juga guanya arriba surt entra torna queda cau trenca vessa arregla munta neteja ordena organitza mana decideix dubta tria canvia insisteix pregunta respon contesta explica escampa xerra calla crida remuga rondina protesta queixa enfada discuteix ajuda cuida protegeix abraca estima odia necessita comenca acaba deixa viu coneix recorda oblida confon corregeix ensenya apren estudia entrena neda escala camina pedala condueix dibuixa pinta cus teixeix planta rega passeja pesca navega esquia apareix desapareix improvisa exagera presumeix lliga enamora truca envia apunta repeteix imita inventa demana convida saluda aguanta resisteix lluita supera brilla anima emociona sorpren adorm lleva matina esmorza dina sopa para atura belluga passa agafa obre tanca espera arrossega riu somriu ronca bada badalla xiula crema omple buida rep mai aprofita col·lecciona s\'enrotlla enrotlla assabenta fica preocupa cura encanta encanten agrada agraden costa costen falta falten jubila casa ronca mou juga conta').split(' ').forEach(function (v) { VERBS[v] = 1; });
  var ABANS = {}; "no sempre mai ja gairebe quasi tambe nomes encara es se s' ho hi li en n' el la els les l' em m' et t' ens us mateix a vegades cada dia mati nit".split(' ').forEach(function (v) { ABANS[v] = 1; });
  // Parteix el que ens expliquen en frases curtes, i recorda si hi havia un «però» davant.
  var frases = function (text) {
    var pero = false;
    return net(text).split(/([,;.!\n]+\s*(?:però\s|i\s)?|\s(?:però|perquè|i a més|pero|y)\s|\si\s(?=(?:sempre|mai|no|també|li|es|s'|ho|hi|té|és|fa|va|vol|diu|en|n'|encara)(?:\s|\b)|s'|(?:la|el|els|les|em|ens)\s+\S+o\b))/i)
      .reduce(function (o, x, i) { if (i % 2) pero = /però|pero/i.test(x); else if (net(x).length > 2) { o.push({ t: net(x), pero: pero }); } return o; }, []);
  };
  /** «La meva germana sempre arriba tard» → «sempre arriba tard»; o '' si no es pot citar amb seguretat. */
  function cita(t) {
    var s = net(t).replace(/\bsóc\b/gi, 'soc').replace(/\bdóna\b/gi, 'dona');
    s = s.replace(/^(?:i|però|perquè|que|doncs|bé|a més)\s+/i, '').replace(/^(?:ell|ella)\s+/i, '').replace(/^(?:el|la|els|les)\s+(?:meu|meva)\s+[\p{L}·]+(?:\s+(?:de feina|gran|petit|petita))?\s+/iu, '').replace(/^(?:[Ee]n|[Ll]a|[Nn]a|[Ll]')\s*\p{Lu}[\p{L}·]+\s+/u, '')
      .replace(/^(?:[ée]s\s+)?(?:algú|una persona|un noi|una noia|una dona|un home|un paio)\s+(?:que|a qui)\s+/i, '');
    if (s.length < 7 || s.length > 92 || CASTELLA.test(norm(s)) || /\b(vull|volem|voldria|busco|necessito|regal|tassa)\b/i.test(s)) return '';
    var parteix = function (x) { return x.replace(/(^|\s)([smtnl])'/g, "$1$2' ").split(/\s+/); }, T = parteix(norm(s)), A = parteix(s.toLowerCase()), i = 0;
    while (i < T.length && i < 6 && ABANS[T[i]] && A[i] !== 'és') i++;
    if (!VERBS[T[i]]) return '';
    return s.charAt(0).toLowerCase() + s.slice(1);
  }
  function definicio(c) {
    var li = /^((?:no|sempre|també|només)\s+)?li\s+((?:encant|agrad|cost|fa|fan|falt|sembl)\S*.*)$/i.exec(c);
    return li ? 'Persona a qui ' + (li[1] || '') + li[2] : 'Qui ' + c;
  }
  function llegeix(text, D) {
    var hits = {}, F = frases(text).map(function (x, i) {
      var t = x.t, n = norm(t), nega = /\bno\b.*\b(mai|gens|gaire)\b|\bmai\b/.test(n), odia = /\bno (li agrad|beu|vol|suporta|aguanta|pot veure)|\bodia\b|\bdetesta\b/.test(n), trobats = [];
      Object.keys(D.trets).forEach(function (k) {
        var r = D.trets[k];
        if (!new RegExp(r.re).test(n) || (r.no && new RegExp(r.no).test(n)) || (nega && !r.neg) || (odia && r.extra)) return;
        trobats.push(k); hits[k] = Math.max(hits[k] || 0, 3 - Math.min(i, 4) * .2);
      });
      return { text: t, trets: trobats, cita: cita(t), pero: x.pero };
    });
    return { trets: hits, frases: F };
  }

  var quina = function (intro) { var ni = norm(net(intro)); return /^tu ets (el meu|la meva)$/.test(ni) ? 'tendra' : /^soc (un|una)$/.test(ni) ? 'caracter' : /^ets (un|una)$/.test(ni) ? 'ets' : 'lliure'; };

  // ---------- Dibuix ----------
  var BUIT = /^(un|una|uns|unes|el|la|els|les|amb|de|del|d|i|o|que|per|a|al|en|dibuix|dibuixa|petit|petita|gran|con|y|los|las)$/;
  var SENSE = /^(cap|res|sense)\b/;
  function buscaDibuix(text, D) {
    var paraules = norm(text).split(/[^a-z0-9·]+/).filter(function (w) { return w.length > 1 && !BUIT.test(w); }), trobats = [];
    paraules.forEach(function (w) {
      var tall = w.length > 5 ? w.slice(0, -1) : w, millor = null;
      D.dibuixos.forEach(function (d) {
        var p = d.claus.reduce(function (m, k, i) { return Math.max(m, k === w ? 3 - i * .1 : (k.length > 3 && tall.length > 3 && (w.indexOf(k) === 0 || k.indexOf(tall) === 0)) ? 2 - i * .1 : 0); }, 0);
        if (p > 0 && d.id.slice(0, 2) === 'g-') p += .5;
        if (p > 0 && (!millor || p > millor.p)) millor = { id: d.id, p: p };
      });
      if (millor && trobats.indexOf(millor.id) < 0) trobats.push(millor.id);
    });
    return trobats.slice(0, 3);
  }
  var nomDibuix = function (id, D) { var d = D.dibuixos.filter(function (x) { return x.id === id; })[0]; return d ? d.nom : ''; };

  var nomDibuixos = function (ids, D) { return ids.map(function (x) { return nomDibuix(x, D); }).filter(Boolean).join(' + '); };

  // ---------- Paraula ----------
  var REL = [['mare', /\b(mare|mama)\b/], ['pare', /\b(pare|papa)\b/], ['avia', /\b(avia|iaia|padrina)\b/], ['avi', /\b(avi|iaio|padri)\b/], ['germana', /\bgermana\b/], ['germa', /\bgerma\b/], ['filla', /\bfilla\b/], ['fill', /\bfill\b/], ['amiga', /\bamiga\b/], ['amic', /\bamic\b/], ['companya', /\b(companya|la meva cap|jefa)\b/], ['company', /\b(company|el meu cap|jefe)\b/], ['mestra', /\b(mestra|professora)\b/], ['mestre', /\b(mestre|professor)\b/], ['ella', /\b(xicota|novia|nuvia|(meva )?dona)\b/], ['ell', /\b(marit|xicot|novi|nuvi)\b/], ['parella', /\bparella\b/]];
  function parteixFrase(t, L) {
    var m = /^(tu ets (?:el meu|la meva)|soc (?:un|una|el|la|del)|ets (?:un|una|el|la))\s+(.+)$/i.exec(t.replace(/^sóc\b/i, 'Soc'));
    if (m && m[2].length <= L.word) return { intro: maj(m[1]), word: m[2] };
    if (t.length <= L.word) return { intro: '', word: t };
    var P = t.split(' '), w = P.pop();
    while (P.length && (w.length + P[P.length - 1].length + 1) <= Math.min(L.word, Math.max(16, t.length * .5))) w = P.pop() + ' ' + w;
    return { intro: talla(P.join(' '), L.intro), word: talla(w, L.word) };
  }

  /**
   * e: { com, per, to, intro, word, sub, def1, def2, dibuix, color } — tot opcional.
   * opcions: { evita: [paraules ja proposades], n: quantes propostes ha vist ja, llavor: text que fa variar l'atzar }
   */
  function proposa(e, D, opcions) {
    var L = D.limits, o = opcions || {}, evita = (o.evita || []).map(norm), n = o.n == null ? evita.length : o.n;
    var v = {}; ['com', 'per', 'to', 'intro', 'word', 'sub', 'def1', 'def2', 'dibuix', 'color'].forEach(function (k) { v[k] = net(e[k]); });
    var com = v.com, sencer = norm([v.com, v.per].join(' '));
    // Si a «com és» només hi ha una paraula que ja coneixem, aquella és la paraula.
    var entradaDe = function (w) { var n = norm(w); return D.paraules.filter(function (p) { return norm(p[0]) === n || (p[1] && norm(p[1]) === n); })[0]; };
    if (!v.word && com && com.split(' ').length < 5 && entradaDe(com.replace(/^(soc|sóc|ets|és)\s+(un|una)\s+|^(un|una)\s+/i, '')) && !evita.length) v.word = com.replace(/^(sóc|soc|ets|és)\s+(un|una)\s+|^(un|una)\s+/i, '');
    var lle = llegeix(com, D), de2 = llegeix([v.def1, v.def2, v.sub].filter(Boolean).join('. '), D);
    Object.keys(de2.trets).forEach(function (k) { lle.trets[k] = Math.max(lle.trets[k] || 0, 2); });
    var delDibuix = llegeix(v.dibuix, D).trets; Object.keys(delDibuix).forEach(function (k) { if (D.trets[k].extra) lle.trets[k] = Math.max(lle.trets[k] || 0, 2.2); });
    var pistes = Object.keys(lle.trets).length;
    var rel = D.relacions.filter(function (r) { return r[0] === v.per; })[0];
    if (!rel) REL.some(function (r) { if (!r[1].test(sencer)) return false; rel = D.relacions.filter(function (x) { return x[0] === r[0]; })[0] || ['parella', '', '', 'amor']; return true; });
    var vol = /(\buna|\bla|la meva)$/.test(norm(v.intro)) ? 'f' : /(\bun|\bel|el meu)$/.test(norm(v.intro)) ? 'm' : '';
    var gen = vol || o.genere || (rel && rel[2]) || (/\b(ella|una (dona|noia|nena)|la meva)\b|\b(es|molt|mica|tan|massa|i)\s+(una |una mica |molt )?\S{2,}(uda|osa|ada|ida|ora|iva|ona|ica|era|esta|apa|erta|enta)\b/.test(sencer) ? 'f' : 'm');
    var relT = rel ? rel[3].split(' ') : [];

    // El dibuix que demana el client
    var demanat = [], lliure = false;
    if (v.dibuix) { if (nomDibuix(v.dibuix, D)) demanat = [v.dibuix]; else if (!SENSE.test(norm(v.dibuix))) { demanat = buscaDibuix(v.dibuix, D); lliure = true; } }

    var intro = v.intro.replace(/^sóc\b/i, 'Soc'), ni = norm(intro), mena = /^tu ets/.test(ni) ? 't' : /^soc/.test(ni) ? 'c' : /^ets/.test(ni) ? 'e' : '';
    var word = v.word, p = null, frase = false;
    if (word) {
      var tros = parteixFrase(word, L);
      if (!intro) { intro = tros.intro; word = tros.word; } // si l'entrada l'ha escrita el client, la frase no es parteix p = entradaDe(word);
      if (p) { if (p[1] && norm(p[1]) === norm(word)) gen = 'f'; } else frase = word.split(' ').length > 3 || /[!?,]/.test(word) || (!!tros.intro && !/^(tu ets|soc|ets)\b/i.test(tros.intro));
    } else {
      var millor = o.clau ? 99 : -99; if (o.clau) p = entradaDe(o.clau);
      D.paraules.forEach(function (x) {
        if (evita.indexOf(norm(x[0])) > -1) return;
        var T = x[4].split(' '), s = hash(x[0] + '|' + com + '|' + (o.llavor || '')) * (pistes ? .25 : 1.2);
        T.forEach(function (t, i) { if (lle.trets[t]) s += lle.trets[t] * (i ? 1 : 1.35); if (relT.indexOf(t) > -1) s += i ? 1.1 : 1.6; });
        if (com && x[0].length > 4 && new RegExp('(^|[^a-z])' + norm(x[0]).replace(/[^a-z -]/g, '.') + '($|[^a-z])').test(norm(com))) s += 5;
        if (v.to === 'tendra') s += x[3] === 't' ? 4 : x[0] === 'tros de pa' ? 1 : -5;
        else if (v.to === 'divertida') s += x[3] === 't' ? -5 : 1.5; else if (x[3] === 'e') s -= 1.5;
        if (rel && (rel[0] === 'company' || rel[0] === 'companya') && x[3] === 't') s -= 3;
        if (mena === 't' ? x[3] !== 't' : mena && x[3] === 't') s -= 8;
        if (vol && x[2] !== 'x' && x[2] !== vol) s -= 8;
        demanat.forEach(function (d, i) { if (x[8] === d) s += 3.5 - i; Object.keys(D.trets).forEach(function (t) { if (D.trets[t].extra === d && T.indexOf(t) > -1) s += 3 - i; }); });
        if (s > millor) { millor = s; p = x; }
      });
      word = gen === 'f' && p[1] ? p[1] : p[0];
    }
    // Una paraula que no és al banc: si fa pensar en algun tret, n'agafem la frase i el dibuix que hi van bé.
    var semblant = null;
    if (!p && !frase) { var tw = llegeix(word, D).trets, tk = Object.keys(tw)[0] || Object.keys(lle.trets).sort(function (a, b) { return lle.trets[b] - lle.trets[a]; })[0]; semblant = tk ? D.paraules.filter(function (q) { return q[3] === 'c' && q[4].split(' ')[0] === tk; })[0] : null; }
    var dic = !p && word ? (D.diccionari || []).filter(function (x) { return norm(x.w) === norm(word); })[0] : null;

    // Entrada
    var tipus = p ? p[3] : dic ? dic.t : 'c', g = p ? (p[2] === 'x' ? gen : p[2]) : dic && dic.g !== 'mf' ? dic.g : /a$/.test(norm(word)) && !/(ista|asta|[^l]eta|auta|iota)$/.test(norm(word)) && word.indexOf(' ') < 0 ? 'f' : gen, un = g === 'f' ? 'una' : 'un';
    if (!intro && !frase) {
      if (p && p[10]) intro = gen === 'f' ? p[11] : p[10];
      else if (tipus === 't') intro = g === 'f' ? 'Tu ets la meva' : 'Tu ets el meu';
      else intro = (tipus === 'e' ? 'Ets ' : 'Soc ') + un;
    }
    var estructura = quina(intro);

    // Definicions: la segona parla de la persona, amb les paraules del client si es poden citar bé.
    var meus = p ? p[4].split(' ') : [], bones = lle.frases.filter(function (f) { return f.cita && norm(f.cita).indexOf(norm(word)) < 0 && (!p || f.trets.some(function (t) { return meus.indexOf(t) > -1; })); });
    var altres = lle.frases.filter(function (f) { return f.cita && bones.indexOf(f) < 0 && norm(f.cita).indexOf(norm(word)) < 0; });
    // Millor una frase que comenci pel verb («sempre fa…») que no pas per «li agrada…».
    var li = /^(no |sempre )?li /i, verb = function (L3) { return L3.filter(function (f) { return !li.test(f.cita); })[0]; }, lliures = p && p[3] !== 't' && pistes && !bones.length ? [] : altres;
    var tria = verb(bones) || (bones.length && lle.frases.length < 4 && verb(lliures)) || bones[0] || verb(lliures) || lliures[0], propia = '';
    if (tria) {
      var j = lle.frases.indexOf(tria), veins = [lle.frases[j + 1], lle.frases[j - 1]].concat(bones, altres);
      var seg = / i |,/.test(tria.cita) ? null : veins.filter(function (f) { return f && f !== tria && f.cita && !li.test(f.cita) && norm(f.cita).indexOf(norm(word)) < 0 && (f.cita + tria.cita).length < L.def - 16; })[0];
      if (!seg || li.test(tria.cita)) propia = definicio(tria.cita);
      else { var k = lle.frases.indexOf(seg), dos = k < j ? [seg, tria] : [tria, seg]; propia = definicio(dos[0].cita) + (Math.abs(k - j) === 1 && dos[1].pero ? ', però ' : ' i ') + dos[1].cita; }
      propia = talla(propia, L.def - 1) + '.';
    }
    // En femení, si la paraula canvia, també canvien aquestes.
    var fem = function (s) { return gen !== 'f' ? s : s.replace(/^Jugador /, 'Jugadora ').replace(/^Empleat /, 'Empleada ').replace(/^Expert /, 'Experta ').replace('qui el mogui', 'qui la mogui'); };
    var gira = function (L2) { L2 = L2.filter(Boolean); return L2[n % L2.length]; }, fixa = !!v.word;
    var def1 = v.def1 || (p ? fem(p[6]) : dic ? dic.d : frase ? gira(['Frase per llegir cada matí, amb el primer glop.', 'Veritat que es diu millor amb un cafè a la mà.', 'Paraules triades expressament per a tu.'])
      : gira(["Persona que no s'assembla a ningú més.", "Espècie única: només se'n coneix un exemplar.", "Paraula que s'entén del tot quan et coneixen."]));
    var def2 = v.def2 || (p ? (fixa ? gira([propia, fem(p[7])]) : propia || fem(p[7])) : frase ? gira(["Fa més efecte si te la diu qui t'ha regalat la tassa.", 'Es pot repetir tantes vegades com calgui.'])
      : gira([propia, semblant && fem(semblant[7]), 'Dit amb afecte, vol dir exactament tu.', "Qui tothom voldria tenir a taula."]));

    // Dibuix: n'hi ha sempre un, i al costat hi van les aficions de la persona.
    var drawing = demanat[0] || (p ? p[8] : ''), extres = demanat.slice(1);
    if (!drawing && semblant) drawing = buscaDibuix(word, D)[0] || semblant[8];
    if (!drawing) { var perTret = Object.keys(lle.trets).map(function (t) { var x = D.paraules.filter(function (q) { return q[4].split(' ')[0] === t; })[0]; return D.trets[t].extra || (x && x[8]); }).filter(Boolean); drawing = buscaDibuix(word, D)[0] || perTret[0] || (estructura === 'tendra' ? 'g-deler' : ['g-encis', 'g-llostre', 'g-caliu'][n % 3]); }
    // Si la paraula l'ha triada el client, cada proposta nova canvia el dibuix.
    if (!demanat.length && fixa && n % 3) { var germans = D.paraules.filter(function (q) { return q[8] !== drawing && q[4].split(' ').some(function (t) { return (p ? p[4].split(' ') : Object.keys(lle.trets)).indexOf(t) > -1; }); }); if (germans.length) drawing = germans[(n * 7) % germans.length][8]; }
    if (!v.dibuix) Object.keys(lle.trets).forEach(function (t) {
      var x = D.trets[t].extra;
      if (x && extres.length < 2 && x !== drawing && (' ' + D.trets[t].ja + ' ').indexOf(' ' + drawing + ' ') < 0 && extres.indexOf(x) < 0 && !(p && meus[0] === t && drawing.slice(0, 2) === 'g-' && t !== 'gos' && t !== 'gat')) extres.push(x);
    });
    var potSub = estructura === 'caracter' || estructura === 'ets' || estructura === 'lliure';
    var color = D.colors.indexOf(v.color) > -1 ? v.color : p && D.colors.indexOf(p[9]) > -1 ? p[9] : D.colors[Math.floor(hash(word) * D.colors.length)];
    if (!v.color && fixa && n) color = D.colors[(D.colors.indexOf(color) + n * 2) % D.colors.length];
    var perque = tria || lle.frases.filter(function (f) { return f.cita && f.trets.some(function (t) { return meus.indexOf(t) > -1; }); })[0];
    return {
      structure: estructura, intro: talla(intro, L.intro), word: word, sub: v.sub ? talla(v.sub, L.sub) : potSub && p && p[3] !== 't' ? p[5] : !p && !frase && !dic && semblant && estructura !== 'tendra' ? semblant[5] : '',
      def1: talla(def1, L.def), def2: talla(def2, L.def), drawing: drawing, extres: extres, color: color,
      drawingName: nomDibuixos([drawing].concat(extres), D),
      demanat: lliure ? v.dibuix : '', motiu: perque ? 'Ens has dit que ' + perque.cita + '.' : '', clau: p ? p[0] : word, pistes: pistes + lle.frases.filter(function (f) { return f.cita; }).length, genere: p && p[2] === 'x' ? gen : '',
    };
  }

  /** Prepara les dades de data/proposta.js i data/configurator.json (ho fa la generació de la pàgina). */
  function prepara(P, cfg, colors) {
    var dibuixos = Object.keys(P.dibuixos).map(function (id) { return { id: id, nom: P.dibuixos[id][0], claus: P.dibuixos[id][1].split(' ') }; })
      .concat(cfg.drawings.map(function (d) { return { id: d.id, nom: d.label.toLowerCase(), claus: norm(d.label).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1 && !BUIT.test(w) && w !== 'cara'; }).concat((P.sinonims[d.id] || '').split(' ').filter(Boolean)) }; }));
    var banc = {}; P.paraules.forEach(function (p) { banc[norm(p[0])] = 1; });
    var diccionari = [];
    Object.keys(cfg.lists).forEach(function (k) { cfg.lists[k].words.forEach(function (w) { if (!banc[norm(w.w)]) diccionari.push({ w: w.w, g: w.g, d: w.d, t: k === 'tendres' ? 't' : k === 'insults' ? 'e' : 'c' }); }); });
    return { trets: P.trets, relacions: P.relacions, paraules: P.paraules, dibuixos: dibuixos, diccionari: diccionari, limits: cfg.limits, colors: colors };
  }
  return { proposa: proposa, prepara: prepara, llegeix: llegeix, cita: cita, buscaDibuix: buscaDibuix, nomDibuixos: nomDibuixos, estructura: quina };
});
