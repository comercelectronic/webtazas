import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BAL } from '../config/balance';
import { OBJECTS, objDef, type Part } from '../config/objects';
import { WORLDS } from '../config/worlds';
import { clamp, damp } from '../core/rng';
import type { Sim } from '../sim/sim';
import type { Boss, Enemy, Ev, Obj } from '../sim/types';
import { Bits } from './bits';
import { BOSS_PARTS, ENEMY_PARTS, GOAT, GOAT_PAD, GOLD_GNOME } from './cast';
import { Environment, gradeOf } from './environment';
import { eyeGeo, geoFrom, meshFrom, setDetail } from './geo';
import { BubbleMat, canvasTex, FlameMat, floorMat, glow, shared, toon, usePbr } from './materials';
import { Post } from './post';
import { Smoke } from './smoke';
import { TINTS, tintBase, tintOf } from './tints';
import { VehicleView, type Cosmetics } from './vehicles';

export type Quality = 'low' | 'medium' | 'high';
const QUALITY = {
  low: { dpr: 1, shadow: 0, chunks: 110, puffs: 40, far: 105, detail: 0, eyes: 110, tufts: 0, post: false, ao: false, msaa: 0 },
  medium: { dpr: 1.25, shadow: 1024, chunks: 240, puffs: 90, far: 135, detail: 1, eyes: 200, tufts: 0.45, post: true, ao: false, msaa: 2 },
  high: { dpr: 1.75, shadow: 2048, chunks: 480, puffs: 170, far: 175, detail: 2, eyes: 320, tufts: 1, post: true, ao: true, msaa: 4 },
} as const;

const COL = new THREE.Color(), V = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), S = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), AX = new THREE.Vector3(), E = new THREE.Euler();
const TRAILS: Record<string, number[]> = { none: [], sun: [0xffd21f, 0xff8a1f], rainbow: [0xf23b4b, 0xff8a1f, 0xffd21f, 0x4cc94a, 0x2f8dff, 0x8a3ffc], slime: [0x6fe04a], candy: [0xff7ac0, 0xffffff], neon: [0x18f0ff, 0xff3df0] };
const JOY = [0xffd21f, 0xff7ac0, 0x18f0ff, 0x6fe04a, 0xff8a1f, 0x8a3ffc];

let dot: THREE.CanvasTexture | null = null;
const softDot = (): THREE.CanvasTexture => (dot ??= canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,.62)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }));
const coinMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.75, roughness: 0.22, emissive: 0xffa010, emissiveIntensity: 0.45 });
/** Purple room, three softboxes. Used for the garage and for every menu portrait. */
const studio = (): THREE.Scene => { const s = new THREE.Scene(); s.background = new THREE.Color(0x5a3ab0); for (const [x, y, z, w, h, k, c] of [[14, 18, 14, 16, 10, 7, 0xfff0d8], [-20, 12, 8, 10, 14, 4, 0xa0c8ff], [0, 8, -22, 26, 5, 5, 0xff9ad8]] as const) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); } return s; };

interface Actor { g: THREE.Group; m: THREE.Mesh; eyes: THREE.Mesh[]; tag?: THREE.Sprite; hp?: THREE.Sprite; seen: boolean }

export class View {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene(); private post!: Post; private usePost = true; private boost = 0; private shade!: THREE.InstancedMesh;
  readonly camera = new THREE.PerspectiveCamera(58, 1, 0.3, 700);
  quality: Quality = 'medium';
  reduceMotion = false;
  resScale = 1;
  autoRes = true;
  vehicle: VehicleView | null = null;
  env: Environment | null = null;
  private types = new Map<number, THREE.InstancedMesh>();
  private palettes = new Map<number, number[]>();
  private eyeS!: THREE.InstancedMesh; private eyeB!: THREE.InstancedMesh;
  private coins!: THREE.InstancedMesh; private hearts!: THREE.InstancedMesh;
  private chunks!: Bits; private puffs!: Smoke; private sparks!: Bits; private fun!: Bits;
  private sun = new THREE.DirectionalLight(0xffffff, 2.6); private hemi = new THREE.HemisphereLight(0xffffff, 0x88aa66, 1.7);
  private rings: { m: THREE.Mesh; t: number; T: number; r: number }[] = [];
  private warns: THREE.Mesh[] = []; private shots: THREE.InstancedMesh; private lane: THREE.Mesh;
  private actors = new Map<number, Actor>(); private bossA: Actor | null = null;
  private goat!: THREE.Mesh; private gnomes: THREE.Group[] = []; private arrow: THREE.Mesh; private blob: THREE.Mesh; private bubble: THREE.Mesh; private flame: THREE.Mesh;
  private trail: { mesh: THREE.Mesh; pts: { x: number; y: number; z: number; r: number }[]; colors: number[] } | null = null;
  private fr = new THREE.Frustum(); private sph = new THREE.Sphere();
  private camPos = new THREE.Vector3(0, 8, -14); private look = new THREE.Vector3(); private camH = 0; private fov = 58; private shake = 0; private kick = 0; private bossLook = 0;
  private sim: Sim | null = null; private time = 0; private cos: Cosmetics; private paint: number | null = null;
  private evo = 0; private oldScale = 1; private ms = 16; private msT = 0;
  private stage: THREE.Group | null = null; stageVehicle: VehicleView | null = null; private stageSpin = 0.6; stageDrag = 0;

