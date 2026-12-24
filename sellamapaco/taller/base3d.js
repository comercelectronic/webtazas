// Foto 3D de la taza en blanco por los dos lados: ../web/img/base/{a,b}.webp. Solo hace falta repetirla si cambia la taza.
// Si se toca la cámara, hay que cambiar también `proy` en ../web/assets/pinta.js.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const three = fs.readFileSync(path.join(path.dirname(require.resolve('three')), 'three.module.js'), 'utf8');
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
}
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await b.newPage();
  await pg.evaluate((s) => { window.__three = s; }, three); await pg.evaluate(escena); const D = path.join(__dirname, '../web/img/base'); fs.mkdirSync(D, { recursive: true });
  for (const l of 'ab') fs.writeFileSync(path.join(D, `${l}.webp`), Buffer.from((await pg.evaluate((l) => base('#f7f6f3', l), l)).split(',')[1], 'base64'));
  await b.close();
})();
