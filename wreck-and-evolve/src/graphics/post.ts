import * as THREE from 'three';

/** Tone mapping, bloom, ambient occlusion, toy-camera focus and grade. Nothing here runs on the low preset. */
const FS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DOWN = `varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float cut; void main(){
  vec3 c = texture2D(t, u).rgb * 4.0; c += texture2D(t, u + px * vec2(-1.0,-1.0)).rgb + texture2D(t, u + px * vec2(1.0,-1.0)).rgb + texture2D(t, u + px * vec2(-1.0,1.0)).rgb + texture2D(t, u + px).rgb; c /= 8.0;
  if (cut > 0.0) { c = min(c, vec3(9.0)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(cut, cut * 2.2, l); } gl_FragColor = vec4(c, 1.0); }`;
const UP = `varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.0);
  c += texture2D(t, u + px * vec2(-2.0,0.0)).rgb + texture2D(t, u + px * vec2(2.0,0.0)).rgb + texture2D(t, u + px * vec2(0.0,-2.0)).rgb + texture2D(t, u + px * vec2(0.0,2.0)).rgb;
  c += 2.0 * (texture2D(t, u + px * vec2(-1.0,1.0)).rgb + texture2D(t, u + px).rgb + texture2D(t, u + px * vec2(1.0,-1.0)).rgb + texture2D(t, u - px).rgb); gl_FragColor = vec4(c / 12.0, 1.0); }`;
const AO = `varying vec2 u; uniform sampler2D d; uniform mat4 pi; uniform vec2 px; uniform float sc, rad;
  vec3 vp(vec2 q){ float z = texture2D(d, q).r; vec4 p = pi * vec4(vec3(q, z) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
  void main(){ vec3 p = vp(u); if (-p.z > 130.0) { gl_FragColor = vec4(1.0); return; }
    vec3 r = vp(u + vec2(px.x, 0.0)) - p, l = p - vp(u - vec2(px.x, 0.0)), t = vp(u + vec2(0.0, px.y)) - p, b = p - vp(u - vec2(0.0, px.y));
    vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b));
    vec2 g4 = mod(floor(gl_FragCoord.xy), 4.0); float a = fract((g4.x * 4.0 + g4.y) * 0.4375 + g4.y * 0.0625) * 6.2832, o = 0.0, R = rad * sc / -p.z;
    for (int i = 0; i < 10; i++) { float f = (float(i) + 0.6) / 10.0; a += 2.39996; vec3 q = vp(u + vec2(cos(a), sin(a)) * R * f * vec2(px.y > 0.0 ? px.x / px.y : 1.0, 1.0)) - p; float dd = dot(q, q); o += max(0.0, dot(n, q) - 0.03 * -p.z * 0.05 - 0.02) / (dd + 0.02) * smoothstep(rad * rad * 2.5, 0.0, dd); }
    gl_FragColor = vec4(vec3(clamp(1.0 - o * 0.3 * rad, 0.0, 1.0)), 1.0); }`;
const BLUR = `varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ gl_FragColor = (texture2D(t, u + px * vec2(-0.5)) + texture2D(t, u + px * vec2(1.5, -0.5)) + texture2D(t, u + px * vec2(-0.5, 1.5)) + texture2D(t, u + px * vec2(1.5))) * 0.25; }`;
const FINAL = `varying vec2 u; uniform sampler2D t, bl, so, d, ao; uniform vec2 px; uniform float uAo, uBloom, uBoost, uTime, uExp, uSat, uNear, uFar, nz, fz, uFade; uniform vec3 uLift, uGain;
  vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < 0.76) return c; float e = 0.24, q = 1.0 - e * e / (p + e - 0.76); c *= q / p; float g = 1.0 - 1.0 / (0.15 * (p - q) + 1.0); return mix(c, vec3(q), g); }
  void main(){ vec2 c = u - 0.5; vec3 col = texture2D(t, u).rgb; float r2 = dot(c, c);
    if (uBoost > 0.01) { vec3 s = col; for (int i = 1; i < 7; i++) s += texture2D(t, 0.5 + c * (1.0 - float(i) * 0.011 * uBoost * smoothstep(0.03, 0.3, r2))).rgb; col = s / 7.0; }
    float z = texture2D(d, u).r, vz = nz * fz / (fz - z * (fz - nz));
    if (uAo > 0.0) { float a = texture2D(ao, u - px).r; a = mix(1.0, a, uAo * smoothstep(120.0, 40.0, vz)); col *= mix(vec3(0.34, 0.24, 0.46), vec3(1.0), a); }
    float dof = smoothstep(uNear, uFar, vz) * 0.85; dof = max(dof, smoothstep(0.24, 0.0, u.y) * 0.35); col = mix(col, texture2D(so, u).rgb, dof);
    col += texture2D(bl, u).rgb * uBloom; col *= uExp * uGain; col = neutral(col);
    float l = dot(col, vec3(0.3, 0.59, 0.11)); col = mix(vec3(l), col, uSat); col = max(vec3(0.0), col); col = mix(col, col * col * (3.0 - 2.0 * col), 0.16); col += uLift * (1.0 - l) * (1.0 - l);
    col = mix(col, col * vec3(0.66, 0.56, 0.8), smoothstep(0.22, 0.62, r2)); col *= uFade;
    col = mix(col * 12.92, 1.055 * pow(max(col, vec3(0.0031)), vec3(0.41667)) - 0.055, step(0.0031308, col));
    gl_FragColor = vec4(col + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) * 43758.5453) - 0.5) / 255.0, 1.0); }`;

