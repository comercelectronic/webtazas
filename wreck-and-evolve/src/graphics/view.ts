import * as THREE from 'three';
import { BAL } from '../config/balance';
import { b as box, c as cyl, OBJECTS, objDef, on, type Part } from '../config/objects';
import { nextVehicleAfter } from '../config/vehicles';
import { WORLDS } from '../config/worlds';
import { clamp, damp } from '../core/rng';
import type { Sim } from '../sim/sim';
import type { Boss, Enemy, Ev, Obj, Stuck } from '../sim/types';
import { Bits } from './bits';
import { BOSS_CAST, castScans, ENEMY_CAST, GOAT_PAD, type Cast } from './cast';
import { Environment, envFrom, horizonColor, loadStage, loadWorld, skyDome, sunDir, useSky, worldScans, worldTextures } from './environment';
import { geoFrom, meshFrom, setDetail } from './geo';
import { BubbleMat, canvasTex, dropTextures, FlameMat, glow, groundMat, pbr, real, shared, texture, usePbr } from './materials';
import { layersOf, objMesh, scansFor, ownMat, paletteOf, unitOf } from './models';
import { PLACES } from './places';
import { Post } from './post';
import { hasScan, keepScans, loadScan, scan, scanMesh, setAniso } from './scans';
import { Smoke } from './smoke';
import { tintOf } from './tints';
import { goldMat, putMesh, tyreMesh, vehicleScans, VehicleView, type Cosmetics } from './vehicles';

export type Quality = 'low' | 'medium' | 'high';
const QUALITY = {
  low: { dpr: 1, shadow: 0, chunks: 110, puffs: 40, far: 105, detail: 0, marks: 60, tufts: 0, post: false, ao: false, msaa: 0 },
  medium: { dpr: 1.25, shadow: 1024, chunks: 240, puffs: 90, far: 135, detail: 1, marks: 60, tufts: 0.45, post: true, ao: false, msaa: 2 },
  high: { dpr: 1.75, shadow: 2048, chunks: 480, puffs: 170, far: 175, detail: 2, marks: 60, tufts: 1, post: true, ao: true, msaa: 4 },
} as const;

const COL = new THREE.Color(), V = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), S = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), AX = new THREE.Vector3(), E = new THREE.Euler();
const TRAILS: Record<string, number[]> = { none: [], sun: [0xffd21f, 0xff8a1f], rainbow: [0xf23b4b, 0xff8a1f, 0xffd21f, 0x4cc94a, 0x2f8dff, 0x8a3ffc], slime: [0x6fe04a], candy: [0xff7ac0, 0xffffff], neon: [0x18f0ff, 0xff3df0] };
const JOY = [0xd8a428, 0xb8322a, 0x2a5a9a, 0xe8e4da, 0x3a7a4a, 0xd86a22];

let dot: THREE.CanvasTexture | null = null;
const softDot = (): THREE.CanvasTexture => (dot ??= canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,.62)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }));
const coinMat = new THREE.MeshStandardMaterial({ color: 0xf2b632, metalness: 1, roughness: 0.24, emissive: 0x6a3a00, emissiveIntensity: 0.35 });
// the low preset has no post pass: give it the same camera curve
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', 'vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; return clamp((color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14), 0.0, 1.0); }');
/** What the camera must receive so that the curve lands on this colour. */
const invFilm = (hex: string, exp: number): THREE.Color => { const c = new THREE.Color(hex), f = (y: number): number => { y = Math.min(y, 0.985); return (-0.59 * y + 0.03 - Math.sqrt(Math.max(0, -1.0127 * y * y + 1.3702 * y + 0.0009))) / (2 * (2.43 * y - 2.51)) / exp; }; return c.setRGB(f(c.r), f(c.g), f(c.b)); };
const DUST: Record<string, number> = { bedroom: 0xb8a890, backyard: 0x8a7658, suburbs: 0x9a9488, downtown: 0xa09a92, industrial: 0x9a8a78, desert: 0xc09a6c, neon: 0x6a6872, frozen: 0xf0f4f8, volcano: 0x5a5048, orbital: 0x9a9a9c, garage: 0x9a9a9a };
const SCRAP = [0x8a8d92, 0x3a3d42, 0x6a4028, 0xa8a49c, 0x1c1d20, 0xc8c4bc];

