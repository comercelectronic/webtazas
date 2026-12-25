(()=>{var Gg=Object.defineProperty;var Vg=(i,t)=>{for(var e in t)Gg(i,e,{get:t[e],enumerable:!0})};var um=0,bf=1,fm=2;var yr=1,dm=2,va=3,Os=0,Mn=1,Be=2,as=0,os=1,Ti=2,Sf=3,wf=4,pm=5;var Mr=100,mm=101,gm=102,xm=103,vm=104,_m=200,ym=201,Mm=202,bm=203,Ef=204,Tf=205,Sm=206,wm=207,Em=208,Tm=209,Am=210,Rm=211,Cm=212,Pm=213,Im=214,xc=0,vc=1,_c=2,ea=3,yc=4,Mc=5,bc=6,Sc=7,Kc=0,Lm=1,Dm=2,ui=0,Af=1,Rf=2,Cf=3,Pf=4,If=5,Lf=6,Df=7,cf="attached",Nm="detached",Nf=300,ls=301,Bs=302,Xo=303,qo=304,Rs=1e3,Oi=1001,wc=1002,tn=1003,jc=1004;var Uf=1005;var Xn=1006,Um=1007;var br=1008;var Zn=1009,Ff=1010,Of=1011,_a=1012,Qc=1013,Ai=1014,kn=1015,bn=1016,th=1017,eh=1018,Sr=1020,Bf=35902,zf=35899,kf=1021,Hf=1022,fi=1023,Bi=1026,Gi=1027,nh=1028,ih=1029,zs=1030,sh=1031;var rh=1033,Yo=33776,$o=33777,Zo=33778,Jo=33779,ah=35840,oh=35841,lh=35842,ch=35843,hh=36196,uh=37492,fh=37496,dh=37488,ph=37489,Ko=37490,mh=37491,gh=37808,xh=37809,vh=37810,_h=37811,yh=37812,Mh=37813,bh=37814,Sh=37815,wh=37816,Eh=37817,Th=37818,Ah=37819,Rh=37820,Ch=37821,Ph=36492,Ih=36494,Lh=36495,Dh=36283,Nh=36284,jo=36285,Uh=36286;var xo=2300,Ec=2301,mc=2302,hf=2303,uf=2400,ff=2401,df=2402;var Fm=3200;var Qo=0,Om=1,cs="",je="srgb",hr="srgb-linear",vo="linear",Ie="srgb";var gc=7680;var Bm=519,zm=512,km=513,Hm=514,Gf=515,Gm=516,Vm=517,Vf=518,Wf=519,Xf=35044;var qf="300 es",li=2e3,na=2001;function Wg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xg.Float16Array=Float16Array);function qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wm(){let i=_o("canvas");return i.style.display="block",i}var yp={},ia=null;function yo(...i){let t="THREE."+i.shift();ia?ia("log",t,...i):console.log(t,...i)}function Xm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Xm(i);let t="THREE."+i.shift();if(ia)ia("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Xm(i);let t="THREE."+i.shift();if(ia)ia("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in yp||(yp[t]=!0,Kt(...i))}function qm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ym={[xc]:xc,[_c]:bc,[yc]:yc,[ea]:Mc,[vc]:vc,[bc]:_c,[Sc]:Sc,[Mc]:ea},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mp=1234567,fo=Math.PI/180,sa=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Yf(i,t){return(i%t+t)%t}function Yg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $g(i,t,e){return i!==t?(e-i)/(t-i):0}function po(i,t,e){return(1-e)*i+e*t}function Zg(i,t,e,n){return po(i,t,1-Math.exp(-e*n))}function Jg(i,t=1){return t-Math.abs(Yf(i,t*2)-t)}function Kg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function jg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tx(i,t){return i+Math.random()*(t-i)}function ex(i){return i*(.5-Math.random())}function nx(i){i!==void 0&&(Mp=i);let t=Mp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ix(i){return i*fo}function sx(i){return i*sa}function rx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ax(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function tl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ox(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),d=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*f,o*h,o*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var el={DEG2RAD:fo,RAD2DEG:sa,generateUUID:Vi,clamp:ce,euclideanModulo:Yf,mapLinear:Yg,inverseLerp:$g,lerp:po,damp:Zg,pingpong:Jg,smoothstep:Kg,smootherstep:jg,randInt:Qg,randFloat:tx,randFloatSpread:ex,seededRandom:nx,degToRad:ix,radToDeg:sx,isPowerOfTwo:rx,ceilPowerOfTwo:ax,floorPowerOfTwo:tl,setQuaternionFromProperEuler:ox,normalize:Zf,denormalize:$f},ed=class ed{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ed.prototype.isVector2=!0;var ut=ed,In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],d=r[a+2],_=r[a+3];if(p!==_||l!==u||c!==f||h!==d){let g=l*u+c*f+h*d+p*_;g<0&&(u=-u,f=-f,d=-d,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+u*o,c=c*m+f*o,h=h*m+d*o,p=p*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+d*o,p=p*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+h*p+l*f-c*u,t[e+1]=l*d+h*u+c*p-o*f,t[e+2]=c*d+h*f+o*u-l*p,t[e+3]=h*d-o*p-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),f=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p-u*f*d;break;case"YXZ":this._x=u*h*p+c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p+u*f*d;break;case"ZXY":this._x=u*h*p-c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p-u*f*d;break;case"ZYX":this._x=u*h*p-c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p+u*f*d;break;case"YZX":this._x=u*h*p+c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p-u*f*d;break;case"XZY":this._x=u*h*p-c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p+u*f*d;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nd=class nd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nu.copy(this).projectOnVector(t),this.sub(Nu)}reflect(t){return this.sub(Nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nd.prototype.isVector3=!0;var I=nd,Nu=new I,bp=new In,id=class id{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],f=n[5],d=n[8],_=s[0],g=s[3],m=s[6],y=s[1],M=s[4],v=s[7],w=s[2],b=s[5],x=s[8];return r[0]=a*_+o*y+l*w,r[3]=a*g+o*M+l*b,r[6]=a*m+o*v+l*x,r[1]=c*_+h*y+p*w,r[4]=c*g+h*M+p*b,r[7]=c*m+h*v+p*x,r[2]=u*_+f*y+d*w,r[5]=u*g+f*M+d*b,r[8]=u*m+f*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,f=c*r-a*l,d=e*p+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=p*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};id.prototype.isMatrix3=!0;var ae=id,Uu=new ae,Sp=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lx(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:t,whitePoint:n,transfer:vo,toXYZ:Sp,fromXYZ:wp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Sp,fromXYZ:wp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var ve=lx();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,Tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=_o("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cx=0,ra=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fu(s[a].image)):r.push(Fu(s[a]))}else r=Fu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var hx=0,Ou=new I,qn=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Xn,a=br,o=fi,l=Zn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Vi(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Nf;qn.DEFAULT_ANISOTROPY=1;var sd=class sd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],d=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,w=(m+1)/2,b=(h+u)/4,x=(p+_)/4,S=(d+g)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=x/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(p-_)*(p-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(p-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sd.prototype.isVector4=!0;var me=sd,Ac=class extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ra(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mo=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jc=class Jc{constructor(t,e,n,s,r,a,o,l,c,h,p,u,f,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,f,d,_,g)}set(t,e,n,s,r,a,o,l,c,h,p,u,f,d,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=u,m[3]=f,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*p,d=o*h,_=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+d*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=d+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*p,d=c*h,_=c*p;e[0]=u+_*o,e[4]=d*o-f,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=f*o-d,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*p,d=c*h,_=c*p;e[0]=u-_*o,e[4]=-a*p,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*p,d=o*h,_=o*p;e[0]=l*h,e[4]=d*c-f,e[8]=u*c+_,e[1]=l*p,e[5]=_*c+u,e[9]=f*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=_-u*p,e[8]=d*p+f,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*p+d,e[10]=u-_*p}else if(t.order==="XZY"){let u=a*l,f=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+_,e[5]=a*h,e[9]=f*p-d,e[2]=d*p-f,e[6]=o*h,e[10]=_*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ux,t,fx)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ws.crossVectors(n,jn),ws.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ws.crossVectors(n,jn)),ws.normalize(),Ul.crossVectors(jn,ws),s[0]=ws.x,s[4]=Ul.x,s[8]=jn.x,s[1]=ws.y,s[5]=Ul.y,s[9]=jn.y,s[2]=ws.z,s[6]=Ul.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],f=n[13],d=n[2],_=n[6],g=n[10],m=n[14],y=n[3],M=n[7],v=n[11],w=n[15],b=s[0],x=s[4],S=s[8],C=s[12],A=s[1],N=s[5],G=s[9],D=s[13],X=s[2],V=s[6],et=s[10],q=s[14],ht=s[3],K=s[7],O=s[11],Y=s[15];return r[0]=a*b+o*A+l*X+c*ht,r[4]=a*x+o*N+l*V+c*K,r[8]=a*S+o*G+l*et+c*O,r[12]=a*C+o*D+l*q+c*Y,r[1]=h*b+p*A+u*X+f*ht,r[5]=h*x+p*N+u*V+f*K,r[9]=h*S+p*G+u*et+f*O,r[13]=h*C+p*D+u*q+f*Y,r[2]=d*b+_*A+g*X+m*ht,r[6]=d*x+_*N+g*V+m*K,r[10]=d*S+_*G+g*et+m*O,r[14]=d*C+_*D+g*q+m*Y,r[3]=y*b+M*A+v*X+w*ht,r[7]=y*x+M*N+v*V+w*K,r[11]=y*S+M*G+v*et+w*O,r[15]=y*C+M*D+v*q+w*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],f=t[14],d=t[3],_=t[7],g=t[11],m=t[15],y=l*f-c*u,M=o*f-c*p,v=o*u-l*p,w=a*f-c*h,b=a*u-l*h,x=a*p-o*h;return e*(_*y-g*M+m*v)-n*(d*y-g*w+m*b)+s*(d*M-_*w+m*x)-r*(d*v-_*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],f=t[11],d=t[12],_=t[13],g=t[14],m=t[15],y=e*o-n*a,M=e*l-s*a,v=e*c-r*a,w=n*l-s*o,b=n*c-r*o,x=s*c-r*l,S=h*_-p*d,C=h*g-u*d,A=h*m-f*d,N=p*g-u*_,G=p*m-f*_,D=u*m-f*g,X=y*D-M*G+v*N+w*A-b*C+x*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/X;return t[0]=(o*D-l*G+c*N)*V,t[1]=(s*G-n*D-r*N)*V,t[2]=(_*x-g*b+m*w)*V,t[3]=(u*b-p*x-f*w)*V,t[4]=(l*A-a*D-c*C)*V,t[5]=(e*D-s*A+r*C)*V,t[6]=(g*v-d*x-m*M)*V,t[7]=(h*x-u*v+f*M)*V,t[8]=(a*G-o*A+c*S)*V,t[9]=(n*A-e*G-r*S)*V,t[10]=(d*b-_*v+m*y)*V,t[11]=(p*v-h*b-f*y)*V,t[12]=(o*C-a*N-l*S)*V,t[13]=(e*N-n*C+s*S)*V,t[14]=(_*M-d*w-g*y)*V,t[15]=(h*w-p*M+u*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,f=r*h,d=r*p,_=a*h,g=a*p,m=o*p,y=l*c,M=l*h,v=l*p,w=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+v)*w,s[2]=(d-M)*w,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(u+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(d+M)*x,s[9]=(g-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,p=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=p,xi.elements[9]*=p,xi.elements[10]*=p,e.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=li,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===li)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===na)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=li,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===li)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===na)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jc.prototype.isMatrix4=!0;var re=Jc,Or=new I,xi=new re,ux=new I(0,0,0),fx=new I(1,1,1),ws=new I,Ul=new I,jn=new I,Ep=new re,Tp=new In,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ep.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ep,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dx=0,Ap=new I,Br=new In,Ji=new re,Fl=new I,to=new I,px=new I,mx=new In,Rp=new I(1,0,0),Cp=new I(0,1,0),Pp=new I(0,0,1),Ip={type:"added"},gx={type:"removed"},zr={type:"childadded",child:null},Bu={type:"childremoved",child:null},zu=!0,ku=!0,rn=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Bn,n=new In,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ae}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=zu,this.matrixWorldAutoUpdate=ku,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Rp,t)}rotateY(t){return this.rotateOnAxis(Cp,t)}rotateZ(t){return this.rotateOnAxis(Pp,t)}translateOnAxis(t,e){return Ap.copy(t).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rp,t)}translateY(t){return this.translateOnAxis(Cp,t)}translateZ(t){return this.translateOnAxis(Pp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fl.copy(t):Fl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(to,Fl,this.up):Ji.lookAt(Fl,to,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Ji),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ip),zr.child=t,this.dispatchEvent(zr),zr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gx),Bu.child=t,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ip),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,px),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ku}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ku=t}};rn.DEFAULT_UP=new I(0,1,0);var Me=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,d=.005;c.inputState.pinching&&u>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Hu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Yf(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Hu(a,r,t+1/3),this.g=Hu(a,r,t),this.b=Hu(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=$m[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=ta(t.r),this.g=ta(t.g),this.b=ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ve.workingToColorSpace(On.copy(this),t),Math.round(ce(On.r*255,0,255))*65536+Math.round(ce(On.g*255,0,255))*256+Math.round(ce(On.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(On.copy(this),e);let n=On.r,s=On.g,r=On.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=je){ve.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,s=On.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(sr),vi.s===0&&(vi.h=sr.h),sr.s===0&&(sr.h=vi.h);let n=po(vi.h,sr.h,e),s=po(vi.s,sr.s,e),r=po(vi.l,sr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new It;It.NAMES=$m;var So=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ur=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new I,Ki=new I,Gu=new I,ji=new I,kr=new I,Hr=new I,Lp=new I,Vu=new I,Wu=new I,Xu=new I,qu=new me,Yu=new me,$u=new me,oa=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Ki.subVectors(n,e),Gu.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Ki),l=_i.dot(Gu),c=Ki.dot(Ki),h=Ki.dot(Gu),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return qu.setScalar(0),Yu.setScalar(0),$u.setScalar(0),qu.fromBufferAttribute(t,e),Yu.fromBufferAttribute(t,n),$u.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qu,r.x),a.addScaledVector(Yu,r.y),a.addScaledVector($u,r.z),a}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Ki.subVectors(t,e),_i.cross(Ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;kr.subVectors(s,n),Hr.subVectors(r,n),Vu.subVectors(t,n);let l=kr.dot(Vu),c=Hr.dot(Vu);if(l<=0&&c<=0)return e.copy(n);Wu.subVectors(t,s);let h=kr.dot(Wu),p=Hr.dot(Wu);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(kr,a);Xu.subVectors(t,r);let f=kr.dot(Xu),d=Hr.dot(Xu);if(d>=0&&f<=d)return e.copy(r);let _=f*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Hr,o);let g=h*d-f*p;if(g<=0&&p-h>=0&&f-d>=0)return Lp.subVectors(r,s),o=(p-h)/(p-h+(f-d)),e.copy(s).addScaledVector(Lp,o);let m=1/(g+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(kr,a).addScaledVector(Hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ol.copy(n.boundingBox)),Ol.applyMatrix4(t.matrixWorld),this.union(Ol)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(eo),Bl.subVectors(this.max,eo),Gr.subVectors(t.a,eo),Vr.subVectors(t.b,eo),Wr.subVectors(t.c,eo),!Zu(vx,Gr,Vr,Wr,Bl)))return!1;Es.subVectors(Vr,Gr),Ts.subVectors(Wr,Vr),rr.subVectors(Gr,Wr);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-rr.z,rr.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,rr.z,0,-rr.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-rr.y,rr.x,0];return Zu(e,Gr,Vr,Wr,Bl)?(zl.crossVectors(Es,Ts),e=[zl.x,zl.y,zl.z],Zu(e,Gr,Vr,Wr,Bl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new I,new I,new I,new I,new I,new I,new I,new I],yi=new I,Ol=new ti,Gr=new I,Vr=new I,Wr=new I,Es=new I,Ts=new I,rr=new I,eo=new I,Bl=new I,zl=new I,ar=new I,vx=[1,0,0,0,1,0,0,0,1];function Zu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ar.fromArray(i,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new I,kl=new ut,_x=0,Ge=class extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_x++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kl.fromBufferAttribute(this,e),kl.applyMatrix3(t),this.setXY(e,kl.x,kl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.array)}};var Cs=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var la=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},yx=new ti,no=new I,Ju=new I,bi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);let e=no.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ju.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(Ju)),this.expandByPoint(no.copy(t.center).sub(Ju))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mx=0,oi=new re,Ku=new rn,Xr=new I,Qn=new ti,io=new ti,Ui=new I,Hl=new I,Gl=new I,_e=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wg(t)?la:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Ku.lookAt(t),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Hl.addVectors(this.boundingBox.min,Qn.min),Gl.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Hl),this.boundingBox.expandByPoint(Gl)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];io.setFromBufferAttribute(o),this.morphTargetsRelative?(Hl.addVectors(Qn.min,io.min),Gl.addVectors(Qn.max,io.max),Qn.expandByPoint(Hl),Qn.expandByPoint(Gl)):(Qn.expandByPoint(io.min),Qn.expandByPoint(io.max))}Qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ui.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),Ui.add(Xr)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;let h=new I,p=new I,u=new I,f=new ut,d=new ut,_=new ut,g=new I,m=new I;function y(C,A,N){c[C]=c[A]=c[N]=1,h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),p.sub(h),u.sub(h),d.sub(f),_.sub(f);let G=1/(d.x*_.y-_.x*d.y);isFinite(G)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(G),m.copy(u).multiplyScalar(d.x).addScaledVector(p,-_.x).multiplyScalar(G),o[C].add(g),o[A].add(g),o[N].add(g),l[C].add(m),l[A].add(m),l[N].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let N=M[C],G=N.start,D=N.count;for(let X=G,V=Math.min(t.count,G+D);X<V;X+=3)y(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let v=new I,w=new I,b=new I,x=new I;function S(C){b.fromBufferAttribute(s,C),x.copy(b);let A=o[C];v.copy(A),v.sub(b.multiplyScalar(b.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),w.crossVectors(x,A);let G=w.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,G)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,p=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,d=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[d++]=c[f++]}return new Ge(u,h,p)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xf,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new I,ca=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Fh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.data.array)}},ju=new I,bx=new I,Sx=new ae,Mi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ju.subVectors(n,e).cross(bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ju),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sx.getNormalMatrix(t),s=this.coplanarPoint(ju).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wx=0,Si=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=os,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=Tf,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ha=class extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,so=new I,Yr=new I,$r=new I,Zr=new ut,ro=new ut,Zm=new re,Vl=new I,ao=new I,Wl=new I,Np=new ut,Qu=new ut,Up=new ut,Eo=class extends rn{constructor(t=new ha){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wo(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new ca(n,3,0,!1)),qr.setAttribute("uv",new ca(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Zm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xl(Vl.set(-.5,-.5,0),$r,a,Yr,s,r),Xl(ao.set(.5,-.5,0),$r,a,Yr,s,r),Xl(Wl.set(.5,.5,0),$r,a,Yr,s,r),Np.set(0,0),Qu.set(1,0),Up.set(1,1);let o=t.ray.intersectTriangle(Vl,ao,Wl,!1,so);if(o===null&&(Xl(ao.set(-.5,.5,0),$r,a,Yr,s,r),Qu.set(0,1),o=t.ray.intersectTriangle(Vl,Wl,ao,!1,so),o===null))return;let l=t.ray.origin.distanceTo(so);l<t.near||l>t.far||e.push({distance:l,point:so.clone(),uv:oa.getInterpolation(so,Vl,ao,Wl,Np,Qu,Up,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xl(i,t,e,n,s,r){Zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ro.x=r*Zr.x-s*Zr.y,ro.y=s*Zr.x+r*Zr.y):ro.copy(Zr),i.copy(t),i.x+=ro.x,i.y+=ro.y,i.applyMatrix4(Zm)}var ts=new I,tf=new I,ql=new I,Yl=new I,ua=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tf.copy(t).add(e).multiplyScalar(.5),ql.copy(e).sub(t).normalize(),Yl.copy(this.origin).sub(tf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ql),o=Yl.dot(this.direction),l=-Yl.dot(ql),c=Yl.lengthSq(),h=Math.abs(1-a*a),p,u,f,d;if(h>0)if(p=a*l-o,u=a*o-l,d=r*h,p>=0)if(u>=-d)if(u<=d){let _=1/h;p*=_,u*=_,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-d?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c):u<=d?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(tf).addScaledVector(ql,u),f}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,f=t.z-a.z,d=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,C,A,N,G,D,X,V,et,q,ht;if(v>=w&&v>=b?(C=l,G=p,V=d,ht=m,l>=0?(x=c,S=h,A=u,N=f,D=_,X=g,et=y,q=M):(x=h,S=c,A=f,N=u,D=g,X=_,et=M,q=y)):w>=b?(C=c,G=u,V=_,ht=y,c>=0?(x=h,S=l,A=f,N=p,D=g,X=d,et=M,q=m):(x=l,S=h,A=p,N=f,D=d,X=g,et=m,q=M)):(C=h,G=f,V=g,ht=M,h>=0?(x=l,S=c,A=p,N=u,D=d,X=_,et=m,q=y):(x=c,S=l,A=u,N=p,D=_,X=d,et=y,q=m)),C===0)return null;let K=x/C,O=S/C,Y=1/C,tt=A-K*G,mt=N-O*G,k=D-K*V,ft=X-O*V,_t=et-K*ht,it=q-O*ht,at=_t*ft-it*k,St=tt*it-mt*_t,Jt=k*mt-ft*tt;if(s){if(at<0||St<0||Jt<0)return null}else if((at<0||St<0||Jt<0)&&(at>0||St>0||Jt>0))return null;let At=at+St+Jt;if(At===0)return null;let Pt=Y*(at*G+St*V+Jt*ht);return(At>0?Pt<0:Pt>0)?null:this.at(Pt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fp=new re,or=new ua,$l=new bi,Op=new I,Zl=new I,Jl=new I,Kl=new I,Bp=new I,zp=new I,kp=new I,jl=new ut,Ql=new ut,tc=new ut,ef=new me,ec=new me,Hp=new I,nc=new I,Ht=class extends rn{constructor(t=new _e,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ec.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(ef.fromBufferAttribute(a[c],e),o?ec.addScaledVector(ef,p):ec.addScaledVector(ef.sub(n),p))}n.add(ec)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(r),or.copy(t.ray).recast(t.near),!($l.containsPoint(or.origin)===!1&&(or.intersectSphere($l,Op)===null||or.origin.distanceToSquared(Op)>(t.far-t.near)**2))&&(Fp.copy(r).invert(),or.copy(t.ray).applyMatrix4(Fp),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=M;v<w;v+=3){let b=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=ic(this,m,t,n,c,h,p,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=d,m=_;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=ic(this,a,t,n,c,h,p,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=M;v<w;v+=3){let b=v,x=v+1,S=v+2;s=ic(this,m,t,n,c,h,p,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=d,m=_;g<m;g+=3){let y=g,M=g+1,v=g+2;s=ic(this,a,t,n,c,h,p,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ex(i,t,e,n,s,r,a,o){let l;if(t.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Os,o),l===null)return null;nc.copy(o),nc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nc);return c<e.near||c>e.far?null:{distance:c,point:nc.clone(),object:i}}function ic(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zl),i.getVertexAttribute("position",l,Jl),i.getVertexAttribute("position",c,Kl);let h=Ex(i,t,e,n,Zl,Jl,Kl,Hp);if(h){let p=new I;oa.getBarycoord(Hp,Zl,Jl,Kl,p),s&&(i.getVertexAttribute("uv",o,jl),i.getVertexAttribute("uv",l,Ql),i.getVertexAttribute("uv",c,tc),h.uv=new ut().addScaledVector(jl,p.x).addScaledVector(Ql,p.y).addScaledVector(tc,p.z)),r&&(i.getVertexAttribute("uv1",o,jl),i.getVertexAttribute("uv1",l,Ql),i.getVertexAttribute("uv1",c,tc),h.uv1=new ut().addScaledVector(jl,p.x).addScaledVector(Ql,p.y).addScaledVector(tc,p.z)),a&&(i.getVertexAttribute("normal",o,Bp),i.getVertexAttribute("normal",l,zp),i.getVertexAttribute("normal",c,kp),h.normal=new I().addScaledVector(Bp,p.x).addScaledVector(zp,p.y).addScaledVector(kp,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};oa.getNormal(Zl,Jl,Kl,u.normal),h.face=u,h.barycoord=p}return h}var oo=new me,Gp=new me,Vp=new me,Wp=new me,lo=new me,sc=new I,nf=new bi,Xp=new re,sf=new ua,To=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sc),this.boundingSphere.expandByPoint(sc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nf.copy(this.boundingSphere),nf.applyMatrix4(s),t.ray.intersectsSphere(nf)!==!1&&(Xp.copy(s).invert(),sf.copy(t.ray).applyMatrix4(Xp),!(this.boundingBox!==null&&sf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(lo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,lo),n.x=lo.x,n.y=lo.y,n.z=lo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Gp.fromBufferAttribute(s.attributes.skinIndex,t),Vp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(oo.copy(e),e.set(0,0,0,0)):(oo.set(e.x,e.y,e.z,1),e.set(0,0,0)),oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vp.getComponent(r);if(a!==0){let o=Gp.getComponent(r);Wp.copy(oo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Wp,a)}}return e.isVector4&&(e.w=oo.w),e.applyMatrix4(this.bindMatrixInverse)}},fa=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},da=class extends qn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=tn,h=tn,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qp=new re,Tx=new re,Ao=class i{constructor(t=[],e=[]){this.uuid=Vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Tx;qp.multiplyMatrices(o,e[r]),qp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new da(e,t,t,fi,kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Kt("Skeleton: No bone found with UUID:",r),a=new fa),this.bones.push(a),this.boneInverses.push(new re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ns=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jr=new re,Yp=new re,rc=[],$p=new ti,Ax=new re,co=new Ht,ho=new bi,fr=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ax)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),$p.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union($p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),ho.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),Yp.multiplyMatrices(n,Jr),co.matrixWorld=Yp,co.raycast(t,rc);for(let a=0,o=rc.length;a<o;a++){let l=rc[a];l.instanceId=r,l.object=this,e.push(l)}rc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(s*this.count),s,this.count,nh,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lr=new bi,Rx=new ut(.5,.5),ac=new I,Ps=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],f=r[7],d=r[8],_=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-d,w-y).normalize(),s[1].setComponents(c+a,f+h,m+d,w+y).normalize(),s[2].setComponents(c+o,f+p,m+_,w+M).normalize(),s[3].setComponents(c-o,f-p,m-_,w-M).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,m-g,w-v).normalize();else if(s[4].setComponents(c-l,f-u,m-g,w-v).normalize(),e===li)s[5].setComponents(c+l,f+u,m+g,w+v).normalize();else if(e===na)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=Rx.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ac.x=s.normal.x>0?t.max.x:t.min.x,ac.y=s.normal.y>0?t.max.y:t.min.y,ac.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zp=new re,Cc=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(Zp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var dr=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jp=new re,pf=new ua,oc=new bi,lc=new I,Is=class extends rn{constructor(t=new _e,e=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(s),oc.radius+=r,t.ray.intersectsSphere(oc)===!1)return;Jp.copy(s).invert(),pf.copy(t.ray).applyMatrix4(Jp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let d=u,_=f;d<_;d++){let g=c.getX(d);lc.fromBufferAttribute(p,g),Kp(lc,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let d=u,_=f;d<_;d++)lc.fromBufferAttribute(p,d),Kp(lc,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kp(i,t,e,n,s,r,a){let o=pf.distanceSqToPoint(i);if(o<e){let l=new I;pf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends qn{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_n=class extends qn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends qn{constructor(t,e,n=Ai,s,r,a,o=tn,l=tn,c,h=Bi,p=1){if(h!==Bi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Co=class extends is{constructor(t,e=Ai,n=ls,s,r,a=tn,o=tn,l,c=Bi){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wi=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function d(_,g,m,y,M,v,w,b,x,S,C){let A=v/x,N=w/S,G=v/2,D=w/2,X=b/2,V=x+1,et=S+1,q=0,ht=0,K=new I;for(let O=0;O<et;O++){let Y=O*N-D;for(let tt=0;tt<V;tt++){let mt=tt*A-G;K[_]=mt*y,K[g]=Y*M,K[m]=X,c.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[m]=b>0?1:-1,h.push(K.x,K.y,K.z),p.push(tt/x),p.push(1-O/S),q+=1}}for(let O=0;O<S;O++)for(let Y=0;Y<x;Y++){let tt=u+Y+V*O,mt=u+Y+V*(O+1),k=u+(Y+1)+V*(O+1),ft=u+(Y+1)+V*O;l.push(tt,mt,ft),l.push(mt,k,ft),ht+=6}o.addGroup(f,ht,C),f+=ht,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ss=class i extends _e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,p=Math.PI/2*t,u=e,f=2*p+u,d=n*2+r,_=s+1,g=new I,m=new I;for(let y=0;y<=d;y++){let M=0,v=0,w=0,b=0;if(y<=n){let C=y/n,A=C*Math.PI/2;v=-h-t*Math.cos(A),w=t*Math.sin(A),b=-t*Math.cos(A),M=C*p}else if(y<=n+r){let C=(y-n)/r;v=-h+C*e,w=t,b=0,M=p+C*u}else{let C=(y-n-r)/n,A=C*Math.PI/2;v=h+t*Math.sin(A),w=t*Math.cos(A),b=t*Math.sin(A),M=p+u+C*p}let x=Math.max(0,Math.min(1,M/f)),S=0;y===0?S=-.5/s:y===d&&(S=.5/s);for(let C=0;C<=s;C++){let A=C/s,N=A*Math.PI*2,G=Math.sin(N),D=Math.cos(N);m.x=-w*D,m.y=v,m.z=w*G,o.push(m.x,m.y,m.z),g.set(-w*D,b,w*G),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,x)}if(y>0){let C=(y-1)*_;for(let A=0;A<s;A++){let N=C+A,G=C+A+1,D=y*_+A,X=y*_+A+1;a.push(N,G,D),a.push(G,X,D)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pr=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let f=n+p/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ve=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],f=[],d=0,_=[],g=n/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function y(){let v=new I,w=new I,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,N=A*(e-t)+t;for(let G=0;G<=s;G++){let D=G/s,X=D*l+o,V=Math.sin(X),et=Math.cos(X);w.x=N*V,w.y=-A*n+g,w.z=N*et,p.push(w.x,w.y,w.z),v.set(V,x,et).normalize(),u.push(v.x,v.y,v.z),f.push(D,1-A),C.push(d++)}_.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=_[C][S],N=_[C+1][S],G=_[C+1][S+1],D=_[C][S+1];(t>0||C!==0)&&(h.push(A,N,D),b+=3),(e>0||C!==r-1)&&(h.push(N,G,D),b+=3)}c.addGroup(m,b,0),m+=b}function M(v){let w=d,b=new ut,x=new I,S=0,C=v===!0?t:e,A=v===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),d++;let N=d;for(let G=0;G<=s;G++){let X=G/s*l+o,V=Math.cos(X),et=Math.sin(X);x.x=C*et,x.y=g*A,x.z=C*V,p.push(x.x,x.y,x.z),u.push(0,A,0),b.x=V*.5+.5,b.y=et*.5*A+.5,f.push(b.x,b.y),d++}for(let G=0;G<s;G++){let D=w+G,X=N+G;v===!0?h.push(X,X+1,D):h.push(X+1,X,D),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cn=class i extends Ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pc=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new I,v=new I,w=new I;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],w),l(M,v,w,y)}function l(y,M,v,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let C=y.clone().lerp(v,S/b),A=M.clone().lerp(v,S/b),N=b-S;for(let G=0;G<=N;G++)G===0&&S===b?x[S][G]=C:x[S][G]=C.clone().lerp(A,G/N)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let A=Math.floor(C/2);C%2===0?(u(x[S][A+1]),u(x[S+1][A]),u(x[S][A])):(u(x[S][A+1]),u(x[S+1][A+1]),u(x[S+1][A]))}}function c(y){let M=new I;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new I;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(v,1-w)}d(),p()}function p(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],w=a[y+4],b=Math.max(M,v,w),x=Math.min(M,v,w);b>.9&&x<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function d(){let y=new I,M=new I,v=new I,w=new I,b=new ut,x=new ut,S=new ut;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(y).add(M).add(v).divideScalar(3);let N=g(w);_(b,A+0,y,N),_(x,A+2,M,N),_(S,A+4,v,N)}}function _(y,M,v,w){w<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new re;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*p+this.aX,c=u*p+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ic=class extends pa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jp=new I,Qp=new I,rf=new Jf,af=new Jf,of=new Jf,ki=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qp.subVectors(s[0],s[1]).add(s[0]),c=Qp);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),rf.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,d,_,g),af.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,d,_,g),of.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,d,_,g)}else this.curveType==="catmullrom"&&(rf.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),af.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),of.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(rf.calc(l),af.calc(l),of.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tm(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cx(i,t){let e=1-i;return e*e*t}function Px(i,t){return 2*(1-i)*i*t}function Ix(i,t){return i*i*t}function mo(i,t,e,n){return Cx(i,t)+Px(i,e)+Ix(i,n)}function Lx(i,t){let e=1-i;return e*e*e*t}function Dx(i,t){let e=1-i;return 3*e*e*i*t}function Nx(i,t){return 3*(1-i)*i*i*t}function Ux(i,t){return i*i*i*t}function go(i,t,e,n,s){return Lx(i,t)+Dx(i,e)+Nx(i,n)+Ux(i,s)}var Io=class extends ei{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(go(t,s.x,r.x,a.x,o.x),go(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends ei{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(go(t,s.x,r.x,a.x,o.x),go(t,s.y,r.y,a.y,o.y),go(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends ei{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends ei{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends ei{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mo(t,s.x,r.x,a.x),mo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends ei{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mo(t,s.x,r.x,a.x),mo(t,s.y,r.y,a.y),mo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(tm(o,l.x,c.x,h.x,p.x),tm(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Nc=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:ki,CubicBezierCurve:Io,CubicBezierCurve3:Lc,EllipseCurve:pa,LineCurve:Lo,LineCurve3:Dc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:No,SplineCurve:Uo}),Uc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ls=class extends Uc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lo(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Do(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Io(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new pa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ei=class extends Ls{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ls().fromJSON(s))}return this}};function Fx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hx(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let u=e;u<s;u+=e){let f=i[u],d=i[u+1];f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>p&&(p=d)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Fo(r,a,e,o,l,c,0),a}function Jm(i,t,e,n,s){let r;if(s===jx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=em(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=em(a/n|0,i[a],i[a+1],r);return r&&ma(r,r.next)&&(Bo(r),r=r.next),r}function mr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ma(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bx(i,n,s,r):Ox(i)){t.push(l.i,i.i,c.i),Bo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zx(mr(i),t),Fo(i,t,e,n,s,r,2)):a===2&&kx(i,t,e,n,s,r):Fo(mr(i),t,e,n,s,r,1);break}}}function Ox(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=p&&d.y<=f&&uo(s,o,r,l,a,c,d.x,d.y)&&Qe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Bx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,u=a.y,f=Math.min(o,l,c),d=Math.min(h,p,u),_=Math.max(o,l,c),g=Math.max(h,p,u),m=mf(f,d,t,e,n),y=mf(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==a&&uo(o,h,l,p,c,u,M.x,M.y)&&Qe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==a&&uo(o,h,l,p,c,u,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==a&&uo(o,h,l,p,c,u,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==a&&uo(o,h,l,p,c,u,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ma(n,s)&&jm(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),Bo(e),Bo(e.next),e=i=s),e=e.next}while(e!==i);return mr(e)}function kx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zx(a,o)){let l=Qm(a,o);a=mr(a,a.next),l=mr(l,l.next),Fo(a,t,e,n,s,r,0),Fo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hx(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($x(c))}s.sort(Gx);for(let r=0;r<s.length;r++)e=Vx(s[r],e);return e}function Gx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vx(i,t){let e=Wx(i,t);if(!e)return t;let n=Qm(e,i);return mr(n,n.next),mr(e,e.next)}function Wx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ma(i,e))return e;do{if(ma(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Km(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&Xx(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function Xx(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function qx(i,t,e,n){let s=i;do s.z===0&&(s.z=mf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yx(s)}function Yx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function mf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $x(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Km(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function uo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Km(i,t,e,n,s,r,a,o)}function Zx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jx(i,t)&&(Oo(i,t)&&Oo(t,i)&&Kx(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||ma(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ma(i,t){return i.x===t.x&&i.y===t.y}function jm(i,t,e,n){let s=hc(Qe(i,t,e)),r=hc(Qe(i,t,n)),a=hc(Qe(e,n,i)),o=hc(Qe(e,n,t));return!!(s!==r&&a!==o||s===0&&cc(i,e,t)||r===0&&cc(i,n,t)||a===0&&cc(e,i,n)||o===0&&cc(e,t,n))}function cc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hc(i){return i>0?1:i<0?-1:0}function Jx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function Kx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qm(i,t){let e=gf(i.i,i.x,i.y),n=gf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function em(i,t,e,n){let s=gf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xf=class{static triangulate(t,e,n=2){return Fx(t,e,n)}},cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nm(t),im(n,t);let a=t.length;e.forEach(nm);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,im(n,e[l]);let o=xf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function im(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hi=class i extends _e{constructor(t=new Ei([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Qx,M,v=!1,w,b,x,S;if(m){M=m.getSpacedPoints(h),v=!0,u=!1;let ct=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ct),b=new I,x=new I,S=new I}u||(g=0,f=0,d=0,_=0);let C=o.extractPoints(c),A=C.shape,N=C.holes;!cr.isClockWise(A)&&(A=A.reverse());for(let ct=0,wt=N.length;ct<wt;ct++){let Mt=N[ct];cr.isClockWise(Mt)&&(N[ct]=Mt.reverse())}function D(ct){let Mt=10000000000000001e-36,Lt=ct[0];for(let yt=1;yt<=ct.length;yt++){let Yt=yt%ct.length,Ft=ct[Yt],jt=Ft.x-Lt.x,ie=Ft.y-Lt.y,ge=jt*jt+ie*ie,U=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Lt.x),Math.abs(Lt.y)),Xe=Mt*U*U;if(ge<=Xe){ct.splice(Yt,1),yt--;continue}Lt=Ft}}D(A),N.forEach(D);let X=N.length,V=A;for(let ct=0;ct<X;ct++){let wt=N[ct];A=A.concat(wt)}function et(ct,wt,Mt){return wt||Qt("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(wt,Mt)}let q=A.length;function ht(ct,wt,Mt){let Lt,yt,Yt,Ft=ct.x-wt.x,jt=ct.y-wt.y,ie=Mt.x-ct.x,ge=Mt.y-ct.y,U=Ft*Ft+jt*jt,Xe=Ft*ge-jt*ie;if(Math.abs(Xe)>Number.EPSILON){let oe=Math.sqrt(U),Ee=Math.sqrt(ie*ie+ge*ge),Et=wt.x-jt/oe,Re=wt.y+Ft/oe,Bt=Mt.x-ge/Ee,Wt=Mt.y+ie/Ee,R=((Bt-Et)*ge-(Wt-Re)*ie)/(Ft*ge-jt*ie);Lt=Et+Ft*R-ct.x,yt=Re+jt*R-ct.y;let E=Lt*Lt+yt*yt;if(E<=2)return new ut(Lt,yt);Yt=Math.sqrt(E/2)}else{let oe=!1;Ft>Number.EPSILON?ie>Number.EPSILON&&(oe=!0):Ft<-Number.EPSILON?ie<-Number.EPSILON&&(oe=!0):Math.sign(jt)===Math.sign(ge)&&(oe=!0),oe?(Lt=-jt,yt=Ft,Yt=Math.sqrt(U)):(Lt=Ft,yt=jt,Yt=Math.sqrt(U/2))}return new ut(Lt/Yt,yt/Yt)}let K=[];for(let ct=0,wt=V.length,Mt=wt-1,Lt=ct+1;ct<wt;ct++,Mt++,Lt++)Mt===wt&&(Mt=0),Lt===wt&&(Lt=0),K[ct]=ht(V[ct],V[Mt],V[Lt]);let O=[],Y,tt=K.concat();for(let ct=0,wt=X;ct<wt;ct++){let Mt=N[ct];Y=[];for(let Lt=0,yt=Mt.length,Yt=yt-1,Ft=Lt+1;Lt<yt;Lt++,Yt++,Ft++)Yt===yt&&(Yt=0),Ft===yt&&(Ft=0),Y[Lt]=ht(Mt[Lt],Mt[Yt],Mt[Ft]);O.push(Y),tt=tt.concat(Y)}let mt;if(g===0)mt=cr.triangulateShape(V,N);else{let ct=[],wt=[];for(let Mt=0;Mt<g;Mt++){let Lt=Mt/g,yt=f*Math.cos(Lt*Math.PI/2),Yt=d*Math.sin(Lt*Math.PI/2)+_;for(let Ft=0,jt=V.length;Ft<jt;Ft++){let ie=et(V[Ft],K[Ft],Yt);St(ie.x,ie.y,-yt),Lt===0&&ct.push(ie)}for(let Ft=0,jt=X;Ft<jt;Ft++){let ie=N[Ft];Y=O[Ft];let ge=[];for(let U=0,Xe=ie.length;U<Xe;U++){let oe=et(ie[U],Y[U],Yt);St(oe.x,oe.y,-yt),Lt===0&&ge.push(oe)}Lt===0&&wt.push(ge)}}mt=cr.triangulateShape(ct,wt)}let k=mt.length,ft=d+_;for(let ct=0;ct<q;ct++){let wt=u?et(A[ct],tt[ct],ft):A[ct];v?(x.copy(w.normals[0]).multiplyScalar(wt.x),b.copy(w.binormals[0]).multiplyScalar(wt.y),S.copy(M[0]).add(x).add(b),St(S.x,S.y,S.z)):St(wt.x,wt.y,0)}for(let ct=1;ct<=h;ct++)for(let wt=0;wt<q;wt++){let Mt=u?et(A[wt],tt[wt],ft):A[wt];v?(x.copy(w.normals[ct]).multiplyScalar(Mt.x),b.copy(w.binormals[ct]).multiplyScalar(Mt.y),S.copy(M[ct]).add(x).add(b),St(S.x,S.y,S.z)):St(Mt.x,Mt.y,p/h*ct)}for(let ct=g-1;ct>=0;ct--){let wt=ct/g,Mt=f*Math.cos(wt*Math.PI/2),Lt=d*Math.sin(wt*Math.PI/2)+_;for(let yt=0,Yt=V.length;yt<Yt;yt++){let Ft=et(V[yt],K[yt],Lt);St(Ft.x,Ft.y,p+Mt)}for(let yt=0,Yt=N.length;yt<Yt;yt++){let Ft=N[yt];Y=O[yt];for(let jt=0,ie=Ft.length;jt<ie;jt++){let ge=et(Ft[jt],Y[jt],Lt);v?St(ge.x,ge.y+M[h-1].y,M[h-1].x+Mt):St(ge.x,ge.y,p+Mt)}}}_t(),it();function _t(){let ct=s.length/3;if(u){let wt=0,Mt=q*wt;for(let Lt=0;Lt<k;Lt++){let yt=mt[Lt];Jt(yt[2]+Mt,yt[1]+Mt,yt[0]+Mt)}wt=h+g*2,Mt=q*wt;for(let Lt=0;Lt<k;Lt++){let yt=mt[Lt];Jt(yt[0]+Mt,yt[1]+Mt,yt[2]+Mt)}}else{for(let wt=0;wt<k;wt++){let Mt=mt[wt];Jt(Mt[2],Mt[1],Mt[0])}for(let wt=0;wt<k;wt++){let Mt=mt[wt];Jt(Mt[0]+q*h,Mt[1]+q*h,Mt[2]+q*h)}}n.addGroup(ct,s.length/3-ct,0)}function it(){let ct=s.length/3,wt=0;at(V,wt),wt+=V.length;for(let Mt=0,Lt=N.length;Mt<Lt;Mt++){let yt=N[Mt];at(yt,wt),wt+=yt.length}n.addGroup(ct,s.length/3-ct,1)}function at(ct,wt){let Mt=ct.length;for(;--Mt>=0;){let Lt=Mt,yt=Mt-1;yt<0&&(yt=ct.length-1);for(let Yt=0,Ft=h+g*2;Yt<Ft;Yt++){let jt=q*Yt,ie=q*(Yt+1),ge=wt+Lt+jt,U=wt+yt+jt,Xe=wt+yt+ie,oe=wt+Lt+ie;At(ge,U,Xe,oe)}}}function St(ct,wt,Mt){l.push(ct),l.push(wt),l.push(Mt)}function Jt(ct,wt,Mt){Pt(ct),Pt(wt),Pt(Mt);let Lt=s.length/3,yt=y.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);ne(yt[0]),ne(yt[1]),ne(yt[2])}function At(ct,wt,Mt,Lt){Pt(ct),Pt(wt),Pt(Lt),Pt(wt),Pt(Mt),Pt(Lt);let yt=s.length/3,Yt=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);ne(Yt[0]),ne(Yt[1]),ne(Yt[3]),ne(Yt[1]),ne(Yt[2]),ne(Yt[3])}function Pt(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function ne(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nc[s.type]().fromJSON(s)),new i(n,t.options)}},Qx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],u=t[s*3],f=t[s*3+1],d=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-p),new ut(u,1-d),new ut(_,1-m)]:[new ut(o,1-l),new ut(h,1-p),new ut(f,1-d),new ut(g,1-m)]}};function tv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gr=class i extends Pc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},xr=class i extends _e{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new I,u=new ut,f=new I,d=new I,_=new I,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(d)}for(let y=0;y<=e;y++){let M=n+y*h*s,v=Math.sin(M),w=Math.cos(M);for(let b=0;b<=t.length-1;b++){p.x=t[b].x*v,p.y=t[b].y,p.z=t[b].x*w,a.push(p.x,p.y,p.z),u.x=y/e,u.y=b/(t.length-1),o.push(u.x,u.y);let x=l[3*b+0]*v,S=l[3*b+1],C=l[3*b+0]*w;c.push(x,S,C)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,w=v,b=v+t.length,x=v+t.length+1,S=v+1;r.push(w,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,f=[],d=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let M=0;M<c;M++){let v=M*p-r;d.push(v,-y,0),_.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),w=y+1+c*(m+1),b=y+1+c*m;f.push(M,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ne=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new I,u=new I,f=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,v=a+M*o,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=s+C*r;p.x=-b*Math.cos(A),p.y=w,p.z=b*Math.sin(A),d.push(p.x,p.y,p.z),u.copy(p).normalize(),_.push(u.x,u.y,u.z),g.push(C+x,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=h[m][y+1],v=h[m][y],w=h[m+1][y],b=h[m+1][y+1];(m!==0||a>0)&&f.push(M,v,b),(m!==n-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new I,f=new I,d=new I;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(f,u).normalize(),h.push(d.x,d.y,d.z),p.push(m/s),p.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var rs=class i extends _e{constructor(t=new No(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ut,h=new I,p=[],u=[],f=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),y(),m()}function g(M){h=t.getPointAt(M/e,h);let v=a.normals[M],w=a.binormals[M];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,S=Math.sin(x),C=-Math.cos(x);l.x=C*v.x+S*w.x,l.y=C*v.y+S*w.y,l.z=C*v.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),x=(s+1)*M+v,S=(s+1)*(M-1)+v;d.push(w,b,S),d.push(b,x,S)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sm(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=wr(i[e]);for(let s in n)t[s]=n[s]}return t}function sm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ev(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Er={clone:wr,merge:Hn},nv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nv,this.fragmentShader=iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=ev(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fc=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends We{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var hi=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oc=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bc=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ff:r=t,o=2*e-n;break;case df:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ff:a=t,l=2*n-e;break;case df:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),_=d*d,g=_*d,m=-u*g+2*u*_-u*d,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*d+1,M=(-1-f)*g+(1.5+f)*_+.5*d,v=f*g-f*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[c+w]+M*a[l+w]+v*a[p+w];return r}},kc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Hc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gc=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(n-e)/(s-e),_=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*d;return r}let u=o*2,f=t-1;for(let d=0;d!==o;++d){let _=a[c+d],g=a[l+d],m=f*u+d*2,y=p[m],M=p[m+1],v=t*u+d*2,w=h[v],b=h[v+1],x=rv(n,e,y,w,s);r[d]=t0(x,_,M,b,g)}return r}};function t0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=t0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=sv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uc(t.settings)&&(n.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case Ec:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break;case hf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return hf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uc(this.settings)&&(rm(this.settings.inTangents,t),rm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uc(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,f=p+n;for(let d=0;d!==n;++d){let _=e[p+d];if(_!==e[u+d]||_!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function am(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ec;var Ns=class extends ni{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=xo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Vc.prototype.ValueTypeName="color";var Wc=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Wc.prototype.ValueTypeName="number";var Xc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},ko=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ni{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=xo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};qc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],d=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},e0=new Yc,$c=class{constructor(t){this.manager=t!==void 0?t:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vr=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lf=new re,om=new I,lm=new I,Ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;om.setFromMatrixPosition(t.matrixWorld),e.position.copy(om),lm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===na||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=new I,dc=new In,Fi=new I,Go=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fc,dc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fc,dc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new I,cm=new ut,hm=new ut,Rn=class extends Go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,cm,hm),e.subVectors(hm,cm)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vf=class extends Ho{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Vo=class extends ga{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_r=class extends Go{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_f=class extends Ho{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var jr=-90,Qr=1,xa=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(jr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(jr,Qr,t,e);r.layers=this.layers,this.add(r);let a=new Rn(jr,Qr,t,e);a.layers=this.layers,this.add(a);let o=new Rn(jr,Qr,t,e);o.layers=this.layers,this.add(o);let l=new Rn(jr,Qr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(jr,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Zc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=av.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function av(){this._document.hidden===!1&&this.reset()}var jf="\\[\\]\\.:\\/",ov=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",lv="[^"+jf.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",Qf),hv=/(WCOD+)?/.source.replace("WCOD",lv),uv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),fv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),dv=new RegExp("^"+cv+hv+uv+fv+"$"),pv=["material","materials","bones","map"],pc=["__proto__","constructor","prototype"],yf=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(t){let e=dv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pc.includes(n)||pc.includes(e.objectIndex)||pc.includes(s)||pc.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=yf;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mS=new Float32Array(1);var rd=class rd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};rd.prototype.isMatrix2=!0;var Mf=rd;function td(i,t,e,n){let s=mv(n);switch(e){case kf:return i*t;case nh:return i*t/s.components*s.byteLength;case ih:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case sh:return i*t*2/s.components*s.byteLength;case Hf:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case rh:return i*t*4/s.components*s.byteLength;case Yo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:case ch:return Math.max(i,16)*Math.max(t,8)/4;case ah:case lh:return Math.max(i,8)*Math.max(t,8)/2;case hh:case uh:case dh:case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fh:case Ko:case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Ih:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dh:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mv(i){switch(i){case Zn:case Ff:return{byteLength:1,components:1};case _a:case Of:case bn:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Ai:case Qc:case kn:return{byteLength:4,components:1};case Bf:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function S0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yv(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,p),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let _=u[f],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){let g=u[d];i.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Uv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,f1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,v1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,_1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,P1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,h_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,A_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,R_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,C_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,U_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,z_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,H_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,X_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fe={alphahash_fragment:Mv,alphahash_pars_fragment:bv,alphamap_fragment:Sv,alphamap_pars_fragment:wv,alphatest_fragment:Ev,alphatest_pars_fragment:Tv,aomap_fragment:Av,aomap_pars_fragment:Rv,batching_pars_vertex:Cv,batching_vertex:Pv,begin_vertex:Iv,beginnormal_vertex:Lv,bsdfs:Dv,iridescence_fragment:Nv,bumpmap_pars_fragment:Uv,clipping_planes_fragment:Fv,clipping_planes_pars_fragment:Ov,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:zv,color_fragment:kv,color_pars_fragment:Hv,color_pars_vertex:Gv,color_vertex:Vv,common:Wv,defaultnormal_vertex:Xv,displacementmap_pars_vertex:qv,displacementmap_vertex:Yv,emissivemap_fragment:$v,emissivemap_pars_fragment:Zv,colorspace_fragment:Jv,colorspace_pars_fragment:Kv,envmap_fragment:jv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:t1,envmap_pars_vertex:e1,envmap_physical_pars_fragment:f1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:a1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:d1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:x1,lights_physical_pars_fragment:v1,lights_fragment_begin:_1,lights_fragment_maps:y1,lights_fragment_end:M1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:T1,map_fragment:A1,map_pars_fragment:R1,map_particle_fragment:C1,map_particle_pars_fragment:P1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:L1,morphinstance_vertex:D1,morphcolor_vertex:N1,morphnormal_vertex:U1,morphtarget_pars_vertex:F1,morphtarget_vertex:O1,normal_fragment_begin:B1,normal_fragment_maps:z1,normal_pars_fragment:k1,normal_pars_vertex:H1,normal_vertex:G1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:Y1,opaque_fragment:$1,packing:Z1,premultiplied_alpha_fragment:J1,project_vertex:K1,dithering_fragment:j1,dithering_pars_fragment:Q1,roughnessmap_fragment:t_,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:i_,shadowmap_vertex:s_,shadowmask_pars_fragment:r_,skinbase_vertex:a_,skinning_pars_vertex:o_,skinning_vertex:l_,skinnormal_vertex:c_,specularmap_fragment:h_,specularmap_pars_fragment:u_,tonemapping_fragment:f_,tonemapping_pars_fragment:d_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:g_,uv_pars_vertex:x_,uv_vertex:v_,worldpos_vertex:__,background_vert:y_,background_frag:M_,backgroundCube_vert:b_,backgroundCube_frag:S_,cube_vert:w_,cube_frag:E_,depth_vert:T_,depth_frag:A_,distance_vert:R_,distance_frag:C_,equirect_vert:P_,equirect_frag:I_,linedashed_vert:L_,linedashed_frag:D_,meshbasic_vert:N_,meshbasic_frag:U_,meshlambert_vert:F_,meshlambert_frag:O_,meshmatcap_vert:B_,meshmatcap_frag:z_,meshnormal_vert:k_,meshnormal_frag:H_,meshphong_vert:G_,meshphong_frag:V_,meshphysical_vert:W_,meshphysical_frag:X_,meshtoon_vert:q_,meshtoon_frag:Y_,points_vert:$_,points_frag:Z_,shadow_vert:J_,shadow_frag:K_,sprite_vert:j_,sprite_frag:Q_},sl=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new wi(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:as});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===br&&(e.minFilter=Xn),new xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xa(1,10,null),this._boxMesh=new Ht(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ls||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kh(i,t,e){return new sl(i,{minFilter:br,generateMipmaps:t,type:bn,colorSpace:hr,depthBuffer:e})}function Ma(i,t,e){return new Le({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Mn,blending:as,depthTest:!1,depthWrite:!1})}function n0(i){return Ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function i0(i){return Ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ty=256,s0=256,ey=512,ld=class{constructor(t){this._cubeMapGenerator=new zh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tl(6/r),16),ty),o=Math.min(2*a,s0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kh(a,!1,!1),n.texture.minFilter=Xn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ny());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ls||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tl(s),s0),ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ny(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Nt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Xi={basic:{uniforms:Hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Hn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Hn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Hn([Nt.points,Nt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Hn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Hn([Nt.common,Nt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Hn([Nt.sprite,Nt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Hn([Nt.common,Nt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Hn([Nt.lights,Nt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Xi.physical={uniforms:Hn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Oh={r:0,b:0,g:0},iy=new re,w0=new ae;w0.set(-1,0,0,0,1,0,0,0,1);function sy(i,t,e,n,s,r){let a=new It(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,f=new WeakMap,d=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ls||x===Bs||x===Xo||x===qo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new ld(i)),x.renderTarget=d.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let b=!1,x=_(w);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ht(new wi(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:wr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(w0),c.material.toneMapped=ve.getTransfer(x.colorSpace)!==Ie,(h!==x||p!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ht(new yn(2,2),new Le({name:"BackgroundMaterial",uniforms:wr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Oh,Kf(i)),e.buffers.color.setClear(Oh.r,Oh.g,Oh.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:m,addToRenderList:y,dispose:v}}function ry(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,G,D,X,V){let et=!1,q=p(N,X,D,G);r!==q&&(r=q,c(r.object)),et=f(N,X,D,V),et&&d(N,X,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,v(N,G,D,X),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,G,D,X){let V=X.wireframe===!0,et=n[G.id];et===void 0&&(et={},n[G.id]=et);let q=N.isInstancedMesh===!0?N.id:0,ht=et[q];ht===void 0&&(ht={},et[q]=ht);let K=ht[D.id];K===void 0&&(K={},ht[D.id]=K);let O=K[V];return O===void 0&&(O=u(l()),K[V]=O),O}function u(N){let G=[],D=[],X=[];for(let V=0;V<e;V++)G[V]=0,D[V]=0,X[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:X,object:N,attributes:{},index:null}}function f(N,G,D,X){let V=r.attributes,et=G.attributes,q=0,ht=D.getAttributes();for(let K in ht)if(ht[K].location>=0){let Y=V[K],tt=et[K];if(tt===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),Y===void 0||Y.attribute!==tt||tt&&Y.data!==tt.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function d(N,G,D,X){let V={},et=G.attributes,q=0,ht=D.getAttributes();for(let K in ht)if(ht[K].location>=0){let Y=et[K];Y===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor));let tt={};tt.attribute=Y,Y&&Y.data&&(tt.data=Y.data),V[K]=tt,q++}r.attributes=V,r.attributesNum=q,r.index=X}function _(){let N=r.newAttributes;for(let G=0,D=N.length;G<D;G++)N[G]=0}function g(N){m(N,0)}function m(N,G){let D=r.newAttributes,X=r.enabledAttributes,V=r.attributeDivisors;D[N]=1,X[N]===0&&(i.enableVertexAttribArray(N),X[N]=1),V[N]!==G&&(i.vertexAttribDivisor(N,G),V[N]=G)}function y(){let N=r.newAttributes,G=r.enabledAttributes;for(let D=0,X=G.length;D<X;D++)G[D]!==N[D]&&(i.disableVertexAttribArray(D),G[D]=0)}function M(N,G,D,X,V,et,q){q===!0?i.vertexAttribIPointer(N,G,D,V,et):i.vertexAttribPointer(N,G,D,X,V,et)}function v(N,G,D,X){_();let V=X.attributes,et=D.getAttributes(),q=G.defaultAttributeValues;for(let ht in et){let K=et[ht];if(K.location>=0){let O=V[ht];if(O===void 0&&(ht==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),ht==="instanceColor"&&N.instanceColor&&(O=N.instanceColor)),O!==void 0){let Y=O.normalized,tt=O.itemSize,mt=t.get(O);if(mt===void 0)continue;let k=mt.buffer,ft=mt.type,_t=mt.bytesPerElement,it=ft===i.INT||ft===i.UNSIGNED_INT||O.gpuType===Qc;if(O.isInterleavedBufferAttribute){let at=O.data,St=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Jt=O.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let At=0;At<K.locationSize;At++)m(K.location+At,at.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let At=0;At<K.locationSize;At++)g(K.location+At);i.bindBuffer(i.ARRAY_BUFFER,k);for(let At=0;At<K.locationSize;At++)M(K.location+At,tt/K.locationSize,ft,Y,St*_t,(Jt+tt/K.locationSize*At)*_t,it)}else{if(O.isInstancedBufferAttribute){for(let at=0;at<K.locationSize;at++)m(K.location+at,O.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let at=0;at<K.locationSize;at++)g(K.location+at);i.bindBuffer(i.ARRAY_BUFFER,k);for(let at=0;at<K.locationSize;at++)M(K.location+at,tt/K.locationSize,ft,Y,tt*_t,tt/K.locationSize*at*_t,it)}}else if(q!==void 0){let Y=q[ht];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(K.location,Y);break;case 3:i.vertexAttrib3fv(K.location,Y);break;case 4:i.vertexAttrib4fv(K.location,Y);break;default:i.vertexAttrib1fv(K.location,Y)}}}}y()}function w(){C();for(let N in n){let G=n[N];for(let D in G){let X=G[D];for(let V in X){let et=X[V];for(let q in et)h(et[q].object),delete et[q];delete X[V]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let D in G){let X=G[D];for(let V in X){let et=X[V];for(let q in et)h(et[q].object),delete et[q];delete X[V]}}delete n[N.id]}function x(N){for(let G in n){let D=n[G];for(let X in D){let V=D[X];if(V[N.id]===void 0)continue;let et=V[N.id];for(let q in et)h(et[q].object),delete et[q];delete V[N.id]}}}function S(N){for(let G in n){let D=n[G],X=N.isInstancedMesh===!0?N.id:0,V=D[X];if(V!==void 0){for(let et in V){let q=V[et];for(let ht in q)h(q[ht].object),delete q[ht];delete V[et]}delete D[X],Object.keys(D).length===0&&delete n[G]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function ay(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function oy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==fi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==kn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:b}}function ly(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mi,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,f){let d=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,M=y*4,v=m.clippingState||null;l.value=v,v=h(d,u,M,f);for(let w=0;w!==M;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,f,d){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=l.value,d!==!0||g===null){let m=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(p[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var r0=256,cy=3,hy=20,E0=256,T0=16,uy=3,fy=new I,dy=new It,Hh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=fy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(dy));let g=new xa(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(r0,tl(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Bs?this._setSize(t.image.length===0?r0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kh(t,!1,!1),n=Math.log2(t)-cy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=py(),this._integrationMaterial=my());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/T0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-uy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(E0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function py(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function my(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gy(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function xy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xo||f===qo)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new sl(d.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Xo||f===qo,_=f===ls||f===Bs;if(d||_){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Hh(i)),g=d?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return d&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Hh(i)),g=d?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Xo?u.mapping=ls:f===qo&&(u.mapping=Bs),u}function l(u){let f=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&f++;return f===d}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function vy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function _y(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function p(d){let _=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,M=g.count>=65535?la:Cs,v=new M(Math.ceil(y/3)*6,1),w=v.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,C=0;S<y;S+=3){let A=x[S+0],N=x[S+1],G=x[S+2];w[C++]=A,w[C++]=N,w[C++]=N,w[C++]=G,w[C++]=G,w[C++]=A}}else{m=g.version;for(let x=0,S=0;x<y;x+=3){let C=x+0,A=x+1,N=x+2;w[S++]=C,w[S++]=A,w[S++]=A,w[S++]=N,w[S++]=N,w[S++]=C}}v.version=m;let b=r.get(d);b&&t.remove(b),r.set(d,v)}function u(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&p(d)}else p(d);return r.get(d)}function f(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function yy(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),e.update(u,n,f))}function h(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function My(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function by(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),d===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*p),x=new Mo(b,v,w,p);x.type=kn,x.needsUpdate=!0;let S=M*4;for(let A=0;A<p;A++){let N=g[A],G=m[A],D=y[A],X=v*w*4*A;for(let V=0;V<N.count;V++){let et=V*S;f===!0&&(s.fromBufferAttribute(N,V),b[X+et+0]=s.x,b[X+et+1]=s.y,b[X+et+2]=s.z,b[X+et+3]=0),d===!0&&(s.fromBufferAttribute(G,V),b[X+et+4]=s.x,b[X+et+5]=s.y,b[X+et+6]=s.z,b[X+et+7]=0),_===!0&&(s.fromBufferAttribute(D,V),b[X+et+8]=s.x,b[X+et+9]=s.y,b[X+et+10]=s.z,b[X+et+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:x,size:new ut(v,w)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sy(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var wy={[Af]:"LINEAR_TONE_MAPPING",[Rf]:"REINHARD_TONE_MAPPING",[Cf]:"CINEON_TONE_MAPPING",[Pf]:"ACES_FILMIC_TONE_MAPPING",[Lf]:"AGX_TONE_MAPPING",[Df]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function Ey(i,t,e,n,s,r){let a=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let p=new Fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,p),f=new _r(-1,1,1,-1,0,1),d=null,_=null,g=!1,m,y=null,M=[],v=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let C=M[S];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new en(x,S,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new en(x,S,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new is(x,S),r===!0&&(c.format=Gi,c.type=Sr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){let N=M[A];N.setSize&&N.setSize(x,S),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,x){if(g||b.toneMapping===ui&&M.length===0)return!1;if(y=x,x!==null){let S=x.width,C=x.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let C=a,A=o;for(let N=0;N<M.length;N++){let G=M[N];G.enabled!==!1&&(G.render(b,A,C,S),G.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(d!==b.outputColorSpace||_!==b.toneMapping){d=b.outputColorSpace,_=b.toneMapping,p.defines={},ve.getTransfer(d)===Ie&&(p.defines.SRGB_TRANSFER="");let N=wy[_];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var A0=new qn,R0=new is(1,1),C0=new Co(1),P0=new Mo,I0=new Rc,L0=new Ro,a0=[],o0=[],l0=new Float32Array(16),c0=new Float32Array(9),h0=new Float32Array(4);function ba(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=a0[s];if(r===void 0&&(r=new Float32Array(s),a0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vh(i,t){let e=o0[t];e===void 0&&(e=new Int32Array(t),o0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function Py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,n))return;h0.set(n),i.uniformMatrix2fv(this.addr,!1,h0),wn(e,n)}}function Iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,n))return;c0.set(n),i.uniformMatrix3fv(this.addr,!1,c0),wn(e,n)}}function Ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,n))return;l0.set(n),i.uniformMatrix4fv(this.addr,!1,l0),wn(e,n)}}function Dy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function Oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function Wh(i){return i.version===0&&(i.compareFunction=Wf,i.needsUpdate=!0),i}function Hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wh(R0):r=A0,e.setTexture2D(t||r,s)}function Gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||I0,s)}function Vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wh(C0):r=L0,e.setTextureCube(t||r,s)}function Wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||P0,s)}function Xy(i){switch(i){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}function qy(i,t){i.uniform1fv(this.addr,t)}function Yy(i,t){let e=ba(t,this.size,2);i.uniform2fv(this.addr,e)}function $y(i,t){let e=ba(t,this.size,3);i.uniform3fv(this.addr,e)}function Zy(i,t){let e=ba(t,this.size,4);i.uniform4fv(this.addr,e)}function Jy(i,t){let e=ba(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ky(i,t){let e=ba(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jy(i,t){let e=ba(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qy(i,t){i.uniform1iv(this.addr,t)}function tM(i,t){i.uniform2iv(this.addr,t)}function eM(i,t){i.uniform3iv(this.addr,t)}function nM(i,t){i.uniform4iv(this.addr,t)}function iM(i,t){i.uniform1uiv(this.addr,t)}function sM(i,t){i.uniform2uiv(this.addr,t)}function rM(i,t){i.uniform3uiv(this.addr,t)}function aM(i,t){i.uniform4uiv(this.addr,t)}function oM(i,t,e){let n=this.cache,s=t.length,r=Vh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wh(R0):a=A0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lM(i,t,e){let n=this.cache,s=t.length,r=Vh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||I0,r[a])}function cM(i,t,e){let n=this.cache,s=t.length,r=Vh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wh(C0):a=L0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hM(i,t,e){let n=this.cache,s=t.length,r=Vh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||P0,r[a])}function uM(i){switch(i){case 5126:return qy;case 35664:return Yy;case 35665:return $y;case 35666:return Zy;case 35674:return Jy;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return tM;case 35668:case 35672:return eM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}var cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xy(e.type)}},hd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uM(e.type)}},ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ad=/(\w+)(\])?(\[|\.)?/g;function u0(i,t){i.seq.push(t),i.map[t.id]=t}function fM(i,t,e){let n=i.name,s=n.length;for(ad.lastIndex=0;;){let r=ad.exec(n),a=ad.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){u0(e,c===void 0?new cd(o,i,t):new hd(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new ud(o),u0(e,p)),e=p}}}var ya=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);fM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function f0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dM=37297,pM=0;function mM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var d0=new ae;function gM(i){ve._getMatrix(d0,ve.workingColorSpace,i);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function p0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mM(i.getShaderSource(t),o)}else return r}function xM(i,t){let e=gM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vM={[Af]:"Linear",[Rf]:"Reinhard",[Cf]:"Cineon",[Pf]:"ACESFilmic",[Lf]:"AgX",[Df]:"Neutral",[If]:"Custom"};function _M(i,t){let e=vM[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bh=new I;function yM(){ve.getLuminanceCoefficients(Bh);let i=Bh.x.toFixed(4),t=Bh.y.toFixed(4),e=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function bM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function SM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function il(i){return i!==""}function m0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(i){return i.replace(wM,EM)}function EM(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fd(e)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(i){return i.replace(TM,AM)}function AM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function v0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var RM={[yr]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function CM(i){return RM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[Bs]:"ENVMAP_MODE_REFRACTION"};function IM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[Lm]:"ENVMAP_BLENDING_MIX",[Dm]:"ENVMAP_BLENDING_ADD"};function DM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LM[i.combine]||"ENVMAP_BLENDING_NONE"}function NM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=CM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=IM(e),p=DM(e),u=MM(e),f=bM(r),d=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(il).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(il).join(`
`),g.length>0&&(g+=`
`)):(_=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),g=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?fe.tonemapping_pars_fragment:"",e.toneMapping!==ui?_M("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,xM("linearToOutputTexel",e.outputColorSpace),yM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(il).join(`
`)),a=fd(a),a=m0(a,e),a=g0(a,e),o=fd(o),o=m0(o,e),o=g0(o,e),a=x0(a),o=x0(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,M=m+g+o,v=f0(s,s.VERTEX_SHADER,y),w=f0(s,s.FRAGMENT_SHADER,M);s.attachShader(d,v),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(d)||"",G=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(w)||"",X=N.trim(),V=G.trim(),et=D.trim(),q=!0,ht=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,w);else{let K=p0(s,v,"vertex"),O=p0(s,w,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+K+`
`+O)}else X!==""?Kt("WebGLProgram: Program Info Log:",X):(V===""||et==="")&&(ht=!1);ht&&(A.diagnostics={runnable:q,programLog:X,vertexShader:{log:V,prefix:_},fragmentShader:{log:et,prefix:g}})}s.deleteShader(v),s.deleteShader(w),x=new ya(s,d),S=SM(s,d)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,dM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pM++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=w,this}var UM=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pd(t),e.set(t,n)),n}},pd=class{constructor(t){this.id=UM++,this.code=t,this.usedTimes=0}};function FM(i){return i===zs||i===Ko||i===jo}function OM(i,t,e,n,s,r){let a=new bo,o=new dd,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,S,C,A,N,G){let D=A.fog,X=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,et=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||V,et),ht=u[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let O=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Y=O!==void 0?O.length:0,tt=0;X.morphAttributes.position!==void 0&&(tt=1),X.morphAttributes.normal!==void 0&&(tt=2),X.morphAttributes.color!==void 0&&(tt=3);let mt,k,ft,_t;if(ht){let Dt=Xi[ht];mt=Dt.vertexShader,k=Dt.fragmentShader}else{mt=x.vertexShader,k=x.fragmentShader;let Dt=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,Dt,ue),ft=Dt.id,_t=ue.id}let it=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),St=N.isInstancedMesh===!0,Jt=N.isBatchedMesh===!0,At=!!x.map,Pt=!!x.matcap,ne=!!q,ct=ne&&q.isPMREMTexture===!0,wt=!!x.aoMap,Mt=!!x.lightMap,Lt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Yt=!!x.displacementMap,Ft=!!x.emissiveMap,jt=!!x.metalnessMap,ie=!!x.roughnessMap,ge=x.anisotropy>0,U=x.clearcoat>0,Xe=x.diffuseRoughness>0,oe=x.dispersion>0,Ee=x.retroreflectivity>0,Et=x.iridescence>0,Re=x.sheen>0,Bt=x.transmission>0,Wt=ge&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,E=U&&!!x.clearcoatNormalMap,$=U&&!!x.clearcoatRoughnessMap,gt=Xe&&!!x.diffuseRoughnessMap,lt=Et&&!!x.iridescenceMap,Tt=Et&&!!x.iridescenceThicknessMap,L=Re&&!!x.sheenColorMap,F=Re&&!!x.sheenRoughnessMap,W=!!x.specularMap,ot=!!x.specularColorMap,dt=!!x.specularIntensityMap,P=Bt&&!!x.transmissionMap,Z=Bt&&!!x.thicknessMap,rt=!!x.gradientMap,pt=!!x.alphaMap,xt=x.alphaTest>0,bt=!!x.alphaHash,Xt=!!x.extensions,vt=ui;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(vt=i.toneMapping);let le=ct?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Vt={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:mt,fragmentShader:k,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:_t,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Jt,batchingColor:Jt&&N._colorsTexture!==null,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Pt,envMap:ne,envMapMode:ne&&q.mapping,envMapPMREM:ct,envMapMaxLod:ct?le.length-1:null,envMapSize:ct?le[0].width:null,aoMap:wt,lightMap:Mt,bumpMap:Lt,normalMap:yt,displacementMap:Yt,emissiveMap:Ft,normalMapObjectSpace:yt&&x.normalMapType===Om,normalMapTangentSpace:yt&&x.normalMapType===Qo,packedNormalMap:yt&&x.normalMapType===Qo&&FM(x.normalMap.format),metalnessMap:jt,roughnessMap:ie,anisotropy:ge,anisotropyMap:Wt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:Xe,diffuseRoughnessMap:gt,dispersion:oe,retroreflection:Ee,iridescence:Et,iridescenceMap:lt,iridescenceThicknessMap:Tt,sheen:Re,sheenColorMap:L,sheenRoughnessMap:F,specularMap:W,specularColorMap:ot,specularIntensityMap:dt,transmission:Bt,transmissionMap:P,thicknessMap:Z,gradientMap:rt,opaque:x.transparent===!1&&x.blending===os&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:xt,alphaHash:bt,combine:x.combine,mapUv:At&&f(x.map.channel),aoMapUv:wt&&f(x.aoMap.channel),lightMapUv:Mt&&f(x.lightMap.channel),bumpMapUv:Lt&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:Yt&&f(x.displacementMap.channel),emissiveMapUv:Ft&&f(x.emissiveMap.channel),metalnessMapUv:jt&&f(x.metalnessMap.channel),roughnessMapUv:ie&&f(x.roughnessMap.channel),anisotropyMapUv:Wt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:L&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:F&&f(x.sheenRoughnessMap.channel),specularMapUv:W&&f(x.specularMap.channel),specularColorMapUv:ot&&f(x.specularColorMap.channel),specularIntensityMapUv:dt&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:pt&&f(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(yt||ge),vertexNormals:!!X.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(At||pt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||X.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:at,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:tt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&x.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=u[x.type],C;if(S){let A=Xi[S];C=Er.clone(A.uniforms)}else C=x.uniforms;return C}function M(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new NM(i,S,x,s),c.push(C),h.set(S,C)),C}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function BM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function y0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,d,_,g,m){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:d,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=d,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function l(u,f,d,_,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(u,f,d,_,g,m);d.transmission>0?n.push(M):d.transparent===!0?s.push(M):e.push(M)}function c(u,f,d,_,g,m){let y=o(u,f,d,_,g,m);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||zM),n.length>1&&n.sort(f||_0),s.length>1&&s.sort(f||_0)}function p(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function kM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new y0,i.set(n,[a])):s>=r.length?(a=new y0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function HM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function GM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var VM=0;function WM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function XM(i){let t=new HM,e=GM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new re,a=new re;function o(c){let h=0,p=0,u=0,f=0,d=0,_=0,g=0,m=0,y=0,M=0,v=0,w=0,b=0,x=0,S=0,C=0;c.sort(WM);for(let N=0,G=c.length;N<G;N++){let D=c[N],X=D.color,V=D.intensity,et=D.distance,q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===zs?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=X.r*V,p+=X.g*V,u+=X.b*V;else if(D.isSunLight){let ht=t.get(D);if(ht.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,O=e.get(D);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[d]=O,n.sunShadowMap[d]=q;let Y=K.getViewportCount();for(let tt=0;tt<Y;tt++)n.sunShadowMatrix[_+tt]=K.getMatrix(tt),n.sunShadowCascade[_+tt]=K._cascadeData[tt];_+=Y,d++}n.sun[f]=ht,f++}else if(D.isDirectionalLight){let ht=t.get(D);if(ht.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,O=e.get(D);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=ht,g++}else if(D.isSpotLight){let ht=t.get(D);ht.position.setFromMatrixPosition(D.matrixWorld),ht.color.copy(X).multiplyScalar(V),ht.distance=et,ht.coneCos=Math.cos(D.angle),ht.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ht.decay=D.decay,n.spot[y]=ht;let K=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,K.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=K.matrix,D.castShadow){let O=e.get(D);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=q,x++}y++}else if(D.isRectAreaLight){let ht=t.get(D);ht.color.copy(X).multiplyScalar(V),ht.halfWidth.set(D.width*.5,0,0),ht.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=ht,M++}else if(D.isPointLight){let ht=t.get(D);if(ht.color.copy(D.color).multiplyScalar(D.intensity),ht.distance=D.distance,ht.decay=D.decay,D.castShadow){let K=D.shadow,O=e.get(D);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=ht,m++}else if(D.isHemisphereLight){let ht=t.get(D);ht.skyColor.copy(D.color).multiplyScalar(V),ht.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[v]=ht,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==d||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=d,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=S,n.version=VM++)}function l(c,h){let p=0,u=0,f=0,d=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),p++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(v.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function M0(i){let t=new XM(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new M0(i),t.set(s,[o])):r>=a.length?(o=new M0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$M=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ZM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],JM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],b0=new re,nl=new I,od=new I;function KM(i,t,e){let n=new Ps,s=new ut,r=new ut,a=new me,o=new Oc,l=new Bc,c={},h=e.maxTextureSize,p={[Os]:Mn,[Mn]:Os,[Be]:Be},u=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:YM,fragmentShader:$M}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new _e;d.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let m=this.type;this.render=function(b,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===dm&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(as),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(V=>V.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,V=b.length;X<V;X++){let et=b[X],q=et.shadow;if(q===void 0){Kt("WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ht=q.getFrameExtents();s.multiply(ht),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,q.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=K,q.map===null||D===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===va){if(et.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new en(s.x,s.y,{format:zs,type:bn,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),q.map.texture.name=et.name+".shadowMap",q.map.depthTexture=new is(s.x,s.y,kn),q.map.depthTexture.name=et.name+".shadowMapDepth",q.map.depthTexture.format=Bi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=tn,q.map.depthTexture.magFilter=tn}else et.isPointLight?(q.map=new sl(s.x),q.map.depthTexture=new Co(s.x,Ai)):(q.map=new en(s.x,s.y),q.map.depthTexture=new is(s.x,s.y,Ai)),q.map.depthTexture.name=et.name+".shadowMap",q.map.depthTexture.format=Bi,this.type===yr?(q.map.depthTexture.compareFunction=K?Vf:Gf,q.map.depthTexture.minFilter=Xn,q.map.depthTexture.magFilter=Xn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=tn,q.map.depthTexture.magFilter=tn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let O=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();et.isPointLight!==!0&&q.updateMatrices(et,S);let Y=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let tt=0;tt<O;tt++){let mt=q.getCamera(tt);if(et.isPointLight){let k=q.camera,ft=q.matrix,_t=et.distance||k.far;_t!==k.far&&(k.far=_t,k.updateProjectionMatrix()),nl.setFromMatrixPosition(et.matrixWorld),k.position.copy(nl),od.copy(k.position),od.add(ZM[tt]),k.up.copy(JM[tt]),k.lookAt(od),k.updateMatrixWorld(),ft.makeTranslation(-nl.x,-nl.y,-nl.z),b0.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q._frustum.setFromProjectionMatrix(b0,k.coordinateSystem,k.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(q.map),i.clear());let k=q.getViewport(tt);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),G.viewport(a)}n=q.getFrustum(tt),v(x,S,mt,et,Y,this.type)}q.isPointLightShadow!==!0&&this.type===va&&y(q,S),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,N)};function y(b,x){let S=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new en(s.x,s.y,{format:zs,type:bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function M(b,x,S,C){let A=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=A.uuid,D=x.uuid,X=c[G];X===void 0&&(X={},c[G]=X);let V=X[D];V===void 0&&(V=A.clone(),X[D]=V,x.addEventListener("dispose",w)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,C===va?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:p[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let G=i.properties.get(A);G.light=S}return A}function v(b,x,S,C,A,N){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===va)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let X=t.update(b),V=b.material;if(Array.isArray(V)){let et=X.groups;for(let q=0,ht=et.length;q<ht;q++){let K=et[q],O=V[K.materialIndex];if(O&&O.visible){let Y=M(b,O,C,N);b.onBeforeShadow(i,b,x,S,X,Y,K),i.renderBufferDirect(S,null,X,Y,b,K),b.onAfterShadow(i,b,x,S,X,Y,K)}}}else if(V.visible){let et=M(b,V,C,N);b.onBeforeShadow(i,b,x,S,X,et,null),i.renderBufferDirect(S,null,X,et,b,null),b.onAfterShadow(i,b,x,S,X,et,null)}}let D=b.children;for(let X=0,V=D.length;X<V;X++)v(D[X],x,S,C,A,N)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function jM(i,t){function e(){let P=!1,Z=new me,rt=null,pt=new me(0,0,0,0);return{setMask:function(xt){rt!==xt&&!P&&(i.colorMask(xt,xt,xt,xt),rt=xt)},setLocked:function(xt){P=xt},setClear:function(xt,bt,Xt,vt,le){le===!0&&(xt*=vt,bt*=vt,Xt*=vt),Z.set(xt,bt,Xt,vt),pt.equals(Z)===!1&&(i.clearColor(xt,bt,Xt,vt),pt.copy(Z))},reset:function(){P=!1,rt=null,pt.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,rt=null,pt=null,xt=null;return{setReversed:function(bt){if(Z!==bt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Z=bt;let vt=xt;xt=null,this.setClear(vt)}},getReversed:function(){return Z},setTest:function(bt){bt?at(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!P&&(i.depthMask(bt),rt=bt)},setFunc:function(bt){if(Z&&(bt=Ym[bt]),pt!==bt){switch(bt){case xc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case ea:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=bt}},setLocked:function(bt){P=bt},setClear:function(bt){xt!==bt&&(xt=bt,Z&&(bt=1-bt),i.clearDepth(bt))},reset:function(){P=!1,rt=null,pt=null,xt=null,Z=!1}}}function s(){let P=!1,Z=null,rt=null,pt=null,xt=null,bt=null,Xt=null,vt=null,le=null;return{setTest:function(Vt){P||(Vt?at(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Vt){Z!==Vt&&!P&&(i.stencilMask(Vt),Z=Vt)},setFunc:function(Vt,Dt,ue){(rt!==Vt||pt!==Dt||xt!==ue)&&(i.stencilFunc(Vt,Dt,ue),rt=Vt,pt=Dt,xt=ue)},setOp:function(Vt,Dt,ue){(bt!==Vt||Xt!==Dt||vt!==ue)&&(i.stencilOp(Vt,Dt,ue),bt=Vt,Xt=Dt,vt=ue)},setLocked:function(Vt){P=Vt},setClear:function(Vt){le!==Vt&&(i.clearStencil(Vt),le=Vt)},reset:function(){P=!1,Z=null,rt=null,pt=null,xt=null,bt=null,Xt=null,vt=null,le=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},f=new WeakMap,d=[],_=null,g=!1,m=null,y=null,M=null,v=null,w=null,b=null,x=null,S=new It(0,0,0),C=0,A=!1,N=null,G=null,D=null,X=null,V=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ht=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=ht>=1):K.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=ht>=2);let O=null,Y={},tt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),k=new me().fromArray(tt),ft=new me().fromArray(mt);function _t(P,Z,rt,pt){let xt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(P,bt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<rt;Xt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Z+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return bt}let it={};it[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(ea),yt(!1),Yt(bf),at(i.CULL_FACE),Mt(as);function at(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function St(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Jt(P,Z){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(i.bindFramebuffer(P,Z),u[P]=Z,!0)}function At(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Pt(P,Z){let rt=d,pt=!1;if(P){rt=f.get(Z),rt===void 0&&(rt=[],f.set(Z,rt));let xt=P.textures;if(rt.length!==xt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Xt=xt.length;bt<Xt;bt++)rt[bt]=i.COLOR_ATTACHMENT0+bt;rt.length=xt.length,pt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,pt=!0);pt&&i.drawBuffers(rt)}function ne(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let ct={[Mr]:i.FUNC_ADD,[mm]:i.FUNC_SUBTRACT,[gm]:i.FUNC_REVERSE_SUBTRACT};ct[xm]=i.MIN,ct[vm]=i.MAX;let wt={[_m]:i.ZERO,[ym]:i.ONE,[Mm]:i.SRC_COLOR,[Ef]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[Em]:i.DST_COLOR,[Sm]:i.DST_ALPHA,[bm]:i.ONE_MINUS_SRC_COLOR,[Tf]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[wm]:i.ONE_MINUS_DST_ALPHA,[Rm]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Pm]:i.CONSTANT_ALPHA,[Im]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(P,Z,rt,pt,xt,bt,Xt,vt,le,Vt){if(P===as){g===!0&&(St(i.BLEND),g=!1);return}if(g===!1&&(at(i.BLEND),g=!0),P!==pm){if(P!==m||Vt!==A){if((y!==Mr||w!==Mr)&&(i.blendEquation(i.FUNC_ADD),y=Mr,w=Mr),Vt)switch(P){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ti:i.blendFunc(i.ONE,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",P);break}else switch(P){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sf:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",P);break}M=null,v=null,b=null,x=null,S.set(0,0,0),C=0,m=P,A=Vt}return}xt=xt||Z,bt=bt||rt,Xt=Xt||pt,(Z!==y||xt!==w)&&(i.blendEquationSeparate(ct[Z],ct[xt]),y=Z,w=xt),(rt!==M||pt!==v||bt!==b||Xt!==x)&&(i.blendFuncSeparate(wt[rt],wt[pt],wt[bt],wt[Xt]),M=rt,v=pt,b=bt,x=Xt),(vt.equals(S)===!1||le!==C)&&(i.blendColor(vt.r,vt.g,vt.b,le),S.copy(vt),C=le),m=P,A=!1}function Lt(P,Z){P.side===Be?St(i.CULL_FACE):at(i.CULL_FACE);let rt=P.side===Mn;Z&&(rt=!rt),yt(rt),P.blending===os&&P.transparent===!1?Mt(as):Mt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pt=P.stencilWrite;o.setTest(pt),pt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),jt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function Yt(P){P!==um?(at(i.CULL_FACE),P!==G&&(P===bf?i.cullFace(i.BACK):P===fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),G=P}function Ft(P){P!==D&&(q&&i.lineWidth(P),D=P)}function jt(P,Z,rt){P?(at(i.POLYGON_OFFSET_FILL),(X!==Z||V!==rt)&&(X=Z,V=rt,a.getReversed()&&(Z=-Z,rt=-rt),i.polygonOffset(Z,rt))):St(i.POLYGON_OFFSET_FILL)}function ie(P){P?at(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function ge(P){P===void 0&&(P=i.TEXTURE0+et-1),O!==P&&(i.activeTexture(P),O=P)}function U(P,Z,rt){rt===void 0&&(O===null?rt=i.TEXTURE0+et-1:rt=O);let pt=Y[rt];pt===void 0&&(pt={type:void 0,texture:void 0},Y[rt]=pt),(pt.type!==P||pt.texture!==Z)&&(O!==rt&&(i.activeTexture(rt),O=rt),i.bindTexture(P,Z||it[P]),pt.type=P,pt.texture=Z)}function Xe(){let P=Y[O];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Et(){try{i.texSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Re(){try{i.texSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function $(){try{i.texImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function gt(){try{i.texImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function lt(P){return p[P]!==void 0?p[P]:i.getParameter(P)}function Tt(P,Z){p[P]!==Z&&(i.pixelStorei(P,Z),p[P]=Z)}function L(P){k.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),k.copy(P))}function F(P){ft.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ft.copy(P))}function W(P,Z){let rt=c.get(Z);rt===void 0&&(rt=new WeakMap,c.set(Z,rt));let pt=rt.get(P);pt===void 0&&(pt=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,pt,pt),rt.set(P,pt))}function ot(P,Z,rt){let xt=c.get(Z).get(P);l[xt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,rt),l[xt]=rt)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},O=null,Y={},u={},l={},f=new WeakMap,d=[],_=null,g=!1,m=null,y=null,M=null,v=null,w=null,b=null,x=null,S=new It(0,0,0),C=0,A=!1,N=null,G=null,D=null,X=null,V=null,k.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:St,bindFramebuffer:Jt,getBoundFramebuffer:At,drawBuffers:Pt,useProgram:ne,setBlending:Mt,setMaterial:Lt,setFlipSided:yt,setCullFace:Yt,setLineWidth:Ft,setPolygonOffset:jt,setScissorTest:ie,activeTexture:ge,bindTexture:U,unbindTexture:Xe,compressedTexImage2D:oe,compressedTexImage3D:Ee,texImage2D:$,texImage3D:gt,pixelStorei:Tt,getParameter:lt,updateUBOMapping:W,uniformBlockBinding:ot,texStorage2D:R,texStorage3D:E,texSubImage2D:Et,texSubImage3D:Re,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:L,viewport:F,reset:dt}}function QM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,p=new Set,u,f=new WeakMap,d=new Set,_=new FinalizationRegistry(R=>d.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return g?new OffscreenCanvas(R,E):_o("canvas")}function y(R,E,$){let gt=1,lt=Wt(R);if((lt.width>$||lt.height>$)&&(gt=$/Math.max(lt.width,lt.height)),gt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Tt=Math.floor(gt*lt.width),L=Math.floor(gt*lt.height);u===void 0&&(u=m(Tt,L));let F=E?m(Tt,L):u;return F.width=Tt,F.height=L,F.getContext("2d").drawImage(R,0,0,Tt,L),Kt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Tt+"x"+L+")."),F}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function M(R){return R.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,$,gt,lt,Tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let L;gt&&(L=t.get("EXT_texture_norm16"),L||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=E;if(E===i.RED&&($===i.FLOAT&&(F=i.R32F),$===i.HALF_FLOAT&&(F=i.R16F),$===i.UNSIGNED_BYTE&&(F=i.R8),$===i.UNSIGNED_SHORT&&L&&(F=L.R16_EXT),$===i.SHORT&&L&&(F=L.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.R8UI),$===i.UNSIGNED_SHORT&&(F=i.R16UI),$===i.UNSIGNED_INT&&(F=i.R32UI),$===i.BYTE&&(F=i.R8I),$===i.SHORT&&(F=i.R16I),$===i.INT&&(F=i.R32I)),E===i.RG&&($===i.FLOAT&&(F=i.RG32F),$===i.HALF_FLOAT&&(F=i.RG16F),$===i.UNSIGNED_BYTE&&(F=i.RG8),$===i.UNSIGNED_SHORT&&L&&(F=L.RG16_EXT),$===i.SHORT&&L&&(F=L.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RG8UI),$===i.UNSIGNED_SHORT&&(F=i.RG16UI),$===i.UNSIGNED_INT&&(F=i.RG32UI),$===i.BYTE&&(F=i.RG8I),$===i.SHORT&&(F=i.RG16I),$===i.INT&&(F=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RGB8UI),$===i.UNSIGNED_SHORT&&(F=i.RGB16UI),$===i.UNSIGNED_INT&&(F=i.RGB32UI),$===i.BYTE&&(F=i.RGB8I),$===i.SHORT&&(F=i.RGB16I),$===i.INT&&(F=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),$===i.UNSIGNED_INT&&(F=i.RGBA32UI),$===i.BYTE&&(F=i.RGBA8I),$===i.SHORT&&(F=i.RGBA16I),$===i.INT&&(F=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&L&&(F=L.RGB16_EXT),$===i.SHORT&&L&&(F=L.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),E===i.RGBA){let W=Tt?vo:ve.getTransfer(lt);$===i.FLOAT&&(F=i.RGBA32F),$===i.HALF_FLOAT&&(F=i.RGBA16F),$===i.UNSIGNED_BYTE&&(F=W===Ie?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&L&&(F=L.RGBA16_EXT),$===i.SHORT&&L&&(F=L.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function x(R,E){let $;return R?E===null||E===Ai||E===Sr?$=i.DEPTH24_STENCIL8:E===kn?$=i.DEPTH32F_STENCIL8:E===_a&&($=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===Sr?$=i.DEPTH_COMPONENT24:E===kn?$=i.DEPTH_COMPONENT32F:E===_a&&($=i.DEPTH_COMPONENT16),$}function S(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==Xn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);n.get(R).__ref=E,d.add(E),_.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(d.delete(E),_.unregister(E))}function N(R){D(R.target)}function G(R){X(R.target)}function D(R){R.removeEventListener("dispose",N),A(R),et(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function X(R){R.removeEventListener("dispose",G),A(R),ht(R)}function V(){for(let R of d){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?X(E):D(E))}d.clear(),p.clear()}function et(R){let E=n.get(R);if(E.__webglInit===void 0)return;let $=R.source,gt=f.get($);if(gt){let lt=gt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&q(R),Object.keys(gt).length===0&&f.delete($)}n.remove(R)}function q(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let $=R.source,gt=f.get($);delete gt[E.__cacheKey],a.memory.textures--}function ht(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&D($),R.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let Tt=0;Tt<E.__webglFramebuffer[lt].length;Tt++)i.deleteFramebuffer(E.__webglFramebuffer[lt][Tt]);else i.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[lt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let gt=R.textures;for(let lt=0,Tt=gt.length;lt<Tt;lt++){let L=n.get(gt[lt]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(gt[lt])}n.remove(R)}let K=0;function O(){K=0}function Y(){return K}function tt(R){K=R}function mt(){let R=K;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function k(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ft(R,E){let $=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let gt=R.image;if(gt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt($,R,E);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function _t(R,E){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Mt($,R,E);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function it(R,E){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Mt($,R,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function at(R,E){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Lt($,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let St={[Rs]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[wc]:i.MIRRORED_REPEAT},Jt={[tn]:i.NEAREST,[jc]:i.NEAREST_MIPMAP_NEAREST,[Uf]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[Um]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},At={[zm]:i.NEVER,[Wf]:i.ALWAYS,[km]:i.LESS,[Gf]:i.LEQUAL,[Hm]:i.EQUAL,[Vf]:i.GEQUAL,[Gm]:i.GREATER,[Vm]:i.NOTEQUAL};function Pt(R,E){let $=E.magFilter,gt=E.minFilter;if(E.type===kn&&E.format!==Bi&&E.format!==Gi&&t.has("OES_texture_float_linear")===!1&&(($!==tn||gt!==tn&&gt!==jc)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=tn,gt=gt!==tn&&gt!==Xn&&E.mipmaps.length>0?jc:tn),i.texParameteri(R,i.TEXTURE_WRAP_S,St[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,St[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,St[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Jt[$]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Jt[gt]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,At[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===tn||E.minFilter!==Uf&&E.minFilter!==br||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ne(R,E){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",N),C(E));let gt=E.source,lt=f.get(gt);lt===void 0&&(lt={},f.set(gt,lt));let Tt=k(E);if(Tt!==R.__cacheKey){lt[Tt]===void 0&&(lt[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),lt[Tt].usedTimes++;let L=lt[R.__cacheKey];L!==void 0&&(lt[R.__cacheKey].usedTimes--,L.usedTimes===0&&q(E)),R.__cacheKey=Tt,R.__webglTexture=lt[Tt].texture}return $}function ct(R,E,$){return Math.floor(Math.floor(R/$)/E)}function wt(R,E,$,gt){let Tt=R.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,gt,E.data);else{Tt.sort((dt,P)=>dt.start-P.start);let L=0;for(let dt=1;dt<Tt.length;dt++){let P=Tt[L],Z=Tt[dt],rt=P.start+P.count,pt=ct(Z.start,E.width,4),xt=ct(P.start,E.width,4);Z.start<=rt+1&&pt===xt&&ct(Z.start+Z.count-1,E.width,4)===pt?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++L,Tt[L]=Z)}Tt.length=L+1;let F=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let dt=0,P=Tt.length;dt<P;dt++){let Z=Tt[dt],rt=Math.floor(Z.start/4),pt=Math.ceil(Z.count/4),xt=rt%E.width,bt=Math.floor(rt/E.width),Xt=pt,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,xt,bt,Xt,vt,$,gt,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,F),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Mt(R,E,$){let gt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(gt=i.TEXTURE_3D);let lt=ne(R,E),Tt=E.source;e.bindTexture(gt,R.__webglTexture,i.TEXTURE0+$);let L=n.get(Tt);if(Tt.version!==L.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let vt=ve.getPrimaries(ve.workingColorSpace),le=E.colorSpace===cs?null:ve.getPrimaries(E.colorSpace),Vt=E.colorSpace===cs||vt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let W=y(E.image,!1,s.maxTextureSize);W=Bt(E,W);let ot=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),P=b(E.internalFormat,ot,dt,E.normalized,E.colorSpace,E.isVideoTexture);Pt(gt,E);let Z,rt=E.mipmaps,pt=E.isVideoTexture!==!0,xt=L.__version===void 0||lt===!0,bt=Tt.dataReady,Xt=S(E,W);if(E.isDepthTexture)P=x(E.format===Gi,E.type),xt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,P,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,ot,dt,null));else if(E.isDataTexture)if(rt.length>0){pt&&xt&&e.texStorage2D(i.TEXTURE_2D,Xt,P,rt[0].width,rt[0].height);for(let vt=0,le=rt.length;vt<le;vt++)Z=rt[vt],pt?bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Z.width,Z.height,ot,dt,Z.data):e.texImage2D(i.TEXTURE_2D,vt,P,Z.width,Z.height,0,ot,dt,Z.data);E.generateMipmaps=!1}else pt?(xt&&e.texStorage2D(i.TEXTURE_2D,Xt,P,W.width,W.height),bt&&wt(E,W,ot,dt)):e.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,ot,dt,W.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,P,rt[0].width,rt[0].height,W.depth);for(let vt=0,le=rt.length;vt<le;vt++)if(Z=rt[vt],E.format!==fi)if(ot!==null)if(pt){if(bt)if(E.layerUpdates.size>0){let Vt=td(Z.width,Z.height,E.format,E.type);for(let Dt of E.layerUpdates){let ue=Z.data.subarray(Dt*Vt/Z.data.BYTES_PER_ELEMENT,(Dt+1)*Vt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Dt,Z.width,Z.height,1,ot,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Z.width,Z.height,W.depth,ot,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,P,Z.width,Z.height,W.depth,0,Z.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Z.width,Z.height,W.depth,ot,dt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,P,Z.width,Z.height,W.depth,0,ot,dt,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pt&&xt&&e.texStorage2D(i.TEXTURE_2D,Xt,P,rt[0].width,rt[0].height);for(let vt=0,le=rt.length;vt<le;vt++)Z=rt[vt],E.format!==fi?ot!==null?pt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Z.width,Z.height,ot,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,P,Z.width,Z.height,0,Z.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Z.width,Z.height,ot,dt,Z.data):e.texImage2D(i.TEXTURE_2D,vt,P,Z.width,Z.height,0,ot,dt,Z.data)}else if(E.isDataArrayTexture)if(pt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,P,W.width,W.height,W.depth),bt)if(E.layerUpdates.size>0){let vt=td(W.width,W.height,E.format,E.type);for(let le of E.layerUpdates){let Vt=W.data.subarray(le*vt/W.data.BYTES_PER_ELEMENT,(le+1)*vt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,W.width,W.height,1,ot,dt,Vt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ot,dt,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,W.width,W.height,W.depth,0,ot,dt,W.data);else if(E.isData3DTexture)pt?(xt&&e.texStorage3D(i.TEXTURE_3D,Xt,P,W.width,W.height,W.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ot,dt,W.data)):e.texImage3D(i.TEXTURE_3D,0,P,W.width,W.height,W.depth,0,ot,dt,W.data);else if(E.isFramebufferTexture){if(xt)if(pt)e.texStorage2D(i.TEXTURE_2D,Xt,P,W.width,W.height);else{let vt=W.width,le=W.height;for(let Vt=0;Vt<Xt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,P,vt,le,0,ot,dt,null),vt>>=1,le>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==vt){vt.appendChild(W),p.add(E),vt.onpaint=ue=>{let un=ue.changedElements;for(let mi of p)un.includes(mi.image)&&(mi.needsUpdate=!0)},vt.requestPaint();return}let le;try{le=vt.getElementImageDefaultSize(W)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;vt.requestPaint();return}let Vt=Math.ceil(le.width),Dt=Math.ceil(le.height);if(Vt===0||Dt===0)return;(xt||R.__width!==Vt||R.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Vt,R.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Vt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(pt&&xt){let vt=Wt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,P,vt.width,vt.height)}for(let vt=0,le=rt.length;vt<le;vt++)Z=rt[vt],pt?bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ot,dt,Z):e.texImage2D(i.TEXTURE_2D,vt,P,ot,dt,Z);E.generateMipmaps=!1}else if(pt){if(xt){let vt=Wt(W);e.texStorage2D(i.TEXTURE_2D,Xt,P,vt.width,vt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,dt,W)}else e.texImage2D(i.TEXTURE_2D,0,P,ot,dt,W);M(E)&&E.mipmapsAutoUpdate===!0&&v(gt),L.__version=Tt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Lt(R,E,$){if(E.image.length!==6)return;let gt=ne(R,E),lt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let Tt=n.get(lt);if(lt.version!==Tt.__version||gt===!0){e.activeTexture(i.TEXTURE0+$);let L=ve.getPrimaries(ve.workingColorSpace),F=E.colorSpace===cs?null:ve.getPrimaries(E.colorSpace),W=E.colorSpace===cs||L===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let ot=E.isCompressedTexture||E.image[0].isCompressedTexture,dt=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Dt=0;Dt<6;Dt++)!ot&&!dt?P[Dt]=y(E.image[Dt],!0,s.maxCubemapSize):P[Dt]=dt?E.image[Dt].image:E.image[Dt],P[Dt]=Bt(E,P[Dt]);let Z=P[0],rt=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),xt=b(E.internalFormat,rt,pt,E.normalized,E.colorSpace),bt=E.isVideoTexture!==!0,Xt=Tt.__version===void 0||gt===!0,vt=lt.dataReady,le=S(E,Z);Pt(i.TEXTURE_CUBE_MAP,E);let Vt;if(E.isDepthTexture){if(xt=x(E.format===Gi,E.type),Xt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Z.width,Z.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,xt,Z.width,Z.height,0,rt,pt,null)}else if(ot){bt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,xt,Z.width,Z.height);for(let Dt=0;Dt<6;Dt++){Vt=P[Dt].mipmaps;for(let ue=0;ue<Vt.length;ue++){let un=Vt[ue];E.format!==fi?rt!==null?bt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,0,0,un.width,un.height,rt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,xt,un.width,un.height,0,un.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,0,0,un.width,un.height,rt,pt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,xt,un.width,un.height,0,rt,pt,un.data)}}}else{if(Vt=E.mipmaps,bt&&Xt){Vt.length>0&&le++;let Dt=Wt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,xt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(dt){bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,P[Dt].width,P[Dt].height,rt,pt,P[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,xt,P[Dt].width,P[Dt].height,0,rt,pt,P[Dt].data);for(let ue=0;ue<Vt.length;ue++){let mi=Vt[ue].image[Dt].image;bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,0,0,mi.width,mi.height,rt,pt,mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,xt,mi.width,mi.height,0,rt,pt,mi.data)}}else{bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,rt,pt,P[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,xt,rt,pt,P[Dt]);for(let ue=0;ue<Vt.length;ue++){let un=Vt[ue];bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,0,0,rt,pt,un.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,xt,rt,pt,un.image[Dt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Tt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function yt(R,E,$,gt,lt,Tt){let L=r.convert($.format,$.colorSpace),F=r.convert($.type),W=b($.internalFormat,L,F,$.normalized,$.colorSpace),ot=n.get(E),dt=n.get($);if(dt.__renderTarget=E,!ot.__hasExternalTextures){let P=Math.max(1,E.width>>Tt),Z=Math.max(1,E.height>>Tt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Tt,W,P,Z,E.depth,0,L,F,null):e.texImage2D(lt,Tt,W,P,Z,0,L,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Et(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,lt,dt.__webglTexture,0,Ee(E)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,lt,dt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let gt=E.depthTexture,lt=gt&&gt.isDepthTexture?gt.type:null,Tt=x(E.stencilBuffer,lt),L=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(E),Tt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(E),Tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,R)}else{let gt=E.textures;for(let lt=0;lt<gt.length;lt++){let Tt=gt[lt],L=r.convert(Tt.format,Tt.colorSpace),F=r.convert(Tt.type),W=b(Tt.internalFormat,L,F,Tt.normalized,Tt.colorSpace);Et(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(E),W,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(E),W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(R,E,$){let gt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(E.depthTexture);lt.__renderTarget=E;let Tt=gt?E.depthTexture.image[0]:E.depthTexture.image;(!lt.__webglTexture||Tt.width!==E.width||Tt.height!==E.height)&&(Tt.width=E.width,Tt.height=E.height,E.depthTexture.needsUpdate=!0),gt?at(E.depthTexture,0):ft(E.depthTexture,0);let L=lt.__webglTexture,F=Ee(E),W=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,ot=E.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Bi)Et(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,W,L,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ot,W,L,0);else if(E.depthTexture.format===Gi)Et(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,W,L,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ot,W,L,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(R){let E=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let gt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),gt){let lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,gt.removeEventListener("dispose",lt)};gt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=gt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let gt=0;gt<6;gt++)Ft(E.__webglFramebuffer[gt],R,gt);else R.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],R,0):Ft(E.__webglFramebuffer,R,0);else if($){E.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[gt]),E.__webglDepthbuffer[gt]===void 0)E.__webglDepthbuffer[gt]=i.createRenderbuffer(),Yt(E.__webglDepthbuffer[gt],R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Tt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Yt(E.__webglDepthbuffer,R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(R,E,$){let gt=n.get(R);E!==void 0&&yt(gt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&jt(R)}function ge(R){let E=R.texture,$=n.get(R),gt=n.get(E);R.addEventListener("dispose",G),C(R);let lt=R.textures,Tt=R.isWebGLCubeRenderTarget===!0,L=lt.length>1;if(L||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=E.version,a.memory.textures++),Tt){$.__webglFramebuffer=[];for(let F=0;F<6;F++)if(E.mipmaps.length>0){$.__webglFramebuffer[F]=[];for(let W=0;W<E.mipmaps.length;W++)$.__webglFramebuffer[F][W]=i.createFramebuffer()}else $.__webglFramebuffer[F]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let F=0;F<E.mipmaps.length;F++)$.__webglFramebuffer[F]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(L)for(let F=0,W=lt.length;F<W;F++){let ot=n.get(lt[F]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Et(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let F=0;F<lt.length;F++){let W=lt[F];$.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[F]);let ot=r.convert(W.format,W.colorSpace),dt=r.convert(W.type),P=b(W.internalFormat,ot,dt,W.normalized,W.colorSpace,R.isXRRenderTarget===!0),Z=Ee(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,$.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,E);for(let F=0;F<6;F++)if(E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)yt($.__webglFramebuffer[F][W],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,W);else yt($.__webglFramebuffer[F],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(L){for(let F=0,W=lt.length;F<W;F++){let ot=lt[F],dt=n.get(ot),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,dt.__webglTexture),Pt(P,ot),yt($.__webglFramebuffer,R,ot,i.COLOR_ATTACHMENT0+F,P,0),M(ot)&&v(P)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,gt.__webglTexture),Pt(F,E),E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)yt($.__webglFramebuffer[W],R,E,i.COLOR_ATTACHMENT0,F,W);else yt($.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,F,0);M(E)?v(F):E.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&jt(R)}function U(R){let E=R.textures;for(let $=0,gt=E.length;$<gt;$++){let lt=E[$];if(M(lt)&&lt.mipmapsAutoUpdate===!0){let Tt=w(R),L=n.get(lt).__webglTexture;e.bindTexture(Tt,L),v(Tt),e.unbindTexture()}}}let Xe=[];function oe(R){if(R.samples>0){if(Et(R)===!1){let E=R.textures,$=R.width,gt=R.height,lt=i.COLOR_BUFFER_BIT,Tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=n.get(R),F=E.length>1;if(F)for(let ot=0;ot<E.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let ot=0;ot<E.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,L.__webglColorRenderbuffer[ot]);let dt=n.get(E[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,$,gt,0,0,$,gt,lt,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xe.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let ot=0;ot<E.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,L.__webglColorRenderbuffer[ot]);let dt=n.get(E[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ee(R){return Math.min(s.maxSamples,R.samples)}function Et(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Bt(R,E){let $=R.colorSpace,gt=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==hr&&$!==cs&&(ve.getTransfer($)===Ie?(gt!==fi||lt!==Zn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",$)),E}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=O,this.getTextureUnits=Y,this.setTextureUnits=tt,this.setTexture2D=ft,this.setTexture2DArray=_t,this.setTexture3D=it,this.setTextureCube=at,this.rebindTextures=ie,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Et,this.dispose=V}function tb(i,t){function e(n,s=cs){let r,a=ve.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ff)return i.BYTE;if(n===Of)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===kf)return i.ALPHA;if(n===Hf)return i.RGB;if(n===fi)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===nh)return i.RED;if(n===ih)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===sh)return i.RG_INTEGER;if(n===rh)return i.RGBA_INTEGER;if(n===Yo||n===$o||n===Zo||n===Jo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ah||n===oh||n===lh||n===ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===fh||n===dh||n===ph||n===Ko||n===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ko)return r.COMPRESSED_RG11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Th)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ph||n===Ih||n===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ph)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Nh||n===jo||n===Uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:eb,fragmentShader:nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,d=null,_=typeof XRWebGLBinding<"u",g=new md,m={},y=e.getContextAttributes(),M=null,v=null,w=[],b=[],x=new ut,S=null,C=null,A=new Rn;A.viewport=new me;let N=new Rn;N.viewport=new me;let G=[A,N],D=new Zc,X=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ft=w[k];return ft===void 0&&(ft=new aa,w[k]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(k){let ft=w[k];return ft===void 0&&(ft=new aa,w[k]=ft),ft.getGripSpace()},this.getHand=function(k){let ft=w[k];return ft===void 0&&(ft=new aa,w[k]=ft),ft.getHandSpace()};function et(k){let ft=b.indexOf(k.inputSource);if(ft===-1)return;let _t=w[ft];_t!==void 0&&(_t.update(k.inputSource,k.frame,c||a),_t.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ht);for(let k=0;k<w.length;k++){let ft=b[k];ft!==null&&(b[k]=null,w[k].disconnect(ft))}X=null,V=null,g.reset();for(let k in m)delete m[k];if(t.setRenderTarget(M),f=null,u=null,p=null,s=null,v=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ht),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,it=null,at=null;y.depth&&(at=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?Gi:Bi,it=y.stencil?Sr:Ai);let St={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new en(u.textureWidth,u.textureHeight,{format:fi,type:Zn,depthTexture:new is(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new en(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(k){for(let ft=0;ft<k.removed.length;ft++){let _t=k.removed[ft],it=b.indexOf(_t);it>=0&&(b[it]=null,w[it].disconnect(_t))}for(let ft=0;ft<k.added.length;ft++){let _t=k.added[ft],it=b.indexOf(_t);if(it===-1){for(let St=0;St<w.length;St++)if(St>=b.length){b.push(_t),it=St;break}else if(b[St]===null){b[St]=_t,it=St;break}if(it===-1)break}let at=w[it];at&&at.connect(_t)}}function K(k,ft){ft===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ft.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ft=k.near,_t=k.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),D.near=N.near=A.near=ft,D.far=N.far=A.far=_t,(X!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),X=D.near,V=D.far),D.layers.mask=k.layers.mask|6,A.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let it=k.parent,at=D.cameras;K(D,it);for(let St=0;St<at.length;St++)K(at[St],it);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),O(k,D,it)};function O(k,ft,_t){_t===null?k.matrix.copy(ft.matrixWorld):(k.matrix.copy(_t.matrixWorld),k.matrix.invert(),k.matrix.multiply(ft.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ft.projectionMatrix),k.projectionMatrixInverse.copy(ft.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=sa*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(k){return m[k]};let Y=null;function tt(k,ft){if(h=ft.getViewerPose(c||a),d=ft,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let it=!1;_t.length!==D.cameras.length&&(D.cameras.length=0,it=!0);for(let At=0;At<_t.length;At++){let Pt=_t[At],ne=null;if(f!==null)ne=f.getViewport(Pt);else{let wt=p.getViewSubImage(u,Pt);ne=wt.viewport,At===0&&(t.setRenderTargetTextures(v,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(v))}let ct=G[At];ct===void 0&&(ct=new Rn,ct.layers.enable(At),ct.viewport=new me,G[At]=ct),ct.matrix.fromArray(Pt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Pt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ne.x,ne.y,ne.width,ne.height),At===0&&(D.matrix.copy(ct.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),it===!0&&D.cameras.push(ct)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let At=p.getDepthInformation(_t[0]);At&&At.isValid&&At.texture&&g.init(At,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),p=n.getBinding();for(let At=0;At<_t.length;At++){let Pt=_t[At].camera;if(Pt){let ne=m[Pt];ne||(ne=new Po,m[Pt]=ne);let ct=p.getCameraImage(Pt);ne.sourceTexture=ct}}}}for(let _t=0;_t<w.length;_t++){let it=b[_t],at=w[_t];it!==null&&at!==void 0&&at.update(it,ft,c||a)}Y&&Y(k,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),d=null}let mt=new S0;mt.setAnimationLoop(tt),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}},ib=new re,D0=new ae;D0.set(-1,0,0,0,1,0,0,0,1);function sb(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Kf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(D0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rb(i,t,e,n){let s={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(d(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let w=M.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,x=v.length;b<x;b++){let S=v[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],b,C,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,w){if(u(y,M,v,w)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let A=x[C],N=_(A,!0);p(A,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function p(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function u(y,M,v,w){let b=y.value,x=M+"_"+v;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],C=!1;for(let A=0;A<b.length;A++)f(b[A],S,A)===!0&&(C=!0);return C}return f(b,w,x)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let w=M[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function d(y){let M=y.uniforms,v=0,w=16;for(let x=0,S=M.length;x<S;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,N=C.length;A<N;A++){let G=C[A],D=Array.isArray(G.value)?G.value:[G.value],X=Array.isArray(M[x])||Array.isArray(G.value),V=v;for(let q=0,ht=D.length;q<ht;q++){let K=D[q],O=_(K,X),Y=v%w,tt=Y%O.boundary,mt=Y+tt;v+=tt,mt!==0&&w-mt<O.storage&&(v+=w-mt),q===0&&(V=v),v+=O.storage}let et=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new et((v-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function ob(){return Wi===null&&(Wi=new da(ab,16,16,zs,bn),Wi.name="DFG_LUT",Wi.minFilter=Xn,Wi.magFilter=Xn,Wi.wrapS=Oi,Wi.wrapT=Oi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Gh=class{constructor(t={}){let{canvas:e=Wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=f,g=new Set([rh,sh,ih]),m=new Set([Zn,Ai,_a,Sr,th,eh]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,G=null,D=null,X=null,V=null;this._outputColorSpace=je;let et=0,q=0,ht=null,K=-1,O=null,Y=new me,tt=new me,mt=null,k=new It(0),ft=0,_t=e.width,it=e.height,at=1,St=null,Jt=null,At=new me(0,0,_t,it),Pt=new me(0,0,_t,it),ne=!1,ct=new Ps,wt=new Cc,Mt=!1,Lt=!1,yt=new re,Yt=new I,Ft=new me,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ge(){return ht===null?at:1}let U=n;function Xe(T,B){return e.getContext(T,B)}let oe,Ee,Et,Re,Bt,Wt,R,E,$,gt,lt,Tt,L,F,W,ot,dt,P,Z,rt,pt,xt,bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),U===null){let B="webgl2";if(U=Xe(B,T),U===null)throw Xe(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(T){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Qt("WebGLRenderer: "+T.message),T}function Xt(){oe=new vy(U),oe.init(),pt=new tb(U,oe),Ee=new oy(U,oe,t,pt),Et=new jM(U,oe),Ee.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),D=U.createFramebuffer(),X=U.createFramebuffer(),V=U.createFramebuffer(),Re=new My(U),Bt=new BM,Wt=new QM(U,oe,Et,Bt,Ee,pt,Re),R=new xy(A),E=new yv(U),xt=new ry(U,E),$=new _y(U,E,Re,xt),gt=new Sy(U,$,E,xt,Re),P=new by(U,Ee,Wt),W=new ly(Bt),lt=new OM(A,R,oe,Ee,xt,W),Tt=new sb(A,Bt),L=new kM,F=new qM(oe),dt=new sy(A,R,Et,gt,d,l),ot=new KM(A,gt,Ee),bt=new rb(U,Re,Ee,Et),Z=new ay(U,oe,Re),rt=new yy(U,oe,Re),Re.programs=lt.programs,A.capabilities=Ee,A.extensions=oe,A.properties=Bt,A.renderLists=L,A.shadowMap=ot,A.state=Et,A.info=Re}_!==Zn&&(C=new Ey(_,e.width,e.height,o,s,r));let vt=new gd(A,U);this.xr=vt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(T){T===void 0||T===at||(at=T,this.setSize(_t,it,!1))},this.getSize=function(T){return T.set(_t,it)},this.setSize=function(T,B,st=!0){if(vt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=T,it=B,e.width=Math.floor(T*at),e.height=Math.floor(B*at),st===!0&&(e.style.width=T+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(_t*at,it*at).floor()},this.setDrawingBufferSize=function(T,B,st){_t=T,it=B,at=st,e.width=Math.floor(T*st),e.height=Math.floor(B*st),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(_===Zn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(At)},this.setViewport=function(T,B,st,J){T.isVector4?At.set(T.x,T.y,T.z,T.w):At.set(T,B,st,J),Et.viewport(Y.copy(At).multiplyScalar(ge()).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,B,st,J){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,B,st,J),Et.scissor(tt.copy(Pt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(T){Et.setScissorTest(ne=T)},this.setOpaqueSort=function(T){St=T},this.setTransparentSort=function(T){Jt=T},this.getClearColor=function(T){return T.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,st=!0){let J=0;if(T){let Q=!1;if(ht!==null){let Rt=ht.texture.format;Q=g.has(Rt)}if(Q){let Rt=ht.texture.type,zt=m.has(Rt),Ct=dt.getClearColor(),Ut=dt.getClearAlpha(),Zt=Ct.r,se=Ct.g,xe=Ct.b;zt?(y[0]=Zt,y[1]=se,y[2]=xe,y[3]=Ut,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=Zt,M[1]=se,M[2]=xe,M[3]=Ut,U.clearBufferiv(U.COLOR,0,M))}else J|=U.COLOR_BUFFER_BIT}B&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),G=T},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),C!==null&&C.dispose(),dt.dispose(),L.dispose(),F.dispose(),Wt.dispose(),Bt.dispose(),R.dispose(),gt.dispose(),$.dispose(),xt.dispose(),bt.dispose(),lt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",hp),vt.removeEventListener("sessionend",up),er.stop()};function le(T){T.preventDefault(),yo("WebGLRenderer: Context Lost."),N=!0}function Vt(){yo("WebGLRenderer: Context Restored."),N=!1;let T=Re.autoReset,B=ot.enabled,st=ot.autoUpdate,J=ot.needsUpdate,Q=ot.type;Xt(),Re.autoReset=T,ot.enabled=B,ot.autoUpdate=st,ot.needsUpdate=J,ot.type=Q}function Dt(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ue(T){let B=T.target;B.removeEventListener("dispose",ue),un(B)}function un(T){mi(T),Bt.remove(T)}function mi(T){let B=Bt.get(T).programs;B!==void 0&&(B.forEach(function(st){lt.releaseProgram(st)}),(T.isShaderMaterial||T.isNodeMaterial)&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,st,J,Q,Rt){B===null&&(B=jt);let zt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=zg(T,B,st,J,Q);Et.setMaterial(J,zt);let Ut=st.index,Zt=1;if(J.wireframe===!0){if(Ut=$.getWireframeAttribute(st),Ut===void 0)return;Zt=2}let se=st.drawRange,xe=st.attributes.position,Gt=se.start*Zt,de=(se.start+se.count)*Zt;Rt!==null&&(Gt=Math.max(Gt,Rt.start*Zt),de=Math.min(de,(Rt.start+Rt.count)*Zt)),Ut!==null?(Gt=Math.max(Gt,0),de=Math.min(de,Ut.count)):xe!=null&&(Gt=Math.max(Gt,0),de=Math.min(de,xe.count));let nn=de-Gt;if(nn<0||nn===1/0)return;xt.setup(Q,J,Ct,st,Ut);let He,Oe=Z;if(Ut!==null&&(He=E.get(Ut),Oe=rt,Oe.setIndex(He)),Q.isMesh)J.wireframe===!0?(Et.setLineWidth(J.wireframeLinewidth*ge()),Oe.setMode(U.LINES)):Oe.setMode(U.TRIANGLES);else if(Q.isLine){let Nn=J.linewidth;Nn===void 0&&(Nn=1),Et.setLineWidth(Nn*ge()),Q.isLineSegments?Oe.setMode(U.LINES):Q.isLineLoop?Oe.setMode(U.LINE_LOOP):Oe.setMode(U.LINE_STRIP)}else Q.isPoints?Oe.setMode(U.POINTS):Q.isSprite&&Oe.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Nn=Q._multiDrawStarts,kt=Q._multiDrawCounts,Vn=Q._multiDrawCount,Ce=Ut?E.get(Ut).bytesPerElement:1,nr=Bt.get(J).currentProgram.getUniforms();for(let Un=0;Un<Vn;Un++)nr.setValue(U,"_gl_DrawID",Un),Oe.render(Nn[Un]/Ce,kt[Un])}else if(Q.isInstancedMesh)Oe.renderInstances(Gt,nn,Q.count);else if(st.isInstancedBufferGeometry){let Nn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,kt=Math.min(st.instanceCount,Nn);Oe.renderInstances(Gt,nn,kt)}else Oe.render(Gt,nn)};function cp(T,B,st,J){G!==null&&T.isNodeMaterial&&G.setObject(J,T),Mt===!0&&W.setState(T,st,!1),T.transparent===!0&&T.side===Be&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Qa(T,B,J),T.side=Os,T.needsUpdate=!0,Qa(T,B,J),T.side=Be):Qa(T,B,J)}this.compile=function(T,B,st=null){st===null&&(st=T),G!==null&&G.renderStart(T,B,st),b=F.get(st),b.init(B),S.push(b),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),T!==st&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),Lt=this.localClippingEnabled,Mt=W.init(this.clippingPlanes,Lt),Mt===!0&&W.setGlobalState(this.clippingPlanes,B),G!==null&&ot.render(b.state.shadowsArray,st,B);let J=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Rt=Q.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){let Ct=Rt[zt];cp(Ct,st,B,Q),J.add(Ct)}else cp(Rt,st,B,Q),J.add(Rt)}),b=S.pop(),G!==null&&G.renderEnd(),J},this.compileAsync=function(T,B,st=null){let J=this.compile(T,B,st);return new Promise(Q=>{function Rt(){if(J.forEach(function(zt){let Ut=Bt.get(zt).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(zt)}),J.size===0){Q(T);return}setTimeout(Rt,10)}oe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Lu=null;function Og(T){Lu&&Lu(T)}function hp(){er.stop()}function up(){er.start()}let er=new S0;er.setAnimationLoop(Og),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(T){Lu=T,vt.setAnimationLoop(T),T===null?er.stop():er.start()},vt.addEventListener("sessionstart",hp),vt.addEventListener("sessionend",up),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(T,B);let st=vt.enabled===!0&&vt.isPresenting===!0,J=C!==null&&(ht===null||st)&&C.begin(A,ht);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(B),B=vt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,ht),b=F.get(T,S.length),b.init(B),b.state.textureUnits=Wt.getTextureUnits(),S.push(b),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?wt.setFromArrayCamera(B):ct.setFromProjectionMatrix(yt,li,B.reversedDepth),Lt=this.localClippingEnabled,Mt=W.init(this.clippingPlanes,Lt),w=L.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&Du(zt,B,-1/0,A.sortObjects)}Du(T,B,0,A.sortObjects),w.finish(),G!==null&&G.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(St,Jt),ie=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ie&&dt.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&W.beginShadows();let Q=b.state.shadowsArray;if(ot.render(Q,T,B),Mt===!0&&W.endShadows(),(J&&C.hasRenderPass())===!1){let zt=w.opaque,Ct=w.transmissive;if(b.setupLights(),B.isArrayCamera){let Ut=B.cameras;if(Ct.length>0)for(let Zt=0,se=Ut.length;Zt<se;Zt++){let xe=Ut[Zt];dp(zt,Ct,T,xe)}ie&&dt.render(T);for(let Zt=0,se=Ut.length;Zt<se;Zt++){let xe=Ut[Zt];fp(w,T,xe,xe.viewport)}}else Ct.length>0&&dp(zt,Ct,T,B),ie&&dt.render(T),fp(w,T,B)}ht!==null&&q===0&&(Wt.updateMultisampleRenderTarget(ht),Wt.updateRenderTargetMipmap(ht)),J&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),xt.resetDefaultState(),K=-1,O=null,S.pop(),S.length>0?(b=S[S.length-1],Wt.setTextureUnits(b.state.textureUnits),Mt===!0&&W.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,G!==null&&G.renderEnd()};function Du(T,B,st,J){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)st=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let zt=B.isArrayCamera?wt:ct;if(!T.frustumCulled||T.intersectsFrustum(zt)){J&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);let Ct=gt.update(T),Ut=T.material;Ut.visible&&w.push(T,Ct,Ut,st,Ft.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=B.isArrayCamera?wt:ct;if(!T.frustumCulled||T.intersectsFrustum(zt)){let Ct=gt.update(T),Ut=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ft.copy(Ct.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(Ut)){let Zt=Ct.groups;for(let se=0,xe=Zt.length;se<xe;se++){let Gt=Zt[se],de=Ut[Gt.materialIndex];de&&de.visible&&w.push(T,Ct,de,st,Ft.z,Gt,B)}}else Ut.visible&&w.push(T,Ct,Ut,st,Ft.z,null,B)}}}let Rt=T.children;for(let zt=0,Ct=Rt.length;zt<Ct;zt++)Du(Rt[zt],B,st,J)}function fp(T,B,st,J){let{opaque:Q,transmissive:Rt,transparent:zt}=T;b.setupLightsView(st),Mt===!0&&W.setGlobalState(A.clippingPlanes,st),J&&Et.viewport(Y.copy(J)),Q.length>0&&Dl(Q,B,st),Rt.length>0&&Dl(Rt,B,st),zt.length>0&&Dl(zt,B,st),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function dp(T,B,st,J){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Gt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new en(1,1,{generateMipmaps:!0,type:Gt?bn:Zn,minFilter:br,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Rt=b.state.transmissionRenderTarget[J.id],zt=J.viewport||Y;Rt.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let Ct=A.getRenderTarget(),Ut=A.getActiveCubeFace(),Zt=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(k),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),ie&&dt.render(st);let se=A.toneMapping;A.toneMapping=ui;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Mt===!0&&W.setGlobalState(A.clippingPlanes,J),Dl(T,st,J),Wt.updateMultisampleRenderTarget(Rt),Wt.updateRenderTargetMipmap(Rt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let de=0,nn=B.length;de<nn;de++){let He=B[de],{object:Oe,geometry:Nn,material:kt,group:Vn}=He;if(kt.side===Be&&Oe.layers.test(J.layers)){let Ce=kt.side;kt.side=Mn,kt.needsUpdate=!0,pp(Oe,st,J,Nn,kt,Vn),kt.side=Ce,kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Wt.updateMultisampleRenderTarget(Rt),Wt.updateRenderTargetMipmap(Rt))}A.setRenderTarget(Ct,Ut,Zt),A.setClearColor(k,ft),xe!==void 0&&(J.viewport=xe),A.toneMapping=se}function Dl(T,B,st){let J=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,Rt=T.length;Q<Rt;Q++){let zt=T[Q],{object:Ct,geometry:Ut,group:Zt}=zt,se=zt.material;se.allowOverride===!0&&J!==null&&(se=J),Ct.layers.test(st.layers)&&pp(Ct,B,st,Ut,se,Zt)}}function pp(T,B,st,J,Q,Rt){G!==null&&Q.isNodeMaterial&&G.setObject(T,Q),T.onBeforeRender(A,B,st,J,Q,Rt),T.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(A,B,st,J,T,Rt),Q.transparent===!0&&Q.side===Be&&Q.forceSinglePass===!1?(Q.side=Mn,Q.needsUpdate=!0,A.renderBufferDirect(st,B,J,Q,T,Rt),Q.side=Os,Q.needsUpdate=!0,A.renderBufferDirect(st,B,J,Q,T,Rt),Q.side=Be):A.renderBufferDirect(st,B,J,Q,T,Rt),T.onAfterRender(A,B,st,J,Q,Rt)}function mp(T){let B=0;for(let st of T)st.texture!==null&&B++;return B}function Qa(T,B,st){B.isScene!==!0&&(B=jt);let J=Bt.get(T),Q=b.state.lights,Rt=b.state.shadowsArray,zt=Q.state.version,Ct=lt.getParameters(T,Q.state,Rt,B,st,b.state.lightProbeGridArray),Ut=lt.getProgramCacheKey(Ct),Zt=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let se=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=R.get(T.envMap||J.environment,se),J.envMapRotation=J.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",ue),Zt=new Map,J.programs=Zt,J.programVariants=new Map);let xe=Zt.get(Ut);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===zt)return xp(T,Ct),xe}else Ct.uniforms=lt.getUniforms(T),G!==null&&T.isNodeMaterial&&G.build(T,st,Ct),T.onBeforeCompile(Ct,A),xe=lt.acquireProgram(Ct,Ut),Zt.set(Ut,xe),J.uniforms=Ct.uniforms;let Gt=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=W.uniform),xp(T,Ct),J.needsLights=Hg(T),J.lightsStateVersion=zt,J.needsLights&&(Gt.ambientLightColor.value=Q.state.ambient,Gt.sunLights.value=Q.state.sun,Gt.sunLightShadows.value=Q.state.sunShadow,Gt.directionalLights.value=Q.state.directional,Gt.directionalLightShadows.value=Q.state.directionalShadow,Gt.spotLights.value=Q.state.spot,Gt.spotLightShadows.value=Q.state.spotShadow,Gt.rectAreaLights.value=Q.state.rectArea,Gt.ltc_1.value=Q.state.rectAreaLTC1,Gt.ltc_2.value=Q.state.rectAreaLTC2,Gt.pointLights.value=Q.state.point,Gt.pointLightShadows.value=Q.state.pointShadow,Gt.hemisphereLights.value=Q.state.hemi,Gt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Gt.sunShadowCascade.value=Q.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Q.state.spotLightMatrix,Gt.spotLightMap.value=Q.state.spotLightMap,Gt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=mp(b.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function Bg(T,B,st,J,Q){let Rt=Bt.get(T),zt=Rt.currentProgram.id+","+J+","+Q,Ct=Rt.programVariants.get(zt);return Ct===void 0?(Ct=Qa(T,B,st),Rt.programVariants.set(zt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=Q),Ct}function gp(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=ya.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function xp(T,B){let st=Bt.get(T);st.outputColorSpace=B.outputColorSpace,st.batching=B.batching,st.batchingColor=B.batchingColor,st.instancing=B.instancing,st.instancingColor=B.instancingColor,st.instancingMorph=B.instancingMorph,st.skinning=B.skinning,st.morphTargets=B.morphTargets,st.morphNormals=B.morphNormals,st.morphColors=B.morphColors,st.morphTargetsCount=B.morphTargetsCount,st.numClippingPlanes=B.numClippingPlanes,st.numIntersection=B.numClipIntersection,st.vertexAlphas=B.vertexAlphas,st.vertexTangents=B.vertexTangents,st.toneMapping=B.toneMapping}function zg(T,B,st,J,Q){B.isScene!==!0&&(B=jt),Wt.resetTextureUnits();let Rt=B.fog,zt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Ct=ht===null?A.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ve.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Zt=R.get(J.envMap||zt,Ut),se=J.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,xe=!!st.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Gt=!!st.morphAttributes.position,de=!!st.morphAttributes.normal,nn=!!st.morphAttributes.color,He=ui;J.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(He=A.toneMapping);let Oe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Nn=Oe!==void 0?Oe.length:0,kt=Bt.get(J),Vn=b.state.lights;if(Mt===!0&&(Lt===!0||T!==O)){let qe=T===O&&J.id===K;W.setState(J,T,qe)}let Ce=!1,nr=!1;J.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Vn.state.version||Q.isBatchedMesh&&kt.batching===!1||!Q.isBatchedMesh&&kt.batching===!0||Q.isBatchedMesh&&kt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&kt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&kt.instancing===!1||!Q.isInstancedMesh&&kt.instancing===!0||Q.isSkinnedMesh&&kt.skinning===!1||!Q.isSkinnedMesh&&kt.skinning===!0||Q.isInstancedMesh&&kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&kt.instancingMorph===!1&&Q.morphTexture!==null||kt.envMap!==Zt||J.fog===!0&&kt.fog!==Rt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==W.numPlanes||kt.numIntersection!==W.numIntersection)||kt.vertexAlphas!==se||kt.vertexTangents!==xe||kt.morphTargets!==Gt||kt.morphNormals!==de||kt.morphColors!==nn||kt.morphTargetsCount!==Nn||kt.numLightProbeGrids!==mp(b.state.lightProbeGridArray)?Ce=!0:(kt.outputColorSpace!==Ct||kt.toneMapping!==He)&&(nr=!0):(Ce=!0,kt.__version=J.version);let Un=kt.currentProgram;(Ce===!0||nr===!0)&&(Un=nr===!0?Bg(J,B,Q,Ct,He):Qa(J,B,Q),G&&J.isNodeMaterial&&G.onUpdateProgram(J,Un,kt));let Nl=!1,Ss=!1,ir=!1,Se=Un.getUniforms(),An=kt.uniforms;if(Et.useProgram(Un.program)&&(Nl=!0,Ss=!0,ir=!0),J.id!==K&&(K=J.id,Ss=!0),Nl||O!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(U,"projectionMatrix",T.projectionMatrix),Se.setValue(U,"viewMatrix",T.matrixWorldInverse);let xn=Se.map.cameraPosition;xn!==void 0&&xn.setValue(U,Yt.setFromMatrixPosition(T.matrixWorld)),Ee.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,Ss=!0,ir=!0)}if(kt.needsLights&&(Vn.state.sunShadowMap.length>0&&Se.setValue(U,"sunShadowMap",Vn.state.sunShadowMap,Wt),Vn.state.directionalShadowMap.length>0&&Se.setValue(U,"directionalShadowMap",Vn.state.directionalShadowMap,Wt),Vn.state.spotShadowMap.length>0&&Se.setValue(U,"spotShadowMap",Vn.state.spotShadowMap,Wt),Vn.state.pointShadowMap.length>0&&Se.setValue(U,"pointShadowMap",Vn.state.pointShadowMap,Wt)),Q.isSkinnedMesh){Se.setOptional(U,Q,"bindMatrix"),Se.setOptional(U,Q,"bindMatrixInverse");let qe=Q.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Se.setValue(U,"boneTexture",qe.boneTexture,Wt))}Q.isBatchedMesh&&(Se.setOptional(U,Q,"batchingTexture"),Se.setValue(U,"batchingTexture",Q._matricesTexture,Wt),Se.setOptional(U,Q,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",Q._indirectTexture,Wt),Se.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",Q._colorsTexture,Wt));let gi=st.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&P.update(Q,st,Un),(Ss||kt.receiveShadow!==Q.receiveShadow)&&(kt.receiveShadow=Q.receiveShadow,Se.setValue(U,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=ob()),Ss){if(Se.setValue(U,"toneMappingExposure",A.toneMappingExposure),kt.needsLights&&kg(An,ir),Rt&&J.fog===!0&&Tt.refreshFogUniforms(An,Rt),Tt.refreshMaterialUniforms(An,J,at,it,b.state.transmissionRenderTarget[T.id]),kt.needsLights&&kt.numLightProbeGrids>0){let qe=v,xn=0;for(let Ni of b.state.lightProbeGridArray)Ni.texture!==null&&(qe.textures[xn]=Ni.texture,qe.min[xn]=Ni.boundingBox.min,qe.max[xn]=Ni.boundingBox.max,qe.resolution[xn]=Ni.resolution,qe.intensity[xn]=Ni.intensity,xn++);for(let Ni in qe)qe[Ni].length=xn;An.probesSH.value=qe.textures,An.probesMin.value=qe.min,An.probesMax.value=qe.max,An.probesResolution.value=qe.resolution,An.probesIntensity.value=qe.intensity}ya.upload(U,gp(kt),An,Wt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ya.upload(U,gp(kt),An,Wt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(U,"center",Q.center),Se.setValue(U,"modelViewMatrix",Q.modelViewMatrix),Se.setValue(U,"normalMatrix",Q.normalMatrix),Se.setValue(U,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let qe=J.uniformsGroups;for(let xn=0,Ni=qe.length;xn<Ni;xn++){let _p=qe[xn];bt.update(_p,Un),bt.bind(_p,Un)}}return Un}function kg(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Hg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(T,B,st){let J=Bt.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=B,Bt.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:st,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let st=Bt.get(T);st.__webglFramebuffer=B,st.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,st=0){ht=T,et=B,q=st;let J=null,Q=!1,Rt=!1;if(T){let Ct=Bt.get(T);if(Ct.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(U.FRAMEBUFFER,Ct.__webglFramebuffer),Y.copy(T.viewport),tt.copy(T.scissor),mt=T.scissorTest,Et.viewport(Y),Et.scissor(tt),Et.setScissorTest(mt),K=-1;return}else if(Ct.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(Ct.__hasExternalTextures)Wt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let se=T.depthTexture;if(Ct.__boundDepthTexture!==se){if(se!==null&&Bt.has(se)&&(T.width!==se.image.width||T.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);let Zt=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?J=Zt[B][st]:J=Zt[B],Q=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?J=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?J=Zt[st]:J=Zt,Y.copy(T.viewport),tt.copy(T.scissor),mt=T.scissorTest}else Y.copy(At).multiplyScalar(at).round(),tt.copy(Pt).multiplyScalar(at).round(),mt=ne;if(st!==0&&(J=D),Et.bindFramebuffer(U.FRAMEBUFFER,J)&&Et.drawBuffers(T,J),Et.viewport(Y),Et.scissor(tt),Et.setScissorTest(mt),Q){let Ct=Bt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,st)}else if(Rt){let Ct=B;for(let Ut=0;Ut<T.textures.length;Ut++){let Zt=Bt.get(T.textures[Ut]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ut,Zt.__webglTexture,st,Ct)}}else if(T!==null&&st!==0){let Ct=Bt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ct.__webglTexture,st)}K=-1};function vp(T){let B=Bt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Ee.textureFormatReadable(T.format),B.__typeReadable=Ee.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,st,J,Q,Rt,zt,Ct=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Zt=Et.getBoundFramebuffer(U.READ_FRAMEBUFFER);Et.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);try{let se=T.textures[Ct],xe=se.format,Gt=se.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct);let de=vp(se);if(de.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-J&&st>=0&&st<=T.height-Q&&U.readPixels(B,st,J,Q,pt.convert(xe),pt.convert(Gt),Rt)}finally{Et.bindFramebuffer(U.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(T,B,st,J,Q,Rt,zt,Ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(B>=0&&B<=T.width-J&&st>=0&&st<=T.height-Q){let Zt=Et.getBoundFramebuffer(U.READ_FRAMEBUFFER);Et.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let se=T.textures[Ct],xe=se.format,Gt=se.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct);let de=vp(se);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,nn),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),U.readPixels(B,st,J,Q,pt.convert(xe),pt.convert(Gt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(U.READ_FRAMEBUFFER,Zt);let He=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qm(U,He,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,nn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(nn),U.deleteSync(He),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,st=0){let J=Math.pow(2,-st),Q=Math.floor(T.image.width*J),Rt=Math.floor(T.image.height*J),zt=B!==null?B.x:0,Ct=B!==null?B.y:0;Wt.setTexture2D(T,0),Et.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,st,0,0,zt,Ct,Q,Rt),Et.unbindTexture()},this.copyTextureToTexture=function(T,B,st=null,J=null,Q=0,Rt=0){let zt,Ct,Ut,Zt,se,xe,Gt,de,nn,He=T.isCompressedTexture?T.mipmaps[Rt]:T.image;if(st!==null)zt=st.max.x-st.min.x,Ct=st.max.y-st.min.y,Ut=st.isBox3?st.max.z-st.min.z:1,Zt=st.min.x,se=st.min.y,xe=st.isBox3?st.min.z:0;else{let Se=Math.pow(2,-Q);zt=Math.floor(T.width*Se),Ct=Math.floor(T.height*Se),T.isDataArrayTexture?Ut=He.depth:T.isData3DTexture?Ut=Math.floor(He.depth*Se):Ut=1,Zt=0,se=0,xe=0}J!==null?(Gt=J.x,de=J.y,nn=J.z):(Gt=0,de=0,nn=0);let Oe=pt.convert(B.format),Nn=pt.convert(B.type),kt;B.isData3DTexture?(Wt.setTexture3D(B,0),kt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),kt=U.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),kt=U.TEXTURE_2D),Et.activeTexture(U.TEXTURE0),Et.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),Et.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Et.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Vn=Et.getParameter(U.UNPACK_ROW_LENGTH),Ce=Et.getParameter(U.UNPACK_IMAGE_HEIGHT),nr=Et.getParameter(U.UNPACK_SKIP_PIXELS),Un=Et.getParameter(U.UNPACK_SKIP_ROWS),Nl=Et.getParameter(U.UNPACK_SKIP_IMAGES);Et.pixelStorei(U.UNPACK_ROW_LENGTH,He.width),Et.pixelStorei(U.UNPACK_IMAGE_HEIGHT,He.height),Et.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),Et.pixelStorei(U.UNPACK_SKIP_ROWS,se),Et.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let Ss=T.isDataArrayTexture||T.isData3DTexture,ir=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Se=Bt.get(T),An=Bt.get(B),gi=Bt.get(Se.__renderTarget),qe=Bt.get(An.__renderTarget);Et.bindFramebuffer(U.READ_FRAMEBUFFER,gi.__webglFramebuffer),Et.bindFramebuffer(U.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let xn=0;xn<Ut;xn++)Ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,Q,xe+xn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(B).__webglTexture,Rt,nn+xn)),U.blitFramebuffer(Zt,se,Zt+zt,se+Ct,Gt,de,Gt+zt,de+Ct,U.DEPTH_BUFFER_BIT,U.NEAREST);Et.bindFramebuffer(U.READ_FRAMEBUFFER,null),Et.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||Bt.has(T)){let Se=Bt.get(T),An=Bt.get(B);Et.bindFramebuffer(U.READ_FRAMEBUFFER,X),Et.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let gi=0;gi<Ut;gi++)Ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,Q,xe+gi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,Q),ir?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,An.__webglTexture,Rt,nn+gi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,An.__webglTexture,Rt),Q!==0?U.blitFramebuffer(Zt,se,Zt+zt,se+Ct,Gt,de,Gt+zt,de+Ct,U.COLOR_BUFFER_BIT,U.NEAREST):ir?U.copyTexSubImage3D(kt,Rt,Gt,de,nn+gi,Zt,se,zt,Ct):U.copyTexSubImage2D(kt,Rt,Gt,de,Zt,se,zt,Ct);Et.bindFramebuffer(U.READ_FRAMEBUFFER,null),Et.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ir?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(kt,Rt,Gt,de,nn,zt,Ct,Ut,Oe,Nn,He.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,Rt,Gt,de,nn,He.width,He.height,Ut,Oe,He.data):U.texSubImage3D(kt,Rt,Gt,de,nn,zt,Ct,Ut,Oe,Nn,He):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Rt,Gt,de,zt,Ct,Oe,Nn,He.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Rt,Gt,de,He.width,He.height,Oe,He.data):U.texSubImage2D(U.TEXTURE_2D,Rt,Gt,de,zt,Ct,Oe,Nn,He);Et.pixelStorei(U.UNPACK_ROW_LENGTH,Vn),Et.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce),Et.pixelStorei(U.UNPACK_SKIP_PIXELS,nr),Et.pixelStorei(U.UNPACK_SKIP_ROWS,Un),Et.pixelStorei(U.UNPACK_SKIP_IMAGES,Nl),Rt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(kt),Et.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){et=0,q=0,ht=null,Et.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ks={};Vg(ks,{CAST:()=>rl,GIMS:()=>$h,HG:()=>Ci,ITEMS:()=>F0,L:()=>Ri,MUTS:()=>ll,Match:()=>al,NET:()=>di,NEXT:()=>Yh,POWER_T:()=>O0,RB:()=>qh,SERV:()=>wa,W:()=>ii,ballStep:()=>_d,clamp:()=>$e,kindOf:()=>ol,predict:()=>vd,side:()=>En,solve:()=>Xh});var ii=6.6,Ri=13,Ci=3.5,di=.95,wa=8.6,qh=.19,Sa=11,$e=(i,t,e)=>i<t?t:i>e?e:i,En=i=>i?-1:1,Je=Math.hypot,rl=[{id:"gorila",st:[2,5,3,2,2]},{id:"rana",st:[4,3,3,3,5]},{id:"zorro",st:[5,4,3,4,3]},{id:"elefante",st:[1,5,5,3,1]},{id:"pulpo",st:[2,2,5,4,2]},{id:"pinguino",st:[4,2,2,4,2]},{id:"camaleon",st:[3,3,3,5,4]},{id:"panda",st:[3,4,2,3,2]}],ol=i=>rl.find(t=>t.id===i)||rl[0],Yh={gorila:1,rana:1,camaleon:1,panda:1},ll=["ice","moon","turbo","giant","mini","bomb","fat","coco","ban"],F0=["star","bomb","big","small","ban","x2","coco"],$h={playa:"ola",selva:"seta",nieve:"bola",feria:"pin"},N0=i=>i>1?1+(i-1)*.55:.5+i*.5,U0=i=>i>1?1-(i-1)*.1:1+(1-i)*.3,O0={zorro:7,elefante:4,pulpo:6.8,pinguino:3.7};function _d(i,t){let e=i.p[2],n="";i.v[1]-=Sa*t,i.p=[i.p[0]+i.v[0]*t,i.p[1]+i.v[1]*t,i.p[2]+i.v[2]*t];let s=i.p,r=i.v;if(!i.out){(e*s[2]<0||e!==0&&s[2]===0)&&(s[1]<.95+.19*.2?(s[2]=Math.sign(e)*.06,r[2]*=-.16,r[0]*=.4,r[1]=Math.min(r[1],0)*.5,n="net"):s[1]<.95+.19*.9&&(r[2]*=.72,r[1]=Math.max(r[1],1.6),n="cord"));for(let[o,l]of[[0,6.6],[2,13]])Math.abs(s[o])>l-.19&&s[o]*r[o]>0&&(s[1]<3.5?(s[o]=Math.sign(s[o])*(l-.19),r[o]*=-.76,r[2-o]*=.93,r[1]*=.96,n="wall"):Math.abs(s[o])>l+.19&&(i.out=!0,n="out"))}let a=i.out?-1.2:0;if(s[1]<a+.19&&r[1]<0){s[1]=a+.19;let o=i.spin||[.74,.84];r[1]=-r[1]*(i.n?.7:o[0]);let l=i.n?.8:o[1];r[0]*=l,r[2]*=l,i.n=(i.n||0)+1,n="floor"}return n}var xd=1/120;function vd(i,t=0){let e={p:i.p.slice(),v:i.v.slice(),spin:i.spin,out:i.out,n:i.n||0},n=[],s=t,r=null;for(let a=0;a<480;a++){a%2===0&&n.push({p:e.p,v:e.v.slice(),t:a*xd,n:s});let o=_d(e,xd);if(o==="floor"&&(s++,r||(r={p:e.p.slice(),t:a*xd}),s-t>=2||e.out||s>=2)||o==="out")break}return{pts:n,land:r}}function Xh(i,t,e,n,s=.3){for(;;n+=.025){let r=[(t-i[0])/n,(.19-i[1])/n+Sa*n/2,(e-i[2])/n];if(i[2]*e>=0||n>2.6)return{v:r,T:n};let a=-i[2]/r[2];if(i[1]+r[1]*a-Sa*a*a/2>.95+.19+s)return{v:r,T:n}}}var lb=[0,15,30,40],al=class{constructor({cast:t,games:e=2,rng:n=Math.random,mod:s="",home:r=t.length/2,rule:a={type:"sets"},mut:o="",items:l=["star"],gim:c=""}={}){let h=[r,t.length-r],p=/target|coins|rally/.test(a.type),u=a.type==="boss";Object.assign(this,{rule:a,many:p,items:l===1?F0:l,count:0,goal:a.to||0,clock:a.time||0,hp:[3,a.hp||0],win:-1,haz:[],coins:[],tgts:[],fuse:0,x2:1,atk:5,rain:2,spun:0}),Object.assign(this,{rng:n,need:e,pts:[0,0],games:[0,0],events:[],over:!1,t:0,server:0,rally:0,longest:0,played:0,fx:[],phase:"intro",phaseT:0}),this.size=r,this.gim=c,this.gz=[],this.wave=null,this.gt=3,this.men=t.map((f,d)=>{let _=ol(f),[g,m,y,M,v]=_.st,w=d<r?0:1;return{id:d,team:w,slot:w?d-r:d,sz:1,sz0:1,szT:0,slip:0,combo:0,boss:u&&w?1:0,kind:_.id,speed:4.3+g*.38+(h[w]===1?1.3:0),power:m,reach:1.02+y*.12,control:M,jump:2.35+v*.16,energy:25,assist:0,help:0,stats:{hit:0,win:0,smash:0,fail:0,pow:0,best:0}}}),s&&(this.men[0][s]+=s==="reach"?.12:1),this.ball={p:[0,1,0],v:[0,0,0],held:0},this.order=p?t.map((f,d)=>d).slice(r):Array.from({length:Math.max(...h)*2},(f,d)=>d%2?r+(d>>1)%h[1]:(d>>1)%h[0]),this.sv=0,this.setMut(o,!0),this.setup()}emit(t,e){this.events.push({type:t,...e})}resize(t,e,n=0){t.reach*=N0(e)/N0(t.sz),t.speed*=U0(e)/U0(t.sz),t.sz=e,t.szT=n}setMut(t,e){this.mut=t,Sa=t==="moon"?6:11;for(let n of this.men)n.sz0=(n.boss?1.85:1)*(t==="giant"?1.5:t==="mini"?.62:1),this.resize(n,n.sz0);e||this.emit("mut",{k:t})}get heat(){return this.rule.type==="rally"?$e(this.count/this.goal,0,1):$e((this.rally-3)/10,0,1)}get stars(){let{type:t,to:e,time:n}=this.rule;return this.win!==0?0:t==="points"?this.pts[1]<=e*.34?3:this.pts[1]<=e*.67?2:1:t==="boss"||t==="rally"?$e(this.hp[0],1,3):this.many?this.clock>=n*.4?3:this.clock>=n*.18?2:1:3}get serverId(){return this.order[this.sv%this.order.length]}label(t){if(this.rule.type!=="sets")return String(this.pts[t]);let[e,n]=this.pts;return e>=3&&n>=3?"40":String(lb[Math.min(3,this.pts[t])])}get golden(){return this.rule.type==="sets"&&this.pts[0]===3&&this.pts[1]===3}setup(){let t=!1;if(this.rule.wheel&&this.played&&this.played%2===0&&this.spun!==this.played){this.spun=this.played;let a=ll.filter(l=>l!==this.mut&&!(this.past||[]).includes(l)),o=a[Math.floor(this.rng()*a.length)];this.past=[...this.past||[],o].slice(-5),this.setMut(o),t=!0}let e=this.men[this.serverId],n=this.rule.type==="sets"?this.pts[0]+this.pts[1]:this.played,s=n%2===0?1:-1;this.boxX=-s*En(e.team),this.receiver=null;let r=s*En(e.team);for(let a of this.men){let o=En(a.team),l,c,h=this.men.filter(p=>p.team===a.team);if(a.team===e.team)a===e?(l=r*3,c=10):(l=-r*2.6,c=3.4);else{let p=h.length===1?h[0]:h[(n+(a.team?1:0))%2];a===p?(l=-r*3.5,c=10.6,this.receiver=a.id):(l=r*3,c=7)}Object.assign(a,{x:l,z:c*o,y:0,vx:0,vz:0,vy:0,home:Math.sign(l)||1,want:"",wantT:0,charge:0,hitT:9,swing:null,stun:0,slow:0,dive:0,diveD:[0,0],rest:0,sup:!1,fast:0,prev:{},mood:0,slip:0,combo:a.combo||0}),a.sz!==a.sz0&&this.resize(a,a.sz0)}if(this.haz=[],this.x2=1,this.fuse=this.mut==="bomb"?7+this.rng()*5:0,this.fuse0=this.fuse,this.rain=1.6,this.rainOn=0,this.atk=3.5+this.rng()*2,this.mut==="ban")for(let a of[0,1])this.bananas(a,3);{let a=this.rng;if(this.gz=[],this.wave=null,this.gt=2.2+a()*2.5,this.gim==="seta")for(let o of[0,1])for(let l of[-1,1])this.gz.push({k:"seta",x:l*(1.5+a()*3.4),z:En(o)*(4+a()*5.4),s:9});if(this.gim==="pin")for(let o of[0,1])this.gz.push({k:"pin",x0:(o?1:-1)*2.9,x:(o?1:-1)*2.9,y:1.75+a()*.35,z:0,f:a()*6,s:9})}this.star=null,this.starT=this.rule.type==="sets"?2.5+this.rng()*5:1.2+this.rng()*2,this.fx=[],this.phase="serve",this.phaseT=t?-1.5:0,this.rally=0,this.last=-1,this.lastId=-1,this.bounces=0,this.path=null,this.serve=!0,this.volleyed=!1,this.ball={p:[e.x+.5*En(e.team),.95,e.z-.3*En(e.team)],v:[0,0,0],held:1,big:0,hid:0,n:0,spin:null,out:!1,team:-1,pow:""}}can(t){return this.phase==="play"&&this.last!==t&&!this.ball.out&&this.ball.p[2]*En(t)>-.15&&this.bounces<2&&!(this.serve&&this.bounces===0)}give(t,e){let n=t.energy;t.energy=Math.min(100,n+e),n<100&&t.energy>=100&&this.emit("ready",{id:t.id})}shoot(t,e){let n=this.ball,s=En(t.team),r=this.rng,a=$e(e.d/t.reach,0,1.4),o=$e(t.charge/.55,0,1),l=Je(t.vx,t.vz)<5,c=t.want||"hit",h=$e(t.ax||0,-1,1),p=(t.az||0)*-s,u=n.p[1]>1.95&&c==="hit"&&!e.dive,f=Math.abs(t.z)<5,d=n.big&&n.team!==t.team,_=t.sup,g=e.dive||d,m=!g&&o>.55&&a<.72&&l&&!t.slow,y,M,v,w=.28,b=[.74,.84],x=t.power*.02+o*.2+(m?.07:0);if(Math.abs(h)<.2&&!t.bot){let N=this.men.filter(D=>D.team!==t.team),G=N.reduce((D,X)=>D+X.x,0)/N.length;if(h=$e(-G/6.6,-.45,.45),this.tgts.length){let D=this.tgts.reduce((X,V)=>Math.abs(V.x-t.x)<Math.abs(X.x-t.x)?V:X);h=$e(D.x/(6.6*.85),-.95,.95)}else if(this.star&&this.star.t>.5&&this.rule.type!=="sets"){let D=Math.abs(n.p[2])/(Math.abs(n.p[2])+8.8);h=$e((n.p[0]+(this.star.x-n.p[0])/Math.max(.2,D))/(6.6*.85),-.95,.95)}}if(c==="lob"&&p>.45?(c="drop",y=h*6.6*.75,M=-s*2.3,v=.92,w=.16,b=[.6,.35]):c==="lob"?(y=h*6.6*.72,M=-s*(10.6+o*.7),v=1.85+o*.15,w=1.4,b=[.7,.7]):u?(c="smash",y=h*6.6*.85,M=-s*(f?6.2+o*1.4:8.3),v=(f?.5:.68)-x*.55,w=.07,b=[.86,.95],m&&Math.abs(t.z)<3.9&&a<.5&&t.power>2&&(b=[1.32,.72],M=-s*5,c="kick")):(c=f&&this.bounces===0?"volley":"drive",y=h*6.6*.85,M=-s*(c==="volley"?8+o*1.6:9.2+o*1.6),v=(c==="volley"?.7:.96)-x*1.15,w=.16),g&&(c=d&&!e.dive?"heavy":"dive",v=1.45,M=-s*7.6,y*=.6,w=.7,b=[.74,.8]),t.fast>0&&/drive|volley|smash/.test(c)&&(v*=.78,b=[.35,.8]),this.serve&&this.rally===0&&(c="serve"),!g&&c!=="serve"){let N=c==="lob"||c==="drop";N||(v*=1-this.heat*(this.rule.type==="sets"?.22:.32)),v*=this.mut==="turbo"?N?.92:.8:this.mut==="moon"?1.16:this.mut==="fat"?1.1:1}let S="";!t.bot&&c!=="serve"&&(t.combo=m?t.combo+1:0,t.combo>=3&&!_&&!/lob|drop/.test(c)&&(t.combo=0,S="fuego",v*=.74,b=[.55,.88],w=Math.min(w,.12),this.emit("fire",{id:t.id}))),_&&(S=t.kind,t.sup=!1,S==="gorila"&&(v=Math.min(v,.62),M=-s*7.4,b=[.7,.9],c="super"),S==="rana"&&(v=Math.min(v,.8),c="super"),S==="panda"&&(v=Math.max(.9,v),b=[.62,.75],c="super"),S==="camaleon"&&(c="super"));let C=((6-t.control)*.07+a*.3+(t.slow?.3:0)-o*.12)*(t.bot?.55+(t.err||0):.45);y+=(r()-.5)*2*C,M+=(r()-.5)*2.4*C,y=$e(y,-6.6+.5,6.6-.5),M=-s*$e(Math.abs(M),1.4,13-.8),t.bot&&c!=="serve"&&r()<t.wild*(.3+a*1.5+Je(...n.v)/22+(l?0:.4))&&(r()<.5?M-=s*3:(w=-.5,v*=.72));let{v:A}=Xh(n.p,y,M,Math.max(.36,v),w);this.launch(t,A,b,c,S,m)}launch(t,e,n,s,r,a){let o=this.ball,l=Je(...e);Object.assign(o,{v:e,spin:n,held:0,n:0,big:r==="panda"?1:0,hid:r==="camaleon"?1:0,pow:r,team:t.team,out:!1}),this.last=t.team,this.lastId=t.id,this.bounces=0,this.rally++,this.rally>1&&(this.serve=!1),this.hitAt=this.t,this.path=vd(o),this.pathT=0,t.stats.hit++,t.stats.best=Math.max(t.stats.best,l),(s==="smash"||s==="kick")&&t.stats.smash++,this.rule.type==="rally"&&!t.team&&this.count++;let c=o.p;t.swing={kind:s,side:c[0]>=t.x?1:-1,y:c[1],p:c.slice()},t.hitT=0,t.want="",t.charge=0,t.rest=s==="dive"?.55:s==="smash"||s==="kick"?.26:.14,this.give(t,a?17:s==="serve"?4:10),this.emit("hit",{id:t.id,team:t.team,kind:s,pow:r,perfect:a,v:l,p:c.slice()}),this.rule.type==="rally"&&this.count>=this.goal&&this.finish(1)}bananas(t,e){for(let n=0;n<e;n++)this.haz.push({k:"ban",team:t,x:(this.rng()-.5)*10,z:En(t)*(2.5+this.rng()*8),t:30})}drop(t,e,n,s=1.15){this.haz.push({k:"coco",team:t,x:$e(e,-6.6+.6,6.6-.6),z:$e(Math.abs(n),.8,13-.7)*En(t),t:s,t0:s})}take(t,e,n){let s=this.men.filter(a=>a.team!==e.team),r=this.men.filter(a=>a.team===e.team);if(this.emit(t==="star"?"star":"item",{k:t,id:e.id,team:e.team,p:n}),t==="star"&&this.give(e,50),t==="bomb"&&!this.fuse&&(this.fuse=this.fuse0=5.5+this.rng()*2),t==="x2"&&(this.x2=2),t==="ban"&&this.bananas(1-e.team,5),t==="coco"&&(this.rainOn=5,this.rainTeam=1-e.team,this.rain=.1),t==="big")for(let a of r)this.resize(a,a.sz0*1.5,9);if(t==="small")for(let a of s)this.resize(a,a.sz0*.58,9)}world(t){let e=this.ball,n=this.rng;for(let s of this.men)s.szT>0&&(s.szT-=t)<=0&&(this.resize(s,s.sz0),this.emit("back",{id:s.id}));for(let s of this.haz)if(s.t-=t,s.k==="bola"){if(s.w>0?s.w-=t:s.x+=s.v*t,s.x*s.v>(6.6+1.2)*Math.abs(s.v)&&(s.t=0),s.w<=0)for(let r of this.men)s.t>0&&r.y<.6&&r.stun<=0&&Je(r.x-s.x,r.z-s.z)<.95&&(s.t=0,r.stun=r.boss?.3:.85,r.slip=r.boss?0:.85,r.want="",this.emit("crash",{id:r.id,p:[s.x,.6,s.z]}))}else if(s.k==="ban")for(let r of this.men)s.t>0&&r.team===s.team&&r.y<.2&&r.slip<=0&&Je(r.x-s.x,r.z-s.z)<.55&&(s.t=0,r.stun=.85,r.slip=.85,r.want="",this.emit("slip",{id:r.id}));else if(s.t<=0){this.emit("coco",{p:[s.x,.2,s.z]});for(let r of this.men)r.team===s.team&&Je(r.x-s.x,r.z-s.z)<1.15&&(r.stun=r.boss?.4:.9,r.want="",this.emit("bonk",{id:r.id}))}if(this.gim&&this.place(t),this.haz.length&&(this.haz=this.haz.filter(s=>s.t>0)),this.rainOn>0&&(this.rainOn-=t),(this.mut==="coco"||this.rainOn>0)&&(this.rain-=t)<=0){let s=this.rainOn>0?this.men.filter(a=>a.team===this.rainTeam):this.men,r=s[Math.floor(n()*s.length)];this.rain=this.rainOn>0?.55:1.1+n()*.6,this.drop(r.team,r.x+r.vx*.5+(n()-.5)*2.4,r.z+(n()-.5)*2.4)}if(this.rule.type==="boss"&&(this.atk-=t)<=0){let s=this.men.find(r=>r.boss);this.atk=4.6-(1-this.hp[1]/this.rule.hp)*1.8+n(),this.emit("atk",{id:s.id});for(let r of this.men)if(!r.team)for(let a=0;a<2;a++)this.drop(0,r.x+(n()-.5)*(a?6:1.6),r.z+(n()-.5)*(a?5:1.6),1.2+a*.35)}if(this.fuse>0&&(this.fuse-=t)<=0){let s=e.p[2]>0?0:1;this.fuse=0,this.emit("boom",{p:e.p.slice(),team:s});for(let r of this.men)r.team===s&&(r.stun=1);this.point(1-s,"boom");return}if(this.rule.type==="coins"){for(;this.coins.length<3;){let s,r=0;do s={x:(n()-.5)*11,z:1.6+n()*9.4,t:0};while(r++<12&&(Je(s.x-this.men[0].x,s.z-this.men[0].z)<3.4||this.coins.some(a=>Je(a.x-s.x,a.z-s.z)<2.5)));this.coins.push(s)}for(let s of this.coins)if(s.t+=t,s.t>.3)for(let r of this.men)!r.team&&!s.got&&Je(r.x-s.x,r.z-s.z)<.85&&(s.got=1,this.score(s,"coin",[s.x,.8,s.z]));this.coins=this.coins.filter(s=>!s.got)}if(this.rule.type==="target"){for(;this.tgts.length<4;){let s=(n()-.5)*10;this.tgts.push({x:s,x0:s,y:.9+n()*1.5,z:-3-n()*7.5,c:Math.floor(n()*5),s:n()*6,t:0})}for(let s of this.tgts)s.t+=t,this.rule.move&&(s.x=$e(s.x0+Math.sin(s.t*1.1+s.s)*1.6,-6.6+.7,6.6-.7)),this.last===0&&s.t>.3&&Je(e.p[0]-s.x,e.p[1]-s.y,e.p[2]-s.z)<1.2&&(s.got=1,this.score(s,"popped",[s.x,s.y,s.z]));this.tgts=this.tgts.filter(s=>!s.got)}this.clock>0&&(this.clock-=t)<=0&&(this.clock=0,this.finish(0))}place(t){let e=this.ball,n=this.rng;for(let s of this.gz)s.s+=t;if(this.gim==="ola"){let s=this.wave;if(s){s.t+=t,s.t>1.1&&(s.x+=s.d*5.4*t);for(let r of this.men)!s.wet.includes(r.id)&&this.soaked(r)&&(s.wet.push(r.id),this.emit("splash",{id:r.id}));s.x*s.d>6.6+.6&&(this.wave=null,this.gt=5+n()*4)}else if((this.gt-=t)<=0){let r=n()<.5?1:-1;this.wave={d:r,x:-r*(6.6+.6),t:0,wet:[]},this.emit("wave",{d:r})}}if(this.gim==="bola"&&(this.gt-=t)<=0){let s=this.men[Math.floor(n()*this.men.length)],r=n()<.5?1:-1;this.gt=2.6+n()*2.2,this.haz.push({k:"bola",team:s.team,x:-r*(6.6+1.1),z:$e(Math.abs(s.z)+(n()-.5)*2,1.4,13-1.2)*En(s.team),v:r*6.6,w:1.05,t:9}),this.emit("roll",{d:r})}if(this.gim==="seta"){for(let s of this.men)if(s.hop=Math.max(0,(s.hop||0)-t),s.hop===0&&s.y===0&&s.vy===0&&s.dive<=0&&s.stun<=0){for(let r of this.gz)if(Je(s.x-r.x,s.z-r.z)<.62){s.vy=6.4,s.hop=1.4,r.s=0,this.emit("boing",{id:s.id,p:[r.x,.5,r.z]});break}}}if(this.gim==="pin"){for(let s of this.gz)if(s.x=s.x0+Math.sin(this.t*.8+s.f)*2.3,s.s>.5&&this.bounces===0&&this.last>=0&&Je(e.p[0]-s.x,e.p[1]-s.y,e.p[2])<.72+(e.big?.25:0)){s.s=0;let r=Math.sign(e.v[2])||1,{v:a}=Xh(e.p,(n()-.5)*9.4,r*(5+n()*5),.95,.12);e.v=a,e.spin=[.74,.84],this.redo(),this.give(this.men[this.lastId],14),this.emit("ping",{id:this.lastId,p:[s.x,s.y,0]})}}}soaked(t){let e=this.wave;return!!e&&e.t>1.1&&t.y<.5&&Math.abs(t.x-e.x)<1.05}redo(){this.path=vd(this.ball,this.bounces),this.pathT=this.t-this.hitAt}score(t,e,n){this.count++,this.emit(e,{p:n,c:t.c}),this.count>=this.goal&&this.finish(1)}finish(t){this.over||(this.over=!0,this.win=t?0:1,this.phase="point",this.phaseT=1.9,this.longest=Math.max(this.longest,this.rally),this.men.forEach(e=>{e.mood=e.team===this.win?1:-1}),this.emit("point",{team:this.win,why:t?"goal":"time",id:-1,by:-1,rally:this.rally,game:!1,end:!0,p:this.ball.p.slice()}))}power(t){if(t.energy<100||t.sup||this.phase!=="play")return!1;t.energy=0,t.stats.pow++;let e=this.men.filter(s=>s.team!==t.team),n=O0[t.kind];if(this.emit("power",{id:t.id,team:t.team,kind:t.kind}),Yh[t.kind])t.sup=!0;else if(t.kind==="zorro")t.fast=n;else if(t.kind==="pulpo")for(let s of[...e,null])this.fx.push({type:"ink",team:1-t.team,t:n,x:s?$e(s.x+(this.rng()-.5)*2,-6.6+1.4,6.6-1.4):(this.rng()-.5)*7,z:s?$e(s.z,-13+1.6,13-1.6):-En(t.team)*7,r:1.9});else this.fx.push({type:t.kind==="elefante"?"wind":"ice",team:1-t.team,t:n,x:0,z:0,r:0});return!0}move(t,e,n){t.hitT+=n,t.rest=Math.max(0,t.rest-n),t.fast=Math.max(0,t.fast-n),t.stun=Math.max(0,t.stun-n),t.slip=Math.max(0,t.slip-n);let s=En(t.team),r=e.mx||0,a=e.mz||0,o=Je(r,a);o>1&&(r/=o,a/=o),t.ax=e.ax===void 0?r:e.ax,t.az=e.az===void 0?a:e.az,t.slow=this.fx.some(m=>m.type==="ink"&&m.team===t.team&&Je(t.x-m.x,t.z-m.z)<m.r)?1:0;let l=this.mut==="ice"||t.slip>0||this.fx.some(m=>m.type==="ice"&&m.team===t.team),c=this.fx.find(m=>m.type==="wind"&&m.team===t.team),h=this.phase==="play"||this.phase==="point";e.power&&!t.prev.power&&this.power(t),t.prev.power=!!e.power;for(let m of["hit","lob"])e[m]&&!t.prev[m]&&t.stun<=0&&(t.want=m,t.wantT=0,t.charge=0),!e[m]&&t.prev[m]&&t.want===m&&(t.wantT=.001),t.prev[m]=!!e[m];if(t.want&&(t.charge+=n,!t.prev[t.want]&&(t.wantT+=n)>.5&&(t.want="",t.charge=0)),this.phase==="serve"){t.id===this.serverId&&(t.x=$e(t.x+r*3*n,Math.sign(t.x)>0?.7:-6.6+.8,Math.sign(t.x)>0?6.6-.8:-.7));return}let p=t.speed*(t.fast>0?1.75:1)*(t.slow?.42:1)*(t.want&&t.charge>.1?.8:1)*(t.rest>0?.35:1)*(this.phase==="point"?.35:1);(t.stun>0||!h)&&(p=0);let u=this.wave&&this.soaked(t);u&&(p*=.55);let f=r*p,d=a*p;if(t.dive>0)t.dive-=n,f=t.diveD[0],d=t.diveD[1],t.vx=f,t.vz=d;else{let m=(t.slip>0?5:l?this.mut==="ice"?13:5:t.y>0?14:52)*n,y=f-t.vx,M=d-t.vz,v=Je(y,M);v<=m?(t.vx=f,t.vz=d):(t.vx+=y/v*m,t.vz+=M/v*m)}c&&(t.vz+=s*30*n*(t.kind==="elefante"?.4:1)),u&&(t.x+=this.wave.d*2.7*n),t.x+=t.vx*n,t.z+=t.vz*n,(t.y>0||t.vy>0)&&(t.vy-=(this.mut==="moon"?10:17)*n,t.y=Math.max(0,t.y+t.vy*n),t.y===0&&(t.vy=0,this.emit("land",{id:t.id}))),t.x=$e(t.x,-6.6+.45,6.6-.45);let _=$e(t.z*s,.55,13-.45);_!==t.z*s&&l&&(t.vz*=-.4),t.z=_*s;let g=Je(t.vx,t.vz);t.run=g,h&&this.phase==="play"&&this.reachBall(t,n)}reachBall(t){if(!t.want||t.stun>0||t.rest>.2||!this.can(t.team))return;let e=this.ball,n=En(t.team),s=this.path&&this.path.pts;if(!s)return;let r=this.t-this.hitAt,a=Math.max(0,Math.round((r-this.pathT)*60)),o=t.z-n*.35;if(t.sup&&t.kind==="rana"){let f=Je(e.p[0]-t.x,e.p[2]-t.z);f<6.6&&(this.bounces>0||f<4)&&(this.emit("tongue",{id:t.id,p:e.p.slice()}),this.shoot(t,{d:0}));return}let l=1.75*(t.sz>1?1+(t.sz-1)*.7:.6+t.sz*.4),c=(f,d=t.y)=>{let _=f[1]-d,g=_>l?_-l:_<.35?(.35-_)*.5:0;return Je(f[0]-t.x,f[2]-o,g*1.2)};if(t.want==="hit"&&t.y===0&&t.vy===0&&t.dive<=0)for(let f=a+5;f<Math.min(s.length,a+17);f++){let d=s[f].p;if(d[1]<2.05||d[1]>t.jump+1.05||d[2]*n<0||Je(d[0]-t.x-t.vx*.15,d[2]-o-t.vz*.15)>t.reach*.8)continue;let _=(f-a)/60,g=$e(d[1]-1.75,.15,2);if(!(s[f].v[1]>1.5&&d[1]<2.6)){t.vy=Math.min(8.2,g/_+8.5*_),this.emit("jump",{id:t.id});break}}let h=c(e.p),p=s[a+1],u=p?c(p.p,Math.max(0,t.y+t.vy/60)):9;if(h<t.reach&&(u>=h-.004||h<.42)){if(e.p[1]>1.95&&t.y===0&&t.want==="hit"&&t.vy<=0&&e.v[1]>0)return;this.shoot(t,{d:h,dive:t.dive>0});return}if(t.dive<=0&&t.y===0){let f=99,d=0;for(let g=a;g<Math.min(s.length,a+26)&&!(s[g].p[2]*n<0||s[g].n>1);g++){let m=c(s[g].p);m<f&&(f=m,d=g)}let _=(d-a)/60;if(f<90&&_>.05&&_<.3&&d<a+25){let g=s[d].p,m=g[0]-t.x,y=g[2]-o,M=Je(m,y),v=t.reach*.85+t.run*_;if(M>v&&M<t.reach+2.5&&g[1]<1.9){let w=Math.min(13,M/Math.max(.12,_));t.dive=Math.max(_,.16)+.04,t.diveD=[m/M*w,y/M*w],this.emit("dive",{id:t.id})}}}}point(t,e){if(this.phase!=="play")return;let n=this.men[this.lastId],s=this.rule.type,r=t===0&&(this.x2>1||e==="boom"||e==="over"||n&&n.team===0&&(this.ball.pow||/smash|kick|super/.test((n.swing||{}).kind)))?2:1;this.fuse=0,this.longest=Math.max(this.longest,this.rally),this.played++,n&&(n.team===t?n.stats.win++:n.stats.fail++),this.men.forEach(c=>{c.mood=c.team===t?1:-1,c.sup=!1,this.give(c,c.team===t?6:16)});let a=!1,o=!1,l=1;this.phase="point",this.won=t,s==="sets"?(this.pts[t]++,this.pts[t]>=4&&(a=!0,this.games[t]++,this.pts=[0,0]),this.phaseT=a?2.8:1.9,o=this.games[t]>=this.need):(this.phaseT=this.many?1.05:1.45,s==="points"?(l=this.x2,this.pts[t]+=l,o=this.pts[t]>=this.rule.to):s==="boss"?(l=t?1:r,this.hp[1-t]=Math.max(0,this.hp[1-t]-l),o=this.hp[1-t]<=0):s==="rally"&&t&&(this.hp[0]--,o=this.hp[0]<=0)),o&&(this.win=t),this.emit("point",{team:t,why:e,id:n?n.id:-1,by:n?n.team:-1,rally:this.rally,game:a,end:o,val:l,p:this.ball.p.slice()}),o&&(this.over=!0,this.phaseT=s==="sets"?3:2.4),this.newGame=s==="sets"?a:this.many||this.played%2===0}touch(t){let e=this.ball,n=this.last,s=e.p[2]>0?0:1;if(t==="net"||t==="cord"){this.redo(),this.emit(t,{p:e.p.slice()});return}if(t==="out"){this.emit("over",{p:e.p.slice()}),this.bounces?this.point(n,"over"):this.point(1-n,"out");return}if(t==="wall"){this.emit("wall",{p:e.p.slice(),v:Je(...e.v)}),s!==n&&this.bounces===0&&this.point(1-n,"glass");return}if(this.bounces++,this.emit("bounce",{p:e.p.slice(),v:Math.abs(e.v[1]),n:this.bounces,side:s}),e.pow==="gorila"&&this.bounces===1){e.pow="",this.emit("quake",{p:e.p.slice()});for(let r of this.men)r.team!==n&&r.y<.3&&Je(r.x-e.p[0],r.z-e.p[2])<4.3&&(r.stun=.55,r.want="")}if(this.phase==="play")if(this.bounces===1){if(s===n)this.point(1-n,"net");else if(this.gim==="seta"){let r=this.gz.find(a=>Je(a.x-e.p[0],a.z-e.p[2])<1);if(r){r.s=0;let a=Math.sqrt(2*Sa*2.7);e.v=[e.v[0]*.5,a,e.v[2]*.5],this.redo(),this.emit("boing",{id:-1,p:[r.x,.5,r.z]})}}}else this.point(n,s===n?"back":"double")}step(t,e){this.t+=t,this.phase==="play"&&this.world(t),this.phaseT+=this.phase==="serve"?t:-t;let n=this.ball;for(let s of this.fx)s.t-=t;if(this.fx.length&&(this.fx=this.fx.filter(s=>s.t>0)),this.men.forEach((s,r)=>this.move(s,e[r]||{},t)),this.phase==="serve"){let s=this.men[this.serverId],r=En(s.team);if(n.p=[s.x+.42*r,.95,s.z-.35*r],this.phaseT>.5&&s.want||this.phaseT>(s.bot?2:this.rule.type==="sets"?9:6)){let a=$e(s.ax||0,-1,1),o=$e(s.charge/.5,0,1);if(s.prev[s.want]&&s.charge<.5)return;let l=Math.sign(this.boxX)*$e(3+a*Math.sign(this.boxX)*2.1,.8,5.2);s.want="hit",this.phase="play",this.phaseT=0;let{v:c}=Xh(n.p,l,-r*(5.6+o*1.5),1.08-o*.2-s.power*.015,.18);this.launch(s,c,[.72,.86],"serve","",!1),this.serve=!0}return}if(this.phase==="play"){let s=this.star;if(s)s.t-=t,this.last>=0&&Je(n.p[0]-s.x,n.p[1]-s.y,n.p[2]-s.z)<(this.rule.type==="sets"?.82:1.1)+(n.big?.3:0)?(this.star=null,this.starT=this.rule.type==="sets"?7+this.rng()*6:2.5+this.rng()*2.5,this.take(s.k||"star",this.men[this.lastId],[s.x,s.y,s.z])):s.t<=0&&(this.star=null,this.starT=5+this.rng()*5);else if(this.items.length&&this.rally>(this.rule.type==="sets"?1:0)&&(this.starT-=t)<=0){let r=this.items.filter(a=>a!==this.lastItem&&!(a==="bomb"&&this.fuse>0)&&!(a==="x2"&&this.x2>1));this.star={k:this.lastItem=r.length?r[Math.floor(this.rng()*r.length)]:this.items[0],x:(this.rng()-.5)*8.4,y:this.rule.type==="sets"?1.75+this.rng()*.8:1.55+this.rng()*.5,z:0,t:9},this.emit("starOn",{p:[this.star.x,this.star.y,0]})}}if(this.phase==="play"||this.phase==="point"&&!n.held){let s=_d(n,t);s&&this.touch(s),this.phase==="play"&&this.t-this.hitAt>6&&this.point(this.last,"double")}if(this.phase==="point"&&this.phaseT<=0){if(this.over){this.phase="end",Sa=11,this.emit("end",{});return}this.newGame&&this.sv++,this.setup(),this.emit("setup",{})}}};var{clamp:hs,side:Zh,W:cb,L:yd}=ks,Ea=Math.hypot,Ta=class{constructor(t,e,n=Math.random){Object.assign(this,{id:t,s:e,rng:n,in:{},seen:-1,plan:null,t:0,wait:0})}think(t,e){let n=t.men[this.id],s=this.in,r=this.s,a=this.rng,o=Zh(n.team),l=t.ball;if(n.bot=!0,n.err=(1-r)*.75,n.wild=(.035+(1-r)*.1)*(t.men.filter(g=>g.team===n.team).length===1&&!n.boss?1+(1-r)*1.1:1),Object.assign(s,{mx:0,mz:0,hit:!1,lob:!1,power:!1}),t.phase==="serve")return t.serverId!==n.id||(this.wait||(this.wait=t.rule.type==="sets"?.9+a()*.7:.55+a()*.4),t.phaseT>this.wait&&(s.hit=t.phaseT<this.wait+.15+r*.4,s.ax=this.sx===void 0?this.sx=a()*2-1:this.sx)),s;if(this.wait=0,this.sx=void 0,t.phase!=="play")return this.plan=null,s;this.seen!==t.hitAt&&(this.seen=t.hitAt,this.react=t.last===n.team?.1:.42-r*.22+a()*.14+(l.hid&&t.last!==n.team?.4:0),this.plan=null,this.t=0,this.off=[(a()-.5)*2*(1-r)*(l.hid?1.9:.85),(a()-.5)*2*(1-r)*(l.hid?1.9:.7)]),this.path!==t.path&&(this.path=t.path,this.plan=null);let c=t.t-t.hitAt,h,p=t.men.filter(g=>g.team===n.team),u=p.find(g=>g!==n);if(c<this.react)h=[n.x+n.vx*.1,n.z];else if(t.last!==n.team){this.t-=e,(!this.plan||this.t<=0)&&(this.t=.12,this.plan=this.choose(t,n,u));let g=this.plan;if(g){let m=g.t-(c-t.pathT);h=[g.x+this.off[0]*hs(m,0,1),g.z+this.off[1]*hs(m,0,1)];let y=.2+r*.42;if(m<y&&m>-.25&&(g.mine||n.sup&&n.kind==="rana")){let M=g.lob?"lob":"hit";s[M]=!0,n.want||this.aim(t,n,g)}n.want&&(s[n.want]=!0,s.ax=this.ax,s.az=this.az)}else h=this.post(t,n,u)}else this.plan=null,h=this.post(t,n,u);let f=h[0]-n.x,d=h[1]-n.z,_=Ea(f,d);if(_>.12){let g=Math.min(1,_/.55)*(.8+.2*r);s.mx=f/_*g,s.mz=d/_*g,s.ax===void 0&&(s.ax=0)}if(s.az===void 0&&(s.az=0),t.haz.length&&r>.25&&!n.boss)for(let g of t.haz){if(g.k==="bola"){let v=n.x-g.x,w=n.z-g.z;if(g.team===n.team&&Math.abs(w)<1.2&&v*g.v>0&&Math.abs(v)<4.4&&this.dodge(g,r)){s.mx*=.5,s.mz=w<0?-1:1;break}continue}let m=n.x-g.x,y=n.z-g.z,M=Ea(m,y);if(g.team===n.team&&M<(g.k==="ban"?.95:1.5)&&this.dodge(g,r)){let v=M||1;s.mx=hs(s.mx*.4+(m||.3)/v,-1,1),s.mz=hs(s.mz*.4+y/v,-1,1);break}}if(n.energy>=100&&!n.sup){let g=t.last!==n.team&&c>.2;(Yh[n.kind]||n.kind==="zorro"?g:t.last===n.team&&c<.3)&&a()<.006+r*.05&&(s.power=!0)}return s}dodge(t,e){let n=this.id;return t.see=t.see||{},t.see[n]===void 0&&(t.see[n]=this.rng()<e*.85),t.see[n]}choose(t,e,n){let s=Zh(e.team),r=t.path.pts,a=t.t-t.hitAt-t.pathT,o=t.ball,l=this.s;if(o.out)return null;let c=d=>{let _=null,g=1e9,m=d.speed*(d.fast>0?1.7:1)*(d.slow?.5:1)*.92;for(let y=Math.max(0,Math.floor(a*60));y<r.length;y+=3){let M=r[y];if(M.p[2]*s<.2||M.n>1||t.serve&&M.n===0)continue;let v=M.p[1],w=d.jump+(l>.3?.8:.3);if(v>w||v<.22)continue;let b=M.t-a,x=M.p[0],S=hs(M.p[2]*s+.35,.7,yd-.5)*s,C=Math.max(0,Ea(x-d.x,S-d.z)-d.reach*.55),A=C/m+.04;if(A>b+.06)continue;let N=v>2.05&&M.v[1]<2,G=Math.abs(S)<5,D=b*.55+Math.abs(v-1)*.7;N?D=G?.1-l*.5+b*.3:1.2-l*.5+b*.4:M.n===0&&(D=G?.5+b*.4+Math.abs(v-1.2)*.3:1.5+b),D+=Math.max(0,A-b*.8)*2,D<g&&(g=D,_={x:x-(x>=d.x?.55:-.55),z:S,t:M.t,h:v,smash:N,near:G,late:A>b*.85,n:M.n})}return _&&{..._,cost:g}},h=c(e),p=!!h;if(n){let d=c(n);if(d&&h){let _=r[Math.min(r.length-1,Math.max(0,Math.round(h.t*60)))].p[0],g=(_*e.home>0?-.35:.35)+(n.bot?0:_*n.home>0?.5:-.1);p=h.cost+g<d.cost||h.cost+g===d.cost&&e.id<n.id}else if(!h&&!d){let _=r[r.length-1].p;if(p=Ea(_[0]-e.x,_[2]-e.z)<Ea(_[0]-n.x,_[2]-n.z),p)return{x:_[0],z:hs(_[2]*s,.7,yd-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}}else if(!h){let d=r[r.length-1].p;return{x:d[0],z:hs(d[2]*s,.7,yd-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}if(!p||!h)return null;let u=t.men.filter(d=>d.team!==e.team),f=u.every(d=>Math.abs(d.z)<5.6);return this.lobFor!==t.hitAt&&(this.lobFor=t.hitAt,this.lob=this.rng()<(h.smash?0:f?.2+l*.35:h.late?.4:.07),this.short=this.rng()<(f?0:l*.13)),{...h,mine:!0,lob:this.lob||this.short}}aim(t,e,n){let s=t.men.filter(c=>c.team!==e.team),r=Zh(e.team),a=this.rng,o=0,l=-9;for(let c of[-1,-.6,-.2,.2,.6,1]){let h=c*cb*.8,p=Math.min(...s.map(u=>Ea(u.x+u.vx*.3-h,(u.z+r*8.5)*.35)))+a()*(1-this.s)*7;p>l&&(l=p,o=c)}this.ax=o,this.az=this.short&&n.lob?-r:0}post(t,e,n){let s=Zh(e.team),r=t.ball,a=t.men.filter(f=>f.team!==e.team),o,l,c=t.last!==e.team,h=a.some(f=>Math.abs(f.z)>7.6),p=t.path&&t.path.land,u=t.last===e.team&&p&&Math.abs(p.p[2])>9.4;if(l=c?Math.abs(e.z)<5.2?3.7:9:u||h?3.5+(1-this.s)*1.6:8.4,this.s<.2&&(l=Math.max(l,6)),n){let f=n.bot?e.home:(Math.sign(n.x-(e.home>0?.8:-.8))||1)*-1;n.bot||(e.home=f),o=f*3+hs(r.p[0],-4,4)*.28}else o=hs(r.p[0],-5,5)*.3,l=Math.max(l,c?7.6:5.4);return[o,l*s]}};var Tr=[{id:"coco",f:"r",c:["#a8622c","#fff0d2"],up:"control"},{id:"rayo",f:"l",c:["#ffd21f","#1d2a7a"],up:"reach"},{id:"volcan",f:"d",c:["#ff4326","#3a1024"],up:"power"},{id:"sandia",f:"r",c:["#ff5468","#1f9d4d"],up:"control",wins:3},{id:"galaxia",f:"l",c:["#4b22b8","#ff8be0"],up:"reach",wins:6},{id:"oro",f:"d",c:["#ffc22e","#ffffff"],up:"power",wins:10}],Hs=i=>Tr.find(t=>t.id===i)||Tr[0],Ed={gorila:"volcan",rana:"rayo",zorro:"coco",elefante:"oro",pulpo:"galaxia",pinguino:"rayo",camaleon:"sandia",panda:"volcan"},Td={r:[.182,.365,.125,.1,.56],l:[.176,.41,.1,.095,.58],d:[.176,.47,.075,.135,.585]},Ad=(i,t)=>{let[e,n,s,r,a]=Td[t];i.moveTo(-.024,.13),i.bezierCurveTo(-.06,.2,-e,n-.13,-e,n),i.bezierCurveTo(-e,n+s,-r,a,0,a),i.bezierCurveTo(r,a,e,n+s,e,n),i.bezierCurveTo(e,n-.13,.06,.2,.024,.13),i.closePath()},B0=i=>{let t=Td[i][1]+(i==="d"?-.03:.005),e=[];for(let[n,s]of[[0,1],[.052,6],[.102,11]])for(let r=0;r<s;r++){let a=r/s*6.283+n*9;e.push([Math.cos(a)*n,t+Math.sin(a)*n])}return e},Yi=.2,Rd=.11,Kh=.5,Md={},bd={},Sd={};function z0(i,t){let[e,n]=t.c,s=Td[t.f][1],r=(o,l,c=0,h=s)=>{i.fillStyle=l,i.beginPath(),i.arc(c,h,o,0,7),i.fill()},a=(o,l)=>{i.fillStyle=l,i.beginPath(),o.forEach(([c,h],p)=>i[p?"lineTo":"moveTo"](c,h)),i.closePath(),i.fill()};if(i.fillStyle=e,i.fillRect(-Yi,Rd-.02,Yi*2,Kh+.04),t.id==="coco"){r(.142,"#7d431b"),r(.125,n);for(let o of[-1,0,1])r(.021,"#7d431b",o*.05,s+(o?.035:-.03))}if(t.id==="rayo"&&(a([[-.2,.3],[.2,.5],[.2,.62],[-.2,.42]],"#ffef9a"),a([[.055,s+.15],[-.085,s-.02],[-.012,s-.01],[-.055,s-.16],[.09,s+.035],[.012,s+.025]],n)),t.id==="volcan"&&(a([[-.2,.1],[.2,.1],[.2,s-.02],[.13,s+.07],[.085,s-.03],[.03,s+.1],[-.03,s-.01],[-.085,s+.075],[-.13,s-.03],[-.2,s+.05]],"#ff9d1f"),a([[-.2,.1],[.2,.1],[.2,s-.12],[.12,s-.04],[.06,s-.12],[0,s],[-.06,s-.12],[-.12,s-.04],[-.2,s-.12]],"#ffe04a")),t.id==="sandia"){i.fillStyle=n,i.fillRect(-Yi,0,Yi*2,1),r(.155,"#d9f7c8"),r(.14,e);for(let o=0;o<9;o++){let l=o*2.4,c=.03+o*.0105;i.fillStyle="#2a1018",i.beginPath(),i.ellipse(Math.cos(l)*c,s+Math.sin(l)*c,.007,.013,l,0,7),i.fill()}}if(t.id==="galaxia"){let o=i.createRadialGradient(0,s,0,0,s,.2);o.addColorStop(0,"#ff7bd5"),o.addColorStop(.5,"#7a35e0"),o.addColorStop(1,"#26125f"),i.fillStyle=o,i.fillRect(-Yi,0,Yi*2,1);for(let l=0;l<46;l++){let c=l*2.399,h=.024*Math.sqrt(l);r(l%5?.0035:.009,"#ffffff",Math.cos(c)*h,s+Math.sin(c)*h)}i.strokeStyle="#ffe28a",i.lineWidth=.013,i.beginPath(),i.ellipse(0,s,.12,.035,.5,0,7),i.stroke(),r(.045,"#ffd257")}t.id==="oro"&&(a([[-.2,.2],[.2,.42],[.2,.5],[-.2,.28]],"#ffe58c"),a([[-.09,s-.07],[.09,s-.07],[.115,s+.06],[.05,s+.005],[0,s+.095],[-.05,s+.005],[-.115,s+.06]],n),r(.014,"#ff3b7d",0,s-.035)),i.lineWidth=.036,i.strokeStyle=t.id==="sandia"?"#0f6b33":t.id==="oro"?"#e08a00":t.id==="coco"?"#5f2f10":t.id==="galaxia"?"#ff8be0":n,i.beginPath(),Ad(i,t.f),i.stroke()}function hb(i){if(Md[i.id])return Md[i.id];let t=document.createElement("canvas"),e=640;t.width=Yi*2*e,t.height=Kh*e;let n=t.getContext("2d");n.setTransform(e,0,0,-e,Yi*e,(Rd+Kh)*e),z0(n,i);let s=new _n(t);return s.colorSpace=je,s.anisotropy=4,Md[i.id]=s}function ub(i){if(bd[i])return bd[i];let t=new Ei;Ad(t,i);let e=new Ls;e.moveTo(0,.165),e.lineTo(-.036,.225),e.lineTo(.036,.225),e.closePath(),t.holes.push(e);for(let[a,o]of B0(i)){let l=new Ls;l.absarc(a,o,.0115,0,6.283,!0),t.holes.push(l)}let n=new Hi(t,{depth:.036,bevelEnabled:!0,bevelSize:.009,bevelThickness:.009,bevelSegments:2,curveSegments:9});n.translate(0,0,-.018);let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,(s.getX(a)+Yi)/(Yi*2),(s.getY(a)-Rd)/Kh);return bd[i]=n}var Jh=null,wd=null;function k0(i){let t=Hs(i),e=new Me;Jh||(Jh=new ss(.023,.15,4,10),Jh.translate(0,.045,0),wd=new Ve(.031,.031,.02,12),wd.translate(0,-.045,0));let n=new Ht(ub(t.f),new We({map:hb(t),roughness:.3,metalness:0})),s=new Ht(Jh,new We({color:"#f4f6ff",roughness:.8})),r=new Ht(wd,s.material);return n.castShadow=!0,e.add(n,s,r),e.scale.setScalar(1.34),e.userData.shared=!0,e}function Cd(i){if(Sd[i])return Sd[i];let t=Hs(i),e=document.createElement("canvas"),n=150;e.width=80,e.height=112;let s=e.getContext("2d");s.setTransform(n,0,0,-n,40,92),s.lineCap="round",s.strokeStyle="#1a1b4b",s.lineWidth=.075,s.beginPath(),s.moveTo(0,-.05),s.lineTo(0,.16),s.stroke(),s.strokeStyle="#ffffff",s.lineWidth=.042,s.stroke(),s.lineWidth=.034,s.strokeStyle="#1a1b4b",s.beginPath(),Ad(s,t.f),s.stroke(),s.save(),s.clip(),z0(s,t),s.restore(),s.fillStyle="rgba(26,27,75,.55)";for(let[r,a]of B0(t.f))s.beginPath(),s.arc(r,a,.008,0,7),s.fill();return Sd[i]=e.toDataURL()}var Ar=Math.hypot,jh=(i,t,e)=>i<t?t:i>e?e:i,H0=i=>{let t=new It(i);return[t.r,t.g,t.b]},Qh=class{constructor(){this.prims=[],this.paints=[],this.bones=[],this.map={},this.extra=[]}bone(t,e,n){return this.map[t]=this.bones.length,this.bones.push({name:t,parent:e?this.map[e]:-1,pos:n}),this}_p(t,e,n,s,r){let a=n==="T";return this.prims.push({...t,b:this.map[e],c:a?[1,1,1]:H0(n),t:a?1:0,k:s===void 0?.05:s,tag:r||e}),this}ell(t,e,n,s,r,a,o){let l=null;if(o){let d=new re().makeRotationFromEuler(new Bn(...o)).elements;l=[d[0],d[1],d[2],d[4],d[5],d[6],d[8],d[9],d[10]]}let c=typeof s=="number"?[s,s,s]:s,h=Math.max(...c),p=c.map(d=>1/d),u=c.map(d=>1/d/d),f=Math.min(...c);return this._p({c0:n,rad:h,d(d,_,g){let m=d-n[0],y=_-n[1],M=g-n[2];if(l){let b=m*l[0]+y*l[1]+M*l[2],x=m*l[3]+y*l[4]+M*l[5],S=m*l[6]+y*l[7]+M*l[8];m=b,y=x,M=S}if(f===h)return Ar(m,y,M)-h;let v=Ar(m*p[0],y*p[1],M*p[2]),w=Ar(m*u[0],y*u[1],M*u[2]);return w<1e-6?-f:v*(v-1)/w}},t,e,r,a)}cap(t,e,n,s,r,a,o,l){let c=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],h=c[0]**2+c[1]**2+c[2]**2||1e-9;return this._p({d(p,u,f){let d=p-n[0],_=u-n[1],g=f-n[2],m=jh((d*c[0]+_*c[1]+g*c[2])/h,0,1);return Ar(d-c[0]*m,_-c[1]*m,g-c[2]*m)-(r+(a-r)*m)}},t,e,o,l)}chain(t,e,n,s,r){for(let a=0;a<n.length-1;a++)this.cap(Array.isArray(t)?t[Math.min(a,t.length-1)]:t,e,n[a],n[a+1],n[a][3],n[a+1][3],a?Math.min(.02,s||.02):s,r);return this}paint(t,e){let n=t==="T";return this.paints.push({c:n?[1,1,1]:H0(t),t:n?1:0,f:e}),this}dist(t,e,n){let s=1e9;for(let r of this.prims){let a=r.d(t,e,n),o=r.k;if(s>1e8){s=a;continue}if(o<=0){a<s&&(s=a);continue}let l=Math.max(o-Math.abs(s-a),0)/o;s=Math.min(s,a)-l*l*o*.25}return s}grad(t,e,n,s=.006){let r=[this.dist(t+s,e,n)-this.dist(t-s,e,n),this.dist(t,e+s,n)-this.dist(t,e-s,n),this.dist(t,e,n+s)-this.dist(t,e,n-s)],a=Ar(...r)||1;return[r[0]/a,r[1]/a,r[2]/a]}hit(t,e,n=1.5){let s=Ar(...e),r=e.map(o=>o/s),a=n;for(let o=0;o<90;o++){let l=this.dist(t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a);if(l<.001||(a-=l*.8,a<0))break}return[t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a]}mesh(t=.02){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let O=-1.4;O<=1.4;O+=.1)for(let Y=-.2;Y<=2.7;Y+=.1)for(let tt=-1.4;tt<=1.4;tt+=.1)if(this.dist(O,Y,tt)<.13){let mt=[O,Y,tt];for(let k=0;k<3;k++)e[k]=Math.min(e[k],mt[k]-.13),n[k]=Math.max(n[k],mt[k]+.13)}let s=5,r=[0,1,2].map(O=>Math.ceil((n[O]-e[O])/t/s)*s+1),[a,o,l]=r,c=new Float32Array(a*o*l).fill(1),h=(O,Y,tt)=>O+a*(Y+o*tt),p=t*s*.9;for(let O=0;O<l-1;O+=s)for(let Y=0;Y<o-1;Y+=s)for(let tt=0;tt<a-1;tt+=s){let mt=this.dist(e[0]+(tt+s/2)*t,e[1]+(Y+s/2)*t,e[2]+(O+s/2)*t);if(Math.abs(mt)>p*1.35){if(mt<0)for(let k=O;k<=O+s;k++)for(let ft=Y;ft<=Y+s;ft++)for(let _t=tt;_t<=tt+s;_t++)c[h(_t,ft,k)]===1&&(c[h(_t,ft,k)]=-1);continue}for(let k=O;k<=O+s;k++)for(let ft=Y;ft<=Y+s;ft++)for(let _t=tt;_t<=tt+s;_t++){let it=h(_t,ft,k);Math.abs(c[it])===1&&(c[it]=this.dist(e[0]+_t*t,e[1]+ft*t,e[2]+k*t))}}let u=new Int32Array(a*o*l).fill(-1),f=[],d=[],_=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],g=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],m=new Array(8);for(let O=0;O<l-1;O++)for(let Y=0;Y<o-1;Y++)for(let tt=0;tt<a-1;tt++){let mt=0,k=h(tt,Y,O);m[0]=c[k],m[1]=c[k+1],m[2]=c[k+a],m[3]=c[k+a+1],m[4]=c[k+a*o],m[5]=c[k+a*o+1],m[6]=c[k+a*o+a],m[7]=c[k+a*o+a+1];for(let St=0;St<8;St++)m[St]<0&&(mt|=1<<St);if(mt===0||mt===255)continue;let ft=0,_t=0,it=0,at=0;for(let[St,Jt]of g)if(m[St]<0!=m[Jt]<0){let At=m[St]/(m[St]-m[Jt]);ft+=_[St][0]+(_[Jt][0]-_[St][0])*At,_t+=_[St][1]+(_[Jt][1]-_[St][1])*At,it+=_[St][2]+(_[Jt][2]-_[St][2])*At,at++}u[k]=f.length/3,f.push(e[0]+(tt+ft/at)*t,e[1]+(Y+_t/at)*t,e[2]+(O+it/at)*t)}let y=(O,Y,tt,mt,k)=>{O<0||Y<0||tt<0||mt<0||(k?d.push(O,Y,tt,O,tt,mt):d.push(O,tt,Y,O,mt,tt))};for(let O=1;O<l-1;O++)for(let Y=1;Y<o-1;Y++)for(let tt=1;tt<a-1;tt++){let mt=h(tt,Y,O),k=c[mt]<0;k!==c[mt+1]<0&&y(u[h(tt,Y-1,O-1)],u[h(tt,Y,O-1)],u[mt],u[h(tt,Y-1,O)],k),k!==c[mt+a]<0&&y(u[h(tt-1,Y,O-1)],u[h(tt-1,Y,O)],u[mt],u[h(tt,Y,O-1)],k),k!==c[mt+a*o]<0&&y(u[h(tt-1,Y-1,O)],u[h(tt,Y-1,O)],u[mt],u[h(tt-1,Y,O)],k)}let M=f.length/3,v=[],w=this.prims,b=new Float64Array(this.bones.length);for(let O=0;O<M;O++){let Y=f[O*3],tt=f[O*3+1],mt=f[O*3+2],k=this.grad(Y,tt,mt),ft=jh(this.dist(Y,tt,mt),-t,t);Y-=k[0]*ft,tt-=k[1]*ft,mt-=k[2]*ft,k=this.grad(Y,tt,mt);let _t=1e9,it=w.map(At=>{let Pt=At.d(Y,tt,mt);return Pt<_t&&(_t=Pt),Pt});b.fill(0),it.forEach((At,Pt)=>{let ne=At-_t;ne<.16&&(b[w[Pt].b]+=Math.exp(-ne/.022))});let at=0;for(let At of[.03,.08,.16])at+=jh((At-this.dist(Y+k[0]*At,tt+k[1]*At,mt+k[2]*At))/At,0,1);let St=[...b.keys()].sort((At,Pt)=>b[Pt]-b[At]).slice(0,4),Jt=St.reduce((At,Pt)=>At+b[Pt],0);v.push({p:[Y,tt,mt],n:k,ao:1-at/3*.75,b:St,w:St.map(At=>b[At]/Jt),c:this.colorAt(Y,tt,mt,k)})}let x=[],S=[],C=[],A=[],N=[],G=[],D=new Map,X=0,V=(O,Y)=>{let tt=O.k||(O.k=new Map);if(tt.has(Y))return tt.get(Y);let mt=this.pal[Y];return x.push(...O.p),S.push(...O.n),C.push(mt[0]*O.ao,mt[1]*O.ao,mt[2]*O.ao,mt[3]),A.push(...O.b),N.push(...O.w),tt.set(Y,X),X++},et=(O,Y,tt)=>{let mt=O.p.map((it,at)=>it+(Y.p[at]-it)*tt),k=O.n.map((it,at)=>it+(Y.n[at]-it)*tt),ft=Ar(...k)||1,_t=tt<.5?O:Y;return{p:mt,n:k.map(it=>it/ft),ao:O.ao+(Y.ao-O.ao)*tt,b:_t.b,w:_t.w}},q=(O,Y,tt,mt)=>{let k=new Map;O.b.forEach((it,at)=>k.set(it,O.w[at]*(1-tt))),Y.b.forEach((it,at)=>k.set(it,(k.get(it)||0)+Y.w[at]*tt));let ft=[...k].sort((it,at)=>at[1]-it[1]).slice(0,4),_t=ft.reduce((it,at)=>it+at[1],0);for(;ft.length<4;)ft.push([0,0]);return mt.b=ft.map(it=>it[0]),mt.w=ft.map(it=>it[1]/_t),mt},ht=(O,Y)=>{let tt=O<Y?O*1e6+Y:Y*1e6+O;if(D.has(tt))return D.get(tt);let mt=v[Math.min(O,Y)],k=v[Math.max(O,Y)],ft=0,_t=1;for(let St=0;St<7;St++){let Jt=(ft+_t)/2,At=et(mt,k,Jt);this.colorAt(...At.p,At.n)===mt.c?ft=Jt:_t=Jt}let it=jh((ft+_t)/2,.02,.98),at=q(mt,k,it,et(mt,k,it));return D.set(tt,at),at};for(let O=0;O<d.length;O+=3){let Y=[d[O],d[O+1],d[O+2]],tt=Y.map(Pt=>v[Pt].c);if(tt[0]===tt[1]&&tt[1]===tt[2]){G.push(...Y.map(Pt=>V(v[Pt],tt[0])));continue}let mt=[0,1,2].map(Pt=>tt[Pt]!==tt[(Pt+1)%3]?ht(Y[Pt],Y[(Pt+1)%3]):null),k=mt.indexOf(null);if(k<0){let Pt=v[Y[0]],ne=q(Pt,v[Y[1]],.5,et(et(Pt,v[Y[1]],.5),v[Y[2]],.333));for(let ct=0;ct<3;ct++){let wt=V(v[Y[ct]],tt[ct]),Mt=V(mt[ct],tt[ct]),Lt=V(mt[(ct+2)%3],tt[ct]),yt=V(ne,tt[ct]);G.push(wt,Mt,yt,wt,yt,Lt)}continue}let ft=k,_t=(k+1)%3,it=(k+2)%3,at=mt[_t],St=mt[it],Jt=tt[ft],At=tt[it];G.push(V(v[Y[ft]],Jt),V(v[Y[_t]],Jt),V(at,Jt),V(v[Y[ft]],Jt),V(at,Jt),V(St,Jt),V(St,At),V(at,At),V(v[Y[it]],At))}let K=new _e;return K.setAttribute("position",new $t(x,3)),K.setAttribute("normal",new $t(S,3)),K.setAttribute("color",new $t(C,4)),K.setAttribute("skinIndex",new Cs(A,4)),K.setAttribute("skinWeight",new $t(N,4)),K.setIndex(G),K}colorAt(t,e,n,s){if(!this.pal){this.pal=[];let l=new Map;for(let c of[...this.prims,...this.paints]){let h=c.c.join()+c.t;l.has(h)||(l.set(h,this.pal.length),this.pal.push([...c.c,c.t])),c.i=l.get(h)}}let r=null,a=1e9;for(let l of this.prims){let c=l.d(t,e,n);c<a&&(a=c,r=l)}let o=r.i;for(let l of this.paints)l.f(t,e,n,r.tag,s)<0&&(o=l.i);return o}};function G0(i,t={}){let e=new We({vertexColors:!0,roughness:.62,metalness:0,...t}),n={tc:{value:new It(i)},rim:{value:.55},fl:{value:new me(1,1,1,0)}};return e.userData.u=n,e.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 tc; uniform float rim; uniform vec4 fl;`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(vColor.rgb,vColor.rgb*tc,vColor.a);").replace("#include <opaque_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6); outgoingLight+=fr*rim*(diffuseColor.rgb*.8+.12)*(.45+.55*normal.y); outgoingLight=mix(outgoingLight,fl.rgb,fl.a*(.35+.65*fr));
#include <opaque_fragment>`)},e}var si=i=>{i(1,"L"),i(-1,"R")};function Gs(i,t){let{hip:e,hx:n,leg:s,legR:r,foot:a,sh:o,arm:l,armR:c,hand:h,chest:p,neck:u,col:f}=t;i.bone("hips",null,[0,e,0]).bone("chest","hips",[0,p,0]).bone("head","chest",[0,u,t.nz||0]),si((d,_)=>{let g=[d*o[0],o[1],o[2]||0],m=[d*.5,-.866,0],y=g.map((x,S)=>x+m[S]*l[0]),M=y.map((x,S)=>x+m[S]*l[1]);if(i.bone("ua"+_,"chest",g).bone("fa"+_,"ua"+_,y).bone("ha"+_,"fa"+_,M),!t.noArm){i.cap("ua"+_,f.arm,g,y,c[0],c[1],t.ak||.06,"arm").cap("fa"+_,f.fore||f.arm,y,M,c[1],c[2],.03,"fore");let x=M.map((A,N)=>A+m[N]*h*.5),S=[-d*.866,-.5*1,0],C=(A,N,G)=>[x[0]+m[0]*h*A+S[0]*h*N,x[1]+m[1]*h*A+S[1]*h*N,x[2]+h*G];i.ell("ha"+_,f.hand,x,[h*.9,h*.9,h*.98],.03,"hand");for(let A of[-1,0,1])i.cap("ha"+_,f.hand,C(.62,-.42,A*.6),C(.62,.42,A*.6),h*.33,h*.31,.016,"hand");i.cap("ha"+_,f.hand,C(-.1,.62,.55),C(.42,.78,.3),h*.32,h*.27,.02,"hand")}let v=[d*n,e,0],w=[d*n,e-s[0],.012],b=[d*n,e-s[0]-s[1],0];i.bone("th"+_,"hips",v).bone("sh"+_,"th"+_,w).bone("ft"+_,"sh"+_,b),t.noLeg||(i.cap("th"+_,f.leg,v,w,r[0],r[1],.06,"leg").cap("sh"+_,f.shin||f.leg,w,b,r[1],r[2]||r[1],.03,"shin"),i.ell("ft"+_,f.foot,[b[0]+d*.012,a[1]*.92,a[2]*.38],a,.03,"foot"),t.shoe&&i.ell("ft"+_,f.sole||"#ffffff",[b[0]+d*.012,a[1]*.4,a[2]*.38],[a[0]*1.08,a[1]*.55,a[2]*1.07],.012,"sole"))}),i.o=t,t.sleeve&&i.paint("T",(d,_,g,m)=>m==="arm"?Math.abs(d)-o[0]-t.sleeve:1)}var Vs=(i,t,e,n,s,r={})=>i.extra.push({t:"eyes",x:t,y:e,z:n,r:s,...r}),V0=(i,t,e,n="#1a1416",s="head")=>i.extra.push({t:"gloss",c:t,r:e,col:n,bone:s}),fb={gorila(i){let t="#566797",e="#d3dcef",n="#3d4a72";Gs(i,{hip:.5,hx:.17,leg:[.2,.2],legR:[.125,.1,.095],foot:[.115,.085,.17],sh:[.36,1.06],arm:[.34,.33],armR:[.13,.125,.13],hand:.135,chest:.72,neck:1.18,nz:.06,col:{arm:t,fore:n,hand:e,leg:"#22315c",shin:t,foot:"T",sole:"#ffffff"},shoe:!0,ak:.1}),i.ell("hips","#22315c",[0,.56,0],[.27,.17,.22],.05,"short").ell("chest","T",[0,.8,.02],[.33,.27,.26],.08,"torso").ell("chest","T",[0,1,.02],[.37,.22,.26],.1,"torso").ell("chest",t,[0,1.16,-.03],[.3,.14,.2],.1,"neck"),i.ell("head",t,[0,1.36,.08],[.235,.24,.23],.06,"head").ell("head",t,[0,1.55,0],[.13,.1,.16],.12,"head").ell("head",e,[0,1.28,.22],[.2,.13,.135],.035,"muz").ell("head",e,[0,1.42,.235],[.17,.085,.08],.04,"muz").ell("head",t,[0,1.492,.222],[.175,.04,.062],.045,"brow"),si(s=>i.ell("head",e,[s*.235,1.38,.04],[.04,.068,.05],.015,"ear")),Vs(i,.075,1.415,.275,.052,{iris:"#7a4a1c",lid:n,tone:.3}),i.extra.push({t:"nostril",y:1.33,x:.038,r:.017},{t:"mouth",y:1.235,w:.115}),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.abs(r-.86)-.022:1)},rana(i){let t="#58c22b",e="#d9f2a0",n="#379a1c";Gs(i,{hip:.42,hx:.15,leg:[.19,.2],legR:[.095,.06,.05],foot:[.12,.045,.19],sh:[.21,.74],arm:[.2,.2],armR:[.055,.048,.045],sleeve:.09,hand:.075,chest:.56,neck:.82,col:{arm:t,hand:t,leg:t,foot:n}}),i.ell("hips","#ffffff",[0,.46,0],[.2,.13,.17],.05,"short").ell("chest","T",[0,.64,0],[.215,.2,.18],.06,"torso"),i.ell("head",t,[0,.99,.03],[.33,.21,.26],.05,"head").ell("head",e,[0,.92,.07],[.3,.135,.235],.04,"jaw"),si(s=>{i.ell("head",t,[s*.17,1.165,.06],.115,.05,"head")}),Vs(i,.172,1.19,.1,.1,{iris:"#ff9d1f",lid:n,slit:!0,sep:!0}),i.extra.push({t:"nostril",y:1.05,x:.035,r:.012},{t:"mouth",y:.965,w:.245}),i.paint(n,(s,r,a,o)=>o==="head"&&a<.1?Math.min(Math.hypot(s-.1,r-1.1,a+.12)-.06,Math.hypot(s+.13,r-1.05,a+.16)-.075,Math.hypot(s,r-1.18,a+.02)-.04):o==="leg"?Math.abs(r-.33)-.02:1).paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.abs(s+r*.9-.56)-.022:1)},zorro(i){let t="#ff7a1c",e="#fff3e2",n="#4a2413";Gs(i,{hip:.5,hx:.11,leg:[.22,.22],legR:[.085,.062,.055],foot:[.082,.066,.145],sh:[.2,.87],arm:[.22,.21],armR:[.058,.05,.05],sleeve:.1,hand:.076,chest:.66,neck:.97,col:{arm:t,fore:n,hand:n,leg:"#ffffff",shin:n,foot:"T",sole:"#ffffff"},shoe:!0}),i.ell("hips","#ffffff",[0,.53,0],[.17,.115,.14],.04,"short").ell("chest","T",[0,.75,0],[.185,.2,.145],.05,"torso").ell("chest",e,[0,.92,.06],[.12,.08,.1],.03,"neck"),i.ell("head",t,[0,1.17,.02],[.255,.215,.22],.05,"head").ell("head",e,[0,1.09,.13],[.21,.12,.14],.04,"cheek").cap("head",e,[0,1.1,.2],[0,1.09,.345],.075,.04,.06,"muz"),si(s=>i.ell("head",e,[s*.2,1.09,.06],[.09,.08,.08],.04,"cheek")),si((s,r)=>{i.bone("ear"+r,"head",[s*.15,1.33,0]).cap("ear"+r,t,[s*.145,1.31,0],[s*.205,1.52,-.01],.085,.018,.03,"ear")}),i.paint(n,(s,r,a,o)=>o==="ear"?1.455-r:1).paint(e,(s,r,a,o,l)=>o==="ear"&&l[2]>.45&&r<1.45?Math.abs(Math.abs(s)-.17-(r-1.38)*.28)-.035:1),Vs(i,.098,1.185,.185,.066,{iris:"#1e9e6a",lid:t,tone:.16}),V0(i,[0,1.125,.372],[.036,.028,.028]),i.extra.push({t:"mouth",y:1.05,w:.08}),i.bone("tail1","hips",[0,.5,-.12]).bone("tail2","tail1",[0,.55,-.36]).bone("tail3","tail2",[0,.74,-.56]),i.chain(["tail1","tail2"],t,[[0,.5,-.11,.045],[0,.52,-.34,.12],[0,.72,-.54,.15]],.03,"tail").cap("tail3",e,[0,.72,-.54],[0,.98,-.6],.14,.02,.03,"tail"),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.min(Math.abs(Math.abs(s)-.14)-.016,1):1)},elefante(i){let t="#8fa3c4",e="#7488ab",n="#f5a3b5";Gs(i,{hip:.52,hx:.19,leg:[.21,.2],legR:[.15,.135,.135],foot:[.145,.09,.17],sh:[.34,1],arm:[.27,.25],armR:[.11,.1,.1],sleeve:.16,hand:.115,chest:.74,neck:1.18,nz:.03,col:{arm:t,hand:t,leg:"#ffffff",shin:t,foot:"T",sole:"#ffffff"},shoe:!0,ak:.08}),i.ell("hips","#ffffff",[0,.58,0],[.35,.2,.3],.05,"short").ell("chest","T",[0,.84,.02],[.375,.32,.325],.08,"torso"),i.ell("head",t,[0,1.42,.05],[.285,.27,.26],.06,"head").ell("head",t,[0,1.32,.14],[.19,.16,.18],.06,"head"),i.bone("tr1","head",[0,1.32,.3]).bone("tr2","tr1",[0,1.1,.46]),i.chain(["tr1","tr1","tr2","tr2"],t,[[0,1.36,.24,.1],[0,1.24,.41,.083],[0,1.08,.47,.07],[0,.96,.56,.06],[0,.985,.66,.058]],.06,"trunk"),si((s,r)=>{i.bone("ear"+r,"head",[s*.25,1.45,0]).ell("ear"+r,t,[s*.46,1.42,-.03],[.24,.285,.062],.05,"ear",[0,s*-.35,s*-.12]).cap("head","#fffbe9",[s*.13,1.22,.24],[s*.17,1.13,.36],.032,.012,.012,"tusk")}),i.paint(n,(s,r,a,o,l)=>o==="ear"&&l[2]>.5?Math.hypot((Math.abs(s)-.47)/.165,(r-1.41)/.21)*.17-.17:1,.012).paint(e,(s,r,a,o)=>o==="trunk"?Math.sin((r*.9-a*.6)*75)*.02+.012:1,.012),Vs(i,.13,1.455,.24,.064,{iris:"#3c66d8",lid:e,tone:.1}),i.extra.push({t:"hair",col:"#4d5b7a",at:[0,1.69,.04],n:3}),i.bone("tail1","hips",[0,.62,-.28]).chain("tail1",e,[[0,.62,-.27,.03],[0,.5,-.4,.022],[0,.42,-.42,.034]],.02,"tail"),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.min(Math.abs(r-.98)-.018,Math.abs(r-.92)-.018):1)},pulpo(i){let t="#b34be0",e="#8a2fc0",n="#ffb3e6";Gs(i,{hip:.46,hx:.12,leg:[.17,.17],legR:[.06,.06],foot:[.05,.05,.05],sh:[.2,.74],arm:[.23,.23],armR:[.062,.055,.05],hand:.07,chest:.6,neck:.82,noLeg:!0,col:{arm:t,hand:t,leg:t,foot:t}}),i.ell("hips",t,[0,.48,0],[.19,.13,.17],.05,"low").ell("chest","T",[0,.66,0],[.195,.17,.165],.05,"torso").ell("chest","#ffffff",[0,.8,.01],[.13,.045,.12],.02,"collar"),i.ell("head",t,[0,1.12,-.02],[.3,.28,.28],.05,"head").ell("head",t,[0,1.3,-.12],[.235,.22,.24],.12,"head").ell("head",t,[0,.98,.06],[.24,.13,.2],.06,"head");for(let s=0;s<6;s++){let r=(s+.5)/6*Math.PI*2,a=Math.sin(r),o=Math.cos(r),l="te"+s;i.bone(l+"a","hips",[a*.1,.43,o*.1]).bone(l+"b",l+"a",[a*.24,.22,o*.24]).chain([l+"a",l+"a",l+"b",l+"b"],t,[[a*.09,.43,o*.09,.085],[a*.2,.3,o*.2,.072],[a*.26,.16,o*.26,.06],[a*.37,.06,o*.37,.048],[a*.47,.085,o*.47,.03]],.05,"tent")}i.paint(n,(s,r,a,o,l)=>o==="tent"&&l[1]<-.25?-.01:1,.02).paint(e,(s,r,a,o)=>o==="head"?Math.min(Math.hypot(s-.16,r-1.4,a+.05)-.05,Math.hypot(s+.13,r-1.45,a+.1)-.062,Math.hypot(s+.24,r-1.28,a+.02)-.036,Math.hypot(s-.05,r-1.52,a+.15)-.04):1),Vs(i,.115,1.13,.2,.088,{iris:"#ffcf1f",lid:e,tone:.12}),i.extra.push({t:"mouth",y:.975,w:.085}),si(s=>i.extra.push({t:"blush",x:s*.195,y:1.03,r:.04,col:"#ff7ad0"}))},pinguino(i){let t="#24386e",e="#ffffff",n="#ffa51f";Gs(i,{hip:.3,hx:.12,leg:[.11,.11],legR:[.075,.06,.05],foot:[.11,.04,.16],sh:[.25,.74],arm:[.2,.2],armR:[.06,.06,.05],hand:.058,chest:.5,neck:.86,col:{arm:t,hand:t,leg:t,foot:n}}),i.ell("hips",t,[0,.4,0],[.265,.22,.235],.06,"body").ell("chest",t,[0,.62,0],[.255,.28,.22],.1,"body").ell("head",t,[0,1.05,.01],[.235,.225,.22],.07,"head").ell("chest","T",[0,.845,.01],[.2,.055,.185],.025,"scarf").cap("chest","T",[.1,.82,.17],[.15,.63,.235],.045,.055,.015,"scarf"),i.paint(e,(s,r,a,o)=>o==="body"?Math.hypot(s/.2,(r-.5)/.31)*.2-.2+(a<0?1:0):o==="head"?a<.02?1:Math.min(Math.hypot(Math.abs(s)-.085,r-1.07)-.092,Math.hypot(s/1.5,r-.97)-.085):1),i.ell("head",n,[0,1,.24],[.07,.034,.09],.015,"beak").ell("head","#e8801a",[0,.972,.225],[.052,.022,.065],.01,"beak"),Vs(i,.085,1.075,.178,.056,{iris:"#1c2a55",lid:t,tone:.05,big:!0}),si(s=>i.extra.push({t:"blush",x:s*.15,y:.985,r:.03,col:"#ffa3b8"})),i.bone("tail1","hips",[0,.25,-.2]).cap("tail1",t,[0,.27,-.17],[0,.2,-.33],.07,.02,.04,"tail"),i.extra.push({t:"hair",col:"#24386e",at:[0,1.275,.02],n:3})},camaleon(i){let t="#18c08a",e="#c9f7b0",n="#0f8f78",s="#ffd23c";Gs(i,{hip:.47,hx:.12,leg:[.2,.2],legR:[.082,.06,.055],foot:[.085,.055,.135],sh:[.19,.82],arm:[.22,.21],armR:[.055,.05,.048],sleeve:.1,hand:.075,chest:.62,neck:.92,col:{arm:t,hand:n,leg:"#24315e",shin:t,foot:n}}),i.ell("hips","#24315e",[0,.5,0],[.17,.12,.15],.04,"short").ell("chest","T",[0,.71,0],[.18,.2,.155],.05,"torso"),i.ell("head",t,[0,1.1,.02],[.215,.185,.24],.05,"head").ell("head",t,[0,1.05,.2],[.145,.1,.14],.05,"head").ell("head",e,[0,.99,.1],[.175,.075,.2],.03,"jaw").cap("head",n,[0,1.2,.1],[0,1.42,-.2],.09,.085,.08,"crest").cap("head",s,[0,1.29,.1],[0,1.5,-.2],.03,.045,.02,"crest"),si(a=>i.ell("head",t,[a*.185,1.15,.09],.108,.03,"socket")),Vs(i,.23,1.155,.125,.07,{iris:"#ff5a2a",lid:n,sep:!0,out:.75}),i.extra.push({t:"mouth",y:1,w:.15},{t:"nostril",y:1.095,x:.035,r:.01}),i.bone("tail1","hips",[0,.47,-.12]).bone("tail2","tail1",[0,.42,-.36]).bone("tail3","tail2",[0,.5,-.6]);let r=[[0,.47,-.1,.08],[0,.4,-.28,.066],[0,.38,-.46,.056]];for(let a=0;a<9;a++){let o=-1.2+a*.75,l=.2*(1-a*.085);r.push([0,.59+Math.sin(o)*l,-.56-Math.cos(o)*l*.9,.05-a*.0033])}i.chain(["tail1","tail2","tail3"],t,r,.03,"tail"),i.paint(n,(a,o,l,c)=>c==="tail"?Math.sin(l*42)*.02+.008:c==="head"?Math.sin((o*1.2-l)*34)*.02+.014+(l>.1?1:0):1,.01).paint("#ffffff",(a,o,l,c)=>c==="torso"?Math.abs(a)-.028:1)},panda(i){let t="#ffffff",e="#2b2733";Gs(i,{hip:.44,hx:.15,leg:[.17,.17],legR:[.115,.1,.09],foot:[.105,.075,.14],sh:[.27,.86],arm:[.22,.21],armR:[.092,.085,.08],sleeve:.12,hand:.092,chest:.62,neck:1,col:{arm:e,hand:e,leg:e,foot:e},ak:.06}),i.ell("hips","#ffffff",[0,.5,0],[.28,.17,.24],.05,"short").ell("chest","T",[0,.7,.015],[.29,.25,.245],.08,"torso").ell("chest",e,[0,.9,-.01],[.22,.09,.17],.07,"yoke"),i.ell("head",t,[0,1.24,.03],[.305,.265,.255],.05,"head").ell("head",t,[0,1.16,.21],[.135,.095,.1],.05,"muz"),si(n=>{i.ell("head",e,[n*.225,1.455,-.02],[.092,.092,.055],.02,"ear")}),i.cap("head","T",[-.2,1.38,.15],[.2,1.38,.15],.03,.03,.01,"band"),i.prims.pop(),i.paint("T",(n,s,r,a)=>a==="head"?Math.abs(s-1.37-r*.1)-.034:1,.005),i.paint(e,(n,s,r,a)=>(a==="head"||a==="muz")&&r>.05?Math.hypot((Math.abs(n)-.118-(1.22-s)*.35)/.82,(s-1.215)/1.15)-.078:1),Vs(i,.112,1.232,.247,.052,{iris:"#2a1c14",lid:e,tone:.08}),V0(i,[0,1.195,.302],[.038,.026,.024]),i.extra.push({t:"mouth",y:1.12,w:.07}),si(n=>i.extra.push({t:"blush",x:n*.215,y:1.135,r:.035,col:"#ff9db0"})),i.paint("#ffffff",(n,s,r,a)=>a==="torso"?Math.hypot(n/1.05,s-.74)*(r>0?1:9)-.085:1).paint("T",(n,s,r,a)=>a==="torso"?Math.hypot(n/1.05,s-.74)*(r>0?1:9)-.05:1),i.bone("tail1","hips",[0,.48,-.24]).ell("tail1",t,[0,.5,-.25],.07,.02,"tail")}},Pd={};function db(i){let t=i.iris+(i.slit?"s":"")+(i.big?"b":"");if(Pd[t])return Pd[t];let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,512,256);let s=128,r=128,a=i.big?50:42,o=n.createRadialGradient(s,r+10,4,s,r,a);o.addColorStop(0,i.iris),o.addColorStop(.75,i.iris),o.addColorStop(1,"#00000088"),n.fillStyle=i.iris,n.beginPath(),n.arc(s,r,a,0,7),n.fill(),n.fillStyle=o,n.fill(),n.lineWidth=5,n.strokeStyle="#1a1420",n.stroke(),n.fillStyle="#120d16",n.beginPath(),i.slit?n.ellipse(s,r,a*.7,a*.34,0,0,7):n.arc(s,r,a*.6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(s+a*.34,r-a*.4,a*.3,0,7),n.fill(),n.beginPath(),n.arc(s-a*.34,r+a*.4,a*.13,0,7),n.fill();let l=new _n(e);return l.colorSpace=je,l.anisotropy=4,Pd[t]=l}var Id={},cl=null;async function W0(i){try{let t=await fetch(i);if(!t.ok)return;let{head:e,gz:n}=await t.json(),s=atob(n),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);cl={head:e,b:await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}}catch{cl=null}}function pb(i){let t=cl.head[i],e=t.n,n=new _e,s=(r,a,o,l,c=Float32Array,h=e)=>{let p=new r(cl.b,a,h*o),u=new r(1),f=new c(h*o);for(let d=0;d<o;d++){u[0]=0;for(let _=0;_<h;_++)u[0]+=p[d*h+_],f[_*o+d]=l?l(u[0]):u[0]}return new Ge(f,o)};return n.setAttribute("position",s(Int16Array,t.p,3,r=>r/8e3)),n.setAttribute("normal",s(Int8Array,t.m,3,r=>r/120)),n.setAttribute("color",s(Uint8Array,t.c,4,r=>(r/255)**2)),n.setAttribute("skinIndex",s(Uint8Array,t.b,4,null,Uint16Array)),n.setAttribute("skinWeight",s(Uint8Array,t.w,4,r=>r/255)),n.setIndex(s(Int32Array,t.i,1,null,Uint32Array,t.t)),n}function mb(i,t){let e=i+t;if(Id[e])return Id[e];let n=new Qh;return fb[i](n),Id[e]={C:n,geo:cl?pb(i):n.mesh(t)}}function X0(i,t,e=.024,n="coco"){let{C:s,geo:r}=mb(i,e),a=s.bones.map(v=>{let w=new fa;return w.name=v.name,w}),o=new Me,l={};s.bones.forEach((v,w)=>{let b=v.parent<0?[0,0,0]:s.bones[v.parent].pos;a[w].position.set(v.pos[0]-b[0],v.pos[1]-b[1],v.pos[2]-b[2]),v.parent<0?o.add(a[w]):a[v.parent].add(a[w]),l[v.name]=a[w]});let c=G0(t),h=new To(r,c);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,o.add(h),o.updateMatrixWorld(!0),h.bind(new Ao(a));let p=v=>s.bones[s.map[v]].pos,u=p("head"),f=(v,w=u)=>[v[0]-w[0],v[1]-w[1],v[2]-w[2]],d={eyes:[],lids:[],mouths:{}},_=(v,w)=>new We({color:v,roughness:.35,...w}),g=l.head;for(let v of s.extra){if(v.t==="eyes"&&si(w=>{let b=new Me,x=v.sep?[w*v.x,v.y,v.z]:s.hit([w*v.x,v.y,0],[0,0,1]);v.sep||(x[2]-=v.r*.3),b.position.set(...f(x)),v.out&&(b.rotation.y=w*v.out);let S=new Ht(new Ne(v.r,28,20),new zo({map:db(v),roughness:.12,clearcoat:1,clearcoatRoughness:.05})),C=new Ht(new Ne(v.r*1.1,28,14,0,6.2832,0,1.5708),_(v.lid,{roughness:.6}));v.sep||b.scale.set(1,1.18,1);let A=new Me;A.add(C),b.add(S,A),g.add(b),d.eyes.push(S),d.lids.push({g:A,s:w,tone:v.tone||0})}),v.t==="gloss"){let w=new Ht(new Ne(1,20,14),_(v.col,{roughness:.2}));w.scale.set(...v.r),w.position.set(...f(v.c)),g.add(w)}if(v.t==="nostril"&&si(w=>{let b=s.hit([w*v.x,v.y,0],[0,0,1]),x=new Ht(new Ne(1,12,8),_("#1d1620"));x.scale.set(v.r,v.r*.8,v.r*.5),x.position.set(...f(b)),g.add(x)}),v.t==="blush"){let w=s.hit([v.x,v.y,0],[0,0,1]),b=s.grad(...w),x=new Ht(new pr(v.r,20),new vn({color:v.col,transparent:!0,opacity:.5,depthWrite:!1}));x.position.set(...f(w.map((S,C)=>S+b[C]*.006))),x.lookAt(...x.position.toArray().map((S,C)=>S+b[C])),g.add(x)}if(v.t==="hair")for(let w=0;w<v.n;w++){let b=(w-(v.n-1)/2)*.5,x=new Ht(new Cn(.022,.13,8),_(v.col,{roughness:.7}));x.position.set(...f([v.at[0]+b*.07,v.at[1]+.02,v.at[2]])),x.rotation.set(-.35,0,-b),x.castShadow=!0,g.add(x)}if(v.t==="mouth"){let w=(x,S)=>{let C=[];for(let G=0;G<=14;G++){let D=G/14*2-1,X=s.hit([D*S,v.y+(D*D-.5)*x,0],[0,0,1]);C.push(new I(...f(X)))}let A=new rs(new ki(C),28,.0095,6);return new Ht(A,_("#2a1520",{roughness:.6}))},b=()=>{let x=v.w*.82,S=Math.min(.1,v.w*.75),C=[],A=[],N=12,G=5;for(let V=0;V<=G;V++)for(let et=0;et<=N;et++){let q=et/N*2-1,ht=-V/G*S*Math.sqrt(Math.max(0,1-q*q)),K=s.hit([q*x,v.y+.012+ht,0],[0,0,1]),O=f(K);C.push(O[0],O[1],O[2]+.007)}for(let V=0;V<G;V++)for(let et=0;et<N;et++){let q=V*(N+1)+et;A.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}let D=new _e;D.setAttribute("position",new $t(C,3));let X=[];for(let V=0;V<=G;V++)for(let et=0;et<=N;et++)X.push(...V>G*.55?[.95,.25,.3]:[.16,.03,.06]);return D.setAttribute("color",new $t(X,3)),D.setIndex(A),D.computeVertexNormals(),new Ht(D,new We({vertexColors:!0,side:Be,roughness:.6}))};d.mouths={smile:w(.05,v.w),sad:w(-.05,v.w*.8),open:b()};for(let x of Object.values(d.mouths))g.add(x)}}let m=[],y=(v,w)=>{let b=k0(n),x=new I(0,0,1),S=new I(w*.5,-.866,0).cross(x).normalize(),C=s.o.hand*.5;return b.quaternion.setFromRotationMatrix(new re().makeBasis(new I().crossVectors(x,S),x,S)),b.position.set(w*.5*C,-.866*C,s.o.hand*.5),l[v].add(b),m.push(b),b};y("haR",-1),i==="pulpo"&&y("haL",1);let M={hip:p("hips"),th:p("thL"),sh:p("shL"),ft:p("ftL"),ua:p("uaL"),fa:p("faL"),ha:p("haL")};return{root:o,mesh:h,mat:c,B:l,face:d,palas:m,kind:i,spec:M,C:s,hand:s.o.hand}}var nu=1.56,Ke=(i,t,e)=>new I(i,t,e),Jn=el.clamp,Ld=el.lerp,Ae=(i,t,e,n,s,r={})=>({uR:Ke(...i).normalize(),fR:Ke(...t).normalize(),pd:Ke(...e).normalize(),uL:Ke(...n).normalize(),fL:Ke(...s).normalize(),tw:0,ln:0,rl:0,hy:0,hp:0,nw:0,...r}),Te={ready:Ae([-.45,-.78,.3],[.25,.05,.95],[.25,.8,.5],[.45,-.78,.3],[-.3,.1,.95],{ln:.16,hy:-.05}),idle:Ae([-.38,-.9,.12],[-.1,-.45,.85],[.1,.5,.85],[.38,-.9,.05],[.1,-.75,.5],{ln:.02}),run:Ae([-.5,-.8,.15],[-.05,.1,.95],[-.2,.85,.35],[.4,-.85,.1],[-.1,.2,.95],{ln:.3,hy:-.04}),fh0:Ae([-.8,-.2,-.5],[-.45,.4,-.75],[-.2,.95,-.15],[.25,-.15,.95],[-.3,.2,.92],{tw:-.75,ln:.12,hy:-.08}),fh1:Ae([-.65,-.4,.65],[-.62,-.05,.78],[-.9,.25,.3],[.6,-.6,.3],[.3,.1,.9],{tw:.12,ln:.16,hy:-.06}),fh2:Ae([.25,.1,.95],[.75,.55,.15],[.35,.8,-.5],[.75,-.55,-.2],[.5,-.2,.6],{tw:.8,ln:.1}),bh0:Ae([.35,-.35,.85],[.85,.05,.2],[.5,.85,-.1],[.45,-.5,.75],[-.35,.1,.9],{tw:.85,ln:.12,hy:-.08}),bh1:Ae([-.05,-.35,.92],[.25,-.02,.95],[.9,.3,.25],[.6,-.6,.1],[.4,-.1,.8],{tw:.05,ln:.16,hy:-.06}),bh2:Ae([-.75,.15,.6],[-.6,.55,.5],[-.55,.8,-.1],[.7,-.6,-.3],[.4,-.5,.4],{tw:-.7,ln:.08}),sm0:Ae([-.6,.6,-.5],[.05,.45,-.9],[.15,-.65,-.7],[.2,.85,.5],[0,.97,.2],{tw:-.55,ln:-.24,hp:-.25}),sm1:Ae([-.3,.92,.2],[-.25,.95,.12],[.15,.97,.22],[.5,.1,.7],[-.1,-.2,.9],{tw:.1,ln:.05,hp:-.1}),sm2:Ae([.2,-.15,.95],[.35,-.7,.6],[.4,-.85,.35],[.6,-.6,-.2],[.2,-.3,.7],{tw:.6,ln:.55}),lb2:Ae([-.25,.75,.6],[.05,.95,.2],[.1,.92,-.25],[.6,-.5,.2],[.3,.2,.9],{tw:.3,ln:-.1}),dv:Ae([-.15,.95,.2],[-.05,.98,.15],[.05,.98,.2],[.5,.75,.1],[.3,.9,.2],{hp:-.5}),up:Ae([-.5,.82,.05],[-.12,.98,.1],[-.2,.97,.1],[.5,.82,.05],[.12,.98,.1],{ln:-.1,hp:-.2}),sad:Ae([-.16,-.97,.12],[-.02,-.93,.35],[0,-.45,.9],[.16,-.97,.12],[.02,-.93,.35],{ln:.42,hp:.5,hy:-.05}),dz:Ae([-.6,-.75,0],[-.3,-.85,.3],[-.3,-.6,.7],[.6,-.75,0],[.3,-.85,.3],{hp:.25,hy:-.06}),cast:Ae([-.9,.15,.3],[-.35,.9,.3],[-.2,.95,.2],[.9,.15,.3],[.35,.9,.3],{ln:-.18,hp:-.2,hy:-.05}),pound:Ae([-.55,-.45,.55],[.8,.35,.5],[.4,.85,.3],[.55,-.45,.55],[-.8,.35,.5],{ln:-.15,hp:-.15})};for(let i of["fh0","fh1","fh2","bh0","bh1","bh2","sm1","sm2","lb2","dv"])Te[i].nw=1;Te.show=Ae([-.62,-.78,.12],[-.86,.42,.3],[.1,1,-.06],[.45,-.86,.1],[-.42,-.55,.72],{ln:.02});Object.assign(Te,{b1:Ae([-.75,-.6,.25],[-.85,-.45,.3],[-.3,.5,.8],[-.05,-.85,.55],[-.75,-.5,.45],{rl:.1}),b2:Ae([.05,-.85,.55],[.75,-.5,.45],[.3,.5,.8],[.75,-.6,.25],[.85,-.45,.3],{rl:-.1}),b3:Ae([-.95,-.05,.2],[.1,-.7,.7],[.2,.5,.8],[.95,-.05,.2],[-.1,-.7,.7],{ln:.12,hp:-.15}),b4:Ae([-.8,.4,.1],[-.5,-.75,.35],[-.2,.6,.8],[.8,.4,.1],[.5,-.75,.35],{ln:.22,hp:.15,hy:-.05}),b5:Ae([-.62,.78,.1],[-.55,.83,.05],[-.5,.8,.2],[.55,-.8,.1],[-.35,-.55,.75],{tw:-.3,rl:-.12}),b6:Ae([.3,-.6,.75],[.75,-.6,.3],[.6,-.5,.6],[.7,-.65,-.1],[-.2,-.5,.85],{tw:.35,rl:.1,hy:-.07}),b7:Ae([-1,0,.05],[-.05,1,.05],[0,1,.1],[1,0,.05],[.05,-1,.05],{nw:0}),b8:Ae([-1,0,.05],[-.05,-1,.05],[0,-1,.1],[1,0,.05],[.05,1,.05],{nw:0}),b9:Ae([-.4,-.5,.8],[-.05,.1,1],[0,.6,.8],[.4,-.5,.8],[.05,.1,1],{}),b10:Ae([-1,.35,.05],[-.95,.2,.1],[-.6,.7,.3],[1,-.35,.05],[.95,-.2,.1],{rl:.16}),b11:Ae([-1,-.35,.05],[-.95,-.2,.1],[-.6,.4,.5],[1,.35,.05],[.95,.2,.1],{rl:-.16}),b12:Ae([-.98,.1,.1],[-.98,.15,.1],[-.5,.8,.3],[.98,.1,.1],[.98,.15,.1],{ln:-.05})});var hl=Math.PI*2,tu=(i,t=1)=>Math.abs(Math.sin(i*Math.PI))*.22*t,gb={salto:null,vaiven:{p:["b1","b2"],k:15,m:i=>({x:Math.cos(i*hl)*-.13,y:tu(i*2,.25)})},aleteo:{p:["b3","b4"],k:20,m:i=>({y:tu(i*2,.7),ry:Math.floor(i/4)%2?.5*Math.sin(i*Math.PI):0,x:Math.sin(i*Math.PI/2)*.18})},disco:{p:["b5","b6"],k:13,m:i=>({x:Math.sin(i*hl)*.12,y:tu(i*2,.2),ry:i%8>6?(i%8-6)*Math.PI:0})},robot:{p:["b7","b9","b8","b9"],k:42,m:i=>({ry:[0,.55,0,-.55][Math.floor(i*2)%4],y:0})},ondas:{p:["b10","b11"],k:9,m:i=>({x:Math.sin(i*Math.PI)*.22,rz:Math.sin(i*Math.PI)*.09,y:0})},peonza:{p:["b12","b12","b12","up"],k:12,m:i=>({ry:i*hl*.9,y:i%2>1.5?Math.sin((i%2-1.5)*hl)*.5:0})},estrella:{p:["b5","b6","b10","b11","b3","b4","b12","up"],k:16,m:i=>({x:Math.sin(i*Math.PI)*.2,y:tu(i*2,.8),ry:i%4>3?(i%4-3)*hl:0})}},Y0=["uR","fR","pd","uL","fL"],xb=["tw","ln","rl","hy","hp","nw"],vb=i=>{let t={...i};for(let e of Y0)t[e]=i[e].clone();return t},_b=(i,t,e)=>{for(let n of Y0)i[n].lerp(t[n],e).normalize();for(let n of xb)i[n]=Ld(i[n],t[n],e)},Ws=new In,Aa=new In,Ra=new In,ul=new re,q0=Ke(0,0,0),fl=Ke(0,0,0),dl=Ke(0,0,0),Xs=Ke(0,0,0),yb=new Bn,eu=class{constructor(t){this.A=t;let e=t.spec,n=(s,r)=>Ke(s[0]-r[0],s[1]-r[1],s[2]-r[2]);this.cur=vb(Te.idle),this.ph=0,this.t=Math.random()*9,this.bl=2,this.lag=Ke(0,0,0),this.yaw=0,this.sq=0,this.sqv=0,this.look=[0,0],this.mouth="",this.l1=n(e.sh,e.th).length(),this.l2=n(e.ft,e.sh).length(),this.th=n(e.th,e.hip),this.ft=Ke(...e.ft),this.dU=Ke(.5,-.866,0),this.leg=this.l1+this.l2,this.has=t.C.o.noLeg!==!0,this.hipY=e.hip[1],this.a1=n(e.fa,e.ua).length(),this.a2=n(e.ha,e.fa).length()+t.C.o.hand*.5+.52,this.pd=Ke(0,0,1),this.pL=Ke(0,0,1),this.rw=0}reach(t,e,n){let s=this.A.B,r=t==="L"?1:-1,a=s.chest;a.updateWorldMatrix(!0,!1);let o=Ke(...e).applyMatrix4(ul.copy(a.matrixWorld).invert()).sub(s["ua"+t].position),l=this.a1,c=this.a2,h=Jn(o.length(),Math.abs(l-c)+.05,l+c-.01),p=o.normalize(),u=Math.acos(Jn((l*l+h*h-c*c)/(2*l*h),-1,1)),f=Ke(r*.9,-.7,-.25);f.addScaledVector(p,-f.dot(p)).normalize();let d=p.clone().multiplyScalar(Math.cos(u)).addScaledVector(f,Math.sin(u)),_=p.multiplyScalar(h).addScaledVector(d,-l).normalize(),g=t==="L"?this.uL:this.uR,m=t==="L"?this.fL:this.fR,y=t==="L"?this.pL:this.pd;g.lerp(d,n).normalize(),m.lerp(_,n).normalize(),y.lerp(_,n).normalize()}setMouth(t){if(this.mouth!==t){this.mouth=t;for(let[e,n]of Object.entries(this.A.face.mouths))n.visible=e===t}}arm(t,e,n,s,r=0){let a=this.A.B,o=t==="L"?1:-1,l=q0.set(o*.5,-.866,0);if(Ws.setFromUnitVectors(l,e),a["ua"+t].quaternion.copy(Ws),Aa.setFromUnitVectors(l,n),a["fa"+t].quaternion.copy(Ws).invert().multiply(Aa),!s){a["ha"+t].quaternion.identity();return}let c=fl.copy(s),h=dl.copy(n).addScaledVector(s,-n.dot(s));if(h.lengthSq()<1e-4&&h.set(0,.01,1),h.normalize(),r>.01&&(Xs.set(-s.x*s.z,-s.y*s.z,1-s.z*s.z),Xs.lengthSq()>.02)){let f=Ke(0,0,0).crossVectors(s,Xs.normalize());f.dot(h)<-.05&&f.negate(),h.lerp(f,r).normalize()}let p=Xs.crossVectors(h,c);ul.makeBasis(p,h,c),Ra.setFromRotationMatrix(ul),fl.set(0,0,1),dl.copy(l),Xs.crossVectors(dl,fl),ul.makeBasis(Xs,dl,fl);let u=this.q3||(this.q3=new In);u.setFromRotationMatrix(ul).invert(),Ra.multiply(u),a["ha"+t].quaternion.copy(Aa).invert().multiply(Ra)}update(t,e){let n=this.A,s=n.B,r=this.cur,a=n.spec;this.t+=t;let o=this.t,l=Math.hypot(e.vx,e.vz),c=Math.cos(e.yaw),h=Math.sin(e.yaw),p=e.vx*c-e.vz*h,u=e.vx*h+e.vz*c,f=e.y>.02,d=l>1.4?Te.run:e.phase==="idle"?Te.idle:Te.ready,_=11,g="smile",m=e.swing,y=m&&m.fh;if(e.want){let it=e.ball?(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h:-1;d=e.ball&&e.ball[1]>2.1&&e.want==="hit"||f&&e.want==="hit"?Te.sm0:it<=.1?Te.fh0:Te.bh0,_=16}if(m&&e.hitT<.5){let it=e.hitT,at=m.kind,St=/smash|kick/.test(at)||at==="super"&&m.y>1.9,Jt=at==="lob"||at==="drop";it<.05?(d=at==="dive"?Te.dv:St?Te.sm1:y?Te.fh1:Te.bh1,_=60):it<.4&&(d=at==="dive"?Te.dv:St?Te.sm2:Jt?Te.lb2:y?Te.fh2:Te.bh2,_=20),it<.45&&(g="open")}if(e.dive>0&&(d=Te.dv,_=24,g="open"),e.cast>0&&(d=Te.cast,_=20,g="open"),e.stun>0&&(d=e.slip>0?Te.up:Te.dz,g=e.slip>0?"open":"sad"),e.mood>0){g="open";let it=n.kind;d=it==="gorila"||it==="panda"?Te.pound:Te.up,_=14}else e.mood<0&&(d=Te.sad,_=5,g="sad");let M=e.dance&&gb[e.dance],v=null;if(M){let it=e.beat||0;v=M.m(it),d=Te[M.p[Math.floor(it*2)%M.p.length]],_=M.k,g="open"}e.pose&&(d=Te[e.pose]||d),e.mouth&&(g=e.mouth),_b(r,d,1-Math.exp(-_*t)),this.setMouth(g),this.sqv+=(-this.sq*260-this.sqv*15)*t,this.sq+=this.sqv*t,this.air&&!f&&(this.sqv-=2.6),!this.air&&f&&(this.sqv+=2),m&&e.hitT<t*1.5&&(this.sqv+=1),this.air=f;let w=Jn(this.sq+(f?.05:0),-.22,.22);n.root.scale.set(1-w*.5,1+w,1-w*.5).multiplyScalar(e.scale||nu);let b=e.mood>0&&!M?Math.abs(Math.sin(o*7.5))*.32:0,x=Math.atan2(Math.sin(e.yaw-this.yaw),Math.cos(e.yaw-this.yaw));this.yaw+=x*Math.min(1,t*14);let S=this.lie=Ld(this.lie||0,e.dive>0||e.slip>.12||m&&m.kind==="dive"&&e.hitT<.38?1:0,1-Math.exp(-16*t));n.root.position.set(e.x,e.y+b+S*.16,e.z),n.root.rotation.set(0,this.yaw+(v?v.ry||0:e.mood>0&&(n.kind==="zorro"||n.kind==="camaleon")?Math.sin(o*3.7)*.9:0),0),v&&(n.root.position.y+=v.y||0);let C=Jn(l/5.5,0,1.25),A=.62+l*.13;this.ph+=l*t/A*Math.PI*2*.72;let N=f?0:Math.abs(Math.sin(this.ph))*.05*C+Math.sin(o*2.3)*.008*(1-C);this.lag.x+=(p-this.lag.x)*Math.min(1,t*6),this.lag.z+=(u-this.lag.z)*Math.min(1,t*6);let G=r.hy*this.hipY*2,D=r.ln*.5+Jn(this.lag.z*.035,-.22,.28),X=Jn(-this.lag.x*.04,-.3,.3);s.hips.position.y=this.hipY+G+N-C*.03,s.hips.rotation.set(D*.45+S*1.15,r.tw*.28,X*.7+(e.stun>0?Math.sin(o*9)*.12:0)),s.chest.rotation.set(D*.75+Math.sin(o*2.3)*.012,r.tw*.72+Math.sin(this.ph)*-.13*C,X*.4+r.rl),s.hips.position.x=v&&v.x||0,v&&(s.hips.rotation.z+=-(v.x||0)*.9+(v.rz||0),s.chest.rotation.z+=(v.x||0)*.7+(v.rz||0)),e.mood>0&&d===Te.pound&&(s.chest.rotation.z+=Math.sin(o*15)*.08);let V=this.uL||(this.uL=Ke(0,0,0)),et=this.fL||(this.fL=Ke(0,0,0)),q=this.uR||(this.uR=Ke(0,0,0)),ht=this.fR||(this.fR=Ke(0,0,0));if(V.copy(r.uL),et.copy(r.fL),q.copy(r.uR),ht.copy(r.fR),d===Te.run){let it=Math.sin(this.ph)*.6*C;V.z+=it,et.y+=it*.4,q.z-=it*.5}if(d===Te.pound){let it=Math.sin(o*15)*.28;et.z+=it,ht.z-=it}d===Te.up&&(V.x+=Math.sin(o*11)*.16,q.x+=Math.sin(o*11)*.16),e.stun>0&&(V.z+=Math.sin(o*6)*.3,q.z-=Math.sin(o*6)*.3),this.pd.copy(r.pd),this.pL.set(-r.pd.x,r.pd.y,r.pd.z);let K=0,O=null;if(m&&m.p&&e.hitT<.16)O=m.p,K=Jn((.16-e.hitT)/.1,0,1);else if(e.want&&e.ball&&!e.pose){let it=Math.hypot(e.ball[0]-e.x,e.ball[1]-e.y-1.2,e.ball[2]-e.z);O=e.ball,K=Jn((2.5-it)/1.3,0,1),K*=K}if(K>.01){let it=n.palas[1]&&(O[0]-e.x)*c-(O[2]-e.z)*h>0;this.reach(it?"L":"R",O,K)}this.arm("R",q.normalize(),ht.normalize(),this.pd,Math.max(r.nw,K)),n.palas[1]?this.arm("L",V.normalize(),et.normalize(),this.pL,Math.max(r.nw,K)):this.arm("L",V.normalize(),et.normalize());let Y=0,tt=0;if(e.ball){let it=(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h,at=(e.ball[0]-e.x)*h+(e.ball[2]-e.z)*c,St=e.ball[1]-1.5;Y=Jn(Math.atan2(it,Math.max(.3,at)),-1,1),tt=Jn(-Math.atan2(St,Math.hypot(it,at)+.4),-.85,.5)}e.gaze&&(Y=e.gaze[0],tt=e.gaze[1]);let mt=this.look;mt[0]+=(Y-mt[0])*Math.min(1,t*9),mt[1]+=(tt-mt[1])*Math.min(1,t*9);let k=e.mood<0?1:0;s.head.rotation.set(mt[1]*.6*(1-k)+r.hp*.6-D*.9-S*.75,mt[0]*.6*(1-k)-r.tw*.75,(e.stun>0?Math.sin(o*8)*.22:0)-X*.5+(e.mood>0?Math.sin(o*7.5)*.1:0)),this.bl-=t,this.bl<0&&(this.bl=1.6+Math.random()*3.2);let ft=this.bl<.12?1:0,_t=e.want?.3:0;for(let it of n.face.eyes)it.rotation.set(Jn(mt[1]*.4,-.3,.3),Jn(mt[0]*.45,-.4,.4),0);for(let it of n.face.lids){let at=-.98+it.tone*1.5+_t*.55+k*.5+(e.stun>0?.7:0);it.g.rotation.set(ft?.95:at,0,it.s*(_t*-.9+k*.55)*-1)}if(this.has){let it=q0.set(p,0,u);l>.2?it.divideScalar(l):it.set(0,0,0);let at=Math.min(this.leg*.85,A*.32)*Math.min(1,l/2),St=it.x,Jt=it.z;for(let[At,Pt,ne]of[["L",1,0],["R",-1,Math.PI]]){let ct=this.ph+ne,wt=Math.cos(ct),Mt=Math.max(0,Math.sin(ct)),Lt=fl.copy(this.th);Lt.x*=Pt,Lt.applyEuler(s.hips.rotation).add(s.hips.position);let yt=dl.set(this.ft.x*Pt*(1+(1-C)*.28),this.ft.y,0);yt.x+=St*at*wt,yt.z+=Jt*at*wt,yt.y+=Mt*(.07+.11*C)*Math.min(1,l/1.5)*this.leg*2.4,(f||b>.05)&&(yt.y-=.02,yt.z-=Pt*.1+.06,yt.y+=.08),S>.02&&yt.lerp(Xs.set(this.ft.x*Pt*1.3,.18,-this.leg*1.05),S);let Yt=yt.sub(Lt),Ft=Jn(Yt.length(),.04,this.leg*.999),jt=this.l1,ie=this.l2;Yt.normalize();let ge=Jn((jt*jt+Ft*Ft-ie*ie)/(2*jt*Ft),-1,1),U=Math.acos(ge),Xe=Xs.set(Pt*.22,0,1).addScaledVector(Yt,-(Pt*.22*Yt.x+Yt.z)).normalize(),oe=Ke(0,0,0).copy(Yt).multiplyScalar(Math.cos(U)).addScaledVector(Xe,Math.sin(U)),Ee=oe.clone().multiplyScalar(jt),Et=Yt.clone().multiplyScalar(Ft).sub(Ee).normalize(),Re=Ra.setFromEuler(s.hips.rotation).invert();oe.applyQuaternion(Re),Et.applyQuaternion(Re);let Bt=this.dn||(this.dn=Ke(0,-1,0));Ws.setFromUnitVectors(Bt,oe),s["th"+At].quaternion.copy(Ws),Aa.setFromUnitVectors(Bt,Et),s["sh"+At].quaternion.copy(Ws).invert().multiply(Aa);let Wt=Jt*wt*-.25*C+(Mt>0?Mt*.5*C:0)+(f?.5:0)+S*1.1;Ws.setFromEuler(s.hips.rotation).multiply(Aa).invert(),Ra.setFromEuler(yb.set(Wt,Pt*.22,0)),s["ft"+At].quaternion.copy(Ws).multiply(Ra)}}for(let it=0;it<6&&s["te"+it+"a"];it++){let at=(it+.5)/6*Math.PI*2,St=Math.sin(this.ph*1.2+it*2.1)*.5*Math.min(1,C+.02)+Math.sin(o*2.4+it)*.07+(f?-.25:0)+b*.8;s["te"+it+"a"].rotation.set(-Math.cos(at)*St*.5+this.lag.z*.035,0,Math.sin(at)*St*.5-this.lag.x*.035),s["te"+it+"b"].rotation.set(-Math.cos(at)*St,0,Math.sin(at)*St)}if(s.tail1){let it=Math.sin(o*(e.mood>0?14:3)+(l>1?this.ph:0))*(e.mood>0?.4:.16);s.tail1.rotation.set(-this.lag.z*.02+N,it-this.lag.x*.03,0),s.tail2&&s.tail2.rotation.set(0,it*.8-this.lag.x*.03,0),s.tail3&&s.tail3.rotation.set(0,it*.6,0)}if(s.earL){let it=n.kind==="elefante",at=it?Math.sin(o*(e.mood>0||e.cast>0?13:2.2))*(e.mood>0||e.cast>0?.45:.1)+C*.3:k*.5+C*-.25;it?(s.earL.rotation.y=at,s.earR.rotation.y=-at):(s.earL.rotation.set(C*-.35,0,-at),s.earR.rotation.set(C*-.35,0,at))}if(s.tr1){let it=Math.sin(o*2.6)*.1,at=e.cast>0||e.wind>0?-1.15:e.mood>0?-1.3+Math.sin(o*12)*.15:k*.25;this.tk=Ld(this.tk||0,at,Math.min(1,t*9)),s.tr1.rotation.set(this.tk+C*.1,it-this.lag.x*.04,0),s.tr2.rotation.set(this.tk*.35,it*1.4,0)}}};function Gn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let d=0;d<f.count;++d)p.push(f.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(p)}for(let h in r){let p=$0(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<p;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let d=$0(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function $0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?kn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ge(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let u=0,f=h.count;u<f;u++)for(let d=0;d<e;d++){let _=h.getComponent(u,d);o.setComponent(u+p,d,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Mb=new Float64Array(1),d2=new Int32Array(Mb.buffer);var an=["#ffb300","#ff3b7d"],iu=I,qt=Math.PI,pl=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},$n=(i,t,e)=>{i=i.index?i.toNonIndexed():i;for(let o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&i.deleteAttribute(o);let n=i.attributes.position.count,s=new Float32Array(n*3),r=new It(t),a=i.attributes.position;for(let o=0;o<n;o++)e&&r.set(e(a.getX(o),a.getY(o),a.getZ(o))||t),s.set([r.r,r.g,r.b],o*3);return i.setAttribute("color",new Ge(s,3)),i},Ze=(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1)=>i.applyMatrix4(new re().compose(new iu(t,e,n),new In().setFromEuler(new Bn(s,r,a)),typeof o=="number"?new iu(o,o,o):new iu(...o))),Ln=(i,t,e,n,...s)=>$n(Ze(new wi(t,e,n),...s),i),Yn=(i,t,e,n,s,...r)=>$n(Ze(new Ve(t,e,n,s),...r),i),Pn=(i,t,...e)=>$n(Ze(new Ne(t,18,12),...e),i),Nd=(i,t,e,n,...s)=>$n(Ze(new Cn(t,e,n),...s),i),Z0=()=>{let[i,t]=pl(32,32),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#fff"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new _n(i)},bb=i=>()=>(i=i*16807%2147483647)/2147483647,J0=(i,t,e,n,s=0,r=1)=>i.map(a=>Ze(a,t,e,n,0,s,0,r)),Sb=i=>{let t=[],e=.5+i()*.9,n=0;for(let s=0;s<9;s++){let r=s/9;t.push(Yn(s%2?"#b98345":"#a37038",.2-r*.07,.24-r*.07,.62,9,e*r*r,n+.3,0,0,0,-e*r*.32)),n+=.58}for(let s=0;s<9;s++){let r=s/9*qt*2+i(),a=new yn(.95,3,2,8),o=a.attributes.position;a.rotateX(-qt/2),a.translate(0,0,1.5);for(let l=0;l<o.count;l++){let c=o.getZ(l),h=c/3;o.setX(l,o.getX(l)*Math.sin(qt*Math.min(1,h*.9+.12))),o.setY(l,Math.sin(h*2.1)*.75-h*h*1.7-Math.abs(o.getX(l))*.5)}a.computeVertexNormals(),t.push($n(Ze(a,e,n+.05,0,0,r,0),s%2?"#2fae4a":"#46c456"))}for(let s=0;s<3;s++)t.push(Pn("#7a4a22",.17,e+Math.sin(s*2.1)*.2,n-.12,Math.cos(s*2.1)*.2));return t},Dd=(i,t=["#2f9e44","#43b856","#1f8a3a"])=>{let e=2.4+i()*2.6,n=[Yn("#8a5a34",.24,.42,e,9,0,e/2,0)];for(let s=0;s<6;s++)n.push(Pn(t[s%3],1+i()*.7,(i()-.5)*2.4,e+i()*1.6,(i()-.5)*2.4,0,0,0,[1,.82,1]));return n},wb=(i,t)=>{let e=.8+i()*.8,n=[Yn("#7a5236",.16,.24,1,8,0,.5,0)];for(let s=0;s<4;s++)n.push(Nd(s%2?"#1f8f6b":"#23a077",1.45-s*.3,1.35,11,0,1.35+s*.78,0)),t&&n.push(Nd("#ffffff",1.08-s*.24,.72,11,0,1.72+s*.78,0));return n.map(s=>Ze(s,0,0,0,0,0,0,e))},Eb=(i,t="#ffffff")=>{let e=[],n=5+Math.floor(i()*4);for(let s=0;s<n;s++)e.push(Pn(t,1.6+i()*1.6,(s-n/2)*1.9,i()*.9,(i()-.5)*2,0,0,0,[1.15,.72,1]));return e},Ca=(i,t)=>[$n(Ze(new Ne(2.2,24,18),0,0,0,0,0,0,[1,1.16,1]),i,(e,n,s)=>Math.floor((Math.atan2(s,e)+qt)/(qt/4)+.01)%2?i:t),Yn(t,.7,.45,.7,14,0,-2.6,0),Ln("#a86a35",.8,.6,.8,0,-3.8,0),...[1,-1].flatMap(e=>[1,-1].map(n=>Yn("#6b4a2c",.02,.02,.95,4,e*.35,-3.15,n*.35)))],Tb=i=>[Yn("#ffffff",.05,.05,2.5,8,0,1.25,0),$n(Ze(new Cn(1.5,.75,16,1,!0),0,2.5,0),i,(t,e,n)=>Math.floor((Math.atan2(n,t)+qt)/(qt/4)+.01)%2?i:"#ffffff"),Ln(i,.8,.16,1.9,1.3,.3,0),Ln("#ffffff",.8,.16,.7,1.3,.6,-.85,-.7)],K0=(i,t)=>[$n(Ze(new gr(1,1),0,.3,0,i()*3,i()*3,0,[1+i()*.6,.7+i()*.5,1]),t)],Ab=(i,t,e)=>{let n=16+i()*16,s=12+i()*9;return[$n(Ze(new Cn(s,n,9,5),0,n/2-1,0,0,i()*3,0),t,(r,a)=>a>n*.52?e:t)]},Rb=(i,t)=>[Yn("#fff1dc",.28,.4,1.3,12,0,.65,0),$n(Ze(new Ne(1.1,20,10,0,qt*2,0,qt/2),0,1.15,0,0,0,0,[1,.85,1]),i),...[0,1,2,3,4].map(e=>Pn("#ffffff",.17,Math.sin(e*1.3)*.75,1.72-e%2*.25,Math.cos(e*1.3)*.75,0,0,0,[1,.5,1]))].map(e=>Ze(e,0,0,0,0,0,0,t)),Cb={playa:{sky:["#1b7fe8","#6cc6ff","#dff6ff"],sun:"#fff3d0",sunI:3.1,hemi:["#d3edff","#ffd9a0",1.75],court:"#1b7cf0",court2:"#1569d6",apron:"#22c1c9",edge:"#ffffff",stand:["#ff8a3d","#ffffff"],ground:"#ffe0a3",dir:[-9,17,9]},selva:{sky:["#2f8fd8","#9fe0e6","#f2ffe0"],sun:"#fff0c4",sunI:2.9,hemi:["#dcf6e6","#8fd07a",1.6],court:"#6d4be8",court2:"#5b3ad0",apron:"#e9b45a",edge:"#fff6df",stand:["#c9a36a","#a9824e"],ground:"#58b549",dir:[8,17,8]},nieve:{sky:["#3f6fe0","#9cc8ff","#fbe9ff"],sun:"#fff0ea",sunI:2.5,hemi:["#e6efff","#bcd4ff",1.8],court:"#1d54d8",court2:"#1746bb",apron:"#8fd6f5",edge:"#ffffff",stand:["#e9f4ff","#9fc4ee"],ground:"#f4faff",dir:[-8,15,9]},feria:{sky:["#12103f","#3a2a8c","#c0529f"],sun:"#ffd9f4",sunI:2.2,hemi:["#a99cff","#ff9ad0",1.45],court:"#3a35d6",court2:"#2f2abb",apron:"#7a2fc2",edge:"#ffe9ff",stand:["#5b3fd0","#ff5fa8"],ground:"#4a2f8c",dir:[7,17,9],night:!0}};function j0(i,t){let e=Cb[i],n=new Me,s=bb({playa:11,selva:23,nieve:37,feria:51}[i]),{W:r,L:a}=ks,o=[],l=(L,F,W={})=>{let ot=new Ht(L,F);return ot.castShadow=!!W.cast,ot.receiveShadow=W.recv!==!1,n.add(ot),ot},c=new hi({vertexColors:!0,side:Be}),h=new Ht(new Ne(230,32,20),new Le({side:Mn,depthWrite:!1,fog:!1,uniforms:{a:{value:new It(e.sky[0])},b:{value:new It(e.sky[1])},c:{value:new It(e.sky[2])},n:{value:e.night?1:0},t:{value:0}},vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b,c; uniform float n,t; float h(vec2 q){ return fract(sin(dot(q,vec2(41.3,289.1)))*45758.5); } void main(){ float y=max(p.y,0.); vec3 k=mix(c,b,smoothstep(0.,.22,y)); k=mix(k,a,smoothstep(.16,.75,y)); if(n>.5){ vec2 g=vec2(atan(p.z,p.x)*60.,p.y*90.); vec2 f=floor(g); float s=step(.965,h(f)); k+=s*smoothstep(.45,.0,length(fract(g)-.5))*smoothstep(.08,.4,y)*(.6+.4*sin(t*2.+h(f+3.)*40.)); } gl_FragColor=vec4(k,1.); }"}));h.renderOrder=-10,n.add(h),o.push((L,F)=>{h.material.uniforms.t.value=F});let p=new So(e.sky[2],55,210),u=t.hi?64:40,[f,d]=pl((r*2+1)*u,(a*2+1)*u);d.scale(u,u),d.translate(r+.5,a+.5),d.fillStyle=e.court,d.fillRect(-r-1,-a-1,r*2+2,a*2+2),d.fillStyle=e.court2;for(let L=0;L<13;L++)L%2&&d.fillRect(-r,-a+L*2,r*2,2);for(let L=0;L<(t.hi?26e3:9e3);L++)d.fillStyle=s()<.5?"rgba(255,255,255,.07)":"rgba(0,10,60,.07)",d.fillRect((s()-.5)*r*2.1,(s()-.5)*a*2.05,.035,.035);d.save(),d.globalAlpha=.13,d.fillStyle="#fff",d.font='400 3.1px "Lilita One", sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("PALAZOO",0,4.9),d.rotate(qt),d.fillText("PALAZOO",0,4.9),d.restore(),d.strokeStyle="#fff",d.lineWidth=.11,d.strokeRect(-r+.06,-a+.06,r*2-.12,a*2-.12),d.beginPath();for(let L of[1,-1])d.moveTo(-r,L*8.6),d.lineTo(r,L*8.6);d.moveTo(0,-8.6-.2),d.lineTo(0,8.6+.2),d.stroke();let _=new _n(f);_.colorSpace=je,_.anisotropy=8;let g=l(new yn(r*2+1,a*2+1),new We({map:_,roughness:.78}));g.rotation.x=-qt/2,g.position.y=0,l(Gn([Ln(e.apron,r*2+8.4,.5,a*2+9,0,-.262,0),Ln(e.edge,r*2+8.9,.34,a*2+9.5,0,-.42,0)]),c);let[m,y]=pl(64,64);y.strokeStyle="#1a2036",y.lineWidth=7,y.strokeRect(0,0,64,64);let M=new _n(m);M.wrapS=M.wrapT=Rs,M.repeat.set(r*2/.16,.95/.16),M.anisotropy=4;let v=l(new yn(r*2,.95-.06),new vn({map:M,transparent:!0,side:Be,opacity:.8}),{recv:!1});v.position.y=.95/2-.03,l(Gn([Ln("#ffffff",r*2,.11,.05,0,.95-.04,0),Ln("#ffffff",.09,.95,.04,0,.95/2,0),Yn("#20263d",.08,.08,.95+.14,12,r-.05,.95/2+.05,0),Yn("#20263d",.08,.08,.95+.14,12,-r+.05,.95/2+.05,0)]),c,{cast:!0});let w=4.6,b=2.9,x=[0,1,2].map(()=>new me(0,-9,0,9)),S=0,C=new Le({transparent:!0,depthWrite:!1,side:Be,uniforms:{h:{value:x},tc:{value:new It(e.sky[1])}},vertexShader:"varying vec3 w; varying vec2 u; varying vec3 n; void main(){ u=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; varying vec2 u; varying vec3 n; uniform vec4 h[3]; uniform vec3 tc; void main(){ vec3 v=normalize(cameraPosition-w); float f=pow(1.-abs(dot(v,n)),2.5); float s=smoothstep(.985,1.,sin((w.x+w.y*.7+w.z)*.55+.8))*.0+smoothstep(.78,.8,sin((w.x+w.z)*1.1+w.y*1.6))*.05; float e=1.-smoothstep(0.,.035,min(min(u.x,1.-u.x)*2.1,min(u.y,1.-u.y)*2.9)); float a=.07+f*.3+s+e*.5; vec3 c=mix(tc,vec3(1.),.55+e*.45);
      for(int i=0;i<3;i++){ float d=distance(w,h[i].xyz),t=h[i].w; float k=smoothstep(.34,0.,abs(d-t*7.))*max(0.,1.-t*1.7)+max(0.,1.-d*2.4)*max(0.,1.-t*5.); a+=k*.75; c=mix(c,vec3(1.),clamp(k,0.,1.)); } gl_FragColor=vec4(c,clamp(a,0.,.92)); }`}),A=(L,F,W,ot,dt,P)=>Ze(new yn(L,F),W,ot,dt,0,P),N=[],G=[],D=[],X=[],V=[],et=[],q=e.night?"#e7dcff":"#24304f";for(let L of[1,-1]){let W=r*2/5;for(let ot=0;ot<5;ot++)(L>0?G:N).push(A(W-.03,b,-r+W*(ot+.5),b/2,L*a,0));for(let ot of[1,-1])for(let dt=0;dt<2;dt++)N.push(A(w/2-.03,b,ot*r,b/2,L*(a-w/4-dt*w/2),qt/2))}let ht=L=>L>a-.1?X:D,K=(L,F,W=3.5)=>ht(F).push(Ln(q,.1,W,.1,L,W/2,F)),O=(L,F,W,ot,dt)=>ht(dt).push(Ln(q,L,.08,F,W,ot,dt));for(let L of[1,-1]){for(let F of[1,-1])K(F*r,L*a),K(F*r,L*(a-w/2)),K(F*r,L*(a-w)),K(F*r,L*(a-w)*.5);K(L*r,0);for(let F=1;F<5;F++)K(-r+F*r*2/5,L*a);O(r*2,.1,0,3.5,L*a),O(r*2,.06,0,b,L*a),O(.1,a*2,L*r,3.5,0);for(let F of[1,-1])O(.06,w,L*r,b,F*(a-w/2))}l(Gn(D),new hi({vertexColors:!0}),{cast:!0,recv:!1});let Y=new hi({vertexColors:!0,transparent:!0,opacity:1}),tt=l(Gn(X),Y,{recv:!1});tt.renderOrder=7;let mt=l(Gn(N),C,{recv:!1});mt.renderOrder=6;let k=l(Gn(G),C,{recv:!1});k.renderOrder=6;let[ft,_t]=pl(64,64);_t.strokeStyle=e.night?"#cfc0ff":"#33406a",_t.lineWidth=5,_t.strokeRect(0,0,64,64);let it=new _n(ft);it.wrapS=it.wrapT=Rs,it.anisotropy=8;let at=(L,F,W,ot,dt,P)=>{let Z=A(L,F,W,ot,dt,P),rt=Z.attributes.uv;for(let pt=0;pt<rt.count;pt++)rt.setXY(pt,rt.getX(pt)*L/.13,rt.getY(pt)*F/.13);(dt>a-.1?et:V).push(Z)};for(let L of[1,-1]){at((a-w)*2,3.5,L*r,3.5/2,0,qt/2),at(r*2,3.5-b,0,(3.5+b)/2,L*a,0);for(let F of[1,-1])at(w,3.5-b,F*r,(3.5+b)/2,L*(a-w/2),qt/2)}let St=l(Gn(V),new vn({map:it,transparent:!0,opacity:.55,side:Be,depthWrite:!1}),{recv:!1});St.renderOrder=5;let Jt=l(Gn(et),St.material.clone(),{recv:!1});Jt.renderOrder=7;let[At,Pt]=pl(2048,96),ne=new _n(At);ne.wrapS=Rs,ne.colorSpace=je;let ct=(L,F="#1c1f4a",W=["#ffffff",an[0],an[1],"#5fe3ff"])=>{Pt.fillStyle=F,Pt.fillRect(0,0,2048,96),Pt.font='400 66px "Lilita One", sans-serif',Pt.textBaseline="middle";let ot=2048/Math.max(1,Math.round(2048/(Pt.measureText(L).width+80)));for(let dt=0,P=0;P<2047;P+=ot,dt++)Pt.fillStyle=W[dt%W.length],Pt.fillText(L,P+24,52),Pt.beginPath(),Pt.arc(P+ot-22,48,11,0,7),Pt.fill();ne.needsUpdate=!0};ct("PALAZOO");let wt=new vn({map:ne,color:new It(1.12,1.12,1.12)}),Mt=(L,F,W,ot)=>{let dt=Ze(new yn(L,.95),F,.5,W,-.14,0,0),P=dt.attributes.uv;Ze(dt,0,0,0,0,0,0);for(let rt=0;rt<P.count;rt++)P.setX(rt,P.getX(rt)*L/17);let Z=new Ht(dt,wt);dt.translate(-F,0,-W),Z.position.set(F,0,W),Z.rotation.y=ot,n.add(Z)};Mt(r*2+6,0,-a-3.6,0),Mt(a*2+7,-r-3.4,0,qt/2),Mt(a*2+7,r+3.4,0,-qt/2),o.push(L=>{ne.offset.x=(ne.offset.x+L*.025)%1});let Lt=[],yt=[],Yt=t.hi?6:5,Ft=(L,F,W,ot)=>{let dt=new re().makeRotationY(ot).setPosition(F,0,W);for(let P=0;P<Yt;P++){let Z=1.1+P*.82,rt=-(P*1.25+.62);Lt.push(Ln(e.stand[P%2],L,Z,1.25,0,Z/2-.3,rt).applyMatrix4(dt));for(let pt=0;pt<L/.92-1;pt++)if(s()<.9){let xt=new iu(-L/2+.75+pt*.92+(s()-.5)*.12,Z-.32,rt+.1).applyMatrix4(dt);yt.push([xt.x,xt.y,xt.z,ot])}}Lt.push(Ln(e.edge,L+.5,.3,.4,0,1.1+Yt*.82-.1,-(Yt*1.25+.2)).applyMatrix4(dt))};Ft(r*2+5.4,0,-a-4.4,0),Ft(a*2+3,-r-4.3,-.5,qt/2),Ft(a*2+3,r+4.3,-.5,-qt/2),l(Gn(Lt),new hi({vertexColors:!0}));let jt=(L,F)=>{L=$n(L,"#fff");let W=L.attributes.position.count,ot=new Float32Array(W).fill(F);return L.setAttribute("kind",new Ge(ot,1)),L},ie=(L,...F)=>Ze(L<.08?new Ne(L,5,4):L<.2?new Ne(L,7,5):new Ne(L,10,7),...F),ge=[[ie(.12,.2,1.2,0),ie(.12,-.2,1.2,0)],[ie(.09,.12,1.36,0,0,0,-.15,[1,2.4,.7]),ie(.09,-.12,1.36,0,0,0,.15,[1,2.4,.7])],[Ze(new Cn(.1,.24,6),.17,1.24,0,0,0,-.3),Ze(new Cn(.1,.24,6),-.17,1.24,0,0,0,.3)]],U={t:{value:0},hy:{value:.15}},Xe=new hi;Xe.onBeforeCompile=L=>{Object.assign(L.uniforms,{cT:U.t,cH:U.hy}),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute float kind; attribute vec3 seed; attribute vec3 shirt; varying vec3 vk; uniform float cT,cH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=seed.x*6.283,ju=abs(sin(cT*(3.4+seed.x*2.4+cH*4.)+ph))*(.05+cH*.5)*step(.3-cH*.7,seed.y); transformed.y+=ju; if(kind>2.5) transformed.y-=(1.-clamp(cH*1.5+seed.z*.3,0.,1.))*.5; vk=kind<.5?shirt:kind>1.5&&kind<2.5?vec3(.05,.04,.08):instanceColor;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vk;`).replace("#include <color_fragment>","diffuseColor.rgb=vk;")};let oe=[],Ee=["#f2a65a","#8d99b8","#ffffff","#b98a5e","#f7d154","#ff9fb5","#7fd18b","#c9a6f2","#6b4a38"],Et=Math.min(yt.length,t.crowd);for(let L=yt.length-1;L>0;L--){let F=Math.floor(s()*(L+1));[yt[L],yt[F]]=[yt[F],yt[L]]}let Re=new rn,Bt=new It;ge.forEach((L,F)=>{let W=yt.slice(0,Et).filter((rt,pt)=>pt%3===F),ot=Gn([jt(Ze(new ss(.24,.3,2,8),0,.4,0),0),jt(ie(.3,0,.98,0),1),...L.map(rt=>jt(rt,1)),jt(ie(.04,.11,1.02,.27),2),jt(ie(.04,-.11,1.02,.27),2),jt(ie(.055,0,.92,.29,0,0,0,[1.2,.8,1]),2),jt(Ze(new ss(.07,.3,1,5),.32,.92,.02,0,0,-.35),3),jt(Ze(new ss(.07,.3,1,5),-.32,.92,.02,0,0,.35),3)]),dt=new fr(ot,Xe,W.length),P=new Float32Array(W.length*3),Z=new Float32Array(W.length*3);W.forEach((rt,pt)=>{Re.position.set(rt[0],rt[1],rt[2]),Re.rotation.y=rt[3]+(s()-.5)*.3,Re.scale.setScalar(.86+s()*.28),Re.updateMatrix(),dt.setMatrixAt(pt,Re.matrix),dt.setColorAt(pt,Bt.set(Ee[Math.floor(s()*Ee.length)])),Bt.set(s()<.7?an[rt[2]>0?0:1]:["#3aa0ff","#ffffff","#46cf7a","#8b5cf6"][Math.floor(s()*4)]),Z.set([Bt.r,Bt.g,Bt.b],pt*3),P.set([s(),s(),s()],pt*3)}),ot.setAttribute("seed",new ns(P,3)),ot.setAttribute("shirt",new ns(Z,3)),dt.frustumCulled=!1,n.add(dt),oe.push({m:dt,n:W.length})}),o.push((L,F)=>{U.t.value=F,U.hy.value+=(.12-U.hy.value)*Math.min(1,L*.7)});let Wt=[],R=(L,F,W,ot,dt=-qt,P=0)=>{for(let Z=0;Z<L;Z++){let rt=dt+(Z+s()*.7)/L*(P-dt),pt=W+s()*(ot-W);Wt.push(...J0(F(s),Math.cos(rt)*pt,0,Math.sin(rt)*pt,s()*6,.9+s()*.5))}},E=(L,F,W,ot,dt,P,Z)=>{let rt=new Ht(Gn(L),c);return rt.position.set(F,W,ot),rt.scale.setScalar(dt),n.add(rt),o.push((pt,xt)=>{rt.position.y=W+Math.sin(xt*P+F)*Z,rt.position.x=F+Math.sin(xt*P*.4+ot)*Z*2}),rt},$=new hi({vertexColors:!0,emissive:e.night?"#3a2a80":"#9fb6d8",emissiveIntensity:.45,fog:!1});for(let L=0;L<9;L++){let F=new Ht(Gn(Eb(s,e.night?"#a184e6":"#ffffff")),$),W=-qt*(.04+.92*(L+s()*.5)/9),ot=105+s()*55;F.position.set(Math.cos(W)*ot,17+s()*30,Math.sin(W)*ot),F.scale.setScalar(1.3+s()*1.7),n.add(F),o.push(dt=>{F.position.x+=dt*.5,F.position.x>170&&(F.position.x=-170)})}let gt=(L,F,W)=>{let ot=l(new pr(L,64),new hi({color:F}));return ot.rotation.x=-qt/2,ot.position.y=W,ot};if(i==="playa"){gt(46,e.ground,-.58);let L=l(new yn(500,500,1,1),new Le({uniforms:{t:{value:0},f:{value:new It(e.sky[2])}},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec3 w; uniform float t; uniform vec3 f; void main(){ float d=length(w.xz); vec3 c=mix(vec3(.12,.82,.8),vec3(.01,.27,.72),smoothstep(45.,105.,d)); float a=sin(w.x*.55+sin(w.z*.4+t*.7)*1.7+t)*sin(w.z*.62+sin(w.x*.33-t*.5)*1.9); c+=smoothstep(.82,.97,a)*.28*(1.-smoothstep(60.,150.,d)); float s=sin(atan(w.z,w.x)*9.)*1.1+sin(t*.8)*.9; c=mix(c,vec3(1.),smoothstep(1.3,.0,abs(d-47.-s))*.85); c=mix(c,f,smoothstep(90.,230.,d)*.8); gl_FragColor=vec4(c,1.); }"}),{recv:!1});L.rotation.x=-qt/2,L.position.y=-.8,o.push((F,W)=>{L.material.uniforms.t.value=W}),R(24,Sb,25,40,-qt*1.12,qt*.12),R(16,F=>Tb(["#ff4f6d","#ffb300","#2fb7ff","#7a5cff"][Math.floor(F()*4)]),26,41,-qt*1.1,qt*.1),R(12,F=>K0(F,"#c9b08a"),40,47);for(let[F,W,ot]of[[-2.1,125,9],[-.9,140,12],[-1.55,160,8]])Wt.push(...J0([Pn("#e8cf96",1.5,0,-.7,0),Pn("#4fb95a",1.15,0,.05,0,0,0,0,[1,.75,1]),Pn("#3da34b",.7,.7,.1,.2)],Math.cos(F)*W,0,Math.sin(F)*W,0,ot));E(Ca("#ff4f6d","#ffffff"),-24,21,-58,1.5,.5,.8),E(Ca("#ffb300","#7a3cff"),34,27,-74,1.7,.4,1),E(Ca("#2fb7ff","#ffffff"),5,35,-105,1.8,.45,1)}else if(i==="selva"){gt(230,e.ground,-.6),R(46,Dd,26,58,-qt*1.15,qt*.15),R(16,L=>Dd(L,["#1f7f42","#2b9950","#176b38"]).map(F=>Ze(F,0,0,0,0,0,0,2.3)),62,85,-qt,0),R(15,L=>Rb(["#ff4f5e","#ffb300","#c04bff"][Math.floor(L()*3)],1+L()*1.4),22,38,-qt*1.1,qt*.1),R(14,L=>K0(L,"#8d9a8a"),24,44);for(let L=0;L<6;L++)Wt.push(Ln(L%2?"#c9ad78":"#b89a63",25-L*3.7,3,17-L*2.6,0,1.2+L*3,-58));Wt.push(Ln("#8f7446",3,13,.6,0,6,-49.2),...[-1,1].flatMap(L=>[Ln("#a98a55",2.4,7,2.4,L*13,3,-45),Pn("#c9ad78",1.9,L*13,7.6,-45),Pn("#ffd23c",.4,L*13-.7,7.9,-43.3),Pn("#ffd23c",.4,L*13+.7,7.9,-43.3)]));for(let L=0;L<12;L++)Wt.push(Pn(L%2?"#2f9e44":"#43b856",1.2+s(),(s()-.5)*26,2+s()*13,-50+s()*3,0,0,0,[1.3,.6,1]))}else if(i==="nieve"){gt(230,e.ground,-.6),R(40,dt=>wb(dt,!0),25,60,-qt*1.15,qt*.15),R(13,dt=>Ab(dt,"#7f9fe0","#ffffff"),95,130,-qt*1.05,qt*.05),R(6,()=>[$n(Ze(new Ne(2.6,22,12,0,qt*2,0,qt/2),0,-.3,0),"#eaf5ff"),Yn("#d3e8fb",1,1,2,16,0,.4,2.4,qt/2),Yn("#24406e",.72,.72,2.06,16,0,.4,2.44,qt/2)],24,38,-qt*1.05,qt*.05),R(9,()=>[Pn("#ffffff",1.1,0,.6,0),Pn("#ffffff",.8,0,2,0),Pn("#ffffff",.56,0,3.05,0),Nd("#ff8a1f",.1,.6,8,0,3.05,.75,qt/2),Pn("#1c2238",.08,.2,3.2,.5),Pn("#1c2238",.08,-.2,3.2,.5),Yn("#ff3b7d",.62,.66,.22,14,0,2.55,0)],22,33,-qt*1.05,qt*.05);let L=420,F=new Float32Array(L*3);for(let dt=0;dt<L;dt++)F.set([(s()-.5)*50,s()*22,(s()-.5)*56-4],dt*3);let W=new _e;W.setAttribute("position",new Ge(F,3));let ot=new Is(W,new dr({color:"#ffffff",map:Z0(),size:.2,transparent:!0,depthWrite:!1}));ot.frustumCulled=!1,n.add(ot),o.push((dt,P)=>{for(let Z=0;Z<L;Z++){let rt=F[Z*3+1]-dt*(1+Z%5*.25);rt<0&&(rt+=22),F[Z*3+1]=rt,F[Z*3]+=Math.sin(P+Z)*dt*.4}W.attributes.position.needsUpdate=!0}),E(Ca("#ff3b7d","#ffffff"),-22,22,-60,1.5,.5,.8),E(Ca("#2f7dff","#ffd23c"),30,27,-78,1.6,.4,1)}else{gt(230,e.ground,-.6),R(30,xt=>Dd(xt,["#5a2fb0","#7440cf","#46249a"]),30,60,-qt*1.1,qt*.1),R(14,xt=>{let bt=["#ff5fa8","#ffb300","#38d6ff","#7cf07a"][Math.floor(xt()*4)];return[Yn("#ffffff",2,2,2.4,16,0,.9,0),$n(Ze(new Cn(2.7,2.1,16,1,!0),0,3.1,0),bt,(Xt,vt,le)=>Math.floor((Math.atan2(le,Xt)+qt)/(qt/8)+.01)%2?bt:"#ffffff"),Pn("#ffd23c",.22,0,4.2,0)]},25,42,-qt*1.05,qt*.05);let L=new Me,F=[],W=15,ot=[$n(new zn(W,.3,8,60),"#ff5fa8"),$n(new zn(W*.55,.2,8,48),"#38d6ff")];for(let xt=0;xt<12;xt++){let bt=xt/12*qt*2;ot.push(Ln("#ffd6f0",.22,W,.22,Math.cos(bt)*W/2,Math.sin(bt)*W/2,0,0,0,bt-qt/2)),F.push([Math.cos(bt)*W,Math.sin(bt)*W])}L.add(new Ht(Gn(ot),new hi({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:.25})));let dt=F.map(([xt,bt],Xt)=>{let vt=new Ht(Gn([Pn(["#ffb300","#ff3b7d","#38d6ff","#7cf07a"][Xt%4],1.25,0,-1.1,0,0,0,0,[1,.9,1]),Yn("#ffffff",1.3,1.3,.2,16,0,-.5,0)]),c);return vt.position.set(xt,bt,0),L.add(vt),vt});L.position.set(13,16.5,-62),n.add(L),Wt.push(Ln("#ffd6f0",.7,19,.7,8.4,8,-62,0,0,-.5),Ln("#ffd6f0",.7,19,.7,17.6,8,-62,0,0,.5)),o.push((xt,bt)=>{L.rotation.z=bt*.12;for(let Xt of dt)Xt.rotation.z=-L.rotation.z});let P=260,Z=[],rt=[];for(let xt=0;xt<P;xt++){let bt=-qt*1.1+xt/P*qt*1.2,Xt=xt%13/13;Z.push(Math.cos(bt)*25,8.4-Math.sin(Xt*qt)*1.4,Math.sin(bt)*27),Bt.set(["#ffd23c","#ff5fa8","#38d6ff","#7cf07a"][xt%4]).multiplyScalar(2.2),rt.push(Bt.r,Bt.g,Bt.b)}let pt=new _e;pt.setAttribute("position",new $t(Z,3)),pt.setAttribute("color",new $t(rt,3)),n.add(new Is(pt,new dr({map:Z0(),size:.75,vertexColors:!0,transparent:!0,depthWrite:!1})));for(let xt=0;xt<21;xt++){let bt=-qt*1.1+xt/20*qt*1.2;Wt.push(Yn("#3b2478",.1,.14,9,8,Math.cos(bt)*25,4,Math.sin(bt)*27))}E(Ca("#ff5fa8","#ffd23c"),-26,23,-60,1.5,.5,.8)}l(Gn(Wt),c);let lt=new Fs(e.sun,e.sunI);lt.position.set(...e.dir);let Tt=lt.shadow.camera;if(t.shadow&&(lt.castShadow=!0,lt.shadow.mapSize.set(t.shadow,t.shadow),Object.assign(Tt,{left:-14,right:14,top:17,bottom:-17,near:1,far:48}),lt.shadow.bias=-5e-4,lt.shadow.normalBias=.025,lt.shadow.radius=2.5),n.add(lt,lt.target,new vr(...e.hemi)),e.night){let L=new Fs("#7fb0ff",1.1);L.position.set(-9,9,8),n.add(L)}return{g:n,fog:p,T:e,name:i,cheer(L){U.hy.value=Math.max(U.hy.value,L)},led:ct,glassHit(L){x[S].set(L[0],L[1],L[2],0),S=(S+1)%3},near(L){k.visible=tt.visible=Jt.visible=L>0,Y.opacity=L,Y.depthWrite=L>.9,Jt.material.opacity=L*.55},crowd:oe,sun:lt,tick(L,F){for(let W of x)W.w=Math.min(9,W.w+L);for(let W of o)W(L,F)},dispose(){n.traverse(L=>{if(L.geometry&&L.geometry.dispose(),L.material){for(let F of["map"])L.material[F]&&L.material[F].dispose();L.material.dispose()}L.isInstancedMesh&&L.dispose()}),lt.shadow.map&&lt.shadow.map.dispose()}}}var Pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Pb=new _r(-1,1,1,-1,0,1),Ud=class extends _e{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},Ib=new Ud,Ia=class{constructor(t){this._mesh=new Ht(Ib,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Pb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var La=class extends Pi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Er.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ia(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ml=class extends Pi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},su=class extends Pi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ru=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new La(Pa),this.copyPass.material.blending=as,this.timer=new Wo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ml!==void 0&&(a instanceof ml?n=!0:a instanceof su&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var au=class extends Pi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Q0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Da=class i extends Pi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,a,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new en(r,a,{type:bn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new en(r,a,{type:bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Q0;this.highPassUniforms=Er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ut(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Er.clone(Pa.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,premultipliedAlpha:!0,blending:Ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new Ia(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Le({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Da.BlurDirectionX=new ut(1,0);Da.BlurDirectionY=new ut(0,1);var Fd=[{px:2,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.6,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.3,shadow:1024,bloom:!0,msaa:2,crowd:.7},{px:1.05,shadow:1024,bloom:!1,msaa:0,crowd:.5},{px:.75,shadow:0,bloom:!1,msaa:0,crowd:.3}],Lb={uniforms:{tDiffuse:{value:null},sp:{value:0},asp:{value:1},fl:{value:0},fc:{value:new It("#ffffff")},vg:{value:.2}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse; uniform float sp,asp,fl,vg; uniform vec3 fc;
    vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float n=1.-.0576/(p+.24-.76); c*=n/p; return mix(c,vec3(n),1.-1./(.15*(p-n)+1.)); }
    void main(){ vec2 d=u-.5; float r=length(d*vec2(min(1.,asp),min(1.,1./asp))*1.5); vec3 c;
      if(sp>.01){ c=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5),k=sp*.09*smoothstep(.15,.8,r); for(int i=0;i<7;i++) c+=texture2D(tDiffuse,u-d*k*(float(i)+n)/7.).rgb; c/=7.; } else c=texture2D(tDiffuse,u).rgb;
      c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,1.08)); c*=1.-vg*smoothstep(.45,1.15,r); c=mix(c,fc,fl);
      c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(sin(dot(gl_FragCoord.xy,vec2(63.72,10.87)))*43758.5)-.5)/255.; gl_FragColor=vec4(c,1.); }`},ou=class{constructor(t,e){let n=this.R=new Gh({canvas:t,antialias:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=yr,n.toneMapping=ui,n.outputColorSpace=hr,n.info.autoReset=!1,this.scene=new ur,this.cam=new Rn(40,1,.2,420),this.q=e,this.court=null,this.points=[],this.size()}get lv(){return Fd[this.q]}size(){let{R:t,cam:e,lv:n}=this,s=Math.min(n.px,devicePixelRatio||1),r=this.W=innerWidth,a=this.H=innerHeight;if(t.setPixelRatio(s),t.setSize(r,a,!1),e.aspect=r/a,e.updateProjectionMatrix(),this.comp){for(let h of this.comp.passes)h.dispose&&h.dispose();this.comp.dispose()}let o=Math.max(2,Math.floor(r*s)),l=Math.max(2,Math.floor(a*s)),c=this.comp=new ru(t,new en(o,l,{type:bn,samples:n.msaa}));c.setPixelRatio(1),c.setSize(o,l),c.addPass(new au(this.scene,e)),n.bloom&&c.addPass(new Da(new ut(o/2,l/2),.26,.5,1.3)),this.fin=new La(Lb),this.fin.uniforms.asp.value=r/a,c.addPass(this.fin),this.fit();for(let h of this.points)h.u.h.value=l*.75}fit(){let t=this.court,e=this.lv;if(!t)return;for(let s of t.crowd)s.m.count=Math.floor(s.n*e.crowd);let n=t.sun;n.castShadow=e.shadow>0,e.shadow&&n.shadow.mapSize.x!==e.shadow&&(n.shadow.mapSize.set(e.shadow,e.shadow),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null))}setCourt(t){this.court&&(this.scene.remove(this.court.g),this.court.dispose()),this.court=t,this.scene.add(t.g),this.scene.fog=t.fog,this.fit()}render(t){this.R.info.reset(),this.comp.render(t)}};var Db=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new _n(i)})(),gl=class{constructor(t,e,n){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0}));let s=this.g=new _e;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.sz=new Float32Array(e),s.setAttribute("position",new Ge(this.pos,3)),s.setAttribute("c",new Ge(this.col,4)),s.setAttribute("s",new Ge(this.sz,1)),this.u={m:{value:Db},h:{value:600}};let r=new Is(s,new Le({uniforms:this.u,transparent:!0,depthWrite:!1,blending:n,toneMapped:!1,vertexShader:"attribute vec4 c; attribute float s; varying vec4 v; uniform float h; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(260.,s*h/-p.z); }",fragmentShader:"uniform sampler2D m; varying vec4 v; void main(){ float a=texture2D(m,gl_PointCoord).a*v.a; if(a<.004) discard; gl_FragColor=vec4(v.rgb,a); }"}));r.frustumCulled=!1,r.renderOrder=6,t.add(r)}add(t,e,n,s,r,a,o={}){let l=this.p[this.i];this.i=(this.i+1)%this.n,Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:e[0],vy:e[1],vz:e[2],t:n,l:n,s,c0:r,c1:a,g:o.g||0,drag:o.drag||0,grow:o.grow||0,a:o.a===void 0?1:o.a})}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e];if(n.t<=0){this.sz[e]=0,this.col[e*4+3]=0;continue}n.t-=t;let s=Math.exp(-n.drag*t);n.vx*=s,n.vy=n.vy*s-n.g*t,n.vz*=s,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.05&&(n.y=.05,n.vy*=-.4);let r=Math.max(0,n.t/n.l),a=1-r;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.sz[e]=n.s*(1+n.grow*a);for(let o=0;o<3;o++)this.col[e*4+o]=n.c0[o]*r+n.c1[o]*a;this.col[e*4+3]=n.a*Math.min(1,r*1.6)}for(let e of["position","c","s"])this.g.attributes[e].needsUpdate=!0}},lu=class{constructor(t,e,n=34){this.n=n,this.pts=[],this.pos=new Float32Array(n*6),this.al=new Float32Array(n*2);let s=this.g=new _e,r=[];for(let a=0;a<n-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}s.setAttribute("position",new Ge(this.pos,3)),s.setAttribute("a",new Ge(this.al,1)),s.setIndex(r),this.m=new Ht(s,new Le({uniforms:{c:{value:new It(e).multiplyScalar(1.7)}},transparent:!0,depthWrite:!1,side:Be,blending:Ti,vertexShader:"attribute float a; varying float v; void main(){ v=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(c,v*v*.8); }",toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m)}clear(){this.pts.length=0}tick(t,e,n,s=.13){this.pts.unshift({p:t,s:e,a:n?1:0,w:s}),this.pts.length>this.n&&this.pts.pop();for(let r=0;r<this.n;r++){let a=this.pts[Math.min(r,this.pts.length-1)],o=1-r/this.n;for(let l=0;l<3;l++)this.pos[r*6+l]=a.p[l]+a.s[l]*a.w*o,this.pos[r*6+3+l]=a.p[l]-a.s[l]*a.w*o;this.al[r*2]=this.al[r*2+1]=r<this.pts.length?a.a*o:0}this.g.attributes.position.needsUpdate=this.g.attributes.a.needsUpdate=!0}},cu=class{constructor(t,e=420){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0})),this.o=new rn,this.m=new fr(new yn(.2,.32),new We({side:Be,roughness:.35,metalness:.3}),e),this.c=new It;for(let n=0;n<e;n++)this.m.setColorAt(n,this.c.set("#fff"));this.m.frustumCulled=!1,this.m.count=e,t.add(this.m),this.tick(0)}burst(t,e,n,s=15){for(let r=0;r<n;r++){let a=Math.random()*6.283,o=Math.random(),l=this.p[this.i];Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:Math.cos(a)*o*s,vy:5+Math.random()*s,vz:Math.sin(a)*o*s,t:3+Math.random()*2,a:Math.random()*6,b:Math.random()*6,w:4+Math.random()*9}),this.m.setColorAt(this.i,this.c.set(e[r%e.length])),this.i=(this.i+1)%this.n}this.m.instanceColor.needsUpdate=!0}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e],s=this.o;if(n.t>0){n.t-=t;let r=Math.exp(-1.7*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-7*t,n.x+=n.vx*t,n.y=Math.max(.04,n.y+n.vy*t),n.z+=n.vz*t,n.y>.05&&(n.a+=n.w*t,n.b+=n.w*.6*t),s.position.set(n.x,n.y,n.z),s.rotation.set(n.a,n.b,0),s.scale.setScalar(Math.min(1,n.t))}else s.position.set(0,-20,0),s.scale.setScalar(0);s.updateMatrix(),this.m.setMatrixAt(e,s.matrix)}this.m.instanceMatrix.needsUpdate=!0}},hu=class{constructor(t){this.t=0,this.u={k:{value:0},c:{value:new It}};let e=new Le({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Ti,side:Be,toneMapped:!1,vertexShader:"varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; uniform float k; uniform vec3 c; void main(){ float f=pow(1.-abs(dot(n,v)),2.4); gl_FragColor=vec4(c*1.3,f*.7*(1.-k)*(1.-k)); }"});this.s=new Ht(new Ne(1,40,28),e),this.r=new Ht(new zn(1,.02,8,90),new vn({transparent:!0,blending:Ti,depthWrite:!1,toneMapped:!1})),this.r.rotation.x=Math.PI/2,this.l=new Vo("#fff",0,60,1.6),t.add(this.s,this.r,this.l),this.tick(0)}fire(t,e,n){this.t=1,this.big=n,this.u.c.value.set(e),this.r.material.color.set(e).multiplyScalar(1.6),this.l.color.set(e);for(let s of[this.s,this.r,this.l])s.position.set(...t)}tick(t){this.t=Math.max(0,this.t-t*1.15);let e=1-this.t,n=1-Math.pow(1-e,3),s=this.t>0;this.s.visible=this.r.visible=s,this.u.k.value=e,this.s.scale.setScalar(.5+n*(this.big?11:6)),this.r.scale.setScalar(.5+n*(this.big?20:11)),this.r.material.opacity=1-e,this.l.intensity=s?this.t*this.t*(this.big?420:200):0}};var on=(i,t=1)=>{let e=new It(i);return[e.r*t,e.g*t,e.b*t]},ye=(i=1)=>(Math.random()-.5)*2*i,Rr=[1.25,1.25,1.25],Na={gorila:"#ff6a1f",rana:"#ff5fa0",zorro:"#ffd21f",elefante:"#a9e6ff",pulpo:"#7a35d8",pinguino:"#7fe3ff",camaleon:"#55e08a",panda:"#3ddc97",fuego:"#ff6a1f"},uu={star:"#ffd21f",bomb:"#ff4326",big:"#3ddc72",small:"#b05cff",ban:"#ffe14d",x2:"#22c4ff",coco:"#c07a3a"},Nb=["#ff3b7d","#22a7ff","#ffd02e","#23c98a","#ff8a1f"],tg={playa:["#7a4522","#4c2810"],selva:["#7a4522","#4c2810"],nieve:["#ffffff","#cfe6ff"],feria:["#ff5fa0","#ffffff"]},us=(i,t,e={})=>{let n=new Ht(new yn(2,2),new Le({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 q; varying vec3 w; void main(){ q=position.xy; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec2 q; varying vec3 w; "+i,...e}));return n.rotation.x=-Math.PI/2,n.renderOrder=2,n},Ub=()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(8,14,50,.62)"),e.addColorStop(.6,"rgba(8,14,50,.4)"),e.addColorStop(1,"rgba(8,14,50,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new _n(i)},Fb=()=>{let i=new Ei;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.45:1;i[t?"lineTo":"moveTo"](Math.cos(e)*n,Math.sin(e)*n)}return new Hi(i,{depth:.3,bevelSize:.1,bevelThickness:.1,bevelSegments:2})},sn=(i,t={})=>new We({color:i,roughness:.5,...t}),$i=new Ne(1,22,16),ze=(i,t,e,n=[0,0,0],s=[0,0,0],r=1)=>{let a=new Ht(t,e);return a.position.set(...n),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=!0,i.add(a),a},Ob=()=>{let t=new ki([[-.62,.32,0],[-.42,-.08,0],[0,-.26,0],[.42,-.08,0],[.62,.32,0]].map(s=>new I(...s))),e=new rs(t,16,.2,9),n=e.attributes.position;for(let s=0;s<=16;s++){let r=t.getPointAt(s/16),a=Math.pow(Math.sin(Math.PI*(.06+s/16*.88)),.55);for(let o=0;o<=9;o++){let l=s*10+o;n.setXYZ(l,r.x+(n.getX(l)-r.x)*a,r.y+(n.getY(l)-r.y)*a,r.z+(n.getZ(l)-r.z)*a)}}return e.computeVertexNormals(),e},eg=()=>{let i=new Ei;return[[0,1],[.85,.1],[.38,.1],[.38,-.9],[-.38,-.9],[-.38,.1],[-.85,.1]].forEach((t,e)=>i[e?"lineTo":"moveTo"](...t)),new Hi(i,{depth:.3,bevelSize:.08,bevelThickness:.08,bevelSegments:2}).translate(0,0,-.15)},Bb=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.font='84px "Lilita One",sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=18,n.lineJoin="round",n.strokeStyle="#1a1b4b",n.strokeText(i,64,70),n.fillStyle=t,n.fillText(i,64,70);let s=new _n(e);return s.colorSpace=je,s},fu=class{constructor(t){let e=this.sc=t.scene;this.t=0,this.glow=new gl(e,900,Ti),this.dust=new gl(e,700,os),this.conf=new cu(e,420),this.shock=new hu(e),this.shock.l.removeFromParent(),t.points.push(this.glow,this.dust),this.blob=new vn({map:Ub(),transparent:!0,depthWrite:!1});let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d");s.fillStyle="#d4f22a",s.fillRect(0,0,512,256);for(let g=0;g<5e3;g++)s.fillStyle=Math.random()<.5?"rgba(255,255,190,.25)":"rgba(120,150,0,.16)",s.fillRect(Math.random()*512,Math.random()*256,3,2);s.strokeStyle="#ffffff",s.lineWidth=11,s.beginPath();for(let g=0;g<=512;g+=4)s.lineTo(g,128+Math.sin(g/512*Math.PI*4)*62);s.stroke();let r=new _n(n);r.colorSpace=je,this.ball=new Ht(new Ne(.19,28,20),new We({map:r,roughness:.8,emissive:"#c8ff00",emissiveIntensity:.32,transparent:!0})),this.ball.castShadow=!0,e.add(this.ball),this.bs=new Ht(new yn(1,1),this.blob),this.bs.rotation.x=-Math.PI/2,this.bs.renderOrder=3,e.add(this.bs),this.trail=new lu(e,"#ffffff",26),this.trail.m.material.blending=os,this.trail.m.material.fragmentShader="uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(mix(c,vec3(1.3),v*v*.7),v*.85); }";let a="uniform vec3 c; uniform float k,a,st,t; float R(float r,float d,float w){ return smoothstep(w,w*.4,abs(d-r)); } void main(){ float d=length(q),n=atan(q.y,q.x); float s=.3,v=R(s,d,.045)+smoothstep(s,s-.03,d)*.32; v+=R(s+k*.66,d,.03)*step(.02,k); if(st>.5){ float m=abs(mod(n+t*1.4,1.2566)-.6283); float e=.2*cos(1.0472)/cos(1.0472-m*1.35); v=max(v,smoothstep(e+.02,e-.01,d)*1.1);} gl_FragColor=vec4(mix(c,vec3(1.2),R(s,d,.02)*.6),min(1.,v)*a); }";this.u={c:{value:new It(an[0])},k:{value:0},a:{value:0},st:{value:0},t:{value:0}},this.spot=us(a,this.u),this.spot.position.y=.024,this.spot.scale.setScalar(2.5),e.add(this.spot),this.lu={c:{value:new It("#ffffff")},a:{value:0}},this.land=us("uniform vec3 c; uniform float a; void main(){ float d=length(q); float v=smoothstep(.16,.06,abs(d-.7))+smoothstep(.22,.12,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.lu),this.land.position.y=.02,this.land.scale.setScalar(.42),e.add(this.land),this.au={c:{value:new It("#ffffff")},a:{value:0},t:{value:0}},this.aim=us("uniform vec3 c; uniform float a,t; void main(){ float d=length(q),n=atan(q.y,q.x)+t*2.; float v=smoothstep(.1,.05,abs(d-.8))*step(.35,abs(sin(n*2.)))+smoothstep(.14,.08,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.au),this.aim.position.y=.022,this.aim.scale.setScalar(.8),e.add(this.aim);let o="float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); } float no(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } ";this.inks=[0,1,2,3,4,5].map(g=>{let m={a:{value:0},s:{value:g*7.3},t:{value:0}},y=us("uniform float a,s,t; "+o+"void main(){ float n=atan(q.y,q.x),d=length(q),e=(.72+.16*sin(n*5.+s)+.08*sin(n*9.-s*2.)+.03*sin(t*3.+n*4.))*a; float v=smoothstep(e+.02,e-.02,d); float g=smoothstep(.5,.9,no(q*4.+s+t*.2))*smoothstep(e,e-.2,d); gl_FragColor=vec4(mix(vec3(.035,.012,.11),vec3(.32,.14,.62),g*.6+smoothstep(e-.16,e,d)*.35),v*.93); }",m);return y.position.y=.026+g*.001,y.visible=!1,e.add(y),{m:y,u:m}}),this.iu={a:{value:0},t:{value:0}},this.ice=us("uniform float a,t; "+o+"void main(){ float r=no(w.xz*1.3)*.55+no(w.xz*4.)*.3; float cr=smoothstep(.035,.0,abs(no(w.xz*.9+3.)-.5))+smoothstep(.02,.0,abs(no(w.xz*2.1)-.5))*.5; vec3 v=normalize(cameraPosition-w); float gl=pow(1.-v.y,2.); float sp=step(.986,h(floor(w.xz*9.)))*(.5+.5*sin(t*4.+w.x*30.)); vec3 c=mix(vec3(.42,.8,1.),vec3(.92,.98,1.),r+cr*.5+gl*.4)+sp; float e=smoothstep(1.25-a*1.35,1.2-a*1.35,1.-max(abs(q.x),abs(q.y)))*0.+smoothstep(a*1.5,a*1.5-.15,length(q)); gl_FragColor=vec4(c,.72*e*min(1.,a*3.)); }",this.iu),this.ice.scale.set(6.6,13/2,1),this.ice.position.y=.018,e.add(this.ice);let l=new We({color:"#ff5f8f",roughness:.35});this.tong=new Ht(new Ve(.05,.09,1,12),l),this.tip=new Ht(new Ne(.15,16,12),l),this.tong.visible=this.tip.visible=!1,this.tt=0,e.add(this.tong,this.tip),this.sg=Fb(),this.sm=new We({color:"#ffd21f",emissive:"#ffae00",emissiveIntensity:.5,roughness:.4}),this.star=new Ht(this.sg,this.sm.clone()),this.star.material.emissiveIntensity=.75,this.star.scale.setScalar(.42),this.sg.computeBoundingBox(),this.star.castShadow=!0,this.star.k=0,e.add(this.star),this.sr=us("uniform float t; void main(){ float d=length(q),n=atan(q.y,q.x); float r=smoothstep(.06,.02,abs(d-.62-.05*sin(n*10.+t*3.))); gl_FragColor=vec4(1.4,1.1,.25,(r+smoothstep(.62,0.,d)*.35)*.8); }",{t:{value:0}},{side:Be}),this.sr.rotation.x=0,e.add(this.sr),this.toys(e),this.gims(e),this.arrow=new Ht(new Cn(.17,.27,4),new vn({color:"#ffe14d",toneMapped:!1})),this.arrow.rotation.x=Math.PI,e.add(this.arrow);let c=new Ht(new Cn(.23,.37,4),new vn({color:"#1a1b4b",side:Mn}));c.position.y=-.012,this.arrow.add(c);let h=[[0,0],[.42,0],[.42,.1],[.16,.18],[.1,.42],[.16,.55],[.42,.74],[.52,1.1],[.54,1.36],[.48,1.36],[.44,1.1],[.3,.8],[0,.72]].map(g=>new ut(...g)),p=new We({color:"#ffbf1f",metalness:.35,roughness:.22,emissive:"#c96f00",emissiveIntensity:.35}),u=this.cup=new Me;u.add(new Ht(new xr(h,40),p));for(let g of[1,-1]){let m=new Ht(new zn(.24,.05,10,24,Math.PI*1.15),p);m.position.set(g*.5,1.06,0),m.rotation.z=g>0?-Math.PI*.6:Math.PI*.45,u.add(m)}let f=new Ht(this.sg,new We({color:"#ffffff",roughness:.3}));f.scale.setScalar(.15),f.position.set(0,1.02,.46),u.add(f);let d=new Ht(new Ve(.46,.5,.22,32),new We({color:"#1a1b4b",roughness:.4}));d.position.y=-.1,u.add(d),u.traverse(g=>{g.castShadow=!0}),u.visible=!1,e.add(u);let _=g=>{let m=g.clone();return m.material=g.material.clone(),e.add(m),m};this.p=[{spot:this.spot,u:this.u,aim:this.aim,au:this.au,arrow:this.arrow,c:"#ffd02e"}];{let g=_(this.spot),m=_(this.aim),y=this.arrow.clone();y.material=new vn({color:"#5fe3ff",toneMapped:!1}),e.add(y),this.p.push({spot:g,u:g.material.uniforms,aim:m,au:m.material.uniforms,arrow:y,c:"#5fe3ff"})}this.hide()}toys(t){let e=this.bg=Ob(),n=sn("#ffd92e",{emissive:"#7a5a00",emissiveIntensity:.25}),s=(u,f)=>{ze(u,$i,sn("#23233f",{roughness:.25}),[0,0,0],[0,0,0],f),ze(u,new Ve(.3*f,.34*f,.28*f,14),sn("#6b7296"),[0,f*.98,0]),ze(u,new Ve(.07*f,.07*f,.5*f,8),sn("#e8c48a"),[.08*f,f*1.3,0],[0,0,-.35])};this.kinds={};let r=(u,f)=>{let d=new Me;f(d),d.visible=!1,this.kinds[u]=d,t.add(d)};r("bomb",u=>s(u,.36)),r("big",u=>ze(u,eg(),sn("#35d06a",{emissive:"#0c7a34",emissiveIntensity:.5}),[0,0,0],[0,0,0],.42)),r("small",u=>ze(u,eg(),sn("#a95cff",{emissive:"#4b10a0",emissiveIntensity:.5}),[0,0,0],[0,0,Math.PI],.42)),r("ban",u=>ze(u,e,n,[0,0,0],[0,0,.3],.72)),r("coco",u=>{ze(u,$i,sn("#7a4522",{roughness:.9}),[0,0,0],[0,0,0],.36);for(let[f,d]of[[-.1,.08],[.1,.08],[0,-.08]])ze(u,$i,sn("#2a1408"),[f,d,.32],[0,0,0],.06)});let a=new Eo(new ha({map:Bb("x2","#5fe3ff"),toneMapped:!1}));a.scale.setScalar(1.25),a.visible=!1,this.kinds.x2=a,t.add(a),this.bub=new Ht(new Ne(1,28,20),new Le({transparent:!0,depthWrite:!1,uniforms:{c:{value:new It("#fff")},a:{value:1}},vertexShader:"varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; uniform vec3 c; uniform float a; void main(){ float f=1.-abs(dot(n,v)); vec3 h=normalize(v+vec3(-.4,.7,.3)); float s=smoothstep(.93,.97,dot(n,h)); gl_FragColor=vec4(mix(c*1.15,vec3(1.35),s+pow(f,4.)*.4),a*(.16+pow(f,2.)*.75+s*.8)); }"})),this.bub.visible=!1,this.bub.renderOrder=4,t.add(this.bub),this.bm=new Me,s(this.bm,.27),this.bmm=this.bm.children[0].material,this.bm.visible=!1,t.add(this.bm);let o=(u,f)=>Array.from({length:u},()=>{let d=f();return d.visible=!1,t.add(d),d});this.bans=o(16,()=>{let u=new Me;return ze(u,e,n,[0,.16,0],[0,0,0],.46),u.rotation.y=Math.random()*6,u}),this.dm=sn("#7a4522",{roughness:.85}),this.dn=sn("#4c2810"),this.drops=o(14,()=>{let u=new Me;ze(u,$i,this.dm,[0,0,0],[0,0,0],.42);for(let[f,d]of[[-.13,.1],[.13,.1],[0,-.1]])ze(u,$i,this.dn,[f,d,.37],[0,0,0],.07);return u}),this.warn=o(14,()=>us("uniform float k; void main(){ float d=length(q); float v=smoothstep(.09,.04,abs(d-.9))+smoothstep(k,k-.05,d)*.55; gl_FragColor=vec4(1.2,.13,.2,min(1.,v)*.9); }",{k:{value:0}}));for(let u of this.warn)u.position.y=.028,u.scale.setScalar(1.2);let l=new Ve(.42,.42,.11,26),c=sn("#ffc21f",{metalness:.3,roughness:.25,emissive:"#c07a00",emissiveIntensity:.5});this.money=o(8,()=>{let u=new Me;ze(u,l,c,[0,0,0],[Math.PI/2,0,0]);for(let f of[1,-1])ze(u,this.sg,c,[0,0,f*.03],[0,f>0?0:Math.PI,0],.24);return u});let h=new Cn(.12,.16,10),p=new Ve(.012,.012,.7,5);this.loons=o(8,()=>{let u=new Me,f=sn("#fff",{roughness:.2});return u.m=f,ze(u,$i,f,[0,.1,0],[0,0,0],[.56,.66,.56]),ze(u,h,f,[0,-.62,0]),ze(u,p,sn("#ffffff"),[0,-1,0]),ze(u,$i,sn("#ffffff",{emissive:"#ffffff",emissiveIntensity:.3}),[-.2,.36,.4],[0,0,0],[.1,.14,.05]).castShadow=!1,u})}gims(t){let e=[[-1.15,0],[-.75,.3],[-.42,.8],[-.12,1.22],[.28,1.42],[.66,1.36],[.86,1.12],[.8,.94],[.6,1.02],[.38,.96],[.26,.7],[.32,.36],[.6,.1],[1,0]],n=46,s=[],r=[],a=e.length,o=[0],l=[];for(let y=1;y<a;y++)o.push(o[y-1]+Math.hypot(e[y][0]-e[y-1][0],e[y][1]-e[y-1][1]));for(let y=0;y<=n;y++)e.forEach(([M,v],w)=>{s.push(M,v,(y/n-.5)*2*(13-.1)),l.push(o[w])});for(let y=0;y<n;y++)for(let M=0;M<a-1;M++){let v=y*a+M,w=v+a;r.push(v,w,v+1,w,w+1,v+1)}let c=new _e;c.setAttribute("position",new $t(s,3)),c.setAttribute("arc",new $t(l,1)),c.setIndex(r),c.computeVertexNormals(),this.wu={t:{value:0},h:{value:0}},this.wv=new Ht(c,new Le({transparent:!0,side:Be,uniforms:this.wu,vertexShader:"uniform float t,h; attribute float arc; varying float a; varying vec3 p; varying vec3 n; varying vec3 v; void main(){ a=arc; p=position; float k=h*(.86+.14*sin(position.z*1.3+t*4.)+.06*sin(position.z*3.1-t*6.)); vec3 q=vec3(position.x+sin(position.z*.7+t*2.)*.14,position.y*k,position.z); vec4 w=modelMatrix*vec4(q,1.); v=cameraPosition-w.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float t,h; varying float a; varying vec3 p,n,v; void main(){ vec3 V=normalize(v),N=normalize(n); float y=clamp(p.y/1.42,0.,1.); vec3 c=mix(vec3(.0,.2,.55),vec3(.02,.62,.88),smoothstep(0.,.95,y)); float st=smoothstep(.4,.5,abs(fract(a*1.9-t*1.1+.12*sin(p.z*2.3+t*2.))-.5)); c+=vec3(.1,.28,.3)*st*.6; c+=vec3(.5,.7,.75)*pow(max(0.,dot(reflect(-V,N),normalize(vec3(.3,.8,.5)))),18.); float e=.13*abs(sin(p.z*2.1+t*2.2))+.07*abs(sin(p.z*4.7-t*3.)); float f=smoothstep(2.12-e,2.17-e,a)*(1.-smoothstep(2.98+e*.6,3.04+e*.6,a)); f=max(f,smoothstep(4.62-e,4.67-e,a)); c=mix(c,vec3(1.1,1.15,1.18),f); gl_FragColor=vec4(c,mix(.9,1.,f)*min(1.,h*2.5)); }"})),this.wv.visible=!1,this.wv.renderOrder=3,t.add(this.wv),this.wa={k:{value:0},t:{value:0}},this.wet=us("uniform float k,t; void main(){ float a=smoothstep(1.,.2,abs(q.x)); float s=step(.5,fract(q.y*13.+0.))*0.; float ar=smoothstep(.12,.06,abs(fract(q.x*2.5-t*1.6+abs(fract(q.y*6.)-.5)*.8)-.5)); gl_FragColor=vec4(.75,.95,1.15,(ar*.75+.25+s)*a*k); }",this.wa),this.wet.scale.set(1.5,13,1),this.wet.position.y=.03,this.wet.visible=!1,t.add(this.wet);let h=new Ne(1,28,14,0,Math.PI*2,0,Math.PI*.5),p=sn("#ff3b52",{roughness:.35}),u=sn("#fff6e6",{roughness:.7}),f=sn("#ffd9b8",{roughness:.9});this.shr=Array.from({length:4},()=>{let y=new Me,M=new Me;ze(y,new Ve(.3,.4,.34,18),u,[0,.17,0]),ze(M,h,p,[0,0,0],[0,0,0],[.95,.52,.95]),ze(M,new Ve(.95,.5,.1,28),f,[0,-.05,0]);for(let[v,w,b]of[[0,0,.2],[.2,.95,.15],[1.5,.9,.17],[2.8,.95,.14],[4,.9,.17],[5.2,.95,.15]])ze(M,$i,u,[Math.cos(v)*Math.sin(w)*.95,Math.cos(w)*.52,Math.sin(v)*Math.sin(w)*.95],[0,0,0],[b,b*.42,b]).rotation.set(Math.sin(v)*w*.7,0,-Math.cos(v)*w*.7);return M.position.y=.34,y.add(M),y.c=M,y.visible=!1,t.add(y),y});let d=new gr(1,4),_=d.attributes.position;for(let y=0;y<_.count;y++){let M=_.getX(y),v=_.getY(y),w=_.getZ(y),b=1+.05*Math.sin(M*5+v*3)+.045*Math.sin(w*6-M*4)+.03*Math.sin(v*11);_.setXYZ(y,M*b,v*b,w*b)}d.computeVertexNormals();let g=sn("#f4f9ff",{roughness:.95,emissive:"#7fb4ff",emissiveIntensity:.16}),m=sn("#b98a5a");this.snow=Array.from({length:5},()=>{let y=new Me,M=new Me;ze(M,d,g,[0,0,0],[0,0,0],.85);for(let[w,b,x]of[[.3,.75,.3],[-.5,-.5,.5],[.1,-.3,-.8],[.7,.1,-.4],[-.75,.3,-.2]])ze(M,$i,m,[w,b,x],[0,0,0],.09);y.add(M),y.b=M;let v=us("uniform float k,t; void main(){ float e=smoothstep(1.,.86,abs(q.y)); float ar=smoothstep(.2,.1,abs(fract(q.x*5.-t*2.4-abs(q.y)*.55)-.5)); float b=smoothstep(.06,.0,abs(abs(q.y)-.93)); gl_FragColor=vec4(1.2,.16,.24,(ar*e*.6+b*.8)*k); }",{k:{value:0},t:{value:0}});return v.position.y=.027,v.scale.set(6.6,.8,1),y.l=v,t.add(v),y.visible=v.visible=!1,t.add(y),y}),this.pins=[0,1].map(y=>{let M=new Me,v=["#ff2f7e","#1fb6ff"][y],w=sn(v,{roughness:.3,emissive:v,emissiveIntensity:.35}),b=sn("#fff4c4",{emissive:"#ffd21f",emissiveIntensity:1.4});ze(M,new Ve(.58,.58,.34,36),sn("#ffffff",{roughness:.3}),[0,0,0],[Math.PI/2,0,0]),ze(M,new Ve(.47,.47,.42,36),w,[0,0,0],[Math.PI/2,0,0]);for(let x of[1,-1])ze(M,this.sg,b,[0,0,x*.2],[0,x>0?0:Math.PI,0],.24);for(let x=0;x<10;x++){let S=x/10*Math.PI*2;ze(M,$i,b,[Math.cos(S)*.53,Math.sin(S)*.53,.17],[0,0,0],.055).castShadow=!1}return M.m=w,M.bl=b,M.visible=!1,t.add(M),M})}drawGim(t,e){let n=t.wave,s=n?Math.min(1,(6.6+.6-Math.abs(n.x))/1.3):0,r=n&&n.t>1.1;if(this.wv.visible=!!r,this.wet.visible=!!n,n&&(this.wv.position.set(n.x,0,0),this.wv.scale.set(n.d*1.15,1.25,1),this.wu.t.value=this.wa.t.value=this.t,this.wu.h.value=Math.max(.02,s),this.wet.scale.x=1.5*n.d,this.wet.position.x=r?n.x+n.d*1.7:-n.d*(6.6-1.3),this.wa.k.value=r?s*.8:Math.min(1,n.t*2)*(.65+Math.sin(this.t*14)*.3),r&&e>0))for(let o=0;o<3;o++)Math.random()<e*60&&this.dust.add([n.x+n.d*.5+ye(.2),1.2*s,ye(13)],[n.d*(3+Math.random()*3),1+Math.random()*2,ye(.6)],.5,.24,[1.1,1.15,1.2],[.8,1,1.1],{g:8,drag:1});this.shr.forEach((o,l)=>{let c=t.gz[l],h=c&&c.k==="seta";if(o.visible=!!h,!h)return;o.position.set(c.x,0,c.z);let p=c.s<1?Math.exp(-c.s*5)*Math.cos(c.s*24)*.55:0;o.c.scale.set(1+p*.4,1-p,1+p*.4),o.c.position.y=.34-p*.16});let a=0;for(let o of t.haz)if(o.k==="bola"&&a<5){let l=this.snow[a++],c=o.w>0;l.visible=!c,l.l.visible=!0,l.l.material.uniforms.k.value=c?.5+Math.sin(this.t*16)*.3:Math.max(0,.55-Math.abs(o.x)*.02),l.l.material.uniforms.t.value=this.t,l.l.scale.x=6.6*Math.sign(o.v),l.l.position.z=o.z,l.position.set(o.x,.82,o.z),l.b.rotation.z=-o.x/.85,!c&&e>0&&Math.random()<e*40&&this.puff([o.x-Math.sign(o.v)*.5,.05,o.z+ye(.4)],1,{v:1,s:.4,a:.8})}for(;a<5;a++)this.snow[a].visible=this.snow[a].l.visible=!1;this.pins.forEach((o,l)=>{let c=t.gz[l],h=c&&c.k==="pin";if(o.visible=!!h,!h)return;let p=c.s<1?Math.exp(-c.s*6):0;o.position.set(c.x,c.y,0),o.scale.setScalar(1+p*.5*Math.cos(c.s*22)),o.rotation.y=Math.sin(this.t*1.4+l*2)*.35,o.m.emissiveIntensity=.35+p*2.2,o.bl.emissiveIntensity=1+Math.max(0,Math.sin(this.t*8+l*2))*.8+p*3})}drawToys(t,e,n){let s=t.star,r=s?s.k||"star":this.lk;s&&(this.lk=r);let a=this.star;for(let h in this.kinds){let p=this.kinds[h];p.visible=h===r&&a.k>.03,p.visible&&(p.position.copy(a.position),p.rotation.y=h==="big"||h==="small"||h==="coco"?Math.sin(this.t*2.4)*.7:this.t*2,p.scale.setScalar((h==="x2"?1.2:1)*a.k*(s&&s.t<2.2?.85+Math.sin(this.t*22)*.15:1)))}r&&r!=="star"&&(a.visible=this.sr.visible=!1);let o=r&&r!=="star"&&a.k>.03;this.bub.visible=!!o,o&&(this.bub.position.copy(a.position),this.bub.scale.setScalar(.8*a.k),this.bub.material.uniforms.c.value.set(uu[r]),s&&Math.random()<e*9&&this.glow.add([s.x+ye(.6),s.y+ye(.6),ye(.3)],[0,.6,0],.5,.22,Rr,on(uu[r],1.5)));let l=0,c=0;for(let h of t.haz)if(h.k==="ban"){if(l<16){let p=this.bans[l++];p.visible=!0,p.position.set(h.x,0,h.z),p.scale.setScalar(Math.min(1,(30-h.t)*6))}}else if(h.k==="coco"&&c<14){let p=this.drops[c],u=this.warn[c++],f=Math.max(0,h.t/h.t0);p.visible=u.visible=!0,p.position.set(h.x,.3+f*f*15,h.z),p.rotation.x=f*9,p.rotation.z=f*5,u.position.x=h.x,u.position.z=h.z,u.material.uniforms.k.value=.86*(1-f)}for(;l<16;l++)this.bans[l].visible=!1;for(;c<14;c++)this.drops[c].visible=this.warn[c].visible=!1;if(this.dp!==n){this.dp=n;let h=tg[n]||tg.playa;this.dm.color.set(h[0]),this.dn.color.set(h[1])}this.money.forEach((h,p)=>{let u=t.coins[p];if(h.visible=!!u,u){let f=Math.min(1,u.t*4);h.position.set(u.x,.62+Math.sin(this.t*3+p)*.08,u.z),h.rotation.y=this.t*3+p,h.scale.setScalar(f)}}),this.loons.forEach((h,p)=>{let u=t.tgts[p];h.visible=!!u,u&&(h.position.set(u.x,u.y+Math.sin(this.t*2+u.s)*.08,u.z),h.rotation.z=Math.sin(this.t*1.6+u.s)*.1,h.scale.setScalar(Math.min(1,u.t*4)*1.12),h.m.color.set(Nb[u.c]))}),t.mut==="moon"&&Math.random()<e*14&&this.glow.add([ye(6.6),.1,ye(13)],[0,1.6,0],2.4,.2,Rr,on("#9fd8ff",1.2))}drawBomb(t,e,n){let s=e.fuse>0&&!t.out;if(this.bm.visible=s,!s)return;this.ball.visible=!1;let r=e.fuse/7,a=Math.max(0,Math.sin(this.t*(8+(1-Math.min(1,r))*34)));this.bm.position.copy(this.ball.position),this.bm.rotation.z-=t.v[0]*n*.5,this.bm.rotation.x+=t.v[2]*n*.5,this.bm.scale.setScalar(1.5+a*.35),Math.random()<n*40&&this.glow.add([t.p[0],t.p[1],t.p[2]],[0,0,0],.12,2.2,on("#ff5a2a",.5+a*.6),on("#ff2a1a",.3)),this.bmm.emissive.set("#ff1a1a"),this.bmm.emissiveIntensity=a*(1.2-Math.min(1,r)*.6),Math.random()<n*70&&this.glow.add([t.p[0]+ye(.08),t.p[1]+.5,t.p[2]],[ye(1.5),1.5,ye(1.5)],.28,.3,on("#ffffff",1.6),on("#ff9d1f",1.7),{g:5})}boom(t){this.shock.fire(t,"#ff6a1f",!1);for(let e=0;e<46;e++){let n=Math.random()*6.28,s=ye(1.2),r=5+Math.random()*9;this.glow.add(t,[Math.cos(n)*Math.cos(s)*r,Math.abs(Math.sin(s))*r,Math.sin(n)*Math.cos(s)*r],.4+Math.random()*.5,.9,on("#ffe14d",1.8),on("#ff3a00",1.4),{drag:3,grow:-.4})}this.puff(t,26,{v:7,up:5,s:1,a:.8,c:[.35,.33,.42]})}pop(t,e){for(let n=0;n<16;n++){let s=Math.random()*6.28,r=ye(1.5),a=3+Math.random()*4;this.dust.add(t,[Math.cos(s)*Math.cos(r)*a,Math.sin(r)*a,Math.sin(s)*Math.cos(r)*a],.35+Math.random()*.3,.3,on(e,1.1),on(e),{drag:3,g:7})}}noToys(){this.bub.visible=this.bm.visible=this.wv.visible=this.wet.visible=!1;for(let t of[...this.shr,...this.snow,...this.snow.map(e=>e.l),...this.pins,...Object.values(this.kinds),...this.bans,...this.drops,...this.warn,...this.money,...this.loons])t.visible=!1}hide(){this.noToys();for(let t of this.p)t.spot.visible=t.aim.visible=t.arrow.visible=!1;this.ball.visible=this.bs.visible=this.spot.visible=this.land.visible=this.aim.visible=this.arrow.visible=this.ice.visible=this.cup.visible=this.star.visible=this.sr.visible=!1,this.trail.clear(),this.trail.m.visible=!1;for(let t of this.inks)t.m.visible=!1}puff(t,e,n={}){for(let s=0;s<e;s++){let r=Math.random()*6.28,a=(n.v||2)*(.4+Math.random()*.8);this.dust.add([t[0]+Math.cos(r)*.1,t[1]+.08,t[2]+Math.sin(r)*.1],[Math.cos(r)*a,.5+Math.random()*(n.up||1),Math.sin(r)*a],.3+Math.random()*.3,n.s||.4,n.c||[1,1,1],n.c||[1,1,1],{drag:4,grow:1.3,a:n.a||.55})}}stars(t,e,n,s=6){let r=on(n,1.5);for(let a=0;a<e;a++){let o=Math.random()*6.28,l=ye(1.2),c=s*(.3+Math.random());this.glow.add(t,[Math.cos(o)*Math.cos(l)*c,Math.sin(l)*c+1.5,Math.sin(o)*Math.cos(l)*c],.25+Math.random()*.35,.28,Rr,r,{drag:3,g:6}),this.dust.add(t,[Math.cos(o)*c*.8,Math.sin(l)*c*.8+2,Math.sin(o)*c*.8],.3+Math.random()*.3,.2,r,r,{drag:3,g:8})}}tongue(t,e){this.tt=.22,this.ta=t,this.tb=e}drawBall(t,e,n={}){let s=this.ball,r=t.hid&&!n.over,a=t.big?2.7:n.fat?2.3:1,o=Math.hypot(...t.v);this.k=this.k===void 0?1:this.k+(a-this.k)*Math.min(1,e*14),s.visible=!t.out||t.p[1]>-.9,s.position.set(t.p[0],t.p[1]+(this.k-1)*.19,t.p[2]);let l=Math.min(.28,o*.011);s.scale.setScalar(this.k*1.12),s.rotation.x+=t.v[2]*e*2.2,s.rotation.z-=t.v[0]*e*2.2,s.material.opacity+=((r?n.mine?.34:.07:1)-s.material.opacity)*Math.min(1,e*12),s.castShadow=!r;let c=(.62+Math.min(1.1,t.p[1]*.13))*this.k;this.bs.visible=!t.out&&!r,this.bs.position.set(t.p[0],.03,t.p[2]),this.bs.scale.setScalar(c),this.trail.m.visible=!r;let h=n.cam,p=[h.x-t.p[0],h.y-t.p[1],h.z-t.p[2]],u=t.v,f=[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],d=Math.hypot(...f)||1,_=t.pow==="gorila"||t.pow==="rana"||t.pow==="fuego",g=!_&&(n.heat||0)>.45;e>0&&this.trail.tick(s.position.toArray(),f.map(m=>m/d),o>5&&!t.held&&!t.out,(.1+Math.min(.1,o*.004))*this.k),this.trail.m.material.uniforms.c.value.set(_?Na[t.pow]:g?n.heat>.9?"#ff3a1f":"#ff9d1f":t.team>=0?an[t.team]:"#ffffff"),e>0&&(t.pow==="gorila"||t.pow==="fuego"||g)&&Math.random()<e*(g?45*n.heat:90)&&this.glow.add([t.p[0]+ye(.12),t.p[1]+ye(.12),t.p[2]+ye(.12)],[ye(),1.5,ye()],.4,.7,on("#ffd21f",1.8),on("#ff3a00",1.2),{grow:-.6}),e>0&&r&&n.mine&&Math.random()<e*24&&this.glow.add([t.p[0]+ye(.2),t.p[1]+ye(.2),t.p[2]+ye(.2)],[0,.5,0],.5,.16,Rr,on("#55e08a",1.5))}drawStar(t,e){let n=this.star;n.k+=((t?1:0)-n.k)*Math.min(1,e*9),n.visible=this.sr.visible=n.k>.03,t&&n.position.set(t.x,t.y+Math.sin(this.t*3)*.09,t.z),n.rotation.y=this.t*2.6;let s=t&&t.t<2.2?.8+Math.sin(this.t*22)*.2:1;n.scale.setScalar(.44*n.k*s),this.sr.position.copy(n.position),this.sr.scale.setScalar(1.25*n.k),this.sr.material.uniforms.t.value=this.t,t&&Math.random()<e*12&&this.glow.add([t.x+ye(.5),t.y+ye(.5),ye(.2)],[0,.5,0],.5,.22,Rr,on("#ffd21f",1.6))}field(t,e,n,s){let r=0;for(let l of t)if(l.type==="ink"&&r<6){let c=this.inks[r++];c.m.visible=!0,c.m.position.x=l.x,c.m.position.z=l.z,c.m.scale.setScalar(l.r*1.35),c.u.a.value=Math.min(1,(5.5-l.t)*5,l.t*1.6),c.u.t.value=this.t}for(;r<6;r++)this.inks[r].m.visible=!1;let a=s==="ice"?{team:2,t:2.5}:t.find(l=>l.type==="ice");this.ice.visible=!!a,a&&(this.ice.position.z=a.team===2?0:En(a.team)*13/2,this.ice.scale.y=a.team===2?13:13/2,this.iu.a.value=a.team===2?1:Math.min(1,(4.5-a.t)*2.2,a.t*1.5),this.iu.t.value=this.t,Math.random()<n*26&&this.glow.add([ye(6.6),.1,this.ice.position.z+ye(13/2)],[0,.6,0],.8,.22,Rr,on("#7fe3ff",1.3)));let o=t.find(l=>l.type==="wind");if(o){let l=En(o.team);for(let c=0;c<3;c++)Math.random()<n*60&&this.dust.add([ye(6.6),.2+Math.random()*2.6,l*(Math.random()*6-1)],[ye(1.5),ye(.5),l*(17+Math.random()*8)],.5,.5,[1.1,1.15,1.2],[1,1,1],{a:.5,grow:.8});Math.random()<n*14&&this.dust.add([ye(6.6),.3+Math.random()*2,0],[ye(3),1,l*16],.8,.28,on("#4fc45a"),on("#2f9e44"))}for(let l of e)if(l.fast>0&&Math.random()<n*50&&this.glow.add([l.x+ye(.3),.2+Math.random()*1.5,l.z+ye(.3)],[-l.vx*.2,.6,-l.vz*.2],.35,.42,on("#ffffff",1.5),on("#ffc800",1.7)),l.sup&&Math.random()<n*34){let c=Math.random()*6.28;this.glow.add([l.x+Math.cos(c)*.65,.1,l.z+Math.sin(c)*.65],[0,2.6,0],.6,.32,Rr,on(Na[l.kind],1.7))}}tick(t){this.t+=t;for(let n of this.p)n.u.t.value=n.au.t.value=this.t;this.glow.tick(t),this.dust.tick(t),this.conf.tick(t),this.shock.tick(t),this.tt=Math.max(0,this.tt-t);let e=this.tt>0;if(this.tong.visible=this.tip.visible=e,e){let n=Math.min(1,this.tt/.16),s=new I(...this.ta),r=new I(...this.tb).lerp(s,1-n),a=r.clone().sub(s),o=a.length()||.01;this.tong.position.copy(s).addScaledVector(a,.5),this.tong.scale.set(1,o,1),this.tong.quaternion.setFromUnitVectors(new I(0,1,0),a.divideScalar(o)),this.tip.position.copy(r)}}};var Ua=[{place:"playa",prize:"pulpo",lv:[{t:"points",to:3,sk:.02,foes:["rana","panda"],items:["big","ban","star"]},{t:"target",to:6,time:70,sk:.2,foes:["panda","gorila"]},{t:"points",to:4,sk:.1,foes:["zorro","rana"],items:["big","small","star","ban"]},{t:"points",to:4,sk:.14,foes:["gorila","panda"],mut:"bomb"},{t:"points",to:3,sk:.18,foes:["pinguino","rana"],mut:"coco"},{t:"boss",hp:5,sk:.2,foes:["pulpo"]}]},{place:"selva",prize:"camaleon",lv:[{t:"coins",to:15,time:45,sk:.3,foes:["panda","pulpo"]},{t:"points",to:4,sk:.24,foes:["zorro","rana"],mut:"turbo",items:["star","x2"]},{t:"rally",to:15,sk:.42,foes:["gorila","pinguino"]},{t:"points",to:4,sk:.28,foes:["elefante","panda"],mut:"giant",items:["star","coco"]},{t:"points",to:4,sk:.3,foes:["rana","pulpo"],mut:"ban"},{t:"boss",hp:5,sk:.34,foes:["camaleon"]}]},{place:"nieve",prize:"pinguino",lv:[{t:"points",to:4,sk:.34,foes:["zorro","panda"],mut:"ice",items:["star","big"]},{t:"target",to:8,time:70,sk:.45,foes:["rana","gorila"],move:1},{t:"points",to:4,sk:.4,foes:["camaleon","pulpo"],mut:"mini",items:["star","big","x2"]},{t:"points",to:4,sk:.42,foes:["gorila","elefante"],mut:"fat",items:["star","bomb","ban"]},{t:"points",to:4,sk:.44,foes:["zorro","rana"],mut:"bomb",items:["star","small"]},{t:"boss",hp:6,sk:.5,foes:["pinguino"]}]},{place:"feria",prize:"elefante",lv:[{t:"points",to:4,sk:.48,foes:["rana","camaleon"],mut:"moon",items:["star","x2"]},{t:"coins",to:22,time:55,sk:.5,foes:["gorila","pulpo"],mut:"coco"},{t:"rally",to:24,sk:.6,foes:["zorro","pinguino"]},{t:"points",to:6,sk:.56,foes:["zorro","gorila"],wheel:1,items:1},{t:"points",to:4,sk:.5,foes:["rana","panda"],solo:1,items:["star","big","small","coco"]},{t:"boss",hp:7,sk:.64,foes:["elefante"]}]}],fs=6,Fa=Ua.length*fs,Od=i=>({...Ua[Math.floor(i/fs)].lv[i%fs],world:Math.floor(i/fs),n:i%fs,i,place:Ua[Math.floor(i/fs)].place});function ng(i,t,e,n){let s=[t,...i.solo?[]:[e]],r=i.foes.map(a=>{let o=i.t!=="boss"&&s.includes(a)&&n.find(l=>!s.includes(l)&&!i.foes.includes(l))||a;return s.push(o),o});return{cast:[t,...i.solo?[]:[e],...r],home:i.solo?1:2,rule:{type:i.t,to:i.to,time:i.time,hp:i.hp,wheel:i.wheel,move:i.move},mut:i.mut||"",items:i.items||[],gim:i.t==="boss"||i.i<2?"":$h[i.place]||""}}var ig=(i,t)=>({cast:i,rule:{type:"points",to:7,wheel:1},items:1,gim:$h[t]||""});var vl=[{id:"gorra",cost:40},{id:"fiesta",cost:60},{id:"flor",cost:90},{id:"chef",cost:130},{id:"vikingo",cost:180},{id:"mago",cost:240},{id:"gafas",cost:300},{id:"corona",cost:450}],sg={},rg={},kb=i=>i.map(t=>new ut(...t)),dn=(i,t={})=>rg[i+JSON.stringify(t)]||(rg[i+JSON.stringify(t)]=new We({color:i,roughness:.55,...t})),pn=(i,t)=>sg[i]||(sg[i]=t()),Fe=(i,t,e,n=[0,0,0],s=[0,0,0],r=1)=>{let a=new Ht(t,e);return a.position.set(...n),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=!0,i.add(a),a},xl=()=>dn("#ffc21f",{metalness:.3,roughness:.25,emissive:"#b86a00",emissiveIntensity:.35}),ds=()=>pn("b",()=>new Ne(1,18,14)),ag={gorra(i){let t=dn("#ff3b5c");Fe(i,pn("dome",()=>new Ne(1.04,26,14,0,6.2832,0,1.5708)),t,[0,-.05,0],[0,0,0],[1,.82,1]),Fe(i,pn("visor",()=>new Ve(1,1,.1,26,1,!1,-1.25,2.5)),dn("#ffffff"),[0,-.02,.5],[.16,0,0],[.95,1,1.1]),Fe(i,ds(),dn("#ffffff"),[0,.8,0],[0,0,0],.13)},fiesta(i){Fe(i,pn("cone",()=>new Cn(.72,1.75,26)),dn("#22a7ff"),[0,.78,0]);for(let t=0;t<9;t++){let e=.15+t%3*.42,n=t*2.4,s=.74*(1-(e+.1)/1.75);Fe(i,ds(),dn(["#ffd02e","#ff3b7d","#ffffff"][t%3]),[Math.cos(n)*s,e,Math.sin(n)*s],[0,0,0],.1)}Fe(i,ds(),dn("#ffd02e"),[0,1.68,0],[0,0,0],.24)},flor(i){for(let t=0;t<9;t++){let e=t/9*6.283,n=["#ff5fa0","#ffd02e","#ffffff"][t%3],s=Math.cos(e)*.98,r=Math.sin(e)*.98;for(let a=0;a<5;a++){let o=a/5*6.283;Fe(i,ds(),dn(n),[s+Math.cos(o)*.15,.06+Math.sin(o)*.15,r*1.02],[0,0,0],[.13,.13,.09])}Fe(i,ds(),dn(n==="#ffd02e"?"#ff9d00":"#ffc21f"),[s*1.09,.06,r*1.12],[0,0,0],.1)}Fe(i,pn("ring",()=>new zn(.95,.08,8,30)),dn("#2f9e44"),[0,.02,0],[Math.PI/2,0,0])},chef(i){let t=dn("#ffffff",{roughness:.8});Fe(i,pn("band",()=>new Ve(.86,.82,.75,28)),t,[0,.25,0]);for(let e=0;e<6;e++){let n=e/6*6.283;Fe(i,ds(),t,[Math.cos(n)*.5,.95,Math.sin(n)*.5],[0,0,0],.55)}Fe(i,ds(),t,[0,1.2,0],[0,0,0],.62)},vikingo(i){Fe(i,pn("dome",()=>new Ne(1.04,26,14,0,6.2832,0,1.5708)),dn("#9aa6bd",{metalness:.35,roughness:.35}),[0,-.06,0],[0,0,0],[1,.95,1]),Fe(i,pn("rim",()=>new zn(1.02,.13,10,32)),xl(),[0,-.02,0],[Math.PI/2,0,0]),Fe(i,pn("crest",()=>new zn(1.02,.1,8,24,Math.PI)),xl(),[0,-.06,0],[0,Math.PI/2,0]);for(let t of[1,-1])Fe(i,pn("horn"+t,()=>{let n=new ki([[.9,.2,0],[1.45,.3,0],[1.7,.85,0],[1.55,1.35,0]].map(a=>new I(a[0]*t,a[1],a[2]))),s=new rs(n,14,.26,10),r=s.attributes.position;for(let a=0;a<=14;a++){let o=n.getPointAt(a/14),l=1-a/14*.93;for(let c=0;c<=10;c++){let h=a*11+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),s}),dn("#fff3d6"))},mago(i){let t=dn("#5b2bd6",{side:Be});Fe(i,pn("wiz",()=>new xr(kb([[1.6,0],[1.55,.07],[.82,.16],[.62,.75],[.36,1.45],[.02,2.15]]),30)),t,[0,0,0],[-.1,0,.06]),Fe(i,pn("wband",()=>new Ve(.76,.84,.2,28)),xl(),[0,.27,0],[-.1,0,.06]);for(let[e,n,s]of[[1.5,.75,.14],[.6,1.1,.1],[2.4,1.25,.11],[4.5,.8,.13],[3.6,1.15,.1]]){let r=.74-n*.33;Fe(i,pn("st",()=>{let a=new Ei;for(let o=0;o<10;o++){let l=o/10*6.283+1.571,c=o%2?.45:1;a[o?"lineTo":"moveTo"](Math.cos(l)*c,Math.sin(l)*c)}return new Hi(a,{depth:.3,bevelEnabled:!1})}),xl(),[Math.cos(e)*r,n,Math.sin(e)*r],[0,Math.PI/2-e,0],s)}},corona(i){Fe(i,pn("crown",()=>{let t=new Ve(.98,.86,.85,40,6,!0),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getY(n),r=Math.atan2(e.getZ(n),e.getX(n));s>-.1&&e.setY(n,s+(s+.1)*(Math.abs((r/6.283*5+5)%1-.5)*2.6-.75))}return t.computeVertexNormals(),t}),dn("#ffc21f",{metalness:.3,roughness:.25,emissive:"#b86a00",emissiveIntensity:.35,side:Be}),[0,.35,0]);for(let t=0;t<5;t++){let e=(t+.5)/5*6.283,n=t/5*6.283;Fe(i,ds(),dn(["#ff3b7d","#22a7ff","#23c98a"][t%3],{roughness:.15}),[Math.cos(e)*.95,.16,Math.sin(e)*.95],[0,0,0],.15),Fe(i,ds(),xl(),[Math.cos(n)*1.04,1.2,Math.sin(n)*1.04],[0,0,0],.14)}}},Hb={gorila:.15,rana:.19,zorro:.2,elefante:.235,pulpo:.215,pinguino:.19,camaleon:.16,panda:.24},Gb={gorila:[1.4,-.02],rana:[1,-.03],zorro:[1.17,0],elefante:[1.42,.02],pulpo:[1.3,-.1],pinguino:[1.05,0],camaleon:[1.1,.1],panda:[1.24,0]},Vb={gorila:.05,rana:.04,zorro:.075,elefante:.085,pulpo:.075,pinguino:.07,camaleon:.06,panda:.085};function og(i,t){if(!vl.find(a=>a.id===t))return null;let n=new Me,s=i.C.bones[i.C.map.head].pos,r=i.kind;if(n.userData.hat=1,t==="gafas"){let a=i.C.extra.find(u=>u.t==="eyes"),o=Math.max(...i.face.eyes.map(u=>u.parent.position.z))+a.r*1.02,l=a.y-s[1],c=Math.max(a.r*1.25,Math.min(.1,a.x*.92)),h=dn("#14142e",{roughness:.08,metalness:.2}),p=dn("#ff3b7d",{roughness:.3});for(let u of[1,-1])Fe(n,pn("lens",()=>new Ve(1,1,.16,28)),h,[u*a.x,l,o],[Math.PI/2,0,0],[c,c*.8,c*.92]),Fe(n,pn("frame",()=>new zn(1,.16,10,28)),p,[u*a.x,l,o],[0,0,0],[c,c*.92,c]),Fe(n,pn("leg",()=>new wi(.018,.022,1)),p,[u*(a.x+c),l+c*.3,o-.13],[0,0,0],[1,1,.26]);Fe(n,pn("bridge",()=>new wi(1,.024,.024)),p,[0,l+c*.25,o],[0,0,0],[Math.max(.02,(a.x-c)*2.2),1,1])}else{let[a,o]=Gb[r],l=i.C.hit([0,a,o],[0,1,0]);ag[t](n),n.scale.setScalar(Hb[r]*1.12),n.position.set(0,l[1]-s[1]-Vb[r],o-s[2]),n.rotation.x=-.08}return i.B.head.add(n),n}function lg(i){let t=new Me;if(i==="gafas")for(let e of[1,-1])Fe(t,pn("lens",()=>new Ve(1,1,.16,28)),dn("#14142e",{roughness:.08,metalness:.2}),[e*.85,.5,0],[Math.PI/2,0,0],[.72,.7,.66]),Fe(t,pn("frame",()=>new zn(1,.16,10,28)),dn("#ff3b7d",{roughness:.3}),[e*.85,.5,0],[0,0,0],[.74,.68,.74]);else ag[i](t);return t}var qs=i=>document.getElementById(i),ln={},Kn={x:0,y:0},Oa={},Bd={hit:["KeyJ","Space","Mouse","KeyZ","Enter"],lob:["KeyK","Mouse2","KeyX"],power:["KeyL","ShiftLeft","ShiftRight","KeyC"]},cg={},Wb=[{mv:["KeyA","KeyD","KeyW","KeyS"],hit:["KeyF","Space"],lob:["KeyG"],power:["KeyH","KeyR"]},{mv:["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"],hit:["KeyJ","Comma","Numpad1","Enter"],lob:["KeyK","Period","Numpad2"],power:["KeyL","Slash","Numpad3","ShiftRight"]}],_l=()=>[...navigator.getGamepads&&navigator.getGamepads()||[]].filter(i=>i&&i.connected&&i.buttons.length>9),Ba=()=>{for(let i in ln)ln[i]=!1;for(let i in Oa)Oa[i]=!1;Kn.x=Kn.y=0,qs("base").classList.remove("on");for(let i of document.querySelectorAll("#btns .on"))i.classList.remove("on")};function hg(i,t){addEventListener("keydown",c=>{if(c.code==="Escape"||c.code==="KeyP"){!c.repeat&&t.esc()&&c.preventDefault();return}if(t.live()&&/^(Arrow|Space|Key[WASDFGHRJKLZXC]|Shift|Enter|Comma|Period|Slash|Numpad[123])/.test(c.code)){if(c.preventDefault(),c.repeat||t.any())return;ln[c.code]=!0}}),addEventListener("keyup",c=>{ln[c.code]=!1}),addEventListener("blur",Ba),i.addEventListener("contextmenu",c=>c.preventDefault()),i.addEventListener("pointerdown",c=>{!t.live()||t.any()||c.pointerType!=="mouse"||(ln[c.button===2?"Mouse2":"Mouse"]=!0)}),addEventListener("pointerup",c=>{c.pointerType==="mouse"&&(ln.Mouse=!1,ln.Mouse2=!1)});let e=qs("zone"),n=null,s=0,r=0,a=46,o=c=>{let h=c.clientX-s,p=c.clientY-r,u=Math.hypot(h,p);u>a*1.5&&(s+=h*(1-a*1.5/u),r+=p*(1-a*1.5/u),h=c.clientX-s,p=c.clientY-r,l());let f=Math.max(1,Math.hypot(h,p)/a);Kn.x=h/f/a,Kn.y=p/f/a,qs("knob").style.transform=`translate(${Kn.x*a}px,${Kn.y*a}px)`},l=()=>{let c=e.getBoundingClientRect();qs("base").style.left=s-c.left+"px",qs("base").style.top=r-c.top+"px"};e.addEventListener("pointerdown",c=>{if(c.preventDefault(),!(!t.live()||t.any()||n!==null)){n=c.pointerId;try{e.setPointerCapture(n)}catch{}s=c.clientX,r=c.clientY,l(),qs("base").classList.add("on"),o(c)}}),e.addEventListener("pointermove",c=>{c.pointerId===n&&o(c)});for(let c of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(c,h=>{h.pointerId===n&&(n=null,Kn.x=Kn.y=0,qs("base").classList.remove("on"))});for(let[c,h]of[["bH","hit"],["bL","lob"],["bP","power"]]){let p=qs(c),u=f=>{Oa[h]=f,p.classList.toggle("on",f)};p.addEventListener("pointerdown",f=>{if(f.preventDefault(),!(!t.live()||t.any())){try{p.setPointerCapture(f.pointerId)}catch{}u(!0)}});for(let f of["pointerup","pointercancel","lostpointercapture"])p.addEventListener(f,()=>u(!1));p.addEventListener("contextmenu",f=>f.preventDefault())}}function ug(i={}){let t=0,e=0;if((ln.KeyA||ln.ArrowLeft)&&t--,(ln.KeyD||ln.ArrowRight)&&t++,(ln.KeyW||ln.ArrowUp)&&e--,(ln.KeyS||ln.ArrowDown)&&e++,Kn.x||Kn.y){let a=Math.hypot(Kn.x,Kn.y),o=a<.16?0:1;t=Kn.x*o,e=Kn.y*o}let n={};for(let a in Bd)n[a]=!!Oa[a]||Bd[a].some(o=>ln[o]);let s=_l()[0];if(s){let a=fg(s,0);(a.mx||a.mz)&&(t=a.mx,e=a.mz);for(let o in Bd)n[o]=n[o]||a[o];i.start=a.start}let r=Math.hypot(t,e);return r>1&&(t/=r,e/=r),Object.assign(i,{mx:t,mz:e},n)}function fg(i,t){let e=a=>!!(i.buttons[a]&&i.buttons[a].pressed),n=i.axes[0]||0,s=i.axes[1]||0,r={mx:0,mz:0};return Math.hypot(n,s)>.22&&(r.mx=n,r.mz=s),e(14)&&(r.mx=-1),e(15)&&(r.mx=1),e(12)&&(r.mz=-1),e(13)&&(r.mz=1),r.hit=e(0)||e(7),r.lob=e(1),r.power=e(2)||e(3),r.start=e(9)&&!cg[t],cg[t]=e(9),r}function zd(i){let t=Wb[i],e={},n=_l(),s=n.length>1?n[i]:i?n[0]:null,r=(ln[t.mv[1]]?1:0)-(ln[t.mv[0]]?1:0),a=(ln[t.mv[3]]?1:0)-(ln[t.mv[2]]?1:0);for(let l of["hit","lob","power"])e[l]=t[l].some(c=>ln[c]);if(s){let l=fg(s,i);(l.mx||l.mz)&&(r=l.mx,a=l.mz);for(let c of["hit","lob","power"])e[c]=e[c]||l[c];e.start=l.start}let o=Math.hypot(r,a);return o>1&&(r/=o,a/=o),e.mx=r,e.mz=a,e}var Ys={win:4,perfect:20,item:10,smash:8,pow:6,fire:3,long:20,three:3,loco:1,hits:100,winners:12,place:12},Xb=30,qb=50,Yb=Object.keys(Ys),dg=(i=new Date,t=0)=>{let e=new Date(i.getFullYear(),i.getMonth(),i.getDate()+t,12);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`};function du(i){let t=2166136261;for(let s of i)t=Math.imul(t^s.charCodeAt(0),16777619)>>>0;let e=Yb.slice(),n=[];for(;n.length<3;)t=Math.imul(t,1664525)+1013904223>>>0,n.push(e.splice(Math.floor(t/2**32*e.length),1)[0]);return n}function pu(i,t=new Date){let e=dg(t);if(i&&i.d===e&&Array.isArray(i.n)&&i.n.length===3)return i;let n=i&&i.last||"";return{d:e,n:[0,0,0],last:n,run:n===dg(t,-1)?i.run|0:0}}function pg(i,t){let e=du(i.d),n=[],s=i.n.every((o,l)=>o>=Ys[e[l]]),r=0;e.forEach((o,l)=>{let c=Ys[o],h=i.n[l],p=t[o]|0,u=Math.min(c,o==="long"?Math.max(h,p):h+p);u!==h&&(i.n[l]=u,u>=c&&(r+=Xb),n.push({id:o,n:u,goal:c,done:u>=c}))});let a=!s&&i.n.every((o,l)=>o>=Ys[e[l]]);return a&&(i.run=(i.run|0)+1,i.last=i.d,r+=qb+10*Math.min(5,i.run-1)),{coins:r,moved:n,all:a}}var he=null,Ha=null,Zs=null,mu=null,$s={},Pr={mute:!1,music:!0,rush:1};function Ml(){if(!he){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;he=new i,Ha=he.createDynamicsCompressor();let t=$s.master=he.createGain();t.gain.value=Pr.mute?0:.9,Ha.connect(t).connect(he.destination),Zs=he.createGain(),Zs.gain.value=0,Zs.connect(Ha),mu=he.createBuffer(1,he.sampleRate*2,he.sampleRate);let e=mu.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=(s,r)=>{let a=he.createBufferSource(),o=he.createBiquadFilter(),l=he.createGain();return a.buffer=mu,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=r,l.gain.value=0,a.connect(o).connect(l).connect(Ha),a.start(),l};$s.c1=n(560,.6),$s.c2=n(1350,1.1),$s.wind=n(420,.5),setInterval(Jb,90)}he.state==="suspended"&&he.resume().catch(()=>{})}function mg(i){Pr.mute=i,he&&$s.master.gain.setTargetAtTime(i?0:.9,he.currentTime,.02)}function gg(i){he&&(i?he.suspend():he.resume()).catch(()=>{})}function xg(i,t){if(!he)return;let e=he.currentTime;$s.c1.gain.setTargetAtTime(.012+i*.14,e,.14),$s.c2.gain.setTargetAtTime(.003+i*.07,e,.1),$s.wind.gain.setTargetAtTime(t?.3:0,e,.1)}function te(i,t,e="square",n=.08,s=0,r=0,a){if(!he)return;let o=he.createOscillator(),l=he.createGain(),c=(a?0:he.currentTime)+r;o.type=e,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l).connect(a||Ha),o.start(c),o.stop(c+t)}function Pe(i,t,e=900,n="bandpass",s=0,r=0,a){if(!he)return;let o=he.createBufferSource(),l=he.createBiquadFilter(),c=he.createGain(),h=(a?0:he.currentTime)+r;o.buffer=mu,o.loop=!0,l.type=n,l.frequency.setValueAtTime(e,h),s&&l.frequency.exponentialRampToValueAtTime(s,h+i),c.gain.setValueAtTime(t,h),c.gain.exponentialRampToValueAtTime(1e-4,h+i),o.connect(l).connect(c).connect(a||Ha),o.start(h,Math.random()),o.stop(h+i)}function Hd(i,t){te(420-i*140,.09,"triangle",.34*t,150),te(980-i*220,.045,"square",.06*t,420),Pe(.05,.3*t,1900),i>.6&&(te(110,.22,"sine",.4*t,45),Pe(.18,.2*t,700,"bandpass",200))}function vg(i){for(let[t,e]of[[1870,.06],[2790,.035],[640,.1]])te(t,.22,"sine",e*i);Pe(.05,.16*i,1200)}var ps=(i,t=.11,e="triangle",n=.16)=>i.forEach((s,r)=>s&&te(s,t*2.2,e,n,0,r*t)),kd=i=>440*2**((i-69)/12),$b={menu:{bpm:112,ch:[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],mel:"7 . 9 7 . 4 . 2 | 4 . 5 4 . 2 . 0 | 5 . 7 9 . 7 5 . | 4 . 2 . 4 . . . ",key:60},play:{bpm:132,ch:[[60,64,67],[65,69,72],[57,60,64],[67,71,74]],mel:"4 . 4 5 . 7 . 4 | 5 . 5 7 . 9 . 7 | 9 7 . 5 . 4 2 . | 1 . 2 . 4 . 2 . | 4 . 4 5 . 7 . 4 | 9 . 9 10 . 9 7 . | 5 . 4 . 2 . 4 . | 0 . . 2 0 . . . ",key:60}},Zb=[0,2,4,5,7,9,11],Cr=null,za=0,ka=0,yl=0;function ms(i,t=0){Cr===i&&yl===t||(Cr=i,yl=t,za=0,he&&(ka=he.currentTime+.1,Zs.gain.setTargetAtTime(i?1:0,he.currentTime,.1)))}function Gd(i){he&&Cr&&Zs.gain.setTargetAtTime(i,he.currentTime,.12)}function Jb(){if(!he||!Cr||he.state!=="running")return;let i=$b[Cr],t=30/i.bpm/(Cr==="play"?Pr.rush:1);ka<he.currentTime&&(ka=he.currentTime+.05),Zs.gain.value<.01&&Zs.gain.setTargetAtTime(1,he.currentTime,.1);let e=i.m||(i.m=i.mel.replace(/\|/g," ").trim().split(/\s+/).map(n=>n==="."?null:+n));for(;ka<he.currentTime+.28;){let n=za%e.length,s=Math.floor(za/8)%i.ch.length,r=za%8,a=i.ch[s],o=ka+(r%2?t*.12:0),l=Zs,c=Math.floor(za/e.length)%2;if((r===0||r===3||r===6)&&te(kd(a[0]-24+yl+(r===6?7:0)),.24,"triangle",.13,0,o,l),r%4===2||r===7)for(let p of a)te(kd(p+yl),.1,"triangle",.028,0,o,l);let h=e[n];if(h!==null&&!(c&&Cr==="play"&&r%3===1)){let p=kd(i.key+12+yl+Zb[h%7]+12*Math.floor(h/7));te(p,.3,"sine",.085,0,o,l),te(p*4,.06,"sine",.028,0,o,l),c&&te(p*.75,.2,"triangle",.018,0,o,l)}r%4===0&&te(120,.1,"sine",.16,45,o,l),r%4===2&&Pe(.07,.045,1900,"bandpass",0,o,l),Pe(.03,r%2?.014:.024,7500,"highpass",0,o,l),ka+=t,za++}}var bl={es:{tag:"P\xE1del salvaje: poderes, trampas y 24 niveles.",cup:"Aventura",quick:"Modo Locura",how:"Controles",son:"Sonido",soff:"Sin sonido",other:"Catal\xE0",back:"Atr\xE1s",load:"Preparando la pista",play:"Jugar",you:"T\xFA",mate:"Pareja",foes:"Rivales",cont:"Seguir",quit:"Salir",pause:"Pausa",again:"Otra vez",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Terremoto","Su bota sacude el suelo y aturde a los rivales."],rana:["Lenguazo","Atrapa la bola desde lejos con la lengua y la devuelve."],zorro:["Rel\xE1mpago","Corre casi el doble y sus golpes apenas botan."],elefante:["Vendaval","Sopla y empuja a los rivales contra el cristal."],pulpo:["Tinta","Llena su campo de charcos que los frenan."],pinguino:["Pista de hielo","Congela su suelo y resbalan."],camaleon:["Bola invisible","La siguiente bola casi no se ve."],panda:["Bol\xF3n","La siguiente bola es gigante y cuesta devolverla."]},st:["Velocidad","Fuerza","Alcance","Control"],palas:{coco:"Coco",rayo:"Rayo",volcan:"Volc\xE1n",sandia:"Sand\xEDa",galaxia:"Galaxia",oro:"Corona"},shape:{r:"redonda, m\xE1s control",l:"l\xE1grima, m\xE1s alcance",d:"diamante, m\xE1s fuerza"},lockP:i=>i===1?"te falta una victoria":`te faltan ${i} victorias`,newP:i=>`Pala nueva: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE1cil","Normal","Dif\xEDcil","Leyenda"],place:{playa:"Playa",selva:"Selva",nieve:"Nieve",feria:"Feria"},locked:"Supera el nivel anterior",lockC:i=>`Vence al jefe de ${i}`,hit:"Golpe",lob:"Globo",power:"Poder",win:"\xA1Victoria!",lose:"Derrota",unlock:i=>`Nuevo personaje: ${i}`,cols:["","Puntos","Remates","Poderes"],best:"Peloteo m\xE1s largo",change:"Cambiar",ready:"Listo",map:"Mapa",tabs:["Animal","Pala","Gorro","Baile","Partido"],modes:["Locura","Cl\xE1sico"],level:i=>`Nivel ${i}`,nextLv:"Siguiente nivel",type:{points:"Partido corto",target:"Globos",coins:"Monedas",rally:"Resistencia",solo:"T\xFA contra dos",wheel:"Ruleta loca",boss:"Jefe"},goal:{points:i=>`Llega antes a ${i} puntos.`,target:(i,t)=>`Revienta ${i} globos con la bola en ${t} segundos.`,coins:(i,t)=>`Recoge ${i} monedas en ${t} segundos sin perder la bola.`,rally:i=>`Devolved ${i} bolas. Cada vez van m\xE1s r\xE1pido y ten\xE9is tres vidas.`,boss:i=>`Qu\xEDtale ${i} corazones. Un remate o un poder le quita dos.`,wheel:"Las reglas cambian cada dos puntos.",loco:"Las reglas cambian cada dos puntos. Gana quien llega a 7.",sets:"P\xE1del normal, a dos juegos."},mut:{ice:["Todo hielo","El suelo resbala"],moon:["Poca gravedad","La bola flota"],turbo:["Turbo","La bola va volando"],giant:["Gigantes","Todos enormes"],mini:["Minis","Todos peque\xF1itos"],bomb:["Bola bomba","Que no explote en tu campo"],fat:["Bola gorda","M\xE1s grande que t\xFA"],coco:["Lluvia loca","Ap\xE1rtate de los c\xEDrculos rojos"],ban:["Pl\xE1tanos","No los pises"]},item:{bomb:"\xA1Bomba!",big:"\xA1Gigantes!",small:"\xA1Encogidos!",ban:"\xA1Pl\xE1tanos!",x2:"\xA1Vale doble!",coco:"\xA1Lluvia!"},fire:"\xA1Bola de fuego!",combo:i=>`\xA1Perfecto! x${i}`,wheel:"Cambio de reglas",bossWin:"\xA1Jefe vencido!",hats:{gorra:"Gorra",fiesta:"Fiesta",flor:"Flores",chef:"Chef",vikingo:"Vikingo",mago:"Mago",gafas:"Gafas",corona:"Corona"},noHat:"Sin gorro",buy:i=>`Comprar por ${i}`,poor:i=>`Te faltan ${i} monedas`,coins:"Monedas",gain:i=>`+${i} monedas`,best3:"Tres estrellas: gana sin apenas fallar",star:"\xA1Estrella!",day:"Retos de hoy",dayT:"Acaba los tres para ganar un premio extra. Ma\xF1ana hay otros.",dayAll:"Los tres retos de hoy, \xA1hechos!",run:i=>i===1?"Primer d\xEDa seguido. Vuelve ma\xF1ana para seguir la racha.":`${i} d\xEDas seguidos. \xA1Que no pare la racha!`,reto:{win:i=>`Gana ${i} partidos`,perfect:i=>`Da ${i} golpes perfectos`,item:i=>`Coge ${i} cajas o estrellas`,smash:i=>`Haz ${i} remates`,pow:i=>`Usa el poder ${i} veces`,fire:i=>`Lanza ${i} bolas de fuego`,long:i=>`Aguanta un peloteo de ${i}`,three:i=>`Saca tres estrellas ${i} veces`,loco:()=>"Gana un partido en Locura",hits:i=>`Da ${i} golpes`,winners:i=>`Gana ${i} puntos t\xFA`,place:i=>`Choca ${i} veces con lo raro de la pista`},dance:{salto:"Saltos",vaiven:"Vaiv\xE9n",aleteo:"Aleteo",disco:"Disco",robot:"Robot",ondas:"Ondas",peonza:"Peonza",estrella:"Estrella"},danceT:"Lo bailas cada vez que ganas un punto",duo:["1 jugador","2 jugadores"],pn:["Jugador 1","Jugador 2"],p2:"Jugador 2",vsm:["Juntos","Uno contra otro"],winner:i=>`\xA1Gana ${i}!`,pad:"Mando",duoK:["Moverse: W A S D. Golpe F, globo G, poder H","Moverse: flechas. Golpe J, globo K, poder L"],gim:{ola:["\xA1Vienen olas!","Te arrastran si te pillan"],seta:["Setas trampol\xEDn","La bola y t\xFA sal\xEDs disparados"],bola:["Bolas de nieve","Ap\xE1rtate de las flechas rojas"],pin:["Topes de pinball","Desv\xEDan la bola y te dan poder"]},golden:"Punto de oro",serve:"Saca",skip:"Toca para saltar la repetici\xF3n",replay:"Repetici\xF3n",why:{time:"\xA1Se acab\xF3 el tiempo!",goal:"\xA1Conseguido!",boom:"\xA1Bum!",over:"\xA1Por encima!",back:"\xA1Se la trae!",double:"\xA1Punto!",net:"A la red",out:"Fuera",glass:"Directa al cristal"},smash:"\xA1Remate!",perfect:"\xA1Perfecto!",game:"Juego",match:"\xA1Partido!",yours:"\xA1Tuya!",long:i=>`Peloteo de ${i} golpes`,tip:{move:["Ve al c\xEDrculo del suelo","Ve al c\xEDrculo del suelo"],hit:["Pulsa Golpe antes de que llegue: cuanto antes, m\xE1s fuerte","Pulsa J antes de que llegue: cuanto antes, m\xE1s fuerte"],aim:["Apunta con la palanca al golpear","Apunta con las flechas al golpear"],pow:["Poder lleno: p\xFAlsalo","Poder lleno: pulsa L"],serve:["Pulsa Golpe para sacar","Pulsa J para sacar"],star:["\xA1La estrella llena tu poder!","\xA1La estrella llena tu poder!"],box:["Pasa la bola por la burbuja para abrirla","Pasa la bola por la burbuja para abrirla"]},keys:[["Flechas o W A S D","Moverte y apuntar"],["J, espacio o clic","Golpe. Mant\xE9n para cargar; si va alta, remata"],["K o clic derecho","Globo. Hacia la red, dejada"],["L o may\xFAsculas","Poder, cuando est\xE9 lleno"],["Mando","A golpe, B globo, X poder"]],keysT:[["Pulgar izquierdo","Moverte y apuntar"],["Golpe","Mant\xE9n para cargar; si va alta, remata"],["Globo","Por encima; hacia la red, dejada"],["Poder","Cuando est\xE9 lleno"]],rules:"La bola tiene que botar en el campo rival antes de tocar su cristal. Si bota dos veces, punto. Gana quien se lleva dos juegos."},en:{tag:"Wild padel: powers, traps and 24 levels.",cup:"Adventure",quick:"Crazy Mode",how:"Controls",son:"Sound on",soff:"Sound off",other:"Espa\xF1ol",back:"Back",load:"Setting up the court",play:"Play",you:"You",mate:"Partner",foes:"Rivals",cont:"Resume",quit:"Quit",pause:"Paused",again:"Play again",menu:"Menu",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Earthquake","The bounce shakes the floor and stuns rivals."],rana:["Tongue snap","Grabs far balls with the tongue and returns them."],zorro:["Lightning","Runs almost twice as fast, and shots barely bounce."],elefante:["Gale","Blows rivals back against the glass."],pulpo:["Ink","Fills their court with puddles that slow them."],pinguino:["Ice rink","Freezes their floor so they slide."],camaleon:["Invisible ball","The next ball is almost impossible to see."],panda:["Mega ball","The next ball is giant and hard to return."]},st:["Speed","Power","Reach","Control"],palas:{coco:"Coconut",rayo:"Bolt",volcan:"Volcano",sandia:"Watermelon",galaxia:"Galaxy",oro:"Crown"},shape:{r:"round, more control",l:"teardrop, more reach",d:"diamond, more power"},lockP:i=>i===1?"one more win to go":`${i} more wins to go`,newP:i=>`New racket: ${i}`,size:["1 v 1","2 v 2"],lev:["Easy","Normal","Hard","Legend"],place:{playa:"Beach",selva:"Jungle",nieve:"Snow",feria:"Funfair"},locked:"Beat the previous level",lockC:i=>`Beat the ${i} boss`,hit:"Hit",lob:"Lob",power:"Power",win:"Victory!",lose:"Defeat",unlock:i=>`New character: ${i}`,cols:["","Points","Smashes","Powers"],best:"Longest rally",change:"Change",ready:"Done",map:"Map",tabs:["Animal","Racket","Hat","Dance","Match"],modes:["Crazy","Classic"],level:i=>`Level ${i}`,nextLv:"Next level",type:{points:"Short match",target:"Balloons",coins:"Coins",rally:"Endurance",solo:"You against two",wheel:"Crazy wheel",boss:"Boss"},goal:{points:i=>`First to ${i} points wins.`,target:(i,t)=>`Pop ${i} balloons with the ball in ${t} seconds.`,coins:(i,t)=>`Collect ${i} coins in ${t} seconds and keep the ball going.`,rally:i=>`Return ${i} balls. They get faster and you have three lives.`,boss:i=>`Take ${i} hearts. A smash or a power takes two.`,wheel:"The rules change every two points.",loco:"The rules change every two points. First to 7 wins.",sets:"Regular padel, two games to win."},mut:{ice:["All ice","The floor is slippery"],moon:["Low gravity","The ball floats"],turbo:["Turbo","The ball flies"],giant:["Giants","Everyone is huge"],mini:["Minis","Everyone is tiny"],bomb:["Bomb ball","Keep it off your side"],fat:["Fat ball","Bigger than you"],coco:["Crazy rain","Stay out of the red circles"],ban:["Bananas","Do not step on them"]},item:{bomb:"Bomb!",big:"Giants!",small:"Shrunk!",ban:"Bananas!",x2:"Double point!",coco:"Rain!"},fire:"Fireball!",combo:i=>`Perfect! x${i}`,wheel:"New rules",bossWin:"Boss beaten!",hats:{gorra:"Cap",fiesta:"Party",flor:"Flowers",chef:"Chef",vikingo:"Viking",mago:"Wizard",gafas:"Shades",corona:"Crown"},noHat:"No hat",buy:i=>`Buy for ${i}`,poor:i=>`You need ${i} more coins`,coins:"Coins",gain:i=>`+${i} coins`,best3:"Three stars: win with hardly a miss",star:"Star!",day:"Today\u2019s goals",dayT:"Finish all three for an extra prize. New ones tomorrow.",dayAll:"All three goals done today!",run:i=>i===1?"Day one of your streak. Come back tomorrow.":`${i} days in a row. Keep the streak going!`,reto:{win:i=>`Win ${i} matches`,perfect:i=>`Hit ${i} perfect shots`,item:i=>`Grab ${i} boxes or stars`,smash:i=>`Hit ${i} smashes`,pow:i=>`Use your power ${i} times`,fire:i=>`Launch ${i} fireballs`,long:i=>`Keep a rally going for ${i}`,three:i=>`Get three stars ${i} times`,loco:()=>"Win a Crazy match",hits:i=>`Hit the ball ${i} times`,winners:i=>`Win ${i} points yourself`,place:i=>`Bump into court surprises ${i} times`},dance:{salto:"Jumps",vaiven:"Sway",aleteo:"Flap",disco:"Disco",robot:"Robot",ondas:"Waves",peonza:"Spin",estrella:"Star"},danceT:"You dance it every time you win a point",duo:["1 player","2 players"],pn:["Player 1","Player 2"],p2:"Player 2",vsm:["Together","Against each other"],winner:i=>`${i} wins!`,pad:"Gamepad",duoK:["Move: W A S D. Hit F, lob G, power H","Move: arrows. Hit J, lob K, power L"],gim:{ola:["Waves incoming!","They drag you along"],seta:["Bouncy mushrooms","They launch you and the ball"],bola:["Snowballs","Stay off the red arrows"],pin:["Pinball bumpers","They bend the ball and charge your power"]},golden:"Golden point",serve:"Serving",skip:"Tap to skip the replay",replay:"Replay",why:{time:"Out of time!",goal:"Done!",boom:"Boom!",over:"Over the glass!",back:"Back over the net!",double:"Point!",net:"Into the net",out:"Out",glass:"Straight to the glass"},smash:"Smash!",perfect:"Perfect!",game:"Game",match:"Match!",yours:"Yours!",long:i=>`${i}-hit rally`,tip:{move:["Go to the circle on the floor","Go to the circle on the floor"],hit:["Press Hit before it arrives: earlier is stronger","Press J before it arrives: earlier is stronger"],aim:["Aim with the stick as you hit","Aim with the arrows as you hit"],pow:["Power full: press it","Power full: press L"],serve:["Press Hit to serve","Press J to serve"],star:["The star fills your power!","The star fills your power!"],box:["Send the ball through the bubble to open it","Send the ball through the bubble to open it"]},keys:[["Arrows or W A S D","Move and aim"],["J, space or click","Hit. Hold to charge; high balls become smashes"],["K or right click","Lob. Towards the net, drop shot"],["L or shift","Power, once full"],["Gamepad","A hit, B lob, X power"]],keysT:[["Left thumb","Move and aim"],["Hit","Hold to charge; high balls become smashes"],["Lob","Over them; towards the net, drop shot"],["Power","Once full"]],rules:"The ball must bounce on the rival court before touching their glass. Two bounces and the point is over. Win two games to take the match."},ca:{tag:"P\xE0del salvatge: poders, trampes i 24 nivells.",cup:"Aventura",quick:"Mode Bogeria",how:"Controls",son:"So",soff:"Sense so",other:"English",back:"Enrere",load:"Preparant la pista",play:"Jugar",you:"Tu",mate:"Parella",foes:"Rivals",cont:"Continuar",quit:"Sortir",pause:"Pausa",again:"Una altra",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Terratr\xE8mol","El seu bot sacseja el terra i atordeix els rivals."],rana:["Llengotada","Atrapa la bola de lluny amb la llengua i la torna."],zorro:["Llampec","Corre gaireb\xE9 el doble i els seus cops gaireb\xE9 no boten."],elefante:["Ventada","Bufa i empeny els rivals contra el vidre."],pulpo:["Tinta","Omple el seu camp de bassals que els frenen."],pinguino:["Pista de gel","Els congela el terra i rellisquen."],camaleon:["Bola invisible","La bola seg\xFCent gaireb\xE9 no es veu."],panda:["Bolassa","La bola seg\xFCent \xE9s gegant i costa de tornar."]},st:["Velocitat","For\xE7a","Abast","Control"],palas:{coco:"Coco",rayo:"Llamp",volcan:"Volc\xE0",sandia:"S\xEDndria",galaxia:"Gal\xE0xia",oro:"Corona"},shape:{r:"rodona, m\xE9s control",l:"ll\xE0grima, m\xE9s abast",d:"diamant, m\xE9s for\xE7a"},lockP:i=>i===1?"et falta una vict\xF2ria":`et falten ${i} vict\xF2ries`,newP:i=>`Pala nova: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE0cil","Normal","Dif\xEDcil","Llegenda"],place:{playa:"Platja",selva:"Selva",nieve:"Neu",feria:"Fira"},locked:"Supera el nivell anterior",lockC:i=>`Ven\xE7 el cap de ${i}`,hit:"Cop",lob:"Globus",power:"Poder",win:"Vict\xF2ria!",lose:"Derrota",unlock:i=>`Personatge nou: ${i}`,cols:["","Punts","Rematades","Poders"],best:"Piloteig m\xE9s llarg",change:"Canviar",ready:"Fet",map:"Mapa",tabs:["Animal","Pala","Barret","Ball","Partit"],modes:["Bogeria","Cl\xE0ssic"],level:i=>`Nivell ${i}`,nextLv:"Nivell seg\xFCent",type:{points:"Partit curt",target:"Globus",coins:"Monedes",rally:"Resist\xE8ncia",solo:"Tu contra dos",wheel:"Ruleta boja",boss:"Cap"},goal:{points:i=>`Arriba abans a ${i} punts.`,target:(i,t)=>`Rebenta ${i} globus amb la bola en ${t} segons.`,coins:(i,t)=>`Recull ${i} monedes en ${t} segons sense perdre la bola.`,rally:i=>`Torneu ${i} boles. Cada cop van m\xE9s r\xE0pid i teniu tres vides.`,boss:i=>`Treu-li ${i} cors. Una rematada o un poder en treu dos.`,wheel:"Les regles canvien cada dos punts.",loco:"Les regles canvien cada dos punts. Guanya qui arriba a 7.",sets:"P\xE0del normal, a dos jocs."},mut:{ice:["Tot gel","El terra rellisca"],moon:["Poca gravetat","La bola flota"],turbo:["Turbo","La bola va volant"],giant:["Gegants","Tothom enorme"],mini:["Minis","Tothom petit\xF3"],bomb:["Bola bomba","Que no exploti al teu camp"],fat:["Bola grassa","M\xE9s gran que tu"],coco:["Pluja boja","Aparta\u2019t dels cercles vermells"],ban:["Pl\xE0tans","No els trepitgis"]},item:{bomb:"Bomba!",big:"Gegants!",small:"Encongits!",ban:"Pl\xE0tans!",x2:"Val doble!",coco:"Pluja!"},fire:"Bola de foc!",combo:i=>`Perfecte! x${i}`,wheel:"Canvi de regles",bossWin:"Cap ven\xE7ut!",hats:{gorra:"Gorra",fiesta:"Festa",flor:"Flors",chef:"Xef",vikingo:"V\xEDking",mago:"Mag",gafas:"Ulleres",corona:"Corona"},noHat:"Sense barret",buy:i=>`Comprar per ${i}`,poor:i=>`Et falten ${i} monedes`,coins:"Monedes",gain:i=>`+${i} monedes`,best3:"Tres estrelles: guanya gaireb\xE9 sense fallar",star:"Estrella!",day:"Reptes d\u2019avui",dayT:"Acaba els tres per guanyar un premi extra. Dem\xE0 n\u2019hi ha d\u2019altres.",dayAll:"Els tres reptes d\u2019avui, fets!",run:i=>i===1?"Primer dia seguit. Torna dem\xE0 per seguir la ratxa.":`${i} dies seguits. Que no pari la ratxa!`,reto:{win:i=>`Guanya ${i} partits`,perfect:i=>`Fes ${i} cops perfectes`,item:i=>`Agafa ${i} caixes o estrelles`,smash:i=>`Fes ${i} rematades`,pow:i=>`Fes servir el poder ${i} cops`,fire:i=>`Llan\xE7a ${i} boles de foc`,long:i=>`Aguanta un peloteig de ${i}`,three:i=>`Treu tres estrelles ${i} cops`,loco:()=>"Guanya un partit en Bogeria",hits:i=>`Fes ${i} cops`,winners:i=>`Guanya ${i} punts tu`,place:i=>`Xoca ${i} cops amb les sorpreses de la pista`},dance:{salto:"Salts",vaiven:"Vaiv\xE9",aleteo:"Aleteig",disco:"Disco",robot:"Robot",ondas:"Ones",peonza:"Baldufa",estrella:"Estrella"},danceT:"El balles cada cop que guanyes un punt",duo:["1 jugador","2 jugadors"],pn:["Jugador 1","Jugador 2"],p2:"Jugador 2",vsm:["Junts","L\u2019un contra l\u2019altre"],winner:i=>`Guanya ${i}!`,pad:"Comandament",duoK:["Moure\u2019s: W A S D. Cop F, globus G, poder H","Moure\u2019s: fletxes. Cop J, globus K, poder L"],gim:{ola:["V\xE9nen onades!","T\u2019arrosseguen si t\u2019enxampen"],seta:["Bolets trampol\xED","La bola i tu sortiu disparats"],bola:["Boles de neu","Aparta\u2019t de les fletxes vermelles"],pin:["Topalls de pinball","Desvien la bola i et donen poder"]},golden:"Punt d'or",serve:"Treu",skip:"Toca per saltar la repetici\xF3",replay:"Repetici\xF3",why:{time:"S\u2019ha acabat el temps!",goal:"Aconseguit!",boom:"Bum!",over:"Per sobre!",back:"Se la torna a endur!",double:"Punt!",net:"A la xarxa",out:"Fora",glass:"Directa al vidre"},smash:"Rematada!",perfect:"Perfecte!",game:"Joc",match:"Partit!",yours:"Teva!",long:i=>`Piloteig de ${i} cops`,tip:{move:["Ves al cercle del terra","Ves al cercle del terra"],hit:["Prem Cop abans que arribi: com m\xE9s aviat, m\xE9s fort","Prem J abans que arribi: com m\xE9s aviat, m\xE9s fort"],aim:["Apunta amb la palanca en colpejar","Apunta amb les fletxes en colpejar"],pow:["Poder ple: prem-lo","Poder ple: prem L"],serve:["Prem Cop per treure","Prem J per treure"],star:["L\u2019estrella omple el teu poder!","L\u2019estrella omple el teu poder!"],box:["Passa la bola per la bombolla per obrir-la","Passa la bola per la bombolla per obrir-la"]},keys:[["Fletxes o W A S D","Moure\u2019t i apuntar"],["J, espai o clic","Cop. Mant\xE9n per carregar; si va alta, remata"],["K o clic dret","Globus. Cap a la xarxa, deixada"],["L o maj\xFAscules","Poder, quan estigui ple"],["Comandament","A cop, B globus, X poder"]],keysT:[["Polze esquerre","Moure\u2019t i apuntar"],["Cop","Mant\xE9n per carregar; si va alta, remata"],["Globus","Per sobre; cap a la xarxa, deixada"],["Poder","Quan estigui ple"]],rules:"La bola ha de botar al camp rival abans de tocar el seu vidre. Si bota dues vegades, punt. Guanya qui s\u2019emporta dos jocs."}};var j=i=>document.getElementById(i),{clamp:cn,side:Ll}=ks,qa=matchMedia("(prefers-reduced-motion: reduce)").matches,Ii=matchMedia("(pointer: coarse)").matches,yu=rl.map(i=>i.id),Tl=["playa","selva","nieve","feria"],rp=["gorila","rana","zorro","panda"],Ja=Ua.map(i=>i.prize),qd=[...rp,...Ja],Kb=[.08,.36,.64,.95],Mu={salto:0,vaiven:50,aleteo:80,disco:120,robot:170,ondas:220,peonza:280,estrella:400},H={lang:/^ca/.test(navigator.language||"")?"ca":/^(es|gl|eu)/.test(navigator.language||"")?"es":"en",mute:!1,q:Ii?1:0,who:"zorro",mate:"panda",size:1,lev:0,place:"playa",open:0,game:0,st:[],coins:0,hats:[],hat:"",dances:[],dance:"salto",day:null,duo:0,vs:0,tips:{},games:0,wins:0,pala:"coco"};try{Object.assign(H,JSON.parse(localStorage.getItem("palazoo")||"{}"))}catch{}for(let[i,t]of[["q",4],["size",1],["lev",3],["game",1],["duo",1],["vs",1],["open",4],["coins",1e6]])H[i]=cn(H[i]|0,0,t);bl[H.lang]||(H.lang="es");Tl.includes(H.place)||(H.place="playa");(!H.tips||typeof H.tips!="object")&&(H.tips={});H.wins|=0;H.st=(Array.isArray(H.st)?H.st:[]).slice(0,Fa).map(i=>cn(i|0,0,3));H.hats=(Array.isArray(H.hats)?H.hats:[]).filter(i=>vl.some(t=>t.id===i));H.hats.includes(H.hat)||(H.hat="");H.dances=(Array.isArray(H.dances)?H.dances:[]).filter(i=>i in Mu);H.dances.includes("salto")||H.dances.unshift("salto");H.dances.includes(H.dance)||(H.dance="salto");H.day=pu(H.day);var bu=i=>H.wins>=(i.wins||0);bu(Hs(H.pala))||(H.pala="coco");H.pala=Hs(H.pala).id;var ri=()=>{try{localStorage.setItem("palazoo",JSON.stringify(H))}catch{}},ys=i=>rp.includes(i)||Ja.indexOf(i)>-1&&Ja.indexOf(i)<H.open,Eg=()=>!Ii||_l().length>0,Ur=()=>!!H.duo&&Eg();ys(H.who)||(H.who="zorro");(!ys(H.mate)||H.mate===H.who)&&(H.mate=rp.find(i=>i!==H.who));var Yd=/[?&]q=(\d)/.exec(location.search);Yd&&(H.q=Math.min(4,+Yd[1]));var nt=bl[H.lang],ee=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Pl=i=>yu.indexOf(i)/7*100+"%",Pu=i=>{let t=ee("i","face");return t.style.setProperty("--x",Pl(i)),t},pe,Ot,be="load",ai="adv",z=null,Il=[],$d=[],ke=[0],Ms=!1,Al=0,De={},Va=null,hn=[],Tn=0,Su=0,Ya=0,Zd=.3,mn=0,Rl=0,Ue=0,Li=!1,wu=0,tr=[],we=null,Ks=null,Eu=9,bs=[],Cu=[],_g=0;var Di=null,Ka=0,pi=null;var Nr=[],Wa=null,El=null,Jd=0,Kd="",Vd=0,js=0,jb=0,Tu=0,gn=0,gs=0,Js=null,xs=0,jd={},Dn=null,yg=0,Mg=0,Qd=class{constructor(t,e,n=Ed[t],s=""){this.pala=n,this.hat=s,this.sz=1,this.kind=t,this.team=e,this.A=X0(t,an[e],void 0,n),this.P=new eu(this.A),s&&og(this.A,s),pe.scene.add(this.A.root),this.blob=new Ht(new yn(1.5,1.5),Ot.blob),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=1,pe.scene.add(this.blob),this.st=new Me;for(let r=0;r<3;r++){let a=new Ht(Ot.sg,Ot.sm);a.scale.setScalar(.09),a.position.set(Math.cos(r*2.09)*.42,0,Math.sin(r*2.09)*.42),this.st.add(a)}this.st.visible=!1,pe.scene.add(this.st),this.yaw=e?0:Math.PI,this.dust=0,this.fl=0}draw(t,e){this.P.update(t,e);let n=this.A.mat.userData.u;this.blob.position.set(e.x,.027,e.z),this.blob.scale.setScalar(this.sz),this.blob.visible=!pe.lv.shadow,this.st.visible=e.stun>0,e.stun>0&&(this.st.position.set(e.x,e.y+this.top+.15,e.z),this.st.rotation.y=Tn*6),this.fl=Math.max(0,this.fl-t*3.2);let s=e.sup?.32+Math.sin(Tn*14)*.16:e.fast>0?.4:0,r=e.want?cn((e.ch||0)/.55,0,1):0;n.fl.value.w=Math.max(this.fl,s,r>=1?.3+Math.sin(Tn*26)*.12:r*.16),r>0&&!e.sup&&!(e.fast>0)?n.fl.value.set(1.1,.92,.35,n.fl.value.w):!e.sup&&!(e.fast>0)&&n.fl.value.set(1,1,1,n.fl.value.w),(e.sup||e.fast>0)&&n.fl.value.set(...new It(Na[this.kind]).toArray(),n.fl.value.w)}get top(){let t=this.A.mesh.geometry;return t.boundingBox||t.computeBoundingBox(),(t.boundingBox.max.y+(this.hat&&this.hat!=="gafas"?.18:0))*nu*this.sz}kill(){pe.scene.remove(this.A.root,this.blob,this.st),this.A.root.traverse(t=>{t.isSkinnedMesh?(t.skeleton.dispose(),t.material.dispose()):t.isMesh&&(t.parent.userData.shared||t.geometry.dispose(),t.material.dispose())}),this.blob.geometry.dispose()}};function Iu(i){let t=hn;hn=i.map(([e,n,s=Ed[e],r=""])=>{let a=t.findIndex(l=>l&&l.kind===e&&l.team===n&&l.pala===s&&l.hat===r);if(a<0)return new Qd(e,n,s,r);let o=t[a];return t[a]=null,o.sz=1,o});for(let e of t)e&&e.kill()}function Tg(i){pe.court&&pe.court.name===i||pe.setCourt(j0(i,{hi:!Ii,shadow:pe.lv.shadow||1024,crowd:Ii?420:800}))}function tp(i){let t=j("wipe");t.classList.remove("open"),setTimeout(()=>{i(),pe.render(0),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("open")))},qa?20:430)}var ja=i=>{be=i,document.body.dataset.mode=i},Qs=()=>{Ml(),te(620,.07,"triangle",.13,880)},Ag=i=>`<svg class="st${i?" y":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z"/></svg>`,bg='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff3b5c" d="M12 21C5 15.500 2 12 2 7.800A5.300 5.300 0 0 1 12 5.500a5.300 5.300 0 0 1 10 2.300C22 12 19 15.500 12 21z"/></svg>',Qb='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="9" fill="#fff"/><path d="M12 8v5l3.500 2M9.500 1.800h5" stroke="#ffd02e" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M12 8.300V13l3 1.800" stroke="#1a1b4b" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>',Wd={};function tS(i){if(Wd[i])return Wd[i];let t=120,e=pe.R,n=new ur,s=lg(i),r=new Rn(28,1,.1,30),a=new en(t,t,{samples:4}),o=new Uint8Array(t*t*4),l=e.getClearAlpha(),c=e.getClearColor(new It).clone();n.add(s,new vr("#ffffff","#b9c6ee",2.4));let h=new Fs("#fff6e0",2.4);h.position.set(3,5,6),n.add(h);let p=new ti().setFromObject(s),u=p.getCenter(new I),f=p.getSize(new I);r.position.set(u.x,u.y+1.4,u.z+Math.max(f.x,f.y*1.1)*2.35),r.lookAt(u),e.setRenderTarget(a),e.setClearColor(0,0),e.clear(),e.render(n,r),e.readRenderTargetPixels(a,0,0,t,t,o),e.setRenderTarget(null),e.setClearColor(c,l),a.dispose();let d=ee("canvas");d.width=d.height=t;let _=d.getContext("2d"),g=_.createImageData(t,t);for(let m=0;m<t*t;m++){let y=((t-1-Math.floor(m/t))*t+m%t)*4,M=o[y+3]||1;for(let v=0;v<3;v++)g.data[m*4+v]=255*Math.min(1,o[y+v]/M)**(1/2.2);g.data[m*4+3]=o[y+3]}return _.putImageData(g,0,0),Wd[i]=d.toDataURL()}var Rg=i=>i===0||H.st[i-1]>0,Cg=()=>{for(let i=0;i<Fa;i++)if(!H.st[i])return i;return Fa-1},eS=()=>H.st.reduce((i,t)=>i+(t||0),0);function ep(i){let t=i.mut&&nt.mut[i.mut],e=i.t==="boss"?`${nt.type.boss}: ${nt.names[i.foes[0]]}`:i.wheel?nt.type.wheel:i.solo?nt.type.solo:i.t==="points"&&t?t[0]:nt.type[i.t],n=nt.goal[i.t](i.t==="boss"?i.hp:i.to,i.time);return{t:e,g:n+(i.wheel?" "+nt.goal.wheel:t?` ${t[1]}.`:"")}}function Ga(i,t,e,n){j(i).replaceChildren(...t.map(([s,r])=>{let a=ee("button","",r);return a.setAttribute("aria-pressed",s===e),a.onclick=()=>{Qs(),n(s),ri(),vs()},a}))}function $a(){nt=bl[H.lang],document.documentElement.lang=H.lang,j("tag").textContent=nt.tag,j("hCup").textContent=nt.cup,j("mBack").textContent=nt.back,j("mP").textContent=nt.play,j("hQuick").textContent=nt.quick,j("hHow").textContent=j("oT").textContent=nt.how,j("hSnd").textContent=j("dS").textContent=H.mute?nt.soff:nt.son,j("hLang").textContent=nt.other,j("pBack").textContent=nt.back,j("dT").textContent=nt.pause,j("dC").textContent=nt.cont,j("oC").textContent=nt.back,j("dQ").textContent=nt.quit,j("oR").textContent=nt.rules,j("bPause").setAttribute("aria-label",nt.pause),j("rep").textContent=nt.replay,j("skip").textContent=nt.skip;for(let[t,e]of[["bH",nt.hit],["bL",nt.lob],["bP",nt.power]])j(t).querySelector("b").textContent=e;let i=(Ii?nt.keysT:nt.keys).flatMap(([t,e])=>[ee("dt","",t),ee("dd","",e)]);j("k1").replaceChildren(...i),j("k2").replaceChildren(...i.map(t=>t.cloneNode(!0)))}function vs(){let i=H.who,t=ol(i);j("faces").replaceChildren(...qd.map(f=>{let d=ee("button",ys(f)?"":"lk");return d.style.setProperty("--x",Pl(f)),d.setAttribute("aria-label",nt.names[f]+(ys(f)?"":". "+nt.lockC(nt.place[Tl[Ja.indexOf(f)]]))),d.setAttribute("aria-pressed",f===(Wa||i)),d.onclick=()=>{Qs(),Wa=f,ys(f)&&(H.who=f,H.mate===f&&(H.mate=qd.find(_=>_!==f&&ys(_))),ri()),vs(),hn[0]&&(hn[0].P.sqv+=3,hn[0].joy=1.1)},d}));let e=Wa||i,n=ol(e),s=ys(e);j("wN").textContent=nt.names[e],j("wP").textContent=nt.pow[e][0],j("wD").textContent=s?nt.pow[e][1]:nt.lockC(nt.place[Tl[Ja.indexOf(e)]]),j("stats").replaceChildren(...nt.st.map((f,d)=>{let _=ee("div"),g=ee("dd"),m=["","power","reach","control"][d]===Hs(H.pala).up?1:0;for(let y=0;y<6;y++)g.append(ee("i",y<n.st[d]?"y":y<n.st[d]+m?"y p":""));return g.setAttribute("aria-label",n.st[d]+m+"/6"),_.append(ee("dt","",f),g),_}));let r=ai==="adv",a=nt.tabs.slice(0,r?4:5);if(gs>=a.length&&(gs=0),Ga("tabs",a.map((f,d)=>[d,f]),gs,f=>{gs=f,Wa=El=Js=Va=null}),["tA","tP","tH","tB","tG"].forEach((f,d)=>{j(f).hidden=d!==gs}),j("pCo").textContent=H.coins,gs===3){let f=Va||H.dance,d=H.dances.includes(f),_=Mu[f];j("danB").replaceChildren(...Object.keys(Mu).map(m=>{let y=H.dances.includes(m),M=ee("button",y?"":"no");return M.append(ee("span","",nt.dance[m])),y||M.append(ee("span","coin",Mu[m])),M.setAttribute("aria-pressed",m===f),M.onclick=()=>{Qs(),Va=y?null:m,y&&(H.dance=m,ri()),vs()},M})),j("danT").querySelector("span").textContent=d?nt.danceT:nt.dance[f];let g=j("danT").querySelector("button");if(g.hidden=d,!d){let m=H.coins>=_;g.disabled=!m,g.textContent=m?nt.buy(_):nt.poor(_-H.coins),g.onclick=()=>{H.coins<_||(H.coins-=_,H.dances.push(f),H.dance=f,Va=null,ri(),ps([784,988,1175,1568],.08),vs())}}}j("sVs").hidden=!Ur(),Ga("sVs",nt.vsm.map((f,d)=>[d,f]),H.vs,f=>{H.vs=f}),Ga("sGame",nt.modes.map((f,d)=>[d,f]),H.game,f=>{H.game=f}),j("gameT").textContent=H.game?nt.goal.sets:nt.goal.loco,Ga("sSize",nt.size.map((f,d)=>[d,f]),H.size,f=>{H.size=f}),Ga("sLev",nt.lev.map((f,d)=>[d,f]),H.lev,f=>{H.lev=f}),Ga("sPlace",Tl.map(f=>[f,nt.place[f]]),H.place,f=>{H.place=f});let o=Js===null?H.hat:Js,l=vl.find(f=>f.id===o),c=!l||H.hats.includes(o);if(gs===2){j("hatsB").replaceChildren(...vl.map(d=>{let _=ee("button",H.hats.includes(d.id)?"":"no"),g=ee("img"),m=H.hats.includes(d.id);return g.src=tS(d.id),g.alt="",_.append(g,ee("span",m?"":"coin",m?nt.hats[d.id]:d.cost)),_.setAttribute("aria-label",nt.hats[d.id]+(m?"":`, ${d.cost}`)),_.setAttribute("aria-pressed",d.id===o),_.onclick=()=>{Qs(),m?(H.hat=H.hat===d.id&&Js===null?"":d.id,Js=null,ri()):Js=d.id,vs(),hn[0]&&(hn[0].P.sqv+=3,hn[0].joy=1.1)},_})),j("hatT").querySelector("span").textContent=l?nt.hats[o]:nt.noHat;let f=j("hatT").querySelector("button");if(f.hidden=c,!c){let d=H.coins>=l.cost;f.disabled=!d,f.textContent=d?nt.buy(l.cost):nt.poor(l.cost-H.coins),f.onclick=()=>{H.coins<l.cost||(H.coins-=l.cost,H.hats.push(o),H.hat=o,Js=null,ri(),ps([784,988,1175,1568],.08),vs(),hn[0]&&(hn[0].joy=1.6))}}}let h=Ur(),p=r||H.size===1||h;j("sSize").hidden=h&&!H.vs,j("sLev").hidden=h&&!!H.vs&&H.size===0,j("mate").hidden=!p,j("mate").querySelector(".face").style.setProperty("--x",Pl(H.mate)),j("mate").querySelector("span").textContent=`${h?nt.p2:nt.mate}: ${nt.names[H.mate]}`,j("pGo").textContent=r?nt.ready:nt.play,j("pGo").disabled=!s,j("pGo").style.opacity=s?1:.45,be==="pick"&&Iu([[e,0,El||H.pala,o]]);let u=Hs(El||H.pala);j("palas").replaceChildren(...Tr.map(f=>{let d=ee("button",bu(f)?"":"lk"),_=ee("img");return _.src=Cd(f.id),_.alt="",d.append(_),d.setAttribute("aria-label",nt.palas[f.id]+", "+nt.shape[f.f]),d.setAttribute("aria-pressed",f===u),d.onclick=()=>{Qs(),El=f.id,bu(f)&&(H.pala=f.id,ri()),vs()},d})),j("palaT").textContent=bu(u)?`${nt.palas[u.id]}: ${nt.shape[u.f]}`:`${nt.palas[u.id]}: ${nt.lockP(u.wins-H.wins)}`}function ap(){H.day=pu(H.day);let i=du(H.day.d),t=i.filter((e,n)=>H.day.n[n]>=Ys[e]).length;j("hDay").textContent=`${nt.day} ${t}/3`,j("hDay").classList.toggle("ok",t===3)}var Pg=i=>{let t=ee("div",i.done?"dr ok":"dr"),e=ee("b"),n=ee("i");return n.style.width=Math.max(i.n?6:0,i.n/i.goal*100)+"%",e.append(n),t.append(ee("span","",nt.reto[i.id](i.goal)),ee("em","",i.done?"\u2713":`${i.n}/${i.goal}`),e),t};function nS(){ap(),j("yT").textContent=nt.day,j("yL").replaceChildren(...du(H.day.d).map((i,t)=>Pg({id:i,n:H.day.n[t],goal:Ys[i],done:H.day.n[t]>=Ys[i]}))),j("yR").textContent=H.day.run?nt.run(H.day.run):nt.dayT,j("yC").textContent=nt.back,j("dDay").hidden=!1,j("yC").focus()}function Au(){let i=j("hDuo");i.hidden=!Eg(),i.textContent=nt.duo[Ur()?1:0],i.setAttribute("aria-pressed",Ur())}function Lr(){ja("home"),ap(),Au(),z=null,we=null,Li=!1,pi=null,Ot.hide(),Ba(),$a(),j("hud").classList.remove("re"),j("ink").classList.remove("on"),Iu(["zorro","gorila","rana","panda"].map((t,e)=>t===H.who?[t,e%2,H.pala,H.hat]:[t,e%2])),Di=null,pe.court.near(0),pe.court.led("PALAZOO"),ms("menu")}function np(i){ai=i,Wa=El=Js=Va=null,gs=i==="quick"&&(H.games||Ur())?4:0,ja("pick"),Ot.hide(),vs(),Di=null,ms("menu")}function Xa(i){ai="adv",z=null,we=null,Li=!1,pi=null,Dn=null,Ot.hide(),Ba(),$a(),j("hud").classList.remove("re"),j("ink").classList.remove("on"),i||(gn=Cg()),ja("map"),ms("menu"),Ig(!0)}var iS={playa:"linear-gradient(#18b6f2,#ffd98a)",selva:"linear-gradient(#1d9a52,#8fd14f)",nieve:"linear-gradient(#5aa9f5,#e6f4ff)",feria:"linear-gradient(#3b1f9e,#c0379a)"};function Ig(i){let t=Cg();j("mCo").textContent=H.coins,j("mS").textContent=`${eS()}/${Fa*3}`,j("worlds").replaceChildren(...Ua.map((s,r)=>{let a=ee("div","w"),o=ee("div"),l=ee("h3","",nt.place[s.place]);return a.style.setProperty("--g",iS[s.place]),s.lv.forEach((c,h)=>{let p=r*fs+h,u=ee("button",(H.st[p]?"ok":"")+(p===t&&!H.st[p]?" nx":"")),f=ee("small");u.disabled=!Rg(p),c.t==="boss"?u.append(Pu(c.foes[0])):u.append(ee("span","",p+1)),f.innerHTML=[1,2,3].map(d=>Ag(H.st[p]>=d)).join(""),u.append(f),u.setAttribute("aria-label",`${nt.level(p+1)}. ${ep(c).t}`),u.setAttribute("aria-pressed",p===gn),u.onclick=()=>{Qs(),gn=p,Ig()},o.append(u)}),a.append(l,o),a}));let e=Od(gn),n=ep(e);if(j("mT").textContent=`${gn+1}. ${n.t}`,j("mG").textContent=n.g,j("mC").querySelector(".face").style.setProperty("--x",Pl(H.who)),j("mC").querySelector("span").textContent=nt.change,i){let s=j("worlds").querySelector("[aria-pressed=true]");s&&s.scrollIntoView({block:"center"})}}function Za(){let i=ai==="adv",t=i?Od(gn):null,e=!i&&H.game===0,n=i?t.place:H.place,s=Ur(),r=s&&!i&&!!H.vs,a=i?Math.min(.95,t.sk*.8**Math.min(5,Math.max(0,(jd[gn]|0)-1))*(1+.1*Al)+.04*Al):r?.5:Kb[H.lev],o;if(i)o=ng(s?{...t,solo:0}:t,H.who,H.mate,yu);else{let u=H.size===1||s&&!r?2:1,f=yu.filter(_=>_!==H.who&&_!==H.mate).sort(()=>Math.random()-.5),d=r?u===2?[H.who,f[0],H.mate,f[1]]:[H.who,H.mate]:[H.who,...u===2?[H.mate]:[],...yu.filter(_=>_!==H.who&&_!==H.mate).sort(()=>Math.random()-.5).slice(0,u)];o=e?ig(d,n):{cast:d}}let l=o.cast,c=o.home||l.length/2,h=l.slice(c),p=c===1&&h.length===1;xs=0,De={},Dn=null,Ms=r,ke=s?[0,r?c:1]:[0],document.body.classList.toggle("two",s),j("cnt").className="",j("cnt").textContent="",Ba(),document.activeElement&&document.activeElement.blur(),tp(()=>{if(Tg(n),Ot.hide(),z=new al({...o,mod:r?"":Hs(H.pala).up}),r&&(z.men[c].vip=1),z.men.forEach(f=>{f.team&&(f.speed*=.84+.16*Math.min(1,a*1.4))}),!r)for(let f of ke){let d=z.men[f],_=1-Math.min(1,a*1.25);d.speed*=1+_*(c===1?.2:.08),d.reach+=_*(c===1?.3:.12),p&&(z.men[1].speed*=1-_*.16)}Il=z.men.map(f=>ke.includes(f.id)?null:new Ta(f.id,f.team||r?a:Math.min(1,Math.max(i?.42:0,a+.16)))),$d=ke.map(f=>new Ta(f,.72)),Iu(z.men.map(f=>f.id?[f.kind,f.team,void 0,f.boss?"corona":""]:[f.kind,0,H.pala,H.hat])),Nr=z.men.map(()=>0),z.sk=r?.5:a,ja("vs"),Ka=0;let u=(f,d)=>j(f).replaceChildren(...d.map(_=>{let g=ee("div");return g.append(Pu(_),ee("span","",nt.names[_])),g}));u("vA",l.slice(0,c)),u("vB",h),j("vB").classList.toggle("bs",z.rule.type==="boss");{let f=i?ep(t):{t:e?nt.quick:nt.modes[1],g:e?nt.goal.loco:nt.goal.sets};j("vR").textContent=i?`${nt.place[n]}. ${nt.level(gn+1)}`:nt.place[n]+(r?"":`. ${nt.lev[H.lev]}`),j("vT").textContent=f.t,j("vG").textContent=f.g,j("vK").hidden=!s,s&&j("vK").replaceChildren(...[0,1].map(d=>{let _=ee("div"),g=_l().length;return _.style.setProperty("--c",["#ffd02e","#5fe3ff"][d]),_.append(ee("b","",nt.pn[d]),ee("span","",g>1||g&&d?nt.pad:nt.duoK[d])),_}))}Su=0,Ya=0,tr=[],we=null,Ks=null,Eu=9,bs=[],Cu=[],Di=null,pi=null,Ue=0,Kd="",sS(),ms("play",{playa:0,selva:-3,nieve:2,feria:-5}[n]),pe.court.near(.3),j("say").className="",j("tip").hidden=!0})}function sS(){let i=z.rule.type,t=z.many,e=[0,1].map(s=>{let r=ee("div");if(r.style.setProperty("--c",an[s]),t&&s){let a=ee("span","ck");a.innerHTML=Qb,r.append(a)}else for(let a of z.men.filter(o=>o.team===s)){let o=ee("span","en");o.append(Pu(a.kind)),o.id="en"+a.id,r.append(o)}return i==="sets"&&r.append(ee("b","","0")),r.append(ee("u",i==="sets"||i==="points"?"":"w","")),(i==="sets"||i==="points")&&r.append(ee("span","sv")),r}),n=ee("div","","");n.id="mut",n.hidden=!0,j("sc").replaceChildren(...e,n),j("bP").querySelector("b").textContent=nt.power,Dr.k=""}var Sg=i=>i>4?bg+" "+i:bg.repeat(Math.max(0,i))||"0";function Dr(){let i=z.rule.type,t=z.men[z.serverId].team,e=Math.ceil(z.clock),n=[z.games,z.pts,t,z.phase==="serve",z.hp,z.count,e,z.mut,z.x2].join();if(n!==Dr.k){Dr.k=n,[0,1].forEach(a=>{let o=j("sc").children[a],l=o.querySelector("u"),c=o.querySelector(".sv");i==="sets"&&(o.querySelector("b").textContent=z.games[a]),c&&(c.className=t===a?"sv s":"sv"),i==="sets"||i==="points"?l.textContent=z.label(a):i==="boss"?l.innerHTML=Sg(z.hp[a]):a?i==="rally"?l.innerHTML=Sg(z.hp[0]):(l.textContent=e,o.classList.toggle("low",e<=10)):l.textContent=`${Math.min(z.count,z.goal)}/${z.goal}`});let s=[z.mut&&nt.mut[z.mut][0],z.x2>1&&"x2"].filter(Boolean).join(" + "),r=j("mut");r.textContent=s,r.hidden=!s||!!Dn}z.many&&e!==Mg&&(Mg=e,e<=10&&e>0&&te(e<=3?1175:880,.07,"square",.06));for(let s of z.men){let r=j("en"+s.id),a=Math.round(s.energy);r&&r.v!==a&&(r.v=a,r.style.setProperty("--e",a),r.classList.toggle("full",a>=100),s.id||(j("bP").style.setProperty("--e",a),j("bP").classList.toggle("full",a>=100)))}}function _s(i,t="",e=1.2,n="#fff"){let s=j("say");j("sB").textContent=i,j("sS").textContent=t,j("sS").hidden=!t,s.style.setProperty("--c",n),s.className="",s.offsetWidth,s.className="on",wu=e}var gu=new I;function Ir(i,t,e){if(gu.set(...t).project(pe.cam),gu.z>1)return;let n=ee("span","fly",i),s=cn((gu.x*.5+.5)*pe.W,80,pe.W-80),r=(.5-gu.y*.5)*pe.H;n.style.color=e,n.style.transform=`translate(calc(${s}px - 50%),${r}px)`,j("flys").append(n),setTimeout(()=>n.remove(),1e3)}function ip(i){let t=j("cut");t.className="",t.offsetWidth,t.style.setProperty("--c",an[i.team]),t.querySelector(".face").style.setProperty("--x",Pl(i.kind)),t.querySelector("span").textContent=`\xA1${nt.pow[i.kind][0]}!`.replace("\xA1",H.lang==="es"?"\xA1":""),t.className=i.id?"on min":"on",clearTimeout(ip.t),ip.t=setTimeout(()=>{t.className=""},i.id?1250:950)}function Lg(){let i=Ms,t=i||z.win===0,e=ai==="adv",n=z.rule.type,s=n==="boss",r=e&&t&&s,a=Math.floor(gn/fs),o=e?z.stars:0,l=[],c=xs+(t?15:5);H.games++,e&&(jd[gn]=t?0:(jd[gn]|0)+1,Al=t?o===3?Math.min(5,Al+1):Math.max(0,Al-1):0),t&&(De.win=1,o===3&&(De.three=1),!e&&H.game===0&&(De.loco=1)),De.long=z.longest,H.day=pu(H.day);let h=pg(H.day,De);if(c+=h.coins,h.all&&l.push(nt.dayAll),e&&t){let m=H.st[gn]||0;c+=Math.max(0,o-m)*15;for(let y=0;y<=gn;y++)H.st[y]=H.st[y]||0;H.st[gn]=Math.max(m,o),s&&(c+=m?0:60,a>=H.open&&(H.open=a+1,l.push(nt.unlock(nt.names[Ja[a]]))))}if(t){H.wins++;let m=Tr.find(y=>y.wins===H.wins);m&&(l.push(nt.newP(nt.palas[m.id])),H.pala=m.id)}H.coins+=c,e&&t&&!l.length&&o<3&&l.push(nt.best3),ri(),pi={win:t,last:r,t:0},ja("end"),j("eT").textContent=i?nt.winner(nt.pn[z.win]):r?nt.bossWin:t?nt.win:nt.lose,j("eT").classList.toggle("lg",j("eT").textContent.length>12),j("eT").style.color=t?"#ffd02e":"#fff",j("eS").textContent=n==="sets"?`${z.games[0]} \u2013 ${z.games[1]}`:n==="points"?`${z.pts[0]} \u2013 ${z.pts[1]}`:s?"":`${Math.min(z.count,z.goal)}/${z.goal}`,j("eS").hidden=s,j("eK").hidden=!e||!t,j("eK").innerHTML=[1,2,3].map(m=>Ag(o>=m)).join(""),[...j("eK").children].forEach((m,y)=>{m.style.animationDelay=.35+y*.28+"s",y<o&&te(784*[1,1.26,1.5][y],.25,"triangle",.16,0,.4+y*.28)}),j("eM2").textContent=nt.gain(c),j("eI").textContent=l.join(". "),j("eI").hidden=!l.length;let p=j("eB");p.hidden=e,p.replaceChildren();let u=ee("tr");nt.cols.forEach(m=>u.append(ee("th","",m))),p.append(u);for(let m of z.men){let y=ee("tr"),M=ee("td");y.style.setProperty("--c",an[m.team]),M.append(Pu(m.kind),ee("span","",ke.includes(m.id)?ke.length>1?nt.pn[ke.indexOf(m.id)]:nt.you:nt.names[m.kind])),y.append(M,...[m.stats.win,m.stats.smash,m.stats.pow].map(v=>ee("td","",v))),p.append(y)}j("eL").textContent=`${nt.best}: ${z.longest}`,j("eL").hidden=e;let f=h.moved.sort((m,y)=>y.done-m.done||y.n/y.goal-m.n/m.goal).slice(0,2);j("eD").hidden=!f.length,j("eD").replaceChildren(...f.map(Pg));{let m=Tr.find(M=>M.wins>H.wins),y=m?Math.max(0,...Tr.filter(M=>(M.wins||0)<=H.wins).map(M=>M.wins||0)):0;j("eP").hidden=!m||f.length>1,m&&(j("eP").querySelector("img").src=Cd(m.id),j("eP").querySelector("span").textContent=`${nt.palas[m.id]}: ${nt.lockP(m.wins-H.wins)}`,j("eP").querySelector("i").style.width=Math.max(6,(H.wins-y)/(m.wins-y)*100)+"%")}j("eM").textContent=e?nt.map:nt.menu;let d=e&&t&&gn<Fa-1;j("eG").textContent=d?nt.nextLv:nt.again,j("eG").onclick=()=>{Qs(),d&&gn++,Za()};let _=i?z.win:t?0:1,g=z.men.filter(m=>m.team===_).map(m=>m.id?[m.kind,_,void 0,m.boss?"corona":""]:[m.kind,_,H.pala,H.hat]);Iu(g),Ot.hide(),Ot.cup.visible=r,pe.court.near(0),ms(null),Pr.rush=1,Dn=null,pi.dance=t&&H.dance!=="salto"?H.dance:"",ps(t?[523,659,784,1047,0,784,1047]:[440,415,392,330],t?.13:.22),t&&Ot.conf.burst([0,4,3],[...an,"#ffffff","#22a7ff"],260,13),setTimeout(()=>{be==="end"&&ms("menu")},2600),Di=null,Ue=t?2:.5,j("ink").classList.remove("on"),j("say").className="",j("tip").hidden=!0}function rS(){let i=z.events.some(t=>t.type==="mut");for(let t of z.events){let e=t.id>=0?z.men[t.id]:null,n=e&&hn[e.id],s=t.p,r=ke.includes(t.id);if(t.type==="hit"){let a=/smash|kick/.test(t.kind),o=e.team?.75:1;if(Hd(cn(t.v/26,0,1),o),a?(Pe(.25,.25,500,"bandpass",120),Ue=Math.max(Ue,.8),js=1,qa||(Ya=.1,Zd=.12,mn=Math.max(mn,.32)),Ot.stars(s,16,an[e.team],7),Ir(nt.smash,[e.x,2.5+e.y,e.z],an[e.team])):Ot.stars(s,t.perfect?10:4,an[e.team],4),t.kind==="dive"&&Ot.puff([e.x,0,e.z],9,{v:3}),t.perfect&&r&&(xs++,De.perfect=(De.perfect|0)+1),r&&(De.hits=(De.hits|0)+1,a&&(De.smash=(De.smash|0)+1)),t.perfect&&r&&!a&&t.pow!=="fuego"&&(Ir(e.combo>1?nt.combo(e.combo):nt.perfect,[e.x,2.5,e.z],"#ffd02e"),te(1320,.12,"triangle",.12),te(1760,.18,"triangle",.1,0,.06)),t.pow&&(n.fl=1,Ot.shock.fire(s,Na[t.pow],!1),Pe(.4,.3,300,"lowpass",80)),e.team===0&&e.id&&(H.tips.m=1),r&&(t.kind==="serve"?H.tips.serve=1:H.tips.hit=(H.tips.hit|0)+1),z.rally>=5){let l=j("cnt");l.textContent=z.rally,l.style.color=z.rally>=16?"#ff6a9c":z.rally>=10?"#ffd02e":"#fff",l.className="",l.offsetWidth,l.className="on",te(440*2**(Math.min(z.rally,24)/12),.07,"sine",.045)}if((z.rally===12||z.rally===20)&&(Ue=Math.max(Ue,1.1)),r&&(Tu=0,navigator.vibrate&&Ii))try{navigator.vibrate(a?30:t.perfect?18:8)}catch{}}else if(t.type==="power")ip(e),Nr[e.id]=.8,qa||(Ya=r?ke.length>1?.3:.85:.22,Zd=r?.05:.25),r&&(H.tips.pow=1,De.pow=(De.pow|0)+1),Ue=Math.max(Ue,1),te(180,.5,"sawtooth",.09,880),te(270,.5,"square",.04,1320),Ot.shock.fire([e.x,1,e.z],Na[e.kind],!1),e.kind==="elefante"&&(Pe(2.6,.4,500,"bandpass",900),te(330,.5,"sawtooth",.1,620,.2)),e.kind==="pinguino"&&[1568,2093,2637].forEach((a,o)=>te(a,.4,"sine",.07,0,.2+o*.07)),e.kind==="pulpo"&&(Pe(.4,.4,260,"lowpass",90,.2),e.team&&!Ms&&(j("ink").classList.add("on"),setTimeout(()=>j("ink").classList.remove("on"),1500)));else if(t.type==="mut")i&&be==="play"&&(Dn={t:.85,n:0,i:0},j("mut").hidden=!0,_s(nt.mut[t.k][0],nt.wheel,9));else if(t.type==="fire")Ir(nt.fire,[e.x,2.7,e.z],"#ff8a1f"),Ot.shock.fire([e.x,1.2,e.z],"#ff6a1f",!1),Pe(.5,.35,700,"bandpass",150),te(220,.4,"sawtooth",.1,900),Ue=Math.max(Ue,1.2),js=1,xs+=2,De.fire=(De.fire|0)+1;else if(t.type==="item"){let a=uu[t.k];Ot.stars(s,26,a,8),ps(t.k==="bomb"?[392,330,392,330]:t.k==="small"?[784,659,523,392]:[523,659,784,1047],.06,"triangle",.15),Ir(nt.item[t.k],[s[0],s[1]+.4,0],an[t.team]),Ue=Math.max(Ue,1),r&&(xs++,De.item=(De.item|0)+1,H.tips.box=1),t.k==="big"&&te(120,.6,"sawtooth",.12,320),t.k==="small"&&te(900,.5,"sine",.14,260)}else if(t.type==="wave")Pe(3.2,.32,260,"lowpass",1500,.3),Pe(2.6,.1,2600,"bandpass",900,1);else if(t.type==="splash")Pe(.3,.22,1500,"bandpass",500),Ot.puff([e.x,.4,e.z],10,{v:3,up:3,s:.4,c:[.75,1.05,1.2],a:.8}),r&&(De.place=(De.place|0)+1);else if(t.type==="roll")Pe(1.6,.2,110,"lowpass",190,.7),te(70,.35,"sine",.2,90),te(988,.09,"square",.05),te(988,.09,"square",.05,0,.16);else if(t.type==="crash"){if(Pe(.35,.4,900,"lowpass",160),te(180,.3,"sine",.3,60),Ot.puff(s,26,{v:5,up:4,s:.6,a:.95}),mn=Math.max(mn,.3),r&&(De.place=(De.place|0)+1,navigator.vibrate&&Ii))try{navigator.vibrate(50)}catch{}}else if(t.type==="boing")te(170,.32,"sine",.32,620),te(260,.22,"triangle",.12,900,.03),Ot.stars(s,8,"#ff5f6f",3.5),n?n.P.sqv+=4:Ue=Math.max(Ue,.5),(r||z.last>=0&&ke.includes(z.lastId))&&(De.place=(De.place|0)+1);else if(t.type==="ping")[1047,1568,2093].forEach((a,o)=>te(a,.28,"triangle",.16,0,o*.05)),te(2637,.5,"sine",.07,0,.1),Ot.stars(s,22,"#ffd21f",8),Ot.shock.fire(s,"#ffd21f",!1),Ue=Math.max(Ue,.9),js=Math.max(js,.6),r&&(xs++,De.place=(De.place|0)+1);else if(t.type==="back")Pe(.1,.08,900);else if(t.type==="atk")n.fl=1,n.P.sqv+=3,Nr[e.id]=.6,mn=Math.max(mn,.5),te(95,.7,"sawtooth",.22,50),Pe(.5,.25,200,"lowpass",70);else if(t.type==="boom"){if(Ot.boom(s),mn=Math.max(mn,1.2),Rl=Math.max(Rl,.5),te(80,.9,"sine",.8,26),Pe(.9,.7,400,"lowpass",50),Ue=1.6,navigator.vibrate&&Ii)try{navigator.vibrate(90)}catch{}}else if(t.type==="coco")te(140,.16,"sine",.3,55),Pe(.1,.2,400),Ot.puff(s,10,{v:3.4,s:.5}),mn=Math.max(mn,.22);else if(t.type==="bonk"){if(te(260,.2,"square",.1,120),Ot.stars([e.x,2,e.z],8,"#ffd21f",4),r&&navigator.vibrate&&Ii)try{navigator.vibrate(40)}catch{}}else if(t.type==="slip")te(1100,.35,"sine",.16,300),Pe(.2,.12,700),Ot.puff([e.x,0,e.z],8,{v:3});else if(t.type==="coin")te(988,.08,"square",.06),te(1319,.22,"square",.06,0,.07),Ot.stars(s,10,"#ffd21f",4),Ir(`${z.count}/${z.goal}`,s,"#ffd02e"),xs++;else if(t.type==="popped")Pe(.08,.5,1500,"bandpass",500),te(520,.1,"square",.08,1200),Ot.pop(s,["#ff3b7d","#22a7ff","#ffd02e","#23c98a","#ff8a1f"][t.c]),Ir(`${z.count}/${z.goal}`,s,"#fff"),Ue=Math.max(Ue,.8);else if(t.type==="starOn")[1175,1568,1976].forEach((a,o)=>te(a,.16,"sine",.06,0,o*.06)),(z.star&&z.star.k!=="star"?!H.tips.box:!H.tips.star)&&(Jd=4);else if(t.type==="star")r&&(xs++,De.item=(De.item|0)+1),Ot.stars(s,26,"#ffd21f",8),ps([1047,1319,1568,2093],.06,"triangle",.15),Ir(nt.star,[s[0],s[1]+.4,0],an[t.team]),Ue=Math.max(Ue,.9),r&&(H.tips.star=1);else if(t.type==="ready")r&&(ps([784,988,1319],.07),n.fl=.55);else if(t.type==="tongue")Ot.tongue([e.x,e.y+1.6,e.z-.35*Ll(e.team)],s),te(300,.2,"sine",.25,1500),Pe(.12,.2,1400);else if(t.type==="quake")mn=Math.max(mn,1),Ot.shock.fire([s[0],.1,s[2]],"#ff6a1f",!1),Ot.puff(s,26,{v:6,up:3,s:.7,a:.8}),Ot.stars(s,14,"#ff6a1f",7),te(70,.7,"sine",.7,28),Pe(.7,.5,160,"lowpass",50),Ue=1.3;else if(t.type==="jump")Pe(.12,.07,700,"bandpass",1500);else if(t.type==="land")Ot.puff([e.x,0,e.z],6,{v:2});else if(t.type==="dive")Pe(.25,.14,500,"bandpass",220),Ot.puff([e.x,0,e.z],6);else if(t.type==="bounce"){let a=cn(t.v/9,.15,1);te(190,.09,"sine",.3*a,80),Pe(.035,.13*a,850),Ot.puff(s,4,{v:1.2,s:.28}),z.ball.big&&(mn=Math.max(mn,.35),te(80,.3,"sine",.5,40),Ot.puff(s,12,{v:4,s:.6}))}else if(t.type==="wall")vg(cn(t.v/16,.2,1)),pe.court.glassHit(s),Ot.stars(s,4,"#ffffff",2.5);else if(t.type==="net")Pe(.16,.2,380),Ot.puff(s,4,{v:1});else if(t.type==="cord")te(240,.14,"triangle",.2,160),Pe(.08,.15,700);else if(t.type==="over")Pe(.5,.15,900,"bandpass",300);else if(t.type==="point"){j("cnt").className="";let a=Ms||t.team===0,o=an[t.team],l=z.rule.type==="boss",c=t.id<0?nt.why[t.why]:t.end?l&&a?nt.bossWin:nt.match:t.game?nt.game:t.why==="double"&&t.team===0&&t.by===0&&!Ms?nt.yours:nt.why[t.why];if(l&&a){let u=hn[z.men.findIndex(f=>f.boss)];u.fl=1.4,u.P.sqv-=3,mn=Math.max(mn,.6)}a&&ke.includes(t.id)&&z.men[t.id].team===t.team&&(xs+=2,De.winners=(De.winners|0)+1),_s(c,l&&!t.end?`${a?nt.names[z.men.find(u=>u.boss).kind]:nt.you} -${t.val}`:t.val>1&&!t.end?nt.item.x2:t.rally>=12?nt.long(t.rally):"",z.many?.9:1.5,o),Ue=Math.max(Ue,a?1.6:.8,t.rally/12),pe.court.led(a?"\xA1PALAZO!":"PALAZOO",o,[a?"#1a1b4b":"#ffffff"]),ps(a?t.game?[523,659,784,1047]:[659,784,1047]:[392,330],.09,"triangle",.14),a&&Ot.conf.burst([0,3.4,-1],[...an,"#ffffff"],t.game?160:60,9);let h=z.men[z.lastId];h&&h.team===t.team&&(t.why==="over"||t.why==="back"||/smash|kick|super|dive/.test((h.swing||{}).kind)||t.rally>=14)&&(t.end||z.rule.type==="sets"&&Eu>=2)&&!qa&&tr.length>60?(Ks={at:tr.length-1,team:t.team,id:h.id,hit:Math.round((z.t-z.hitAt)*60),wait:.75},Eu=0):Eu++}else if(t.type==="setup"){tr=[],pe.court.led("PALAZOO"),bs=[],Cu=[];let a=z.men[z.serverId],o=`${nt.serve}: ${ke.includes(a.id)?ke.length>1?nt.pn[ke.indexOf(a.id)]:nt.you:nt.names[a.kind]}`,l=z.rule.type;i||!/sets|points/.test(l)||(l==="points"?z.played&&_s(`${z.pts[0]} \u2013 ${z.pts[1]}`,o,.9):z.golden?_s(nt.golden,o,1.4,"#ffd02e"):z.pts[0]+z.pts[1]?_s(`${z.label(0)} \u2013 ${z.label(1)}`,o,1):_s(`${nt.game} ${z.games[0]} \u2013 ${z.games[1]}`,o,1.2))}else t.type==="end"&&Lg()}z.events.length=0}function aS(i,t){let e=z.men[ke[t]],n=Ll(e.team),s=z.men.find(u=>u.team===e.team&&u!==e),r=s&&ke.includes(s.id);r&&(e.home=e.x>s.x||e.x===s.x&&e.id<s.id?1:-1);let a=bs[t];if(z.path!==Cu[t]&&(Cu[t]=z.path,a=null),z.phase==="play"&&z.last===1-e.team&&z.path){let u=z.t-z.hitAt-z.pathT;if(u>.1&&(!a||u>a.t+.05||!a.mine&&u>(a.next||0))){a=$d[t].choose(z,e,s);let f=bs[1-t];!a&&r&&t&&!(f&&f.mine)&&(a=$d[t].choose(z,e,null)),a=a||{mine:!1,t:u+.2,next:u+.15}}}else a=null;if(bs[t]=a,i.ax=i.mx,i.az=i.mz,z.size===1&&z.sk<.7&&z.phase==="play"&&z.last===e.team&&!i.mx&&!i.mz){let u=-e.x,f=7.4*n-e.z,d=Math.hypot(u,f);return d>.5&&(i.mx=u/d*.75,i.mz=f/d*.75),i}if(!a||!a.mine||e.stun>0)return i;let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l),h=Math.hypot(i.mx,i.mz),p=z.sk<.4?.62:z.sk<.7?.45:.3;if(h>.3&&c>.15)(o*i.mx+l*i.mz)/c/h>.35&&(i.mx+=(o/c*h-i.mx)*p,i.mz+=(l/c*h-i.mz)*p);else if(h<=.3&&c>.12&&c<(z.sk<.4?3:1.4)){let u=Math.min(1,c/.5)*(z.sk<.4?.85:.6);i.mx=o/c*u,i.mz=l/c*u}if(e.want&&c<1.3&&c>.1){let u=Math.min(1,c/.4);i.mx=o/c*u,i.mz=l/c*u}return i}function oS(i){let t=z.phase==="play"&&!i,e=z.t-z.hitAt-z.pathT;Ot.p.forEach((s,r)=>{if(r>=ke.length){s.spot.visible=s.aim.visible=s.arrow.visible=!1;return}let a=z.men[ke[r]],o=bs[r],l=Ll(a.team),c=s.u,h=t&&o&&o.mine;c.a.value+=((h?1:0)-c.a.value)*.3,s.spot.visible=c.a.value>.02,h&&(s.spot.position.x=o.x,s.spot.position.z=o.z,c.k.value=cn((o.t-e)/1.1,0,1),c.st.value=o.smash?1:0,c.c.value.set(o.smash?"#ff3b7d":s.c));let p=!i&&a.want&&(z.phase==="play"||z.phase==="serve"&&z.serverId===a.id);if(s.aim.visible=!!p,p){let u=cn(a.charge/.55,0,1),f=z.phase==="serve",d=Math.sign(z.boxX);s.aim.position.x=f?d*cn(3+a.ax*d*2.1,.8,5.2):(a.ax||0)*6.6*.85,s.aim.position.z=-l*(f?5.6+u*1.5:a.want==="lob"?a.az*l<-.45?2.3:10.6:9.2+u*1.6),s.au.a.value=.9,s.au.c.value.set(u>=1?"#ffd02e":"#ffffff"),s.aim.scale.setScalar(.95-u*.3)}s.arrow.visible=!i&&z.phase!=="end",s.arrow.position.set(a.x,a.y+hn[a.id].top+.42+Math.sin(Tn*5)*.07,a.z)});let n=t&&z.path&&z.path.land&&z.bounces===0&&!z.ball.hid&&z.path.land.t>e;Ot.land.visible=!!n,n&&(Ot.land.position.x=z.path.land.p[0],Ot.land.position.z=z.path.land.p[2],Ot.lu.a.value=.85,Ot.lu.c.value.set(z.last?"#ff3b7d":"#ffffff"))}function lS(i){if(ke.length>1){j("tip").hidden=!0;return}let t=z.men[0],e=H.tips,n=bs[0],s="";z.phase==="serve"&&z.serverId===0&&!e.serve&&z.phaseT>.4?s="serve":z.phase==="play"&&n&&n.mine&&(e.hit|0)<6?s=Math.hypot(n.x-t.x,n.z-t.z)>1.2?"move":"hit":z.phase==="play"&&t.energy>=100&&!e.pow?s="pow":z.star&&Jd>0?(Jd-=i,s=z.star.k==="star"?"star":"box"):z.phase==="play"&&(e.hit|0)>=6&&(e.hit|0)<10&&n&&n.mine&&(s="aim"),Vd-=i,s!==Kd&&(s||Vd<0)&&(Kd=s,Vd=.9,j("tip").hidden=!s,s&&(j("tip").textContent=nt.tip[s][Ii?0:1]))}var wg=()=>({q:{p:z.ball.p.slice(),v:z.ball.v.slice(),big:z.ball.big,hid:z.ball.hid,pow:z.ball.pow,team:z.ball.team,held:z.ball.held,out:z.ball.out},m:z.men.map((i,t)=>({x:i.x,y:i.y,z:i.z,vx:i.vx,vz:i.vz,want:i.want,ch:i.charge,hitT:i.hitT,swing:i.swing,dive:i.dive,stun:i.stun,mood:z.phase==="point"?i.mood:0,sup:i.sup,fast:i.fast,cast:Nr[t],sz:i.sz,slip:i.slip})),haz:z.haz.length?z.haz.map(i=>({...i})):[],coins:z.coins.map(i=>({...i})),tgts:z.tgts.map(i=>({...i})),gz:z.gz.map(i=>({...i})),wave:z.wave&&{d:z.wave.d,x:z.wave.x,t:z.wave.t},fuse:z.fuse,heat:z.phase==="play"?z.heat:0,mut:z.mut,fx:z.fx.length?z.fx.map(i=>({...i})):[],star:z.star&&{...z.star}}),cS=(i,t,e)=>{let n=(r,a)=>r+(a-r)*e,s=Math.hypot(i.q.p[0]-t.q.p[0],i.q.p[2]-t.q.p[2])<2;return{...i,q:{...i.q,p:s?i.q.p.map((r,a)=>n(r,t.q.p[a])):i.q.p},m:i.m.map((r,a)=>{let o=t.m[a];return{...r,x:n(r.x,o.x),y:n(r.y,o.y),z:n(r.z,o.z),hitT:o.hitT>r.hitT?n(r.hitT,o.hitT):r.hitT}})}};function hS(){let i=Ks;Ks=null;let t=tr.slice(),e=Math.max(0,i.at-i.hit);we={fr:t,t:Math.max(0,e-62),hit:e,end:Math.min(t.length-1,i.at+34),id:i.id,team:i.team,ang:Math.random()<.5?1:-1},j("hud").classList.add("re"),j("rep").hidden=j("skip").hidden=!1,j("say").className="",Ot.trail.clear(),ms(null),Pe(.4,.2,1200,"bandpass",300),Di=null}function Dg(){we&&(we=null,j("hud").classList.remove("re"),j("rep").hidden=j("skip").hidden=!0,Ot.trail.clear(),Di=null,ms("play",{playa:0,selva:-3,nieve:2,feria:-5}[pe.court.name]))}var Sl=new I,wl=new I,Zi={p:new I,t:new I,f:40};function uS(i,t){let{cam:e,W:n,H:s}=pe,r=n/s,a=cn((1.2-r)/.7,0,1),o=40,l=0,c=0,h=5,p=(d,_,g,m)=>{let y={x:0,y:0,w:n,h:s};if(be==="pick"){let b=j("card").getBoundingClientRect();y=b.width<n-4?{x:0,y:0,w:n-b.width,h:s}:{x:0,y:0,w:n,h:s-b.height}}if(be==="home"&&(y=r>1?{x:n*.4,y:0,w:n*.6,h:s}:{x:0,y:s*.2,w:n,h:s*.47}),be==="end"){let b=j("eC").getBoundingClientRect();y=r>1?{x:0,y:s*.1,w:b.left,h:s*.9}:{x:0,y:s*.08,w:n,h:b.top-s*.08}}o=30;let M=Math.tan(o*Math.PI/360),v=Math.max(_/(2*M)*(s/y.h),g/(2*M)*(s/y.w));l=n/2-(y.x+y.w/2),c=s/2-(y.y+y.h/2);let w=Math.sin(Tn*.25)*.16;Sl.set(Math.sin(w)*v,m+v*.07,d+Math.cos(w)*v),wl.set(0,m,d)};if(be==="home")p(3.5,3.7,6.5,1.25);else if(be==="pick")p(3.5,3,2.7,1.24);else if(be==="end")p(3.5,3.7,pi.last?5.2:4,1.25);else if(be==="vs"){let d=Math.min(1,Ka/2.6),_=d*d*(3-2*d);Sl.set(Math.sin(1.1-_*1.1)*15,5+_*5,Math.cos(1.1-_*1.1)*21),wl.set(0,1,0),o=42,h=60}else if(we){let d=t.m[we.id],_=t.q.p,g=we.ang,m=Ll(we.team);Sl.set(cn(d.x+g*4.6,-5.9,5.9),1.5+cn(_[1]*.16,0,1.2),d.z+m*(Math.abs(d.z)>9?-3.4:3.6));let y=cn(1-Math.hypot(_[0]-d.x,_[2]-d.z)/9,.15,.5);wl.set(d.x*(1-y)+_[0]*y,1.1+d.y*.45+cn(_[1]-1,0,4)*.3,d.z*(1-y)+_[2]*y),o=54+a*16,h=Di?3.5:99}else{let d=Ms?0:ke.reduce((v,w)=>v+t.m[w].x,0)/ke.length,_=t.m[0],g=t.q.p,m=cn(d*.3+g[0]*.1,-2.6,2.6)*(1+a*.7);js=Math.max(0,js-i*2.2);let y=cn(Math.max(_.z,!Ms&&t.m.length>2?t.m[1].z-(ke.length>1?0:.6):Ms&&t.m.length>2?t.m[1].z-.6:0)+10.6,ke.length>1?18.8:17.2,21.8),M=cn((g[1]-3.2)*.16,0,.7);o=40+a*13-js*1.8+(z.mut==="giant"?4:0),jb+=i,Sl.set(m,6.7+(y-17.2)*.2+a*8.7+(Ms?2.2:0),y+a*3.2+a*(21.8-y)*.7),wl.set(m*.82,.35-a*.5+M*(1-a),y-23.2+a*1.6),c=-s*.012+a*s*(.11+cn((740-s)/100,0,1)*.012),h=6}Di||(Di=1,h=1e4);let u=1-Math.exp(-h*i);Zi.p.lerp(Sl,u),Zi.t.lerp(wl,u),Zi.f+=(o-Zi.f)*u,mn=Math.max(0,mn-i*2.4);let f=qa?0:mn*mn*.3;e.position.set(Zi.p.x+Math.sin(Tn*61)*f,Zi.p.y+Math.sin(Tn*73)*f,Zi.p.z),e.up.set(0,1,0),e.lookAt(Zi.t),Math.abs(e.fov-Zi.f)>.01&&(e.fov=Zi.f),e.setViewOffset(n,s,l,c,n,s)}var sp=112/60,xu={x:0,y:0,z:3.5,vx:0,vz:0,yaw:0,want:"",hitT:9,swing:null,dive:0,stun:0,mood:0,cast:0,ball:null,phase:"idle",scale:1.34};function fS(i,t){let e=i.q.p,n=z.phase==="point";hn.forEach((s,r)=>{let a=i.m[r],o=s.team?0:Math.PI,l=a.mood&&n&&!we&&z.phaseT<1.75,c=o,h=(e[2]-a.z)*(s.team?1:-1),p=(e[0]-a.x)*(s.team?1:-1);i.q.held||(c+=cn(Math.atan2(p,Math.max(.8,h)),-.75,.75)*.7),l&&s.team===0&&(c=Math.PI*2),a.dive>0&&(c=Math.atan2(a.vx,a.vz));let u=Math.atan2(Math.sin(c-s.yaw),Math.cos(c-s.yaw));s.yaw+=u*Math.min(1,t*10);let f=a.swing;f&&(f.fh=f.side*Ll(s.team)>0);let d=i.fx.some(g=>g.type==="wind"&&g.team!==s.team)&&s.kind==="elefante"?1:0;s.sz+=(a.sz-s.sz)*Math.min(1,t*8),s.draw(t,{...a,scale:nu*s.sz,mood:l||we?a.mood:0,dance:l&&a.mood>0&&ke.includes(r)&&H.dance!=="salto"?H.dance:"",beat:Tn*sp,yaw:s.yaw,ball:e,phase:z.phase==="serve"?"ready":"play",wind:d});let _=Math.hypot(a.vx,a.vz);s.dust-=_*t,s.dust<0&&_>4&&a.y<.05&&(s.dust=1.5,Ot.puff([a.x,0,a.z],1,{v:.6,s:.34,a:.4}))})}var Ru=performance.now(),vu=0,Xd=0,_u=0,Ng=!1,Ug=!1;function op(i){Ng||requestAnimationFrame(op);let t=Math.min(.05,(i-Ru)/1e3||0),e=(i-Ru)/1e3;if(Ru=i,lp(t),!Yd&&!document.hidden&&!Li&&e<.4&&(vu+=e,Xd++,vu>2.5)){let n=vu/Xd*1e3;vu=Xd=0,_u=n>25?_u+1:0,_u>=2&&H.q<Fd.length-1&&(_u=0,H.q++,pe.q=H.q,ri(),pe.size())}}function lp(i){Tn+=i;let t=null,e=Li?0:i;if(be==="vs"&&(Ka+=i,Ka>(ai==="adv"&&!H.st[gn]?3.2:2.6)&&(ja("play"),Di=1,$a(),Dr(),z.mut?_s(nt.mut[z.mut][0],nt.mut[z.mut][1],1.5,"#ffd02e"):z.gim&&(H.tips["g"+z.gim]|0)<2&&(H.tips["g"+z.gim]=(H.tips["g"+z.gim]|0)+1,_s(nt.gim[z.gim][0],nt.gim[z.gim][1],2,"#ffd02e")))),(be==="play"||be==="vs")&&z){if(be==="play"&&!Li){if(we){we.t+=i*60*(Math.abs(we.t-we.hit)<16?.3:.8),e=i*.5;let s=Math.floor(we.t);s>=we.end?Dg():(!we.did&&s>=we.hit&&(we.did=1,Hd(.9,.8),Ot.stars(we.fr[s].q.p,14,an[we.team],6)),t=cS(we.fr[s],we.fr[s+1]||we.fr[s],we.t-s))}if(!we){let s=i;Ya>0&&(Ya-=i,s*=Zd),e=s,Su+=s;let r=1/120,a=ke.length>1?[zd(0),zd(1)]:[ug()];a.some(l=>l.start)&&Cl(!0);let o=!1;for(a.forEach(aS);Su>=r&&be==="play";){Su-=r,_g++,o=!0;for(let l=0;l<Nr.length;l++)Nr[l]=Math.max(0,Nr[l]-r);z.step(r,z.men.map((l,c)=>Il[c]?Il[c].think(z,r):a[ke.indexOf(c)])),_g%2===0&&(z.phase==="play"||z.phase==="point")&&(tr.push(wg()),tr.length>420&&(tr.shift(),Ks&&Ks.at--)),z.events.length&&rS()}{let l=z.men[0];l.want&&l.charge>.55&&!Tu&&(Tu=1,te(1175,.09,"sine",.07,1568)),l.want||(Tu=0)}be==="play"&&(Dr(),lS(s),Ks&&(Ks.wait-=i)<0&&hS())}}be!=="end"&&(t||(t=wg()),fS(t,e),Ot.drawBall(t.q,e,{cam:pe.cam.position,mine:t.q.team===0,over:z.phase==="point",fat:t.mut==="fat",heat:t.heat}),Ot.drawStar(t.star,e),Ot.drawToys(t,e,pe.court.name),Ot.drawGim(t,e),Ot.drawBomb(t.q,t,e),Ot.field(t.fx,t.m.map((s,r)=>({...s,kind:z.men[r].kind})),e,t.mut),oS(!!we||be==="vs"))}if(be==="play"&&!Li&&!we&&z&&(Pr.rush=1+z.heat*.3,z.fuse>0&&z.phase==="play"&&(yg-=i)<0&&(yg=cn(z.fuse/8,.09,.55),te(z.fuse<2?1400:1e3,.035,"square",.07)),Dn&&(Dn.t-=i,(Dn.n-=i)<0&&Dn.t>0&&(Dn.n=.075,Dn.i=(Dn.i+1)%ll.length,j("sB").textContent=nt.mut[ll[Dn.i]][0],te(500+Dn.i*60,.04,"square",.06)),Dn.t<=0&&(Dn=null,Dr.k="",Dr(),_s(nt.mut[z.mut][0],nt.mut[z.mut][1],1.5,"#ffd02e"),ps([659,784,1047],.07,"triangle",.16)))),be==="map")return;if(wu>0&&(wu-=i,wu<=0&&(j("say").className="")),be==="home"){let s=hn.length;hn.forEach((r,a)=>{let o=(a-(s-1)/2)*1.55,l=Tn+a*1.7,c=l%7;r.draw(i,{...xu,x:o,z:3.5-Math.abs(a-1.5)*.5,yaw:-o*.1,mood:c<1.1?1:0,gaze:[Math.sin(l*.7)*.35,Math.sin(l*.5)*.12-.05],pose:c<1.1?"":c>4&&c<4.6?"fh0":c>=4.6&&c<4.9?"fh2":"show"})})}else if(be==="pick"&&hn[0]){let s=hn[0],r=ai&&gs===3?Va||H.dance:"";s.joy=Math.max(0,(s.joy||0)-i),r?s.draw(i,{...xu,yaw:0,mood:1,dance:r==="salto"?"":r,beat:Tn*sp}):s.draw(i,{...xu,yaw:Math.sin(Tn*.6)*.55,mood:s.joy>0?1:0,gaze:[Math.sin(Tn*.9)*-.3,-.05],pose:s.joy>0?"":Tn%9<3.4?"show":Tn%9<4?"fh0":"show"})}else if(be==="end"){pi.t+=i;let s=hn.length;hn.forEach((r,a)=>{let o=s>1?(a?1:-1)*(pi.last?1.55:.95):pi.last?-1.2:0;r.draw(i,{...xu,x:o,yaw:0,mood:1,dance:pi.dance,beat:Tn*sp})}),pi.last&&(Ot.cup.position.set(s>1?0:1,.35+Math.sin(Tn*2)*.06,3.6),Ot.cup.rotation.y=Tn*1.1,Ot.cup.scale.setScalar(1.15),Math.random()<i*26&&Ot.glow.add([Ot.cup.position.x+(Math.random()-.5)*1.4,.4+Math.random()*1.8,3.9],[0,.4,0],.6,.3,[1.5,1.4,1],[1.6,1,.2])),pi.win&&Math.random()<i*1.6&&Ot.conf.burst([(Math.random()-.5)*8,5,1],[...an,"#ffffff","#22a7ff"],30,7)}if(Li){pe.render(0);return}uS(i,t),Ue=Math.max(0,Ue-i*.7),Ue>.15&&pe.court.cheer(Math.min(1,Ue*.75)),xg(be==="play"||be==="end"?.15+Math.min(1,Ue*.6):.06,0),pe.court.tick(i,Tn),Ot.tick(we?i*.5:be==="play"?e:i),Rl=Math.max(0,Rl-i*3);let n=pe.fin.uniforms;n.fl.value=Rl*.5,n.sp.value=qa?0:Ya>.15?.4:js*.35,Ug||pe.render(i)}function Cl(i){be!=="play"||Li===i||(Li=i,j("dPause").hidden=!i,Ba(),Gd(i?.25:1),i?j("dC").focus():document.activeElement&&document.activeElement.blur())}var Fg=()=>{ai==="adv"?Xa(!0):Lr()};function dS(){return j("dDay").hidden?j("dHow").hidden?be==="play"?(Cl(!Li),!0):be==="pick"?(Fg(),!0):be==="map"?(Lr(),!0):!1:(j("dHow").hidden=!0,!0):(j("dDay").hidden=!0,!0)}(async()=>{$a(),j("ld").textContent=nt.load;let i=j("bar").firstChild,t=n=>{i.style.width=n+"%"},e=()=>new Promise(n=>setTimeout(n,16));j("logo").replaceChildren(...[..."PALAZOO"].map((n,s)=>{let r=ee("b","",n);return r.style.transform=`rotate(${[-7,4,-3,5,-4,6,-5][s]}deg) translateY(${[2,-3,2,-2,3,-4,1][s]}%)`,r.style.color=["#ffd02e","#fff","#ff6a9c","#fff","#ffd02e","#5fd0ff","#7df0b4"][s],r})),document.body.classList.toggle("touch",Ii);try{await Promise.race([Promise.all([W0("animales.json"),document.fonts?Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load("800 16px Nunito")]).catch(()=>{}):0]),new Promise(s=>setTimeout(s,2e4))]),t(45),await e(),pe=new ou(j("c"),H.q),Ot=new fu(pe),pe.size(),Pr.mute=H.mute,t(60),await e(),Tg(Tl[Math.min(H.open,3)]),t(80),await e(),hg(j("c"),{live:()=>be==="play"&&!Li,any:()=>(Ml(),we?(Dg(),!0):!1),esc:dS}),Lr(),t(100),addEventListener("resize",()=>{pe.size(),Di=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&Cl(!0),gg(document.hidden)});let n=(s,r)=>{j(s).onclick=()=>{Qs(),r()}};n("hCup",()=>{H.st[0]?Xa():(ai="adv",gn=0,Za())}),n("mBack",Lr),n("mP",()=>{Rg(gn)&&Za()}),n("mC",()=>np("adv")),n("hQuick",()=>np("quick")),n("pBack",Fg),n("pGo",()=>{ys(Wa||H.who)&&(ai==="adv"?Xa(!0):Za())}),n("hDay",nS),n("yC",()=>{j("dDay").hidden=!0}),n("hDuo",()=>{H.duo=Ur()?0:1,ri(),Au()}),addEventListener("gamepadconnected",()=>{be==="home"&&Au()}),n("hHow",()=>{j("dHow").hidden=!1,j("oC").focus()}),n("oC",()=>{j("dHow").hidden=!0});for(let s of["hSnd","dS"])n(s,()=>{H.mute=!H.mute,mg(H.mute),ri(),$a()});n("hLang",()=>{let s=Object.keys(bl);H.lang=s[(s.indexOf(H.lang)+1)%s.length],ri(),$a(),ap(),Au()}),n("bPause",()=>Cl(!0)),n("dC",()=>Cl(!1)),n("dQ",()=>{j("dPause").hidden=!0,Gd(1),tp(ai==="adv"?()=>Xa(!0):Lr)}),n("eM",()=>tp(ai==="adv"?()=>Xa():Lr)),n("mate",()=>{let s=qd.filter(r=>ys(r)&&r!==H.who);H.mate=s[(s.indexOf(H.mate)+1)%s.length],ri(),vs()}),j("vs").onclick=()=>{Ka>.3&&(Ka=9)},j("hud").addEventListener("pointerdown",()=>Ml()),addEventListener("pointerdown",Ml,{once:!0}),lp(.016),await e(),j("load").hidden=!0,requestAnimationFrame(op)}catch(n){j("ld").textContent=H.lang==="es"?"Este navegador no puede mostrar gr\xE1ficos 3D.":"This browser cannot show 3D graphics.",console.error(n)}})();window.PZ={level(i){ai="adv",gn=i,Za()},toMap:Xa,toPick:np,home:Lr,get spin(){return Dn},get M(){return z},get mode(){return be},get replay(){return we},get plan(){return bs[0]},get plans(){return bs},get hum(){return ke},get stage(){return pe},get views(){return hn},tin:Oa,save:H,step:lp,start:Za,finish:Lg,get bots(){return Il},auto(i){Il[0]=new Ta(0,i)},get mg(){return Ot},hold(i){Ng=i,i||(Ru=performance.now(),requestAnimationFrame(op))},set nodraw(i){Ug=i}};})();
