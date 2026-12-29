// Monumentos esculpidos (datos/monumentos.bin, hechos con herramientas/5-monumentos.py): Sagrada Família, Casa Batlló, La Pedrera y el Park Güell.
import * as THREE from 'three';
import { unpack } from './gente.js';
import { ll } from './datos.js';
// materiales por vértice, en el orden de la herramienta. tipo: 0 piedra · 1 mosaico (trencadís) · 2 vidriera · 3 liso · 4 escamas · 5 luz · 6 ajedrezado · 9 torre calada · 10 hierro forjado
const PAL = [[0xecd6ae, 0], [0xc9a883, 0], [0x24415c, 2], [0xffc22e, 1], [0xe2412f, 1], [0xfdf8ea, 1], [0x3f9a52, 1], [0x49a3b8, 7], [0x2f8f86, 4], [0xf4e3c1, 0], [0x231d26, 3], [0xeeddbe, 0], [0x1d1820, 3], [0xffffff, 6], [0x2fb5c4, 8], [0xfff2c4, 5], [0xcf9a72, 0], [0xecd6ae, 9], [0xc9a883, 9], [0x2a2622, 10]];
export function monMat(uni) {
  const m = new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, envMapIntensity: .9 });
  m.onBeforeCompile = s => {
    s.uniforms.uN = uni.n; s.uniforms.uT = uni.t; s.uniforms.uSky = uni.sky; s.uniforms.uPal = { value: PAL.map(([c]) => new THREE.Color(c)) }; s.uniforms.uK = { value: PAL.map(p => p[1]) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float mc,ma;varying vec3 vL,vNn;varying float vA;flat varying int vM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position;vNn=normal;vA=ma;vM=int(mc+.5);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      const vec3 TW[14]=vec3[14](vec3(34.2,-15,88),vec3(34.2,-7.3,97),vec3(34.2,8,97),vec3(34.2,15.3,88),vec3(-36.2,-13.9,94),vec3(-36.2,-6.9,99),vec3(-36.2,7.4,99),vec3(-36.2,14.5,94),vec3(-11,11,112),vec3(11,-11,112),vec3(-11,-11,112),vec3(11,11,112),vec3(0,-23.2,122),vec3(0,0,146));
      varying vec3 vL,vNn;varying float vA;flat varying int vM;uniform vec3 uPal[20];uniform float uK[20];uniform float uN,uT;uniform vec3 uSky;vec3 mE;float mR;
      float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
      float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec2 cel(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),q=i+g;vec3 o=vec3(h1(q),h1(q+17.),h1(q+41.))*.8+.1;float d=dot(g+o-f,g+o-f);if(d<a){b=a;a=d;id=h1(q+7.);}else if(d<b)b=d;}return vec2(id,sqrt(b)-sqrt(a));}`)
      .replace('#include <map_fragment>', `mE=vec3(0.);mR=.82;{vec3 c=uPal[vM];float k=uK[vM],ds=distance(cameraPosition,(modelMatrixF*vec4(vL,1.)).xyz),nr=1.-smoothstep(25.,110.,ds);
        if(k>9.5){vec3 p=vL+.35*sin(vL.yzx*4.1);float w=cel(p*vec3(2.1,2.6,2.1)).y,h=fract((vL.y-.02)/3.55)*3.55;if(ds<120.&&w>mix(.17,.34,smoothstep(20.,90.,ds))&&h<.94&&h>.06)discard;mR=.5;c*=.8+.5*h;}
        else if(k<.5||k>8.5){float n=n3(vL*.35),q=n3(vL*vec3(2.2,1.1,2.2));c*=.80+.30*n+.16*(q-.5);float br=fract(vL.y*1.25);c*=1.-.16*nr*(1.-smoothstep(.0,.09,min(br,1.-br)));c=mix(c,c*vec3(.80,.72,.66),smoothstep(.55,.95,n3(vL*vec3(.7,.12,.7)))*.45);mE=c*vec3(1.,.60,.28)*uN*(.10+.42*exp(-vL.y*.02));
          if(k>8.5){float bd=1e9;vec3 C=vec3(0.);for(int i=0;i<14;i++){vec3 q=TW[i];float d=distance(vL.xz,q.xy);if(d<bd){bd=d;C=q;}}float S=C.z>140.?12.:8.,y0=C.z>140.?64.:C.z>110.?56.:30.,a=atan(vL.z-C.y,vL.x-C.x)*S/6.28318+.5,u=fract(a)-.5,gp=C.z>110.?3.9:3.1,v=fract((vL.y+u*3.2)/gp)-.5;float w=smoothstep(.31,.24,abs(u))*smoothstep(.30,.22,abs(v))*step(y0,vL.y)*step(vL.y,C.z*.955);
            c=mix(c,c*vec3(.20,.17,.19)*(.7+.9*smoothstep(-.25,.3,-v)),w*.93);c*=1.+.16*smoothstep(.33,.42,abs(u))*step(y0,vL.y);mE+=vec3(1.,.58,.22)*w*uN*(.35+.5*h1(vec3(floor(a),floor(vL.y/gp),C.x)))*1.6;}}
        else if(k<1.5||k>6.5){vec2 v=cel(vL*(k>7.5?5.:k>6.5?3.2:2.6));float g=smoothstep(.02,.09,v.y);
          if(k>7.5){float w=vL.z*1.6+sin(vL.x*3.)*.5;vec3 a=vec3(.05,.55,.62),b=vec3(1.,.62,.06),d=vec3(.10,.25,.62);c=mix(a,b,smoothstep(.1,.5,sin(w)));c=mix(c,d,smoothstep(.72,.8,v.x));c=mix(c,vec3(.9,.93,.85),smoothstep(.90,.93,v.x));}
          else if(k>6.5){float w=vL.y*.05+n3(vL*.5)*1.1;c=mix(vec3(.12,.36,.52),vec3(.30,.62,.60),smoothstep(.4,.9,w));c=mix(c,vec3(.80,.72,.42),smoothstep(1.0,1.5,w));c=mix(c,vec3(.92,.90,.82),step(.80,v.x));c=mix(c,vec3(.80,.35,.20),step(.95,v.x));c=mix(c,vec3(.12,.25,.55),step(v.x,.12));}
          c*=.80+.42*fract(v.x*7.3);c=mix(c,vec3(.62,.58,.52)*(.6+.4*c),(1.-g)*nr);mR=mix(.55,.22,nr);}
        else if(k<2.5){vec3 q=vec3(floor(vL.y*.55),floor((vL.x+vL.z)*.8),floor((vL.x-vL.z)*.8));float r=h1(q),gy=vL.y*.012;vec3 st=mix(mix(vec3(.05,.35,1.),vec3(.1,.9,.55),r),mix(vec3(1.,.55,.05),vec3(1.,.12,.10),r),smoothstep(.2,.8,fract((vL.x+vL.z)*.012+.5)));c=mix(c,st*.25,.35);mE=st*uN*(.45+.9*r)*1.1+uSky*.10;mR=.12;}
        else if(k<3.5){mR=.5;}
        else if(k<4.5){vec2 g=vec2(vL.x*1.5,vL.y*1.7);float o=mod(floor(g.y),2.)*.5;vec2 f=vec2(fract(g.x+o)-.5,fract(g.y));float e=length(vec2(f.x,(f.y-1.)*.9));float r=h1(vec3(floor(g.x+o),floor(g.y),3.));vec3 hu=mix(vec3(.10,.42,.50),vec3(.16,.62,.40),r);hu=mix(hu,vec3(.55,.30,.55),smoothstep(-6.,-1.,-vL.x)*.0+smoothstep(.7,1.,r)*.6);hu=mix(hu,vec3(.85,.50,.25),smoothstep(3.,8.,vL.x)*.55);c=hu*(.55+.75*smoothstep(1.05,.45,e));mR=.18;}
        else if(k<5.5){mE=c*(.35+uN*2.6);mR=.3;}
        else{vec2 g=vec2(atan(vL.z-1.4,vL.x-3.2)*2.55,vL.y*1.55);c=mix(vec3(.10,.28,.68),vec3(.97,.97,.94),step(.5,fract((floor(g.x)+floor(g.y))*.5)));mR=.25;}
        float ao=vA;c*=mix(.30,1.,ao);mE*=.4+.6*ao;diffuseColor.rgb*=c;}`.replace('(modelMatrixF*vec4(vL,1.)).xyz', 'vWm'))
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mR;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=mE;')
      .replace('#include <fog_fragment>', 'float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth*.22);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff);').replace('varying vec3 vL,vNn;', 'varying vec3 vL,vNn,vWm;');
    s.vertexShader = s.vertexShader.replace('varying vec3 vL,vNn;', 'varying vec3 vL,vNn,vWm;').replace('vL=position;', 'vL=position;vWm=(modelMatrix*vec4(position,1.)).xyz;');
  }; return m;
}
export function monGeo(buf) {
  const M = unpack(buf); for (const k in M) { const g = M[k], c = g.userData.at('c'), a = g.userData.at('a'); g.setAttribute('mc', new THREE.BufferAttribute(c, 1)); g.setAttribute('ma', new THREE.BufferAttribute(a, 1, true)); } return M;
}
// dónde va cada uno: [modelo, lon, lat, dx, dz, giro, altura]
const TH = Math.atan2(.7275, -.686);
export const PUT = [['sagrada', 2.1743, 41.4036, 4, 1.2, Math.PI / 4, 0], ['batllo', 2.16495, 41.39165, 1.8 + .7275 * .9, -5.2 - .686 * .9, TH, 0], ['pedrera', 2.16185, 41.39533, 0, 0, 0, 0], ['pavello', 2.1530, 41.4136, 0, 19, -.5, -.7], ['pavello', 2.1530, 41.4136, 16, 4, 2.2, -.7], ['salamandra', 2.15285, 41.41365, 0, 0, 2.6, .5]];
// bloques que el mapa pone encima de una fuente: la Font Màgica, la de Plaça d'Espanya y la Cascada de la Ciutadella (se modelan en lugares.js)
const FONTS = [[2.1517, 41.3712, 2.8, 4.2], [2.1493, 41.3750, -11.6, -4.8], [2.1864, 41.3898, 12.4, .5]].map(([a, b, x, z]) => { const p = ll(a, b); return [p[0] + x, p[1] + z]; });
export const hides = b => { if (b.ico || FONTS.some(([x, z]) => Math.hypot((b.bb[0] + b.bb[2]) / 2 - x, (b.bb[1] + b.bb[3]) / 2 - z) < 6)) return true; const p = b.p; for (const [n, lo, la, dx, dz] of PUT) { const [x, z] = ll(lo, la), cx = (b.bb[0] + b.bb[2]) / 2 - x, cz = (b.bb[1] + b.bb[3]) / 2 - z; if (n === 'sagrada' && b.st === 8 && Math.hypot(cx - 4, cz - 1) < 75) return true; if (n === 'pavello' && b.p.length < 80 && Math.hypot(cx - dx, cz - dz) < 4) return true; if (n === 'pedrera' && Math.hypot(p[0] - x + 6.6, p[1] - z + 20.1) < 1.5) return true; } return false; };      // edificios del mapa que el modelo sustituye
export function loadMonuments(scene, city, uni, buf, q) {
  const G = monGeo(buf), m = monMat(uni);
  const L = []; for (const [n, lo, la, dx, dz, ry, dy] of PUT) { const g = new THREE.Mesh(G[n], m), [x, z] = ll(lo, la), X = x + dx, Z = z + dz; g.position.set(X, city.h(X, Z) + dy, Z); g.rotation.y = ry; g.castShadow = g.receiveShadow = q > 0; g.matrixAutoUpdate = false; g.updateMatrix(); scene.add(g); L.push([g, G[n], G[n + '_l'] || G[n], n === 'sagrada' ? 1e9 : 900, n === 'sagrada' ? [230, 330, 460][q] : [70, 110, 170][q]]); }
  return { G, m, L, step(p) { for (const [g, a, b, far, near] of L) { const d = Math.hypot(g.position.x - p.x, g.position.z - p.z); g.visible = d < far; g.geometry = d < near ? a : b; g.castShadow = q > 0 && d < 190; } } };
}
