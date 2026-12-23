import * as THREE from 'three';

/** Pooled, instanced particles. The oldest one always pays for the newest. */
export class Bits {
  readonly mesh: THREE.InstancedMesh;
  private d: Float32Array; private head = 0; private alive = 0;
  private static S = 14; // x y z vx vy vz rx ry spin size life max sx sz
  private m = new THREE.Matrix4(); private e = new THREE.Euler(); private q = new THREE.Quaternion(); private p = new THREE.Vector3(); private s = new THREE.Vector3(); private c = new THREE.Color();
  gravity = 30; bounce = 0.42; grow = 0; drag = 0; limit: number;

  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, readonly cap: number, shadow = false) {
    this.mesh = new THREE.InstancedMesh(geo, mat, cap); this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.castShadow = shadow;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < cap; i++) this.mesh.setColorAt(i, this.c.set(0xffffff));
    this.d = new Float32Array(cap * Bits.S); this.limit = cap;
  }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number, color: number, sx = 1, sz = 1): void {
    const i = this.head; this.head = (this.head + 1) % this.limit;
    this.d.set([x, y, z, vx, vy, vz, Math.random() * 6, Math.random() * 6, (Math.random() - 0.5) * 22, size, life, life, sx, sz], i * Bits.S);
    this.mesh.setColorAt(i, this.c.set(color)); this.mesh.instanceColor!.needsUpdate = true;
  }
  update(dt: number): void {
    const d = this.d, S = Bits.S; let top = 0; this.alive = 0;
    for (let i = 0; i < this.cap; i++) {
      const o = i * S; if (d[o + 11] === 0) continue;
      d[o + 10] -= dt;
      if (d[o + 10] <= 0) { d[o + 11] = 0; this.m.makeScale(0, 0, 0); this.mesh.setMatrixAt(i, this.m); top = i + 1; continue; }
      this.alive++; top = i + 1;
      d[o + 4] -= this.gravity * dt;
      const k = this.drag ? Math.exp(-this.drag * dt) : 1; d[o + 3] *= k; d[o + 5] *= k; if (this.drag) d[o + 4] *= k;
      d[o] += d[o + 3] * dt; d[o + 1] += d[o + 4] * dt; d[o + 2] += d[o + 5] * dt;
      const f = d[o + 10] / d[o + 11], size = d[o + 9] * (this.grow ? (1 - f * f) * this.grow + 0.5 : 1) * Math.min(1, f * 3.4);
      if (this.gravity > 0 && d[o + 1] < size * 0.5 && d[o + 4] < 0) { d[o + 1] = size * 0.5; d[o + 4] *= -this.bounce; d[o + 3] *= 0.7; d[o + 5] *= 0.7; d[o + 8] *= 0.6; }
      d[o + 6] += d[o + 8] * dt; d[o + 7] += d[o + 8] * 0.7 * dt;
      this.m.compose(this.p.set(d[o], d[o + 1], d[o + 2]), this.q.setFromEuler(this.e.set(d[o + 6], d[o + 7], 0)), this.s.set(size * d[o + 12], size, size * d[o + 13]));
      this.mesh.setMatrixAt(i, this.m);
    }
    this.mesh.count = top; this.mesh.instanceMatrix.needsUpdate = true;
  }
  get active(): number { return this.alive; }
}