export class Post {
  private hdr!: THREE.WebGLRenderTarget; private mips: THREE.WebGLRenderTarget[] = []; private soft!: THREE.WebGLRenderTarget; private aoRt!: THREE.WebGLRenderTarget; private aoB!: THREE.WebGLRenderTarget;
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private sc = new THREE.Scene();
  private down = this.mat(DOWN, { t: null, px: new THREE.Vector2(), cut: 0 }); private up = this.mat(UP, { t: null, px: new THREE.Vector2() }, true); private ssao = this.mat(AO, { d: null, pi: new THREE.Matrix4(), px: new THREE.Vector2(), sc: 1, rad: 1.4 });
  private blur = this.mat(BLUR, { t: null, px: new THREE.Vector2() });
  readonly final = this.mat(FINAL, { t: null, bl: null, so: null, d: null, ao: null, px: new THREE.Vector2(), uAo: 0, uBloom: 0.24, uBoost: 0, uTime: 0, uExp: 1, uSat: 1.06, uNear: 55, uFar: 170, nz: 0.3, fz: 700, uFade: 1, uLift: new THREE.Color(0.015, 0.005, 0.03), uGain: new THREE.Color(1, 1, 1) });
  useAo = true;

  constructor(private r: THREE.WebGLRenderer) { this.quad.frustumCulled = false; this.sc.add(this.quad); }
  static supported(r: THREE.WebGLRenderer): boolean { return r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float'); }
  private mat(f: string, u: Record<string, unknown>, add = false): THREE.ShaderMaterial { return new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: f, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), depthTest: false, depthWrite: false, toneMapped: false, ...(add ? { blending: THREE.AdditiveBlending, transparent: true } : {}) }); }

  size(w: number, h: number, samples: number): void {
    this.free(); const rt = (k: number, o: THREE.RenderTargetOptions = {}): THREE.WebGLRenderTarget => new THREE.WebGLRenderTarget(Math.max(2, Math.floor(w / k)), Math.max(2, Math.floor(h / k)), { type: THREE.HalfFloatType, depthBuffer: false, ...o });
    this.hdr = rt(1, { depthBuffer: true, samples, depthTexture: new THREE.DepthTexture(Math.floor(w), Math.floor(h), THREE.UnsignedIntType) });
    this.mips = [2, 4, 8, 16, 32, 64].map((k) => rt(k)); this.soft = rt(4); this.aoRt = rt(2, { type: THREE.UnsignedByteType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter }); this.aoB = rt(2, { type: THREE.UnsignedByteType });
  }
  free(): void { if (!this.hdr) return; this.hdr.depthTexture?.dispose(); [this.hdr, this.soft, this.aoRt, this.aoB, ...this.mips].forEach((t) => t.dispose()); }
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null, src?: THREE.WebGLRenderTarget): void { if (src) { m.uniforms.t.value = src.texture; m.uniforms.px.value.set(1 / src.width, 1 / src.height); } this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }

  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera, time: number): void {
    const r = this.r, f = this.final.uniforms, m = this.mips, auto = r.autoClear;
    r.setRenderTarget(this.hdr); r.render(scene, cam); const calls = r.info.render.calls, tris = r.info.render.triangles;
    const shadows = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.info.autoReset = false;
    if (this.useAo) { const u = this.ssao.uniforms; u.d.value = this.hdr.depthTexture; u.pi.value.copy(cam.projectionMatrixInverse); u.px.value.set(1 / this.hdr.width, 1 / this.hdr.height); u.sc.value = cam.projectionMatrix.elements[5] * 0.5; this.pass(this.ssao, this.aoRt); this.pass(this.blur, this.aoB, this.aoRt); }
    this.down.uniforms.cut.value = 0; this.pass(this.down, m[0], this.hdr); this.pass(this.down, this.soft, m[0]);
    this.down.uniforms.cut.value = 1.1; this.pass(this.down, m[1], m[0]); this.down.uniforms.cut.value = 0;
    for (let i = 2; i < m.length; i++) this.pass(this.down, m[i], m[i - 1]);
    r.autoClear = false; for (let i = m.length - 1; i > 1; i--) this.pass(this.up, m[i - 1], m[i]);
    f.t.value = this.hdr.texture; f.bl.value = m[1].texture; f.so.value = this.soft.texture; f.d.value = this.hdr.depthTexture; f.ao.value = this.aoB.texture; f.uAo.value = this.useAo ? 1 : 0; f.px.value.set(1 / this.hdr.width, 1 / this.hdr.height); f.uTime.value = time % 10; f.nz.value = cam.near; f.fz.value = cam.far;
    this.pass(this.final, null); r.autoClear = auto; r.shadowMap.autoUpdate = shadows; r.info.autoReset = true; r.info.render.calls = calls; r.info.render.triangles = tris;
  }
}
