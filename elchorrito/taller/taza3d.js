// Renderiza en 3D: 1) la taza en blanco en cada color, por los dos lados; 2) cada diseño envuelto
// en esa taza (PNG con transparencia que se multiplica encima); 3) la foto de portada; 4) imágenes para compartir.
// Uso: node taza3d.js [slug,slug | base]   (necesita three y playwright: ver LEEME.md)
const fs = require('fs'), path = require('path');
const { abrir, svgTaza } = require('./render');
const L = require('./disenos'), site = require('../datos/sitio.json');
const IMG = path.join(__dirname, '../web/img'); const soloBase = process.argv[2] === 'base', only = process.argv[2] && process.argv[2].split(',');
// PARTE=1/4 reparte el trabajo entre varios procesos (la 1 hace también las tazas en blanco y la portada).
const [parte, partes] = (process.env.PARTE || '1/1').split('/').map(Number);
const three = fs.readFileSync(path.join(path.dirname(require.resolve('three')), 'three.module.js'), 'utf8');
const save = (f, d) => { fs.mkdirSync(path.dirname(path.join(IMG, f)), { recursive: true }); fs.writeFileSync(path.join(IMG, f), Buffer.from(d.split(',')[1], 'base64')); };
const HERO = ['hasta-los-huevos', 'croquetas', 'lo-he-hecho-queriendo', 'chocolate-de-mis-churros', 'me-abduce-el-sofa', 'no-me-da-la-vida', 'san-cafe'];

