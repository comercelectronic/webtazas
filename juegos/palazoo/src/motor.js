/* Pintado: calidad que se adapta al aparato, brillo y color final. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { LOOKS } from './arcilla.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export const LEVEL = [
  { px: 2, shadow: 2048, bloom: true, msaa: 4, crowd: 1, fur: 12, det: 1 }, { px: 1.6, shadow: 2048, bloom: true, msaa: 4, crowd: 1, fur: 8, det: 1 }, { px: 1.3, shadow: 1024, bloom: true, msaa: 2, crowd: .8, fur: 5, det: 1 },
  { px: 1.05, shadow: 1024, bloom: false, msaa: 0, crowd: .6, fur: 0, det: 1, lite: true }, { px: .75, shadow: 0, bloom: false, msaa: 0, crowd: .45, fur: 0, det: 0, lite: true },
];
const FINAL = {
  uniforms: { tDiffuse: { value: null }, sp: { value: 0 }, asp: { value: 1 }, fl: { value: 0 }, fc: { value: new THREE.Color('#ffffff') }, vg: { value: .26 }, ct: { value: .22 }, df: { value: 0 }, fz: { value: 10 }, px: { value: new THREE.Vector2(1, 1) }, tDepth: { value: null } },
  vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse; uniform float sp,asp,fl,vg,ct,df,fz; uniform vec2 px; uniform vec3 fc;
    #ifdef DOF
    uniform sampler2D tDepth; float far(vec2 p){ float z=84./(420.-texture2D(tDepth,p).r*419.8); return clamp((z-fz)/(fz*.9),0.,1.); } // de profundidad a metros, con la cámara entre .2 y 420
    #endif
    vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float n=1.-.0576/(p+.24-.76); c*=n/p; return mix(c,vec3(n),1.-1./(.15*(p-n)+1.)); }
    void main(){ vec2 d=u-.5; float r=length(d*vec2(min(1.,asp),min(1.,1./asp))*1.5); vec3 c;
      if(sp>.01){ c=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5),k=sp*.09*smoothstep(.15,.8,r); for(int i=0;i<7;i++) c+=texture2D(tDiffuse,u-d*k*(float(i)+n)/7.).rgb; c/=7.; } else c=texture2D(tDiffuse,u).rgb;
      #ifdef DOF
      if(df>.01){ float k=far(u)*df; vec3 s=c; float w=1.,a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.283; for(int i=1;i<20;i++){ a+=2.39996; vec2 o=u+vec2(cos(a),sin(a))*sqrt(float(i)/20.)*px*max(k,.35); float m=min(far(o)*df,1.)*step(.02,k); vec3 t=min(texture2D(tDiffuse,o).rgb,vec3(6.)); s+=t*m; w+=m; } c=mix(c,s/w,smoothstep(.02,.2,k)); }
      #endif
      c=neutral(c); c=mix(c,c*c*(3.-2.*c),ct); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,1.08)); c*=1.-vg*smoothstep(.45,1.15,r); c=mix(c,fc,fl);
      c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(sin(dot(gl_FragCoord.xy,vec2(63.72,10.87)))*43758.5)-.5)/255.; gl_FragColor=vec4(c,1.); }`,
};

export class Stage {
  constructor(canvas, q) {
    const R = this.R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NoToneMapping; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.info.autoReset = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, .2, 420); this.q = q; this.court = null; this.points = []; this.size();
  }
  get lv() { return LEVEL[this.q]; }
  /** ¿Pinta el procesador porque no hay tarjeta gráfica disponible? Pasa en ordenadores de escuela y con la aceleración apagada. */
  get soft() { const g = this.R.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return /swiftshader|llvmpipe|software|basic render/i.test(String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER))); }
  size() {
    const { R, cam, lv } = this, px = this.force ? 1 : Math.min(lv.px, devicePixelRatio || 1), W = this.W = this.force ? this.force[0] : innerWidth, H = this.H = this.force ? this.force[1] : innerHeight; R.setPixelRatio(px); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); if (this.comp) { for (const p of this.comp.passes) if (p.dispose) p.dispose(); this.comp.dispose(); }
    const w = Math.max(2, Math.floor(W * px)), h = Math.max(2, Math.floor(H * px)), c = this.comp = new EffectComposer(R, new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: lv.msaa, ...(lv.bloom ? { depthTexture: new THREE.DepthTexture(w, h) } : {}) })); c.setPixelRatio(1); c.setSize(w, h); c.addPass(new RenderPass(this.scene, cam));
    if (lv.bloom) c.addPass(new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .26, .5, 1.3)); this.fin = new ShaderPass(FINAL); if (lv.bloom) { this.fin.material.defines.DOF = 1; this.fin.uniforms.px.value.set(.012 * H / W, .012); const f = this.fin, go = f.render; f.render = function (...a) { f.uniforms.tDepth.value = a[2].depthTexture; go.apply(f, a); }; /* los dos lienzos se turnan: la profundidad es la del que se acaba de pintar */ } this.fin.uniforms.asp.value = W / H; c.addPass(this.fin); this.fit(); for (const p of this.points) p.u.h.value = h * .75;
  }
  fit() { const k = this.court, lv = this.lv; LOOKS.n.value = lv.fur; LOOKS.det.value = lv.det; if (!k) return; for (const c of k.crowd) c.m.count = Math.floor(c.n * lv.crowd); const s = k.sun; s.castShadow = lv.shadow > 0; if (lv.shadow && s.shadow.mapSize.x !== lv.shadow) { s.shadow.mapSize.set(lv.shadow, lv.shadow); if (s.shadow.map) { s.shadow.map.dispose(); s.shadow.map = null; } } }
  setCourt(k) { if (this.court) { this.scene.remove(this.court.g); this.court.dispose(); this.scene.environment = null; } this.court = k; this.scene.environmentIntensity = k.ei; this.scene.add(k.g); this.scene.fog = k.fog; this.fit(); }
  render(dt) { this.R.info.reset(); const k = this.court; if (k && k.ei2 !== undefined) this.scene.environmentIntensity = k.ei2; if (k && this.scene.environment !== (this.lv.lite ? null : k.env)) this.scene.environment = this.lv.lite ? null : k.env; this.comp.render(dt); }
}
