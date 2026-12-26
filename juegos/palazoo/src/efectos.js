/* Partículas, estelas, confeti y onda de choque. */
import * as THREE from 'three';

const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.35, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();

export class Sparks {
  constructor(scene, n, blending) {
    this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ t: 0 }));
    const g = this.g = new THREE.BufferGeometry(); this.pos = new Float32Array(n * 3); this.col = new Float32Array(n * 4); this.sz = new Float32Array(n);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('c', new THREE.BufferAttribute(this.col, 4)); g.setAttribute('s', new THREE.BufferAttribute(this.sz, 1));
    this.u = { m: { value: tex }, h: { value: 600 } };
    const k = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending, toneMapped: false,
      vertexShader: 'attribute vec4 c; attribute float s; varying vec4 v; uniform float h; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(260.,s*h/-p.z); }',
      fragmentShader: 'uniform sampler2D m; varying vec4 v; void main(){ float a=texture2D(m,gl_PointCoord).a*v.a; if(a<.004) discard; gl_FragColor=vec4(v.rgb,a); }' }));
    k.frustumCulled = false; k.renderOrder = 6; scene.add(k);
  }
  add(p, v, life, size, c0, c1, o = {}) { const q = this.p[this.i]; this.i = (this.i + 1) % this.n; Object.assign(q, { x: p[0], y: p[1], z: p[2], vx: v[0], vy: v[1], vz: v[2], t: life, l: life, s: size, c0, c1, g: o.g || 0, drag: o.drag || 0, grow: o.grow || 0, a: o.a === undefined ? 1 : o.a }); }
  tick(dt) {
    for (let i = 0; i < this.n; i++) { const q = this.p[i]; if (q.t <= 0) { this.sz[i] = 0; this.col[i * 4 + 3] = 0; continue; }
      q.t -= dt; const d = Math.exp(-q.drag * dt); q.vx *= d; q.vy = q.vy * d - q.g * dt; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .05) { q.y = .05; q.vy *= -.4; }
      const f = Math.max(0, q.t / q.l), k = 1 - f; this.pos[i * 3] = q.x; this.pos[i * 3 + 1] = q.y; this.pos[i * 3 + 2] = q.z; this.sz[i] = q.s * (1 + q.grow * k);
      for (let j = 0; j < 3; j++) this.col[i * 4 + j] = q.c0[j] * f + q.c1[j] * k; this.col[i * 4 + 3] = q.a * Math.min(1, f * 1.6); }
    for (const k of ['position', 'c', 's']) this.g.attributes[k].needsUpdate = true;
  }
}

/** Cinta de luz que deja la moto. */
export class Trail {
  constructor(scene, color, n = 34) {
    this.n = n; this.pts = []; this.pos = new Float32Array(n * 6); this.al = new Float32Array(n * 2); const g = this.g = new THREE.BufferGeometry(), ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('a', new THREE.BufferAttribute(this.al, 1)); g.setIndex(ix);
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(color).multiplyScalar(1.7) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute float a; varying float v; void main(){ v=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(c,v*v*.8); }', toneMapped: false }));
    this.m.frustumCulled = false; this.m.renderOrder = 5; scene.add(this.m);
  }
  clear() { this.pts.length = 0; }
  tick(p, side, on, w = .13) {
    this.pts.unshift({ p, s: side, a: on ? 1 : 0, w }); if (this.pts.length > this.n) this.pts.pop();
    for (let i = 0; i < this.n; i++) { const q = this.pts[Math.min(i, this.pts.length - 1)], f = 1 - i / this.n; for (let k = 0; k < 3; k++) { this.pos[i * 6 + k] = q.p[k] + q.s[k] * q.w * f; this.pos[i * 6 + 3 + k] = q.p[k] - q.s[k] * q.w * f; } this.al[i * 2] = this.al[i * 2 + 1] = i < this.pts.length ? q.a * f : 0; }
    this.g.attributes.position.needsUpdate = this.g.attributes.a.needsUpdate = true;
  }
}

export class Confetti {
  constructor(scene, n = 420) { this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ t: 0 })); this.o = new THREE.Object3D(); this.m = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .32), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .35, metalness: .3 }), n); this.c = new THREE.Color(); for (let i = 0; i < n; i++) this.m.setColorAt(i, this.c.set('#fff')); this.m.frustumCulled = false; this.m.count = n; scene.add(this.m); this.tick(0); }
  clear() { for (const q of this.p) q.t = 0; }
  burst(p, cols, n, pow = 15) { for (let k = 0; k < n; k++) { const a = Math.random() * 6.283, r = Math.random(), q = this.p[this.i]; Object.assign(q, { x: p[0], y: p[1], z: p[2], vx: Math.cos(a) * r * pow, vy: 5 + Math.random() * pow, vz: Math.sin(a) * r * pow, t: 3 + Math.random() * 2, a: Math.random() * 6, b: Math.random() * 6, w: 4 + Math.random() * 9 }); this.m.setColorAt(this.i, this.c.set(cols[k % cols.length])); this.i = (this.i + 1) % this.n; } this.m.instanceColor.needsUpdate = true; }
  tick(dt) { for (let i = 0; i < this.n; i++) { const q = this.p[i], o = this.o; if (q.t > 0) { q.t -= dt; const d = Math.exp(-1.7 * dt); q.vx *= d; q.vz *= d; q.vy = q.vy * d - 7 * dt; q.x += q.vx * dt; q.y = Math.max(.04, q.y + q.vy * dt); q.z += q.vz * dt; if (q.y > .05) { q.a += q.w * dt; q.b += q.w * .6 * dt; } o.position.set(q.x, q.y, q.z); o.rotation.set(q.a, q.b, 0); o.scale.setScalar(Math.min(1, q.t)); } else { o.position.set(0, -20, 0); o.scale.setScalar(0); } o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); } this.m.instanceMatrix.needsUpdate = true; }
}

export class Shock {
  constructor(scene) {
    this.t = 0; this.u = { k: { value: 0 }, c: { value: new THREE.Color() } };
    const mat = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, vertexShader: 'varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 n,v; uniform float k; uniform vec3 c; void main(){ float f=pow(1.-abs(dot(n,v)),2.4); gl_FragColor=vec4(c*1.3,f*.7*(1.-k)*(1.-k)); }' });
    this.s = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), mat); this.r = new THREE.Mesh(new THREE.TorusGeometry(1, .02, 8, 90), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); this.r.rotation.x = Math.PI / 2;
    this.l = new THREE.PointLight('#fff', 0, 60, 1.6); scene.add(this.s, this.r, this.l); this.tick(0);
  }
  fire(p, c, big) { this.t = 1; this.big = big; this.u.c.value.set(c); this.r.material.color.set(c).multiplyScalar(1.6); this.l.color.set(c); for (const o of [this.s, this.r, this.l]) o.position.set(...p); }
  tick(dt) { this.t = Math.max(0, this.t - dt * 1.15); const k = 1 - this.t, e = 1 - Math.pow(1 - k, 3), on = this.t > 0; this.s.visible = this.r.visible = on; this.u.k.value = k; this.s.scale.setScalar(.5 + e * (this.big ? 11 : 6)); this.r.scale.setScalar(.5 + e * (this.big ? 20 : 11)); this.r.material.opacity = 1 - k; this.l.intensity = on ? this.t * this.t * (this.big ? 420 : 200) : 0; }
}
