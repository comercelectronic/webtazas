// Taza 3D interactiva con el perro asomando. Se compila con `npm run 3d` a web/assets/taza.js (lleva three.js dentro).
import * as T from 'three';
const R = 4.1, H = 9.5, ANG = 20 / R, PH = 9, GIRO = 5.5 / R, FRENTE = Math.PI / 2 - GIRO, DETRAS = Math.PI / 2 + GIRO, v = (x, y) => new T.Vector2(x, y);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Muelle amortiguado: valor, velocidad y destino.
const muelle = (x, k = 60, c = 11) => ({ x, v: 0, a: x, k, c, paso(dt) { this.v += ((this.a - this.x) * this.k - this.v * this.c) * dt; this.x += this.v * dt; } });

window.Taza3D = function (lienzo, { sitio }) {
  const rn = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
  rn.toneMapping = T.NoToneMapping; rn.localClippingEnabled = true; rn.shadowMap.enabled = true; rn.shadowMap.type = T.PCFSoftShadowMap;
  // Entorno de estudio: paredes claras y dos ventanas de luz (la cámara mira desde arriba: lo que refleja la pared de la taza queda por debajo del horizonte).
  const env = new T.Scene(); env.background = new T.Color(.3, .3, .31);
  const panel = (x, y, z, w, h, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(-7, 4, 5, 3.4, 8, 4.6); panel(-6.6, -1.6, 3.6, 1.1, 5, 3.4); panel(7.2, -.5, 1.7, .5, 6, 10); panel(0, 9, 0, 7, 7, 1.5); panel(0, -8, 0, 14, 14, .55); panel(0, 2, -9, 12, 5, 1);
  const s = new T.Scene(); s.environment = new T.PMREMGenerator(rn).fromScene(env, .02).texture;
  const mat = (o) => new T.MeshPhysicalMaterial({ roughness: .3, clearcoat: .85, clearcoatRoughness: .05, envMapIntensity: .92, specularIntensity: .5, ...o });
  const G = new T.Group(), M = new T.Group(), blanco = mat({ color: '#f7f6f3', side: T.DoubleSide }); // G: todo; M: lo que gira
  const luz = new T.DirectionalLight('#fff', 1.05); luz.castShadow = true; luz.shadow.mapSize.set(1024, 1024); Object.assign(luz.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, far: 90 }); luz.shadow.radius = 7; luz.shadow.bias = -.0008; luz.shadow.normalBias = .05; s.add(luz, luz.target);
  const pared = [v(0, .12), v(3.2, .12), v(3.35, 0), v(3.75, 0), v(3.95, .08), v(4.05, .22), v(R, .45), v(R, H - .12)], labio = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; labio.push(v(3.92 + Math.cos(a) * .18, H - .12 + Math.sin(a) * .18)); }
  M.add(new T.Mesh(new T.LatheGeometry(pared, 96), blanco), new T.Mesh(new T.LatheGeometry([...labio, v(3.72, 1.1), v(3.3, .55), v(0, .5)], 96), blanco));
  const cur = new T.CatmullRomCurve3([[3.7, 8], [5, 8.15], [6.35, 7.7], [7, 6.3], [6.95, 4.5], [6.2, 2.9], [5, 2.1], [3.7, 1.75]].map(([x, y]) => new T.Vector3(x, y, 0))), pts = cur.getSpacedPoints(70), n = 24, pos = [], idx = [];
  pts.forEach((q, i) => { const g = cur.getTangentAt(i / 70), fl = 1 + .45 * Math.abs(i / 35 - 1) ** 8; for (let j = 0; j < n; j++) { const a = j / n * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), A = .42 * fl * Math.sign(ca) * Math.abs(ca) ** .8, B = .72 * fl * Math.sign(sa) * Math.abs(sa) ** .8; pos.push(q.x - g.y * A, q.y + g.x * A, B); if (i < 70) { const k = i * n + j, l = i * n + (j + 1) % n; idx.push(k, k + n, l, l, k + n, l + n); } } });
  const asa = new T.BufferGeometry(); asa.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); asa.setIndex(idx); asa.computeVertexNormals(); M.add(new T.Mesh(asa, blanco)); M.children.forEach((m) => { m.castShadow = m.receiveShadow = true; });
  // Estampado: un solo lienzo de 200 × 90 mm con las dos caras
  const plano = document.createElement('canvas'); plano.width = 2000; plano.height = 900; const px = plano.getContext('2d'), tx = new T.CanvasTexture(plano); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
  const tinta = new T.Mesh(new T.CylinderGeometry(R + .014, R + .014, PH, 128, 1, true, -Math.PI / 2 - ANG / 2, ANG), mat({ map: tx, transparent: true, envMapIntensity: .75, clearcoat: .6 })); tinta.position.y = H - .13 - PH / 2; tinta.renderOrder = 1; M.add(tinta);
  // El perro: una pegatina que mira siempre de frente, recortada por el fondo de la taza
  const corte = new T.Plane(new T.Vector3(0, 1, 0), 0), pm = new T.MeshBasicMaterial({ transparent: true, alphaTest: .4, side: T.DoubleSide, clippingPlanes: [corte], clipShadows: true, toneMapped: false }), perro = new T.Mesh(new T.PlaneGeometry(1, 1), pm); perro.visible = false; perro.castShadow = true; perro.renderOrder = 2;
  const suelo = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ opacity: .24 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true;
  G.add(M, perro, suelo); s.add(G);
  const cam = new T.PerspectiveCamera(17, 1, 1, 300), mira = new T.Vector3(0, 4.45, 0); cam.position.set(0, 13.6, 43); cam.lookAt(mira); const dist = cam.position.distanceTo(mira);

  const gx = muelle(0, 34, 10), gy = muelle(0, 34, 10), ge = muelle(1, 34, 10), rot = muelle(FRENTE - 1.2, 26, 7.5), vuelta = muelle(0, 22, 7.6), alto = muelle(0, 90, 9), lado = muelle(0, 40, 6), incl = muelle(0, 40, 9);
  let W = 1, A = 1, hw = 1, hh = 1, vis = true, viva = true, cara = 'a', extra = 0, inercia = 0, agarre = null, toque = null, ult = 0, hv = 0, hundido = 0, espera = null, reloj = 0, t0 = performance.now();
  const medir = () => { const b = lienzo.getBoundingClientRect(); W = b.width; A = b.height; if (!W || !A) return; rn.setPixelRatio(Math.min(devicePixelRatio, 2)); rn.setSize(W, A, false); cam.aspect = W / A; cam.updateProjectionMatrix(); hh = Math.tan(17 * Math.PI / 360) * dist; hw = hh * cam.aspect; colocar(true); };
  // sitio() devuelve dónde va la taza: centro (x, y) en fracciones del lienzo y alto que ocupa el conjunto.
  const colocar = (ya) => { const p = sitio(W, A), e = Math.min(p.alto * 2 * hh / 19.6, p.ancho * 2 * hw / 12.4); gx.a = (p.x - .5) * 2 * hw + (cara === 'a' ? -1.6 : 1.6) * e; gy.a = (.5 - p.y) * 2 * hh + mira.y - 8.7 * e; ge.a = e; if (ya) for (const m of [gx, gy, ge]) { m.x = m.a; m.v = 0; } };
  const cuadro = (t) => { if (!viva) return; requestAnimationFrame(cuadro); if (!vis || document.hidden) { t0 = t; return; } const dt = Math.min((t - t0) / 1000, .05); t0 = t; paso(dt); rn.render(s, cam); };
  const paso = (dt) => {
    reloj += dt * 1000; const t = reloj; colocar(quieto);
    if (!agarre) { extra += inercia * dt; inercia *= Math.exp(-dt * 2.2); if (performance.now() - ult > 1600) extra += (Math.round(extra / (2 * Math.PI)) * 2 * Math.PI - extra) * Math.min(1, dt * 2.4); }
    rot.a = cara === 'a' ? FRENTE : DETRAS; for (let i = 0; i < 2; i++) for (const m of [gx, gy, ge, rot, vuelta, alto, lado, incl]) quieto ? (m.x = m.a) : m.paso(dt / 2);
    G.position.set(gx.x, gy.x, 0); G.scale.setScalar(ge.x); M.rotation.y = rot.x + vuelta.x + extra + (quieto ? 0 : Math.sin(t / 1900) * .13); G.rotation.z = -gx.v * .006 / ge.x;
    const bal = quieto ? 0 : Math.sin(t / 900) * .09; perro.position.set(0, H + .1 - hundido + perro.scale.y / 2 - (1 - alto.x) * (hv + 1.2) + bal, 0); perro.rotation.z = lado.x * -.16 + (quieto ? 0 : Math.sin(t / 1300) * .018); perro.rotation.y = lado.x * .28;
    pm.visible = alto.x * (hv + 1.2) > .9;   // agachado del todo no se ve: si no, las orejas anchas asoman por los lados
    corte.constant = -(gy.x + .7 * ge.x); luz.position.set(gx.x - 7, gy.x + 30, 13); luz.target.position.set(gx.x, gy.x, 0);
    if (espera && (quieto || (alto.x < .08 && vuelta.x > -Math.PI))) { const f = espera; espera = null; f(); }
  };
  // Cambio de perro: se agacha, la taza da una vuelta y, cuando enseña la espalda, se cambia el estampado y sale el nuevo.
  const pinta = (a, b) => { px.clearRect(0, 0, 2000, 900); px.imageSmoothingQuality = 'high'; px.drawImage(b, 0, 0, 900, 900); px.drawImage(a, 1100, 0, 900, 900); tx.needsUpdate = true; };
  const cambia = (a, b, im, m, alCambiar) => { const nt = new T.CanvasTexture(im); nt.colorSpace = T.SRGBColorSpace; nt.anisotropy = 4; const pr = m.bh / m.bw, w = Math.min(7.1 / Math.max(m.base, .5), 9.6, 8.6 / (pr * .84)), h = w * pr; const pon = () => { pinta(a, b); alCambiar && alCambiar(); pm.map && pm.map.dispose(); pm.map = nt; pm.needsUpdate = true; perro.scale.set(w, h, 1); hundido = h * .16; hv = h * .84; perro.visible = true; alto.a = 1; alto.v = Math.max(alto.v, 3); };
    if (perro.visible && !quieto) { if (!espera) vuelta.x -= 2 * Math.PI; extra -= Math.round(extra / (2 * Math.PI)) * 2 * Math.PI; alto.a = 0; alto.v = Math.min(alto.v, -5); espera = pon; } else { alto.x = quieto ? 1 : 0; pon(); } };
  // Arrastrar para girar; el perro sigue al puntero
  lienzo.style.touchAction = 'pan-y'; lienzo.style.cursor = 'grab';
  lienzo.addEventListener('pointerdown', (e) => { agarre = { x: e.clientX, t: performance.now() }; toque = { x: e.clientX, y: e.clientY }; inercia = 0; lienzo.setPointerCapture(e.pointerId); lienzo.style.cursor = 'grabbing'; });
  lienzo.addEventListener('pointermove', (e) => { if (!agarre) return; const d = e.clientX - agarre.x, t = performance.now(); extra += d * .011; inercia = d * .011 / Math.max((t - agarre.t) / 1000, .008); agarre = { x: e.clientX, t }; ult = t; });
  const suelta = (e) => { if (agarre) { if (e.type === 'pointerup' && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 6) alto.v += 6; agarre = null; ult = performance.now(); inercia = Math.max(-9, Math.min(9, inercia)); lienzo.style.cursor = 'grab'; } }; lienzo.addEventListener('pointerup', suelta); lienzo.addEventListener('pointercancel', suelta);
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') lado.a = Math.max(-1, Math.min(1, (e.clientX / innerWidth - (gx.a / hw / 2 + .5)) * 1.8)); }, { passive: true });
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(lienzo); new ResizeObserver(medir).observe(lienzo); medir(); requestAnimationFrame(cuadro);
  return {
    cambia, pinta, mira(c) { cara = c; extra -= Math.round(extra / (2 * Math.PI)) * 2 * Math.PI; }, agacha() { alto.a = 0; }, sal() { alto.a = 1; }, salta() { alto.v += 6; },
    cima() { return (1 - new T.Vector3(gx.a, gy.a + (H + .1 + hv) * ge.a, 0).project(cam).y) / 2; },   // hasta dónde llega el perro, en fracción del alto del lienzo
    avanza(n) { for (let i = 0; i < n * 60; i++) paso(1 / 60); rn.render(s, cam); }, fin() { viva = false; rn.dispose(); },
  };
};
