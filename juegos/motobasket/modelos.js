/* Moto Dunk — modelos. Cada figura es una lista de piezas que se funde en una sola malla.
   Pieza: [forma, color, ancho, alto, fondo, x, y, z, giroX, giroY, giroZ].
   Formas: b caja, s esfera, c cilindro (eje y), k cono, t aro (plano xy). Las motos miran hacia +x. */
var MODELOS = (function () {
  'use strict';
  var K = '#1a1c2c', W = '#ffffff', H = Math.PI / 2;
  var GEO = {
    b: new THREE.BoxGeometry(1, 1, 1), s: new THREE.SphereGeometry(.5, 14, 10), c: new THREE.CylinderGeometry(.5, .5, 1, 16),
    k: new THREE.ConeGeometry(.5, 1, 14), t: new THREE.TorusGeometry(.4, .1, 10, 24),
  };
  function build(parts) {
    var pos = [], nor = [], col = [], m = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3(), c = new THREE.Color();
    parts.forEach(function (p) {
      var g = GEO[p[0]].index ? GEO[p[0]].toNonIndexed() : GEO[p[0]];
      m.compose(new THREE.Vector3(p[5] || 0, p[6] || 0, p[7] || 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(p[8] || 0, p[9] || 0, p[10] || 0)), new THREE.Vector3(p[2], p[3], p[4]));
      nm.getNormalMatrix(m); c.set(p[1]).convertSRGBToLinear();
      var P = g.attributes.position, N = g.attributes.normal;
      for (var i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(m); pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z);
        col.push(c.r, c.g, c.b);
      }
    });
    var o = new THREE.BufferGeometry();
    o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    o.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return o;
  }

  var wheel = [['t', K, 1.12, 1.12, 2.4, 0, 0, 0], ['c', '#c9d1de', .2, .3, .2, 0, 0, 0, H]];
  [0, 1, 2].forEach(function (i) { wheel.push(['b', '#c9d1de', .78, .06, .08, 0, 0, 0, 0, 0, i * Math.PI / 3]); });

  function chassis(a, b) {
    return [
      ['b', K, .9, .42, .36, -.02, .72, 0], ['c', '#8d97a8', .34, .44, .34, .02, .62, 0, H], ['c', '#c9d1de', .2, .46, .2, -.25, .78, 0, H],
      ['b', a, .85, .36, .42, .18, 1.06, 0, 0, 0, -.12], ['s', a, .8, .5, .48, .3, 1.14, 0], ['b', K, .8, .15, .4, -.42, 1.16, 0, 0, 0, .12],
      ['b', a, .62, .15, .36, -.95, 1.3, 0, 0, 0, -.32], ['b', b, .2, .17, .37, -1.12, 1.36, 0, 0, 0, -.32],
      ['b', '#8d97a8', .09, .95, .09, .82, .86, .17, 0, 0, .38], ['b', '#8d97a8', .09, .95, .09, .82, .86, -.17, 0, 0, .38],
      ['b', '#8d97a8', .8, .1, .1, -.48, .52, .19, 0, 0, .1], ['b', '#8d97a8', .8, .1, .1, -.48, .52, -.19, 0, 0, .1],
      ['b', a, .62, .1, .3, 1, .98, 0, 0, 0, -.18], ['s', '#fff6c2', .26, .3, .3, .86, 1.2, 0], ['b', b, .2, .42, .34, .72, 1.28, 0, 0, 0, .4],
      ['c', K, .08, .95, .08, .56, 1.5, 0, H], ['c', '#d9dfe8', .16, .85, .16, -.72, .72, .24, 0, 0, 1.3], ['b', b, .4, .1, .44, .2, 1.07, 0, 0, 0, -.12],
    ];
  }
  function body(suit, trim, glove) {
    return [
      ['b', suit, .26, .5, .2, -.12, 1.05, .28, 0, 0, .75], ['b', suit, .26, .5, .2, -.12, 1.05, -.28, 0, 0, .75], ['b', suit, .2, .5, .2, .05, .72, .3], ['b', suit, .2, .5, .2, .05, .72, -.3],
      ['b', K, .36, .16, .2, .12, .47, .3], ['b', K, .36, .16, .2, .12, .47, -.3],
      ['b', suit, .5, .78, .52, -.22, 1.62, 0, 0, 0, -.35], ['b', trim, .52, .18, .54, -.18, 1.72, 0, 0, 0, -.35],
      ['b', suit, .62, .18, .17, .2, 1.7, .34, 0, 0, -.45], ['b', suit, .62, .18, .17, .2, 1.7, -.34, 0, 0, -.45], ['s', glove, .24, .24, .24, .52, 1.54, .36], ['s', glove, .24, .24, .24, .52, 1.54, -.36],
    ];
  }
  var helmet = function (c, v) { return [['s', c, .72, .7, .66, .02, 2.28, 0], ['b', c, .4, .22, .5, .16, 2.08, 0], ['b', v, .16, .24, .52, .3, 2.32, 0], ['b', c, .34, .06, .5, .34, 2.52, 0, 0, 0, .2]]; };
  var eye2 = function (y, x, r) { return [['s', W, r * .7, r, r, x, y, .17], ['s', W, r * .7, r, r, x, y, -.17], ['s', K, r * .4, r * .55, r * .5, x + r * .25, y, .18], ['s', K, r * .4, r * .55, r * .5, x + r * .25, y, -.18]]; };
  var R = function (id, es, en, a, b, suit, head, s) { return { id: id, es: es, en: en, color: a, s: s, parts: chassis(a, b).concat(body(suit, b, K), head) }; };

  var pilotos = [
    R('tu', 'Rayo', 'Bolt', '#ff2e4d', '#ffffff', '#23304f', helmet('#ff2e4d', K).concat([['b', W, .6, .12, .14, -.02, 2.6, 0, 0, 0, .1]]), 0),
    R('abuela', 'Abuela Turbo', 'Turbo Granny', '#ff9ac4', '#fff3d6', '#7a5bb0', [['s', '#f6c9a2', .6, .6, .56, .04, 2.24, 0], ['s', '#d5d9e2', .7, .5, .66, -.08, 2.42, 0], ['s', '#d5d9e2', .34, .34, .34, -.22, 2.74, 0], ['t', K, .32, .32, .4, .32, 2.28, .15, 0, H], ['t', K, .32, .32, .4, .32, 2.28, -.15, 0, H], ['s', '#f0a882', .14, .12, .12, .36, 2.16, 0], ['b', '#fff3d6', .5, .1, .9, -.55, 1.9, 0, 0, 0, .7]], .08),
    R('gallina', 'Gallina Loca', 'Mad Hen', '#ffc21a', '#ff2e4d', '#ffffff', [['s', W, .66, .72, .6, 0, 2.28, 0], ['k', '#ff9a1a', .28, .4, .26, .46, 2.24, 0, 0, 0, -H], ['s', '#ff2e4d', .18, .26, .1, .32, 2.02, 0], ['s', '#ff2e4d', .26, .28, .12, .14, 2.68, 0], ['s', '#ff2e4d', .26, .3, .12, -.06, 2.7, 0], ['s', '#ff2e4d', .22, .24, .12, -.24, 2.6, 0], ['k', W, .4, .7, .2, -.75, 1.6, 0, 0, 0, .9]].concat(eye2(2.4, .24, .22)), .26),
    R('tiburon', 'Tiburcio', 'Sharkey', '#1596d1', '#e9f4fb', '#4d7690', [['s', '#4d7690', .95, .66, .62, .08, 2.26, 0], ['s', '#e9f4fb', .7, .36, .5, .18, 2.1, 0], ['k', '#4d7690', .4, .55, .1, -.12, 2.72, 0, 0, 0, .4], ['b', '#8f1524', .3, .07, .44, .4, 2.12, 0], ['k', W, .09, .13, .07, .5, 2.14, .1, Math.PI], ['k', W, .09, .13, .07, .5, 2.14, -.1, Math.PI], ['k', W, .09, .13, .07, .44, 2.14, .2, Math.PI], ['k', W, .09, .13, .07, .44, 2.14, -.2, Math.PI], ['k', '#4d7690', .36, .5, .1, -.62, 1.85, 0, 0, 0, .9]].concat(eye2(2.4, .34, .18)), .44),
    R('hueso', 'Don Hueso', 'Mr Bones', '#23252f', '#ff7a1a', '#23252f', [['s', '#f4efe2', .66, .66, .6, .02, 2.32, 0], ['b', '#f4efe2', .32, .24, .4, .16, 2.02, 0], ['s', K, .18, .22, .2, .3, 2.34, .15], ['s', K, .18, .22, .2, .3, 2.34, -.15], ['s', '#ff7a1a', .1, .1, .1, .36, 2.34, .15], ['s', '#ff7a1a', .1, .1, .1, .36, 2.34, -.15], ['b', K, .04, .18, .03, .33, 2.02, 0], ['b', K, .04, .18, .03, .33, 2.02, .11], ['b', K, .04, .18, .03, .33, 2.02, -.11], ['b', '#f4efe2', .06, .1, .5, .06, 1.7, 0, 0, 0, -.35], ['b', '#f4efe2', .06, .1, .5, .02, 1.52, 0, 0, 0, -.35]], .62),
    R('robo', 'Robo-T', 'Robo-T', '#c9d1de', '#19d3a2', '#8d97a8', [['b', '#c9d1de', .62, .56, .62, 0, 2.3, 0], ['b', K, .1, .24, .52, .3, 2.34, 0], ['b', '#19d3a2', .06, .1, .42, .35, 2.34, 0], ['c', '#8d97a8', .06, .32, .06, 0, 2.7, 0], ['s', '#ff2e4d', .16, .16, .16, 0, 2.88, 0], ['c', '#19d3a2', .22, .72, .22, 0, 2.3, 0, H]], .8),
    R('alien', 'Zorg', 'Zorg', '#8be32f', '#ff3fb4', '#ff3fb4', [['s', '#8be32f', .8, .82, .8, 0, 2.4, 0], ['s', '#8be32f', .46, .36, .4, .14, 2.08, 0], ['s', K, .2, .34, .26, .32, 2.38, .18, .5], ['s', K, .2, .34, .26, .32, 2.38, -.18, -.5], ['s', W, .07, .09, .08, .4, 2.46, .16], ['s', W, .07, .09, .08, .4, 2.46, -.2], ['c', '#8be32f', .05, .4, .05, -.05, 2.9, .16, .3], ['c', '#8be32f', .05, .4, .05, -.05, 2.9, -.16, -.3], ['s', '#ff3fb4', .15, .15, .15, -.05, 3.1, .22], ['s', '#ff3fb4', .15, .15, .15, -.05, 3.1, -.22]], .97),
  ];
  return { build: build, wheel: wheel, pilotos: pilotos };
})();
