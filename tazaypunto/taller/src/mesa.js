// La mesa: mantel de cuadros, posavasos de ganchillo (la foto de la pieza real) y taza en 3D.
// Se compila con `npm run 3d` a web/assets/mesa.js, que lleva three.js dentro. La usan la web y taller/fotos.js. Unidades: centímetros.
import * as T from 'three';
const R = 4.1, H = 9.5, ANG = 20 / R, PH = 9.05, v = (x, y) => new T.Vector2(x, y);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const muelle = (x, k = 60, c = 11) => ({ x, v: 0, a: x, k, c, paso(dt) { this.v += ((this.a - this.x) * this.k - this.v * this.c) * dt; this.x += this.v * dt; } });
// Giro que pone de frente el punto u (0-1) del diseño. El motivo principal está en 0,19.
const giro = (u) => Math.PI / 2 + ANG / 2 - u * ANG, FRENTE = giro(.2), DETRAS = giro(.68);

window.Mesa = function (lienzo, { sitio, fijo = false } = {}) {
  const rn = new T.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: fijo });
  rn.toneMapping = T.NoToneMapping; rn.shadowMap.enabled = true; rn.shadowMap.type = T.PCFShadowMap;
  const env = new T.Scene(); env.background = new T.Color(.42, .42, .43);
  const panel = (x, y, z, w, h, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(-7, 4, 4, 3, 8, 5.4); panel(7.2, 1, 2, .7, 6, 5); panel(0, 9, 0, 8, 8, 1.1); panel(1.5, 1, 9, 4, 3, 1.1); panel(0, -8, 0, 14, 14, .6); panel(0, 3, -9, 12, 6, 1.2);
  const s = new T.Scene(); s.environment = new T.PMREMGenerator(rn).fromScene(env, .02).texture;
  const luz = new T.DirectionalLight('#fff3e2', 1.75); luz.position.set(-15, 27, 9); luz.castShadow = true; luz.shadow.mapSize.set(1024, 1024); Object.assign(luz.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, far: 70 }); luz.shadow.radius = 4.5; luz.shadow.bias = -.0006; luz.shadow.normalBias = .04; s.add(luz);

  // Mantel: un cuadro de vichy que se repite, dibujado con sus hilos.
  const TI = 512, tela = document.createElement('canvas'); tela.width = tela.height = TI; const tc = tela.getContext('2d', { willReadFrequently: true });
  const hilo = document.createElement('canvas'); hilo.width = hilo.height = TI; { const c = hilo.getContext('2d'); c.fillStyle = '#808080'; c.fillRect(0, 0, TI, TI); for (let i = 0; i < TI; i += 4) for (let j = 0; j < TI; j += 4) { const k = 128 + ((i + j) / 4 % 2 ? 46 : -46) + (Math.random() - .5) * 60 | 0; c.fillStyle = `rgb(${k},${k},${k})`; c.fillRect(i, j, 4, 4); } }
  const col = [new T.Color('#fff'), new T.Color('#ccc')], meta = [new T.Color('#fff'), new T.Color('#ccc')];
  const hex = (c, a = 1) => { const [r, g, b] = [c.r, c.g, c.b].map((x) => Math.round(T.MathUtils.clamp(x <= .0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - .055, 0, 1) * 255)); return `rgba(${r},${g},${b},${a})`; };
  const txTela = new T.CanvasTexture(tela), txHilo = new T.CanvasTexture(hilo); for (const t of [txTela, txHilo]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 16; } txTela.colorSpace = T.SRGBColorSpace;
  const pintaTela = () => { tc.fillStyle = hex(col[0]); tc.fillRect(0, 0, TI, TI); const m = TI / 2; tc.fillStyle = hex(col[1], .42); tc.fillRect(0, 0, m, TI); tc.fillRect(0, 0, TI, m); tc.fillStyle = hex(col[1], .5); tc.fillRect(0, 0, m, m);
    tc.lineWidth = 2; for (const [x, y] of [[m, 0], [0, m]]) { tc.save(); tc.beginPath(); tc.rect(x, y, m, m); tc.clip(); tc.beginPath(); for (let i = -m; i < m; i += 5) { tc.moveTo(x + i, y + m); tc.lineTo(x + i + m, y); } tc.strokeStyle = hex(col[1], .42); tc.stroke(); tc.restore(); } txTela.needsUpdate = true; };
  const LADO = 220, CUADRO = 4.6; txTela.repeat.set(LADO / CUADRO, LADO / CUADRO); txHilo.repeat.copy(txTela.repeat);
  const gt = new T.PlaneGeometry(LADO, LADO, 160, 160); { const p = gt.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y), k = Math.min(1, Math.max(0, (r - 9) / 12)); p.setZ(i, k * (.13 * Math.sin(x * .19 + y * .11) + .09 * Math.sin(y * .27 - x * .08 + 1.7) + .05 * Math.sin(x * .62 + y * .4))); } gt.computeVertexNormals(); }
  const mantel = new T.Mesh(gt, new T.MeshStandardMaterial({ map: txTela, bumpMap: txHilo, bumpScale: 1.4, roughness: 1, envMapIntensity: .6 })); mantel.rotation.x = -Math.PI / 2; mantel.receiveShadow = true; s.add(mantel);

  // El truco del mantel: el de antes sale de un tirón hacia la izquierda, con su puntilla, y debajo ya está el nuevo.
  const vieja = document.createElement('canvas'); vieja.width = vieja.height = TI; const txVieja = new T.CanvasTexture(vieja), enc = document.createElement('canvas'); txVieja.colorSpace = T.SRGBColorSpace; txVieja.wrapS = txVieja.wrapT = T.RepeatWrapping; txVieja.anisotropy = 16;
  { enc.width = enc.height = 256; const c = enc.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 120, 256); c.beginPath(); c.arc(116, 128, 126, -Math.PI / 2, Math.PI / 2); c.fill(); c.globalCompositeOperation = 'destination-out'; for (const [x, y, q] of [[196, 128, 25], [150, 62, 19], [150, 194, 19], [104, 128, 19], [66, 40, 16], [66, 216, 16], [84, 0, 17], [84, 256, 17]]) { c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); } }
  const LX = 150, LZ = 150, TX = new T.PlaneGeometry(LX, LZ, 170, 46), TE = new T.PlaneGeometry(3.4, LZ, 6, 46), tEnc = new T.CanvasTexture(enc); tEnc.colorSpace = T.SRGBColorSpace; tEnc.wrapT = T.RepeatWrapping; tEnc.repeat.set(1, Math.round(LZ / 3.4)); tEnc.anisotropy = 16;
  for (const [g, dx] of [[TX, -LX / 2], [TE, 1.7]]) { g.rotateX(-Math.PI / 2); g.translate(dx, 0, 0); g.userData.o = g.attributes.position.array.slice(); }
  txVieja.repeat.set(LX / CUADRO, LZ / CUADRO); const mV = new T.MeshStandardMaterial({ map: txVieja, bumpMap: txHilo, bumpScale: 1, roughness: 1, envMapIntensity: .6, side: T.DoubleSide }), mE = new T.MeshStandardMaterial({ map: tEnc, alphaTest: .5, roughness: 1, envMapIntensity: .7, side: T.DoubleSide });
  const tiron = new T.Group(); for (const [g, m] of [[TX, mV], [TE, mE]]) { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; tiron.add(o); } tiron.visible = false; s.add(tiron);
  const DURA = 1.1, BORDE = 52; let tt = 2;
  const ondea = (q) => { const am = Math.sin(Math.min(1, q * 1.5) * Math.PI / 2) * 1.5; for (const g of [TX, TE]) { const p = g.attributes.position, o = g.userData.o; for (let i = 0; i < p.count; i++) { const x = o[i * 3], z = o[i * 3 + 2], cola = Math.exp(Math.min(0, x) / 26); p.setXYZ(i, x + Math.sin(z * .09 + q * 5) * 1.6 * cola * q, .07 + .34 * Math.min(1, Math.max(0, (Math.hypot(x + tiron.position.x, z) - 7) / 6)) + am * (.18 + cola) * (1 + Math.sin(x * .36 + z * .07 + q * 13)) * .75 + am * cola * cola * (1 + Math.sin(z * .21 - q * 9)) * .7, z + Math.sin(x * .2 + q * 6) * am * .35); } p.needsUpdate = true; g.computeVertexNormals(); } };
  const tira = () => { vieja.getContext('2d').drawImage(tela, 0, 0); txVieja.needsUpdate = true; tt = 0; tiron.visible = true; tiron.position.x = BORDE; ondea(0); };

  // Posavasos: varias capas de la misma foto recortada dan grosor de verdad.
  const FORMA = { volante: { d: 13.6, onda: .55, n: 7 }, salmon: { d: 13.4, onda: .16, n: 9 }, trapillo: { d: 12.6, onda: 0, n: 0 }, pina: { d: 13.6, onda: .1, n: 13 } }, CAPAS = 10, GR = .5;
  const base = new T.Group(), P = new T.Group(); base.add(P); s.add(base);
  const mp = [], capas = []; for (let i = 0; i < CAPAS; i++) mp.push(new T.MeshStandardMaterial({ roughness: 1, alphaTest: .5, side: T.DoubleSide, envMapIntensity: 1, color: new T.Color().setScalar(.32 + .68 * (i / (CAPAS - 1)) ** .8) }));
  for (let i = 0; i < CAPAS; i++) { const m = new T.Mesh(new T.BufferGeometry(), mp[i]); m.position.y = .03 + GR * i / (CAPAS - 1); m.castShadow = i === CAPAS - 1 || i === 3; m.receiveShadow = true; P.add(m); capas.push(m); }
  const forma = (n) => { const f = FORMA[n]; for (let i = 0; i < CAPAS; i++) { const g = new T.PlaneGeometry(f.d, f.d, 56, 56), p = g.attributes.position, q = i / (CAPAS - 1), enc = 1 - .035 * (1 - q) ** 1.6 - .014 * q ** 4; for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), r = Math.hypot(x, y) / (f.d / 2), a = Math.atan2(y, x); p.setXYZ(j, x * enc, y * enc, f.onda * (.5 + .5 * Math.sin(a * f.n)) * Math.max(0, r - .55) / .45); } g.rotateX(-Math.PI / 2); g.computeVertexNormals(); capas[i].geometry.dispose(); capas[i].geometry = g; } };
  const roce = document.createElement('canvas'); roce.width = roce.height = 128; { const c = roce.getContext('2d'), g = c.createRadialGradient(64, 64, 30, 64, 64, 64); g.addColorStop(0, 'rgba(40,20,20,.62)'); g.addColorStop(.35, 'rgba(40,20,20,.4)'); g.addColorStop(1, 'rgba(40,20,20,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  const mr = new T.MeshBasicMaterial({ map: new T.CanvasTexture(roce), transparent: true, depthWrite: false }), pie = new T.Mesh(new T.PlaneGeometry(11.6, 11.6), mr); pie.rotation.x = -Math.PI / 2; pie.position.y = GR + .08; pie.renderOrder = 1; base.add(pie);

  // Taza
  const M = new T.Group(), mat = (o) => new T.MeshPhysicalMaterial({ roughness: .28, clearcoat: .9, clearcoatRoughness: .05, envMapIntensity: .9, specularIntensity: .5, ...o }), blanco = mat({ color: '#f8f7f4', side: T.DoubleSide });
  const pared = [v(0, .12), v(3.2, .12), v(3.35, 0), v(3.75, 0), v(3.95, .08), v(4.05, .22), v(R, .45), v(R, H - .12)], labio = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; labio.push(v(3.92 + Math.cos(a) * .18, H - .12 + Math.sin(a) * .18)); }
  M.add(new T.Mesh(new T.LatheGeometry(pared, 128), blanco), new T.Mesh(new T.LatheGeometry([...labio, v(3.72, 1.1), v(3.3, .55), v(0, .5)], 128), blanco));
  const cur = new T.CatmullRomCurve3([[3.7, 8], [5, 8.15], [6.35, 7.7], [7, 6.3], [6.95, 4.5], [6.2, 2.9], [5, 2.1], [3.7, 1.75]].map(([x, y]) => new T.Vector3(x, y, 0))), pts = cur.getSpacedPoints(80), n = 28, pos = [], idx = [];
  pts.forEach((q, i) => { const g = cur.getTangentAt(i / 80), fl = 1 + .45 * Math.abs(i / 40 - 1) ** 8; for (let j = 0; j < n; j++) { const a = j / n * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), A = .42 * fl * Math.sign(ca) * Math.abs(ca) ** .8, B = .72 * fl * Math.sign(sa) * Math.abs(sa) ** .8; pos.push(q.x - g.y * A, q.y + g.x * A, B); if (i < 80) { const k = i * n + j, l = i * n + (j + 1) % n; idx.push(k, k + n, l, l, k + n, l + n); } } });
  const asa = new T.BufferGeometry(); asa.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); asa.setIndex(idx); asa.computeVertexNormals(); M.add(new T.Mesh(asa, blanco)); M.children.forEach((m) => { m.castShadow = m.receiveShadow = true; });
  const cafe = new T.Mesh(new T.CircleGeometry(3.76, 96), new T.MeshPhysicalMaterial({ map: (() => { const k = document.createElement('canvas'); k.width = k.height = 256; const c = k.getContext('2d'), g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, '#4a2413'); g.addColorStop(.8, '#4a2413'); g.addColorStop(.93, '#8a5228'); g.addColorStop(1, '#a86c38'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; return t; })(), roughness: .25, envMapIntensity: .28, specularIntensity: .35 })); cafe.rotation.x = -Math.PI / 2; cafe.position.y = 8.1; cafe.receiveShadow = true; M.add(cafe);
  const mt = mat({ transparent: true, envMapIntensity: 1 }); mt.onBeforeCompile = (sh) => { // el blanco del diseño es la taza: solo cuenta la tinta
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n vec3 tq = sampledDiffuseColor.rgb; float tm = min(tq.r, min(tq.g, tq.b)); diffuseColor.rgb = tq * tq * vec3(.3) + tq * .7; diffuseColor.a = smoothstep(1.0, .93, tm);'); };
  const tinta = new T.Mesh(new T.CylinderGeometry(R + .012, R + .012, PH, 160, 1, true, -Math.PI / 2 - ANG / 2, ANG), mt); tinta.position.y = H - .2 - PH / 2; tinta.renderOrder = 2; tinta.receiveShadow = true; M.add(tinta); tinta.visible = false; s.add(M);

  const cam = new T.PerspectiveCamera(24, 1, 1, 400), mira = new T.Vector3(0, 3.6, 0);
  const rot = muelle(FRENTE, 26, 7.5), vuelta = muelle(0, 26, 8.6), alto = muelle(0, 120, 13), pr = muelle(0, 40, 10), px = muelle(0, 60, 14), pisa = muelle(GR + .05, 90, 14); let elev = 34, W = 1, A = 1, lado = 'frente', extra = 0, inercia = 0, agarre = null, toque = null, ult = 0, vis = true, viva = true, reloj = 0, t0 = performance.now(), espera = null, esperaP = null, sucio = true;
  const encuadra = () => { const p = sitio ? sitio(W, A) : { x: .5, y: .5, ancho: .7, alto: .8 }, f = Math.tan(12 * Math.PI / 180), e = (p.elev || elev) * Math.PI / 180;
    // La taza con su posavasos ocupa unos 15 cm de ancho y 15 de alto vistos desde la cámara.
    const d = Math.max(15.2 / (p.alto * 2 * f), 14.6 / (p.ancho * 2 * f * (W / A))) + 5; cam.aspect = W / A; cam.position.set(0, mira.y + Math.sin(e) * d, Math.cos(e) * d); cam.lookAt(mira); cam.setViewOffset(W, A, (.5 - p.x) * W, (.5 - p.y) * A, W, A); cam.updateProjectionMatrix(); };
  const medir = () => { const b = lienzo.getBoundingClientRect(); if (!b.width || !b.height) return; W = b.width; A = b.height; rn.setPixelRatio(Math.min(devicePixelRatio, 2)); rn.setSize(W, A, false); encuadra(); sucio = true; if (!vis) rn.render(s, cam); };
  const paso = (dt) => {
    reloj += dt * 1000;
    if (!agarre) { extra += inercia * dt; inercia *= Math.exp(-dt * 2.2); if (performance.now() - ult > 1500) extra += (Math.round(extra / (2 * Math.PI)) * 2 * Math.PI - extra) * Math.min(1, dt * 2.6); }
    rot.a = lado === 'frente' ? FRENTE : DETRAS; for (let i = 0; i < 2; i++) for (const m of [rot, vuelta, alto, pr, px, pisa]) quieto ? (m.x = m.a) : m.paso(dt / 2);
    if (alto.x < 0) { alto.x = 0; alto.v = Math.abs(alto.v) * .22; }
    M.position.y = pisa.x + alto.x; pie.position.y = pisa.x + .03; M.rotation.y = rot.x + vuelta.x + extra + (quieto || fijo ? 0 : Math.sin(reloj / 2100) * .1); M.rotation.z = quieto ? 0 : Math.min(1, alto.x / 3) * Math.sin(reloj / 130) * .02;
    if (tt < 1.5) { tt += dt; const q = Math.min(1, Math.max(0, tt - .1) / DURA); if (q >= 1) tiron.visible = false; else { tiron.position.x = BORDE - 150 * q ** 1.9; ondea(q); } }
    const vuela = tt < 1.2 ? 5.4 * Math.sin(Math.min(1, tt / 1.2) * Math.PI) ** .7 : 0; base.position.y = vuela; M.position.y += vuela;
    P.rotation.y = pr.x; P.position.x = px.x; mr.opacity = Math.max(0, 1 - (alto.x + vuela) / 3.2); pie.visible = Math.abs(px.x) < 1 || !P.visible;
    if (espera && (quieto || Math.abs(vuelta.x - vuelta.a) < Math.PI)) { const f = espera; espera = null; f(); }
    if (esperaP && (quieto || Math.abs(px.x) > 24)) { const f = esperaP; esperaP = null; f(); }
  };
  const cuadro = (t) => { if (!viva) return; requestAnimationFrame(cuadro); if (!vis || document.hidden) { t0 = t; return; } const dt = Math.min((t - t0) / 1000, .05); t0 = t; if (quieto && !sucio && !agarre && Math.abs(inercia) < .01) return; paso(dt); rn.render(s, cam); sucio = false; };
  const textura = (img) => { const t = new T.Texture(img); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; t.needsUpdate = true; return t; };
  const api = {
    // colores: [claro, fuerte] del mantel
    taza(img, colores, ya) { sucio = true; if (colores) { meta[0].set(colores[0]); meta[1].set(colores[1]); if (!ya && !quieto && !col[1].equals(meta[1])) tira(); col[0].copy(meta[0]); col[1].copy(meta[1]); pintaTela(); }
      const pon = () => { mt.map && mt.map.dispose(); mt.map = textura(img); mt.needsUpdate = true; tinta.visible = true; sucio = true; }; if (ya || quieto || !tinta.visible) return pon();
      extra -= Math.round(extra / (2 * Math.PI)) * 2 * Math.PI; if (!espera) vuelta.a -= 2 * Math.PI; alto.v += 7; espera = pon; },
    posavasos(img, nombre, ya) { sucio = true; const pon = () => { P.visible = !!img; pisa.a = img ? GR + .05 : 0; if (!img) return; mp[0].map && mp[0].map.dispose(); const t = textura(img); for (const m of mp) { m.map = t; m.needsUpdate = true; } forma(nombre); sucio = true; }; if (ya || quieto || (!mp[0].map && img)) { pon(); pisa.x = pisa.a; return; }
      if (!esperaP) { px.a = -34; pr.a += 2.4; } alto.a = tt < .5 ? 2.4 : 6.5; esperaP = () => { pon(); px.x = 30; px.v = 0; px.a = 0; pr.x = pr.a - 2.4; setTimeout(() => { alto.a = 0; }, 330); }; },
    mira(c) { lado = c; sucio = true; extra -= Math.round(extra / (2 * Math.PI)) * 2 * Math.PI; }, get lado() { return lado; }, salta() { alto.v += 22; sucio = true; }, cae() { if (!quieto) { const c = [col[0].clone(), col[1].clone()]; col[0].set('#ffffff'); col[1].set('#e9e4e6'); pintaTela(); tira(); col[0].copy(c[0]); col[1].copy(c[1]); pintaTela(); alto.x = 12; alto.v = 0; vuelta.x = 2.2; } sucio = true; }, encuadra() { encuadra(); sucio = true; },
    foto(w, h, o = {}) { W = w; A = h; rn.setPixelRatio(1); rn.setSize(w, h, false); if (o.sitio) sitio = () => o.sitio; encuadra(); cafe.visible = o.cafe !== false; M.visible = o.taza !== false; pie.visible = M.visible; M.position.y = pisa.x; pie.position.y = pisa.x + .03; M.rotation.y = giro(o.u ?? .2); P.rotation.y = o.gira || 0; pr.x = pr.a = o.gira || 0; rn.render(s, cam); return lienzo.toDataURL('image/png'); },
    // Solo para las pruebas: avanza el tiempo a mano y dibuja.
    avanza(seg) { for (let i = 0; i < seg * 60; i++) paso(1 / 60); rn.render(s, cam); },
    fin() { viva = false; rn.dispose(); },
  };
  pintaTela(); if (fijo) return api;
  lienzo.style.touchAction = 'pan-y'; lienzo.style.cursor = 'grab';
  lienzo.addEventListener('pointerdown', (e) => { agarre = { x: e.clientX, t: performance.now() }; toque = { x: e.clientX, y: e.clientY }; inercia = 0; lienzo.setPointerCapture(e.pointerId); lienzo.style.cursor = 'grabbing'; });
  lienzo.addEventListener('pointermove', (e) => { if (!agarre) return; const d = e.clientX - agarre.x, t = performance.now(); extra += d * .011; inercia = d * .011 / Math.max((t - agarre.t) / 1000, .008); agarre = { x: e.clientX, t }; ult = t; sucio = true; });
  const suelta = (e) => { if (!agarre) return; if (e.type === 'pointerup' && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 6) alto.v += 22; agarre = null; ult = performance.now(); inercia = Math.max(-9, Math.min(9, inercia)); lienzo.style.cursor = 'grab'; }; lienzo.addEventListener('pointerup', suelta); lienzo.addEventListener('pointercancel', suelta);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(lienzo); new ResizeObserver(medir).observe(lienzo); medir(); requestAnimationFrame(cuadro);
  return api;
};
