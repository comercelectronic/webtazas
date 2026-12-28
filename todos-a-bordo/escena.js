// Tot el que es veu en 3D: bitxos, barques, moll, illa i càmera.
import * as T from './vendor/three.module.min.js';
import { VALOR, COMODI } from './logica.js';

export const FILA = 1.15; // fondària de cada fila de l'illa: cap bitxo no tapa la lletra del de darrere
export const PAS = .86; // distància entre seients de la barca

export const COLORS = [
  { nom: 'rojo', hex: '#ee3529', clar: '#ffb09a' },
  { nom: 'amarillo', hex: '#ffc20f', clar: '#fff0a8' },
  { nom: 'azul', hex: '#2a78ff', clar: '#a8ceff' },
  { nom: 'verde', hex: '#25a944', clar: '#b4ec9c' },
  { nom: 'lila', hex: '#8f49e6', clar: '#d9b8ff' },
  { nom: 'naranja', hex: '#ff7b12', clar: '#ffd3a1' },
  { nom: 'rosa', hex: '#ff7dbb', clar: '#ffd6ea' },
  { nom: 'negro', hex: '#363845', clar: '#9aa0b8' },
];

const llenc = (w, h, fn) => {
  const k = document.createElement('canvas'); k.width = w; k.height = h; fn(k.getContext('2d'));
  const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
};

export const MONS = [
  { nom: 'Playa', mar: '#10aabe', ona: '#35c4d1', sorra: '#ffe5aa', clot: '#f8d58c', vora: '#ffdf9b', baix: '#e9bd6d', escuma: '#c9f4f2', fulla: '#1f9c4a', fulla2: '#46c25c', sol: '#fff3dd', llum: 2.3, amb: .62 },
  { nom: 'Atardecer', mar: '#d9607f', ona: '#ee8896', sorra: '#ffdc9e', clot: '#f6bd78', vora: '#ffcf88', baix: '#d98a58', escuma: '#ffd3c4', fulla: '#3f7a4e', fulla2: '#6ca052', sol: '#ffd3a0', llum: 2.4, amb: .58 },
  { nom: 'Nieve', mar: '#3f86d1', ona: '#6aa8e6', sorra: '#e6effb', clot: '#c5d8f0', vora: '#f3f8ff', baix: '#a9c3e2', escuma: '#dff0ff', fulla: '#2f8f83', fulla2: '#79c9b8', sol: '#f3f6ff', llum: 2.1, amb: .62 },
  { nom: 'Noche', mar: '#20307a', ona: '#3a4c9f', sorra: '#cdbcf2', clot: '#aa97dc', vora: '#c2b0ec', baix: '#7f6cb8', escuma: '#7f93dd', fulla: '#22806e', fulla2: '#3fa68a', sol: '#d8dcff', llum: 1.9, amb: .55 },
];
let ara_ = MONS[0];
export function posaMon(i) {
  const m = ara_ = MONS[i % MONS.length];
  mat.mar.map = m.onades; mat.sorra.color.set(m.vora); mat.sorraMolla.color.set(m.baix); mat.escuma.color.set(m.escuma);
  mat.fulla.color.set(m.fulla); mat.fulla2.color.set(m.fulla2); sol.color.set(m.sol); sol.intensity = m.llum;
  escena.environmentIntensity = m.amb; escena.background.set(m.mar);
}
let render, escena, cam, sol;
const g = {}, mat = {}, casc = [], coberta = [];
export const mon = new T.Group();
export const casa = new T.Group();

const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .5, ...o });
const caixa = (w, h, d, r) => { // capsa de cantons rodons, amb la cara de dalt a y = h
  const s = new T.Shape(), x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const b = Math.min(.05, h / 3);
  const e = new T.ExtrudeGeometry(s, { depth: h - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 8 });
  e.rotateX(-Math.PI / 2); e.translate(0, b, 0);
  return e;
};
const malla = (geo, m, ombra = true) => { const x = new T.Mesh(geo, m); x.castShadow = ombra; x.receiveShadow = true; return x; };

