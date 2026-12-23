import * as THREE from 'three';
import { shared } from './materials';

/** Soft, lit, dissolving puffs. Same pooling rules as Bits: the oldest pays for the newest. */
export class Smoke {
  readonly mesh: THREE.Mesh; private pos: THREE.InstancedBufferAttribute; private col: THREE.InstancedBufferAttribute; private d: Float32Array; private head = 0; private alive = 0; private c = new THREE.Color();
  constructor(readonly cap: number) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pos = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.col = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.pos.setUsage(THREE.DynamicDrawUsage); this.col.setUsage(THREE.DynamicDrawUsage);
    const seed = new Float32Array(cap * 2); for (let i = 0; i < cap * 2; i++) seed[i] = Math.random();
    g.setAttribute('iPos', this.pos); g.setAttribute('iCol', this.col); g.setAttribute('iSeed', new THREE.InstancedBufferAttribute(seed, 2)); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: shared,
      vertexShader: 'attribute vec4 iPos; attribute vec4 iCol; attribute vec2 iSeed; varying vec2 q; varying vec4 vc; varying vec2 sd; varying vec3 ld; varying float wy; uniform vec3 uSun; void main(){ q = position.xy; vc = iCol; sd = iSeed; ld = (viewMatrix * vec4(uSun, 0.0)).xyz; vec4 p = viewMatrix * vec4(iPos.xyz, 1.0); float a = iSeed.x * 6.28 + (1.0 - iCol.a) * (iSeed.y - 0.5) * 2.5, s = sin(a), c = cos(a); q = position.xy; wy = iPos.y + (q.x * viewMatrix[1][0] + q.y * viewMatrix[1][1]) * iPos.w * 1.5; p.xy += q * iPos.w * 1.5; q = mat2(c, s, -s, c) * q; ld.xy = mat2(c, s, -s, c) * ld.xy; gl_Position = projectionMatrix * p; }',
      fragmentShader: `uniform sampler2D uNoise; uniform vec3 uSunCol, uAmb; varying vec2 q; varying vec4 vc; varying vec2 sd; varying vec3 ld; varying float wy;
        float f(vec2 p){ return texture2D(uNoise, p).r * 0.55 + texture2D(uNoise, p * 2.7 + 0.3).g * 0.3 + texture2D(uNoise, p * 6.1).a * 0.15; }
        void main(){ vec2 uvn = q * 0.17 + sd; float life = vc.a, n = f(uvn), r = length(q), dens = (1.0 - smoothstep(0.1, 1.0, r)) * 1.5 + (n - 0.5) * 1.7 - 0.25 - (1.0 - life) * 0.75;
          float a = clamp(dens, 0.0, 1.0) * smoothstep(0.0, 0.25, life) * smoothstep(0.0, 0.9, wy) * (1.0 - smoothstep(0.85, 1.0, r)); if (a < 0.008) discard;
          vec2 ls = normalize(ld.xy + 1e-4) * 0.05; float l = clamp(0.5 + (n - f(uvn + ls)) * 2.4 + dot(q, normalize(ld).xy) * 0.35, 0.0, 1.0);
          float hot = max(vc.r, max(vc.g, vc.b)); vec3 col = hot > 1.05 ? vc.rgb * (0.12 + pow(clamp(dens, 0.0, 1.0), 2.0) * 1.5) : vc.rgb * (uAmb * 0.9 + uSunCol * l * 0.95);
          gl_FragColor = vec4(col, a * (hot > 1.05 ? 0.95 : 0.62));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4;
    this.d = new Float32Array(cap * 12);
  }
  /** `heat` > 1 makes it glow, then cool down to soot. */
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number, color: number, heat = 1): void {
    const i = this.head; this.head = (this.head + 1) % this.cap; this.c.set(color); this.d.set([x, y, z, vx, vy, vz, size, life, life, heat, 0, 0], i * 12); this.col.setXYZW(i, this.c.r, this.c.g, this.c.b, 1); this.d[i * 12 + 10] = color;
  }
  update(dt: number): void {
    const d = this.d; let top = 0; this.alive = 0;
    for (let i = 0; i < this.cap; i++) {
      const o = i * 12; if (d[o + 8] === 0) continue; d[o + 7] -= dt; if (d[o + 7] <= 0) { d[o + 8] = 0; this.pos.setW(i, 0); top = i + 1; continue; }
      this.alive++; top = i + 1; const k = Math.exp(-2.4 * dt); d[o + 3] *= k; d[o + 4] = d[o + 4] * k + 1.4 * dt; d[o + 5] *= k; d[o] += d[o + 3] * dt; d[o + 1] += d[o + 4] * dt; d[o + 2] += d[o + 5] * dt;
      const f = d[o + 7] / d[o + 8], s = d[o + 6] * (0.7 + (1 - f * f) * 1.35); this.pos.setXYZW(i, d[o], Math.max(d[o + 1], s * 0.45), d[o + 2], s);
      if (d[o + 9] > 1) { const h = Math.max(0, f * 1.7 - 0.7), q = 1 + (d[o + 9] - 1) * h; this.c.set(d[o + 10]); if (h <= 0) this.c.lerp(SOOT, 0.75); this.col.setXYZW(i, this.c.r * q, this.c.g * q, this.c.b * q, f); } else this.col.setW(i, f);
    }
    (this.mesh.geometry as THREE.InstancedBufferGeometry).instanceCount = top; this.pos.needsUpdate = this.col.needsUpdate = true;
  }
  get active(): number { return this.alive; }
}
const SOOT = new THREE.Color(0x2c2a28);
