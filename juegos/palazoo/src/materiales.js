/* Materiales del escenario: texturas de fotos libres en una sola pila, cielo de foto y reflejos de cada pista. */
import * as THREE from 'three';
import { LOOKS } from './arcilla.js';

/** Capas: 0 liso, 1 hormigón, 2 tablas, 3 roca, 4 arena, 5 nieve, 6 corteza, 7 hierba, 8 piedra, 9 asfalto, 10 metal, 12 hojas, 20+ luz propia (cuatro niveles por unidad). */
export const LISO = 0, HORMIGON = 1, TABLAS = 2, ROCA = 3, ARENA = 4, NIEVE = 5, CORTEZA = 6, HIERBA = 7, PIEDRA = 8, ASFALTO = 9, METAL = 10, HOJA = 12, LUZ = 20;
const MT = { value: null }, flat = () => { const d = new Uint8Array(36); for (let i = 0; i < 36; i++) d[i] = i % 4 === 3 ? 128 : 161; return pack(d, 1); };
const pack = (d, n) => { const t = new THREE.DataArrayTexture(d, n, n, 9); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
const bitmap = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(url); return createImageBitmap(await r.blob()); };
MT.value = flat();
/** Carga las nueve texturas; si falla, se queda lo que hubiera. `antes` espera a un buen momento para cambiarlas. */
export async function loadMats(url, n = 512, antes = null) {
  try { const b = await bitmap(url); if (antes) await antes(); const c = document.createElement('canvas'); c.width = n * 6; c.height = n * 3; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0, n * 6, n * 3); const s = x.getImageData(0, 0, n * 6, n * 3).data, d = new Uint8Array(n * n * 36);
    for (let l = 0; l < 9; l++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = ((Math.floor(l / 3) * n + j) * n * 6 + (l % 3) * n + i) * 4, o = (l * n * n + (n - 1 - j) * n + i) * 4; d[o] = s[a]; d[o + 1] = s[a + 1]; d[o + 2] = s[a + 2]; d[o + 3] = s[a + n * 12]; } const v = MT.value; MT.value = pack(d, n); if (v) v.dispose(); if (b.close) b.close(); } catch (e) { /* sin fotos */ }
}
const MATS = `uniform sampler2DArray mt; const float ES[10]=float[10](1.,.3,.42,.16,.3,.16,.7,.3,.24,.17); const float BU[10]=float[10](0.,.03,.03,.3,.07,.09,.05,.05,.09,.03); const float RO[10]=float[10](.62,.86,.72,.88,.95,.62,.92,.95,.86,.8);
vec2 cara(vec3 p,vec3 n){ vec3 a=abs(n); return a.y>.62?p.xz:a.x>a.z?p.zy:p.xy; }
vec3 bulto(vec3 N,vec2 dH,float fd){ vec3 vp=-vViewPosition,sx=dFdx(vp),sy=dFdy(vp),R1=cross(sy,N),R2=cross(N,sx); float q=dot(sx,R1)*fd; return normalize(abs(q)*N-sign(q)*(dH.x*R1+dH.y*R2)); }
`;
/** Material de todo lo fijo: color por vértice y, encima, la foto que diga su capa. `top` cubre lo que mira hacia arriba (nieve, musgo). */
export function solid({ dim = 1, sat = 1, top = null, lite = false, ...o } = {}) {
  const m = lite ? new THREE.MeshLambertMaterial({ vertexColors: true, ...o }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, ...o }), u = { mt: MT, det: LOOKS.det, dm: { value: new THREE.Vector2(dim, sat) }, tp: { value: new THREE.Vector4(...(top ? [...new THREE.Color(top[0]).toArray(), top[1]] : [0, 0, 0, 0])) }, tl: { value: top ? top[2] : 5 }, mT: { value: 0 } }; m.userData.u = u;
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float la; varying float vL; varying vec3 vW,vG; uniform float mT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=la; if(la>11.5&&la<12.5){ float w=sin(mT*1.3+position.x*.35+position.z*.27)*.5+sin(mT*2.9+position.x*1.7+position.y*2.1)*.22; transformed+=vec3(w,-abs(w)*.3,w*.6)*.045*min(3.,max(0.,position.y)); } vW=(modelMatrix*vec4(transformed,1.)).xyz; vG=mat3(modelMatrix)*normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vL; varying vec3 vW,vG; uniform float det,tl; uniform vec2 dm; uniform vec4 tp;').replace('#include <normalmap_pars_fragment>', '#include <normalmap_pars_fragment>\n' + MATS)
      .replace('#include <color_fragment>', `#include <color_fragment>
int L=int(vL+.5); vec3 gn=normalize(vG); vec2 pl=vec2(0.); vec4 tx=vec4(.5); float em=L>=20?float(L-19)*.25:0.,cu=tp.w>0.&&L<12?smoothstep(.45,.72,gn.y)*tp.w:0.; if(cu>.5) L=int(tl+.5);
if(L>0&&L<10&&det>.5){ pl=cara(vW,gn)*ES[L]; tx=texture(mt,vec3(pl,float(L-1))); vec3 k=tx.rgb*tx.rgb*2.5; if(L==4||L==5||L==7||L==9||L==3){ vec3 k2=texture(mt,vec3(pl.yx*.21+.37,float(L-1))).rgb; k*=mix(vec3(1.),k2*k2*2.5,.8); } diffuseColor.rgb*=k; }
if(cu>0.) diffuseColor.rgb=mix(diffuseColor.rgb,tp.rgb*(L>0&&L<10&&det>.5?tx.rgb*tx.rgb*2.5:vec3(1.)),smoothstep(.3,.6,cu));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=L==10?.32:L==12?.7:L<10?RO[L]:.6;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=L==10?.85:0.;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if(L==12) normal=normalize(vNormal); else if(L>0&&L<10&&det>.5){ float l=float(L-1); normal=bulto(normal,vec2(texture(mt,vec3(pl+dFdx(pl),l)).a-tx.a,texture(mt,vec3(pl+dFdy(pl),l)).a-tx.a)*BU[L],faceDirection); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*em*em*4.;')
      .replace('#include <opaque_fragment>', 'if(L==12) outgoingLight+=diffuseColor.rgb*.16;\noutgoingLight=mix(vec3(dot(outgoingLight,vec3(.2126,.7152,.0722))),outgoingLight,dm.y)*dm.x;\n#include <opaque_fragment>'); };
  return m;
}

// ---------- Cielo ----------
export const CIELO = `uniform sampler2D sky; uniform float has; uniform float lz; uniform vec3 sa,sb,sc;
vec3 cielo(vec3 d){ float y=clamp(d.y,0.,1.); vec3 k=mix(mix(sc,sb,smoothstep(0.,.24,y)),sa,smoothstep(.16,.75,y)); if(has>0.){ float a=atan(d.x,-d.z)/3.14159265,u=abs(a)>.5?.5+sign(a)-a:.5+a; vec3 q=texture2D(sky,vec2(u,clamp(pow(asin(y)/1.5708,.625),.002,.998))).rgb; q*=lz+lz*smoothstep(.8,1.,max(q.r,max(q.g,q.b)))*.7; k=mix(k,q,has); } return k; }
`;
const cache = {};
/** Uniformes del cielo de una pista. La foto llega después y aparece poco a poco; `ready` avisa cuando está. */
export function skyOf(name, cols, ready, lz = 1) {
  const u = { sky: { value: null }, has: { value: 0 }, lz: { value: lz }, sa: { value: new THREE.Color(cols[0]) }, sb: { value: new THREE.Color(cols[1]) }, sc: { value: new THREE.Color(cols[2]) } }, put = (c) => { u.sky.value = c.t; u.has.value = 1; ready(c.f); };
  if (!name) { u.sky.value = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); u.sky.value.needsUpdate = true; } else if (cache[name]) put(cache[name]); else { u.sky.value = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); u.sky.value.needsUpdate = true; fetchSky(name).then((c) => c && put(c)); } return u;
}
export async function fetchSky(name) {
  if (cache[name]) return cache[name]; try { const t = await new Promise((ok, no) => new THREE.TextureLoader().load(`cielo-${name}.webp`, ok, undefined, no)); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    const c = document.createElement('canvas'); c.width = 8; c.height = 1; const x = c.getContext('2d', { willReadFrequently: true }), i = t.image; x.drawImage(i, 0, i.height * .9, i.width, i.height * .1, 0, 0, 8, 1); const d = x.getImageData(0, 0, 8, 1).data, f = [0, 0, 0]; for (let k = 0; k < 32; k++) if (k % 4 < 3) f[k % 4] += d[k] / 8 / 255; return (cache[name] = { t, f }); } catch (e) { return null; }
}
export const dome = (u, night) => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ...u, n: { value: night ? 1 : 0 }, t: { value: 0 }, fo: { value: new THREE.Color(0) }, dk: { value: 1 } }, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: CIELO + 'varying vec3 p; uniform float n,t,dk; uniform vec3 fo; float h(vec2 q){ return fract(sin(dot(q,vec2(41.3,289.1)))*45758.5); } void main(){ vec3 d=normalize(p); vec3 k=cielo(d); if(n>.5&&d.y>0.){ vec2 g=vec2(atan(d.z,d.x)*70.,d.y*100.),f=floor(g); float r=h(f+3.),s=step(.955,h(f)); k+=s*smoothstep(.3,.0,length(fract(g)-.5+vec2(r-.5,h(f+9.)-.5)*.5))*smoothstep(.1,.4,d.y)*(.25+1.1*r*r)*(.75+.25*sin(t*2.+r*40.)); } k=mix(k,fo,smoothstep(.035,-.01,d.y)); gl_FragColor=vec4(k*dk,1.); }' });
/** Mapa de reflejos de la pista: su cielo, el suelo y los focos. */
export function envOf(R, u, ground, lamps, k) {
  const pm = new THREE.PMREMGenerator(R), sc = new THREE.Scene(), add = (g, m, p) => { const o = new THREE.Mesh(g, m); if (p) o.position.set(...p); sc.add(o); return o; }, m = dome(u, false); m.uniforms.fo.value.set(ground); m.uniforms.dk.value = k; add(new THREE.SphereGeometry(100, 32, 24), m); for (const [x, y, z, c, i] of lamps) { const b = add(new THREE.BoxGeometry(2.6, .9, 2.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) }), [x, y, z]); b.lookAt(0, 1, 0); }
  const rt = pm.fromScene(sc, .02, .1, 200); pm.dispose(); sc.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); return rt;
}