  constructor(readonly canvas: HTMLCanvasElement, cos: Cosmetics) {
    this.cos = cos;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.post = new Post(this.renderer);
    this.renderer.shadowMap.type = THREE.PCFShadowMap; this.sun.shadow.radius = 2.4;
    this.scene.add(this.sun, this.sun.target, this.hemi, this.camera);
    this.sun.shadow.bias = -0.0016; this.sun.shadow.normalBias = 0.2;
    this.arrow = new THREE.Mesh(geoFrom([{ k: 'c', c: 0xffd21f, s: [0, 0.55, 1.3], p: [0, 0, 0.5], r: [1.5708, 0, 0], n: 4 }, { k: 'b', c: 0xffd21f, s: [0.4, 0.3, 0.9], p: [0, 0, -0.5] }], false), glow);
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1d1233, map: softDot(), transparent: true, opacity: 0.32, depthWrite: false }));
    this.bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 26), new BubbleMat(0x9fd0ff)); this.bubble.visible = false;
    this.flame = new THREE.Mesh(geoFrom([{ k: 'c', c: 0xffe14a, s: [0.02, 0.42, 2.4], p: [0, 0, -1.2], r: [-1.5708, 0, 0], n: 12 }], false), new FlameMat(0xffa02a)); this.flame.visible = false;
    this.shots = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xff5a1f, flatShading: true, emissive: 0xff4010, emissiveIntensity: 2 }), 32); this.shots.frustumCulled = false; this.shots.count = 0;
    const warnMat = new THREE.MeshBasicMaterial({ color: 0xf23b4b, transparent: true, opacity: 0.45, depthWrite: false });
    this.lane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5), warnMat.clone()); this.lane.visible = false;
    for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2), warnMat.clone()); m.visible = false; this.warns.push(m); this.scene.add(m); }
    for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(0.78, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.visible = false; this.rings.push({ m, t: 1, T: 1, r: 1 }); this.scene.add(m); }
    this.scene.add(this.arrow, this.blob, this.bubble, this.flame, this.shots, this.lane);
  }

  // ───────────────────────────── setup
  setQuality(q: Quality): void {
    this.quality = q; const c = QUALITY[q];
    setDetail(c.detail); usePbr(c.post); this.usePost = c.post && Post.supported(this.renderer); this.post.useAo = c.ao; this.renderer.toneMapping = this.usePost ? THREE.NoToneMapping : THREE.NeutralToneMapping;
    this.renderer.shadowMap.enabled = this.sun.castShadow = c.shadow > 0;
    if (c.shadow) { this.sun.shadow.mapSize.set(c.shadow, c.shadow); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    this.resize();
  }
  resize(): void {
    const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, QUALITY[this.quality].dpr) * this.resScale);
    this.renderer.setSize(w, h, false); if (this.usePost) this.post.size(this.canvas.width, this.canvas.height, QUALITY[this.quality].msaa);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  setCosmetics(c: Cosmetics, paint: number | null): void { this.cos = c; this.paint = paint; if (this.sim) this.makeVehicle(this.sim.prof.vehicle); this.makeTrail(); }

  private makeVehicle(id: string): void { this.vehicle?.dispose(); this.vehicle = new VehicleView(id, this.cos, this.paint); this.scene.add(this.vehicle.root); }
  private makeTrail(): void {
    if (this.trail) { this.scene.remove(this.trail.mesh); this.trail.mesh.geometry.dispose(); this.trail = null; }
    const colors = TRAILS[this.cos.trail] ?? []; if (!colors.length) return;
    const N = 34, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
    const idx: number[] = []; for (let i = 0; i < N - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(idx);
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.85, color: new THREE.Color(1.6, 1.6, 1.6) })); mesh.frustumCulled = false; this.scene.add(mesh);
    this.trail = { mesh, pts: [], colors };
  }

  load(sim: Sim): void {
    this.unload(); this.hideStage();
    this.sim = sim; const w = WORLDS[sim.cfg.world], c = QUALITY[this.quality];
    this.env = new Environment(this.renderer, sim.cfg.world, sim.zones, sim.cfg.seed, c.tufts, sim.goat); this.scene.add(this.env.group);
    this.scene.fog = new THREE.Fog(w.fog, c.far * 0.6, c.far * (w.id === 'frozen' ? 3.2 : 2.4));
    this.sun.color.set(w.sun); this.sun.intensity = w.intensity; this.hemi.color.set(w.ambient); this.hemi.groundColor.set(w.ground.base); this.light(w.sun, w.intensity, w.ambient, w.ground.base, this.env.env); const gr = gradeOf(w), f = this.post.final.uniforms; f.uExp.value = gr.exp; f.uLift.value.set(gr.lift); f.uNear.value = 60; f.uFar.value = c.far * 1.5; this.renderer.toneMappingExposure = gr.exp;

    const count = new Map<number, number>(); for (const o of sim.objs) count.set(o.def, (count.get(o.def) ?? 0) + 1);
    count.forEach((n, i) => {
      const m = new THREE.InstancedMesh(geoFrom(OBJECTS[i].parts, true, undefined, { mat: OBJECTS[i].mat, tint: tintBase(OBJECTS[i].id) }), toon, n); m.castShadow = m.receiveShadow = c.shadow > 0; if (TINTS[OBJECTS[i].id]) { m.setColorAt(0, new THREE.Color(1, 1, 1)); m.instanceColor!.setUsage(THREE.DynamicDrawUsage); } m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.types.set(i, m); this.scene.add(m);
      this.palettes.set(i, [...new Set(OBJECTS[i].parts.map((p) => p.c))].slice(0, 5));
    });
    const im = (g: THREE.BufferGeometry, mat: THREE.Material, n: number): THREE.InstancedMesh => { const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.scene.add(m); return m; };
    { const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mt = new THREE.MeshBasicMaterial({ color: 0x1d1233, map: softDot(), transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); this.shade = im(g, mt, sim.objs.length + 40); this.shade.renderOrder = 1; }
    this.eyeS = im(eyeGeo('scared'), toon, c.eyes); this.eyeB = im(eyeGeo('bored'), toon, c.eyes);
    this.coins = im(geoFrom([{ k: 'c', c: 0xffd21f, s: [0.42, 0.42, 0.14], p: [0, 0, 0], r: [1.5708, 0, 0], n: 12 }, { k: 'c', c: 0xffa51f, s: [0.27, 0.27, 0.18], p: [0, 0, 0], r: [1.5708, 0, 0], n: 12 }], false), coinMat, 150);
    this.hearts = im(geoFrom([{ k: 's', c: 0xff4d6e, s: [0.35, 0.35, 0.25], p: [-0.24, 0.2, 0] }, { k: 's', c: 0xff4d6e, s: [0.35, 0.35, 0.25], p: [0.24, 0.2, 0] }, { k: 'c', c: 0xff4d6e, s: [0.52, 0.02, 0.7], p: [0, -0.25, 0], n: 8 }], false), toon, 12);

    this.chunks = new Bits(new RoundedBoxGeometry(1, 1, 1, 1, 0.16), c.post ? new THREE.MeshStandardMaterial({ roughness: 0.35 }) : new THREE.MeshLambertMaterial({}), c.chunks, this.quality === 'high');
    this.puffs = new Smoke(c.puffs);
    this.sparks = new Bits(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.2) }), Math.round(c.chunks * 0.6)); this.sparks.gravity = 16;
    this.fun = new Bits(this.funGeo(), this.cos.fx === 'confetti' ? new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }) : toon, Math.round(c.chunks * 0.4)); if (this.cos.fx === 'confetti') Object.assign(this.fun, { gravity: 9, drag: 1.4 });
    this.scene.add(this.chunks.mesh, this.puffs.mesh, this.sparks.mesh, this.fun.mesh);

    this.goat = meshFrom(GOAT, undefined); this.goat.position.set(sim.goat.x, 0.4, sim.goat.z); this.goat.scale.setScalar(1.35); this.eyesOn(this.goat, [2.95, 1.98, 0.27, 0.24]);
    const pad = meshFrom(GOAT_PAD); pad.position.set(sim.goat.x, 0, sim.goat.z); pad.castShadow = false; pad.receiveShadow = true; this.scene.add(this.goat, pad); this.extra.push(this.goat, pad);
    const beam = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float h; varying vec3 n; varying vec3 v; void main(){ h = position.y / 44.0; vec4 p = modelViewMatrix * vec4(position,1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }', fragmentShader: 'varying float h; varying vec3 n; varying vec3 v; void main(){ float e = pow(abs(dot(normalize(n.xz + 1e-4), normalize(v.xz + 1e-4))), 2.5); gl_FragColor = vec4(vec3(1.0, 0.72, 0.2) * e * pow(1.0 - h, 1.6) * 0.75, 1.0); }' });
    for (const k of sim.pickups) if (k.kind === 'secret') { const g = new THREE.Group(); const m = meshFrom(GOLD_GNOME, undefined); this.eyesOn(m, [1.4, 0.42, 0.2, 0.18]); g.add(m, new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.5, 44, 14, 1, true).translate(0, 22, 0), beam)); g.position.set(k.x, 0.4, k.z); g.userData.id = k.id; this.scene.add(g); this.gnomes.push(g); }

    this.makeVehicle(sim.prof.vehicle); this.makeTrail();
    this.camH = sim.p.heading; this.snap();
  }
  private extra: THREE.Object3D[] = [];
  private funGeo(): THREE.BufferGeometry {
    const P: Record<string, Part[]> = {
      hearts: [{ k: 's', c: 0xff5a8a, s: [0.5, 0.5, 0.35], p: [-0.32, 0.25, 0] }, { k: 's', c: 0xff5a8a, s: [0.5, 0.5, 0.35], p: [0.32, 0.25, 0] }, { k: 'c', c: 0xff5a8a, s: [0.72, 0.02, 0.95], p: [0, -0.35, 0], n: 8 }],
      ducks: [{ k: 's', c: 0xffd21f, s: [0.6, 0.45, 0.75], p: [0, 0, 0] }, { k: 's', c: 0xffd21f, s: [0.4, 0.4, 0.4], p: [0, 0.6, 0.3] }, { k: 'b', c: 0xff8a1f, s: [0.35, 0.14, 0.35], p: [0, 0.55, 0.75] }],
      toast: [{ k: 'b', c: 0xe8b870, s: [1, 1, 0.24], p: [0, 0, 0] }, { k: 'b', c: 0xb87830, s: [1.08, 0.2, 0.26], p: [0, 0.48, 0] }],
    };
    return P[this.cos.fx] ? geoFrom(P[this.cos.fx], false) : new THREE.PlaneGeometry(1, 0.6);
  }
  unload(): void {
    if (!this.sim) return;
    this.env?.dispose(); this.env = null;
    const kill = (m: THREE.Mesh, mat = false): void => { this.scene.remove(m); m.geometry.dispose(); if (mat && m.material !== toon) (m.material as THREE.Material).dispose(); (m as THREE.InstancedMesh).dispose?.(); };
    this.types.forEach((m) => kill(m)); this.types.clear();
    [this.shade, this.eyeS, this.eyeB, this.coins, this.hearts].forEach((m) => kill(m));
    [this.chunks, this.puffs, this.sparks, this.fun].forEach((b) => kill(b.mesh, true));
    this.actors.forEach((a) => this.dropActor(a)); this.actors.clear();
    if (this.bossA) { this.dropActor(this.bossA); this.bossA = null; }
    for (const g of [...this.gnomes, ...this.extra]) { this.scene.remove(g); g.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); }
    this.gnomes = []; this.extra = [];
    this.vehicle?.dispose(); this.vehicle = null;
    this.warns.forEach((w) => (w.visible = false)); this.lane.visible = false; this.shots.count = 0;
    if (this.trail) this.trail.pts = [];
    this.sim = null;
  }
  private dropActor(a: Actor): void { this.scene.remove(a.g); a.g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); const s = o as THREE.Sprite; if (s.isSprite && s === a.hp) { s.material.map?.dispose(); s.material.dispose(); } }); }
  private eyesOn(m: THREE.Object3D, [y, z, gap, r]: number[]): THREE.Mesh[] {
    const g = eyeGeo('happy'); return [-1, 1].map((k) => { const e = new THREE.Mesh(g, toon); e.position.set(k * gap, y, z); e.scale.setScalar(r); m.add(e); return e; });
  }

  // ───────────────────────────── garage stage
  showStage(id: string, cos: Cosmetics, paint: number | null): void {
    this.unload();
    if (!this.stage) {
      this.stage = new THREE.Group();
      const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 40).rotateX(-Math.PI / 2), floorMat({ color: 0x5a2fc0, roughness: 0.3 })); floor.receiveShadow = true;
      const pod = meshFrom([{ k: 'c', c: 0xffd21f, s: [4.4, 4.8, 0.7], p: [0, 0.35, 0], n: 40 }, { k: 'c', c: 0xff8a1f, s: [3.9, 3.9, 0.8], p: [0, 0.38, 0], n: 40 }]); pod.receiveShadow = true;
      this.stage.add(floor, pod);
      // the audience
      const fans = ['gnome', 'duckling', 'cone', 'cow', 'mug', 'penguin', 'cactus', 'toaster', 'snowman', 'robot', 'flamingo', 'moai', 'tiki'].filter((k) => OBJECTS.some((o) => o.id === k));
      fans.forEach((k, i) => { const d = objDef(k), a = 2.05 + (i / (fans.length - 1)) * 2.2, R = 9.5 + (i % 3) * 1.8; const m = meshFrom(d.parts, undefined, { mat: d.mat }); m.scale.setScalar(k === 'moai' ? 0.8 : 1.15); m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R); m.rotation.y = a + Math.PI; const ey = this.eyesOn(m, [d.eye, d.hz + 0.02, d.er * 1.1, d.er]); void ey; m.userData.p = i; this.stage!.add(m); });
      this.scene.add(this.stage);
    }
    this.stage.visible = true;
    this.scene.fog = new THREE.Fog(0x3a1d8a, 18, 52); this.scene.background = new THREE.Color(0x3a1d8a);
    this.sun.color.set(0xfff0d0); this.sun.intensity = 3; this.hemi.color.set(0xd0b8ff); this.hemi.groundColor.set(0x6a3ad0); this.light(0xfff0d0, 3, 0xd0b8ff, 0x6a3ad0, this.stageEnv()); const f = this.post.final.uniforms; f.uExp.value = 1.05; f.uLift.value.set(0x10062a); f.uNear.value = 17; f.uFar.value = 34; this.renderer.toneMappingExposure = 1.05;
    this.stageVehicle?.dispose(); this.stageVehicle = new VehicleView(id, cos, paint);
    const k = 3.1 / Math.max(2.4, this.stageVehicle.height); this.stageVehicle.root.scale.setScalar(Math.min(1.5, k * 1.25)); this.stageVehicle.root.position.y = 0.78; this.stageVehicle.bump(1.2);
    this.scene.add(this.stageVehicle.root);
    this.blob.visible = this.arrow.visible = this.flame.visible = this.bubble.visible = false;
  }
  hideStage(): void { if (this.stage) this.stage.visible = false; this.stageVehicle?.dispose(); this.stageVehicle = null; this.scene.background = null; }
  get staged(): boolean { return !!this.stage?.visible; }

  renderStage(dt: number, shift = 0): void {
    this.time += dt; this.stageSpin += dt * 0.5 + this.stageDrag; this.stageDrag *= Math.exp(-6 * dt);
    this.stage!.children.forEach((m) => { if (m.userData.p !== undefined) m.position.y = Math.abs(Math.sin(this.time * 3 + m.userData.p * 1.3)) * 0.35; });
    const v = this.stageVehicle; if (v) { v.root.rotation.y = this.stageSpin; v.update(dt, { speed: 9, steer: Math.sin(this.time) * 0.5, drift: 0, air: false, ability: this.time % 6 < 1, turbo: false }); }
    this.sun.position.set(8, 18, 10); this.sun.target.position.set(0, 0, 0); this.shadowBox(12);
    const portrait = this.camera.aspect < 0.9, d = portrait ? 15 : 11.5;
    this.camera.fov = 46; this.camera.position.set(0, 4.6, d); this.camera.lookAt(0, portrait ? 0.6 : 2, 0);
    this.camera.setViewOffset(innerWidth, innerHeight, portrait ? 0 : shift * innerWidth, portrait ? shift * innerHeight * 0.7 : 0, innerWidth, innerHeight);
    this.camera.updateProjectionMatrix();
    shared.uTime.value = this.time; this.post.final.uniforms.uBoost.value = 0; this.draw();
    this.camera.clearViewOffset();
  }

  // ───────────────────────────── events → fireworks
  on(e: Ev): void {
    const x = e.x ?? 0, z = e.z ?? 0, w = this.sim ? WORLDS[this.sim.cfg.world] : WORLDS[0], sc = this.sim?.size ?? 1;
    switch (e.t) {
      case 'smash': {
        const o = e.o!, d = OBJECTS[o.def], pal = this.palettes.get(o.def)!, k = this.quality === 'low' ? 0.5 : 1, n = Math.round((d.kind === 'punt' ? 4 : 7 + d.tier * 7) * k), sp = 6 + d.tier * 2;
        for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = Math.random() * sp, y = Math.random() * d.h * 0.8; this.chunks.add(o.x + (Math.random() - 0.5) * d.hx * 1.6, y + 0.3, o.z + (Math.random() - 0.5) * d.hz * 1.6, Math.sin(a) * q + o.dx * (d.kind === 'punt' ? 0.3 : 7), 5 + Math.random() * (7 + d.tier * 2), Math.cos(a) * q + o.dz * (d.kind === 'punt' ? 0.3 : 7), (0.18 + Math.random() * 0.3) * (1 + d.tier * 0.42), 0.9 + Math.random() * 0.8, pal[i % pal.length], 0.6 + Math.random(), 0.5 + Math.random()); }
        for (let i = 0; i < 2 + d.tier * 2 * k; i++) this.puff(o.x + (Math.random() - 0.5) * d.hx * 2, d.kind === 'collapse' ? 0.6 : d.h * 0.3, o.z + (Math.random() - 0.5) * d.hz * 2, 0.5 + d.tier * 0.45, w.dust);
        for (let i = 0; i < 4; i++) this.sparks.add(o.x, d.h * 0.5, o.z, (Math.random() - 0.5) * 22, 4 + Math.random() * 12, (Math.random() - 0.5) * 22, 0.16 + d.tier * 0.05, 0.4, i % 2 ? 0xffffff : 0xffd21f, 0.4, 2.4);
        if (this.cos.fx !== 'none') for (let i = 0; i < 3 + d.tier; i++) this.fun.add(o.x, d.h * 0.5 + 0.5, o.z, (Math.random() - 0.5) * 14, 8 + Math.random() * 9, (Math.random() - 0.5) * 14, 0.32 + d.tier * 0.09, 1.4, this.cos.fx === 'confetti' ? JOY[(Math.random() * 6) | 0] : 0xffffff);
        this.vehicle?.bump(0.25 + d.tier * 0.14); this.addShake(0.05 + d.tier * d.tier * 0.035);
        break;
      }
      case 'clank': for (let i = 0; i < 6; i++) this.sparks.add(x, (e.y ?? 1), z, (Math.random() - 0.5) * 18, 3 + Math.random() * 9, (Math.random() - 0.5) * 18, 0.16 * sc, 0.35, 0xffe14a, 0.4, 2.2); this.addShake(Math.min(0.3, (e.v ?? 5) * 0.012)); this.vehicle?.bump(0.5); break;
      case 'boom': {
        const r = e.r ?? 5; this.ring(x, z, r * 1.25, 0.4, 0xffe14a); const n = this.quality === 'low' ? 6 : 12;
        for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = Math.random() * r; this.puff(x + Math.sin(a) * q * 0.6, 0.6 + Math.random() * r * 0.5, z + Math.cos(a) * q * 0.6, r * 0.26, [0xffd24a, 0xff8a1f, 0xff5a20, 0xffb030][i % 4], undefined, undefined, 5); this.sparks.add(x, 1, z, Math.sin(a) * r * 3, 6 + Math.random() * 14, Math.cos(a) * r * 3, 0.3, 0.6, i % 2 ? 0xffd21f : 0xff8a1f); }
        this.addShake(this.near(x, z, e.big ? 0.6 : 0.3)); break;
      }
      case 'stomp': case 'wave': this.ring(x, z, e.r ?? 4, 0.45, e.t === 'wave' ? 0x7fe0ff : 0xffffff); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.28; this.puff(x + Math.sin(a) * (e.r ?? 4) * 0.5, 0.4, z + Math.cos(a) * (e.r ?? 4) * 0.5, 0.5 * sc, e.t === 'wave' ? 0xaeeaff : w.dust, Math.sin(a) * 9, Math.cos(a) * 9); } this.addShake(this.near(x, z, e.big ? 0.55 : 0.22)); break;
      case 'land': for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.28; this.puff(x + Math.sin(a) * sc, 0.2, z + Math.cos(a) * sc, 0.4 * sc, w.dust, Math.sin(a) * 6, Math.cos(a) * 6); } this.vehicle?.bump(0.8); break;
      case 'level': this.ring(x, z, 7 * sc, 0.6, 0xffd21f); this.confetti(x, 2 * sc, z, 16); this.vehicle?.bump(1); break;
      case 'evolve': this.makeVehicle(e.k!); this.evo = 2.1; this.vehicle!.bump(1.4); if (this.sim) { const p = this.sim.p; this.confetti(p.x, 3 * sc, p.z, 60); this.ring(p.x, p.z, 14 * sc, 0.9, 0xffffff); this.ring(p.x, p.z, 9 * sc, 0.7, 0xff7ac0); } break;
      case 'geyser': for (let i = 0; i < 16; i++) this.puff(x + (Math.random() - 0.5) * 2, 0.5 + i * 0.4, z + (Math.random() - 0.5) * 2, 0.6, i % 3 ? 0x7fdcff : 0xffffff); this.ring(x, z, 5, 0.4, 0x7fdcff); break;
      case 'spring': this.ring(x, z, 4.5, 0.35, 0xff7ac0); break;
      case 'warp': this.snap(); this.ring(x, z, 6, 0.4, 0xd061ff); if (this.sim) this.ring(this.sim.p.x, this.sim.p.z, 8, 0.5, 0xd061ff); this.trail && (this.trail.pts = []); break;
      case 'sell': this.confetti(x, 4, z, 34); this.ring(x, z, 9, 0.6, 0xffd21f); break;
      case 'secret': this.confetti(x, 3, z, 44); this.ring(x, z, 9, 0.6, 0xffd21f); break;
      case 'hurt': this.addShake(0.4); this.vehicle?.bump(0.9); break;
      case 'wreck': this.addShake(0.9); if (this.vehicle) this.vehicle.root.visible = false; for (let i = 0; i < 26; i++) this.chunks.add(x, 1, z, (Math.random() - 0.5) * 24, 6 + Math.random() * 14, (Math.random() - 0.5) * 24, 0.45 * sc, 1.7, JOY[i % 6]); for (let i = 0; i < 9; i++) this.puff(x, 1, z, 1.2 * sc, 0x5b4a70); break;
      case 'respawn': if (this.vehicle) this.vehicle.root.visible = true; this.ring(x, z, 5 * sc, 0.4, 0xffffff); this.trail && (this.trail.pts = []); break;
      case 'enemyDown': case 'enemyHit': for (let i = 0; i < (e.t === 'enemyDown' ? 16 : 5); i++) this.chunks.add(x, 1.2, z, (Math.random() - 0.5) * 18, 5 + Math.random() * 12, (Math.random() - 0.5) * 18, 0.3 * sc, 1.2, [0xb4bfd2, 0xf23b4b, 0x2a2140, 0xffffff][i % 4]); if (e.t === 'enemyDown') { this.ring(x, z, 4 * sc, 0.3, 0xffffff); this.puff(x, 1, z, 1.2 * sc, 0xffffff); this.addShake(0.18); } break;
      case 'bossHit': for (let i = 0; i < 12; i++) this.sparks.add(x + (Math.random() - 0.5) * 4, 3 + Math.random() * 3, z + (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 30, 5 + Math.random() * 14, (Math.random() - 0.5) * 30, e.big ? 0.4 : 0.22, 0.5, e.big ? 0xffd21f : 0xffffff, 0.4, 2.4); this.addShake(e.big ? 0.4 : 0.2); break;
      case 'bossIn': this.bossLook = 2.4; break;
      case 'bossPhase': this.ring(x, z, 18, 0.7, 0xf23b4b); this.addShake(0.5); break;
      case 'bossDown': this.confetti(x, 6, z, 90); this.ring(x, z, 26, 1, 0xffd21f); this.ring(x, z, 16, 0.8, 0xffffff); this.addShake(1); for (let i = 0; i < 40; i++) this.chunks.add(x, 4, z, (Math.random() - 0.5) * 34, 8 + Math.random() * 20, (Math.random() - 0.5) * 34, 0.9, 2.2, JOY[i % 6]); break;
      case 'ability': if (this.sim) this.ring(this.sim.p.x, this.sim.p.z, 4 * sc, 0.3, 0xffffff); break;
      case 'boost': this.kick = 1; break;
      case 'erupt': this.addShake(0.6); break;
      default: break;
    }
  }
  private near(x: number, z: number, v: number): number { const p = this.sim!.p; return v * clamp(1.4 - Math.hypot(p.x - x, p.z - z) / 45, 0, 1); }
  private addShake(v: number): void { this.shake = Math.min(1, this.shake + v); }
  private puff(x: number, y: number, z: number, size: number, color: number, vx = (Math.random() - 0.5) * 4, vz = (Math.random() - 0.5) * 4, heat = 1): void { this.puffs.add(x, y, z, vx, 1 + Math.random() * 2.4, vz, size * 1.5, 0.6 + Math.random() * 0.6, color, heat); }
  private confetti(x: number, y: number, z: number, n: number): void { if (this.quality === 'low') n *= 0.5; for (let i = 0; i < n; i++) this.sparks.add(x, y, z, (Math.random() - 0.5) * 26, 8 + Math.random() * 16, (Math.random() - 0.5) * 26, 0.34, 1.3 + Math.random() * 0.5, JOY[i % 6], 1, 0.5); }
  private ring(x: number, z: number, r: number, T: number, color: number): void { const q = this.rings.reduce((a, b) => (a.t / a.T > b.t / b.T ? a : b)); q.t = 0; q.T = T; q.r = r; q.m.position.set(x, 0.25, z); (q.m.material as THREE.MeshBasicMaterial).color.set(color); q.m.visible = true; }

  snap(): void { if (!this.sim) return; const p = this.sim.p, k = p.r / BAL.player.baseRadius; this.camH = p.heading; this.camPos.set(p.x - Math.sin(p.heading) * 11 * k, p.y + 7 * k, p.z - Math.cos(p.heading) * 11 * k); this.look.set(p.x, p.y + 1, p.z); }

  // ───────────────────────────── frame
  private sprite(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number): THREE.Sprite { return new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(w, h, draw), depthTest: false, transparent: true, fog: false })); }
  private cpuTag: THREE.Sprite | null = null;
  private actor(parts: Part[], eye: number[], tag: boolean): Actor {
    const g = new THREE.Group(), m = meshFrom(parts, undefined); g.add(m); const eyes = this.eyesOn(m, eye); this.scene.add(g);
    const a: Actor = { g, m, eyes, seen: true };
    if (tag) {
      this.cpuTag ??= this.sprite((c, w, h) => { c.fillStyle = '#f23b4b'; c.beginPath(); c.roundRect(6, 6, w - 12, h - 26, 14); c.fill(); c.beginPath(); c.moveTo(w / 2 - 14, h - 22); c.lineTo(w / 2 + 14, h - 22); c.lineTo(w / 2, h - 4); c.fill(); c.fillStyle = '#fff'; c.font = '900 40px sans-serif'; c.textAlign = 'center'; c.fillText('CPU', w / 2, 52); }, 128, 88);
      a.tag = this.cpuTag.clone(); a.tag.scale.set(1.9, 1.3, 1); a.tag.position.y = eye[0] + 1.7; g.add(a.tag);
    }
    return a;
  }

  frame(dt: number, alpha: number, target: { x: number; z: number } | null, cine: number): void {
    const sim = this.sim; if (!sim) return;
    this.time += dt; const p = sim.p, ts = this.time;
    const px = p.x + p.vx * alpha, pz = p.z + p.vz * alpha, py = p.y + (p.ground ? 0 : p.vy * alpha), size = p.r / BAL.player.baseRadius, speed = Math.hypot(p.vx, p.vz), fwd = p.vx * Math.sin(p.heading) + p.vz * Math.cos(p.heading);

    // hero
    const v = this.vehicle!; this.evo = Math.max(0, this.evo - dt);
    v.root.position.set(px, py, pz); v.root.rotation.y = p.heading + (this.evo > 0 ? this.evo * this.evo * 3 : 0);
    this.oldScale = damp(this.oldScale, size, 8, dt); v.root.scale.setScalar(this.oldScale * (this.evo > 0 ? 1 + Math.sin(this.evo * 12) * 0.12 * this.evo : 1));
    if (p.dead <= 0 && !sim.over) v.root.visible = p.invuln > 1 && !sim.ab.on ? Math.floor(ts * 14) % 2 === 0 || this.evo > 0 : true;
    v.update(dt, { speed: fwd, steer: -p.steer * -1, drift: p.drift, air: !p.ground, ability: sim.ab.on, turbo: p.turbo || p.boost > 0, max: sim.st.speed });
    this.blob.visible = v.root.visible; this.blob.position.set(px, 0.12, pz); this.blob.scale.setScalar(size * 1.7 * clamp(1 - py / 26, 0.3, 1)); (this.blob.material as THREE.MeshBasicMaterial).opacity = this.quality === 'low' || py > 0.5 ? 0.34 : 0;
    const turbo = p.turbo || p.boost > 0 || (sim.ab.on && ['dash', 'thrusters', 'caffeine'].includes(sim.veh.ability));
    this.flame.visible = turbo && v.root.visible;
    if (turbo) { this.flame.position.set(px - Math.sin(p.heading) * 1.9 * size, py + 0.9 * size, pz - Math.cos(p.heading) * 1.9 * size); this.flame.rotation.y = p.heading; this.flame.scale.set(size, size, size * (0.8 + Math.random() * 0.7)); (this.flame.material as THREE.MeshBasicMaterial).color.set(sim.veh.turboColor); if (Math.random() < dt * 40) this.sparks.add(this.flame.position.x, this.flame.position.y, this.flame.position.z, -p.vx * 0.2 + (Math.random() - 0.5) * 6, Math.random() * 5, -p.vz * 0.2 + (Math.random() - 0.5) * 6, 0.22 * size, 0.4, sim.veh.turboColor); }
    if (p.ground && speed > 9 && Math.random() < dt * (Math.abs(p.drift) > 4 ? 34 : 9)) this.puff(px - Math.sin(p.heading) * size * 1.4, 0.25, pz - Math.cos(p.heading) * size * 1.4, 0.32 * size, WORLDS[sim.cfg.world].dust);
    const shield = sim.ab.on && ['shield', 'worldbreak', 'shred', 'magnet', 'lowgrav', 'multi'].includes(sim.veh.ability); this.bubble.visible = shield; if (shield) { this.bubble.position.set(px, py + size * 1.2, pz); this.bubble.scale.setScalar(size * (sim.veh.ability === 'shred' ? 2.5 : 2.7) * (1 + Math.sin(ts * 9) * 0.04)); (this.bubble.material as THREE.MeshBasicMaterial).color.set(sim.veh.turboColor); }
    this.updateTrail(px, py, pz, size, speed);

    this.updateCamera(dt, px, py, pz, size, speed, cine);
    this.drawObjects(sim, ts, px, pz);
    this.drawPickups(sim, ts);
    this.drawActors(sim, dt, ts);

    // goat
    const g = sim.goat; this.goat.rotation.y = damp(this.goat.rotation.y, Math.atan2(px - g.x, pz - g.z), 4, dt); this.goat.position.y = 0.4 + (g.happy > 0 ? Math.abs(Math.sin(ts * 11)) * 1.5 : Math.abs(Math.sin(ts * 2.2)) * 0.08); this.goat.rotation.x = g.happy > 0 ? Math.sin(ts * 16) * 0.15 : 0;
    for (const n of this.gnomes) { const k = sim.pickups.find((q) => q.kind === 'secret' && q.id === n.userData.id); n.visible = !!k?.on; n.rotation.y += dt * 2; n.children[0].position.y = 0.5 + Math.sin(ts * 3) * 0.3; }

    this.arrow.visible = !!target && p.dead <= 0 && !cine;
    if (target) { const a = Math.atan2(target.x - px, target.z - pz); this.arrow.position.set(px, py + (v.height + 1.1) * size + Math.sin(ts * 6) * 0.15, pz); this.arrow.rotation.y = a; this.arrow.scale.setScalar(0.8 * size); }

    for (const r of this.rings) if (r.m.visible) { r.t += dt; const f = r.t / r.T; if (f >= 1) { r.m.visible = false; continue; } r.m.scale.setScalar(r.r * (1 - (1 - f) ** 3)); (r.m.material as THREE.MeshBasicMaterial).opacity = (1 - f) * 0.9; }
    this.chunks.update(dt); this.puffs.update(dt); this.sparks.update(dt); this.fun.update(dt);
    this.env!.update(dt, ts, this.camera.position);

    this.sun.position.set(px + 26, 52, pz - 18); this.sun.target.position.set(px, 0, pz); this.shadowBox(26 + size * 13);
    this.boost = damp(this.boost, turbo && !this.reduceMotion ? 1 : 0, 6, dt); this.post.final.uniforms.uBoost.value = this.boost; shared.uTime.value = ts; shared.uCam.value.copy(this.camera.position).lerp(V.set(px, 0, pz), 0.75); shared.uHero.value.set(px, py, pz, size * 1.5);
    this.draw();
  }
  /** Beauty shot from any angle, for covers and screenshots. */
  beauty(pos: [number, number, number], look: [number, number, number], fov: number): void { const c = this.camera; c.position.set(...pos); c.lookAt(...look); c.fov = fov; c.updateProjectionMatrix(); c.updateMatrixWorld(); this.fr.setFromProjectionMatrix(M.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)); if (this.sim) this.drawObjects(this.sim, this.time, this.sim.p.x, this.sim.p.z); this.arrow.visible = false; this.post.final.uniforms.uBoost.value = 0; this.draw(); }
  private draw(): void { if (this.usePost) this.post.render(this.scene, this.camera, this.time); else this.renderer.render(this.scene, this.camera); }
  private light(sun: number, k: number, amb: number, floor: number | string, env: THREE.Texture | null): void {
    this.sun.color.set(sun); this.sun.intensity = k * (env ? 1.18 : 0.95); this.hemi.color.set(amb); this.hemi.groundColor.set(floor); this.hemi.intensity = env ? 1 : 1.5; this.scene.environment = env; this.scene.environmentIntensity = 0.55;
    shared.uSunCol.value.set(sun).multiplyScalar(0.55); shared.uAmb.value.set(amb).lerp(COL.set(0xffffff), 0.4).multiplyScalar(0.62);
  }
  private stageRt: THREE.WebGLRenderTarget | null = null;
  private stageEnv(): THREE.Texture | null { if (!this.usePost) return null; if (!this.stageRt) { const pm = new THREE.PMREMGenerator(this.renderer); this.stageRt = pm.fromScene(studio(), 0.02, 0.1, 200); pm.dispose(); } return this.stageRt.texture; }
  private shadowBox(r: number): void { const c = this.sun.shadow.camera; if (Math.abs(c.right - r) > 1.5) { c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 150; c.updateProjectionMatrix(); } this.sun.target.updateMatrixWorld(); }

  private updateTrail(x: number, y: number, z: number, size: number, speed: number): void {
    const tr = this.trail; if (!tr) return;
    const last = tr.pts[0]; if (!last || Math.hypot(last.x - x, last.z - z) > 0.5 * size) tr.pts.unshift({ x, y: y + 0.35 * size, z, r: 0 }); const N = 34; if (tr.pts.length > N) tr.pts.length = N;
    const pos = tr.mesh.geometry.attributes.position as THREE.BufferAttribute, col = tr.mesh.geometry.attributes.color as THREE.BufferAttribute, c = new THREE.Color();
    for (let i = 0; i < N; i++) { const a = tr.pts[Math.min(i, tr.pts.length - 1)], b = tr.pts[Math.min(i + 1, tr.pts.length - 1)]; let dx = a.x - b.x, dz = a.z - b.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const w = size * 0.6 * (1 - i / N) * Math.min(1, speed / 12); pos.setXYZ(i * 2, a.x + dz * w, a.y, a.z - dx * w); pos.setXYZ(i * 2 + 1, a.x - dz * w, a.y, a.z + dx * w); c.set(tr.colors[Math.floor(i / 3 + this.time * 8) % tr.colors.length]); col.setXYZ(i * 2, c.r, c.g, c.b); col.setXYZ(i * 2 + 1, c.r, c.g, c.b); }
    pos.needsUpdate = col.needsUpdate = true;
  }

  private updateCamera(dt: number, x: number, y: number, z: number, size: number, speed: number, cine: number): void {
    const sim = this.sim!, p = sim.p, cam = this.camera, portrait = cam.aspect < 0.85, calm = this.reduceMotion;
    const run = clamp(speed / sim.st.speed, 0, 2), k = Math.pow(size, 0.88);
    this.camH += ((((p.heading - this.camH + Math.PI) % 6.28319) + 6.28319) % 6.28319 - Math.PI) * (1 - Math.exp(-(calm ? 2.2 : 3.4) * dt));
    let dist = (10.5 + run * 1.8 + (p.turbo && !calm ? 1.5 : 0)) * k * (portrait ? 1.35 : 1), h = (6.4 + run * 0.5) * k * (portrait ? 1.35 : 1) + Math.max(0, y) * 0.55, ang = this.camH;
    if (cine > 0) { ang = p.heading + Math.PI + 0.7 + cine * 1.1; dist = 8.4 * k * (portrait ? 1.4 : 1); h = 3.6 * k; }
    const b = sim.boss; let bx = 0, bz = 0;
    this.bossLook = Math.max(0, this.bossLook - dt);
    if (b && cine <= 0) { const w = this.bossLook > 0 ? 0.6 : 0.2; bx = (b.x - x) * w; bz = (b.z - z) * w; const m = Math.hypot(bx, bz), lim = this.bossLook > 0 ? 24 : 9; if (m > lim) { bx *= lim / m; bz *= lim / m; } h += 3; dist += 4; }
    const tx = x - Math.sin(ang) * dist, tz = z - Math.cos(ang) * dist;
    const lim = BAL.arena + (sim.cfg.world === 0 ? -1 : 6); // inside the bedroom the walls are real
    const cx = clamp(tx, -lim, lim), cz = clamp(tz, -lim, lim), squeeze = Math.hypot(tx - cx, tz - cz);
    let ch = y * 0.4 + h + squeeze * 0.75;
    // big things between lens and hero: look over them rather than through them
    for (const f of [0.45, 0.85]) for (const o of sim.near(x + (cx - x) * f, z + (cz - z) * f, 1.2, [])) { const d = OBJECTS[o.def]; if (d.tier >= 3) ch = Math.max(ch, Math.min(d.h * o.sc * 0.95 + 1.5, h * 2.1)); }
    const s = cine > 0 ? 5 : 7;
    this.camPos.set(damp(this.camPos.x, cx, s, dt), damp(this.camPos.y, ch, 4.5, dt), damp(this.camPos.z, cz, s, dt));
    const lead = cine > 0 ? 0 : 0.18;
    this.look.set(damp(this.look.x, x + p.vx * lead + bx, 9, dt), damp(this.look.y, y * 0.8 + (cine > 0 ? 1.5 : 1.7) * k, 7, dt), damp(this.look.z, z + p.vz * lead + bz, 9, dt));
    this.shake = Math.max(0, this.shake - dt * 2.2); this.kick = Math.max(0, this.kick - dt * 1.5);
    const sh = calm ? 0 : this.shake * this.shake * 0.9 * k, t = this.time * 41;
    cam.position.set(this.camPos.x + Math.sin(t) * sh, this.camPos.y + Math.sin(t * 1.3 + 2) * sh, this.camPos.z + Math.cos(t * 0.9) * sh);
    cam.lookAt(this.look);
    const f = (portrait ? 66 : 57) + (calm ? 0 : clamp(run - 0.6, 0, 1.2) * 9 + this.kick * 9 + (p.turbo ? 5 : 0)) - (cine > 0 ? 10 : 0);
    this.fov = damp(this.fov, f, 5, dt); cam.fov = this.fov; cam.far = 700; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.fr.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  }

  private drawObjects(sim: Sim, t: number, px: number, pz: number): void {
    const cam = this.camera.position, far = QUALITY[this.quality].far, eyeMax = QUALITY[this.quality].eyes;
    this.types.forEach((m) => (m.count = 0)); let ns = 0, nb = 0, sh = 0, idx = -1;
    for (const o of sim.objs) {
      idx++;
      if (o.state === 'gone') continue;
      const d = OBJECTS[o.def], dc = Math.hypot(o.x - cam.x, o.z - cam.z), rad = Math.max(d.h, d.hx * 2, d.hz * 2) * 0.62 * o.sc;
      if (dc > far * (0.62 + d.tier * 0.2) + rad) continue;
      this.sph.center.set(o.x, o.y + d.h * 0.5, o.z); this.sph.radius = rad + 4; if (!this.fr.intersectsSphere(this.sph)) continue;
      const m = this.types.get(o.def)!; let sx = o.sc, sy = o.sc;
      Q.setFromAxisAngle(UP, o.rot); V.set(o.x, o.y, o.z);
      const dp = Math.hypot(o.x - px, o.z - pz), scared = o.state === 'up' && sim.scared(o);
      if (o.state === 'up') {
        if (o.t < 0.45 && sim.time > 1) { const f = o.t / 0.45; sx = sy = o.sc * (f < 1 ? Math.sin(f * 2.2) * 1.24 : 1); }
        if (d.mob) V.y += Math.abs(Math.sin(t * 9 + o.x)) * 0.16;
        if (scared && dp < 13) { V.x += Math.sin(t * 46 + o.z) * 0.05; sy *= 1 + Math.sin(t * 22 + o.x) * 0.03; }
        if (o.shake > 0) { V.x += Math.sin(t * 70) * o.shake * 0.16; sx *= 1 + o.shake * 0.08; sy *= 1 - o.shake * 0.08; }
      } else if (o.state === 'punt') { AX.set(o.dz, 0, -o.dx).normalize(); Q.premultiply(Q2.setFromAxisAngle(AX, o.t * o.spin)); const f = clamp((1.5 - o.t) * 4, 0, 1); sx *= f; sy *= f; V.y += 0.5; } else if (o.state === 'topple') { const f = Math.min(1, o.t / 0.5), a = f * f * 1.5; AX.set(o.dz, 0, -o.dx).normalize(); Q.premultiply(Q2.setFromAxisAngle(AX, a)); if (o.t > 0.5) { const q = 1 - (o.t - 0.5) / 0.35; sx *= Math.max(0.01, q); sy *= Math.max(0.01, 0.4 + q * 0.6); } } else if (o.state === 'collapse') { const f = Math.min(1, o.t / 0.7); sy *= Math.max(0.02, 1 - f * f); sx *= 1 + f * 0.16; V.x += Math.sin(t * 60) * 0.18; } else sx = sy = 0.001;
      m.setMatrixAt(m.count, M.compose(V, Q, S.set(sx, sy, sx))); if (m.instanceColor) m.setColorAt(m.count, COL.set(tintOf(d.id, idx))); m.count++;
      if (o.state === 'up' && dc < 90) { M.compose(V.set(o.x, 0.1, o.z), Q, S.set(d.hx * 2.9 * sx, 1, d.hz * 2.9 * sx)); this.shade.setMatrixAt(sh++, M); }

      // every thing in this world has eyes, and every eye has an opinion about you
      if (o.state !== 'up' || !d.er || dp > 62 + d.tier * 22) continue;
      if ((scared ? ns : nb) + 2 > eyeMax) continue;
      const ang = Math.atan2(px - o.x, pz - o.z), la = ang - o.rot, dx = Math.sin(la), dz = Math.cos(la);
      const reach = d.er * 0.1 + Math.min(Math.abs(dx) > 1e-3 ? (d.hx * 0.96) / Math.abs(dx) : 1e9, Math.abs(dz) > 1e-3 ? (d.hz * 0.96) / Math.abs(dz) : 1e9);
      const er = d.er * o.sc * (scared ? 1.12 + (dp < 14 ? Math.sin(t * 30 + o.x) * 0.06 : 0) : 1), sA = Math.sin(ang), cA = Math.cos(ang), blink = (t * 0.7 + Math.abs(o.x) * 0.37) % 5 < 0.1 ? 0.3 : 1;
      Q.setFromEuler(E.set(clamp(-(sim.p.y + sim.p.r - d.eye) * 0.06, -0.5, 0.35), ang, 0, 'YXZ')); S.set(er, er * blink * (sy / o.sc), er);
      const im = scared ? this.eyeS : this.eyeB;
      for (const k of [-1, 1]) { V.set(o.x + sA * reach * o.sc + cA * k * er * 1.02, o.y + d.eye * sy, o.z + cA * reach * o.sc - sA * k * er * 1.02); im.setMatrixAt(scared ? ns++ : nb++, M.compose(V, Q, S)); }
    }
    this.types.forEach((m) => { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }); this.shade.count = sh; this.shade.instanceMatrix.needsUpdate = true;
    this.eyeS.count = ns; this.eyeB.count = nb; this.eyeS.instanceMatrix.needsUpdate = this.eyeB.instanceMatrix.needsUpdate = true;
  }

  private drawPickups(sim: Sim, t: number): void {
    let n = 0, h = 0; const k = 0.75 + sim.size * 0.3;
    for (const c of sim.pickups) { if (!c.on || c.kind === 'secret') continue; Q.setFromAxisAngle(UP, t * 5 + c.vx); const f = c.t > 12 ? (Math.floor(t * 10) % 2) * k : k; M.compose(V.set(c.x, c.y, c.z), Q, S.set(f, f, f)); if (c.kind === 'coin') this.coins.setMatrixAt(n++, M); else if (h < 12) this.hearts.setMatrixAt(h++, M); }
    this.coins.count = n; this.hearts.count = h; this.coins.instanceMatrix.needsUpdate = this.hearts.instanceMatrix.needsUpdate = true;
  }

  private drawActors(sim: Sim, dt: number, t: number): void {
    this.actors.forEach((a) => (a.seen = false));
    for (const e of sim.enemies) {
      let a = this.actors.get(e.id);
      if (!a) { const d = ENEMY_PARTS[e.def.id]; a = this.actor(d.parts, d.eye, true); this.actors.set(e.id, a); }
      a.seen = true; this.pose(a, e, t);
    }
    this.actors.forEach((a, id) => { if (!a.seen) { this.dropActor(a); this.actors.delete(id); } });
    // boss
    const b = sim.boss; this.lane.visible = false; let w = 0;
    const warn = (x: number, z: number, r: number, op: number): void => { const m = this.warns[w++]; if (!m) return; m.visible = true; m.position.set(x, 0.16 + w * 0.004, z); m.scale.setScalar(Math.max(0.01, r)); (m.material as THREE.MeshBasicMaterial).opacity = op; };
    if (b) {
      if (!this.bossA) { const d = BOSS_PARTS[b.def.id]; this.bossA = this.actor(d.parts, d.eye, false); }
      this.poseBoss(this.bossA, b, t);
      if (b.st === 'tell') {
        if (b.atk === 'charge') { this.lane.visible = true; this.lane.position.set(b.x, 0.15, b.z); this.lane.rotation.y = Math.atan2(b.dirX, b.dirZ); this.lane.scale.set(b.r * 2, 1, 45); (this.lane.material as THREE.MeshBasicMaterial).opacity = 0.25 + Math.sin(t * 24) * 0.15; }
        if (b.atk === 'slam') { warn(b.x, b.z, b.r * 3.4, 0.22); warn(b.x, b.z, b.r * 3.4 * Math.min(1, b.t / 1.15), 0.35); }
      }
      if (b.st === 'act' && b.atk === 'suck' && Math.random() < dt * 60) { const q = Math.random() * 6.28, R = 22; this.puffs.add(b.x + Math.sin(q) * R, 1.5, b.z + Math.cos(q) * R, -Math.sin(q) * 46, 0, -Math.cos(q) * 46, 0.7, 0.6, 0xffffff); }
      if (b.st === 'act' && b.atk === 'charge') this.puff(b.x, 0.5, b.z, 1.6, 0xffffff);
    } else if (this.bossA) { this.dropActor(this.bossA); this.bossA = null; }
    // incoming!
    let n = 0;
    for (const s of sim.shots) {
      const f = s.t / s.T; warn(s.x, s.z, s.r, 0.16); warn(s.x, s.z, s.r * f, 0.36);
      if (n < 32) { const h = s.kind === 'meteor' ? 46 * (1 - f) : Math.sin(f * Math.PI) * 15 + (1 - f) * 6; this.shots.setMatrixAt(n++, M.compose(V.set(s.sx + (s.x - s.sx) * f, h + 0.6, s.sz + (s.z - s.sz) * f), Q.setFromAxisAngle(AX.set(1, 0, 0), t * 9), S.setScalar(s.kind === 'meteor' ? 1.5 : 1.15))); }
    }
    this.shots.count = n; this.shots.instanceMatrix.needsUpdate = true;
    for (; w < this.warns.length; w++) this.warns[w].visible = false;
  }
  private pose(a: Actor, e: Enemy, t: number): void {
    const stun = e.st === 'stun', aim = e.st === 'aim'; a.g.position.set(e.x + (aim ? Math.sin(t * 60) * 0.1 : 0), e.y, e.z); a.g.rotation.y = e.heading; a.g.scale.setScalar(e.sc);
    a.m.rotation.z = stun ? Math.sin(t * 20) * 0.25 : Math.sin(t * 8 + e.id) * 0.05; a.m.rotation.x = aim ? -0.25 : e.st === 'dash' ? 0.2 : 0; a.m.position.y = Math.abs(Math.sin(t * 10 + e.id)) * 0.1;
    a.eyes.forEach((q, i) => (q.rotation.y = stun ? t * 12 + i : 0)); if (a.tag) (a.tag.material as THREE.SpriteMaterial).opacity = 0.92;
  }
  private poseBoss(a: Actor, b: Boss, t: number): void {
    const k = b.r / 4; a.g.position.set(b.x, b.y, b.z); a.g.rotation.y = b.heading; const dizzy = b.st === 'dizzy', tell = b.st === 'tell';
    const sq = b.st === 'dying' ? Math.max(0.05, 1 - b.t / 1.8) : tell ? 1 - Math.min(0.24, b.t * 0.3) : b.hitCd > 0.25 ? 0.86 : 1;
    a.g.scale.set(k * (2 - sq), k * sq, k * (2 - sq)); a.m.rotation.z = dizzy ? Math.sin(t * 6) * 0.17 : b.st === 'dying' ? Math.sin(t * 40) * 0.2 : Math.sin(t * 5) * 0.03; a.m.rotation.x = b.st === 'act' && b.atk === 'charge' ? 0.18 : 0; a.m.position.y = b.st === 'chase' ? Math.abs(Math.sin(t * 7)) * 0.5 : 0;
    a.eyes.forEach((q, i) => { q.rotation.y = dizzy ? t * 13 + i * 3 : 0; });
  }

  /** Dynamic resolution. Returns true when even the minimum scale is too slow and quality should drop. */
  govern(frameMs: number, dt: number): boolean {
    if (!this.autoRes) return false;
    this.ms = this.ms * 0.94 + Math.min(120, frameMs) * 0.06; this.msT += dt;
    if (this.msT < 1.4) return false;
    this.msT = 0;
    if (this.ms > 21 && this.post.useAo) { this.post.useAo = false; return false; }
    if (this.ms > 21 && this.resScale > 0.55) { this.resScale = Math.max(0.55, this.resScale - 0.12); this.resize(); } else if (this.ms > 27 && this.resScale <= 0.56 && this.quality !== 'low') return true; else if (this.ms < 17.4 && this.resScale < 1 && Math.random() < 0.25) { this.resScale = Math.min(1, this.resScale + 0.06); this.resize(); }
    return false;
  }
  get info(): { ms: number; calls: number; tris: number; bits: number; scale: number; geo: number; tex: number } { const r = this.renderer.info; return { ms: this.ms, calls: r.render.calls, tris: r.render.triangles, bits: this.sim ? this.chunks.active + this.puffs.active + this.sparks.active : 0, scale: this.resScale, geo: r.memory.geometries, tex: r.memory.textures }; }

  project(x: number, y: number, z: number): { x: number; y: number; ok: boolean } { V.set(x, y, z).project(this.camera); return { x: (V.x * 0.5 + 0.5) * innerWidth, y: (-V.y * 0.5 + 0.5) * innerHeight, ok: V.z < 1 }; }
}

