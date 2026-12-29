// Cielo, luz a lo largo del día, posproceso (resplandor, color, velocidad), humo, chispas y marcas de rueda.
import * as THREE from 'three';
const C = h => new THREE.Color(h), clamp = (v, a, b) => v < a ? a : v > b ? b : v;
// hora: 0 mediodía · .35 atardecer · .55 noche · .85 amanecer
const KEY = [
  { t: 0, top: 0x1668d8, hor: 0x9fd2f2, sun: 0xffefcf, si: 3.5, amb: 0xdfe3ea, ai: 1.75, gr: 0xcdb89a, el: .95, n: 0, fog: 0xbcd8e4 },
  { t: .26, top: 0x2a6fd0, hor: 0xffdcae, sun: 0xffd08a, si: 3.5, amb: 0xe2dcdc, ai: 1.6, gr: 0xd0aa84, el: .42, n: 0, fog: 0xe8cfb0 },
  { t: .38, top: 0x39468f, hor: 0xff9a62, sun: 0xff9a50, si: 3.0, amb: 0xccb2c4, ai: 1.25, gr: 0xb88874, el: .17, n: .35, fog: 0xe59c7c },
  { t: .47, top: 0x1c2358, hor: 0xc7608a, sun: 0xb48ad8, si: .8, amb: 0x8a82c8, ai: 1.15, gr: 0x7a6088, el: .3, n: .85, fog: 0x7f5a8c },
  { t: .56, top: 0x080d26, hor: 0x2c3a6e, sun: 0x9fb6ff, si: 1.1, amb: 0x6f7fc4, ai: 1.35, gr: 0x54507a, el: .6, n: 1, fog: 0x28345e },
  { t: .8, top: 0x0b1130, hor: 0x3a4a82, sun: 0x9fb6ff, si: 1.05, amb: 0x6f7fc4, ai: 1.35, gr: 0x54507a, el: .5, n: 1, fog: 0x2c3a66 },
  { t: .88, top: 0x4a6fc0, hor: 0xffb48c, sun: 0xffc08a, si: 2.2, amb: 0xb4b2d4, ai: 1.15, gr: 0xb09a8c, el: .2, n: .3, fog: 0xe6b8a4 },
  { t: 1, top: 0x1668d8, hor: 0x9fd2f2, sun: 0xffefcf, si: 3.5, amb: 0xdfe3ea, ai: 1.75, gr: 0xcdb89a, el: .95, n: 0, fog: 0xbcd8e4 },
];
export class Sky {
  constructor(scene, renderer, uni, low) {
    this.uni = uni; this.scene = scene; this.r = renderer; this.low = low; this.time = .24;
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.hemi = new THREE.HemisphereLight(0xffffff, 0x998877, 1); scene.add(this.sun, this.sun.target, this.hemi);
    if (renderer.shadowMap.enabled) { const s = this.sun.shadow; this.sun.castShadow = true; const mida = this.mida = low ? 1024 : renderer.capabilities.maxTextureSize >= 8192 ? 3072 : 2048; s.mapSize.setScalar(mida); const d = this.sd = low ? 48 : 85; Object.assign(s.camera, { left: -d, right: d, top: d, bottom: -d, near: 1, far: 520 }); s.bias = -.0004; s.normalBias = .06; }
    this.u = { top: { value: C(0) }, hor: { value: C(0) }, sunC: { value: C(0) }, dir: { value: new THREE.Vector3(0, 1, 0) }, n: uni.n, t: uni.t };
    const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.u, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 d;uniform vec3 top,hor,sunC,dir;uniform float n,t;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.13+7.;a*=.5;}return s;}
      void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));float s=max(dot(v,dir),0.);float day=1.-n;
        c+=sunC*(pow(s,6.)*.22+pow(s,60.)*.5)*(.35+.65*day);c+=sunC*smoothstep(.9991,.9996,s)*mix(1.6,14.,day);
        if(v.y>.015){vec2 q=v.xz/(v.y+.12)*1.15+t*.004;float k=fb(q),k2=fb(q*2.3+4.);float m=smoothstep(.54,.80,k*.72+k2*.34)*smoothstep(.015,.16,v.y);vec3 cc=mix(hor*1.08,mix(vec3(1.),sunC,.35)*1.25,day*.8)+sunC*pow(s,8.)*.7;c=mix(c,mix(cc,top*1.6+hor*.2,n*.85),m*.72);
          if(n>.2){vec2 g=floor(v.xz/(v.y+.35)*170.);float r=h(g);c+=step(.9965,r)*n*(1.-m)*(.5+.5*sin(t*2.+r*900.))*smoothstep(.05,.3,v.y);}}
        c=mix(c,vec3(.10,.10,.115)*(.25+.75*day),smoothstep(-.05,-.14,v.y));      // bajo el horizonte, suelo: nunca cielo por una rendija
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 20), mat); this.dome.frustumCulled = false; this.dome.renderOrder = -10; scene.add(this.dome);
    const es = this.es = new THREE.Scene(); this.ed = new THREE.Mesh(this.dome.geometry, mat); es.add(this.ed); const g = new THREE.Mesh(new THREE.CircleGeometry(90, 24).rotateX(-Math.PI / 2), this.eg = new THREE.MeshBasicMaterial({ color: 0x777777 })); g.position.y = -2; es.add(g);
    this.pm = new THREE.PMREMGenerator(renderer); this.last = -1; scene.fog = new THREE.FogExp2(0xffffff, .0008); this.az = -2.2;
  }
  set(time, P) {
    this.time = time; const t = time % 1; let i = 0; while (KEY[i + 1].t < t) i++; const a = KEY[i], b = KEY[i + 1], k = (t - a.t) / (b.t - a.t), L = q => a[q] + (b[q] - a[q]) * k, X = (o, q) => o.set(a[q]).lerp(C(b[q]), k);
    X(this.u.top.value, 'top'); X(this.u.hor.value, 'hor'); X(this.u.sunC.value, 'sun'); X(this.sun.color, 'sun'); X(this.hemi.color, 'amb'); X(this.hemi.groundColor, 'gr'); X(this.scene.fog.color, 'fog'); this.sun.intensity = L('si'); this.hemi.intensity = L('ai') * 1.15;
    const el = L('el'), az = this.az, d = this.u.dir.value.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)); this.uni.n.value = L('n'); this.uni.sky.value.copy(this.u.hor.value).lerp(this.u.top.value, .35);
    const q = (this.sd || 60) * 2 / (this.mida || 2048) * 6, x = Math.round(P.x / q) * q, z = Math.round(P.z / q) * q; this.sun.target.position.set(x, P.y, z); this.sun.position.set(x, P.y, z).addScaledVector(d, 260);
    if (Math.abs(time - this.last) > .012) { this.last = time; this.eg.color.copy(this.hemi.groundColor).multiplyScalar(.5); const tm = this.r.toneMapping; this.r.toneMapping = THREE.NoToneMapping; const o = this.env; this.env = this.pm.fromScene(this.es, .02, .1, 200); this.scene.environment = this.env.texture; this.scene.environmentIntensity = .55; o?.dispose(); this.r.toneMapping = tm; }
  }
}
// ---------- posproceso ----------
const AO = `uniform sampler2D dz;uniform vec4 pj;uniform vec2 p,nf;varying vec2 v;
      float Z(vec2 u){float d=texture2D(dz,u).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));}
      vec3 W(vec2 u){u=(floor(u/p)+.5)*p;float z=Z(u);return vec3((u*2.-1.)*pj.xy*z,-z);}
      void main(){vec2 e=v+p*.25;vec3 o=W(e);if(-o.z>90.){gl_FragColor=vec4(1.,-o.z,0.,1.);return;}
        vec3 l=o-W(e-vec2(p.x,0.)),r=W(e+vec2(p.x,0.))-o,u=o-W(e-vec2(0.,p.y)),d=W(e+vec2(0.,p.y))-o;vec3 dx=abs(l.z)<abs(r.z)?l:r,dy=abs(u.z)<abs(d.z)?u:d,n=normalize(cross(dx,dy));
        float R=min(.55/pj.x/-o.z*.5,.12),a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;
        for(int i=0;i<10;i++){float k=(float(i)+.5)/10.,t=a+float(i)*2.39996;vec2 q=e+vec2(cos(t),sin(t)*pj.x/pj.y)*R*sqrt(k);vec3 w=W(q)-o;float l2=dot(w,w);s+=max(0.,dot(w,n)-.012*-o.z*.3-.01)/(l2+.02)*smoothstep(1.2,.2,l2);}
        gl_FragColor=vec4(clamp(1.-s*.10*smoothstep(88.,40.,-o.z),0.,1.),-o.z,0.,1.);}`;
