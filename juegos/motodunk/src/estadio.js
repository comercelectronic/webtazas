/* Estadio: parqué, curva y cristal, canastas, gradas con público, focos y pantallas. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as S from './sim.mjs';
import { TEAM } from './moto.js';

const V3 = THREE.Vector3;
const box = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.applyMatrix4(new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(1, 1, 1))); return g; };
const hdr = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

/** Contorno: rectángulo de esquinas redondas alrededor de la pista, ampliado e hacia fuera. */
function outline(e, r, per = 10) {
  const hx = S.W - S.R + e - r, hz = S.L - S.R + e - r, out = [];
  // e: distancia al rectángulo plano central; r: radio de la esquina.
  for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, Math.PI / 2], [-1, -1, Math.PI], [1, -1, Math.PI * 1.5]]) for (let i = 0; i <= per; i++) { const a = a0 + i / per * Math.PI / 2; out.push([sx * hx + Math.cos(a) * r, sz * hz + Math.sin(a) * r, Math.cos(a), Math.sin(a)]); }
  return out;
}
/** Superficie que recorre el contorno siguiendo un perfil [ampliación, radio, altura]. */
function sweep(profile, per = 10, uRep = 40) {
  const pos = [], uv = [], idx = [], n = (per + 1) * 4 + 1; let vlen = 0, prev = null;
  profile.forEach(([e, r, y], j) => {
    const o = outline(e, r, per); o.push(o[0]); let u = 0; if (prev) vlen += Math.hypot(e - prev[0], y - prev[2]); prev = profile[j];
    const total = o.reduce((a, p, i) => a + (i ? Math.hypot(p[0] - o[i - 1][0], p[1] - o[i - 1][1]) : 0), 0);
    o.forEach((p, i) => { if (i) u += Math.hypot(p[0] - o[i - 1][0], p[1] - o[i - 1][1]); pos.push(p[0], y, p[1]); uv.push(u / total * uRep, vlen); });
  });
  for (let j = 0; j < profile.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

function court(wood, hi) {
  const FW = (S.W - S.R) * 2, FL = (S.L - S.R) * 2, k = hi ? 56 : 32, [c, x] = canvas(FW * k, FL * k);
  x.scale(k, k); const pat = x.createPattern(wood, 'repeat'); pat.setTransform(new DOMMatrix().scale(6 / wood.width));
  x.fillStyle = pat; x.fillRect(0, 0, FW, FL);
  // Barniz de arce y banda exterior oscura.
  x.globalCompositeOperation = 'overlay'; x.fillStyle = '#e39a4c'; x.globalAlpha = .55; x.fillRect(0, 0, FW, FL);
  x.globalCompositeOperation = 'multiply'; x.globalAlpha = 1;
  x.translate(FW / 2, FL / 2);
  x.strokeStyle = '#20242f'; x.lineWidth = 3; x.strokeRect(-FW / 2 + 1.5, -FL / 2 + 1.5, FW - 3, FL - 3);
  for (const t of [0, 1]) {
    x.save(); if (t) x.rotate(Math.PI); const hz = S.RIM_Z; // el equipo 0 ataca hacia +z
    x.globalCompositeOperation = 'source-over'; x.fillStyle = TEAM[t].main; x.globalAlpha = .8; x.fillRect(-5, hz - 9, 10, 12); x.beginPath(); x.arc(0, hz - 9, 5, Math.PI, 0); x.fill(); x.restore();
  }
  x.globalAlpha = .92; x.fillStyle = '#20242f'; x.beginPath(); x.arc(0, 0, 6.5, 0, 7); x.fill();
  x.globalCompositeOperation = 'source-over'; x.globalAlpha = .95; x.strokeStyle = '#fff'; x.lineWidth = .22;
  x.strokeRect(-FW / 2 + 3, -FL / 2 + 3, FW - 6, FL - 6); x.beginPath(); x.moveTo(-FW / 2 + 3, 0); x.lineTo(FW / 2 - 3, 0); x.stroke(); x.beginPath(); x.arc(0, 0, 6.5, 0, 7); x.stroke();
  for (const t of [0, 1]) {
    x.save(); if (t) x.rotate(Math.PI); const hz = S.RIM_Z;
    x.strokeRect(-5, hz - 9, 10, 12); x.beginPath(); x.arc(0, hz - 9, 5, Math.PI, 0); x.stroke();
    x.save(); x.beginPath(); x.rect(-FW / 2 + 3, 0, FW - 6, FL / 2 - 3); x.clip(); x.beginPath(); x.arc(0, hz, S.THREE, 0, 7); x.stroke(); x.restore(); x.restore();
  }
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'italic 900 3.4px "Barlow Condensed", Impact, sans-serif'; x.save(); x.rotate(Math.PI / 2); x.fillText('MOTO', 0, -1.4); x.fillText('DUNK', 0, 1.7); x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export async function makeStadium(scene, renderer, q) {
  const img = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  const [wood, sky] = await Promise.all([img('madera.jpg'), img('cielo.jpg')]);
  const skyT = new THREE.Texture(sky); skyT.mapping = THREE.EquirectangularReflectionMapping; skyT.colorSpace = THREE.SRGBColorSpace; skyT.needsUpdate = true;
  scene.background = skyT; scene.backgroundIntensity = .8; scene.backgroundRotation.y = .55; scene.fog = new THREE.Fog('#5a3a5e', 90, 330);

  // ---------- Parqué con reflejos ----------
  const FW = (S.W - S.R) * 2, FL = (S.L - S.R) * 2;
  const floorMat = new THREE.MeshStandardMaterial({ map: court(wood, q.hi), roughness: .42, metalness: 0, envMapIntensity: .55 });
  const refl = { tex: { value: null }, mat: { value: new THREE.Matrix4() }, on: { value: 0 } };
  floorMat.onBeforeCompile = (s) => {
    s.uniforms.rTex = refl.tex; s.uniforms.rMat = refl.mat; s.uniforms.rOn = refl.on;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 rMat; varying vec4 vR; varying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wp=modelMatrix*vec4(transformed,1.); vWp=wp.xyz; vR=rMat*wp;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D rTex; uniform float rOn; varying vec4 vR; varying vec3 vWp;')
      .replace('#include <opaque_fragment>', `
      if(rOn>.5){ vec2 u=vR.xy/vR.w; vec3 vd=normalize(cameraPosition-vWp); float fr=.1+.75*pow(1.-max(vd.y,0.),3.5);
        float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); vec3 c=vec3(0.); float w=0.;
        for(int i=0;i<6;i++){ float a=(float(i)+n)*2.4, r=.0016+.0022*float(i); vec4 t=texture2D(rTex,u+vec2(cos(a)*.6,sin(a)*1.6)*r); c+=min(t.rgb,vec3(3.5)); w+=1.; }
        outgoingLight=mix(outgoingLight,c/w,fr*.62); }
      #include <opaque_fragment>`);
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(FW, FL), floorMat); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  // El lienzo tiene +z hacia abajo; el plano girado también.
  scene.add(floor);

  // ---------- Curva, cristal y estructura ----------
  const curve = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; curve.push([Math.sin(a) * S.R, Math.sin(a) * S.R + .001, (1 - Math.cos(a)) * S.R]); }
  const [cc, cx] = canvas(512, 512); cx.fillStyle = '#2a2e3a'; cx.fillRect(0, 0, 512, 512); cx.fillStyle = '#323745'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) cx.fillRect(i * 64, j * 64, 64, 64); cx.strokeStyle = '#161922'; cx.lineWidth = 5; cx.strokeRect(0, 0, 512, 512); cx.strokeStyle = '#59617a'; cx.lineWidth = 2; cx.strokeRect(6, 6, 500, 500);
  const curveT = new THREE.CanvasTexture(cc); curveT.wrapS = curveT.wrapT = THREE.RepeatWrapping; curveT.repeat.set(1, .32); curveT.colorSpace = THREE.SRGBColorSpace; curveT.anisotropy = 4;
  const ramp = new THREE.Mesh(sweep(curve, 12, 40), new THREE.MeshStandardMaterial({ map: curveT, roughness: .32, metalness: .55, side: THREE.DoubleSide })); ramp.receiveShadow = true; scene.add(ramp);
  const R = S.R, tube = (e, y, r) => { const o = outline(e, Math.max(.01, R + (e - R)), 10).map((p) => new V3(p[0], y, p[1])); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(o, true, 'catmullrom', .02), 220, r, 6, true); };
  // Línea de luz: naranja en un campo y azul en el otro.
  const lineMat = new THREE.ShaderMaterial({ uniforms: { a: { value: new THREE.Color(TEAM[0].glow) }, b: { value: new THREE.Color(TEAM[1].glow) }, k: { value: 2.6 } }, vertexShader: 'varying float z; void main(){ vec4 w=modelMatrix*vec4(position,1.); z=w.z; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: 'varying float z; uniform vec3 a,b; uniform float k; void main(){ gl_FragColor=vec4(mix(a,b,smoothstep(1.5,-1.5,z))*k,1.); }', toneMapped: false });
  scene.add(new THREE.Mesh(tube(R + .02, R + .05, .09), lineMat), new THREE.Mesh(tube(R + .02, S.H - 2.2, .07), lineMat));
  const glassMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, hit: { value: new V3(0, -99, 0) }, hk: { value: 0 }, a: lineMat.uniforms.a, b: lineMat.uniforms.b },
    vertexShader: 'varying vec3 w; varying vec2 u; void main(){ u=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 w; varying vec2 u; uniform float t,hk; uniform vec3 hit,a,b;
      float hx(vec2 p){ p=vec2(p.x*1.1547,p.y+p.x*.57735*0.); vec2 r=vec2(1.,1.732),h=r*.5; vec2 g=mod(p,r)-h,k=mod(p-h,r)-h; vec2 q=dot(g,g)<dot(k,k)?g:k; q=abs(q); return max(dot(q,normalize(r)),q.x); }
      void main(){ float e=smoothstep(.455,.5,hx(vec2(u.x*2.2,u.y*1.15))); vec3 c=mix(a,b,smoothstep(6.,-6.,w.z)); float near=1.-smoothstep(2.,13.,distance(w,cameraPosition)); float d=distance(w,hit); float rip=hk*smoothstep(1.6,0.,abs(d-(1.-hk)*13.));
      float al=.035+e*(.05+.16*near+rip*.9)+rip*.12; gl_FragColor=vec4(c*(.5+rip*2.2)+vec3(.12),al); }` });
  const wall = new THREE.Mesh(sweep([[R, R, R], [R, R, S.H - 2.2]], 10, 60), glassMat); wall.renderOrder = 4; scene.add(wall);

  // ---------- Canastas ----------
  const hoops = [0, 1].map((t) => {
    const g = new THREE.Group(), s = S.side(t), col = TEAM[t].main, bz = S.BOARD_Z - S.RIM_Z, bh = S.BOARD.y1 - S.BOARD.y0, by = (S.BOARD.y1 + S.BOARD.y0) / 2 - S.RIM_Y;
    const steel = new THREE.MeshStandardMaterial({ color: '#23262f', roughness: .35, metalness: .85 }), frame = new THREE.MeshStandardMaterial({ color: col, roughness: .35, metalness: .3 });
    const w = S.BOARD.hw, add = (geo, m, sh = true) => { const k = new THREE.Mesh(geo, m); k.castShadow = sh; g.add(k); return k; };
    add(mergeGeometries([box(w * 2 + .3, .22, .26, 0, by + bh / 2, bz), box(w * 2 + .3, .22, .26, 0, by - bh / 2, bz), box(.22, bh, .26, w, by, bz), box(.22, bh, .26, -w, by, bz)]), frame);
    const pane = add(new THREE.BoxGeometry(w * 2, bh, .08), new THREE.MeshPhysicalMaterial({ color: '#cfe6ff', roughness: .06, metalness: 0, transparent: true, opacity: .22, clearcoat: 1 }), false); pane.position.set(0, by, bz); pane.renderOrder = 5;
    add(mergeGeometries([box(2.5, .1, .02, 0, 1.75, bz - .06), box(2.5, .1, .02, 0, .35, bz - .06), box(.1, 1.5, .02, 1.2, 1.05, bz - .06), box(.1, 1.5, .02, -1.2, 1.05, bz - .06)]), hdr('#ffffff', 1.5), false);
    // Brazos hasta la pared.
    const arm = S.L - S.BOARD_Z + .4; add(mergeGeometries([box(.34, .34, arm, 1.7, by + 1, bz + arm / 2), box(.34, .34, arm, -1.7, by + 1, bz + arm / 2), box(.3, .3, arm * 1.1, 1.7, by - .6, bz + arm / 2, .32), box(.3, .3, arm * 1.1, -1.7, by - .6, bz + arm / 2, .32), box(4, .3, .3, 0, by + 1, bz + 1), box(1.1, .3, bz - S.RIM_R + .1, 0, -.05, (bz + S.RIM_R) / 2)]), steel);
    const ring = add(new THREE.TorusGeometry(S.RIM_R, .085, 12, 56), hdr(TEAM[t].glow, 1.9)); ring.rotation.x = Math.PI / 2;
    const halo = add(new THREE.RingGeometry(S.RIM_R + .12, S.RIM_R + .42, 56), new THREE.MeshBasicMaterial({ color: TEAM[t].glow, transparent: true, opacity: .5, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }), false); halo.rotation.x = Math.PI / 2;
    // Red: malla de hilos que se agita al encestar.
    const NN = 18, RR = 7, pos = new Float32Array(NN * (RR - 1) * 2 * 6), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const net = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .85 })); net.frustumCulled = false; g.add(net);
    const pt = (i, j, k) => { const f = j / (RR - 1), a = (i + (j % 2) * .5) / NN * Math.PI * 2, r = S.RIM_R * (1 - .42 * f + k * Math.sin(f * 3.1 + 1) * .35) * (1 + k * .25 * Math.sin(a * 3 + f * 4)); return [Math.cos(a) * r, -f * (2.1 - k * .9), Math.sin(a) * r]; };
    let sw = 0; const setNet = (k) => { let o = 0; for (let j = 0; j < RR - 1; j++) for (let i = 0; i < NN; i++) for (const d of [0, j % 2 ? 1 : -1]) { const a = pt(i, j, k), b = pt(i + d, j + 1, k); pos.set(a, o); pos.set(b, o + 3); o += 6; } geo.attributes.position.needsUpdate = true; }; setNet(0);
    g.position.set(0, S.RIM_Y, s * S.RIM_Z); if (s < 0) g.rotation.y = Math.PI; scene.add(g);
    return { g, halo, swish() { sw = 1; }, tick(dt, time, target) { halo.material.opacity = target ? .55 + .35 * Math.sin(time * 6) : .16; halo.scale.setScalar(target ? 1 + .06 * Math.sin(time * 6) : 1); if (sw > 0) { sw = Math.max(0, sw - dt * 1.3); setNet(Math.sin((1 - sw) * 16) * sw); } } };
  });

  // ---------- Placas de turbo ----------
  const pads = S.PADS.map((a) => {
    const g = new THREE.Group(), r = a.big ? 1.5 : .8;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, .08, a.big ? 6 : 24), new THREE.MeshStandardMaterial({ color: '#2b2f3b', metalness: .9, roughness: .3 })); base.position.y = .04; base.receiveShadow = true;
    const ring = new THREE.Mesh(new THREE.RingGeometry(r * .62, r * .8, a.big ? 6 : 28), hdr('#ffc02e', 2.2)); ring.rotation.x = -Math.PI / 2; ring.position.y = .095; if (a.big) ring.rotation.z = Math.PI / 6;
    g.add(base, ring); let orb = null; if (a.big) { orb = new THREE.Mesh(new THREE.IcosahedronGeometry(.55, 2), hdr('#ffae1a', 2.6)); orb.position.y = 1.35; const h = new THREE.Mesh(new THREE.TorusGeometry(.85, .03, 6, 40), hdr('#ffd36a', 1.8)); orb.add(h); g.add(orb); }
    g.position.set(...a.p); scene.add(g); return { ring, orb };
  });

  // ---------- Gradas y público ----------
  const rows = 13, prof = [[R + 3.2, R + 3.2, 1], [R + 3.2, R + 3.2, 4.6]]; for (let i = 0; i < rows; i++) { const e = R + 3.6 + i * 1.75, y = 4.6 + i * 1.25; prof.push([e, e, y], [e + 1.75, e + 1.75, y]); if (i < rows - 1) prof.push([e + 1.75, e + 1.75, y + 1.25]); }
  const stands = new THREE.Mesh(sweep(prof, 8, 80), new THREE.MeshStandardMaterial({ color: '#4a5268', roughness: .9, side: THREE.DoubleSide, flatShading: true })); scene.add(stands);
  const person = (() => {
    const cg = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
    const bd = new THREE.CapsuleGeometry(.24, .42, 1, 6); bd.translate(0, .5, 0); const hd = new THREE.SphereGeometry(.17, 6, 5); hd.translate(0, 1.1, 0); const arm = (s) => { const g = new THREE.CylinderGeometry(.065, .06, .56, 4, 1); g.rotateZ(-s * .45); g.translate(s * .35, .98, 0); return g; };
    // Color 0: ropa (se tiñe); color 1: piel.
    return mergeGeometries([cg(bd, [0, 0, 0]), cg(hd, [1, 1, 1]), cg(arm(1), [1, 1, 1]), cg(arm(-1), [1, 1, 1])]);
  })();
  const seats = []; const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  for (let i = 0; i < rows; i++) { const o = outline(R + 4.4 + i * 1.75, R + 4.4 + i * 1.75, 8); o.push(o[0]); for (let k = 0; k < o.length - 1; k++) { const a = o[k], b = o[k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(l / .82); for (let j = 0; j < n; j++) if (rnd() < .86) { const f = (j + .5) / n; seats.push([a[0] + (b[0] - a[0]) * f, 4.6 + i * 1.25, a[1] + (b[1] - a[1]) * f]); } } }
  const max = q.crowd, keep = Math.min(max, seats.length); for (let i = seats.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [seats[i], seats[j]] = [seats[j], seats[i]]; }
  const crowdU = { t: { value: 0 }, hype: { value: new THREE.Vector2(.15, .15) } };
  const crowdMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  crowdMat.onBeforeCompile = (s) => { Object.assign(s.uniforms, { cT: crowdU.t, cH: crowdU.hype });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float cT; uniform vec2 cH; attribute vec4 seed;').replace('#include <begin_vertex>', `#include <begin_vertex>
      float hy=seed.w>.5?cH.x:cH.y; float ph=seed.x*6.283; transformed.y+=abs(sin(cT*(3.+seed.x*2.+hy*5.)+ph))*(.06+hy*.55)*step(.25-hy,seed.y); if(color.r>.5&&position.y<1.05&&abs(position.x)>.1){ transformed.y-=(1.-clamp(hy*1.6+seed.y*.35,0.,1.))*.5; }`)
      .replace('#include <color_vertex>', 'vColor.rgb=color.r>.5?mix(vec3(.72,.44,.29),vec3(.26,.13,.075),seed.z):instanceColor;'); };
  const crowd = new THREE.InstancedMesh(person, crowdMat, keep), seed = new Float32Array(keep * 4), dm = new THREE.Object3D(), col = new THREE.Color();
  for (let i = 0; i < keep; i++) { const p = seats[i], t = p[2] > 0 ? 1 : 0; dm.position.set(...p); dm.lookAt(0, p[1], p[2] * .6); dm.scale.setScalar(.92 + rnd() * .2); dm.updateMatrix(); crowd.setMatrixAt(i, dm.matrix); const fan = t ? 0 : 1; col.set(rnd() < .72 ? TEAM[fan].main : ['#e9ecf2', '#2b3040', '#ffc53a', '#7b8395'][Math.floor(rnd() * 4)]).multiplyScalar(.55 + rnd() * .45); crowd.setColorAt(i, col); seed.set([rnd(), rnd(), rnd(), fan === 0 ? 1 : 0], i * 4); }
  person.setAttribute('seed', new THREE.InstancedBufferAttribute(seed, 4)); crowd.frustumCulled = false; scene.add(crowd);

  // ---------- Bandas luminosas ----------
  const [lc, lx] = canvas(2048, 64), ledT = new THREE.CanvasTexture(lc); ledT.wrapS = THREE.RepeatWrapping; ledT.colorSpace = THREE.SRGBColorSpace;
  const led = (txt, a, b) => { lx.fillStyle = '#07090f'; lx.fillRect(0, 0, 2048, 64); lx.font = 'italic 900 50px "Barlow Condensed", Impact, sans-serif'; lx.textBaseline = 'middle'; let x = 20, i = 0; while (x < 2048) { const w = lx.measureText(txt).width + 70; if (x + w > 2060) break; lx.fillStyle = i % 2 ? a : b; lx.fillText(txt, x, 35); lx.fillRect(x + w - 48, 14, 14, 36); x += w; i++; } ledT.needsUpdate = true; };
  led('MOTO DUNK', '#ffb27a', '#8fd0ff');
  const ledMat = new THREE.MeshBasicMaterial({ map: ledT, side: THREE.DoubleSide, color: new THREE.Color(1.7, 1.7, 1.7), toneMapped: false });
  const band = sweep([[R + 3.1, R + 3.1, 3.1], [R + 3.1, R + 3.1, 4.5]], 8, 6); { const u = band.attributes.uv; let m = 0; for (let i = 0; i < u.count; i++) m = Math.max(m, u.getY(i)); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i), u.getY(i) / m); } scene.add(new THREE.Mesh(band, ledMat));
  const top = R + 3.6 + rows * 1.75, topY = 4.6 + rows * 1.25;
  const band2 = sweep([[top + .2, top, topY + 1], [top + .2, top, topY + 2.6]], 8, 5); { const u = band2.attributes.uv; let m = 0; for (let i = 0; i < u.count; i++) m = Math.max(m, u.getY(i)); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i), u.getY(i) / m); } scene.add(new THREE.Mesh(band2, ledMat));
  // Cubierta con costillas y focos.
  const roof = new THREE.Mesh(sweep([[top + 3, top, topY - 1], [top + 3, top, topY + 6], [top - 9, top - 6, topY + 9.5]], 8, 40), new THREE.MeshStandardMaterial({ color: '#20242f', roughness: .6, metalness: .6, side: THREE.DoubleSide })); scene.add(roof);
  const rib = [], lampG = [], lampP = []; outline(top - 9, top - 6, 5).forEach((p, i, a) => { const n = a[(i + 1) % a.length], l = Math.hypot(n[0] - p[0], n[1] - p[1]), k = Math.max(1, Math.round(l / 11)); for (let j = 0; j < k; j++) { const x = p[0] + (n[0] - p[0]) * j / k, z = p[1] + (n[1] - p[1]) * j / k, an = Math.atan2(x, z * .7); lampG.push(box(4.2, 1.5, .3, x * .985, topY + 9, z * .985, -.55, 0, 0).applyMatrix4(new THREE.Matrix4())); lampP.push(new V3(x * .98, topY + 8.8, z * .98)); rib.push(box(.4, .6, 13, x * 1.09, topY + 8.2, z * 1.07, 0, an, 0)); } });
  scene.add(new THREE.Mesh(mergeGeometries(rib), new THREE.MeshStandardMaterial({ color: '#4a5166', metalness: .8, roughness: .4 })), new THREE.Mesh(mergeGeometries(lampG), hdr('#fff2dc', 5)));
  // Destello de los focos.
  const [fc, fx] = canvas(128, 128); { const g = fx.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.12, 'rgba(255,240,215,.55)'); g.addColorStop(.4, 'rgba(255,215,170,.12)'); g.addColorStop(1, 'rgba(255,200,150,0)'); fx.fillStyle = g; fx.fillRect(0, 0, 128, 128); }
  const flares = new THREE.Points(new THREE.BufferGeometry().setFromPoints(lampP), new THREE.PointsMaterial({ map: new THREE.CanvasTexture(fc), size: 13, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .4, fog: false })); scene.add(flares);

  // ---------- Pantallas gigantes ----------
  const [jc, jx] = canvas(1024, 448), jt = new THREE.CanvasTexture(jc); jt.colorSpace = THREE.SRGBColorSpace;
  const jm = new THREE.MeshBasicMaterial({ map: jt, color: new THREE.Color(1.5, 1.5, 1.5), toneMapped: false }), jf = new THREE.MeshStandardMaterial({ color: '#15171e', metalness: .7, roughness: .4 });
  for (const s of [1, -1]) { const g = new THREE.Group(), f = new THREE.Mesh(new THREE.BoxGeometry(27, 12.2, 1), jf), p = new THREE.Mesh(new THREE.PlaneGeometry(26, 11.4), jm); p.position.z = .52; g.add(f, p); g.position.set(0, topY + 1.2, s * (S.L + top - R - 7)); if (s > 0) g.rotation.y = Math.PI; g.rotation.order = 'YXZ'; g.rotation.x = .16; scene.add(g); }
  const F = (n) => `italic 900 ${n}px "Barlow Condensed", Impact, sans-serif`;
  function board(a, b, time, big) {
    jx.fillStyle = '#0b0d14'; jx.fillRect(0, 0, 1024, 448); jx.textAlign = 'center'; jx.textBaseline = 'middle';
    if (big) { jx.fillStyle = big[1]; jx.fillRect(0, 0, 1024, 448); jx.fillStyle = '#fff'; jx.font = F(250); jx.fillText(big[0], 512, 240, 980); } else { jx.fillStyle = TEAM[0].main; jx.fillRect(0, 0, 350, 448); jx.fillStyle = TEAM[1].main; jx.fillRect(674, 0, 350, 448); jx.fillStyle = '#fff'; jx.font = F(330); jx.fillText(a, 172, 245, 330); jx.fillText(b, 848, 245, 330); jx.font = F(140); jx.fillText(time, 512, 235, 300); }
    jt.needsUpdate = true;
  }
  board(0, 0, '2:00');

  // ---------- Luz ----------
  const key = new THREE.DirectionalLight('#fff0dc', 2.5); key.position.set(16, 52, 22); key.castShadow = q.shadow > 0;
  if (q.shadow) { key.shadow.mapSize.set(q.shadow, q.shadow); Object.assign(key.shadow.camera, { left: -40, right: 40, top: 42, bottom: -42, near: 10, far: 95 }); key.shadow.bias = -.0006; key.shadow.normalBias = .04; key.shadow.radius = 3; }
  const rimL = new THREE.DirectionalLight('#ff8b4a', 1.1); rimL.position.set(-40, 14, -30); const fill = new THREE.HemisphereLight('#8fa4ff', '#b8774a', 1.15); scene.add(key, rimL, fill);
  // El propio estadio, fotografiado desde el centro, es lo que se refleja en las motos.
  crowd.visible = false; const pm = new THREE.PMREMGenerator(renderer), hide = wall.visible; wall.visible = false; const cube = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }), cc2 = new THREE.CubeCamera(.5, 400, cube); cc2.position.set(0, 5, 0); cc2.update(renderer, scene); scene.environment = pm.fromCubemap(cube.texture).texture; scene.environmentIntensity = 1.25; cube.dispose(); pm.dispose(); crowd.visible = true; wall.visible = hide;

  return { floor, crowd, crowdMax: keep, refl, hoops, pads, glassMat, crowdU, led, board, ledT, flares, key,
    tick(dt, time, m) { glassMat.uniforms.t.value = time; glassMat.uniforms.hk.value = Math.max(0, glassMat.uniforms.hk.value - dt * 1.4); crowdU.t.value = time; const h = crowdU.hype.value; h.x += (.12 - h.x) * Math.min(1, dt * .5); h.y += (.12 - h.y) * Math.min(1, dt * .5); ledT.offset.x = time * .02 % 1;
      pads.forEach((p, i) => { const on = !m || m.pads[i].t <= 0; p.ring.material.color.set('#ffc02e').multiplyScalar(on ? 2.2 : .12); if (p.orb) { p.orb.visible = on; p.orb.position.y = 1.35 + Math.sin(time * 2 + i) * .12; p.orb.rotation.set(time * 1.3, time, 0); } }); } };
}