export function munta(canvas) {
  render = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  render.shadowMap.enabled = true;
  render.shadowMap.type = T.PCFSoftShadowMap;
  escena = new T.Scene();
  escena.background = new T.Color('#10aabe');
  cam = new T.PerspectiveCamera(28, 1, .5, 120);

  // Reflexos d'estudi: dues finestres sobre una sala clara.
  const sala = new T.Scene();
  sala.background = new T.Color(.42, .45, .52);
  const llum = (x, y, z, w, h, k) => { const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); sala.add(p); };
  llum(-4, 6, -3, 4, 4, 9); llum(5, 5, 1, 2, 5, 4);
  const pm = new T.PMREMGenerator(render);
  escena.environment = pm.fromScene(sala, .03).texture;
  escena.environmentIntensity = .62;

  sol = new T.DirectionalLight('#fff3dd', 2.3);
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 5; sol.shadow.bias = -.0006; sol.shadow.normalBias = .02;
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 11, bottom: -11, near: 1, far: 40 });
  escena.add(sol, sol.target);

  // Mar.
  const onades = (m) => { const o = llenc(256, 256, (c) => {
    c.fillStyle = m.mar; c.fillRect(0, 0, 256, 256);
    c.strokeStyle = m.ona; c.lineWidth = 9; c.lineCap = 'round';
    for (const [x, y] of [[20, 50], [148, 114], [20, 178], [148, 242]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y - 24, x + 44, y); c.quadraticCurveTo(x + 66, y - 24, x + 88, y); c.stroke(); }
  }); o.wrapS = o.wrapT = T.RepeatWrapping; o.repeat.set(26, 26); return o; };
  MONS.forEach((m) => { m.onades = onades(m); });
  mat.mar = std('#fff', { map: MONS[0].onades, roughness: .5 });
  const mar = malla(new T.PlaneGeometry(80, 80), mat.mar, false);
  mar.rotation.x = -Math.PI / 2; mar.position.y = -.34;
  escena.add(mar, mon, casa);

  mat.pell = std('#fff', { vertexColors: true, roughness: .38 });
  mat.fusta = std('#d79350', { roughness: .7 });
  mat.fusta2 = std('#c47f3e', { roughness: .8 });
  mat.fustaFosca = std('#96592a', { roughness: .8 });
  mat.vela = std('#fffaf0', { roughness: .6 });
  mat.sorra = std('#ffdf9b', { roughness: .95 });
  mat.sorraMolla = std('#e9bd6d', { roughness: .95 });
  mat.escuma = std('#c9f4f2', { roughness: .8 });
  mat.fulla = std('#1f9c4a', { roughness: .6, side: T.DoubleSide });
  mat.fulla2 = std('#46c25c', { roughness: .6, side: T.DoubleSide });
  mat.roca = std('#9c7f6c', { roughness: .95 });
  mat.fosc = std('#3a2a2a', { roughness: 1 });
  for (let c = 0; c < COLORS.length; c++) {
    g['a' + c] = cria(c, true); g['d' + c] = cria(c, false);
    casc.push(std(COLORS[c].hex, { roughness: .35 }));
    coberta.push(std(new T.Color(COLORS[c].hex).lerp(new T.Color('#fff'), .55), { roughness: .7 }));
  }
  const lletres = Object.keys(VALOR), N = 128;
  const atles = llenc(8 * N, 4 * N, (c) => {
    c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 8 * N, 4 * N); c.fillStyle = '#07384c'; c.textBaseline = 'alphabetic';
    lletres.forEach((l, i) => {
      const x = (i % 8) * N, y = (i >> 3) * N;
      if (l === COMODI) { // estrella
        c.fillStyle = '#ffc21a'; c.fillRect(x, y, N, N); c.fillStyle = '#07384c'; c.beginPath();
        for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 22 : 52; c.lineTo(x + 64 + Math.cos(a) * r, y + 68 + Math.sin(a) * r); }
        c.fill(); return;
      }
      c.textAlign = 'center'; c.font = '900 108px Grandstander, sans-serif'; c.fillText(l.toUpperCase(), x + (VALOR[l] > 9 ? 52 : 56), y + 102);
      c.textAlign = 'right'; c.font = '800 38px Grandstander, sans-serif'; c.fillText(VALOR[l], x + N - 5, y + N - 6);
    });
  });
  mat.lletra = new T.MeshBasicMaterial({ map: atles });
  mat.lletraDorm = new T.MeshBasicMaterial({ map: atles, color: '#c3c7d2' });
  lletres.forEach((l, i) => {
    const p = new T.PlaneGeometry(.5, .5), uv = p.attributes.uv;
    for (let k = 0; k < 4; k++) uv.setXY(k, ((i % 8) + .02 + uv.getX(k) * .96) / 8, 1 - ((i >> 3) + 1 - (.02 + uv.getY(k) * .96)) / 4);
    g['l' + l] = p;
  });
  const f = new T.Shape(), a = .29, q = .1;
  f.moveTo(-a + q, -a); f.lineTo(a - q, -a); f.quadraticCurveTo(a, -a, a, -a + q); f.lineTo(a, a - q); f.quadraticCurveTo(a, a, a - q, a); f.lineTo(-a + q, a); f.quadraticCurveTo(-a, a, -a, a - q); f.lineTo(-a, -a + q); f.quadraticCurveTo(-a, -a, -a + q, -a);
  g.retol = new T.ExtrudeGeometry(f, { depth: .05, bevelEnabled: false, curveSegments: 5 });
  mat.retol = new T.MeshBasicMaterial({ color: '#fffaf0' }); mat.retolDorm = new T.MeshBasicMaterial({ color: '#c3c7d2' });
  g.ou = ou();
  for (const n of [5, 6, 7]) { const l = (7 - n) * PAS; g['casc' + n] = nau(7.3 - l, 1.24, .34); g['vora' + n] = nau(7.45 - l, 1.4, .1); g['cob' + n] = nau(6.95 - l, .95, .04); }
  g.seient = new T.CylinderGeometry(.38, .38, .02, 28);
  g.premi = new T.CircleGeometry(.4, 28); g.premi.rotateX(-Math.PI / 2);
  g.fulla = new T.SphereGeometry(.3, 12, 8); g.fulla.scale(1, .16, .4); g.fulla.translate(.27, 0, 0);
  g.tronc = new T.CylinderGeometry(.06, .1, .62, 10);
  g.posta = caixa(.5, .1, 1.24, .03);
  g.pal = new T.CylinderGeometry(.09, .09, .55, 12);
  g.marca = new T.RingGeometry(.36, .45, 36); g.marca.rotateX(-Math.PI / 2);
  mat.marca = new T.MeshBasicMaterial({ color: '#fffdf2' });
}