interface Actor { g: THREE.Group; m: THREE.Group; lamps: THREE.Mesh[]; tag?: THREE.Sprite; seen: boolean; spin?: THREE.Object3D }
interface Foe { v: VehicleView; tag: THREE.Sprite; hp: number; scale: number }
interface Kind { ms: THREE.InstancedMesh[]; unit: number; n: number; tint: boolean }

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
  private types = new Map<number, Kind>();
  private palettes = new Map<number, number[]>();
  private marks!: THREE.InstancedMesh; private dust = 0x9a9a9a;
  private coins!: THREE.InstancedMesh; private hearts: THREE.InstancedMesh[] = [];
  private chunks!: Bits; private puffs!: Smoke; private sparks!: Bits; private fun!: Bits;
  private sun = new THREE.DirectionalLight(0xffffff, 2.6); private hemi = new THREE.HemisphereLight(0xffffff, 0x88aa66, 1.7);
  private rings: { m: THREE.Mesh; t: number; T: number; r: number }[] = [];
  private warns: THREE.Mesh[] = []; private shots: THREE.InstancedMesh; private lane: THREE.Mesh;
  private foes = new Map<number, Foe>(); private wall: THREE.Mesh | null = null;
  private actors = new Map<number, Actor>(); private bossA: Actor | null = null;
  private goat!: THREE.Group; private gnomes: THREE.Group[] = []; private arrow: THREE.Mesh; private blob: THREE.Mesh; private bubble: THREE.Mesh; private flame: THREE.Mesh;
  private trail: { mesh: THREE.Mesh; pts: { x: number; y: number; z: number; r: number }[]; colors: number[] } | null = null;
  private fr = new THREE.Frustum(); private sph = new THREE.Sphere();
  private camPos = new THREE.Vector3(0, 8, -14); private look = new THREE.Vector3(); private camH = 0; private fov = 58; private shake = 0; private kick = 0; private bossLook = 0;
  private sim: Sim | null = null; private time = 0; private cos: Cosmetics; private paint: number | null = null;
  private evo = 0; private oldScale = 1; private ms = 16; private msT = 0;
  private stage: THREE.Group | null = null; stageVehicle: VehicleView | null = null; private stageSpin = 0.6; stageDrag = 0;

  constructor(readonly canvas: HTMLCanvasElement, cos: Cosmetics) {
    this.cos = cos;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.post = new Post(this.renderer); setAniso(this.renderer.capabilities.getMaxAnisotropy());
    this.renderer.shadowMap.type = THREE.PCFShadowMap; this.sun.shadow.radius = 2.4;
    this.scene.add(this.sun, this.sun.target, this.hemi, this.camera);
    this.sun.shadow.bias = -0.0016; this.sun.shadow.normalBias = 0.2;
    this.arrow = new THREE.Mesh(geoFrom([{ k: 'c', c: 0xffb020, s: [0, 0.55, 1.3], p: [0, 0, 0.5], r: [1.5708, 0, 0], n: 4 }, { k: 'b', c: 0xffb020, s: [0.4, 0.3, 0.9], p: [0, 0, -0.5] }], false), glow);
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, map: softDot(), transparent: true, opacity: 0.32, depthWrite: false }));
    this.bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 26), new BubbleMat(0x9fd0ff)); this.bubble.visible = false;
    this.flame = new THREE.Mesh(geoFrom([{ k: 'c', c: 0xffe14a, s: [0.02, 0.42, 2.4], p: [0, 0, -1.2], r: [-1.5708, 0, 0], n: 12 }], false), new FlameMat(0xffa02a)); this.flame.visible = false;
    this.shots = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x2a1a14, flatShading: true, roughness: 1, emissive: 0xff3a08, emissiveIntensity: 1.6 }), 32); this.shots.frustumCulled = false; this.shots.count = 0;
    const warnMat = new THREE.MeshBasicMaterial({ color: 0xff2a14, transparent: true, opacity: 0.45, depthWrite: false });
    this.lane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5), warnMat.clone()); this.lane.visible = false;
    for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2), warnMat.clone()); m.visible = false; this.warns.push(m); this.scene.add(m); }
    for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(0.78, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.visible = false; this.rings.push({ m, t: 1, T: 1, r: 1 }); this.scene.add(m); }
    this.scene.add(this.arrow, this.blob, this.bubble, this.flame, this.shots, this.lane);
  }

  // ───────────────────────────── setup
  setQuality(q: Quality): void {
    this.quality = q; const c = QUALITY[q];
    setDetail(c.detail); usePbr(c.post); this.usePost = c.post && Post.supported(this.renderer); this.post.useAo = c.ao; this.renderer.toneMapping = this.usePost ? THREE.NoToneMapping : THREE.CustomToneMapping;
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

  private makeVehicle(id: string): void { const need = vehicleScans(id, this.cos); if (!this.have(need)) { void Promise.all(need.map(loadScan)).then(() => { if (this.sim?.prof.vehicle === id) this.makeVehicle(id); }); if (this.vehicle) return; }
    this.vehicle?.dispose(); this.vehicle = new VehicleView(id, this.cos, this.paint); this.scene.add(this.vehicle.root); }
  private makeTrail(): void {
    if (this.trail) { this.scene.remove(this.trail.mesh); this.trail.mesh.geometry.dispose(); this.trail = null; }
    const colors = TRAILS[this.cos.trail] ?? []; if (!colors.length) return;
    const N = 34, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
    const idx: number[] = []; for (let i = 0; i < N - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(idx);
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.85, color: new THREE.Color(1.6, 1.6, 1.6) })); mesh.frustumCulled = false; this.scene.add(mesh);
    this.trail = { mesh, pts: [], colors };
  }

  private have(ids: string[]): boolean { return ids.every(hasScan); }
  private get aniso(): number { return Math.min(this.quality === 'low' ? 2 : 8, this.renderer.capabilities.getMaxAnisotropy()); }
  /** Fetches everything a world needs to be drawn, then quietly everything it will need later. */
  async prepare(world: number, vehicle: string, level: number, step: (f: number) => void, rides: string[] = []): Promise<void> {
    const w = WORLDS[world], now = [...vehicleScans(vehicle, this.cos), ...rides.flatMap((q) => vehicleScans(q))], next = nextVehicleAfter(level), later = [...new Set([...castScans(BOSS_CAST[w.boss]), ...Object.values(ENEMY_CAST).flatMap(castScans), ...(next ? vehicleScans(next.id, this.cos) : [])])];
    this.unload(); this.hideStage(); keepScans(new Set([...worldScans(world), ...now, ...later])); dropTextures(new Set(worldTextures(w.id)));
    await loadWorld(world, now, this.aniso, step); this.later = later;
  }
  private later: string[] = [];
  async prepareStage(vehicle: string, cos: Cosmetics, step: (f: number) => void = () => {}): Promise<void> { await loadStage([...vehicleScans(vehicle, cos), 'goat', 'gnome'], this.aniso, step); }
  /** The garage has textures of its own; somebody arriving from their first match has never seen them. */
  private get stageReady(): boolean { return !!texture('s/garage.webp') && !!texture('f/concrete_floor_worn_001_c.webp') && !!texture('f/concrete_floor_worn_001_n.webp'); }

  load(sim: Sim): void {
    this.unload(); this.hideStage();
    this.sim = sim; const w = WORLDS[sim.cfg.world], c = QUALITY[this.quality];
    this.env = new Environment(this.renderer, sim.cfg.world, sim.zones, sim.cfg.seed, c.tufts, sim.goat); this.scene.add(this.env.group);
    const D = PLACES[w.id], hz = horizonColor(w.id), f = this.post.final.uniforms; this.dust = DUST[w.id]; this.scene.fog = new THREE.Fog(0, c.far * 0.55, D.far * 1.25); this.scene.fog.color.copy(invFilm(hz, D.exp));
    this.light(D.sun[0], D.sun[1], hz, D.env, this.env.env); f.uExp.value = D.exp; f.uGain.value.setRGB(...D.gain); f.uNear.value = 70; f.uFar.value = c.far * 2.2; this.renderer.toneMappingExposure = D.exp; this.sunAt.copy(sunDir(w.id, D.sun[2])).multiplyScalar(85);

    const count = new Map<number, number>(); for (const o of sim.objs) count.set(o.def, (count.get(o.def) ?? 0) + 1);
    count.forEach((n, i) => { const d = OBJECTS[i], k = this.kind(layersOf(d), n + (sim.battle ? 160 : 80), unitOf(d), c.shadow > 0); this.types.set(i, k); this.palettes.set(i, paletteOf(d)); });
    const im = (g: THREE.BufferGeometry, mat: THREE.Material, n: number): THREE.InstancedMesh => { const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.scene.add(m); return m; };
    { const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mt = new THREE.MeshBasicMaterial({ color: 0x000000, map: softDot(), transparent: true, opacity: c.post ? 0.42 : 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); this.shade = im(g, mt, sim.objs.length + 40); this.shade.renderOrder = 1; }
    { const g = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), mt = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6, vertexShader: 'varying vec2 q; varying vec3 c; void main(){ q = position.xz; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 q; varying vec3 c; void main(){ float r = length(q), a = max(c.r, max(c.g, c.b)); float e = smoothstep(0.9, 0.93, r) * smoothstep(1.0, 0.97, r) + 0.14 * smoothstep(0.55, 0.95, r) * step(r, 0.95); gl_FragColor = vec4(c / max(a, 1e-3) * 1.6, e * a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }' }); this.marks = im(g, mt, c.marks); this.marks.setColorAt(0, COL.set(0)); this.marks.renderOrder = 2; }
    { const g = new THREE.LatheGeometry([[0, -0.05], [0.3, -0.05], [0.32, -0.08], [0.4, -0.08], [0.42, -0.05], [0.42, 0.05], [0.4, 0.08], [0.32, 0.08], [0.3, 0.05], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), c.detail ? 28 : 14).rotateX(Math.PI / 2); this.coins = im(g, coinMat, 150); this.coins.castShadow = c.shadow > 0; }
    this.hearts = scan('medkit').map((p) => { const m = im(p.geo, pbr ? p.mat : p.low, 12); m.userData.shared = true; return m; });

    this.chunks = new Bits(shard(), real, c.chunks, this.quality === 'high');
    this.puffs = new Smoke(c.puffs);
    this.sparks = new Bits(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.2) }), Math.round(c.chunks * 0.6)); this.sparks.gravity = 16;
    this.fun = new Bits(this.funGeo(), this.cos.fx === 'confetti' ? new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }) : real, Math.round(c.chunks * 0.4)); if (this.cos.fx === 'confetti') Object.assign(this.fun, { gravity: 9, drag: 1.4 });
    this.scene.add(this.chunks.mesh, this.puffs.mesh, this.sparks.mesh, this.fun.mesh);

    this.goat = putMesh(['goat', 3.4, 0, 0, 0]); { const g = new THREE.Group(); g.add(this.goat); this.goat = g; } this.goat.position.set(sim.goat.x, 0.3, sim.goat.z);
    const pad = meshFrom(GOAT_PAD); pad.position.set(sim.goat.x, 0, sim.goat.z); pad.castShadow = false; pad.receiveShadow = true; this.scene.add(this.goat, pad); this.extra.push(this.goat, pad);
    const beam = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float h; varying vec3 n; varying vec3 v; void main(){ h = position.y / 44.0; vec4 p = modelViewMatrix * vec4(position,1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }', fragmentShader: 'varying float h; varying vec3 n; varying vec3 v; void main(){ float e = pow(abs(dot(normalize(n.xz + 1e-4), normalize(v.xz + 1e-4))), 2.5); gl_FragColor = vec4(vec3(1.0, 0.76, 0.36) * e * pow(1.0 - h, 1.6) * 0.75, 1.0); }' });
    for (const k of sim.pickups) if (k.kind === 'secret') { const g = new THREE.Group(); const m = scanMesh('gnome', 1.7); m.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).material = goldMat(); }); g.add(m, new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.5, 44, 14, 1, true).translate(0, 22, 0), beam)); g.position.set(k.x, 0.4, k.z); g.userData.id = k.id; this.scene.add(g); this.gnomes.push(g); }

    if (sim.battle) { this.wall = stormWall(); this.scene.add(this.wall); }
    this.makeVehicle(sim.prof.vehicle); this.makeTrail();
    this.camH = sim.p.heading; this.snap(); void Promise.all(this.later.map((q) => loadScan(q).catch(() => {}))); this.later = [];
  }
  private kind(ls: ReturnType<typeof layersOf>, n: number, unit: number, shadow: boolean): Kind {
    const ms = ls.map((l) => { const m = new THREE.InstancedMesh(l.geo, l.mat, n); m.castShadow = m.receiveShadow = shadow; m.frustumCulled = false; m.count = 0; m.userData.shared = !l.own; this.scene.add(m); return m; });
    let tint: THREE.InstancedBufferAttribute | null = null; ms[0].instanceMatrix.setUsage(THREE.DynamicDrawUsage); ms.forEach((m, i) => { m.instanceMatrix = ms[0].instanceMatrix; if (ls[i].tinted) m.instanceColor = tint ??= new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3).setUsage(THREE.DynamicDrawUsage); });
    return { ms, unit, n: 0, tint: !!tint };
  }
  private sunAt = new THREE.Vector3(26, 52, -18);
  private extra: THREE.Object3D[] = [];
  private funGeo(): THREE.BufferGeometry {
    const P: Record<string, Part[]> = {
      hearts: [{ k: 's', c: 0xa01424, s: [0.5, 0.5, 0.35], p: [-0.32, 0.25, 0] }, { k: 's', c: 0xa01424, s: [0.5, 0.5, 0.35], p: [0.32, 0.25, 0] }, { k: 'c', c: 0xa01424, s: [0.72, 0.02, 0.95], p: [0, -0.35, 0], n: 8 }],
      ducks: [{ k: 's', c: 0xffd21f, s: [0.6, 0.45, 0.75], p: [0, 0, 0] }, { k: 's', c: 0xffd21f, s: [0.4, 0.4, 0.4], p: [0, 0.6, 0.3] }, { k: 'b', c: 0xff8a1f, s: [0.35, 0.14, 0.35], p: [0, 0.55, 0.75] }],
      toast: [{ k: 'b', c: 0xe8b870, s: [1, 1, 0.24], p: [0, 0, 0] }, { k: 'b', c: 0xb87830, s: [1.08, 0.2, 0.26], p: [0, 0.48, 0] }],
    };
    return P[this.cos.fx] ? geoFrom(P[this.cos.fx], false) : new THREE.PlaneGeometry(1, 0.6);
  }
  unload(): void {
    if (!this.sim) return;
    this.env?.dispose(); this.env = null;
    const kill = (m: THREE.Mesh, mat = false): void => { this.scene.remove(m); if (!m.userData.shared) m.geometry.dispose(); if (mat && ownMat(m.material as THREE.Material)) (m.material as THREE.Material).dispose(); (m as THREE.InstancedMesh).dispose?.(); };
    this.types.forEach((k) => k.ms.forEach((m) => kill(m))); this.types.clear();
    [this.shade, this.marks, this.coins, ...this.hearts].forEach((m) => kill(m));
    [this.chunks, this.puffs, this.sparks, this.fun].forEach((b) => kill(b.mesh, true));
    this.actors.forEach((a) => this.dropActor(a)); this.actors.clear();
    if (this.bossA) { this.dropActor(this.bossA); this.bossA = null; }
    for (const g of [...this.gnomes, ...this.extra]) { this.scene.remove(g); free(g); }
    this.gnomes = []; this.extra = [];
    this.foes.forEach((f) => this.dropFoe(f)); this.foes.clear(); if (this.wall) { this.scene.remove(this.wall); this.wall.geometry.dispose(); (this.wall.material as THREE.Material).dispose(); this.wall = null; }
    this.vehicle?.dispose(); this.vehicle = null;
    this.warns.forEach((w) => (w.visible = false)); this.lane.visible = false; this.shots.count = 0;
    if (this.trail) this.trail.pts = [];
    this.sim = null;
  }
  private dropActor(a: Actor): void { this.scene.remove(a.g); free(a.g); }

  // ───────────────────────────── garage stage
  showStage(id: string, cos: Cosmetics, paint: number | null): void {
    this.unload(); setDetail(QUALITY[this.quality].detail);
    if (!this.stageReady || !this.have([...vehicleScans(id, cos), 'goat', 'gnome'])) { void this.prepareStage(id, cos).then(() => { if (!this.sim) this.showStage(id, cos, paint); }); return; }
    useSky('garage', 1, 1); shared.uSun.value.set(0.35, 0.8, 0.5).normalize(); shared.uMask.value = null;
    if (this.stage && this.stagePbr !== pbr) { this.scene.remove(this.stage); free(this.stage); this.stage = null; }
    if (!this.stage) {
      this.stagePbr = pbr; this.stage = new THREE.Group(); const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64).rotateX(-Math.PI / 2), groundMat('concrete_floor_worn_001', 5, { horizon: true, melt: [7, 17], tint: 0xb8b4ae })); floor.receiveShadow = true;
      const pod = meshFrom([...on('plate', cyl(0x9a9da2, 3.5, 3.6, 0.22, 0, 0.11, 0, 0, 0, 0, 64)), ...on('paint', cyl(0xc89a18, 3.62, 3.7, 0.1, 0, 0.05, 0, 0, 0, 0, 64)), ...on('rust', ...Array.from({ length: 24 }, (_, i) => box(0xffffff, 0.06, 0.03, 0.7, Math.sin(i * 0.2618) * 3.05, 0.225, Math.cos(i * 0.2618) * 3.05, 0, i * 0.2618)))]);
      const gary = putMesh(['goat', 2.6, -5.6, 0, -3.4, 0.9]), g2 = putMesh(['gnome', 1.1, 4.9, 0, -1.7, -0.7]); this.stage.add(skyDome(200), floor, pod, gary, g2); this.scene.add(this.stage);
    }
    this.stage.visible = true; this.scene.fog = null; this.scene.background = null; this.dust = DUST.garage;
    if (pbr && !this.stageRt) this.stageRt = envFrom(this.renderer, 'garage'); this.light(0xfff2e0, 3.4, horizonColor('garage'), 1.15, pbr ? this.stageRt!.texture : null); const f = this.post.final.uniforms; f.uExp.value = 1; f.uGain.value.setRGB(1.01, 1, 0.98); f.uNear.value = 15; f.uFar.value = 40; this.renderer.toneMappingExposure = 1;
    this.stageVehicle?.dispose(); this.stageVehicle = new VehicleView(id, cos, paint);
    const k = 3.1 / Math.max(2.4, this.stageVehicle.height); this.stageVehicle.root.scale.setScalar(Math.min(1.5, k * 1.25)); this.stageVehicle.root.position.y = 0.22; this.stageVehicle.bump(0.8);
    this.scene.add(this.stageVehicle.root);
    this.blob.visible = this.arrow.visible = this.flame.visible = this.bubble.visible = false;
  }
  private stagePbr = true;
  /** Studio shot for the menus: any model, alone, on the garage floor. Used by scripts/portraits.mjs. */
  async portrait(kind: 'v' | 'o' | 'b' | 's', id: string, cos: Cosmetics = PLAIN): Promise<void> {
    const ids = kind === 'o' ? scansFor([id]) : kind === 'b' ? castScans(BOSS_CAST[id]) : vehicleScans(id, cos); await loadStage([...ids, 'goat', 'gnome', ...vehicleScans('racer')], this.aniso, () => {}); await Promise.all(ids.map(loadScan));
    this.showStage(kind === 'v' || kind === 's' ? id : 'racer', cos, null); this.stage!.children.forEach((c, i) => { c.visible = i < 2; });
    const v = this.stageVehicle!.root, g = new THREE.Group(); if (kind === 'v' || kind === 's') g.add(v); else { v.visible = false; if (kind === 'o') g.add(objMesh(objDef(id), tintOf(id, 3))); else g.add(this.actor(BOSS_CAST[id], false, true)!.g); }
    g.rotation.y = 0.62; g.position.y = 0; v.position.y = 0; v.scale.setScalar(1); this.scene.add(g); g.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(g), c = bb.getCenter(new THREE.Vector3()), s = bb.getSize(new THREE.Vector3()), R = Math.max(s.y, Math.hypot(s.x, s.z) * 0.82) / 2, k = 2.6 / R; g.scale.setScalar(k); g.position.set(-c.x * k, -bb.min.y * k, -c.z * k);
    this.sun.position.set(-7, 14, 10); this.shadowBox(9); const cam = this.camera; cam.fov = 30; cam.position.set(0, c.y * k + 3.2, 11.4); cam.lookAt(0, (c.y - bb.min.y) * k, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); shared.uCam.value.copy(cam.position); this.draw(); this.scene.remove(g); this.stage!.children.forEach((q) => { q.visible = true; });
  }
  hideStage(): void { if (this.stage) this.stage.visible = false; this.stageVehicle?.dispose(); this.stageVehicle = null; }
  get staged(): boolean { return !!this.stage?.visible; }

  renderStage(dt: number, shift = 0): void {
    this.time += dt; this.stageSpin += dt * 0.5 + this.stageDrag; this.stageDrag *= Math.exp(-6 * dt);
    const v = this.stageVehicle; if (v) { v.root.rotation.y = this.stageSpin; v.update(dt, { speed: 2.5, steer: Math.sin(this.time * 0.7) * 0.5, drift: 0, air: false, ability: this.time % 6 < 1, turbo: false }); }
    this.sun.position.set(7, 16, 10); this.sun.target.position.set(0, 0, 0); this.shadowBox(12);
    const portrait = this.camera.aspect < 0.9, d = portrait ? 15 : 11.5;
    this.camera.fov = 46; this.camera.position.set(0, 3, d); this.camera.lookAt(0, portrait ? 0.6 : 1.7, 0); shared.uCam.value.copy(this.camera.position);
    this.camera.setViewOffset(innerWidth, innerHeight, portrait ? 0 : shift * innerWidth, portrait ? shift * innerHeight * 0.7 : 0, innerWidth, innerHeight);
    this.camera.updateProjectionMatrix();
    shared.uTime.value = this.time; this.post.final.uniforms.uBoost.value = 0; this.draw();
    this.camera.clearViewOffset();
  }

  // ───────────────────────────── events → fireworks
  on(e: Ev): void {
    const x = e.x ?? 0, z = e.z ?? 0, sc = this.sim?.size ?? 1;
    switch (e.t) {
      case 'smash': {
        const o = e.o!, d = OBJECTS[o.def], pal = this.palettes.get(o.def)!, k = this.quality === 'low' ? 0.5 : 1, n = Math.round((d.kind === 'punt' ? 4 : 7 + d.tier * 7) * k), sp = 6 + d.tier * 2;
        for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = Math.random() * sp, y = Math.random() * d.h * 0.8; this.chunks.add(o.x + (Math.random() - 0.5) * d.hx * 1.6, y + 0.3, o.z + (Math.random() - 0.5) * d.hz * 1.6, Math.sin(a) * q + o.dx * (d.kind === 'punt' ? 0.3 : 7), 5 + Math.random() * (7 + d.tier * 2), Math.cos(a) * q + o.dz * (d.kind === 'punt' ? 0.3 : 7), (0.18 + Math.random() * 0.3) * (1 + d.tier * 0.42), 0.9 + Math.random() * 0.8, pal[i % pal.length], 0.6 + Math.random(), 0.5 + Math.random()); }
        for (let i = 0; i < 2 + d.tier * 2 * k; i++) this.puff(o.x + (Math.random() - 0.5) * d.hx * 2, d.kind === 'collapse' ? 0.6 : d.h * 0.3, o.z + (Math.random() - 0.5) * d.hz * 2, 0.5 + d.tier * 0.45, this.dust);
        for (let i = 0; i < 4; i++) this.sparks.add(o.x, d.h * 0.5, o.z, (Math.random() - 0.5) * 22, 4 + Math.random() * 12, (Math.random() - 0.5) * 22, 0.16 + d.tier * 0.05, 0.4, i % 2 ? 0xffffff : 0xffd21f, 0.4, 2.4);
        if (this.cos.fx !== 'none') for (let i = 0; i < 3 + d.tier; i++) this.fun.add(o.x, d.h * 0.5 + 0.5, o.z, (Math.random() - 0.5) * 14, 8 + Math.random() * 9, (Math.random() - 0.5) * 14, 0.32 + d.tier * 0.09, 1.4, this.cos.fx === 'confetti' ? JOY[(Math.random() * 6) | 0] : 0xffffff);
        this.vehicle?.bump(0.25 + d.tier * 0.14); this.addShake(0.05 + d.tier * d.tier * 0.035);
        break;
      }
      case 'dmg': for (let i = 0; i < 5; i++) this.sparks.add(x, 1.5 * sc, z, (Math.random() - 0.5) * 24, 5 + Math.random() * 12, (Math.random() - 0.5) * 24, 0.2 * sc, 0.4, 0xffc060, 0.4, 2.2); break;
      case 'clash': for (let i = 0; i < 14; i++) this.sparks.add(x, 1.2 * sc, z, (Math.random() - 0.5) * 32, 4 + Math.random() * 14, (Math.random() - 0.5) * 32, 0.2 * sc, 0.5, 0xffb040, 0.4, 2.6); this.addShake(0.45); this.vehicle?.bump(0.8); break;
      case 'elim': { const n = this.near(x, z, 1); this.addShake(n * (e.big ? 0.8 : 0.4)); if (n > 0) { this.ring(x, z, 12 * sc, 0.5, 0xffd080); for (let i = 0; i < 26; i++) this.chunks.add(x, 2, z, (Math.random() - 0.5) * 30, 8 + Math.random() * 18, (Math.random() - 0.5) * 30, 0.5 * sc, 2, SCRAP[i % 6], 0.4 + Math.random(), 0.4 + Math.random()); for (let i = 0; i < 9; i++) this.puff(x, 1 + Math.random() * 3, z, 1.5 * sc, [0xffa040, 0xff7a20, 0x24211f][i % 3], undefined, undefined, i % 3 < 2 ? 5 : 1); } break; }
      case 'crown': if (e.n === 1 && this.sim) { const p = this.sim.p; for (let i = 0; i < 5; i++) this.confetti(p.x + (Math.random() - 0.5) * 14, 5, p.z + (Math.random() - 0.5) * 14, 50); this.ring(p.x, p.z, 22 * sc, 1, 0xffd080); } break;
      case 'junk': { const d = OBJECTS[e.n!], pal = this.palettes.get(e.n!) ?? SCRAP; for (let i = 0; i < 9; i++) this.chunks.add(x, 1, z, (Math.random() - 0.5) * 22, 5 + Math.random() * 12, (Math.random() - 0.5) * 22, (0.2 + Math.random() * 0.25) * (1 + d.tier * 0.3) * Math.sqrt(sc), 1 + Math.random(), pal[i % pal.length], 0.6 + Math.random(), 0.5 + Math.random()); this.puff(x, 0.8, z, 0.8 + (e.r ?? 2) * 0.18, this.dust); this.addShake(this.near(x, z, 0.16)); break; }
      case 'fire': this.kick = Math.min(1, this.kick + 0.12); this.addShake(0.12); this.vehicle?.bump(0.3); break;
      case 'launch': this.ring(x, z, 9 * sc, 0.45, 0xffe0a0); this.addShake(0.4); break;
      case 'stick': this.vehicle?.bump(0.2); break;
      case 'drop': for (let i = 0; i < 6; i++) this.chunks.add(x, 1.5 * sc, z, (Math.random() - 0.5) * 18, 6 + Math.random() * 9, (Math.random() - 0.5) * 18, 0.35 * sc, 1.4, SCRAP[i % 6], 0.6 + Math.random(), 0.5); break;
      case 'clank': for (let i = 0; i < 6; i++) this.sparks.add(x, (e.y ?? 1), z, (Math.random() - 0.5) * 18, 3 + Math.random() * 9, (Math.random() - 0.5) * 18, 0.16 * sc, 0.35, 0xffe14a, 0.4, 2.2); this.addShake(Math.min(0.3, (e.v ?? 5) * 0.012)); this.vehicle?.bump(0.5); break;
      case 'boom': {
        const r = e.r ?? 5; this.ring(x, z, r * 1.25, 0.4, 0xffe14a); const n = this.quality === 'low' ? 6 : 12;
        for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = Math.random() * r; this.puff(x + Math.sin(a) * q * 0.6, 0.6 + Math.random() * r * 0.5, z + Math.cos(a) * q * 0.6, r * 0.26, [0xffb450, 0xff8a2f, 0xff6a20, 0xffa040][i % 4], undefined, undefined, 5); if (i % 2) this.puff(x + Math.sin(a) * q * 0.5, 1.5 + Math.random() * r * 0.6, z + Math.cos(a) * q * 0.5, r * 0.3, 0x24211f); this.sparks.add(x, 1, z, Math.sin(a) * r * 3, 6 + Math.random() * 14, Math.cos(a) * r * 3, 0.3, 0.6, i % 2 ? 0xffd21f : 0xff8a1f); }
        this.addShake(this.near(x, z, e.big ? 0.6 : 0.3)); break;
      }
      case 'stomp': case 'wave': this.ring(x, z, e.r ?? 4, 0.45, e.t === 'wave' ? 0xcfe8f0 : 0xffffff); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.28; this.puff(x + Math.sin(a) * (e.r ?? 4) * 0.5, 0.4, z + Math.cos(a) * (e.r ?? 4) * 0.5, 0.5 * sc, e.t === 'wave' ? 0xdce8ec : this.dust, Math.sin(a) * 9, Math.cos(a) * 9); } this.addShake(this.near(x, z, e.big ? 0.55 : 0.22)); break;
      case 'land': for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.28; this.puff(x + Math.sin(a) * sc, 0.2, z + Math.cos(a) * sc, 0.4 * sc, this.dust, Math.sin(a) * 6, Math.cos(a) * 6); } this.vehicle?.bump(0.8); break;
      case 'level': this.ring(x, z, 7 * sc, 0.6, 0xffd21f); this.confetti(x, 2 * sc, z, 16); this.vehicle?.bump(1); break;
      case 'evolve': this.makeVehicle(e.k!); this.evo = 2.1; this.vehicle!.bump(1.4); if (this.sim) { const p = this.sim.p; this.confetti(p.x, 3 * sc, p.z, 60); this.ring(p.x, p.z, 14 * sc, 0.9, 0xffffff); this.ring(p.x, p.z, 9 * sc, 0.7, 0xffd9a0); } break;
      case 'geyser': for (let i = 0; i < 16; i++) this.puff(x + (Math.random() - 0.5) * 2, 0.5 + i * 0.4, z + (Math.random() - 0.5) * 2, 0.6, 0xe8eef0); this.ring(x, z, 5, 0.4, 0xdde8ec); break;
      case 'spring': this.ring(x, z, 4.5, 0.35, 0xffffff); break;
      case 'warp': this.snap(); this.ring(x, z, 6, 0.4, 0xa890ff); if (this.sim) this.ring(this.sim.p.x, this.sim.p.z, 8, 0.5, 0xa890ff); this.trail && (this.trail.pts = []); break;
      case 'sell': this.confetti(x, 4, z, 34); this.ring(x, z, 9, 0.6, 0xffd21f); break;
      case 'secret': this.confetti(x, 3, z, 44); this.ring(x, z, 9, 0.6, 0xffd21f); break;
      case 'hurt': this.addShake(0.4); this.vehicle?.bump(0.9); break;
      case 'wreck': this.addShake(0.9); if (this.vehicle) this.vehicle.root.visible = false; for (let i = 0; i < 26; i++) this.chunks.add(x, 1, z, (Math.random() - 0.5) * 24, 6 + Math.random() * 14, (Math.random() - 0.5) * 24, 0.45 * sc, 1.7, SCRAP[i % 6], 0.4 + Math.random(), 0.4 + Math.random()); for (let i = 0; i < 9; i++) this.puff(x, 1, z, 1.2 * sc, 0x2c2a28); break;
      case 'respawn': if (this.vehicle) this.vehicle.root.visible = true; this.ring(x, z, 5 * sc, 0.4, 0xffffff); this.trail && (this.trail.pts = []); break;
      case 'enemyDown': case 'enemyHit': for (let i = 0; i < (e.t === 'enemyDown' ? 16 : 5); i++) this.chunks.add(x, 1.2, z, (Math.random() - 0.5) * 18, 5 + Math.random() * 12, (Math.random() - 0.5) * 18, 0.3 * sc, 1.2, SCRAP[i % 6], 0.4 + Math.random(), 0.4 + Math.random()); if (e.t === 'enemyDown') { this.ring(x, z, 4 * sc, 0.3, 0xffffff); this.puff(x, 1, z, 1.2 * sc, 0xffffff); this.addShake(0.18); } break;
      case 'bossHit': for (let i = 0; i < 12; i++) this.sparks.add(x + (Math.random() - 0.5) * 4, 3 + Math.random() * 3, z + (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 30, 5 + Math.random() * 14, (Math.random() - 0.5) * 30, e.big ? 0.4 : 0.22, 0.5, e.big ? 0xffd21f : 0xffffff, 0.4, 2.4); this.addShake(e.big ? 0.4 : 0.2); break;
      case 'bossIn': this.bossLook = 2.4; break;
      case 'bossPhase': this.ring(x, z, 18, 0.7, 0xf23b4b); this.addShake(0.5); break;
      case 'bossDown': this.confetti(x, 6, z, 90); this.ring(x, z, 26, 1, 0xffd21f); this.ring(x, z, 16, 0.8, 0xffffff); this.addShake(1); for (let i = 0; i < 40; i++) this.chunks.add(x, 4, z, (Math.random() - 0.5) * 34, 8 + Math.random() * 20, (Math.random() - 0.5) * 34, 0.9, 2.2, SCRAP[i % 6], 0.3 + Math.random(), 0.3 + Math.random()); break;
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
  private actor(c0: Cast, tag: boolean, boss = false): Actor | null {
    const need = castScans(c0); if (!this.have(need)) { for (const q of need) void loadScan(q); return null; }
    const g = new THREE.Group(), m = new THREE.Group(); if (c0.parts) m.add(meshFrom(c0.parts)); let spin: THREE.Object3D | undefined; for (const p of c0.puts) { const q = putMesh(p); m.add(q); if (c0.spin) spin = q; }
    for (const [x, z, r, w] of c0.tyres ?? []) { const t = tyreMesh(r, w); t.position.set(x, r, z); m.add(t); }
    // every Ministry vehicle carries the lights. It is in the manual
    const [y, z, k] = c0.beacon, bar = meshFrom([...on('flat', box(0x141518, k * 1.5, k * 0.14, k * 0.4, 0, y, z)), ...on('chrome', box(0x9a9ea4, k * 0.2, k * 0.2, k * 0.34, 0, y + k * 0.14, z))]); m.add(bar);
    const lamps = [-1, 1].map((q) => { const l = new THREE.Mesh(new THREE.BoxGeometry(k * 0.56, k * 0.22, k * 0.34), new THREE.MeshStandardMaterial({ color: q < 0 ? 0x5a0a08 : 0x0a1a5a, roughness: 0.2, emissive: q < 0 ? 0xff1a0a : 0x1a4aff, emissiveIntensity: 0 })); l.position.set(q * k * 0.42, y + k * 0.18, z); m.add(l); return l; });
    g.add(m); this.scene.add(g); const a: Actor = { g, m, lamps, seen: true, spin }; void boss;
    if (tag) {
      this.cpuTag ??= this.sprite((c, w, h) => { c.fillStyle = 'rgba(12,13,16,.82)'; c.beginPath(); c.roundRect(10, 14, w - 20, h - 40, 8); c.fill(); c.fillStyle = '#ff5a3c'; c.fillRect(22, h - 34, w - 44, 4); c.fillStyle = '#fff'; c.font = '700 34px system-ui,sans-serif'; c.textAlign = 'center'; c.fillText('CPU', w / 2, 49); }, 128, 88);
      a.tag = this.cpuTag.clone(); a.tag.scale.set(1.6, 1.1, 1); a.tag.position.y = c0.h + 1; g.add(a.tag);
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
    if (p.ground && speed > 9 && Math.random() < dt * (Math.abs(p.drift) > 4 ? 34 : 9)) this.puff(px - Math.sin(p.heading) * size * 1.4, 0.25, pz - Math.cos(p.heading) * size * 1.4, 0.32 * size, this.dust);
    const shield = sim.ab.on && ['shield', 'worldbreak', 'shred', 'magnet', 'lowgrav', 'multi'].includes(sim.veh.ability); this.bubble.visible = shield; if (shield) { this.bubble.position.set(px, py + size * 1.2, pz); this.bubble.scale.setScalar(size * (sim.veh.ability === 'shred' ? 2.5 : 2.7) * (1 + Math.sin(ts * 9) * 0.04)); (this.bubble.material as THREE.MeshBasicMaterial).color.set(sim.veh.turboColor); }
    this.updateTrail(px, py, pz, size, speed);

    this.updateCamera(dt, px, py, pz, size, speed, cine);
    this.drawObjects(sim, ts, px, pz);
    this.drawPickups(sim, ts);
    this.drawActors(sim, dt, ts); this.drawBattle(sim, dt, px, pz);

    // goat
    const g = sim.goat; this.goat.rotation.y = damp(this.goat.rotation.y, Math.atan2(px - g.x, pz - g.z), 4, dt); this.goat.position.y = 0.3 + (g.happy > 0 ? Math.abs(Math.sin(ts * 11)) * 1.5 : 0); this.goat.rotation.x = g.happy > 0 ? Math.sin(ts * 16) * 0.15 : 0;
    for (const n of this.gnomes) { const k = sim.pickups.find((q) => q.kind === 'secret' && q.id === n.userData.id); n.visible = !!k?.on; n.rotation.y += dt * 2; n.children[0].position.y = 0.5 + Math.sin(ts * 3) * 0.3; }

    this.arrow.visible = !!target && p.dead <= 0 && !cine;
    if (target) { const a = Math.atan2(target.x - px, target.z - pz); this.arrow.position.set(px, py + (v.height + 1.1) * size + Math.sin(ts * 6) * 0.15, pz); this.arrow.rotation.y = a; this.arrow.scale.setScalar(0.8 * size); }

    for (const r of this.rings) if (r.m.visible) { r.t += dt; const f = r.t / r.T; if (f >= 1) { r.m.visible = false; continue; } r.m.scale.setScalar(r.r * (1 - (1 - f) ** 3)); (r.m.material as THREE.MeshBasicMaterial).opacity = (1 - f) * 0.9; }
    this.chunks.update(dt); this.puffs.update(dt); this.sparks.update(dt); this.fun.update(dt);
    this.env!.update(dt, ts, this.camera.position);

    this.sun.position.set(px, 0, pz).add(this.sunAt); this.sun.target.position.set(px, 0, pz); this.shadowBox(26 + size * 13);
    this.boost = damp(this.boost, turbo && !this.reduceMotion ? 1 : 0, 6, dt); this.post.final.uniforms.uBoost.value = this.boost; shared.uTime.value = ts; shared.uCam.value.copy(this.camera.position).lerp(V.set(px, 0, pz), 0.75); shared.uHero.value.set(px, py, pz, size * 1.5);
    this.draw();
  }
  /** Beauty shot from any angle, for covers and screenshots. */
  /** Three-quarter hero shot of whatever the player has become. `take` copies the canvas before the real view is put back. */
  photo(take: () => void): void {
    const c = this.camera, p = this.sim!.p, pos = c.position.clone(), q = c.quaternion.clone(), f = c.fov, a = c.aspect, k = p.r / BAL.player.baseRadius, y = p.heading + 0.62, h = 1.5 * k; const tags: THREE.Object3D[] = [this.arrow]; this.foes.forEach((e) => tags.push(e.tag)); const was = tags.map((t) => t.visible); tags.forEach((t) => { t.visible = false; });
    c.position.set(p.x + Math.sin(y) * 8.4 * k, p.y + 2.7 * k, p.z + Math.cos(y) * 8.4 * k); c.lookAt(p.x, p.y + h, p.z); c.fov = 38 / Math.min(1.2, Math.max(0.7, a / 1.78)); c.updateProjectionMatrix(); c.updateMatrixWorld(); this.draw(); take();
    tags.forEach((t, i) => { t.visible = was[i]; }); c.position.copy(pos); c.quaternion.copy(q); c.fov = f; c.updateProjectionMatrix(); c.updateMatrixWorld(); this.draw();
  }
  beauty(pos: [number, number, number], look: [number, number, number], fov: number): void { const c = this.camera; c.position.set(...pos); c.lookAt(...look); c.fov = fov; c.updateProjectionMatrix(); c.updateMatrixWorld(); this.fr.setFromProjectionMatrix(M.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)); if (this.sim) this.drawObjects(this.sim, this.time, this.sim.p.x, this.sim.p.z); this.arrow.visible = false; this.post.final.uniforms.uBoost.value = 0; this.draw(); }
  private draw(): void { if (this.usePost) this.post.render(this.scene, this.camera, this.time); else this.renderer.render(this.scene, this.camera); }
  private light(sun: number, k: number, hz: string, env: number, map: THREE.Texture | null): void {
    this.sun.color.set(sun); this.sun.intensity = k; this.hemi.color.set(hz).lerp(COL.set(0xffffff), 0.55); this.hemi.groundColor.set(hz).multiplyScalar(0.7); this.hemi.intensity = map ? 0 : env * 2.1; this.scene.environment = map; this.scene.environmentIntensity = env;
    shared.uSunCol.value.set(sun).multiplyScalar(k * 0.3); shared.uAmb.value.set(hz).lerp(COL.set(0xffffff), 0.5).multiplyScalar(0.62 * env);
  }
  private stageRt: THREE.WebGLRenderTarget | null = null;
  private shadowBox(r: number): void { const c = this.sun.shadow.camera; if (Math.abs(c.right - r) > 1.5) { c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 200; c.updateProjectionMatrix(); } this.sun.target.updateMatrixWorld(); }

  private updateTrail(x: number, y: number, z: number, size: number, speed: number): void {
    const tr = this.trail; if (!tr) return;
    const last = tr.pts[0]; if (!last || Math.hypot(last.x - x, last.z - z) > 0.5 * size) tr.pts.unshift({ x, y: y + 0.35 * size, z, r: 0 }); const N = 34; if (tr.pts.length > N) tr.pts.length = N;
    const pos = tr.mesh.geometry.attributes.position as THREE.BufferAttribute, col = tr.mesh.geometry.attributes.color as THREE.BufferAttribute, c = new THREE.Color();
    for (let i = 0; i < N; i++) { const a = tr.pts[Math.min(i, tr.pts.length - 1)], b = tr.pts[Math.min(i + 1, tr.pts.length - 1)]; let dx = a.x - b.x, dz = a.z - b.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const w = size * 0.6 * (1 - i / N) * Math.min(1, speed / 12); pos.setXYZ(i * 2, a.x + dz * w, a.y, a.z - dx * w); pos.setXYZ(i * 2 + 1, a.x - dz * w, a.y, a.z + dx * w); c.set(tr.colors[Math.floor(i / 3 + this.time * 8) % tr.colors.length]); col.setXYZ(i * 2, c.r, c.g, c.b); col.setXYZ(i * 2 + 1, c.r, c.g, c.b); }
    pos.needsUpdate = col.needsUpdate = true;
  }

  private updateCamera(dt: number, x: number, y: number, z: number, size: number, speed: number, cine: number): void {
    const sim = this.sim!, p = sim.p, cam = this.camera, portrait = cam.aspect < 0.85, calm = this.reduceMotion;
    const run = clamp(speed / sim.st.speed, 0, 2), k = Math.pow(size, 0.88) * (1 + Math.min(0.32, sim.pile.length * 0.009));
    this.camH += ((((p.heading - this.camH + Math.PI) % 6.28319) + 6.28319) % 6.28319 - Math.PI) * (1 - Math.exp(-(calm ? 2.2 : 3.4) * dt));
    let dist = (9.4 + run * 1.7 + (p.turbo && !calm ? 1.5 : 0)) * k * (portrait ? 1.35 : 1), h = (5.5 + run * 0.5) * k * (portrait ? 1.35 : 1) + Math.max(0, y) * 0.55, ang = this.camH;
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
    const cam = this.camera.position, far = QUALITY[this.quality].far, maxM = QUALITY[this.quality].marks;
    this.types.forEach((m) => (m.n = 0)); let nm = 0, sh = 0, idx = -1;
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
        if (d.mob) V.y += Math.abs(Math.sin(t * 9 + o.x)) * 0.08;
        if (scared && dp < 9 && d.tier < 3) V.x += Math.sin(t * 46 + o.z) * 0.025;
        if (o.shake > 0) V.x += Math.sin(t * 70) * o.shake * 0.12;
      } else if (o.state === 'punt') { AX.set(o.dz, 0, -o.dx).normalize(); Q.premultiply(Q2.setFromAxisAngle(AX, o.t * o.spin)); const f = clamp((1.5 - o.t) * 4, 0, 1); sx *= f; sy *= f; V.y += 0.5; } else if (o.state === 'topple') { const f = Math.min(1, o.t / 0.5), a = f * f * 1.5; AX.set(o.dz, 0, -o.dx).normalize(); Q.premultiply(Q2.setFromAxisAngle(AX, a)); if (o.t > 0.5) { const q = 1 - (o.t - 0.5) / 0.35; sx *= Math.max(0.01, q); sy *= Math.max(0.01, 0.4 + q * 0.6); } } else if (o.state === 'collapse') { const f = Math.min(1, o.t / 0.7); sy *= Math.max(0.02, 1 - f * f); sx *= 1 + f * 0.16; V.x += Math.sin(t * 60) * 0.18; } else sx = sy = 0.001;
      m.ms[0].instanceMatrix.array.set(M.compose(V, Q, S.set(sx * m.unit, sy * m.unit, sx * m.unit)).elements, m.n * 16); if (m.tint) { const ic = m.ms.find((q) => q.instanceColor)!.instanceColor!; COL.set(tintOf(d.id, idx)).toArray(ic.array, m.n * 3); } m.n++;
      if (o.state === 'up' && dc < 90) { M.compose(V.set(o.x, 0.1, o.z), Q, S.set(d.hx * 2.9 * sx, 1, d.hz * 2.9 * sx)); this.shade.setMatrixAt(sh++, M); }

      // what you can break, and what will break you
      const reach = Math.max(d.hx, d.hz) * o.sc, near = dp - reach; if (o.state !== 'up' || near > 13 || nm >= maxM || (scared && d.tier < 2)) continue;
      const fade = clamp((13 - near) / 6, 0, 1) * (scared ? 0.55 : 0.95), R = reach * 1.22 + 0.35; this.marks.setMatrixAt(nm, M.compose(V.set(o.x, 0.13, o.z), Q.identity(), S.set(R, 1, R))); this.marks.setColorAt(nm++, scared ? COL.setRGB(0.35 * fade, 1 * fade, 0.35 * fade) : COL.setRGB(1 * fade, 0.1 * fade, 0.04 * fade));
    }
    this.drawPile(sim, t);
    this.types.forEach((k) => { for (const m of k.ms) { m.count = k.n; m.visible = k.n > 0; if (m.instanceColor) m.instanceColor.needsUpdate = true; } k.ms[0].instanceMatrix.needsUpdate = true; }); this.shade.count = sh; this.shade.instanceMatrix.needsUpdate = true;
    this.marks.count = nm; this.marks.instanceMatrix.needsUpdate = true; if (this.marks.instanceColor) this.marks.instanceColor.needsUpdate = true;
  }

  /** What you broke, worn. */
  private put(def: number, x: number, y: number, z: number, q: THREE.Quaternion, s: number, i: number): void {
    const m = this.types.get(def), d = OBJECTS[def]; if (!m || m.n * 16 >= m.ms[0].instanceMatrix.array.length) return;
    V.set(0, -d.h * 0.5 * s, 0).applyQuaternion(q); V.x += x; V.y += y; V.z += z;
    m.ms[0].instanceMatrix.array.set(M.compose(V, q, S.setScalar(s * m.unit)).elements, m.n * 16); if (m.tint) COL.set(tintOf(d.id, i)).toArray(m.ms.find((k) => k.instanceColor)!.instanceColor!.array, m.n * 3); m.n++;
  }
  private wear(pile: Stuck[], h: THREE.Object3D, height: number, r: number, run: number, t: number): void {
    const H = height; Q2.setFromAxisAngle(UP, h.rotation.y);
    pile.forEach((s, i) => {
      const pop = s.t < 0.35 ? 1 + Math.sin((s.t / 0.35) * Math.PI) * 0.45 : 1, wob = Math.sin(t * 11 + i * 1.9) * 0.05 * run, R = r * (0.72 + s.shell);
      V.set(s.dx * R * 0.9, H * (0.3 + s.dy * 0.62) + s.dy * s.shell * r * 0.95, s.dz * R * 1.15).applyQuaternion(Q2); const x = h.position.x + V.x, y = h.position.y + V.y + wob * r, z = h.position.z + V.z;
      Q.setFromEuler(E.set(s.rx * 0.6 + wob, s.ry, s.rz * 0.6 + wob)).premultiply(Q2); this.put(s.def, x, y, z, Q, s.s * r * pop, i);
    });
  }
  private drawPile(sim: Sim, t: number): void {
    const h = this.vehicle?.root; if (h && h.visible) this.wear(sim.pile, h, (this.vehicle!.height - 0.4) * this.oldScale, sim.p.r, Math.min(1, Math.hypot(sim.p.vx, sim.p.vz) / sim.st.speed), t);
    for (const r of sim.battle?.rivals ?? []) { const f = this.foes.get(r.id); if (f && r.alive && f.v.root.visible) this.wear(r.pile, f.v.root, (f.v.height - 0.4) * f.scale, r.r, 0.8, t); }
    sim.junk.forEach((j, i) => { const f = Math.min(1, j.t / j.T), y = j.sy * (1 - f) + Math.sin(f * Math.PI) * (2 + j.T * 6) + 0.5; Q.setFromEuler(E.set(j.t * j.spin, i, j.t * j.spin * 0.6)); this.put(j.def, j.sx + (j.x - j.sx) * f, y, j.sz + (j.z - j.sz) * f, Q, j.s * 1.15, i); });
  }

  private dropFoe(f: Foe): void { f.v.dispose(); this.scene.remove(f.tag); f.tag.material.map?.dispose(); f.tag.material.dispose(); }
  private drawBattle(sim: Sim, dt: number, px: number, pz: number): void {
    const b = sim.battle; if (!b) return; const s = b.storm, u = (this.wall!.material as THREE.ShaderMaterial).uniforms; this.wall!.position.set(s.x, 0, s.z); this.wall!.scale.set(s.r, 1, s.r); u.uR.value = s.r; void px; void pz;
    for (const r of b.rivals) {
      let f = this.foes.get(r.id); if (!r.alive) { if (f) { this.dropFoe(f); this.foes.delete(r.id); } continue; }
      if (!f) { if (!this.have(vehicleScans(r.vehicle))) continue; const v = new VehicleView(r.vehicle, PLAIN, r.paint); this.scene.add(v.root); const tag = this.sprite(() => {}, 256, 72); tag.scale.set(4.2, 1.18, 1); this.scene.add(tag); f = { v, tag, hp: -1, scale: r.r / BAL.player.baseRadius }; this.foes.set(r.id, f); }
      const d = Math.hypot(r.x - this.camera.position.x, r.z - this.camera.position.z), size = (f.scale = r.r / BAL.player.baseRadius), show = d < 120; f.v.root.visible = show && !(r.flash > 0.12); f.tag.visible = show && d < 75; if (!show) continue;
      f.v.root.position.set(r.x, r.y, r.z); f.v.root.rotation.y = r.heading; f.v.root.scale.setScalar(size); f.v.update(dt, { speed: Math.hypot(r.vx, r.vz), steer: r.steer, drift: 0, air: false, ability: false, turbo: false, max: sim.st.speed });
      const q = Math.ceil(r.hp * 20); if (q !== f.hp) { f.hp = q; const g = (f.tag.material.map!.image as HTMLCanvasElement).getContext('2d')!; g.clearRect(0, 0, 256, 72); g.font = '700 28px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.lineWidth = 6; g.strokeStyle = '#000c'; const t = r.name + ' · CPU'; g.strokeText(t, 128, 30); g.fillStyle = '#fff'; g.fillText(t, 128, 30); g.fillStyle = '#000c'; g.fillRect(38, 42, 180, 18); g.fillStyle = r.hp > 0.5 ? '#3ce05a' : r.hp > 0.25 ? '#ffc21a' : '#ff3a24'; g.fillRect(41, 45, 174 * Math.max(0, r.hp), 12); f.tag.material.map!.needsUpdate = true; }
      const k = clamp(d / 22, 0.8, 2.4); f.tag.scale.set(4.2 * k, 1.18 * k, 1); f.tag.position.set(r.x, (f.v.height + 1.2 + r.pile.length * 0.03) * size + 0.8 * k, r.z);
    }
  }

  private drawPickups(sim: Sim, t: number): void {
    let n = 0, h = 0; const k = 0.75 + sim.size * 0.3;
    for (const c of sim.pickups) { if (!c.on || c.kind === 'secret') continue; Q.setFromAxisAngle(UP, t * 5 + c.vx); const f = c.t > 12 ? (Math.floor(t * 10) % 2) * k : k; const u = c.kind === 'coin' ? f : f * 0.9; M.compose(V.set(c.x, c.y - (c.kind === 'coin' ? 0 : 0.4), c.z), Q, S.set(u, u, u)); if (c.kind === 'coin') this.coins.setMatrixAt(n++, M); else if (h < 12) { for (const m of this.hearts) m.setMatrixAt(h, M); h++; } }
    this.coins.count = n; this.coins.instanceMatrix.needsUpdate = true; for (const m of this.hearts) { m.count = h; m.instanceMatrix.needsUpdate = true; }
  }

  private drawActors(sim: Sim, dt: number, t: number): void {
    this.actors.forEach((a) => (a.seen = false));
    for (const e of sim.enemies) {
      let a = this.actors.get(e.id);
      if (!a) { const n = this.actor(ENEMY_CAST[e.def.id], true); if (!n) continue; a = n; this.actors.set(e.id, a); }
      a.seen = true; this.pose(a, e, t);
    }
    this.actors.forEach((a, id) => { if (!a.seen) { this.dropActor(a); this.actors.delete(id); } });
    // boss
    const b = sim.boss; this.lane.visible = false; let w = 0;
    const warn = (x: number, z: number, r: number, op: number): void => { const m = this.warns[w++]; if (!m) return; m.visible = true; m.position.set(x, 0.16 + w * 0.004, z); m.scale.setScalar(Math.max(0.01, r)); (m.material as THREE.MeshBasicMaterial).opacity = op; };
    if (b) {
      this.bossA ??= this.actor(BOSS_CAST[b.def.id], false, true);
      if (this.bossA) this.poseBoss(this.bossA, b, t);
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
    a.m.rotation.z = stun ? Math.sin(t * 20) * 0.16 : Math.sin(t * 13 + e.id) * 0.012; a.m.rotation.x = aim ? -0.14 : e.st === 'dash' ? 0.08 : 0; if (a.spin) a.spin.rotation.y = stun ? 0 : t * 1.4;
    this.blink(a, stun ? 0 : 1, t + e.id * 0.3); if (a.tag) (a.tag.material as THREE.SpriteMaterial).opacity = 0.92;
  }
  private poseBoss(a: Actor, b: Boss, t: number): void {
    const k = b.r / 4; a.g.position.set(b.x, b.y, b.z); a.g.rotation.y = b.heading; const dizzy = b.st === 'dizzy', tell = b.st === 'tell';
    const sq = b.st === 'dying' ? Math.max(0.05, 1 - b.t / 1.8) : tell ? 1 - Math.min(0.06, b.t * 0.08) : b.hitCd > 0.25 ? 0.96 : 1;
    a.g.scale.set(k * (2 - sq), k * sq, k * (2 - sq)); a.m.rotation.z = dizzy ? Math.sin(t * 6) * 0.13 : b.st === 'dying' ? Math.sin(t * 40) * 0.2 : Math.sin(t * 5) * 0.012; a.m.rotation.x = b.st === 'act' && b.atk === 'charge' ? 0.18 : 0; a.m.position.y = b.st === 'chase' ? Math.abs(Math.sin(t * 11)) * 0.12 : 0;
    this.blink(a, dizzy ? 0.25 : 1, t);
  }
  private blink(a: Actor, k: number, t: number): void { a.lamps.forEach((l, i) => { (l.material as THREE.MeshStandardMaterial).emissiveIntensity = k * (Math.floor(t * 6 + i * 3) % 6 < 3 && Math.floor(t * 18) % 3 < 2 ? 9 : 0.3); }); }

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

const PLAIN: Cosmetics = { paint: 'stock', wheels: 'stock', topper: 'none', spoiler: 'none', sticker: 'none', trail: 'none', fx: 'none' };
/** Dust, lightning and paperwork. Everything outside it gets filed. */
const stormWall = (): THREE.Mesh => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 60, 96, 1, true).translate(0, 29, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...shared, uR: { value: 1 } },
  vertexShader: 'varying vec3 o; varying float d; void main(){ o = position; vec4 p = modelViewMatrix * vec4(position, 1.0); d = -p.z; gl_Position = projectionMatrix * p; }',
  fragmentShader: `uniform sampler2D uNoise; uniform float uTime, uR; varying vec3 o; varying float d; void main(){ float a = atan(o.z, o.x) * uR; vec2 q = vec2(a * 0.012 + uTime * 0.05, o.y * 0.02 - uTime * 0.04); float n = texture2D(uNoise, q).r * 0.6 + texture2D(uNoise, q * 3.1 + uTime * 0.03).g * 0.4;
    float bolt = pow(1.0 - abs(texture2D(uNoise, vec2(a * 0.02, o.y * 0.012 + floor(uTime * 7.0) * 0.37)).g - 0.5) * 2.0, 70.0) * step(0.55, fract(sin(floor(uTime * 7.0)) * 91.7)); float foot = exp(-max(0.0, o.y) * 0.9);
    vec3 c = mix(vec3(0.05, 0.03, 0.17), vec3(0.24, 0.13, 0.62), n) + vec3(0.9, 0.7, 2.6) * bolt + vec3(0.7, 0.3, 2.2) * foot; float al = (0.2 + n * 0.55) * smoothstep(38.0, 4.0, o.y) + foot * 0.6 + bolt * 0.7 * smoothstep(40.0, 10.0, o.y); gl_FragColor = vec4(c, clamp(al, 0.0, 0.95) * smoothstep(1.0, 9.0, d));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` })); m.renderOrder = 4; m.frustumCulled = false; return m; };
const free = (g: THREE.Object3D): void => g.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh || m.userData.shared) return; m.geometry.dispose(); if (ownMat(m.material as THREE.Material) && m.material !== goldMat()) (m.material as THREE.Material).dispose(); });
/** Broken bits of something: rough on the outside, coloured like what they came from. */
const shard = (): THREE.BufferGeometry => { const g = geoFrom([{ ...on('rock', box(0xfefefe, 0.95, 0.95, 0.95))[0], i: true }], false), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = Math.sin(Math.round(x * 2) * 12.9 + Math.round(y * 2) * 78.2 + Math.round(z * 2) * 37.7) * 43758.5, f = h - Math.floor(h); p.setXYZ(i, x * (0.7 + f * 0.5), y * (0.65 + ((f * 7) % 1) * 0.55), z * (0.7 + ((f * 13) % 1) * 0.5)); } g.deleteAttribute('normal'); g.computeVertexNormals(); return g; };
export type { Obj };
