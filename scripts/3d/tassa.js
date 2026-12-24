// Tassa 3D interactiva: interior, vora i nansa de color, estampat pels dos costats i el dibuix que surt de dins.
// Es compila amb `npm run 3d` a assets/tassa3d.js (porta three.js a dins).
import * as T from 'three';
const R = 4.1, H = 9.5, ANG = 21 / R, PH = 9, GIR = 5.5 / R, DAVANT = Math.PI / 2 - GIR, DARRERE = Math.PI / 2 + GIR, v = (x, y) => new T.Vector2(x, y);
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Molla esmorteïda: valor, velocitat i destí.
const molla = (x, k = 60, c = 11) => ({ x, v: 0, a: x, k, c, pas(dt) { this.v += ((this.a - this.x) * this.k - this.v * this.c) * dt; this.x += this.v * dt; } });

window.Tassa3D = function (llenc, { lloc, color = '#B66F54', ombra = true }) {
  const rn = new T.WebGLRenderer({ canvas: llenc, antialias: true, alpha: true, powerPreference: 'high-performance' });
  rn.toneMapping = T.NoToneMapping; rn.localClippingEnabled = true; rn.shadowMap.enabled = true; rn.shadowMap.type = T.PCFSoftShadowMap;
  // Entorn d'estudi: parets clares i dues finestres de llum.
  const env = new T.Scene(); env.background = new T.Color(.62, .62, .62);
  const panel = (x, y, z, w, h, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(-7, 4, 5, 2.4, 7, 5); panel(7, 3, 2, 1.2, 6, 2.6); panel(0, 9, 0, 8, 8, 1.7); panel(0, -8, 0, 14, 14, .42);
  const s = new T.Scene(); s.environment = new T.PMREMGenerator(rn).fromScene(env, .02).texture;
  const mat = (o) => new T.MeshPhysicalMaterial({ roughness: .32, clearcoat: .7, clearcoatRoughness: .12, envMapIntensity: .95, specularIntensity: .5, ...o });
  const G = new T.Group(), M = new T.Group(), blanc = mat({ color: '#f7f6f3', side: T.DoubleSide }), tint = mat({ color, side: T.DoubleSide, roughness: .26 }), to = new T.Color(color), dins = tint.clone(); dins.color = tint.color; dins.polygonOffset = true; dins.polygonOffsetFactor = 2; dins.polygonOffsetUnits = 2; // el color de dins no ha de travessar mai la paret
  // G: tot; M: el que gira
  const llum = new T.DirectionalLight('#fff', 1.15); llum.castShadow = true; llum.shadow.mapSize.set(1024, 1024); Object.assign(llum.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, far: 90 }); llum.shadow.radius = 7; llum.shadow.bias = -.0008; llum.shadow.normalBias = .05; s.add(llum, llum.target);
  const paret = [v(0, .12), v(3.2, .12), v(3.35, 0), v(3.75, 0), v(3.95, .08), v(4.05, .22), v(R, .45), v(R, H - .12)], vora = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; vora.push(v(3.92 + Math.cos(a) * .18, H - .12 + Math.sin(a) * .18)); }
  M.add(new T.Mesh(new T.LatheGeometry(paret, 96), blanc), new T.Mesh(new T.LatheGeometry([...vora, v(3.72, 1.1), v(3.3, .55), v(0, .5)], 96), dins));
  const cur = new T.CatmullRomCurve3([[3.7, 8], [5, 8.15], [6.35, 7.7], [7, 6.3], [6.95, 4.5], [6.2, 2.9], [5, 2.1], [3.7, 1.75]].map(([x, y]) => new T.Vector3(x, y, 0))), pts = cur.getSpacedPoints(70), n = 24, pos = [], idx = [];
  pts.forEach((q, i) => { const g = cur.getTangentAt(i / 70), fl = 1 + .45 * Math.abs(i / 35 - 1) ** 8; for (let j = 0; j < n; j++) { const a = j / n * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), A = .42 * fl * Math.sign(ca) * Math.abs(ca) ** .8, B = .72 * fl * Math.sign(sa) * Math.abs(sa) ** .8; pos.push(q.x - g.y * A, q.y + g.x * A, B); if (i < 70) { const k = i * n + j, l = i * n + (j + 1) % n; idx.push(k, k + n, l, l, k + n, l + n); } } });
  const nansa = new T.BufferGeometry(); nansa.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); nansa.setIndex(idx); nansa.computeVertexNormals(); const q0 = 8 * n * 6, q1 = 62 * n * 6; nansa.addGroup(0, q0, 0); nansa.addGroup(q0, q1 - q0, 1); nansa.addGroup(q1, idx.length - q1, 0); M.add(new T.Mesh(nansa, [blanc, tint])); // la nansa neix blanca, com a les tasses de debò
  M.children.forEach((m) => { m.castShadow = m.receiveShadow = true; });
  // Estampat: un sol llenç de 210 × 90 mm amb les dues cares
  const pla = document.createElement('canvas'); pla.width = 2940; pla.height = 1260; const px = pla.getContext('2d'), tx = new T.CanvasTexture(pla); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
  const tinta = new T.Mesh(new T.CylinderGeometry(R + .014, R + .014, PH, 128, 1, true, -Math.PI / 2 - ANG / 2, ANG), mat({ map: tx, transparent: true, envMapIntensity: .32, clearcoat: .22 })); tinta.position.y = H - .13 - PH / 2; tinta.renderOrder = 1; M.add(tinta);
  // El dibuix: un adhesiu que sempre mira de cara, retallat pel fons de la tassa
  const tall = new T.Plane(new T.Vector3(0, 1, 0), 0), pm = new T.MeshBasicMaterial({ transparent: true, alphaTest: .4, side: T.DoubleSide, clippingPlanes: [tall], clipShadows: true, toneMapped: false }), ninot = new T.Mesh(new T.PlaneGeometry(1, 1), pm); ninot.visible = false; ninot.castShadow = true; ninot.renderOrder = 2;
  const terra = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ opacity: .24 })); terra.rotation.x = -Math.PI / 2; terra.receiveShadow = true; terra.visible = ombra;
  G.add(M, ninot, terra); s.add(G);
  const cam = new T.PerspectiveCamera(17, 1, 1, 300), mira = new T.Vector3(0, 4.45, 0); cam.position.set(0, 13.6, 43); cam.lookAt(mira); const dist = cam.position.distanceTo(mira);

  const gx = molla(0, 34, 10), gy = molla(0, 34, 10), ge = molla(1, 34, 10), rot = molla(DAVANT - 1.2, 26, 7.5), volta = molla(0, 22, 7.6), alt = molla(0, 90, 9), costat = molla(0, 40, 6), incl = molla(0, 40, 9);
  let W = 1, A = 1, hw = 1, hh = 1, vis = true, viva = true, cara = 'a', extra = 0, inercia = 0, agafat = null, toc = null, ult = 0, hv = 0, enfonsat = 0, espera = null, rellotge = 0, t0 = performance.now();
  const mesura = () => { const b = llenc.getBoundingClientRect(); W = b.width; A = b.height; if (!W || !A) return; rn.setPixelRatio(Math.min(devicePixelRatio, 2)); rn.setSize(W, A, false); cam.aspect = W / A; cam.updateProjectionMatrix(); hh = Math.tan(17 * Math.PI / 360) * dist; hw = hh * cam.aspect; colloca(true); };
  // lloc() diu on va la tassa: centre (x, y) en fraccions del llenç i alçada que ocupa el conjunt.
  const colloca = (ya) => { const p = lloc(W, A), e = Math.min(p.alt * 2 * hh / 19.6, p.ample * 2 * hw / 12.4); gx.a = (p.x - .5) * 2 * hw + (cara === 'a' ? -1.6 : 1.6) * e; gy.a = (.5 - p.y) * 2 * hh + mira.y - 8.7 * e; ge.a = e; if (ya) for (const m of [gx, gy, ge]) { m.x = m.a; m.v = 0; } };
  const quadre = (t) => { if (!viva) return; requestAnimationFrame(quadre); if (!vis || document.hidden) { t0 = t; return; } const dt = Math.min((t - t0) / 1000, .05); t0 = t; pas(dt); rn.render(s, cam); };
  const pas = (dt) => {
    rellotge += dt * 1000; const t = rellotge; colloca(quiet); tint.color.lerp(to, quiet ? 1 : 1 - Math.exp(-dt * 7));
    if (!agafat) { extra += inercia * dt; inercia *= Math.exp(-dt * 2.2); if (performance.now() - ult > 1600) extra += (Math.round(extra / (2 * Math.PI)) * 2 * Math.PI - extra) * Math.min(1, dt * 2.4); }
    rot.a = cara === 'a' ? DAVANT : DARRERE; for (let i = 0; i < 2; i++) for (const m of [gx, gy, ge, rot, volta, alt, costat, incl]) quiet ? (m.x = m.a) : m.pas(dt / 2);
    G.position.set(gx.x, gy.x, 0); G.scale.setScalar(ge.x); M.rotation.y = rot.x + volta.x + extra + (quiet ? 0 : Math.sin(t / 1900) * .13); G.rotation.z = -gx.v * .006 / ge.x;
    const bal = quiet ? 0 : Math.sin(t / 900) * .09; ninot.position.set(0, H + .1 - enfonsat + ninot.scale.y / 2 - (1 - alt.x) * (hv + 1.2) + bal, 0); ninot.rotation.z = costat.x * -.16 + (quiet ? 0 : Math.sin(t / 1300) * .018); ninot.rotation.y = costat.x * .28;
    tall.constant = -(gy.x + .7 * ge.x); llum.position.set(gx.x - 7, gy.x + 30, 13); llum.target.position.set(gx.x, gy.x, 0);
    if (espera && (quiet || (alt.x < .08 && volta.x > -Math.PI))) { const f = espera; espera = null; f(); }
  };
  // Canvi de paraula: el dibuix s'ajup, la tassa fa una volta i, quan és d'esquena, es canvia l'estampat i surt el nou.
  const pinta = (a, b) => { px.clearRect(0, 0, 2940, 1260); px.imageSmoothingQuality = 'high'; if (b) px.drawImage(b, 0, 0, 1400, 1260); if (a) px.drawImage(a, 1540, 0, 1400, 1260); tx.needsUpdate = true; };
  const canvia = (a, b, im, m, enCanviar) => { const nt = new T.CanvasTexture(im); nt.colorSpace = T.SRGBColorSpace; nt.anisotropy = 4; const pr = m.bh / m.bw, w = Math.min(7.1 / Math.max(m.base, .5), 9.2, 8.2 / (pr * .86)), h = w * pr; const posa = () => { pinta(a, b); enCanviar && enCanviar(); pm.map && pm.map.dispose(); pm.map = nt; pm.needsUpdate = true; ninot.scale.set(w, h, 1); enfonsat = h * .14; hv = h * .86; ninot.visible = true; alt.a = 1; alt.v = Math.max(alt.v, 3); };
    if (ninot.visible && !quiet) { if (!espera) volta.x -= 2 * Math.PI; extra -= Math.round(extra / (2 * Math.PI)) * 2 * Math.PI; alt.a = 0; alt.v = Math.min(alt.v, -5); espera = posa; } else { alt.x = quiet ? 1 : 0; posa(); } };
  // Arrossegar per girar; el dibuix segueix el punter
  llenc.style.touchAction = 'pan-y'; llenc.style.cursor = 'grab';
  llenc.addEventListener('pointerdown', (e) => { agafat = { x: e.clientX, t: performance.now() }; toc = { x: e.clientX, y: e.clientY }; inercia = 0; llenc.setPointerCapture(e.pointerId); llenc.style.cursor = 'grabbing'; });
  llenc.addEventListener('pointermove', (e) => { if (!agafat) return; const d = e.clientX - agafat.x, t = performance.now(); extra += d * .011; inercia = d * .011 / Math.max((t - agafat.t) / 1000, .008); agafat = { x: e.clientX, t }; ult = t; });
  const deixa = (e) => { if (agafat) { if (e.type === 'pointerup' && Math.hypot(e.clientX - toc.x, e.clientY - toc.y) < 6) alt.v += 6; agafat = null; ult = performance.now(); inercia = Math.max(-9, Math.min(9, inercia)); llenc.style.cursor = 'grab'; } }; llenc.addEventListener('pointerup', deixa); llenc.addEventListener('pointercancel', deixa);
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') costat.a = Math.max(-1, Math.min(1, (e.clientX / innerWidth - (gx.a / hw / 2 + .5)) * 1.8)); }, { passive: true });
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(llenc); new ResizeObserver(mesura).observe(llenc); mesura(); requestAnimationFrame(quadre);
  return {
    canvia: canvia, pinta, color(h, ya) { to.set(h); if (ya) tint.color.copy(to); }, dibuix(si) { ninot.visible = si; }, punt(x, y, z) { const q = new T.Vector3(x, y, z).multiplyScalar(ge.x).add(G.position).project(cam); return [(q.x + 1) / 2, (1 - q.y) / 2]; }, girat() { return Math.round(extra / Math.PI) % 2 !== 0; }, mira(c) { cara = c; extra -= Math.round(extra / (2 * Math.PI)) * 2 * Math.PI; }, ajup() { alt.a = 0; }, surt() { alt.a = 1; }, salta() { alt.v += 6; },
    avanca(n) { for (let i = 0; i < n * 60; i++) pas(1 / 60); rn.render(s, cam); }, fi() { viva = false; rn.dispose(); }, geo() { return [gx.x, gy.x, ge.x]; },
  };
};