/** Renders catalogue parts and vehicles to small transparent images for menus. One throwaway context, reused. */
export class Portraits {
  private r: THREE.WebGLRenderer | null = null; private rt: THREE.WebGLRenderTarget | null = null; private cache = new Map<string, string>();
  private shot(key: string, make: () => THREE.Object3D, size = 200): string {
    const hit = this.cache.get(key); if (hit) return hit;
    this.r ??= new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    this.r.setSize(size, size, false); this.r.setPixelRatio(1);
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 0.1, 400), o = make(); sc.add(o);
    this.r.toneMapping = THREE.NeutralToneMapping; if (!this.rt) { const pm = new THREE.PMREMGenerator(this.r); this.rt = pm.fromScene(studio(), 0.02, 0.1, 200); pm.dispose(); } sc.environment = this.rt.texture; const l = new THREE.DirectionalLight(0xfff0d8, 3.4); l.position.set(3, 6, 5); sc.add(l, new THREE.HemisphereLight(0xffffff, 0xa080ff, 1.4));
    const box = new THREE.Box3().setFromObject(o), c = box.getCenter(new THREE.Vector3()), rad = box.getSize(new THREE.Vector3()).length() / 2;
    cam.position.set(c.x + rad * 1.9, c.y + rad * 1.35, c.z + rad * 3.4); cam.lookAt(c); this.r.render(sc, cam);
    const url = this.r.domElement.toDataURL('image/png'); this.cache.set(key, url);
    o.traverse((q) => { const m = q as THREE.Mesh; if (m.isMesh) m.geometry.dispose?.(); });
    return url;
  }
  vehicle(id: string, cos: Cosmetics, paint: number | null): string { return this.shot(`v${id}${JSON.stringify(cos)}${paint}`, () => new VehicleView(id, cos, paint).root); }
  object(id: string): string {
    return this.shot('o' + id, () => { const d = objDef(id), g = new THREE.Group(); g.add(meshFrom(d.parts, undefined, { mat: d.mat })); const e = eyeGeo('scared'); for (const k of [-1, 1]) { const m = new THREE.Mesh(e, toon); m.position.set(k * d.er * 1.02, d.eye, d.hz); m.scale.setScalar(d.er); g.add(m); } return g; });
  }
  boss(id: string): string { return this.shot('b' + id, () => { const d = BOSS_PARTS[id], m = meshFrom(d.parts, undefined), e = eyeGeo('happy'); for (const k of [-1, 1]) { const q = new THREE.Mesh(e, toon); q.position.set(k * d.eye[2], d.eye[0], d.eye[1]); q.scale.setScalar(d.eye[3]); m.add(q); } return m; }); }
  release(): void { this.r?.dispose(); this.r?.forceContextLoss(); this.r = null; this.rt = null; }
}
export type { Obj };