// ---------- bitxos ----------
// Cada bitxo és una sola malla amb els colors als vèrtexs: una crida de dibuix per cap.
function ajunta(parts) {
  const pos = [], nor = [], col = [];
  for (const [geo, color] of parts) {
    const n = geo.index ? geo.toNonIndexed() : geo, c = new T.Color(color);
    pos.push(...n.attributes.position.array); nor.push(...n.attributes.normal.array);
    for (let i = 0; i < n.attributes.position.count; i++) col.push(c.r, c.g, c.b);
  }
  const r = new T.BufferGeometry();
  r.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  r.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  r.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  return r;
}
const bola = (r, x, y, z, sx = 1, sy = 1, sz = 1, n = 16) => { const s = new T.SphereGeometry(r, n, Math.ceil(n * .75)); s.scale(sx, sy, sz); s.translate(x, y, z); return s; };
const con = (r, h, x, y, z, rz = 0, rx = 0) => { const s = new T.ConeGeometry(r, h, 14); s.translate(0, h / 2, 0); s.rotateX(rx); s.rotateZ(rz); s.translate(x, y, z); return s; };

function cria(c, despert) {
  const apaga = (h) => (despert ? h : '#' + new T.Color(h).lerp(new T.Color('#7d7a8c'), .36).getHexString());
  const pell = apaga(COLORS[c].hex), clar = apaga(COLORS[c].clar), blanc = '#ffffff', nina = '#1c1626';
  const perfil = [[0, 0], [.27, 0], [.345, .06], [.37, .2], [.355, .36], [.3, .52], [.2, .635], [.09, .685], [0, .695]].map(([x, y]) => new T.Vector2(x, y));
  const cos = new T.LatheGeometry(new T.SplineCurve(perfil).getPoints(18), 26);
  const p = [[cos, pell], [bola(.24, 0, .2, .18, 1, .82, .82), clar], [bola(.1, -.15, .03, .27, 1, .55, 1.2, 10), pell], [bola(.1, .15, .03, .27, 1, .55, 1.2, 10), pell]];
  // El tret de cada color: així també es distingeixen per la forma.
  if (c === 0) p.push([con(.085, .26, -.18, .56, 0, .5), '#fff0cf'], [con(.085, .26, .18, .56, 0, -.5), '#fff0cf']);
  if (c === 1) for (const s of [-1, 1]) p.push([bola(.15, s * .25, .64, -.02, 1, 1, .6), pell], [bola(.09, s * .25, .65, .05, 1, 1, .5, 10), clar]);
  if (c === 2) { const t = new T.CylinderGeometry(.025, .03, .26, 8); t.translate(0, .8, 0); p.push([t, pell], [bola(.1, 0, .96, 0), '#ffe14a']); }
  if (c === 3) for (const [z, y, h] of [[.12, .62, .2], [-.05, .64, .28], [-.22, .5, .24]]) p.push([con(.1, h, 0, y, z, 0, z < 0 ? -.45 : .1), clar]);
  if (c === 4) for (const s of [-1, 0, 1]) p.push([bola(.07, s * .15, .72 - Math.abs(s) * .06, -.04, .7, 1.7, .7, 10), clar]);
  if (c === 5) for (const s of [-1, 1]) p.push([con(.14, .27, s * .21, .52, -.02, -s * .28), pell], [con(.08, .17, s * .215, .55, .07, -s * .28), clar]);
  if (c === 6) for (const s of [-1, 1]) p.push([bola(.1, s * .13, .86, -.03, .85, 2.5, .6), pell], [bola(.06, s * .13, .87, .025, .8, 2.7, .5, 10), clar]);
  if (c === 7) for (const s of [-1, 1]) p.push([bola(.2, s * .42, .4, -.05, 1.15, .8, .28), clar], [con(.07, .15, s * .14, .6, 0, -s * .4), pell]);
  // Ulls: el lila en té un de sol. Els que dormen els tenen tancats.
  const ulls = c === 4 ? [[0, .53, .19, .165]] : [[-.13, .53, .2, .115], [.13, .53, .2, .115]];
  for (const [x, y, z, r] of ulls) {
    if (despert) p.push([bola(r, x, y, z), blanc], [bola(r * .58, x * .93, y + r * .32, z + r * .55, 1, 1, 1, 12), nina], [bola(r * .2, x * .93 + r * .2, y + r * .72, z + r * .95, 1, 1, 1, 8), blanc]);
    else { p.push([bola(r, x, y - .01, z, 1, .9, .8), pell]); const l = new T.TorusGeometry(r * .7, .02, 6, 14, Math.PI); l.rotateZ(Math.PI); l.rotateX(-.45); l.translate(x, y + r * .3, z + r * .72); p.push([l, nina]); }
  }
  if (despert) p.push([bola(.055, 0, .315, .345, 1.25, .8, .7, 10), '#7a1630']);
  return ajunta(p);
}
function ou() {
  const o = new T.SphereGeometry(.36, 24, 18), a = o.attributes.position;
  for (let i = 0; i < a.count; i++) { const y = a.getY(i); a.setY(i, y * (y > 0 ? 1.35 : 1) + .33); }
  o.computeVertexNormals();
  const p = [[o, '#fff6e2']];
  for (const [t, y] of [[.2, .3], [1.3, .5], [2.5, .28], [3.6, .5], [4.6, .3], [5.5, .52], [.7, .66], [2.9, .68], [4.9, .7]]) {
    const r = .36 * Math.sqrt(Math.max(0, 1 - ((y - .33) / (y > .33 ? .486 : .36)) ** 2));
    p.push([bola(.07, Math.cos(t) * r * .93, y, Math.sin(t) * r * .93, 1, 1, 1, 10), '#e39ac0']);
  }
  return ajunta(p);
}
export function bitxo(t) {
  const o = new T.Group();
  o.m = malla(g.ou, mat.pell); o.add(o.m);
  o.retol = new T.Group();
  o.fons = malla(g.retol, mat.retol, false); o.fons.receiveShadow = false; o.lletra = new T.Mesh(g.la, mat.lletra); o.lletra.position.z = .053;
  o.retol.add(o.fons, o.lletra); o.retol.position.set(0, .2, .36); o.retol.rotation.x = -.75; o.add(o.retol);
  o.t = t; o.lliure = 0; const f = Math.random() * 6;
  o.respira = (q) => { const k = o.despert ? Math.sin(q / 330 + f) * .025 : Math.sin(q / 900 + f) * .012; o.m.scale.set(.84 * (1 - k), .84 * (1 + k), .84 * (1 - k)); }; o.m.scale.setScalar(.84);
  pinta(o, true);
  return o;
}
export function pinta(o, despert) {
  o.despert = despert && !o.t.ou;
  o.retol.visible = !o.t.ou && !!o.t.l;
  if (o.t.l) o.lletra.geometry = g['l' + o.t.l];
  o.fons.material = despert ? mat.retol : mat.retolDorm; o.lletra.material = despert ? mat.lletra : mat.lletraDorm;
  o.m.geometry = o.t.ou ? g.ou : g[(despert ? 'a' : 'd') + o.t.c];
}