async function escena() {
  const T = await import(URL.createObjectURL(new Blob([window.__three], { type: 'text/javascript' })));
  const W = 1000, rn = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  rn.shadowMap.enabled = true; rn.shadowMap.type = T.PCFSoftShadowMap; rn.toneMapping = T.NoToneMapping;
  // Entorno de estudio: paredes claras y dos ventanas de luz.
  const env = new T.Scene(); env.background = new T.Color(0.62, 0.62, 0.62);
  const panel = (x, y, z, w, h, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(-7, 4, 5, 2.4, 7, 5); panel(7, 3, 2, 1.2, 6, 2.6); panel(0, 9, 0, 8, 8, 1.7); panel(0, -8, 0, 14, 14, 0.42);
  const envT = new T.PMREMGenerator(rn).fromScene(env, 0.02).texture;
  const mat = (col, o = {}) => new T.MeshPhysicalMaterial({ color: col, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.12, envMapIntensity: 0.95, specularIntensity: 0.5, ...o });
  const R = 4.1, H = 9.5, v = (x, y) => new T.Vector2(x, y);
  // El estampado mide 200 × 90 mm sobre una circunferencia de 2πR.
  const ANG = 20 / R, PH = 9.0;
  function taza(hex, tex, solo) {
    const G = new T.Group(), white = mat('#f7f6f3'), col = mat(hex);
    if (!solo) {
      const out = [v(0, 0.12), v(3.2, 0.12), v(3.35, 0), v(3.75, 0), v(3.95, 0.08), v(4.05, 0.22), v(R, 0.45), v(R, H - 0.12)];
      G.add(new T.Mesh(new T.LatheGeometry(out, 128), white));
      const lip = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; lip.push(v(3.92 + Math.cos(a) * 0.18, H - 0.12 + Math.sin(a) * 0.18)); }
      G.add(new T.Mesh(new T.LatheGeometry([...lip, v(3.72, 1.1), v(3.3, 0.55), v(0, 0.5)], 128), Object.assign(col.clone(), { side: T.DoubleSide })));
      const cur = new T.CatmullRomCurve3([[3.7, 8.0], [5.0, 8.15], [6.35, 7.7], [7.0, 6.3], [6.95, 4.5], [6.2, 2.9], [5.0, 2.1], [3.7, 1.75]].map(([x, y]) => new T.Vector3(x, y, 0)));
      const pts = cur.getSpacedPoints(90), n = 28, pos = [], idx = [];
      pts.forEach((q, i) => { const tg = cur.getTangentAt(i / 90), nx = -tg.y, ny = tg.x, fl = 1 + 0.45 * Math.pow(Math.abs(i / 45 - 1), 8); for (let j = 0; j < n; j++) { const a = j / n * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), A = 0.42 * fl * Math.sign(ca) * Math.pow(Math.abs(ca), 0.8), B = 0.72 * fl * Math.sign(sa) * Math.pow(Math.abs(sa), 0.8); pos.push(q.x + nx * A, q.y + ny * A, B); if (i < 90) { const k = i * n + j, k2 = i * n + (j + 1) % n; idx.push(k, k + n, k2, k2, k + n, k2 + n); } } });
      const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); hg.setIndex(idx); hg.computeVertexNormals();
      G.add(new T.Mesh(hg, Object.assign(col.clone(), { side: T.DoubleSide })));
    }
    if (tex) { // cilindro parcial centrado en el lado opuesto al asa (asa en +x)
      const cg = new T.CylinderGeometry(R + 0.012, R + 0.012, PH, 160, 1, true, -Math.PI / 2 - ANG / 2, ANG);
      const m = new T.Mesh(cg, solo ? new T.MeshBasicMaterial({ map: tex, transparent: true }) : mat('#ffffff', { map: tex, transparent: true, clearcoat: 0.18, roughness: 0.6, specularIntensity: 0.25 })); m.position.y = H / 2 + 0.02; G.add(m);
    }
    G.traverse((o) => { if (o.isMesh) { o.castShadow = !solo; o.receiveShadow = !solo; } }); return G;
  }
  const luces = (s) => { s.environment = envT; const d = new T.DirectionalLight('#fff', 1.15); d.position.set(-7, 30, 13); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, far: 90 }); d.shadow.radius = 9; d.shadow.bias = -0.0008; d.shadow.normalBias = 0.05; s.add(d, d.target); };
  // Lado «a»: centro del motivo delantero; lado «b»: el trasero. El asa queda a la derecha / izquierda.
  const giro = 5.5 / R; // 55 mm del centro del estampado
  const cam = new T.PerspectiveCamera(17, 1, 1, 200);
  const cargar = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const x = new T.CanvasTexture(i); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 16; ok(x); }; i.onerror = no; i.src = url; });
  const foto = (s, w, h, q = 0.9) => { rn.setPixelRatio(1); rn.setSize(w * 2, h * 2, false); rn.render(s, cam); const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(rn.domElement, 0, 0, w, h); return c; };
  const suelo = (s) => { const f = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ opacity: 0.26 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; s.add(f); };
  function girar(G, lado) { G.rotation.y = lado === 'a' ? window.__giroA : window.__giroB; }
  // three: u=0 empieza en thetaStart; el centro del estampado mira a -x. Motivo delantero en -giro/+giro.
  // Dirección del motivo (ángulo desde +z hacia +x): -π/2 ± giro ⇒ se gira para que mire a +z.
  window.__giroA = Math.PI / 2 - giro; window.__giroB = Math.PI / 2 + giro;
  const uno = (G, lado) => { const s = new T.Scene(); luces(s); const dx = lado === 'a' ? -1.05 : 1.05; girar(G, lado); G.position.x = dx; s.add(G); return s; };
  const camara = () => { cam.aspect = 1; cam.fov = 17; cam.position.set(0, 13.6, 43); cam.lookAt(0, 4.45, 0); cam.updateProjectionMatrix(); };
  window.base = (hex, lado) => { camara(); const s = uno(taza(hex), lado); suelo(s); const c = foto(s, W, W), x = c.getContext('2d'), g = x.createLinearGradient(lado === 'a' ? 850 : 930, 0, 995, 0); g.addColorStop(0, 'transparent'); g.addColorStop(1, '#000'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(850, 665, 150, 335); return c.toDataURL('image/webp', 0.9); }; // la sombra se funde antes del borde
  window.capa = async (url, lado) => { camara(); const s = uno(taza('#fff', await cargar(url), true), lado); const c = foto(s, W, W); return c.toDataURL('image/webp', 0.88); };
  window.social = async (url, hex, fondo) => { cam.aspect = 1200 / 630; cam.fov = 16.5; cam.position.set(0, 15, 52); cam.lookAt(0, 4.7, 0); cam.updateProjectionMatrix(); const s = new T.Scene(); luces(s); suelo(s); const x = await cargar(url); const A = taza(hex, x), B = taza(hex, x); A.rotation.y = window.__giroA; A.position.x = -8.5; B.rotation.y = window.__giroB; B.position.x = 8.5; s.add(A, B); const c = foto(s, 1200, 630), k = document.createElement('canvas'); k.width = 1200; k.height = 630; const q = k.getContext('2d'); q.fillStyle = fondo; q.fillRect(0, 0, 1200, 630); q.drawImage(c, 0, 0); return k.toDataURL('image/jpeg', 0.86); };
  window.portada = async (items, w, h) => { cam.aspect = w / h; cam.fov = 24.5; cam.position.set(1, 21, 78); cam.lookAt(2.2, 14, 0); cam.updateProjectionMatrix(); const s = new T.Scene(); luces(s); suelo(s);
    const P = [[-11.5, 0, 0, 0.1], [0, 0, 1.5, -0.08], [11.5, 0, 0, 0.12], [-5.8, H + 0.02, 0.4, -0.12], [5.9, H + 0.02, 0.4, 0.1], [0.2, 2 * H + 0.04, 0.4, 0.05]];
    for (let i = 0; i < items.length; i++) { const G = taza(items[i][1], await cargar(items[i][0])); G.position.set(P[i][0], P[i][1], P[i][2]); G.rotation.y = window.__giroA + P[i][3]; s.add(G); }
    return foto(s, w, h).toDataURL('image/webp', 0.9); };
}
(async () => {
  const { b, pg } = await abrir({ width: 2000, height: 900 });
  await pg.evaluate((s) => { window.__three = s; }, three); await pg.evaluate(escena);
  const col = Object.fromEntries(site.colores.map((c) => [c.id, c.hex]));
  // El lienzo se captura con transparencia: el blanco de la taza no se imprime.
  const arte = async (d) => { await pg.evaluate((h) => { document.body.style.background = 'transparent'; document.body.innerHTML = h; ajustar(); }, svgTaza(d).replace('style="background:#fff"', '')); return 'data:image/png;base64,' + (await pg.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: 2000, height: 900 } })).toString('base64'); };
  if (soloBase || (!only && parte === 1)) for (const c of site.colores) for (const l of 'ab') save(`base/${c.id}-${l}.webp`, await pg.evaluate(([h, l]) => base(h, l), [c.hex, l]));
  const cat = Object.fromEntries(site.categorias.map((c) => [c.id, c])), T = JSON.parse(fs.readFileSync(path.join(__dirname, '../datos/tazas.json')));
  for (const d of L.filter((d, i) => only ? only.includes(d.slug) : i % partes === parte - 1)) { const u = await arte(d); for (const l of 'ab') save(`tazas/${d.slug}-${l}.webp`, await pg.evaluate(([u, l]) => capa(u, l), [u, l])); const m = T.find((x) => x.slug === d.slug); save(`social/${d.slug}.jpg`, await pg.evaluate((a) => social(...a), [u, col[d.color], cat[m.cat].fondo])); }
  if (!only && parte === 1) { const it = []; for (const s of HERO.slice(0, 6)) { const d = L.find((x) => x.slug === s); it.push([await arte(d), col[d.color]]); }
  save('portada.webp', await pg.evaluate((i) => portada(i, 1500, 1300), it)); }
  await b.close();
})();
