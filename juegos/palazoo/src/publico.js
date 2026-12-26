/* El público: fotos de los propios personajes (publico.webp) puestas de cara a la cámara. Cientos de aficionados con dos triángulos cada uno. */
import * as THREE from 'three';
let tex = null;
export async function loadPublic(url) { try { tex = await new Promise((ok, no) => new THREE.TextureLoader().load(url, ok, undefined, no)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 2; tex.minFilter = THREE.LinearMipmapLinearFilter; } catch (e) { tex = null; } }
/** Cambia las fotos por las grandes, sin tocar lo que ya está puesto. */
export async function mejorPublico(url, antes) { if (!tex) return; try { const t = await new Promise((ok, no) => new THREE.TextureLoader().load(url, ok, undefined, no)); await antes(); tex.dispose(); tex.image = t.image; tex.needsUpdate = true; } catch (e) { /* se quedan las pequeñas */ } }
/** seats: [x, y, z, lado]; light: color de la luz ambiente; k: 1 normal, 0 apagado (pistas limpias). */
export function makePublic(seats, r, teams, light, k) {
  const n = seats.length, g = new THREE.InstancedBufferGeometry(), P = new Float32Array(n * 4), A = new Float32Array(n * 4), C = new Float32Array(n * 3), c = new THREE.Color(), pal = ['#20233c', '#e9ecf6', '#4a4f72', '#7a4cf0', '#ffb01f', '#20233c', '#c6d0ea', '#2f8f7a'];
  g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  seats.forEach((p, i) => { P.set([p[0], p[1], p[2], 1.95 + r() * .35], i * 4); A.set([Math.floor(r() * 12), r(), r(), r()], i * 4); c.set(r() < .5 ? teams[p[2] > 0 ? 0 : 1] : pal[Math.floor(r() * pal.length)]); C.set([c.r, c.g, c.b], i * 3); });
  g.setAttribute('iP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 3)); g.instanceCount = n;
  const u = { map: { value: tex }, t: { value: 0 }, hy: { value: .15 }, li: { value: new THREE.Color(light) }, k: { value: k }, fogColor: { value: new THREE.Color() } };
  const m = new THREE.ShaderMaterial({ uniforms: u, alphaToCoverage: true, side: THREE.DoubleSide, vertexShader: `attribute vec4 iP,iA; attribute vec3 iC; uniform float t,hy; varying vec2 vU; varying vec3 vC; varying float vY; varying vec3 vW;
    void main(){ float e=fract(t*(.22+hy*1.5)*(1.+iA.y*.5)+iA.z),x=hy*1.35+iA.w*.42; float f=x>1.05?(e<.75?2.:1.):x>.5?(e<.5?1.:2.):x>.3?(e<.7?0.:1.):0.; float j=abs(sin(t*(3.4+iA.y*2.4+hy*4.)+iA.z*6.283))*(.03+hy*.42)*step(.35-hy*.8,iA.w);
      vec3 d=cameraPosition-iP.xyz; vec3 s=normalize(vec3(d.z,0.,-d.x)); float q=iP.w; vec3 w=iP.xyz+s*position.x*q*.889+vec3(0.,position.y*q+j,0.); float row=f+(iA.y>.45?3.:0.); if(row>2.5&&f<.5) row=4.; else if(row>2.5&&f<1.5) row=3.;
      vU=vec2((iA.x+(iA.z>.5?position.x+.5:.5-position.x))/24.,1.-(row+1.-position.y)/6.); vC=iC; vY=position.y; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 li; uniform float t,hy,k; varying vec2 vU; varying vec3 vC; varying float vY; varying vec3 vW;
    void main(){ vec4 c=texture2D(map,vU); float a=(c.a-.45)/max(fwidth(c.a),.001)+.5; if(a<.05) discard; float mk=texture2D(map,vU+vec2(.5,0.)).r; vec3 o=mix(c.rgb,c.rgb*vC*1.35,mk)*li*mix(.42,1.,smoothstep(.0,.55,vY));
      vec2 p=vW.xz*.13; float sw=pow(max(0.,sin(p.x+t*1.1)*sin(p.y-t*.8)),6.)*k; o*=1.+sw*(.6+hy*2.)*vec3(1.,.95,1.2); o=mix(vec3(dot(o,vec3(.3,.5,.2)))*.8,o,.35+.65*k); gl_FragColor=vec4(o,clamp(a,0.,1.)); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; if (!tex) mesh.visible = false;
  return { mesh, u, crowd: { m: { set count(v) { g.instanceCount = v; } }, n } };
}