// ---------- barques, moll i illa ----------
function nau(l, w, h) { // proa a l'esquerra
  const s = new T.Shape(), x = l / 2, y = w / 2;
  s.moveTo(-x, 0); s.bezierCurveTo(-x + .35, -y * .75, -x + .8, -y, -x + 1.25, -y); s.lineTo(x - .25, -y); s.quadraticCurveTo(x, -y, x, -y * .6); s.lineTo(x, y * .6); s.quadraticCurveTo(x, y, x - .25, y); s.lineTo(-x + 1.25, y); s.bezierCurveTo(-x + .8, y, -x + .35, y * .75, -x, 0);
  const b = Math.min(.04, h / 3), e = new T.ExtrudeGeometry(s, { depth: h - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 12 });
  e.rotateX(-Math.PI / 2); e.translate(-.1, b, 0);
  return e;
}
export const llocBarca = (k, n = 7) => new T.Vector3((k - (n - 1) / 2) * PAS + .5, .2, 0);
export const pantalla = (p) => { const v = p.clone().project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; };
const seient = {};
const premiat = (q) => (seient[q] ??= new T.MeshBasicMaterial({ map: llenc(128, 128, (c) => {
  c.fillStyle = q === 'P2' ? '#07384c' : '#ffffff'; c.fillRect(0, 0, 128, 128);
  c.fillStyle = q === 'P2' ? '#ffd23c' : q === 'L3' ? '#c2185b' : '#07384c'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '900 62px Grandstander, sans-serif'; c.fillText('×' + q[1], 64, q === 'P2' ? 48 : 70);
  if (q === 'P2') { c.font = '800 27px Grandstander, sans-serif'; c.fillText('palabra', 64, 90); }
}) }));
export function barca(c, n = 7, premi = []) {
  const o = new T.Group(); o.gronxa = new T.Group(); o.add(o.gronxa);
  const cos = malla(g['casc' + n], casc[c]), vora = malla(g['vora' + n], mat.vela), cob = malla(g['cob' + n], coberta[c], false);
  cos.position.y = -.24; vora.position.y = .06; cob.position.y = .15;
  o.gronxa.add(cos, vora, cob);
  for (let k = 0; k < n; k++) { const s = premi[k] ? new T.Mesh(g.premi, premiat(premi[k])) : malla(g.seient, casc[c], false); s.position.copy(llocBarca(k, n)); s.position.y = premi[k] ? .205 : .19; s.scale.set(.92, 1, .92); o.gronxa.add(s); }
  const cap = malla(g['a' + c], mat.pell); cap.scale.setScalar(.66); cap.position.set(-3.02 + (7 - n) * PAS / 2, .17, 0); o.gronxa.add(cap); // mascaró de proa
  return o;
}
export function marca() { const o = new T.Mesh(g.marca, mat.marca); o.receiveShadow = false; return o; }
export function palmera() {
  const o = new T.Group(), t = malla(g.tronc, mat.fustaFosca); t.position.y = .3; o.add(t);
  for (let i = 0; i < 6; i++) { const f = new T.Group(), m = malla(g.fulla, i % 2 ? mat.fulla : mat.fulla2); m.rotation.z = -.38; f.add(m); f.rotation.y = i * Math.PI / 3 + .3; f.position.y = .66; o.add(f); }
  for (const a of [0, 2.1, 4.2]) { const c = malla(bola(.075, Math.cos(a) * .1, .57, Math.sin(a) * .1, 1, 1, 1, 10), mat.fustaFosca); o.add(c); }
  return o;
}
export function cau(n) {
  const o = new T.Group();
  const r = malla(bola(.47, 0, .06, 0, 1, 1.25, .95, 20), mat.roca), f = malla(bola(.27, 0, .12, -.26, 1, 1.1, 1, 14), mat.fosc, false);
  const cartell = malla(caixa(.56, .08, .5, .1), mat.vela); cartell.position.set(0, .6, .06); cartell.rotation.x = .35;
  o.num = new T.Mesh(new T.PlaneGeometry(.5, .5), new T.MeshBasicMaterial({ transparent: true }));
  o.num.rotation.x = -Math.PI / 2 + .35; o.num.position.set(0, .69, .09);
  o.add(r, f, cartell, o.num);
  o.posa = (k) => { o.num.material.map?.dispose(); o.num.material.map = llenc(96, 96, (c) => { c.fillStyle = '#07384c'; c.font = '900 78px Grandstander, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k, 48, 54); }); o.num.material.needsUpdate = true; };
  o.posa(n);
  return o;
}
export function allibera(o) { o.traverse((x) => { if (x.userData.propi) { x.geometry.dispose(); x.material.map?.dispose(); } }); }
export function tauler(w, n) {
  const o = new T.Group(), h = n * FILA, mig = (n - 1) * FILA / 2;
  [[.95, .06, mat.escuma, -.35, .62], [.62, .16, mat.sorraMolla, -.33, .5], [.36, .3, mat.sorra, -.3, .4]].forEach(([m, a, mt, y, r]) => { const c = malla(caixa(w + m, a, h + m, r), mt); c.position.set(0, y, mig); c.userData.propi = true; o.add(c); });
  const tx = llenc(w * 96, n * 96, (c) => {
    c.fillStyle = ara_.sorra; c.fillRect(0, 0, w * 96, n * 96);
    for (let y = 0; y < n; y++) for (let x = 0; x < w; x++) { c.fillStyle = ara_.clot; c.beginPath(); c.arc(x * 96 + 48, y * 96 + 48, 40, 0, 7); c.fill(); }
  });
  const p = malla(new T.PlaneGeometry(w, h), std('#fff', { map: tx, roughness: .95 }), false);
  p.rotation.x = -Math.PI / 2; p.position.set(0, .006, mig); p.userData.propi = true; o.add(p);
  return o;
}
export function moll(n) {
  const o = new T.Group(), l = n * 1.06 + .34, k = Math.round(l / .53), pas = l / k;
  for (let i = 0; i < k; i++) { const p = malla(g.posta, i % 2 ? mat.fusta : mat.fusta2); p.scale.x = pas / .53; p.position.set(-l / 2 + pas * (i + .5), -.1, 0); o.add(p); }
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const p = malla(g.pal, mat.fustaFosca); p.position.set(x * (l / 2 - .02), -.1, z * .56); o.add(p); }
  for (let i = 0; i < n; i++) { const c = malla(g.seient, mat.fustaFosca, false); c.position.set((i - (n - 1) / 2) * 1.06, .006, 0); o.add(c); }
  return o;
}
export function confeti() {
  const n = 90, m = new T.InstancedMesh(new T.PlaneGeometry(.17, .26), new T.MeshBasicMaterial({ side: T.DoubleSide }), n);
  COLORS.forEach((c, i) => { for (let k = i; k < n; k += COLORS.length) m.setColorAt(k, new T.Color(c.hex)); });
  m.frustumCulled = false;
  const d = Array.from({ length: n }, () => ({ x: (Math.random() - .5) * 2, z: -3 + Math.random() * 1.5, vx: (Math.random() - .5) * 7, vy: 6 + Math.random() * 6, vz: Math.random() * 5, r: Math.random() * 6, s: 3 + Math.random() * 7 }));
  const o = new T.Object3D();
  m.mou = (t) => { d.forEach((p, i) => { o.position.set(p.x + p.vx * t, .6 + p.vy * t - 5.5 * t * t, p.z + p.vz * t); o.rotation.set(p.r + p.s * t, p.r * 2 + t * p.s * .7, p.r); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
  return m;
}
// Posa la càmera perquè els punts càpiguen dins el rectangle lliure de la pantalla (en px).
export function enquadra(punts, r, alt) {
  const W = innerWidth, H = innerHeight;
  render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  render.setSize(W, H, false);
  cam.aspect = W / H; cam.updateProjectionMatrix();
  const dir = new T.Vector3(0, Math.sin(alt), Math.cos(alt));
  const mira = punts.reduce((a, p) => a.add(p), new T.Vector3()).divideScalar(punts.length);
  let d = 20;
  const v = new T.Vector3(), dreta = new T.Vector3(1, 0, 0), amunt = new T.Vector3();
  for (let k = 0; k < 14; k++) {
    cam.position.copy(mira).addScaledVector(dir, d); cam.lookAt(mira); cam.updateMatrixWorld();
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (const p of punts) { v.copy(p).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const ample = 2 * (r.x1 - r.x0) / W, altR = 2 * (r.y1 - r.y0) / H;
    const cx = (r.x0 + r.x1) / W - 1, cy = 1 - (r.y0 + r.y1) / H;
    const mitja = d * Math.tan(cam.fov * Math.PI / 360);
    amunt.setFromMatrixColumn(cam.matrixWorld, 1);
    mira.addScaledVector(dreta, ((x0 + x1) / 2 - cx) * mitja * cam.aspect).addScaledVector(amunt, ((y0 + y1) / 2 - cy) * mitja);
    d *= Math.max((x1 - x0) / ample, (y1 - y0) / altR);
  }
  cam.position.copy(mira).addScaledVector(dir, d); cam.lookAt(mira); cam.updateMatrixWorld();
  sol.target.position.copy(mira).setY(0); sol.position.copy(sol.target.position).add(new T.Vector3(-5, 13, -4.5));
}
const raig = new T.Raycaster(), pla = new T.Plane(new T.Vector3(0, 1, 0), -.34);
export function toca(px, py) { // punt del món, a mitja alçada de bitxo
  raig.setFromCamera(new T.Vector2(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2), cam);
  return raig.ray.intersectPlane(pla, new T.Vector3());
}
export const dibuixaEscena = () => render.render(escena, cam);
export const V = (x, y, z) => new T.Vector3(x, y, z);