/** Imagen final: escena en HDR con multimuestreo → oclusión → resplandor y color → suavizado de bordes → ampliación que respeta los bordes (FSR 1.0 de AMD, licencia MIT) → nitidez.
 *  La escena puede dibujarse a menos resolución que la pantalla sin que se vea pixelada: el último paso siempre sale a la resolución real. */
export class Post {
  constructor(r, q, touch) {
    this.lv = q; this.r = r; this.ao = this.aoOn = q > 0 && !touch; this.un = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.un.needsUpdate = true; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.q);
    const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', mk = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: (f.includes('varying vec2 v;') ? '' : 'varying vec2 v;') + f, depthTest: false, depthWrite: false, toneMapped: false }), V2 = () => ({ value: new THREE.Vector2() });
    const D = 'uniform sampler2D a;uniform vec2 p;';
    this.down = mk({ a: { value: null }, p: V2(), th: { value: 0 } }, D + 'uniform float th;vec3 s(vec2 o){vec3 c=min(texture2D(a,v+o*p).rgb,vec3(12.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.7,l);}return c;}void main(){gl_FragColor=vec4((s(vec2(0))*4.+s(vec2(1,1))+s(vec2(-1,1))+s(vec2(1,-1))+s(vec2(-1,-1)))/8.,1.);}');
    this.up = mk({ a: { value: null }, p: V2() }, D + 'void main(){vec3 c=vec3(0);c+=texture2D(a,v+vec2(-2,0)*p).rgb+texture2D(a,v+vec2(2,0)*p).rgb+texture2D(a,v+vec2(0,2)*p).rgb+texture2D(a,v+vec2(0,-2)*p).rgb;c+=2.*(texture2D(a,v+vec2(-1,1)*p).rgb+texture2D(a,v+vec2(1,1)*p).rgb+texture2D(a,v+vec2(1,-1)*p).rgb+texture2D(a,v+vec2(-1,-1)*p).rgb);gl_FragColor=vec4(c/12.,1.);}'); this.up.blending = THREE.AdditiveBlending; this.up.transparent = true;
    if (this.ao) { this.aoM = mk({ dz: { value: null }, p: V2(), pj: { value: new THREE.Vector4() }, nf: V2() }, AO); this.blM = mk({ a: { value: null }, p: V2() }, D + 'void main(){vec4 c=texture2D(a,v);float s=c.r,w=1.;for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){vec4 q=texture2D(a,v+(vec2(i,j)-.5)*p);float k=max(0.,1.-abs(q.g-c.g)/(.12+c.g*.03));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}'); }
    this.fin = mk({ a: { value: null }, b: { value: null }, o: { value: null }, sp: { value: 0 }, n: { value: 0 }, hit: { value: 0 }, sun: { value: new THREE.Vector3() }, as: { value: 1 }, ex: { value: 1.08 } }, `uniform sampler2D a,b,o;uniform float sp,n,hit,as,ex;uniform vec3 sun;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 d=v-.5;vec3 c=vec3(0);float m=smoothstep(.16,.75,length(d*vec2(1.,.85)))*sp;
        if(m>.004){for(int i=0;i<7;i++)c+=texture2D(a,v-d*m*.085*float(i)/6.).rgb;c/=7.;}else c=texture2D(a,v).rgb;
        ${this.ao ? 'float oc=texture2D(o,v).r,lu=max(c.r,max(c.g,c.b));c*=mix(vec3(1.),mix(vec3(.30,.27,.42),vec3(1.),oc),1.-smoothstep(1.1,2.6,lu));' : ''}
        vec3 bl=texture2D(b,v).rgb;c+=bl*mix(.10,.20,n);
        if(sun.z>0.){vec2 q=(v-sun.xy)*vec2(as,1.);float r=length(q);c+=vec3(1.,.78,.5)*exp(-r*3.4)*.16*sun.z;}
        c=aces(c*ex*.86);c=pow(c,vec3(1./2.2));
        float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.24);c=mix(c,c*c*(3.-2.*c),.22);c+=mix(vec3(.012,0.,-.016),vec3(-.004,-.004,.012),smoothstep(.7,.1,l))*.8;
        c*=1.-dot(d,d)*.5;c=mix(c,vec3(.75,.06,.05),hit*dot(d,d)*1.6);c=clamp(c,0.,1.);gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114)));}`);
    // suavizado de bordes sobre la imagen ya coloreada (idea de FXAA 3.11: busca el borde y sus dos extremos)
    this.fx = mk({ a: { value: null }, p: V2() }, D + `float L(vec2 o){return texture2D(a,v+o*p).a;}
      void main(){vec4 cc=texture2D(a,v);float m=cc.a,n=L(vec2(0,1)),s=L(vec2(0,-1)),e=L(vec2(1,0)),w=L(vec2(-1,0)),hi=max(m,max(max(n,s),max(e,w))),lo=min(m,min(min(n,s),min(e,w))),R=hi-lo;
        if(R<max(.035,hi*.09)){gl_FragColor=cc;return;}
        float nw=L(vec2(-1,1)),ne=L(vec2(1,1)),sw=L(vec2(-1,-1)),se=L(vec2(1,-1)),eh=abs(nw+sw-2.*w)+2.*abs(n+s-2.*m)+abs(ne+se-2.*e),ev=abs(nw+ne-2.*n)+2.*abs(w+e-2.*m)+abs(sw+se-2.*s);bool hz=eh>=ev;
        float l1=hz?s:w,l2=hz?n:e,g1=abs(l1-m),g2=abs(l2-m),st=hz?p.y:p.x,la;if(g1>=g2){st=-st;la=.5*(l1+m);}else la=.5*(l2+m);float g=max(g1,g2)*.25;
        vec2 u=v,of=hz?vec2(p.x,0.):vec2(0.,p.y);if(hz)u.y+=st*.5;else u.x+=st*.5;vec2 A=u,B=u;float da=0.,db=0.;bool fa=false,fb=false;float k=1.;
        for(int i=0;i<9;i++){if(i>3)k=i>6?4.:2.;if(!fa){A-=of*k;da=texture2D(a,A).a-la;fa=abs(da)>=g;}if(!fb){B+=of*k;db=texture2D(a,B).a-la;fb=abs(db)>=g;}if(fa&&fb)break;}
        float d1=hz?v.x-A.x:v.y-A.y,d2=hz?B.x-v.x:B.y-v.y;bool na=d1<d2;float q=.5-min(d1,d2)/(d1+d2);bool ok=((na?da:db)<0.)!=(m<la);float f=ok?q:0.;
        float av=(2.*(n+s+e+w)+nw+ne+sw+se)/12.,sb=clamp(abs(av-m)/R,0.,1.);sb=(3.-2.*sb)*sb*sb;f=max(f,sb*sb*.65);vec2 r=v;if(hz)r.y+=f*st;else r.x+=f*st;gl_FragColor=texture2D(a,r);}`);
    this.es = mk({ a: { value: null }, i: V2(), o: V2() }, `uniform sampler2D a;uniform vec2 i,o;
      vec3 T(ivec2 q){return texelFetch(a,clamp(q,ivec2(0),ivec2(i)-1),0).rgb;}float Y(vec3 c){return c.g+.5*(c.r+c.b);}
      void S(inout vec2 d,inout float l,float w,float A,float B,float C,float D,float E){float x=D-B,y=E-A,q=clamp(abs(x)/max(max(abs(D-C),abs(C-B)),1e-5),0.,1.);d.x+=x*w;l+=q*q*w;q=clamp(abs(y)/max(max(abs(E-C),abs(C-A)),1e-5),0.,1.);d.y+=y*w;l+=q*q*w;}
      void P(inout vec3 s,inout float W,vec2 f,vec2 d,vec2 l,float lb,float cl,vec3 c){vec2 q=vec2(dot(f,d),dot(f,vec2(-d.y,d.x)))*l;float r=min(dot(q,q),cl),x=.4*r-1.,y=lb*r-1.;x*=x;y*=y;x=1.5625*x-.5625;float w=x*y;s+=c*w;W+=w;}
      void main(){vec2 pp=gl_FragCoord.xy*i/o-.5,fp=floor(pp);pp-=fp;ivec2 q=ivec2(fp);
        vec3 b=T(q+ivec2(0,-1)),c=T(q+ivec2(1,-1)),e=T(q+ivec2(-1,0)),f=T(q),g=T(q+ivec2(1,0)),h=T(q+ivec2(2,0)),ii=T(q+ivec2(-1,1)),j=T(q+ivec2(0,1)),k=T(q+ivec2(1,1)),l=T(q+ivec2(2,1)),n=T(q+ivec2(0,2)),oo=T(q+ivec2(1,2));
        float B=Y(b),C=Y(c),E=Y(e),F=Y(f),G=Y(g),H=Y(h),I=Y(ii),J=Y(j),K=Y(k),L=Y(l),N=Y(n),O=Y(oo);vec2 d=vec2(0.);float ln=0.;
        S(d,ln,(1.-pp.x)*(1.-pp.y),B,E,F,G,J);S(d,ln,pp.x*(1.-pp.y),C,F,G,H,K);S(d,ln,(1.-pp.x)*pp.y,F,I,J,K,N);S(d,ln,pp.x*pp.y,G,J,K,L,O);
        float r=dot(d,d);if(r<3e-5)d=vec2(1.,0.);else d*=inversesqrt(r);ln*=.5;ln*=ln;float z=dot(d,d)/max(abs(d.x),abs(d.y));vec2 l2=vec2(1.+(z-1.)*ln,1.-.5*ln);float lb=.5-.29*ln,cl=1./lb;vec3 s=vec3(0.);float W=0.;
        P(s,W,vec2(0,-1)-pp,d,l2,lb,cl,b);P(s,W,vec2(1,-1)-pp,d,l2,lb,cl,c);P(s,W,vec2(-1,1)-pp,d,l2,lb,cl,ii);P(s,W,vec2(0,1)-pp,d,l2,lb,cl,j);P(s,W,-pp,d,l2,lb,cl,f);P(s,W,vec2(-1,0)-pp,d,l2,lb,cl,e);P(s,W,vec2(1,1)-pp,d,l2,lb,cl,k);P(s,W,vec2(2,1)-pp,d,l2,lb,cl,l);P(s,W,vec2(2,0)-pp,d,l2,lb,cl,h);P(s,W,vec2(1,0)-pp,d,l2,lb,cl,g);P(s,W,vec2(1,2)-pp,d,l2,lb,cl,oo);P(s,W,vec2(0,2)-pp,d,l2,lb,cl,n);
        gl_FragColor=vec4(clamp(s/W,min(min(f,g),min(j,k)),max(max(f,g),max(j,k))),1.);}`);
    // nitidez adaptativa (RCAS) y tramado de un bit; si la imagen de entrada es más grande que la pantalla, además la promedia
    this.sh = mk({ a: { value: null }, p: V2(), k: { value: .7 }, m: { value: 0 } }, D + `uniform float k,m;vec3 T(vec2 o){return m>.5?(texture2D(a,v+(o+vec2(.25,.25))*p).rgb+texture2D(a,v+(o+vec2(-.25,.25))*p).rgb+texture2D(a,v+(o+vec2(.25,-.25))*p).rgb+texture2D(a,v+(o+vec2(-.25,-.25))*p).rgb)*.25:texture2D(a,v+o*p).rgb;}
      void main(){vec3 e=T(vec2(0)),b=T(vec2(0,1)),h=T(vec2(0,-1)),d=T(vec2(-1,0)),f=T(vec2(1,0)),lo=min(min(b,h),min(d,f)),hi=max(max(b,h),max(d,f)),x=lo/(4.*hi+1e-4),y=(1.-hi)/(4.*lo-4.-1e-4),l=max(-x,y);float q=max(-.1875,min(max(l.r,max(l.g,l.b)),0.))*k;vec3 c=((b+d+f+h)*q+e)/(4.*q+1.);
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`);
  }
  /** w,h: tamaño al que se dibuja la escena · W,H: tamaño real de la pantalla */
  size(w, h, W = w, H = h) {
    const o = { type: THREE.HalfFloatType, depthBuffer: false }, l = { depthBuffer: false }, q = this.lv; for (const t of [this.rt, this.a0, this.a1, this.l0, this.l1, this.l2, ...(this.m || [])]) { t?.depthTexture?.dispose(); t?.dispose(); }
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }); if (this.ao) { this.rt.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.a0 = new THREE.WebGLRenderTarget(w >> 1, h >> 1, o); this.a1 = new THREE.WebGLRenderTarget(w >> 1, h >> 1, o); }
    this.m = []; for (let i = 1; i < [4, 5, 6][q]; i++) this.m.push(new THREE.WebGLRenderTarget(Math.max(2, w >> i), Math.max(2, h >> i), o)); this.fin.uniforms.as.value = w / h; this.l0 = new THREE.WebGLRenderTarget(w, h, l); this.l1 = new THREE.WebGLRenderTarget(w, h, l); this.big = W > w * 1.02; this.l2 = this.big ? new THREE.WebGLRenderTarget(W, H, l) : null; this.W = W; this.H = H; this.dn = w > W * 1.02;
  }
  pass(m, t) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.s, this.cam); }
  render(scene, cam) {
    const r = this.r, tm = r.toneMapping, ac = r.autoClear, rt = this.rt, F = this.fin.uniforms; r.toneMapping = THREE.NoToneMapping; r.setRenderTarget(rt); r.clear(); r.render(scene, cam); const calls = r.info.render.calls, tris = r.info.render.triangles; let src = rt; r.autoClear = false;
    if (!this.aoOn) F.o.value = this.un; else { const u = this.aoM.uniforms, e = cam.projectionMatrix.elements; u.dz.value = rt.depthTexture; u.p.value.set(1 / rt.width, 1 / rt.height); u.pj.value.set(1 / e[0], 1 / e[5], 0, 0); u.nf.value.set(cam.near, cam.far); this.pass(this.aoM, this.a0); this.blM.uniforms.a.value = this.a0.texture; this.blM.uniforms.p.value.set(1 / this.a0.width, 1 / this.a0.height); this.pass(this.blM, this.a1); F.o.value = this.a1.texture; }
    this.m.forEach((t, i) => { const u = this.down.uniforms; u.a.value = src.texture; u.p.value.set(1 / src.width, 1 / src.height); u.th.value = i ? 0 : .95; this.pass(this.down, t); src = t; });
    for (let i = this.m.length - 1; i > 0; i--) { const u = this.up.uniforms; u.a.value = this.m[i].texture; u.p.value.set(.6 / this.m[i].width, .6 / this.m[i].height); this.pass(this.up, this.m[i - 1]); }
    F.a.value = rt.texture; F.b.value = this.m[0].texture; this.pass(this.fin, this.l0); let u = this.fx.uniforms; u.a.value = this.l0.texture; u.p.value.set(1 / rt.width, 1 / rt.height); this.pass(this.fx, this.l1); let last = this.l1;
    if (this.big) { u = this.es.uniforms; u.a.value = this.l1.texture; u.i.value.set(rt.width, rt.height); u.o.value.set(this.W, this.H); this.pass(this.es, this.l2); last = this.l2; }
    u = this.sh.uniforms; u.a.value = last.texture; u.p.value.set(1 / this.W, 1 / this.H); u.m.value = this.dn ? 1 : 0; u.k.value = this.big ? .85 : .6; this.pass(this.sh, null); r.autoClear = ac; r.toneMapping = tm; this.info = [calls, tris];
  }
}
// ---------- partículas ----------
export class Puffs {
  constructor(scene, n, add) {
    this.n = n; this.i = 0; this.P = new Float32Array(n * 3).fill(-999); this.V = new Float32Array(n * 3); this.A = new Float32Array(n * 4); this.Cc = new Float32Array(n * 3); this.L = new Float32Array(n * 2); this.G = new Float32Array(n * 2);
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('k', new THREE.BufferAttribute(this.A, 4)); g.setAttribute('c', new THREE.BufferAttribute(this.Cc, 3));
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { h: { value: 700 }, amb: { value: new THREE.Color(1, 1, 1) } }, vertexShader: 'attribute vec4 k;attribute vec3 c;varying vec3 q;varying float a,r;uniform float h;void main(){q=c;a=k.y;r=k.z;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(k.x*h/max(.4,-p.z),420.);}',
      fragmentShader: add ? 'varying vec3 q;varying float a,r;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;gl_FragColor=vec4(q*pow(1.-d,1.6)*2.2,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
        : 'varying vec3 q;varying float a,r;uniform vec3 amb;float n(vec2 p){return sin(p.x*7.+r*9.)*sin(p.y*8.+r*5.)*.5+sin(p.x*15.-r*3.+p.y*11.)*.25;}void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;float m=smoothstep(1.,.15,d+n(p*1.3)*.38);if(m<.01)discard;float s=.82+.3*(-p.y+n(p*2.)*.3);gl_FragColor=vec4(q*amb*s,a*m);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    this.o = new THREE.Points(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 5; scene.add(this.o);
  }
  add(x, y, z, vx, vy, vz, s0, s1, a, life, c, gr = 0) { const i = this.i = (this.i + 1) % this.n; this.P.set([x, y, z], i * 3); this.V.set([vx, vy, vz], i * 3); this.A.set([s0, a, Math.random() * 6, 0], i * 4); this.Cc.set([c.r, c.g, c.b], i * 3); this.L.set([life, life], i * 2); this.G.set([s1 - s0, gr], i * 2); this.aa ||= new Float32Array(this.n); this.aa[i] = a; this.s0 ||= new Float32Array(this.n); this.s0[i] = s0; }
  step(dt) { const { P, V, A, L, G, n } = this; for (let i = 0; i < n; i++) { if (L[i * 2] <= 0) continue; L[i * 2] -= dt; const k = 1 - L[i * 2] / L[i * 2 + 1], j = i * 3; if (k >= 1) { P[j + 1] = -999; continue; } V[j + 1] -= G[i * 2 + 1] * dt; const f = 1 - 1.4 * dt; V[j] *= f; V[j + 2] *= f; P[j] += V[j] * dt; P[j + 1] += V[j + 1] * dt; P[j + 2] += V[j + 2] * dt; A[i * 4] = this.s0[i] + G[i * 2] * Math.sqrt(k); A[i * 4 + 1] = this.aa[i] * (1 - k) * Math.min(1, k * 12); } for (const a of ['position', 'k', 'c']) this.g.attributes[a].needsUpdate = true; }
}
// ---------- marcas de rueda ----------
export class Skids {
  constructor(scene, n = 900, glow = false) {
    this.n = n; this.i = 0; this.P = new Float32Array(n * 12); this.A = new Float32Array(n * 4); const I = []; for (let i = 0; i < n; i++) I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3); const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('al', new THREE.BufferAttribute(this.A, 1)); g.setIndex(I);
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { c: { value: new THREE.Color(.03, .03, .035) }, k: { value: 0 }, t: { value: 0 } }, vertexShader: 'attribute float al;varying float a;varying vec3 w;void main(){a=al;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;uniform float k,t;varying float a;varying vec3 w;void main(){vec3 q=c;if(k>1.5){float h=(w.x+w.z)*.09-t*.5;q=clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}else if(k>.5)q=fract((w.x+w.z)*.45)<.5?vec3(1.,.62,.02):vec3(.95,.06,.04);gl_FragColor=vec4(q' + (glow ? '*1.1' : '') + ',a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    this.o = new THREE.Mesh(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 1; scene.add(this.o); this.last = {};
  }
  mark(id, x, y, z, w, a) { const l = this.last[id]; if (!l || a <= 0) { this.last[id] = a > 0 ? { x, y, z, a: 0 } : null; return; } const dx = x - l.x, dz = z - l.z, d = Math.hypot(dx, dz); if (d < .35) return; if (d > 4) { this.last[id] = { x, y, z, a: 0 }; return; } const nx = -dz / d * w, nz = dx / d * w, i = this.i = (this.i + 1) % this.n; this.P.set([l.ex ?? l.x - nx, l.y + .03, l.ez ?? l.z - nz, l.fx ?? l.x + nx, l.y + .03, l.fz ?? l.z + nz, x - nx, y + .03, z - nz, x + nx, y + .03, z + nz], i * 12); this.A.set([l.a, l.a, a, a], i * 4); this.last[id] = { x, y, z, a, ex: x - nx, ez: z - nz, fx: x + nx, fz: z + nz }; this.dirty = true; }
  flush() { if (this.dirty) { this.g.attributes.position.needsUpdate = this.g.attributes.al.needsUpdate = true; this.dirty = false; } }
}
