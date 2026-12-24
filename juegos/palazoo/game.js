(()=>{var _g=Object.defineProperty;var yg=(i,t)=>{for(var e in t)_g(i,e,{get:t[e],enumerable:!0})};var Xp=0,ef=1,qp=2;var cr=1,Yp=2,ua=3,Ts=0,mn=1,Be=2,es=0,ns=1,bi=2,nf=3,sf=4,$p=5;var hr=100,Zp=101,Jp=102,Kp=103,jp=104,Qp=200,tm=201,em=202,nm=203,rf=204,af=205,im=206,sm=207,rm=208,am=209,om=210,lm=211,cm=212,hm=213,um=214,oc=0,lc=1,cc=2,$r=3,hc=4,uc=5,fc=6,dc=7,Hc=0,fm=1,dm=2,oi=0,of=1,lf=2,cf=3,hf=4,uf=5,ff=6,df=7,Gu="attached",pm="detached",pf=300,is=301,As=302,Oo=303,Bo=304,xs=1e3,Ii=1001,pc=1002,Ze=1003,Gc=1004;var mf=1005;var Vn=1006,mm=1007;var ur=1008;var Yn=1009,gf=1010,xf=1011,fa=1012,Vc=1013,Si=1014,Fn=1015,gn=1016,Wc=1017,Xc=1018,fr=1020,vf=35902,_f=35899,yf=1021,Mf=1022,li=1023,Li=1026,Fi=1027,qc=1028,Yc=1029,Rs=1030,$c=1031;var Zc=1033,zo=33776,ko=33777,Ho=33778,Go=33779,Jc=35840,Kc=35841,jc=35842,Qc=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,Vo=37490,rh=37491,ah=37808,oh=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,vh=37820,_h=37821,yh=36492,Mh=36494,bh=36495,Sh=36283,wh=36284,Wo=36285,Eh=36286;var oo=2300,mc=2301,rc=2302,Vu=2303,Wu=2400,Xu=2401,qu=2402;var gm=3200;var Xo=0,xm=1,ss="",Ye="srgb",tr="srgb-linear",lo="linear",Ae="srgb";var ac=7680;var vm=519,_m=512,ym=513,Mm=514,bf=515,bm=516,Sm=517,Sf=518,wf=519,Ef=35044;var Tf="300 es",si=2e3,Zr=2001;function Mg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var bg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bg.Float16Array=Float16Array);function Sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wm(){let i=co("canvas");return i.style.display="block",i}var tp={},Jr=null;function ho(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function Em(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Em(i);let t="THREE."+i.shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Em(i);let t="THREE."+i.shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ri(...i){let t=i.join(" ");t in tp||(tp[t]=!0,Jt(...i))}function Tm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Am={[oc]:oc,[cc]:fc,[hc]:hc,[$r]:uc,[lc]:lc,[fc]:cc,[dc]:dc,[uc]:$r},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ep=1234567,io=Math.PI/180,Kr=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Af(i,t){return(i%t+t)%t}function wg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Eg(i,t,e){return i!==t?(e-i)/(t-i):0}function so(i,t,e){return(1-e)*i+e*t}function Tg(i,t,e,n){return so(i,t,1-Math.exp(-e*n))}function Ag(i,t=1){return t-Math.abs(Af(i,t*2)-t)}function Rg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ig(i,t){return i+Math.random()*(t-i)}function Lg(i){return i*(.5-Math.random())}function Dg(i){i!==void 0&&(ep=i);let t=ep+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ng(i){return i*io}function Ug(i){return i*Kr}function Fg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Og(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),d=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*f,o*h,o*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Cf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yo={DEG2RAD:io,RAD2DEG:Kr,generateUUID:Oi,clamp:le,euclideanModulo:Af,mapLinear:wg,inverseLerp:Eg,lerp:so,damp:Tg,pingpong:Ag,smoothstep:Rg,smootherstep:Cg,randInt:Pg,randFloat:Ig,randFloatSpread:Lg,seededRandom:Dg,degToRad:Ng,radToDeg:Ug,isPowerOfTwo:Fg,ceilPowerOfTwo:Og,floorPowerOfTwo:qo,setQuaternionFromProperEuler:Bg,normalize:Cf,denormalize:Rf},Uf=class Uf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uf.prototype.isVector2=!0;var ut=Uf,En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],d=r[a+2],v=r[a+3];if(p!==v||l!==u||c!==f||h!==d){let m=l*u+c*f+h*d+p*v;m<0&&(u=-u,f=-f,d=-d,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+u*o,c=c*g+f*o,h=h*g+d*o,p=p*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+d*o,p=p*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+h*p+l*f-c*u,t[e+1]=l*d+h*u+c*p-o*f,t[e+2]=c*d+h*f+o*u-l*p,t[e+3]=h*d-o*p-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),f=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p-u*f*d;break;case"YXZ":this._x=u*h*p+c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p+u*f*d;break;case"ZXY":this._x=u*h*p-c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p-u*f*d;break;case"ZYX":this._x=u*h*p-c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p+u*f*d;break;case"YZX":this._x=u*h*p+c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p-u*f*d;break;case"XZY":this._x=u*h*p-c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p+u*f*d;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ff=class Ff{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(np.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(np.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ff.prototype.isVector3=!0;var I=Ff,pu=new I,np=new En,Of=class Of{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],f=n[5],d=n[8],v=s[0],m=s[3],g=s[6],y=s[1],S=s[4],_=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*v+o*y+l*T,r[3]=a*m+o*S+l*M,r[6]=a*g+o*_+l*x,r[1]=c*v+h*y+p*T,r[4]=c*m+h*S+p*M,r[7]=c*g+h*_+p*x,r[2]=u*v+f*y+d*T,r[5]=u*m+f*S+d*M,r[8]=u*g+f*_+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,f=c*r-a*l,d=e*p+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=p*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(t,e)),this}rotate(t){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Of.prototype.isMatrix3=!0;var se=Of,mu=new se,ip=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zg(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:t,whitePoint:n,transfer:lo,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var ve=zg();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=co("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gu(s[a].image)):r.push(gu(s[a]))}else r=gu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Hg=0,xu=new I,Wn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=Vn,a=ur,o=li,l=Yn,c=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Oi(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=pf;Wn.DEFAULT_ANISOTROPY=1;var Bf=class Bf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(f+1)/2,T=(g+1)/2,M=(h+u)/4,x=(p+v)/4,b=(d+m)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=x/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(p-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bf.prototype.isVector4=!0;var me=Bf,xc=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kc=class kc{constructor(t,e,n,s,r,a,o,l,c,h,p,u,f,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,f,d,v,m)}set(t,e,n,s,r,a,o,l,c,h,p,u,f,d,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=u,g[3]=f,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),a=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*p,d=o*h,v=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+d*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=d+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*p,d=c*h,v=c*p;e[0]=u+v*o,e[4]=d*o-f,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=f*o-d,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*p,d=c*h,v=c*p;e[0]=u-v*o,e[4]=-a*p,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*p,d=o*h,v=o*p;e[0]=l*h,e[4]=d*c-f,e[8]=u*c+v,e[1]=l*p,e[5]=v*c+u,e[9]=f*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,d=o*l,v=o*c;e[0]=l*h,e[4]=v-u*p,e[8]=d*p+f,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*p+d,e[10]=u-v*p}else if(t.order==="XZY"){let u=a*l,f=a*c,d=o*l,v=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+v,e[5]=a*h,e[9]=f*p-d,e[2]=d*p-f,e[6]=o*h,e[10]=v*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gg,t,Vg)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ds.crossVectors(n,Kn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ds.crossVectors(n,Kn)),ds.normalize(),El.crossVectors(Kn,ds),s[0]=ds.x,s[4]=El.x,s[8]=Kn.x,s[1]=ds.y,s[5]=El.y,s[9]=Kn.y,s[2]=ds.z,s[6]=El.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],f=n[13],d=n[2],v=n[6],m=n[10],g=n[14],y=n[3],S=n[7],_=n[11],T=n[15],M=s[0],x=s[4],b=s[8],P=s[12],A=s[1],N=s[5],z=s[9],D=s[13],V=s[2],G=s[6],tt=s[10],X=s[14],ct=s[3],j=s[7],B=s[11],q=s[15];return r[0]=a*M+o*A+l*V+c*ct,r[4]=a*x+o*N+l*G+c*j,r[8]=a*b+o*z+l*tt+c*B,r[12]=a*P+o*D+l*X+c*q,r[1]=h*M+p*A+u*V+f*ct,r[5]=h*x+p*N+u*G+f*j,r[9]=h*b+p*z+u*tt+f*B,r[13]=h*P+p*D+u*X+f*q,r[2]=d*M+v*A+m*V+g*ct,r[6]=d*x+v*N+m*G+g*j,r[10]=d*b+v*z+m*tt+g*B,r[14]=d*P+v*D+m*X+g*q,r[3]=y*M+S*A+_*V+T*ct,r[7]=y*x+S*N+_*G+T*j,r[11]=y*b+S*z+_*tt+T*B,r[15]=y*P+S*D+_*X+T*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],f=t[14],d=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*u,S=o*f-c*p,_=o*u-l*p,T=a*f-c*h,M=a*u-l*h,x=a*p-o*h;return e*(v*y-m*S+g*_)-n*(d*y-m*T+g*M)+s*(d*S-v*T+g*x)-r*(d*_-v*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],f=t[11],d=t[12],v=t[13],m=t[14],g=t[15],y=e*o-n*a,S=e*l-s*a,_=e*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=h*v-p*d,P=h*m-u*d,A=h*g-f*d,N=p*m-u*v,z=p*g-f*v,D=u*g-f*m,V=y*D-S*z+_*N+T*A-M*P+x*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/V;return t[0]=(o*D-l*z+c*N)*G,t[1]=(s*z-n*D-r*N)*G,t[2]=(v*x-m*M+g*T)*G,t[3]=(u*M-p*x-f*T)*G,t[4]=(l*A-a*D-c*P)*G,t[5]=(e*D-s*A+r*P)*G,t[6]=(m*_-d*x-g*S)*G,t[7]=(h*x-u*_+f*S)*G,t[8]=(a*z-o*A+c*b)*G,t[9]=(n*A-e*z-r*b)*G,t[10]=(d*M-v*_+g*y)*G,t[11]=(p*_-h*M-f*y)*G,t[12]=(o*P-a*N-l*b)*G,t[13]=(e*N-n*P+s*b)*G,t[14]=(v*S-d*T-m*y)*G,t[15]=(h*T-p*S+u*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,f=r*h,d=r*p,v=a*h,m=a*p,g=o*p,y=l*c,S=l*h,_=l*p,T=n.x,M=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(f+_)*T,s[2]=(d-S)*T,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(u+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(d+S)*x,s[9]=(m-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),l=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,p=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=p,di.elements[9]*=p,di.elements[10]*=p,e.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=si,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===si)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Zr)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===si)d=-2/(a-r),v=-(a+r)/(a-r);else if(o===Zr)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kc.prototype.isMatrix4=!0;var ie=kc,Pr=new I,di=new ie,Gg=new I(0,0,0),Vg=new I(1,1,1),ds=new I,El=new I,Kn=new I,rp=new ie,ap=new En,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ap.setFromEuler(this),this.setFromQuaternion(ap,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wg=0,op=new I,Ir=new En,Xi=new ie,Tl=new I,Xa=new I,Xg=new I,qg=new En,lp=new I(1,0,0),cp=new I(0,1,0),hp=new I(0,0,1),up={type:"added"},Yg={type:"removed"},Lr={type:"childadded",child:null},vu={type:"childremoved",child:null},_u=!0,yu=!0,Qe=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Nn,n=new En,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new se}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=_u,this.matrixWorldAutoUpdate=yu,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(lp,t)}rotateY(t){return this.rotateOnAxis(cp,t)}rotateZ(t){return this.rotateOnAxis(hp,t)}translateOnAxis(t,e){return op.copy(t).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lp,t)}translateY(t){return this.translateOnAxis(cp,t)}translateZ(t){return this.translateOnAxis(hp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tl.copy(t):Tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Xa,Tl,this.up):Xi.lookAt(Tl,Xa,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Xi),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(up),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yg),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(up),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,t,Xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,qg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_u}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_u=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yu=t}};Qe.DEFAULT_UP=new I(0,1,0);var Ce=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,d=.005;c.inputState.pinching&&u>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Mu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Af(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mu(a,r,t+1/3),this.g=Mu(a,r,t),this.b=Mu(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ve.workingToColorSpace(Dn.copy(this),t),Math.round(le(Dn.r*255,0,255))*65536+Math.round(le(Dn.g*255,0,255))*256+Math.round(le(Dn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Ye){ve.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL($s),pi.s===0&&(pi.h=$s.h),$s.s===0&&($s.h=pi.h);let n=so(pi.h,$s.h,e),s=so(pi.s,$s.s,e),r=so(pi.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new It;It.NAMES=Rm;var po=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},er=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new I,qi=new I,bu=new I,Yi=new I,Dr=new I,Nr=new I,fp=new I,Su=new I,wu=new I,Eu=new I,Tu=new me,Au=new me,Ru=new me,ta=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),qi.subVectors(n,e),bu.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(qi),l=mi.dot(bu),c=qi.dot(qi),h=qi.dot(bu),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tu.setScalar(0),Au.setScalar(0),Ru.setScalar(0),Tu.fromBufferAttribute(t,e),Au.fromBufferAttribute(t,n),Ru.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tu,r.x),a.addScaledVector(Au,r.y),a.addScaledVector(Ru,r.z),a}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),qi.subVectors(t,e),mi.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),mi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,n),Nr.subVectors(r,n),Su.subVectors(t,n);let l=Dr.dot(Su),c=Nr.dot(Su);if(l<=0&&c<=0)return e.copy(n);wu.subVectors(t,s);let h=Dr.dot(wu),p=Nr.dot(wu);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Dr,a);Eu.subVectors(t,r);let f=Dr.dot(Eu),d=Nr.dot(Eu);if(d>=0&&f<=d)return e.copy(r);let v=f*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Nr,o);let m=h*d-f*p;if(m<=0&&p-h>=0&&f-d>=0)return fp.subVectors(r,s),o=(p-h)/(p-h+(f-d)),e.copy(s).addScaledVector(fp,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(Dr,a).addScaledVector(Nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Al.copy(n.boundingBox)),Al.applyMatrix4(t.matrixWorld),this.union(Al)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qa),Rl.subVectors(this.max,qa),Ur.subVectors(t.a,qa),Fr.subVectors(t.b,qa),Or.subVectors(t.c,qa),!Cu(Zg,Ur,Fr,Or,Rl)))return!1;ps.subVectors(Fr,Ur),ms.subVectors(Or,Fr),Zs.subVectors(Ur,Or);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Zs.z,Zs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Zs.z,0,-Zs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Zs.y,Zs.x,0];return Cu(e,Ur,Fr,Or,Rl)?(Cl.crossVectors(ps,ms),e=[Cl.x,Cl.y,Cl.z],Cu(e,Ur,Fr,Or,Rl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new I,new I,new I,new I,new I,new I,new I,new I],gi=new I,Al=new Qn,Ur=new I,Fr=new I,Or=new I,ps=new I,ms=new I,Zs=new I,qa=new I,Rl=new I,Cl=new I,Js=new I,Zg=[1,0,0,0,1,0,0,0,1];function Cu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Js.fromArray(i,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var an=new I,Pl=new ut,Jg=0,Fe=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ef,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pl.fromBufferAttribute(this,e),Pl.applyMatrix3(t),this.setXY(e,Pl.x,Pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cf(t,this.array)}};var vs=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kg=new Qn,Ya=new I,Pu=new I,vi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ya.subVectors(t,this.center);let e=Ya.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ya,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ya.copy(t.center).add(Pu)),this.expandByPoint(Ya.copy(t.center).sub(Pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jg=0,ii=new ie,Iu=new Qe,Br=new I,jn=new Qn,$a=new Qn,Ci=new I,Il=new I,Ll=new I,_e=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mg(t)?ea:vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return Iu.lookAt(t),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Il.addVectors(this.boundingBox.min,jn.min),Ll.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Il),this.boundingBox.expandByPoint(Ll)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(Il.addVectors(jn.min,$a.min),Ll.addVectors(jn.max,$a.max),jn.expandByPoint(Il),jn.expandByPoint(Ll)):(jn.expandByPoint($a.min),jn.expandByPoint($a.max))}jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ci.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(t,c),Ci.add(Br)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let h=new I,p=new I,u=new I,f=new ut,d=new ut,v=new ut,m=new I,g=new I;function y(P,A,N){c[P]=c[A]=c[N]=1,h.fromBufferAttribute(n,P),p.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,N),p.sub(h),u.sub(h),d.sub(f),v.sub(f);let z=1/(d.x*v.y-v.x*d.y);isFinite(z)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(z),g.copy(u).multiplyScalar(d.x).addScaledVector(p,-v.x).multiplyScalar(z),o[P].add(m),o[A].add(m),o[N].add(m),l[P].add(g),l[A].add(g),l[N].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,A=S.length;P<A;++P){let N=S[P],z=N.start,D=N.count;for(let V=z,G=Math.min(t.count,z+D);V<G;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new I,T=new I,M=new I,x=new I;function b(P){M.fromBufferAttribute(s,P),x.copy(M);let A=o[P];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,A);let z=T.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,z)}for(let P=0,A=n.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,p=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,d=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[d++]=c[f++]}return new Fe(u,h,p)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ef,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new I,na=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Th(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cf(t,this.data.array)}},Lu=new I,Qg=new I,tx=new se,xi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lu.subVectors(n,e).cross(Qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tx.getNormalMatrix(t),s=this.coplanarPoint(Lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ex=0,_i=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=ns,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=af,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ia=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zr,Za=new I,kr=new I,Hr=new I,Gr=new ut,Ja=new ut,Cm=new ie,Dl=new I,Ka=new I,Nl=new I,pp=new ut,Du=new ut,mp=new ut,go=class extends Qe{constructor(t=new ia){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mo(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new na(n,3,0,!1)),zr.setAttribute("uv",new na(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),Cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ul(Dl.set(-.5,-.5,0),Hr,a,kr,s,r),Ul(Ka.set(.5,-.5,0),Hr,a,kr,s,r),Ul(Nl.set(.5,.5,0),Hr,a,kr,s,r),pp.set(0,0),Du.set(1,0),mp.set(1,1);let o=t.ray.intersectTriangle(Dl,Ka,Nl,!1,Za);if(o===null&&(Ul(Ka.set(-.5,.5,0),Hr,a,kr,s,r),Du.set(0,1),o=t.ray.intersectTriangle(Dl,Nl,Ka,!1,Za),o===null))return;let l=t.ray.origin.distanceTo(Za);l<t.near||l>t.far||e.push({distance:l,point:Za.clone(),uv:ta.getInterpolation(Za,Dl,Ka,Nl,pp,Du,mp,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ul(i,t,e,n,s,r){Gr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ja.x=r*Gr.x-s*Gr.y,Ja.y=s*Gr.x+r*Gr.y):Ja.copy(Gr),i.copy(t),i.x+=Ja.x,i.y+=Ja.y,i.applyMatrix4(Cm)}var Zi=new I,Nu=new I,Fl=new I,Ol=new I,sa=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nu.copy(t).add(e).multiplyScalar(.5),Fl.copy(e).sub(t).normalize(),Ol.copy(this.origin).sub(Nu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fl),o=Ol.dot(this.direction),l=-Ol.dot(Fl),c=Ol.lengthSq(),h=Math.abs(1-a*a),p,u,f,d;if(h>0)if(p=a*l-o,u=a*o-l,d=r*h,p>=0)if(u>=-d)if(u<=d){let v=1/h;p*=v,u*=v,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-d?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c):u<=d?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Nu).addScaledVector(Fl,u),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,f=t.z-a.z,d=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,S=n.z-a.z,_=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,b,P,A,N,z,D,V,G,tt,X,ct;if(_>=T&&_>=M?(P=l,z=p,G=d,ct=g,l>=0?(x=c,b=h,A=u,N=f,D=v,V=m,tt=y,X=S):(x=h,b=c,A=f,N=u,D=m,V=v,tt=S,X=y)):T>=M?(P=c,z=u,G=v,ct=y,c>=0?(x=h,b=l,A=f,N=p,D=m,V=d,tt=S,X=g):(x=l,b=h,A=p,N=f,D=d,V=m,tt=g,X=S)):(P=h,z=f,G=m,ct=S,h>=0?(x=l,b=c,A=p,N=u,D=d,V=v,tt=g,X=y):(x=c,b=l,A=u,N=p,D=v,V=d,tt=y,X=g)),P===0)return null;let j=x/P,B=b/P,q=1/P,Q=A-j*z,_t=N-B*z,k=D-j*G,Y=V-B*G,ht=tt-j*ct,vt=X-B*ct,pt=ht*Y-vt*k,Tt=Q*vt-_t*ht,qt=k*_t-Y*Q;if(s){if(pt<0||Tt<0||qt<0)return null}else if((pt<0||Tt<0||qt<0)&&(pt>0||Tt>0||qt>0))return null;let At=pt+Tt+qt;if(At===0)return null;let Dt=q*(pt*z+Tt*G+qt*ct);return(At>0?Dt<0:Dt>0)?null:this.at(Dt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gp=new ie,Ks=new sa,Bl=new vi,xp=new I,zl=new I,kl=new I,Hl=new I,vp=new I,_p=new I,yp=new I,Gl=new ut,Vl=new ut,Wl=new ut,Uu=new me,Xl=new me,Mp=new I,ql=new I,Gt=class extends Qe{constructor(t=new _e,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Xl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(Uu.fromBufferAttribute(a[c],e),o?Xl.addScaledVector(Uu,p):Xl.addScaledVector(Uu.sub(n),p))}n.add(Xl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Bl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Bl,xp)===null||Ks.origin.distanceToSquared(xp)>(t.far-t.near)**2))&&(gp.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(gp),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=S;_<T;_+=3){let M=o.getX(_),x=o.getX(_+1),b=o.getX(_+2);s=Yl(this,g,t,n,c,h,p,M,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=d,g=v;m<g;m+=3){let y=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=Yl(this,a,t,n,c,h,p,y,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=S;_<T;_+=3){let M=_,x=_+1,b=_+2;s=Yl(this,g,t,n,c,h,p,M,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=d,g=v;m<g;m+=3){let y=m,S=m+1,_=m+2;s=Yl(this,a,t,n,c,h,p,y,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function nx(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;ql.copy(o),ql.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ql);return c<e.near||c>e.far?null:{distance:c,point:ql.clone(),object:i}}function Yl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,zl),i.getVertexAttribute("position",l,kl),i.getVertexAttribute("position",c,Hl);let h=nx(i,t,e,n,zl,kl,Hl,Mp);if(h){let p=new I;ta.getBarycoord(Mp,zl,kl,Hl,p),s&&(i.getVertexAttribute("uv",o,Gl),i.getVertexAttribute("uv",l,Vl),i.getVertexAttribute("uv",c,Wl),h.uv=new ut().addScaledVector(Gl,p.x).addScaledVector(Vl,p.y).addScaledVector(Wl,p.z)),r&&(i.getVertexAttribute("uv1",o,Gl),i.getVertexAttribute("uv1",l,Vl),i.getVertexAttribute("uv1",c,Wl),h.uv1=new ut().addScaledVector(Gl,p.x).addScaledVector(Vl,p.y).addScaledVector(Wl,p.z)),a&&(i.getVertexAttribute("normal",o,vp),i.getVertexAttribute("normal",l,_p),i.getVertexAttribute("normal",c,yp),h.normal=new I().addScaledVector(vp,p.x).addScaledVector(_p,p.y).addScaledVector(yp,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};ta.getNormal(zl,kl,Hl,u.normal),h.face=u,h.barycoord=p}return h}var ja=new me,bp=new me,Sp=new me,wp=new me,Qa=new me,$l=new I,Fu=new vi,Ep=new ie,Ou=new sa,xo=class extends Gt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gu,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$l),this.boundingBox.expandByPoint($l)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$l),this.boundingSphere.expandByPoint($l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fu.copy(this.boundingSphere),Fu.applyMatrix4(s),t.ray.intersectsSphere(Fu)!==!1&&(Ep.copy(s).invert(),Ou.copy(t.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&Ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ou)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Qa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Qa),n.x=Qa.x,n.y=Qa.y,n.z=Qa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;bp.fromBufferAttribute(s.attributes.skinIndex,t),Sp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ja.copy(e),e.set(0,0,0,0)):(ja.set(e.x,e.y,e.z,1),e.set(0,0,0)),ja.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Sp.getComponent(r);if(a!==0){let o=bp.getComponent(r);wp.copy(ja).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(wp,a)}}return e.isVector4&&(e.w=ja.w),e.applyMatrix4(this.bindMatrixInverse)}},ra=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},aa=class extends Wn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,h=Ze,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tp=new ie,ix=new ie,vo=class i{constructor(t=[],e=[]){this.uuid=Oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ix;Tp.multiplyMatrices(o,e[r]),Tp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new aa(e,t,t,li,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Jt("Skeleton: No bone found with UUID:",r),a=new ra),this.bones.push(a),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ki=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vr=new ie,Ap=new ie,Zl=[],Rp=new Qn,sx=new ie,to=new Gt,eo=new vi,nr=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),Rp.copy(t.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Rp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),eo.copy(t.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Ap.multiplyMatrices(n,Vr),to.matrixWorld=Ap,to.raycast(t,Zl);for(let a=0,o=Zl.length;a<o;a++){let l=Zl[a];l.instanceId=r,l.object=this,e.push(l)}Zl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,qc,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new vi,rx=new ut(.5,.5),Jl=new I,_s=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],f=r[7],d=r[8],v=r[9],m=r[10],g=r[11],y=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-d,T-y).normalize(),s[1].setComponents(c+a,f+h,g+d,T+y).normalize(),s[2].setComponents(c+o,f+p,g+v,T+S).normalize(),s[3].setComponents(c-o,f-p,g-v,T-S).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,g-m,T-_).normalize();else if(s[4].setComponents(c-l,f-u,g-m,T-_).normalize(),e===si)s[5].setComponents(c+l,f+u,g+m,T+_).normalize();else if(e===Zr)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=rx.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cp=new ie,_c=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(Cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ir=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pp=new ie,Yu=new sa,Kl=new vi,jl=new I,ys=class extends Qe{constructor(t=new _e,e=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,t.ray.intersectsSphere(Kl)===!1)return;Pp.copy(s).invert(),Yu.copy(t.ray).applyMatrix4(Pp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let d=u,v=f;d<v;d++){let m=c.getX(d);jl.fromBufferAttribute(p,m),Ip(jl,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let d=u,v=f;d<v;d++)jl.fromBufferAttribute(p,d),Ip(jl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ip(i,t,e,n,s,r,a){let o=Yu.distanceSqToPoint(i);if(o<e){let l=new I;Yu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _o=class extends Wn{constructor(t=[],e=is,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends Wn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Wn{constructor(t,e,n=Si,s,r,a,o=Ze,l=Ze,c,h=Li,p=1){if(h!==Li&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yo=class extends ji{constructor(t,e=Si,n=is,s,r,a=Ze,o=Ze,l,c=Li){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mo=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yi=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(p,2));function d(v,m,g,y,S,_,T,M,x,b,P){let A=_/x,N=T/b,z=_/2,D=T/2,V=M/2,G=x+1,tt=b+1,X=0,ct=0,j=new I;for(let B=0;B<tt;B++){let q=B*N-D;for(let Q=0;Q<G;Q++){let _t=Q*A-z;j[v]=_t*y,j[m]=q*S,j[g]=V,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[g]=M>0?1:-1,h.push(j.x,j.y,j.z),p.push(Q/x),p.push(1-B/b),X+=1}}for(let B=0;B<b;B++)for(let q=0;q<x;q++){let Q=u+q+G*B,_t=u+q+G*(B+1),k=u+(q+1)+G*(B+1),Y=u+(q+1)+G*B;l.push(Q,_t,Y),l.push(_t,k,Y),ct+=6}o.addGroup(f,ct,P),f+=ct,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qi=class i extends _e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,p=Math.PI/2*t,u=e,f=2*p+u,d=n*2+r,v=s+1,m=new I,g=new I;for(let y=0;y<=d;y++){let S=0,_=0,T=0,M=0;if(y<=n){let P=y/n,A=P*Math.PI/2;_=-h-t*Math.cos(A),T=t*Math.sin(A),M=-t*Math.cos(A),S=P*p}else if(y<=n+r){let P=(y-n)/r;_=-h+P*e,T=t,M=0,S=p+P*u}else{let P=(y-n-r)/n,A=P*Math.PI/2;_=h+t*Math.sin(A),T=t*Math.cos(A),M=t*Math.sin(A),S=p+u+P*p}let x=Math.max(0,Math.min(1,S/f)),b=0;y===0?b=-.5/s:y===d&&(b=.5/s);for(let P=0;P<=s;P++){let A=P/s,N=A*Math.PI*2,z=Math.sin(N),D=Math.cos(N);g.x=-T*D,g.y=_,g.z=T*z,o.push(g.x,g.y,g.z),m.set(-T*D,M,T*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,x)}if(y>0){let P=(y-1)*v;for(let A=0;A<s;A++){let N=P+A,z=P+A+1,D=y*v+A,V=y*v+A+1;a.push(N,z,D),a.push(z,V,D)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sr=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let f=n+p/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},je=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],f=[],d=0,v=[],m=n/2,g=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function y(){let _=new I,T=new I,M=0,x=(e-t)/n;for(let b=0;b<=r;b++){let P=[],A=b/r,N=A*(e-t)+t;for(let z=0;z<=s;z++){let D=z/s,V=D*l+o,G=Math.sin(V),tt=Math.cos(V);T.x=N*G,T.y=-A*n+m,T.z=N*tt,p.push(T.x,T.y,T.z),_.set(G,x,tt).normalize(),u.push(_.x,_.y,_.z),f.push(D,1-A),P.push(d++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let A=v[P][b],N=v[P+1][b],z=v[P+1][b+1],D=v[P][b+1];(t>0||P!==0)&&(h.push(A,N,D),M+=3),(e>0||P!==r-1)&&(h.push(N,z,D),M+=3)}c.addGroup(g,M,0),g+=M}function S(_){let T=d,M=new ut,x=new I,b=0,P=_===!0?t:e,A=_===!0?1:-1;for(let z=1;z<=s;z++)p.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),d++;let N=d;for(let z=0;z<=s;z++){let V=z/s*l+o,G=Math.cos(V),tt=Math.sin(V);x.x=P*tt,x.y=m*A,x.z=P*G,p.push(x.x,x.y,x.z),u.push(0,A,0),M.x=G*.5+.5,M.y=tt*.5*A+.5,f.push(M.x,M.y),d++}for(let z=0;z<s;z++){let D=T+z,V=N+z;_===!0?h.push(V,V+1,D):h.push(V+1,V,D),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bn=class i extends je{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new I,_=new I,T=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],S),f(e[M+1],_),f(e[M+2],T),l(S,_,T,y)}function l(y,S,_,T){let M=T+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let P=y.clone().lerp(_,b/M),A=S.clone().lerp(_,b/M),N=M-b;for(let z=0;z<=N;z++)z===0&&b===M?x[b][z]=P:x[b][z]=P.clone().lerp(A,z/N)}for(let b=0;b<M;b++)for(let P=0;P<2*(M-b)-1;P++){let A=Math.floor(P/2);P%2===0?(u(x[b][A+1]),u(x[b+1][A]),u(x[b][A])):(u(x[b][A+1]),u(x[b+1][A+1]),u(x[b+1][A]))}}function c(y){let S=new I;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let y=new I;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let _=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(_,1-T)}d(),p()}function p(){for(let y=0;y<a.length;y+=6){let S=a[y+0],_=a[y+2],T=a[y+4],M=Math.max(S,_,T),x=Math.min(S,_,T);M>.9&&x<.1&&(S<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,S){let _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function d(){let y=new I,S=new I,_=new I,T=new I,M=new ut,x=new ut,b=new ut;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),M.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),T.copy(y).add(S).add(_).divideScalar(3);let N=m(T);v(M,A+0,y,N),v(x,A+2,S,N),v(b,A+4,_,N)}}function v(y,S,_,T){T<0&&y.x===1&&(a[S]=y.x-1),_.x===0&&_.z===0&&(a[S]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new ie;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*p+this.aX,c=u*p+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mc=class extends oa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Lp=new I,Dp=new I,Bu=new Pf,zu=new Pf,ku=new Pf,Ni=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Dp.subVectors(s[0],s[1]).add(s[0]),c=Dp);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Bu.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,d,v,m),zu.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,d,v,m),ku.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),zu.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),ku.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(Bu.calc(l),zu.calc(l),ku.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Np(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ax(i,t){let e=1-i;return e*e*t}function ox(i,t){return 2*(1-i)*i*t}function lx(i,t){return i*i*t}function ro(i,t,e,n){return ax(i,t)+ox(i,e)+lx(i,n)}function cx(i,t){let e=1-i;return e*e*e*t}function hx(i,t){let e=1-i;return 3*e*e*i*t}function ux(i,t){return 3*(1-i)*i*i*t}function fx(i,t){return i*i*i*t}function ao(i,t,e,n,s){return cx(i,t)+hx(i,e)+ux(i,n)+fx(i,s)}var bo=class extends ti{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ao(t,s.x,r.x,a.x,o.x),ao(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bc=class extends ti{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ao(t,s.x,r.x,a.x,o.x),ao(t,s.y,r.y,a.y,o.y),ao(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},So=class extends ti{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends ti{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends ti{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends ti{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y),ro(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Np(o,l.x,c.x,h.x,p.x),Np(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Ni,CubicBezierCurve:bo,CubicBezierCurve3:bc,EllipseCurve:oa,LineCurve:So,LineCurve3:Sc,QuadraticBezierCurve:wo,QuadraticBezierCurve3:Eo,SplineCurve:To}),Ec=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ms=class extends Ec{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new So(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wo(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new bo(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new To(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new oa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends Ms{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ms().fromJSON(s))}return this}};function dx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=vx(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let u=e;u<s;u+=e){let f=i[u],d=i[u+1];f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>p&&(p=d)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Ao(r,a,e,o,l,c,0),a}function Pm(i,t,e,n,s){let r;if(s===Cx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Up(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Up(a/n|0,i[a],i[a+1],r);return r&&la(r,r.next)&&(Co(r),r=r.next),r}function rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(la(e,e.next)||$e(e.prev,e,e.next)===0)){if(Co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ao(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Sx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?mx(i,n,s,r):px(i)){t.push(l.i,i.i,c.i),Co(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=gx(rr(i),t),Ao(i,t,e,n,s,r,2)):a===2&&xx(i,t,e,n,s,r):Ao(rr(i),t,e,n,s,r,1);break}}}function px(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=p&&d.y<=f&&no(s,o,r,l,a,c,d.x,d.y)&&$e(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function mx(i,t,e,n){let s=i.prev,r=i,a=i.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,u=a.y,f=Math.min(o,l,c),d=Math.min(h,p,u),v=Math.max(o,l,c),m=Math.max(h,p,u),g=$u(f,d,t,e,n),y=$u(v,m,t,e,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=g&&_&&_.z<=y;){if(S.x>=f&&S.x<=v&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&no(o,h,l,p,c,u,S.x,S.y)&&$e(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=v&&_.y>=d&&_.y<=m&&_!==s&&_!==a&&no(o,h,l,p,c,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=v&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&no(o,h,l,p,c,u,S.x,S.y)&&$e(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=d&&_.y<=m&&_!==s&&_!==a&&no(o,h,l,p,c,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!la(n,s)&&Lm(n,e,e.next,s)&&Ro(n,s)&&Ro(s,n)&&(t.push(n.i,e.i,s.i),Co(e),Co(e.next),e=i=s),e=e.next}while(e!==i);return rr(e)}function xx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tx(a,o)){let l=Dm(a,o);a=rr(a,a.next),l=rr(l,l.next),Ao(a,t,e,n,s,r,0),Ao(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function vx(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ex(c))}s.sort(_x);for(let r=0;r<s.length;r++)e=yx(s[r],e);return e}function _x(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function yx(i,t){let e=Mx(i,t);if(!e)return t;let n=Dm(e,i);return rr(n,n.next),rr(e,e.next)}function Mx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(la(i,e))return e;do{if(la(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Im(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Ro(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&bx(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function bx(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function Sx(i,t,e,n){let s=i;do s.z===0&&(s.z=$u(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wx(s)}function wx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function $u(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ex(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Im(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function no(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Im(i,t,e,n,s,r,a,o)}function Tx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ax(i,t)&&(Ro(i,t)&&Ro(t,i)&&Rx(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||la(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function la(i,t){return i.x===t.x&&i.y===t.y}function Lm(i,t,e,n){let s=tc($e(i,t,e)),r=tc($e(i,t,n)),a=tc($e(e,n,i)),o=tc($e(e,n,t));return!!(s!==r&&a!==o||s===0&&Ql(i,e,t)||r===0&&Ql(i,n,t)||a===0&&Ql(e,i,n)||o===0&&Ql(e,t,n))}function Ql(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function tc(i){return i>0?1:i<0?-1:0}function Ax(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ro(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function Rx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dm(i,t){let e=Zu(i.i,i.x,i.y),n=Zu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Up(i,t,e,n){let s=Zu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ju=class{static triangulate(t,e,n=2){return dx(t,e,n)}},Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fp(t),Op(n,t);let a=t.length;e.forEach(Fp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Op(n,e[l]);let o=Ju.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Op(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ui=class i extends _e{constructor(t=new Mi([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Px,S,_=!1,T,M,x,b;if(g){S=g.getSpacedPoints(h),_=!0,u=!1;let ot=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,ot),M=new I,x=new I,b=new I}u||(m=0,f=0,d=0,v=0);let P=o.extractPoints(c),A=P.shape,N=P.holes;!Qs.isClockWise(A)&&(A=A.reverse());for(let ot=0,St=N.length;ot<St;ot++){let yt=N[ot];Qs.isClockWise(yt)&&(N[ot]=yt.reverse())}function D(ot){let yt=10000000000000001e-36,Pt=ot[0];for(let Mt=1;Mt<=ot.length;Mt++){let Zt=Mt%ot.length,Ot=ot[Zt],te=Ot.x-Pt.x,ee=Ot.y-Pt.y,ge=te*te+ee*ee,U=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Pt.x),Math.abs(Pt.y)),ke=yt*U*U;if(ge<=ke){ot.splice(Zt,1),Mt--;continue}Pt=Ot}}D(A),N.forEach(D);let V=N.length,G=A;for(let ot=0;ot<V;ot++){let St=N[ot];A=A.concat(St)}function tt(ot,St,yt){return St||jt("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(St,yt)}let X=A.length;function ct(ot,St,yt){let Pt,Mt,Zt,Ot=ot.x-St.x,te=ot.y-St.y,ee=yt.x-ot.x,ge=yt.y-ot.y,U=Ot*Ot+te*te,ke=Ot*ge-te*ee;if(Math.abs(ke)>Number.EPSILON){let re=Math.sqrt(U),ye=Math.sqrt(ee*ee+ge*ge),wt=St.x-te/re,Te=St.y+Ot/re,kt=yt.x-ge/ye,Yt=yt.y+ee/ye,R=((kt-wt)*ge-(Yt-Te)*ee)/(Ot*ge-te*ee);Pt=wt+Ot*R-ot.x,Mt=Te+te*R-ot.y;let w=Pt*Pt+Mt*Mt;if(w<=2)return new ut(Pt,Mt);Zt=Math.sqrt(w/2)}else{let re=!1;Ot>Number.EPSILON?ee>Number.EPSILON&&(re=!0):Ot<-Number.EPSILON?ee<-Number.EPSILON&&(re=!0):Math.sign(te)===Math.sign(ge)&&(re=!0),re?(Pt=-te,Mt=Ot,Zt=Math.sqrt(U)):(Pt=Ot,Mt=te,Zt=Math.sqrt(U/2))}return new ut(Pt/Zt,Mt/Zt)}let j=[];for(let ot=0,St=G.length,yt=St-1,Pt=ot+1;ot<St;ot++,yt++,Pt++)yt===St&&(yt=0),Pt===St&&(Pt=0),j[ot]=ct(G[ot],G[yt],G[Pt]);let B=[],q,Q=j.concat();for(let ot=0,St=V;ot<St;ot++){let yt=N[ot];q=[];for(let Pt=0,Mt=yt.length,Zt=Mt-1,Ot=Pt+1;Pt<Mt;Pt++,Zt++,Ot++)Zt===Mt&&(Zt=0),Ot===Mt&&(Ot=0),q[Pt]=ct(yt[Pt],yt[Zt],yt[Ot]);B.push(q),Q=Q.concat(q)}let _t;if(m===0)_t=Qs.triangulateShape(G,N);else{let ot=[],St=[];for(let yt=0;yt<m;yt++){let Pt=yt/m,Mt=f*Math.cos(Pt*Math.PI/2),Zt=d*Math.sin(Pt*Math.PI/2)+v;for(let Ot=0,te=G.length;Ot<te;Ot++){let ee=tt(G[Ot],j[Ot],Zt);Tt(ee.x,ee.y,-Mt),Pt===0&&ot.push(ee)}for(let Ot=0,te=V;Ot<te;Ot++){let ee=N[Ot];q=B[Ot];let ge=[];for(let U=0,ke=ee.length;U<ke;U++){let re=tt(ee[U],q[U],Zt);Tt(re.x,re.y,-Mt),Pt===0&&ge.push(re)}Pt===0&&St.push(ge)}}_t=Qs.triangulateShape(ot,St)}let k=_t.length,Y=d+v;for(let ot=0;ot<X;ot++){let St=u?tt(A[ot],Q[ot],Y):A[ot];_?(x.copy(T.normals[0]).multiplyScalar(St.x),M.copy(T.binormals[0]).multiplyScalar(St.y),b.copy(S[0]).add(x).add(M),Tt(b.x,b.y,b.z)):Tt(St.x,St.y,0)}for(let ot=1;ot<=h;ot++)for(let St=0;St<X;St++){let yt=u?tt(A[St],Q[St],Y):A[St];_?(x.copy(T.normals[ot]).multiplyScalar(yt.x),M.copy(T.binormals[ot]).multiplyScalar(yt.y),b.copy(S[ot]).add(x).add(M),Tt(b.x,b.y,b.z)):Tt(yt.x,yt.y,p/h*ot)}for(let ot=m-1;ot>=0;ot--){let St=ot/m,yt=f*Math.cos(St*Math.PI/2),Pt=d*Math.sin(St*Math.PI/2)+v;for(let Mt=0,Zt=G.length;Mt<Zt;Mt++){let Ot=tt(G[Mt],j[Mt],Pt);Tt(Ot.x,Ot.y,p+yt)}for(let Mt=0,Zt=N.length;Mt<Zt;Mt++){let Ot=N[Mt];q=B[Mt];for(let te=0,ee=Ot.length;te<ee;te++){let ge=tt(Ot[te],q[te],Pt);_?Tt(ge.x,ge.y+S[h-1].y,S[h-1].x+yt):Tt(ge.x,ge.y,p+yt)}}}ht(),vt();function ht(){let ot=s.length/3;if(u){let St=0,yt=X*St;for(let Pt=0;Pt<k;Pt++){let Mt=_t[Pt];qt(Mt[2]+yt,Mt[1]+yt,Mt[0]+yt)}St=h+m*2,yt=X*St;for(let Pt=0;Pt<k;Pt++){let Mt=_t[Pt];qt(Mt[0]+yt,Mt[1]+yt,Mt[2]+yt)}}else{for(let St=0;St<k;St++){let yt=_t[St];qt(yt[2],yt[1],yt[0])}for(let St=0;St<k;St++){let yt=_t[St];qt(yt[0]+X*h,yt[1]+X*h,yt[2]+X*h)}}n.addGroup(ot,s.length/3-ot,0)}function vt(){let ot=s.length/3,St=0;pt(G,St),St+=G.length;for(let yt=0,Pt=N.length;yt<Pt;yt++){let Mt=N[yt];pt(Mt,St),St+=Mt.length}n.addGroup(ot,s.length/3-ot,1)}function pt(ot,St){let yt=ot.length;for(;--yt>=0;){let Pt=yt,Mt=yt-1;Mt<0&&(Mt=ot.length-1);for(let Zt=0,Ot=h+m*2;Zt<Ot;Zt++){let te=X*Zt,ee=X*(Zt+1),ge=St+Pt+te,U=St+Mt+te,ke=St+Mt+ee,re=St+Pt+ee;At(ge,U,ke,re)}}}function Tt(ot,St,yt){l.push(ot),l.push(St),l.push(yt)}function qt(ot,St,yt){Dt(ot),Dt(St),Dt(yt);let Pt=s.length/3,Mt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Qt(Mt[0]),Qt(Mt[1]),Qt(Mt[2])}function At(ot,St,yt,Pt){Dt(ot),Dt(St),Dt(Pt),Dt(St),Dt(yt),Dt(Pt);let Mt=s.length/3,Zt=y.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);Qt(Zt[0]),Qt(Zt[1]),Qt(Zt[3]),Qt(Zt[1]),Qt(Zt[2]),Qt(Zt[3])}function Dt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function Qt(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ix(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wc[s.type]().fromJSON(s)),new i(n,t.options)}},Px={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],u=t[s*3],f=t[s*3+1],d=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-p),new ut(u,1-d),new ut(v,1-g)]:[new ut(o,1-l),new ut(h,1-p),new ut(f,1-d),new ut(m,1-g)]}};function Ix(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Po=class i extends yc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ar=class i extends _e{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new I,u=new ut,f=new I,d=new I,v=new I,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,d.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(d)}for(let y=0;y<=e;y++){let S=n+y*h*s,_=Math.sin(S),T=Math.cos(S);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*_,p.y=t[M].y,p.z=t[M].x*T,a.push(p.x,p.y,p.z),u.x=y/e,u.y=M/(t.length-1),o.push(u.x,u.y);let x=l[3*M+0]*_,b=l[3*M+1],P=l[3*M+0]*T;c.push(x,b,P)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let _=S+y*t.length,T=_,M=_+t.length,x=_+t.length+1,b=_+1;r.push(T,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var pn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,f=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let S=0;S<c;S++){let _=S*p-r;d.push(_,-y,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),M=y+1+c*g;f.push(S,_,M),f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ie=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new I,u=new I,f=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],S=g/n,_=a+S*o,T=t*Math.cos(_),M=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let P=b/e,A=s+P*r;p.x=-M*Math.cos(A),p.y=T,p.z=M*Math.sin(A),d.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),m.push(P+x,1-S),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let S=h[g][y+1],_=h[g][y],T=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&f.push(S,_,M),(g!==n-1||l<Math.PI)&&f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Un=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new I,f=new I,d=new I;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(f,u).normalize(),h.push(d.x,d.y,d.z),p.push(g/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,y,_),l.push(y,S,_)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ts=class i extends _e{constructor(t=new Eo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ut,h=new I,p=[],u=[],f=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),g()}function m(S){h=t.getPointAt(S/e,h);let _=a.normals[S],T=a.binormals[S];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,b=Math.sin(x),P=-Math.cos(x);l.x=P*_.x+b*T.x,l.y=P*_.y+b*T.y,l.z=P*_.z+b*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let T=(s+1)*(S-1)+(_-1),M=(s+1)*S+(_-1),x=(s+1)*S+_,b=(s+1)*(S-1)+_;d.push(T,M,b),d.push(M,x,b)}}function y(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)c.x=S/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bp(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Bp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function If(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var pr={clone:dr,merge:On},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tc=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Io=class extends Oe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ai=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ac=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cc=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xu:r=t,o=2*e-n;break;case qu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:a=t,l=2*n-e;break;case qu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),v=d*d,m=v*d,g=-u*m+2*u*v-u*d,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*d+1,S=(-1-f)*m+(1.5+f)*v+.5*d,_=f*m-f*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+S*a[l+T]+_*a[p+T];return r}},Pc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Ic=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lc=class extends bs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(n-e)/(s-e),v=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*d;return r}let u=o*2,f=t-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],g=f*u+d*2,y=p[g],S=p[g+1],_=t*u+d*2,T=h[_],M=h[_+1],x=Fx(n,e,y,T,s);r[d]=Nm(x,v,S,M,m)}return r}};function Nm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ux(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Nm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ux(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ec(t.settings)&&(n.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case Vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return Vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ec(this.settings)&&(zp(this.settings.inTangents,t),zp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ec(this.settings)&&(kp(this.settings.inTangents,t),kp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,f=p+n;for(let d=0;d!==n;++d){let v=e[p+d];if(v!==e[u+d]||v!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function kp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=mc;var Ss=class extends ei{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=oo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="color";var Nc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="number";var Uc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ei{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=oo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Fc.prototype.ValueTypeName="vector";var Oc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],d=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Um=new Oc,Bc=class{constructor(t){this.manager=t!==void 0?t:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},or=class extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hu=new ie,Hp=new I,Gp=new I,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hp),Gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nc=new I,ic=new En,Pi=new I,No=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nc,ic,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(nc,ic,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new I,Vp=new ut,Wp=new ut,yn=class extends No{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Vp,Wp),e.subVectors(Wp,Vp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ku=class extends Do{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Uo=class extends ca{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},lr=class extends No{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ju=class extends Do{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new ju}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xr=-90,qr=1,ha=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Xr,qr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Xr,qr,t,e);r.layers=this.layers,this.add(r);let a=new yn(Xr,qr,t,e);a.layers=this.layers,this.add(a);let o=new yn(Xr,qr,t,e);o.layers=this.layers,this.add(o);let l=new yn(Xr,qr,t,e);l.layers=this.layers,this.add(l);let c=new yn(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},zc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Fo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ox.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ox(){this._document.hidden===!1&&this.reset()}var Lf="\\[\\]\\.:\\/",Bx=new RegExp("["+Lf+"]","g"),Df="[^"+Lf+"]",zx="[^"+Lf.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",Df),Hx=/(WCOD+)?/.source.replace("WCOD",zx),Gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Df),Vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Df),Wx=new RegExp("^"+kx+Hx+Gx+Vx+"$"),Xx=["material","materials","bones","map"],sc=["__proto__","constructor","prototype"],Qu=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(t){let e=Wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sc.includes(n)||sc.includes(e.objectIndex)||sc.includes(s)||sc.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Qu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);var zf=class zf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zf.prototype.isMatrix2=!0;var tf=zf;function Nf(i,t,e,n){let s=qx(n);switch(e){case yf:return i*t;case qc:return i*t/s.components*s.byteLength;case Yc:return i*t/s.components*s.byteLength;case Rs:return i*t*2/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case Mf:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case Zc:return i*t*4/s.components*s.byteLength;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case Jc:case jc:return Math.max(i,8)*Math.max(t,8)/2;case th:case eh:case ih:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nh:case Vo:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yh:case Mh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wo:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qx(i){switch(i){case Yn:case gf:return{byteLength:1,components:1};case fa:case xf:case gn:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Si:case Vc:case Fn:return{byteLength:4,components:1};case vf:case _f:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function i0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kx(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,p),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let v=u[f],m=u[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){let m=u[d];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qx=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,fv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,bv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vv=`#ifdef USE_ANISOTROPY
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,Jv=`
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o_=`#if defined( USE_POINTS_UV )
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
#endif`,l_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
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
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`#ifdef USE_MORPHTARGETS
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
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y_=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F_=`float getShadowMask() {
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
}`,O_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j_=`uniform sampler2D t2D;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform float backgroundBlurriness;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,sy=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,ay=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,vy=`#define NORMAL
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
}`,_y=`#define PHONG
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
}`,yy=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,by=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,wy=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Py=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:jx,alphahash_pars_fragment:Qx,alphamap_fragment:tv,alphamap_pars_fragment:ev,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:av,batching_vertex:ov,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:hv,iridescence_fragment:uv,bumpmap_pars_fragment:fv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:xv,color_pars_fragment:vv,color_pars_vertex:_v,color_vertex:yv,common:Mv,defaultnormal_vertex:bv,displacementmap_pars_vertex:Sv,displacementmap_vertex:wv,emissivemap_fragment:Ev,emissivemap_pars_fragment:Tv,colorspace_fragment:Av,colorspace_pars_fragment:Rv,envmap_fragment:Cv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Iv,envmap_pars_vertex:Lv,envmap_physical_pars_fragment:Vv,envmap_vertex:Dv,fog_vertex:Nv,fog_pars_vertex:Uv,fog_fragment:Fv,fog_pars_fragment:Ov,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:zv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Gv,lights_toon_fragment:Wv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:$v,lights_physical_pars_fragment:Zv,lights_fragment_begin:Jv,lights_fragment_maps:Kv,lights_fragment_end:jv,lightprobes_pars_fragment:Qv,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:i_,map_fragment:s_,map_pars_fragment:r_,map_particle_fragment:a_,map_particle_pars_fragment:o_,metalnessmap_fragment:l_,metalnessmap_pars_fragment:c_,morphinstance_vertex:h_,morphcolor_vertex:u_,morphnormal_vertex:f_,morphtarget_pars_vertex:d_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:g_,normal_pars_fragment:x_,normal_pars_vertex:v_,normal_vertex:__,normalmap_pars_fragment:y_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:b_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:w_,opaque_fragment:E_,packing:T_,premultiplied_alpha_fragment:A_,project_vertex:R_,dithering_fragment:C_,dithering_pars_fragment:P_,roughnessmap_fragment:I_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:D_,shadowmap_pars_vertex:N_,shadowmap_vertex:U_,shadowmask_pars_fragment:F_,skinbase_vertex:O_,skinning_pars_vertex:B_,skinning_vertex:z_,skinnormal_vertex:k_,specularmap_fragment:H_,specularmap_pars_fragment:G_,tonemapping_fragment:V_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:q_,uv_pars_fragment:Y_,uv_pars_vertex:$_,uv_vertex:Z_,worldpos_vertex:J_,background_vert:K_,background_frag:j_,backgroundCube_vert:Q_,backgroundCube_frag:ty,cube_vert:ey,cube_frag:ny,depth_vert:iy,depth_frag:sy,distance_vert:ry,distance_frag:ay,equirect_vert:oy,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:hy,meshbasic_vert:uy,meshbasic_frag:fy,meshlambert_vert:dy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:xy,meshnormal_frag:vy,meshphong_vert:_y,meshphong_frag:yy,meshphysical_vert:My,meshphysical_frag:by,meshtoon_vert:Sy,meshtoon_frag:wy,points_vert:Ey,points_frag:Ty,shadow_vert:Ay,shadow_frag:Ry,sprite_vert:Cy,sprite_frag:Py},Jo=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:es});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===ur&&(e.minFilter=Vn),new ha(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ha(1,10,null),this._boxMesh=new Gt(new yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===is||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Om(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ph(i,t,e){return new Jo(i,{minFilter:ur,generateMipmaps:t,type:gn,colorSpace:tr,depthBuffer:e})}function pa(i,t,e){return new Pe({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:mn,blending:es,depthTest:!1,depthWrite:!1})}function Fm(i){return pa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Om(i){return pa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Iy=256,Bm=256,Ly=512,Gf=class{constructor(t){this._cubeMapGenerator=new Ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),Iy),o=Math.min(2*a,Bm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ph(a,!1,!1),n.texture.minFilter=Vn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dy());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===is||t.mapping===As?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qo(s),Bm),Ly);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dy(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},zi={basic:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:On([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:On([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:On([Nt.points,Nt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:On([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:On([Nt.common,Nt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:On([Nt.sprite,Nt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:On([Nt.common,Nt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:On([Nt.lights,Nt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};zi.physical={uniforms:On([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Ah={r:0,b:0,g:0},Ny=new ie,s0=new se;s0.set(-1,0,0,0,1,0,0,0,1);function Uy(i,t,e,n,s,r){let a=new It(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,f=new WeakMap,d=null;function v(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===is||x===As||x===Oo||x===Bo)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new Gf(i)),x.renderTarget=d.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let M=!1,x=v(T);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new Gt(new yi(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:dr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(s0),c.material.toneMapped=ve.getTransfer(x.colorSpace)!==Ae,(h!==x||p!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Gt(new pn(2,2),new Pe({name:"BackgroundMaterial",uniforms:dr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ve.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,M){T.getRGB(Ah,If(i)),e.buffers.color.setClear(Ah.r,Ah.g,Ah.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:g,addToRenderList:y,dispose:_}}function Fy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,z,D,V,G){let tt=!1,X=p(N,V,D,z);r!==X&&(r=X,c(r.object)),tt=f(N,V,D,G),tt&&d(N,V,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,_(N,z,D,V),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,z,D,V){let G=V.wireframe===!0,tt=n[z.id];tt===void 0&&(tt={},n[z.id]=tt);let X=N.isInstancedMesh===!0?N.id:0,ct=tt[X];ct===void 0&&(ct={},tt[X]=ct);let j=ct[D.id];j===void 0&&(j={},ct[D.id]=j);let B=j[G];return B===void 0&&(B=u(l()),j[G]=B),B}function u(N){let z=[],D=[],V=[];for(let G=0;G<e;G++)z[G]=0,D[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:V,object:N,attributes:{},index:null}}function f(N,z,D,V){let G=r.attributes,tt=z.attributes,X=0,ct=D.getAttributes();for(let j in ct)if(ct[j].location>=0){let q=G[j],Q=tt[j];if(Q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function d(N,z,D,V){let G={},tt=z.attributes,X=0,ct=D.getAttributes();for(let j in ct)if(ct[j].location>=0){let q=tt[j];q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),G[j]=Q,X++}r.attributes=G,r.attributesNum=X,r.index=V}function v(){let N=r.newAttributes;for(let z=0,D=N.length;z<D;z++)N[z]=0}function m(N){g(N,0)}function g(N,z){let D=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;D[N]=1,V[N]===0&&(i.enableVertexAttribArray(N),V[N]=1),G[N]!==z&&(i.vertexAttribDivisor(N,z),G[N]=z)}function y(){let N=r.newAttributes,z=r.enabledAttributes;for(let D=0,V=z.length;D<V;D++)z[D]!==N[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function S(N,z,D,V,G,tt,X){X===!0?i.vertexAttribIPointer(N,z,D,G,tt):i.vertexAttribPointer(N,z,D,V,G,tt)}function _(N,z,D,V){v();let G=V.attributes,tt=D.getAttributes(),X=z.defaultAttributeValues;for(let ct in tt){let j=tt[ct];if(j.location>=0){let B=G[ct];if(B===void 0&&(ct==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),ct==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let q=B.normalized,Q=B.itemSize,_t=t.get(B);if(_t===void 0)continue;let k=_t.buffer,Y=_t.type,ht=_t.bytesPerElement,vt=Y===i.INT||Y===i.UNSIGNED_INT||B.gpuType===Vc;if(B.isInterleavedBufferAttribute){let pt=B.data,Tt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,qt=B.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let At=0;At<j.locationSize;At++)g(j.location+At,pt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let At=0;At<j.locationSize;At++)m(j.location+At);i.bindBuffer(i.ARRAY_BUFFER,k);for(let At=0;At<j.locationSize;At++)S(j.location+At,Q/j.locationSize,Y,q,Tt*ht,(qt+Q/j.locationSize*At)*ht,vt)}else{if(B.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)g(j.location+pt,B.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let pt=0;pt<j.locationSize;pt++)m(j.location+pt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let pt=0;pt<j.locationSize;pt++)S(j.location+pt,Q/j.locationSize,Y,q,Q*ht,Q/j.locationSize*pt*ht,vt)}}else if(X!==void 0){let q=X[ct];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(j.location,q);break;case 3:i.vertexAttrib3fv(j.location,q);break;case 4:i.vertexAttrib4fv(j.location,q);break;default:i.vertexAttrib1fv(j.location,q)}}}}y()}function T(){P();for(let N in n){let z=n[N];for(let D in z){let V=z[D];for(let G in V){let tt=V[G];for(let X in tt)h(tt[X].object),delete tt[X];delete V[G]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let D in z){let V=z[D];for(let G in V){let tt=V[G];for(let X in tt)h(tt[X].object),delete tt[X];delete V[G]}}delete n[N.id]}function x(N){for(let z in n){let D=n[z];for(let V in D){let G=D[V];if(G[N.id]===void 0)continue;let tt=G[N.id];for(let X in tt)h(tt[X].object),delete tt[X];delete G[N.id]}}}function b(N){for(let z in n){let D=n[z],V=N.isInstancedMesh===!0?N.id:0,G=D[V];if(G!==void 0){for(let tt in G){let X=G[tt];for(let ct in X)h(X[ct].object),delete X[ct];delete G[tt]}delete D[V],Object.keys(D).length===0&&delete n[z]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Oy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function By(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==li&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==Fn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:M}}function zy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xi,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,f){let d=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,S=y*4,_=g.clippingState||null;l.value=_,_=h(d,u,S,f);for(let T=0;T!==S;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,f,d){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=f;S!==v;++S,_+=4)a.copy(p[S]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var zm=256,ky=3,Hy=20,r0=256,a0=16,Gy=3,Vy=new I,Wy=new It,Ih=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Wy));let m=new ha(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zm,qo(t))}_fromTexture(t,e){t.mapping===is||t.mapping===As?this._setSize(t.image.length===0?zm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ph(t,!1,!1),n=Math.log2(t)-ky;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xy(),this._integrationMaterial=qy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/a0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(r0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Xy(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r0}u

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
	`)}function qy(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function Yy(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hy}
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
	`)}function $y(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Oo||f===Bo)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let v=new Jo(d.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Oo||f===Bo,v=f===is||f===As;if(d||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ih(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return d&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ih(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Oo?u.mapping=is:f===Bo&&(u.mapping=As),u}function l(u){let f=0,d=6;for(let v=0;v<d;v++)u[v]!==void 0&&f++;return f===d}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Zy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function Jy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function p(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,S=m.count>=65535?ea:vs,_=new S(Math.ceil(y/3)*6,1),T=_.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,P=0;b<y;b+=3){let A=x[b+0],N=x[b+1],z=x[b+2];T[P++]=A,T[P++]=N,T[P++]=N,T[P++]=z,T[P++]=z,T[P++]=A}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let P=x+0,A=x+1,N=x+2;T[b++]=P,T[b++]=A,T[b++]=A,T[b++]=N,T[b++]=N,T[b++]=P}}_.version=g;let M=r.get(d);M&&t.remove(M),r.set(d,_)}function u(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&p(d)}else p(d);return r.get(d)}function f(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ky(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),e.update(u,n,f))}function h(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qy(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),d===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*p),x=new uo(M,_,T,p);x.type=Fn,x.needsUpdate=!0;let b=S*4;for(let A=0;A<p;A++){let N=m[A],z=g[A],D=y[A],V=_*T*4*A;for(let G=0;G<N.count;G++){let tt=G*b;f===!0&&(s.fromBufferAttribute(N,G),M[V+tt+0]=s.x,M[V+tt+1]=s.y,M[V+tt+2]=s.z,M[V+tt+3]=0),d===!0&&(s.fromBufferAttribute(z,G),M[V+tt+4]=s.x,M[V+tt+5]=s.y,M[V+tt+6]=s.z,M[V+tt+7]=0),v===!0&&(s.fromBufferAttribute(D,G),M[V+tt+8]=s.x,M[V+tt+9]=s.y,M[V+tt+10]=s.z,M[V+tt+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:x,size:new ut(_,T)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function t1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var e1={[of]:"LINEAR_TONE_MAPPING",[lf]:"REINHARD_TONE_MAPPING",[cf]:"CINEON_TONE_MAPPING",[hf]:"ACES_FILMIC_TONE_MAPPING",[ff]:"AGX_TONE_MAPPING",[df]:"NEUTRAL_TONE_MAPPING",[uf]:"CUSTOM_TONE_MAPPING"};function n1(i,t,e,n,s,r){let a=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let p=new Tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Gt(h,p),f=new lr(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,y=null,S=[],_=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<S.length;b++){let P=S[b];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new Je(x,b,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(x,b,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ji(x,b),r===!0&&(c.format=Fi,c.type=fr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<S.length;A++){let N=S[A];N.setSize&&N.setSize(x,b),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===oi&&S.length===0)return!1;if(y=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return _===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=oi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let P=a,A=o;for(let N=0;N<S.length;N++){let z=S[N];z.enabled!==!1&&(z.render(M,A,P,b),z.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(d!==M.outputColorSpace||v!==M.toneMapping){d=M.outputColorSpace,v=M.toneMapping,p.defines={},ve.getTransfer(d)===Ae&&(p.defines.SRGB_TRANSFER="");let N=e1[v];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var o0=new Wn,l0=new ji(1,1),c0=new yo(1),h0=new uo,u0=new vc,f0=new _o,km=[],Hm=[],Gm=new Float32Array(16),Vm=new Float32Array(9),Wm=new Float32Array(4);function ma(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=km[s];if(r===void 0&&(r=new Float32Array(s),km[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dh(i,t){let e=Hm[t];e===void 0&&(e=new Int32Array(t),Hm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function o1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Wm.set(n),i.uniformMatrix2fv(this.addr,!1,Wm),vn(e,n)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Vm.set(n),i.uniformMatrix3fv(this.addr,!1,Vm),vn(e,n)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Gm.set(n),i.uniformMatrix4fv(this.addr,!1,Gm),vn(e,n)}}function h1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function p1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function Nh(i){return i.version===0&&(i.compareFunction=wf,i.needsUpdate=!0),i}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nh(l0):r=o0,e.setTexture2D(t||r,s)}function _1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||u0,s)}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nh(c0):r=f0,e.setTextureCube(t||r,s)}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||h0,s)}function b1(i){switch(i){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}function S1(i,t){i.uniform1fv(this.addr,t)}function w1(i,t){let e=ma(t,this.size,2);i.uniform2fv(this.addr,e)}function E1(i,t){let e=ma(t,this.size,3);i.uniform3fv(this.addr,e)}function T1(i,t){let e=ma(t,this.size,4);i.uniform4fv(this.addr,e)}function A1(i,t){let e=ma(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R1(i,t){let e=ma(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C1(i,t){let e=ma(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P1(i,t){i.uniform1iv(this.addr,t)}function I1(i,t){i.uniform2iv(this.addr,t)}function L1(i,t){i.uniform3iv(this.addr,t)}function D1(i,t){i.uniform4iv(this.addr,t)}function N1(i,t){i.uniform1uiv(this.addr,t)}function U1(i,t){i.uniform2uiv(this.addr,t)}function F1(i,t){i.uniform3uiv(this.addr,t)}function O1(i,t){i.uniform4uiv(this.addr,t)}function B1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nh(l0):a=o0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function z1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||u0,r[a])}function k1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nh(c0):a=f0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||h0,r[a])}function G1(i){switch(i){case 5126:return S1;case 35664:return w1;case 35665:return E1;case 35666:return T1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return N1;case 36294:return U1;case 36295:return F1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return H1}}var Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b1(e.type)}},Wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}},Xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kf=/(\w+)(\])?(\[|\.)?/g;function Xm(i,t){i.seq.push(t),i.map[t.id]=t}function V1(i,t,e){let n=i.name,s=n.length;for(kf.lastIndex=0;;){let r=kf.exec(n),a=kf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xm(e,c===void 0?new Vf(o,i,t):new Wf(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Xf(o),Xm(e,p)),e=p}}}var da=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);V1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W1=37297,X1=0;function q1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ym=new se;function Y1(i){ve._getMatrix(Ym,ve.workingColorSpace,i);let t=`mat3( ${Ym.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $m(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q1(i.getShaderSource(t),o)}else return r}function $1(i,t){let e=Y1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z1={[of]:"Linear",[lf]:"Reinhard",[cf]:"Cineon",[hf]:"ACESFilmic",[ff]:"AgX",[df]:"Neutral",[uf]:"Custom"};function J1(i,t){let e=Z1[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rh=new I;function K1(){ve.getLuminanceCoefficients(Rh);let i=Rh.x.toFixed(4),t=Rh.y.toFixed(4),e=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function Q1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zo(i){return i!==""}function Zm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(i){return i.replace(eM,nM)}function nM(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qf(e)}var iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(i){return i.replace(iM,sM)}function sM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var rM={[cr]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function aM(i){return rM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oM={[As]:"ENVMAP_MODE_REFRACTION"};function lM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":oM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cM={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[fm]:"ENVMAP_BLENDING_MIX",[dm]:"ENVMAP_BLENDING_ADD"};function hM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cM[i.combine]||"ENVMAP_BLENDING_NONE"}function uM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=aM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lM(e),p=hM(e),u=j1(e),f=Q1(r),d=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Zo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Zo).join(`
`),m.length>0&&(m+=`
`)):(v=[jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),m=[jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?ue.tonemapping_pars_fragment:"",e.toneMapping!==oi?J1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,$1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),a=qf(a),a=Zm(a,e),a=Jm(a,e),o=qf(o),o=Zm(o,e),o=Jm(o,e),a=Km(a),o=Km(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,S=g+m+o,_=qm(s,s.VERTEX_SHADER,y),T=qm(s,s.FRAGMENT_SHADER,S);s.attachShader(d,_),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(d)||"",z=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(T)||"",V=N.trim(),G=z.trim(),tt=D.trim(),X=!0,ct=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,_,T);else{let j=$m(s,_,"vertex"),B=$m(s,T,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+j+`
`+B)}else V!==""?Jt("WebGLProgram: Program Info Log:",V):(G===""||tt==="")&&(ct=!1);ct&&(A.diagnostics={runnable:X,programLog:V,vertexShader:{log:G,prefix:v},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(_),s.deleteShader(T),x=new da(s,d),b=tM(s,d)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(d,W1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=T,this}var fM=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $f(t),e.set(t,n)),n}},$f=class{constructor(t){this.id=fM++,this.code=t,this.usedTimes=0}};function dM(i){return i===Rs||i===Vo||i===Wo}function pM(i,t,e,n,s,r){let a=new fo,o=new Yf,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,b,P,A,N,z){let D=A.fog,V=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||G,tt),ct=u[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let B=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,q=B!==void 0?B.length:0,Q=0;V.morphAttributes.position!==void 0&&(Q=1),V.morphAttributes.normal!==void 0&&(Q=2),V.morphAttributes.color!==void 0&&(Q=3);let _t,k,Y,ht;if(ct){let Lt=zi[ct];_t=Lt.vertexShader,k=Lt.fragmentShader}else{_t=x.vertexShader,k=x.fragmentShader;let Lt=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,Lt,he),Y=Lt.id,ht=he.id}let vt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,qt=N.isBatchedMesh===!0,At=!!x.map,Dt=!!x.matcap,Qt=!!X,ot=Qt&&X.isPMREMTexture===!0,St=!!x.aoMap,yt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Zt=!!x.displacementMap,Ot=!!x.emissiveMap,te=!!x.metalnessMap,ee=!!x.roughnessMap,ge=x.anisotropy>0,U=x.clearcoat>0,ke=x.diffuseRoughness>0,re=x.dispersion>0,ye=x.retroreflectivity>0,wt=x.iridescence>0,Te=x.sheen>0,kt=x.transmission>0,Yt=ge&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,w=U&&!!x.clearcoatNormalMap,$=U&&!!x.clearcoatRoughnessMap,mt=ke&&!!x.diffuseRoughnessMap,at=wt&&!!x.iridescenceMap,Et=wt&&!!x.iridescenceThicknessMap,L=Te&&!!x.sheenColorMap,F=Te&&!!x.sheenRoughnessMap,H=!!x.specularMap,rt=!!x.specularColorMap,ft=!!x.specularIntensityMap,C=kt&&!!x.transmissionMap,Z=kt&&!!x.thicknessMap,it=!!x.gradientMap,dt=!!x.alphaMap,gt=x.alphaTest>0,bt=!!x.alphaHash,Wt=!!x.extensions,xt=oi;x.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let ae=ot?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Vt={shaderID:ct,shaderType:x.type,shaderName:x.name,vertexShader:_t,fragmentShader:k,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:qt,batchingColor:qt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Dt,envMap:Qt,envMapMode:Qt&&X.mapping,envMapPMREM:ot,envMapMaxLod:ot?ae.length-1:null,envMapSize:ot?ae[0].width:null,aoMap:St,lightMap:yt,bumpMap:Pt,normalMap:Mt,displacementMap:Zt,emissiveMap:Ot,normalMapObjectSpace:Mt&&x.normalMapType===xm,normalMapTangentSpace:Mt&&x.normalMapType===Xo,packedNormalMap:Mt&&x.normalMapType===Xo&&dM(x.normalMap.format),metalnessMap:te,roughnessMap:ee,anisotropy:ge,anisotropyMap:Yt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:ke,diffuseRoughnessMap:mt,dispersion:re,retroreflection:ye,iridescence:wt,iridescenceMap:at,iridescenceThicknessMap:Et,sheen:Te,sheenColorMap:L,sheenRoughnessMap:F,specularMap:H,specularColorMap:rt,specularIntensityMap:ft,transmission:kt,transmissionMap:C,thicknessMap:Z,gradientMap:it,opaque:x.transparent===!1&&x.blending===ns&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:bt,combine:x.combine,mapUv:At&&f(x.map.channel),aoMapUv:St&&f(x.aoMap.channel),lightMapUv:yt&&f(x.lightMap.channel),bumpMapUv:Pt&&f(x.bumpMap.channel),normalMapUv:Mt&&f(x.normalMap.channel),displacementMapUv:Zt&&f(x.displacementMap.channel),emissiveMapUv:Ot&&f(x.emissiveMap.channel),metalnessMapUv:te&&f(x.metalnessMap.channel),roughnessMapUv:ee&&f(x.roughnessMap.channel),anisotropyMapUv:Yt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:L&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:F&&f(x.sheenRoughnessMap.channel),specularMapUv:H&&f(x.specularMap.channel),specularColorMapUv:rt&&f(x.specularColorMap.channel),specularIntensityMapUv:ft&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Mt||ge),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(At||dt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=u[x.type],P;if(b){let A=zi[b];P=pr.clone(A.uniforms)}else P=x.uniforms;return P}function S(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new uM(i,b,x,s),c.push(P),h.set(b,P)),P}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:M}}function mM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function t0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,d,v,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:d,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=d,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,f,d,v,m,g,y){y.reversedDepth===!0&&(m=-m);let S=o(u,f,d,v,m,g);d.transmission>0?n.push(S):d.transparent===!0?s.push(S):e.push(S)}function c(u,f,d,v,m,g){let y=o(u,f,d,v,m,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||gM),n.length>1&&n.sort(f||Qm),s.length>1&&s.sort(f||Qm)}function p(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function xM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new t0,i.set(n,[a])):s>=r.length?(a=new t0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function _M(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yM=0;function MM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bM(i){let t=new vM,e=_M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ie,a=new ie;function o(c){let h=0,p=0,u=0,f=0,d=0,v=0,m=0,g=0,y=0,S=0,_=0,T=0,M=0,x=0,b=0,P=0;c.sort(MM);for(let N=0,z=c.length;N<z;N++){let D=c[N],V=D.color,G=D.intensity,tt=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Rs?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*G,p+=V.g*G,u+=V.b*G;else if(D.isSunLight){let ct=t.get(D);if(ct.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,B=e.get(D);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[d]=B,n.sunShadowMap[d]=X;let q=j.getViewportCount();for(let Q=0;Q<q;Q++)n.sunShadowMatrix[v+Q]=j.getMatrix(Q),n.sunShadowCascade[v+Q]=j._cascadeData[Q];v+=q,d++}n.sun[f]=ct,f++}else if(D.isDirectionalLight){let ct=t.get(D);if(ct.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,B=e.get(D);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=ct,m++}else if(D.isSpotLight){let ct=t.get(D);ct.position.setFromMatrixPosition(D.matrixWorld),ct.color.copy(V).multiplyScalar(G),ct.distance=tt,ct.coneCos=Math.cos(D.angle),ct.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ct.decay=D.decay,n.spot[y]=ct;let j=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,j.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[y]=j.matrix,D.castShadow){let B=e.get(D);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=X,x++}y++}else if(D.isRectAreaLight){let ct=t.get(D);ct.color.copy(V).multiplyScalar(G),ct.halfWidth.set(D.width*.5,0,0),ct.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=ct,S++}else if(D.isPointLight){let ct=t.get(D);if(ct.color.copy(D.color).multiplyScalar(D.intensity),ct.distance=D.distance,ct.decay=D.decay,D.castShadow){let j=D.shadow,B=e.get(D);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=ct,g++}else if(D.isHemisphereLight){let ct=t.get(D);ct.skyColor.copy(D.color).multiplyScalar(G),ct.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[_]=ct,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==_||A.numSunShadows!==d||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=_,A.numSunShadows=d,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=b,n.version=yM++)}function l(c,h){let p=0,u=0,f=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),p++}else if(_.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(_.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function e0(i){let t=new bM(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function SM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new e0(i),t.set(s,[o])):r>=a.length?(o=new e0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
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
}`,TM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],AM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],n0=new ie,$o=new I,Hf=new I;function RM(i,t,e){let n=new _s,s=new ut,r=new ut,a=new me,o=new Ac,l=new Rc,c={},h=e.maxTextureSize,p={[Ts]:mn,[mn]:Ts,[Be]:Be},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:wM,fragmentShader:EM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new _e;d.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Gt(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(M,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Yp&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(es),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(G=>G.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,G=M.length;V<G;V++){let tt=M[V],X=tt.shadow;if(X===void 0){Jt("WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ct=X.getFrameExtents();s.multiply(ct),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,X.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ua){if(tt.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Je(s.x,s.y,{format:Rs,type:gn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),X.map.texture.name=tt.name+".shadowMap",X.map.depthTexture=new ji(s.x,s.y,Fn),X.map.depthTexture.name=tt.name+".shadowMapDepth",X.map.depthTexture.format=Li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ze,X.map.depthTexture.magFilter=Ze}else tt.isPointLight?(X.map=new Jo(s.x),X.map.depthTexture=new yo(s.x,Si)):(X.map=new Je(s.x,s.y),X.map.depthTexture=new ji(s.x,s.y,Si)),X.map.depthTexture.name=tt.name+".shadowMap",X.map.depthTexture.format=Li,this.type===cr?(X.map.depthTexture.compareFunction=j?Sf:bf,X.map.depthTexture.minFilter=Vn,X.map.depthTexture.magFilter=Vn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ze,X.map.depthTexture.magFilter=Ze);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let B=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();tt.isPointLight!==!0&&X.updateMatrices(tt,b);let q=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Q=0;Q<B;Q++){let _t=X.getCamera(Q);if(tt.isPointLight){let k=X.camera,Y=X.matrix,ht=tt.distance||k.far;ht!==k.far&&(k.far=ht,k.updateProjectionMatrix()),$o.setFromMatrixPosition(tt.matrixWorld),k.position.copy($o),Hf.copy(k.position),Hf.add(TM[Q]),k.up.copy(AM[Q]),k.lookAt(Hf),k.updateMatrixWorld(),Y.makeTranslation(-$o.x,-$o.y,-$o.z),n0.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X._frustum.setFromProjectionMatrix(n0,k.coordinateSystem,k.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(X.map),i.clear());let k=X.getViewport(Q);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),z.viewport(a)}n=X.getFrustum(Q),_(x,b,_t,tt,q,this.type)}X.isPointLightShadow!==!0&&this.type===ua&&y(X,b),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,A,N)};function y(M,x){let b=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Je(s.x,s.y,{format:Rs,type:gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,f,v,null)}function S(M,x,b,P){let A=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=A.uuid,D=x.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let G=V[D];G===void 0&&(G=A.clone(),V[D]=G,x.addEventListener("dispose",T)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,P===ua?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:p[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=i.properties.get(A);z.light=b}return A}function _(M,x,b,P,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===ua)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let V=t.update(M),G=M.material;if(Array.isArray(G)){let tt=V.groups;for(let X=0,ct=tt.length;X<ct;X++){let j=tt[X],B=G[j.materialIndex];if(B&&B.visible){let q=S(M,B,P,N);M.onBeforeShadow(i,M,x,b,V,q,j),i.renderBufferDirect(b,null,V,q,M,j),M.onAfterShadow(i,M,x,b,V,q,j)}}}else if(G.visible){let tt=S(M,G,P,N);M.onBeforeShadow(i,M,x,b,V,tt,null),i.renderBufferDirect(b,null,V,tt,M,null),M.onAfterShadow(i,M,x,b,V,tt,null)}}let D=M.children;for(let V=0,G=D.length;V<G;V++)_(D[V],x,b,P,A,N)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],A=M.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function CM(i,t){function e(){let C=!1,Z=new me,it=null,dt=new me(0,0,0,0);return{setMask:function(gt){it!==gt&&!C&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){C=gt},setClear:function(gt,bt,Wt,xt,ae){ae===!0&&(gt*=xt,bt*=xt,Wt*=xt),Z.set(gt,bt,Wt,xt),dt.equals(Z)===!1&&(i.clearColor(gt,bt,Wt,xt),dt.copy(Z))},reset:function(){C=!1,it=null,dt.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,it=null,dt=null,gt=null;return{setReversed:function(bt){if(Z!==bt){let Wt=t.get("EXT_clip_control");bt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Z=bt;let xt=gt;gt=null,this.setClear(xt)}},getReversed:function(){return Z},setTest:function(bt){bt?pt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(bt){it!==bt&&!C&&(i.depthMask(bt),it=bt)},setFunc:function(bt){if(Z&&(bt=Am[bt]),dt!==bt){switch(bt){case oc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=bt}},setLocked:function(bt){C=bt},setClear:function(bt){gt!==bt&&(gt=bt,Z&&(bt=1-bt),i.clearDepth(bt))},reset:function(){C=!1,it=null,dt=null,gt=null,Z=!1}}}function s(){let C=!1,Z=null,it=null,dt=null,gt=null,bt=null,Wt=null,xt=null,ae=null;return{setTest:function(Vt){C||(Vt?pt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Vt){Z!==Vt&&!C&&(i.stencilMask(Vt),Z=Vt)},setFunc:function(Vt,Lt,he){(it!==Vt||dt!==Lt||gt!==he)&&(i.stencilFunc(Vt,Lt,he),it=Vt,dt=Lt,gt=he)},setOp:function(Vt,Lt,he){(bt!==Vt||Wt!==Lt||xt!==he)&&(i.stencilOp(Vt,Lt,he),bt=Vt,Wt=Lt,xt=he)},setLocked:function(Vt){C=Vt},setClear:function(Vt){ae!==Vt&&(i.clearStencil(Vt),ae=Vt)},reset:function(){C=!1,Z=null,it=null,dt=null,gt=null,bt=null,Wt=null,xt=null,ae=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},f=new WeakMap,d=[],v=null,m=!1,g=null,y=null,S=null,_=null,T=null,M=null,x=null,b=new It(0,0,0),P=0,A=!1,N=null,z=null,D=null,V=null,G=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ct=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=ct>=1):j.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=ct>=2);let B=null,q={},Q=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),k=new me().fromArray(Q),Y=new me().fromArray(_t);function ht(C,Z,it,dt){let gt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(C,bt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<it;Wt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(Z+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return bt}let vt={};vt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc($r),Mt(!1),Zt(ef),pt(i.CULL_FACE),yt(es);function pt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Tt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function qt(C,Z){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[C]===Z?!1:(i.bindFramebuffer(C,Z),u[C]=Z,!0)}function At(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Dt(C,Z){let it=d,dt=!1;if(C){it=f.get(Z),it===void 0&&(it=[],f.set(Z,it));let gt=C.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Wt=gt.length;bt<Wt;bt++)it[bt]=i.COLOR_ATTACHMENT0+bt;it.length=gt.length,dt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,dt=!0);dt&&i.drawBuffers(it)}function Qt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let ot={[hr]:i.FUNC_ADD,[Zp]:i.FUNC_SUBTRACT,[Jp]:i.FUNC_REVERSE_SUBTRACT};ot[Kp]=i.MIN,ot[jp]=i.MAX;let St={[Qp]:i.ZERO,[tm]:i.ONE,[em]:i.SRC_COLOR,[rf]:i.SRC_ALPHA,[om]:i.SRC_ALPHA_SATURATE,[rm]:i.DST_COLOR,[im]:i.DST_ALPHA,[nm]:i.ONE_MINUS_SRC_COLOR,[af]:i.ONE_MINUS_SRC_ALPHA,[am]:i.ONE_MINUS_DST_COLOR,[sm]:i.ONE_MINUS_DST_ALPHA,[lm]:i.CONSTANT_COLOR,[cm]:i.ONE_MINUS_CONSTANT_COLOR,[hm]:i.CONSTANT_ALPHA,[um]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(C,Z,it,dt,gt,bt,Wt,xt,ae,Vt){if(C===es){m===!0&&(Tt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),C!==$p){if(C!==g||Vt!==A){if((y!==hr||T!==hr)&&(i.blendEquation(i.FUNC_ADD),y=hr,T=hr),Vt)switch(C){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",C);break}else switch(C){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nf:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",C);break}S=null,_=null,M=null,x=null,b.set(0,0,0),P=0,g=C,A=Vt}return}gt=gt||Z,bt=bt||it,Wt=Wt||dt,(Z!==y||gt!==T)&&(i.blendEquationSeparate(ot[Z],ot[gt]),y=Z,T=gt),(it!==S||dt!==_||bt!==M||Wt!==x)&&(i.blendFuncSeparate(St[it],St[dt],St[bt],St[Wt]),S=it,_=dt,M=bt,x=Wt),(xt.equals(b)===!1||ae!==P)&&(i.blendColor(xt.r,xt.g,xt.b,ae),b.copy(xt),P=ae),g=C,A=!1}function Pt(C,Z){C.side===Be?Tt(i.CULL_FACE):pt(i.CULL_FACE);let it=C.side===mn;Z&&(it=!it),Mt(it),C.blending===ns&&C.transparent===!1?yt(es):yt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;o.setTest(dt),dt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),te(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Zt(C){C!==Xp?(pt(i.CULL_FACE),C!==z&&(C===ef?i.cullFace(i.BACK):C===qp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),z=C}function Ot(C){C!==D&&(X&&i.lineWidth(C),D=C)}function te(C,Z,it){C?(pt(i.POLYGON_OFFSET_FILL),(V!==Z||G!==it)&&(V=Z,G=it,a.getReversed()&&(Z=-Z,it=-it),i.polygonOffset(Z,it))):Tt(i.POLYGON_OFFSET_FILL)}function ee(C){C?pt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function ge(C){C===void 0&&(C=i.TEXTURE0+tt-1),B!==C&&(i.activeTexture(C),B=C)}function U(C,Z,it){it===void 0&&(B===null?it=i.TEXTURE0+tt-1:it=B);let dt=q[it];dt===void 0&&(dt={type:void 0,texture:void 0},q[it]=dt),(dt.type!==C||dt.texture!==Z)&&(B!==it&&(i.activeTexture(it),B=it),i.bindTexture(C,Z||vt[C]),dt.type=C,dt.texture=Z)}function ke(){let C=q[B];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function wt(){try{i.texSubImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function Te(){try{i.texSubImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function R(){try{i.texStorage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function $(){try{i.texImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function mt(){try{i.texImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function at(C){return p[C]!==void 0?p[C]:i.getParameter(C)}function Et(C,Z){p[C]!==Z&&(i.pixelStorei(C,Z),p[C]=Z)}function L(C){k.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),k.copy(C))}function F(C){Y.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Y.copy(C))}function H(C,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let dt=it.get(C);dt===void 0&&(dt=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,dt,dt),it.set(C,dt))}function rt(C,Z,it){let gt=c.get(Z).get(C);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},B=null,q={},u={},l={},f=new WeakMap,d=[],v=null,m=!1,g=null,y=null,S=null,_=null,T=null,M=null,x=null,b=new It(0,0,0),P=0,A=!1,N=null,z=null,D=null,V=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Tt,bindFramebuffer:qt,getBoundFramebuffer:At,drawBuffers:Dt,useProgram:Qt,setBlending:yt,setMaterial:Pt,setFlipSided:Mt,setCullFace:Zt,setLineWidth:Ot,setPolygonOffset:te,setScissorTest:ee,activeTexture:ge,bindTexture:U,unbindTexture:ke,compressedTexImage2D:re,compressedTexImage3D:ye,texImage2D:$,texImage3D:mt,pixelStorei:Et,getParameter:at,updateUBOMapping:H,uniformBlockBinding:rt,texStorage2D:R,texStorage3D:w,texSubImage2D:wt,texSubImage3D:Te,compressedTexSubImage2D:kt,compressedTexSubImage3D:Yt,scissor:L,viewport:F,reset:ft}}function PM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,p=new Set,u,f=new WeakMap,d=new Set,v=new FinalizationRegistry(R=>d.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):co("canvas")}function y(R,w,$){let mt=1,at=Yt(R);if((at.width>$||at.height>$)&&(mt=$/Math.max(at.width,at.height)),mt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Et=Math.floor(mt*at.width),L=Math.floor(mt*at.height);u===void 0&&(u=g(Et,L));let F=w?g(Et,L):u;return F.width=Et,F.height=L,F.getContext("2d").drawImage(R,0,0,Et,L),Jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Et+"x"+L+")."),F}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function S(R){return R.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,$,mt,at,Et=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let L;mt&&(L=t.get("EXT_texture_norm16"),L||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=w;if(w===i.RED&&($===i.FLOAT&&(F=i.R32F),$===i.HALF_FLOAT&&(F=i.R16F),$===i.UNSIGNED_BYTE&&(F=i.R8),$===i.UNSIGNED_SHORT&&L&&(F=L.R16_EXT),$===i.SHORT&&L&&(F=L.R16_SNORM_EXT)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.R8UI),$===i.UNSIGNED_SHORT&&(F=i.R16UI),$===i.UNSIGNED_INT&&(F=i.R32UI),$===i.BYTE&&(F=i.R8I),$===i.SHORT&&(F=i.R16I),$===i.INT&&(F=i.R32I)),w===i.RG&&($===i.FLOAT&&(F=i.RG32F),$===i.HALF_FLOAT&&(F=i.RG16F),$===i.UNSIGNED_BYTE&&(F=i.RG8),$===i.UNSIGNED_SHORT&&L&&(F=L.RG16_EXT),$===i.SHORT&&L&&(F=L.RG16_SNORM_EXT)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RG8UI),$===i.UNSIGNED_SHORT&&(F=i.RG16UI),$===i.UNSIGNED_INT&&(F=i.RG32UI),$===i.BYTE&&(F=i.RG8I),$===i.SHORT&&(F=i.RG16I),$===i.INT&&(F=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RGB8UI),$===i.UNSIGNED_SHORT&&(F=i.RGB16UI),$===i.UNSIGNED_INT&&(F=i.RGB32UI),$===i.BYTE&&(F=i.RGB8I),$===i.SHORT&&(F=i.RGB16I),$===i.INT&&(F=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),$===i.UNSIGNED_INT&&(F=i.RGBA32UI),$===i.BYTE&&(F=i.RGBA8I),$===i.SHORT&&(F=i.RGBA16I),$===i.INT&&(F=i.RGBA32I)),w===i.RGB&&($===i.UNSIGNED_SHORT&&L&&(F=L.RGB16_EXT),$===i.SHORT&&L&&(F=L.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),w===i.RGBA){let H=Et?lo:ve.getTransfer(at);$===i.FLOAT&&(F=i.RGBA32F),$===i.HALF_FLOAT&&(F=i.RGBA16F),$===i.UNSIGNED_BYTE&&(F=H===Ae?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&L&&(F=L.RGBA16_EXT),$===i.SHORT&&L&&(F=L.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function x(R,w){let $;return R?w===null||w===Si||w===fr?$=i.DEPTH24_STENCIL8:w===Fn?$=i.DEPTH32F_STENCIL8:w===fa&&($=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Si||w===fr?$=i.DEPTH_COMPONENT24:w===Fn?$=i.DEPTH_COMPONENT32F:w===fa&&($=i.DEPTH_COMPONENT16),$}function b(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ze&&R.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){let w=new WeakRef(R);n.get(R).__ref=w,d.add(w),v.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(d.delete(w),v.unregister(w))}function N(R){D(R.target)}function z(R){V(R.target)}function D(R){R.removeEventListener("dispose",N),A(R),tt(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function V(R){R.removeEventListener("dispose",z),A(R),ct(R)}function G(){for(let R of d){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):D(w))}d.clear(),p.clear()}function tt(R){let w=n.get(R);if(w.__webglInit===void 0)return;let $=R.source,mt=f.get($);if(mt){let at=mt[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&X(R),Object.keys(mt).length===0&&f.delete($)}n.remove(R)}function X(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let $=R.source,mt=f.get($);delete mt[w.__cacheKey],a.memory.textures--}function ct(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&D($),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let Et=0;Et<w.__webglFramebuffer[at].length;Et++)i.deleteFramebuffer(w.__webglFramebuffer[at][Et]);else i.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)i.deleteFramebuffer(w.__webglFramebuffer[at]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let mt=R.textures;for(let at=0,Et=mt.length;at<Et;at++){let L=n.get(mt[at]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(mt[at])}n.remove(R)}let j=0;function B(){j=0}function q(){return j}function Q(R){j=R}function _t(){let R=j;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function k(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Y(R,w){let $=n.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let mt=R.image;if(mt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt($,R,w);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function ht(R,w){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){yt($,R,w);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function vt(R,w){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){yt($,R,w);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function pt(R,w){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Pt($,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let Tt={[xs]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},qt={[Ze]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[mf]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[mm]:i.LINEAR_MIPMAP_NEAREST,[ur]:i.LINEAR_MIPMAP_LINEAR},At={[_m]:i.NEVER,[wf]:i.ALWAYS,[ym]:i.LESS,[bf]:i.LEQUAL,[Mm]:i.EQUAL,[Sf]:i.GEQUAL,[bm]:i.GREATER,[Sm]:i.NOTEQUAL};function Dt(R,w){let $=w.magFilter,mt=w.minFilter;if(w.type===Fn&&w.format!==Li&&w.format!==Fi&&t.has("OES_texture_float_linear")===!1&&(($!==Ze||mt!==Ze&&mt!==Gc)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ze,mt=mt!==Ze&&mt!==Vn&&w.mipmaps.length>0?Gc:Ze),i.texParameteri(R,i.TEXTURE_WRAP_S,Tt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Tt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Tt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,qt[$]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,qt[mt]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,At[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ze||w.minFilter!==mf&&w.minFilter!==ur||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(R,w){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",N),P(w));let mt=w.source,at=f.get(mt);at===void 0&&(at={},f.set(mt,at));let Et=k(w);if(Et!==R.__cacheKey){at[Et]===void 0&&(at[Et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),at[Et].usedTimes++;let L=at[R.__cacheKey];L!==void 0&&(at[R.__cacheKey].usedTimes--,L.usedTimes===0&&X(w)),R.__cacheKey=Et,R.__webglTexture=at[Et].texture}return $}function ot(R,w,$){return Math.floor(Math.floor(R/$)/w)}function St(R,w,$,mt){let Et=R.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,$,mt,w.data);else{Et.sort((ft,C)=>ft.start-C.start);let L=0;for(let ft=1;ft<Et.length;ft++){let C=Et[L],Z=Et[ft],it=C.start+C.count,dt=ot(Z.start,w.width,4),gt=ot(C.start,w.width,4);Z.start<=it+1&&dt===gt&&ot(Z.start+Z.count-1,w.width,4)===dt?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++L,Et[L]=Z)}Et.length=L+1;let F=e.getParameter(i.UNPACK_ROW_LENGTH),H=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ft=0,C=Et.length;ft<C;ft++){let Z=Et[ft],it=Math.floor(Z.start/4),dt=Math.ceil(Z.count/4),gt=it%w.width,bt=Math.floor(it/w.width),Wt=dt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,gt,bt,Wt,xt,$,mt,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,F),e.pixelStorei(i.UNPACK_SKIP_PIXELS,H),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function yt(R,w,$){let mt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(mt=i.TEXTURE_3D);let at=Qt(R,w),Et=w.source;e.bindTexture(mt,R.__webglTexture,i.TEXTURE0+$);let L=n.get(Et);if(Et.version!==L.__version||at===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xt=ve.getPrimaries(ve.workingColorSpace),ae=w.colorSpace===ss?null:ve.getPrimaries(w.colorSpace),Vt=w.colorSpace===ss||xt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let H=y(w.image,!1,s.maxTextureSize);H=kt(w,H);let rt=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),C=M(w.internalFormat,rt,ft,w.normalized,w.colorSpace,w.isVideoTexture);Dt(mt,w);let Z,it=w.mipmaps,dt=w.isVideoTexture!==!0,gt=L.__version===void 0||at===!0,bt=Et.dataReady,Wt=b(w,H);if(w.isDepthTexture)C=x(w.format===Fi,w.type),gt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,C,H.width,H.height):e.texImage2D(i.TEXTURE_2D,0,C,H.width,H.height,0,rt,ft,null));else if(w.isDataTexture)if(it.length>0){dt&&gt&&e.texStorage2D(i.TEXTURE_2D,Wt,C,it[0].width,it[0].height);for(let xt=0,ae=it.length;xt<ae;xt++)Z=it[xt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Z.width,Z.height,rt,ft,Z.data):e.texImage2D(i.TEXTURE_2D,xt,C,Z.width,Z.height,0,rt,ft,Z.data);w.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(i.TEXTURE_2D,Wt,C,H.width,H.height),bt&&St(w,H,rt,ft)):e.texImage2D(i.TEXTURE_2D,0,C,H.width,H.height,0,rt,ft,H.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,C,it[0].width,it[0].height,H.depth);for(let xt=0,ae=it.length;xt<ae;xt++)if(Z=it[xt],w.format!==li)if(rt!==null)if(dt){if(bt)if(w.layerUpdates.size>0){let Vt=Nf(Z.width,Z.height,w.format,w.type);for(let Lt of w.layerUpdates){let he=Z.data.subarray(Lt*Vt/Z.data.BYTES_PER_ELEMENT,(Lt+1)*Vt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Lt,Z.width,Z.height,1,rt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Z.width,Z.height,H.depth,rt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,C,Z.width,Z.height,H.depth,0,Z.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Z.width,Z.height,H.depth,rt,ft,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,C,Z.width,Z.height,H.depth,0,rt,ft,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(i.TEXTURE_2D,Wt,C,it[0].width,it[0].height);for(let xt=0,ae=it.length;xt<ae;xt++)Z=it[xt],w.format!==li?rt!==null?dt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Z.width,Z.height,rt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,C,Z.width,Z.height,0,Z.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Z.width,Z.height,rt,ft,Z.data):e.texImage2D(i.TEXTURE_2D,xt,C,Z.width,Z.height,0,rt,ft,Z.data)}else if(w.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,C,H.width,H.height,H.depth),bt)if(w.layerUpdates.size>0){let xt=Nf(H.width,H.height,w.format,w.type);for(let ae of w.layerUpdates){let Vt=H.data.subarray(ae*xt/H.data.BYTES_PER_ELEMENT,(ae+1)*xt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,H.width,H.height,1,rt,ft,Vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,rt,ft,H.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,H.width,H.height,H.depth,0,rt,ft,H.data);else if(w.isData3DTexture)dt?(gt&&e.texStorage3D(i.TEXTURE_3D,Wt,C,H.width,H.height,H.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,rt,ft,H.data)):e.texImage3D(i.TEXTURE_3D,0,C,H.width,H.height,H.depth,0,rt,ft,H.data);else if(w.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(i.TEXTURE_2D,Wt,C,H.width,H.height);else{let xt=H.width,ae=H.height;for(let Vt=0;Vt<Wt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,C,xt,ae,0,rt,ft,null),xt>>=1,ae>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==xt){xt.appendChild(H),p.add(w),xt.onpaint=he=>{let rn=he.changedElements;for(let ui of p)rn.includes(ui.image)&&(ui.needsUpdate=!0)},xt.requestPaint();return}let ae;try{ae=xt.getElementImageDefaultSize(H)}catch(he){if(he.name!=="InvalidStateError")throw he;xt.requestPaint();return}let Vt=Math.ceil(ae.width),Lt=Math.ceil(ae.height);if(Vt===0||Lt===0)return;(gt||R.__width!==Vt||R.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Vt,R.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,H,{width:Vt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(dt&&gt){let xt=Yt(it[0]);e.texStorage2D(i.TEXTURE_2D,Wt,C,xt.width,xt.height)}for(let xt=0,ae=it.length;xt<ae;xt++)Z=it[xt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt,ft,Z):e.texImage2D(i.TEXTURE_2D,xt,C,rt,ft,Z);w.generateMipmaps=!1}else if(dt){if(gt){let xt=Yt(H);e.texStorage2D(i.TEXTURE_2D,Wt,C,xt.width,xt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,ft,H)}else e.texImage2D(i.TEXTURE_2D,0,C,rt,ft,H);S(w)&&w.mipmapsAutoUpdate===!0&&_(mt),L.__version=Et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Pt(R,w,$){if(w.image.length!==6)return;let mt=Qt(R,w),at=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let Et=n.get(at);if(at.version!==Et.__version||mt===!0){e.activeTexture(i.TEXTURE0+$);let L=ve.getPrimaries(ve.workingColorSpace),F=w.colorSpace===ss?null:ve.getPrimaries(w.colorSpace),H=w.colorSpace===ss||L===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let rt=w.isCompressedTexture||w.image[0].isCompressedTexture,ft=w.image[0]&&w.image[0].isDataTexture,C=[];for(let Lt=0;Lt<6;Lt++)!rt&&!ft?C[Lt]=y(w.image[Lt],!0,s.maxCubemapSize):C[Lt]=ft?w.image[Lt].image:w.image[Lt],C[Lt]=kt(w,C[Lt]);let Z=C[0],it=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),gt=M(w.internalFormat,it,dt,w.normalized,w.colorSpace),bt=w.isVideoTexture!==!0,Wt=Et.__version===void 0||mt===!0,xt=at.dataReady,ae=b(w,Z);Dt(i.TEXTURE_CUBE_MAP,w);let Vt;if(w.isDepthTexture){if(gt=x(w.format===Fi,w.type),Wt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Z.width,Z.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,gt,Z.width,Z.height,0,it,dt,null)}else if(rt){bt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,gt,Z.width,Z.height);for(let Lt=0;Lt<6;Lt++){Vt=C[Lt].mipmaps;for(let he=0;he<Vt.length;he++){let rn=Vt[he];w.format!==li?it!==null?bt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,rn.width,rn.height,it,rn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,gt,rn.width,rn.height,0,rn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,rn.width,rn.height,it,dt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,gt,rn.width,rn.height,0,it,dt,rn.data)}}}else{if(Vt=w.mipmaps,bt&&Wt){Vt.length>0&&ae++;let Lt=Yt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,gt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(ft){bt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,C[Lt].width,C[Lt].height,it,dt,C[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,gt,C[Lt].width,C[Lt].height,0,it,dt,C[Lt].data);for(let he=0;he<Vt.length;he++){let ui=Vt[he].image[Lt].image;bt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,ui.width,ui.height,it,dt,ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,gt,ui.width,ui.height,0,it,dt,ui.data)}}else{bt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,it,dt,C[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,gt,it,dt,C[Lt]);for(let he=0;he<Vt.length;he++){let rn=Vt[he];bt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,it,dt,rn.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,gt,it,dt,rn.image[Lt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Et.__version=at.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mt(R,w,$,mt,at,Et){let L=r.convert($.format,$.colorSpace),F=r.convert($.type),H=M($.internalFormat,L,F,$.normalized,$.colorSpace),rt=n.get(w),ft=n.get($);if(ft.__renderTarget=w,!rt.__hasExternalTextures){let C=Math.max(1,w.width>>Et),Z=Math.max(1,w.height>>Et);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Et,H,C,Z,w.depth,0,L,F,null):e.texImage2D(at,Et,H,C,Z,0,L,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,at,ft.__webglTexture,0,ye(w)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,at,ft.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(R,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let mt=w.depthTexture,at=mt&&mt.isDepthTexture?mt.type:null,Et=x(w.stencilBuffer,at),L=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),Et,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),Et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,R)}else{let mt=w.textures;for(let at=0;at<mt.length;at++){let Et=mt[at],L=r.convert(Et.format,Et.colorSpace),F=r.convert(Et.type),H=M(Et.internalFormat,L,F,Et.normalized,Et.colorSpace);wt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),H,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),H,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,H,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(R,w,$){let mt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(w.depthTexture);at.__renderTarget=w;let Et=mt?w.depthTexture.image[0]:w.depthTexture.image;(!at.__webglTexture||Et.width!==w.width||Et.height!==w.height)&&(Et.width=w.width,Et.height=w.height,w.depthTexture.needsUpdate=!0),mt?pt(w.depthTexture,0):Y(w.depthTexture,0);let L=at.__webglTexture,F=ye(w),H=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,rt=w.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Li)wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,H,L,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,rt,H,L,0);else if(w.depthTexture.format===Fi)wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,H,L,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,rt,H,L,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(R){let w=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let mt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),mt){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,mt.removeEventListener("dispose",at)};mt.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=mt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let mt=0;mt<6;mt++)Ot(w.__webglFramebuffer[mt],R,mt);else R.texture.mipmaps.length>0?Ot(w.__webglFramebuffer[0],R,0):Ot(w.__webglFramebuffer,R,0);else if($){w.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[mt]),w.__webglDepthbuffer[mt]===void 0)w.__webglDepthbuffer[mt]=i.createRenderbuffer(),Zt(w.__webglDepthbuffer[mt],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Et)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Zt(w.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,w,$){let mt=n.get(R);w!==void 0&&Mt(mt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&te(R)}function ge(R){let w=R.texture,$=n.get(R),mt=n.get(w);R.addEventListener("dispose",z),P(R);let at=R.textures,Et=R.isWebGLCubeRenderTarget===!0,L=at.length>1;if(L||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=w.version,a.memory.textures++),Et){$.__webglFramebuffer=[];for(let F=0;F<6;F++)if(w.mipmaps.length>0){$.__webglFramebuffer[F]=[];for(let H=0;H<w.mipmaps.length;H++)$.__webglFramebuffer[F][H]=i.createFramebuffer()}else $.__webglFramebuffer[F]=i.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let F=0;F<w.mipmaps.length;F++)$.__webglFramebuffer[F]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(L)for(let F=0,H=at.length;F<H;F++){let rt=n.get(at[F]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&wt(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let F=0;F<at.length;F++){let H=at[F];$.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[F]);let rt=r.convert(H.format,H.colorSpace),ft=r.convert(H.type),C=M(H.internalFormat,rt,ft,H.normalized,H.colorSpace,R.isXRRenderTarget===!0),Z=ye(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,$.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,w);for(let F=0;F<6;F++)if(w.mipmaps.length>0)for(let H=0;H<w.mipmaps.length;H++)Mt($.__webglFramebuffer[F][H],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,H);else Mt($.__webglFramebuffer[F],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);S(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(L){for(let F=0,H=at.length;F<H;F++){let rt=at[F],ft=n.get(rt),C=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,ft.__webglTexture),Dt(C,rt),Mt($.__webglFramebuffer,R,rt,i.COLOR_ATTACHMENT0+F,C,0),S(rt)&&_(C)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,mt.__webglTexture),Dt(F,w),w.mipmaps.length>0)for(let H=0;H<w.mipmaps.length;H++)Mt($.__webglFramebuffer[H],R,w,i.COLOR_ATTACHMENT0,F,H);else Mt($.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,F,0);S(w)?_(F):w.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&te(R)}function U(R){let w=R.textures;for(let $=0,mt=w.length;$<mt;$++){let at=w[$];if(S(at)&&at.mipmapsAutoUpdate===!0){let Et=T(R),L=n.get(at).__webglTexture;e.bindTexture(Et,L),_(Et),e.unbindTexture()}}}let ke=[];function re(R){if(R.samples>0){if(wt(R)===!1){let w=R.textures,$=R.width,mt=R.height,at=i.COLOR_BUFFER_BIT,Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=n.get(R),F=w.length>1;if(F)for(let rt=0;rt<w.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let rt=0;rt<w.length;rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,L.__webglColorRenderbuffer[rt]);let ft=n.get(w[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,$,mt,0,0,$,mt,at,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+rt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ke.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let rt=0;rt<w.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,L.__webglColorRenderbuffer[rt]);let ft=n.get(w[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function wt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function kt(R,w){let $=R.colorSpace,mt=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==tr&&$!==ss&&(ve.getTransfer($)===Ae?(mt!==li||at!==Yn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",$)),w}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=Y,this.setTexture2DArray=ht,this.setTexture3D=vt,this.setTextureCube=pt,this.rebindTextures=ee,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=wt,this.dispose=G}function IM(i,t){function e(n,s=ss){let r,a=ve.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gf)return i.BYTE;if(n===xf)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===Mf)return i.RGB;if(n===li)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===zo||n===ko||n===Ho||n===Go)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Kc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===Vo||n===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===eh)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ih)return r.COMPRESSED_R11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===vh||n===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ah)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ph)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_h)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yh||n===Mh||n===bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yh)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===wh||n===Wo||n===Eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`,Zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:LM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jf=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,d=null,v=typeof XRWebGLBinding<"u",m=new Zf,g={},y=e.getContextAttributes(),S=null,_=null,T=[],M=[],x=new ut,b=null,P=null,A=new yn;A.viewport=new me;let N=new yn;N.viewport=new me;let z=[A,N],D=new zc,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=T[k];return Y===void 0&&(Y=new Qr,T[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=T[k];return Y===void 0&&(Y=new Qr,T[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=T[k];return Y===void 0&&(Y=new Qr,T[k]=Y),Y.getHandSpace()};function tt(k){let Y=M.indexOf(k.inputSource);if(Y===-1)return;let ht=T[Y];ht!==void 0&&(ht.update(k.inputSource,k.frame,c||a),ht.dispatchEvent({type:k.type,data:k.inputSource}))}function X(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ct);for(let k=0;k<T.length;k++){let Y=M[k];Y!==null&&(M[k]=null,T[k].disconnect(Y))}V=null,G=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(S),f=null,u=null,p=null,s=null,_=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),P!==null){let k=P.camera;k.fov=P.fov,k.zoom=P.zoom,k.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,vt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Fi:Li,vt=y.stencil?fr:Si);let Tt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Je(u.textureWidth,u.textureHeight,{format:li,type:Yn,depthTexture:new ji(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Je(f.framebufferWidth,f.framebufferHeight,{format:li,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct(k){for(let Y=0;Y<k.removed.length;Y++){let ht=k.removed[Y],vt=M.indexOf(ht);vt>=0&&(M[vt]=null,T[vt].disconnect(ht))}for(let Y=0;Y<k.added.length;Y++){let ht=k.added[Y],vt=M.indexOf(ht);if(vt===-1){for(let Tt=0;Tt<T.length;Tt++)if(Tt>=M.length){M.push(ht),vt=Tt;break}else if(M[Tt]===null){M[Tt]=ht,vt=Tt;break}if(vt===-1)break}let pt=T[vt];pt&&pt.connect(ht)}}function j(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Y=k.near,ht=k.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),D.near=N.near=A.near=Y,D.far=N.far=A.far=ht,(V!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,G=D.far),D.layers.mask=k.layers.mask|6,A.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let vt=k.parent,pt=D.cameras;j(D,vt);for(let Tt=0;Tt<pt.length;Tt++)j(pt[Tt],vt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&k.isPerspectiveCamera&&(P={camera:k,fov:k.fov,zoom:k.zoom}),B(k,D,vt)};function B(k,Y,ht){ht===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(ht.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Kr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(k){return g[k]};let q=null;function Q(k,Y){if(h=Y.getViewerPose(c||a),d=Y,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let vt=!1;ht.length!==D.cameras.length&&(D.cameras.length=0,vt=!0);for(let At=0;At<ht.length;At++){let Dt=ht[At],Qt=null;if(f!==null)Qt=f.getViewport(Dt);else{let St=p.getViewSubImage(u,Dt);Qt=St.viewport,At===0&&(t.setRenderTargetTextures(_,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(_))}let ot=z[At];ot===void 0&&(ot=new yn,ot.layers.enable(At),ot.viewport=new me,z[At]=ot),ot.matrix.fromArray(Dt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Dt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),At===0&&(D.matrix.copy(ot.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),vt===!0&&D.cameras.push(ot)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let At=p.getDepthInformation(ht[0]);At&&At.isValid&&At.texture&&m.init(At,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let At=0;At<ht.length;At++){let Dt=ht[At].camera;if(Dt){let Qt=g[Dt];Qt||(Qt=new Mo,g[Dt]=Qt);let ot=p.getCameraImage(Dt);Qt.sourceTexture=ot}}}}for(let ht=0;ht<T.length;ht++){let vt=M[ht],pt=T[ht];vt!==null&&pt!==void 0&&pt.update(vt,Y,c||a)}q&&q(k,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),d=null}let _t=new i0;_t.setAnimationLoop(Q),this.setAnimationLoop=function(k){q=k},this.dispose=function(){}}},NM=new ie,d0=new se;d0.set(-1,0,0,0,1,0,0,0,1);function UM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,If(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(d0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function FM(i,t,e,n){let s={},r={};function a(y,S){let _=S.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,S){let _=s[y.id];_===void 0&&(d(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(y,T);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let S=i.createBuffer(),_=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,x=_.length;M<x;M++){let b=_[M];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)h(b[P],M,P,T);else h(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,_,T){if(u(y,S,_,T)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let A=x[P],N=v(A,!0);p(A,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function p(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function u(y,S,_,T){let M=y.value,x=S+"_"+_;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],P=!1;for(let A=0;A<M.length;A++)f(M[A],b,A)===!0&&(P=!0);return P}return f(M,T,x)}function f(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let T=S[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function d(y){let S=y.uniforms,_=0,T=16;for(let x=0,b=S.length;x<b;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,N=P.length;A<N;A++){let z=P[A],D=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(S[x])||Array.isArray(z.value),G=_;for(let X=0,ct=D.length;X<ct;X++){let j=D[X],B=v(j,V),q=_%T,Q=q%B.boundary,_t=q+Q;_+=Q,_t!==0&&T-_t<B.storage&&(_+=T-_t),X===0&&(G=_),_+=B.storage}let tt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new tt((_-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let M=_%T;return M>0&&(_+=T-M),y.__size=_,y.__cache={},this}function v(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var OM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function BM(){return Bi===null&&(Bi=new aa(OM,16,16,Rs,gn),Bi.name="DFG_LUT",Bi.minFilter=Vn,Bi.magFilter=Vn,Bi.wrapS=Ii,Bi.wrapT=Ii,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Lh=class{constructor(t={}){let{canvas:e=wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=f,m=new Set([Zc,$c,Yc]),g=new Set([Yn,Si,fa,fr,Wc,Xc]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,z=null,D=null,V=null,G=null;this._outputColorSpace=Ye;let tt=0,X=0,ct=null,j=-1,B=null,q=new me,Q=new me,_t=null,k=new It(0),Y=0,ht=e.width,vt=e.height,pt=1,Tt=null,qt=null,At=new me(0,0,ht,vt),Dt=new me(0,0,ht,vt),Qt=!1,ot=new _s,St=new _c,yt=!1,Pt=!1,Mt=new ie,Zt=new I,Ot=new me,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ge(){return ct===null?pt:1}let U=n;function ke(E,O){return e.getContext(E,O)}let re,ye,wt,Te,kt,Yt,R,w,$,mt,at,Et,L,F,H,rt,ft,C,Z,it,dt,gt,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),U===null){let O="webgl2";if(U=ke(O,E),U===null)throw ke(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),jt("WebGLRenderer: "+E.message),E}function Wt(){re=new Zy(U),re.init(),dt=new IM(U,re),ye=new By(U,re,t,dt),wt=new CM(U,re),ye.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),D=U.createFramebuffer(),V=U.createFramebuffer(),G=U.createFramebuffer(),Te=new jy(U),kt=new mM,Yt=new PM(U,re,wt,kt,ye,dt,Te),R=new $y(A),w=new Kx(U),gt=new Fy(U,w),$=new Jy(U,w,Te,gt),mt=new t1(U,$,w,gt,Te),C=new Qy(U,ye,Yt),H=new zy(kt),at=new pM(A,R,re,ye,gt,H),Et=new UM(A,kt),L=new xM,F=new SM(re),ft=new Uy(A,R,wt,mt,d,l),rt=new RM(A,mt,ye),bt=new FM(U,Te,ye,wt),Z=new Oy(U,re,Te),it=new Ky(U,re,Te),Te.programs=at.programs,A.capabilities=ye,A.extensions=re,A.properties=kt,A.renderLists=L,A.shadowMap=rt,A.state=wt,A.info=Te}v!==Yn&&(P=new n1(v,e.width,e.height,o,s,r));let xt=new Jf(A,U);this.xr=xt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(E){E===void 0||E===pt||(pt=E,this.setSize(ht,vt,!1))},this.getSize=function(E){return E.set(ht,vt)},this.setSize=function(E,O,et=!0){if(xt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=E,vt=O,e.width=Math.floor(E*pt),e.height=Math.floor(O*pt),et===!0&&(e.style.width=E+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(ht*pt,vt*pt).floor()},this.setDrawingBufferSize=function(E,O,et){ht=E,vt=O,pt=et,e.width=Math.floor(E*et),e.height=Math.floor(O*et),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===Yn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,O,et,J){E.isVector4?At.set(E.x,E.y,E.z,E.w):At.set(E,O,et,J),wt.viewport(q.copy(At).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,O,et,J){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,O,et,J),wt.scissor(Q.copy(Dt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(E){wt.setScissorTest(Qt=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){qt=E},this.getClearColor=function(E){return E.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,et=!0){let J=0;if(E){let K=!1;if(ct!==null){let Rt=ct.texture.format;K=m.has(Rt)}if(K){let Rt=ct.texture.type,Bt=g.has(Rt),Ct=ft.getClearColor(),Ut=ft.getClearAlpha(),$t=Ct.r,ne=Ct.g,xe=Ct.b;Bt?(y[0]=$t,y[1]=ne,y[2]=xe,y[3]=Ut,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=$t,S[1]=ne,S[2]=xe,S[3]=Ut,U.clearBufferiv(U.COLOR,0,S))}else J|=U.COLOR_BUFFER_BIT}O&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),P!==null&&P.dispose(),ft.dispose(),L.dispose(),F.dispose(),Yt.dispose(),kt.dispose(),R.dispose(),mt.dispose(),$.dispose(),gt.dispose(),bt.dispose(),at.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Wd),xt.removeEventListener("sessionend",Xd),Xs.stop()};function ae(E){E.preventDefault(),ho("WebGLRenderer: Context Lost."),N=!0}function Vt(){ho("WebGLRenderer: Context Restored."),N=!1;let E=Te.autoReset,O=rt.enabled,et=rt.autoUpdate,J=rt.needsUpdate,K=rt.type;Wt(),Te.autoReset=E,rt.enabled=O,rt.autoUpdate=et,rt.needsUpdate=J,rt.type=K}function Lt(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let O=E.target;O.removeEventListener("dispose",he),rn(O)}function rn(E){ui(E),kt.remove(E)}function ui(E){let O=kt.get(E).programs;O!==void 0&&(O.forEach(function(et){at.releaseProgram(et)}),(E.isShaderMaterial||E.isNodeMaterial)&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,et,J,K,Rt){O===null&&(O=te);let Bt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ct=gg(E,O,et,J,K);wt.setMaterial(J,Bt);let Ut=et.index,$t=1;if(J.wireframe===!0){if(Ut=$.getWireframeAttribute(et),Ut===void 0)return;$t=2}let ne=et.drawRange,xe=et.attributes.position,Ht=ne.start*$t,fe=(ne.start+ne.count)*$t;Rt!==null&&(Ht=Math.max(Ht,Rt.start*$t),fe=Math.min(fe,(Rt.start+Rt.count)*$t)),Ut!==null?(Ht=Math.max(Ht,0),fe=Math.min(fe,Ut.count)):xe!=null&&(Ht=Math.max(Ht,0),fe=Math.min(fe,xe.count));let Ke=fe-Ht;if(Ke<0||Ke===1/0)return;gt.setup(K,J,Ct,et,Ut);let Ue,De=Z;if(Ut!==null&&(Ue=w.get(Ut),De=it,De.setIndex(Ue)),K.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*ge()),De.setMode(U.LINES)):De.setMode(U.TRIANGLES);else if(K.isLine){let Pn=J.linewidth;Pn===void 0&&(Pn=1),wt.setLineWidth(Pn*ge()),K.isLineSegments?De.setMode(U.LINES):K.isLineLoop?De.setMode(U.LINE_LOOP):De.setMode(U.LINE_STRIP)}else K.isPoints?De.setMode(U.POINTS):K.isSprite&&De.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(re.get("WEBGL_multi_draw"))De.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Pn=K._multiDrawStarts,zt=K._multiDrawCounts,Hn=K._multiDrawCount,we=Ut?w.get(Ut).bytesPerElement:1,qs=kt.get(J).currentProgram.getUniforms();for(let In=0;In<Hn;In++)qs.setValue(U,"_gl_DrawID",In),De.render(Pn[In]/we,zt[In])}else if(K.isInstancedMesh)De.renderInstances(Ht,Ke,K.count);else if(et.isInstancedBufferGeometry){let Pn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,zt=Math.min(et.instanceCount,Pn);De.renderInstances(Ht,Ke,zt)}else De.render(Ht,Ke)};function Vd(E,O,et,J){z!==null&&E.isNodeMaterial&&z.setObject(J,E),yt===!0&&H.setState(E,et,!1),E.transparent===!0&&E.side===Be&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Wa(E,O,J),E.side=Ts,E.needsUpdate=!0,Wa(E,O,J),E.side=Be):Wa(E,O,J)}this.compile=function(E,O,et=null){et===null&&(et=E),z!==null&&z.renderStart(E,O,et),M=F.get(et),M.init(O),b.push(M),et.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),E!==et&&E.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,yt=H.init(this.clippingPlanes,Pt),yt===!0&&H.setGlobalState(this.clippingPlanes,O),z!==null&&rt.render(M.state.shadowsArray,et,O);let J=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Rt=K.material;if(Rt)if(Array.isArray(Rt))for(let Bt=0;Bt<Rt.length;Bt++){let Ct=Rt[Bt];Vd(Ct,et,O,K),J.add(Ct)}else Vd(Rt,et,O,K),J.add(Rt)}),M=b.pop(),z!==null&&z.renderEnd(),J},this.compileAsync=function(E,O,et=null){let J=this.compile(E,O,et);return new Promise(K=>{function Rt(){if(J.forEach(function(Bt){let Ut=kt.get(Bt).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(Bt)}),J.size===0){K(E);return}setTimeout(Rt,10)}re.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let fu=null;function pg(E){fu&&fu(E)}function Wd(){Xs.stop()}function Xd(){Xs.start()}let Xs=new i0;Xs.setAnimationLoop(pg),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(E){fu=E,xt.setAnimationLoop(E),E===null?Xs.stop():Xs.start()},xt.addEventListener("sessionstart",Wd),xt.addEventListener("sessionend",Xd),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(E,O);let et=xt.enabled===!0&&xt.isPresenting===!0,J=P!==null&&(ct===null||et)&&P.begin(A,ct);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(O),O=xt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,ct),M=F.get(E,b.length),M.init(O),M.state.textureUnits=Yt.getTextureUnits(),b.push(M),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?St.setFromArrayCamera(O):ot.setFromProjectionMatrix(Mt,si,O.reversedDepth),Pt=this.localClippingEnabled,yt=H.init(this.clippingPlanes,Pt),T=L.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&du(Bt,O,-1/0,A.sortObjects)}du(E,O,0,A.sortObjects),T.finish(),z!==null&&z.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(Tt,qt),ee=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ee&&ft.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),yt===!0&&H.beginShadows();let K=M.state.shadowsArray;if(rt.render(K,E,O),yt===!0&&H.endShadows(),(J&&P.hasRenderPass())===!1){let Bt=T.opaque,Ct=T.transmissive;if(M.setupLights(),O.isArrayCamera){let Ut=O.cameras;if(Ct.length>0)for(let $t=0,ne=Ut.length;$t<ne;$t++){let xe=Ut[$t];Yd(Bt,Ct,E,xe)}ee&&ft.render(E);for(let $t=0,ne=Ut.length;$t<ne;$t++){let xe=Ut[$t];qd(T,E,xe,xe.viewport)}}else Ct.length>0&&Yd(Bt,Ct,E,O),ee&&ft.render(E),qd(T,E,O)}ct!==null&&X===0&&(Yt.updateMultisampleRenderTarget(ct),Yt.updateRenderTargetMipmap(ct)),J&&P.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),gt.resetDefaultState(),j=-1,B=null,b.pop(),b.length>0?(M=b[b.length-1],Yt.setTextureUnits(M.state.textureUnits),yt===!0&&H.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,z!==null&&z.renderEnd()};function du(E,O,et,J){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Bt=O.isArrayCamera?St:ot;if(!E.frustumCulled||E.intersectsFrustum(Bt)){J&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let Ct=mt.update(E),Ut=E.material;Ut.visible&&T.push(E,Ct,Ut,et,Ot.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Bt=O.isArrayCamera?St:ot;if(!E.frustumCulled||E.intersectsFrustum(Bt)){let Ct=mt.update(E),Ut=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ot.copy(Ct.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ut)){let $t=Ct.groups;for(let ne=0,xe=$t.length;ne<xe;ne++){let Ht=$t[ne],fe=Ut[Ht.materialIndex];fe&&fe.visible&&T.push(E,Ct,fe,et,Ot.z,Ht,O)}}else Ut.visible&&T.push(E,Ct,Ut,et,Ot.z,null,O)}}}let Rt=E.children;for(let Bt=0,Ct=Rt.length;Bt<Ct;Bt++)du(Rt[Bt],O,et,J)}function qd(E,O,et,J){let{opaque:K,transmissive:Rt,transparent:Bt}=E;M.setupLightsView(et),yt===!0&&H.setGlobalState(A.clippingPlanes,et),J&&wt.viewport(q.copy(J)),K.length>0&&Sl(K,O,et),Rt.length>0&&Sl(Rt,O,et),Bt.length>0&&Sl(Bt,O,et),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Yd(E,O,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let Ht=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new Je(1,1,{generateMipmaps:!0,type:Ht?gn:Yn,minFilter:ur,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Rt=M.state.transmissionRenderTarget[J.id],Bt=J.viewport||q;Rt.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let Ct=A.getRenderTarget(),Ut=A.getActiveCubeFace(),$t=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(k),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),ee&&ft.render(et);let ne=A.toneMapping;A.toneMapping=oi;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),yt===!0&&H.setGlobalState(A.clippingPlanes,J),Sl(E,et,J),Yt.updateMultisampleRenderTarget(Rt),Yt.updateRenderTargetMipmap(Rt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let fe=0,Ke=O.length;fe<Ke;fe++){let Ue=O[fe],{object:De,geometry:Pn,material:zt,group:Hn}=Ue;if(zt.side===Be&&De.layers.test(J.layers)){let we=zt.side;zt.side=mn,zt.needsUpdate=!0,$d(De,et,J,Pn,zt,Hn),zt.side=we,zt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Yt.updateMultisampleRenderTarget(Rt),Yt.updateRenderTargetMipmap(Rt))}A.setRenderTarget(Ct,Ut,$t),A.setClearColor(k,Y),xe!==void 0&&(J.viewport=xe),A.toneMapping=ne}function Sl(E,O,et){let J=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Rt=E.length;K<Rt;K++){let Bt=E[K],{object:Ct,geometry:Ut,group:$t}=Bt,ne=Bt.material;ne.allowOverride===!0&&J!==null&&(ne=J),Ct.layers.test(et.layers)&&$d(Ct,O,et,Ut,ne,$t)}}function $d(E,O,et,J,K,Rt){z!==null&&K.isNodeMaterial&&z.setObject(E,K),E.onBeforeRender(A,O,et,J,K,Rt),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(A,O,et,J,E,Rt),K.transparent===!0&&K.side===Be&&K.forceSinglePass===!1?(K.side=mn,K.needsUpdate=!0,A.renderBufferDirect(et,O,J,K,E,Rt),K.side=Ts,K.needsUpdate=!0,A.renderBufferDirect(et,O,J,K,E,Rt),K.side=Be):A.renderBufferDirect(et,O,J,K,E,Rt),E.onAfterRender(A,O,et,J,K,Rt)}function Zd(E){let O=0;for(let et of E)et.texture!==null&&O++;return O}function Wa(E,O,et){O.isScene!==!0&&(O=te);let J=kt.get(E),K=M.state.lights,Rt=M.state.shadowsArray,Bt=K.state.version,Ct=at.getParameters(E,K.state,Rt,O,et,M.state.lightProbeGridArray),Ut=at.getProgramCacheKey(Ct),$t=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,J.fog=O.fog;let ne=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=R.get(E.envMap||J.environment,ne),J.envMapRotation=J.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",he),$t=new Map,J.programs=$t,J.programVariants=new Map);let xe=$t.get(Ut);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Bt)return Kd(E,Ct),xe}else Ct.uniforms=at.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,et,Ct),E.onBeforeCompile(Ct,A),xe=at.acquireProgram(Ct,Ut),$t.set(Ut,xe),J.uniforms=Ct.uniforms;let Ht=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=H.uniform),Kd(E,Ct),J.needsLights=vg(E),J.lightsStateVersion=Bt,J.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.sunLights.value=K.state.sun,Ht.sunLightShadows.value=K.state.sunShadow,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.sunShadowMatrix.value=K.state.sunShadowMatrix,Ht.sunShadowCascade.value=K.state.sunShadowCascade,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Zd(M.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function mg(E,O,et,J,K){let Rt=kt.get(E),Bt=Rt.currentProgram.id+","+J+","+K,Ct=Rt.programVariants.get(Bt);return Ct===void 0?(Ct=Wa(E,O,et),Rt.programVariants.set(Bt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=K),Ct}function Jd(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=da.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Kd(E,O){let et=kt.get(E);et.outputColorSpace=O.outputColorSpace,et.batching=O.batching,et.batchingColor=O.batchingColor,et.instancing=O.instancing,et.instancingColor=O.instancingColor,et.instancingMorph=O.instancingMorph,et.skinning=O.skinning,et.morphTargets=O.morphTargets,et.morphNormals=O.morphNormals,et.morphColors=O.morphColors,et.morphTargetsCount=O.morphTargetsCount,et.numClippingPlanes=O.numClippingPlanes,et.numIntersection=O.numClipIntersection,et.vertexAlphas=O.vertexAlphas,et.vertexTangents=O.vertexTangents,et.toneMapping=O.toneMapping}function gg(E,O,et,J,K){O.isScene!==!0&&(O=te),Yt.resetTextureUnits();let Rt=O.fog,Bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?O.environment:null,Ct=ct===null?A.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ve.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$t=R.get(J.envMap||Bt,Ut),ne=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,Ke=!!et.morphAttributes.color,Ue=oi;J.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ue=A.toneMapping);let De=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Pn=De!==void 0?De.length:0,zt=kt.get(J),Hn=M.state.lights;if(yt===!0&&(Pt===!0||E!==B)){let He=E===B&&J.id===j;H.setState(J,E,He)}let we=!1,qs=!1;J.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Hn.state.version||K.isBatchedMesh&&zt.batching===!1||!K.isBatchedMesh&&zt.batching===!0||K.isBatchedMesh&&zt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&zt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&zt.instancing===!1||!K.isInstancedMesh&&zt.instancing===!0||K.isSkinnedMesh&&zt.skinning===!1||!K.isSkinnedMesh&&zt.skinning===!0||K.isInstancedMesh&&zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&zt.instancingMorph===!1&&K.morphTexture!==null||zt.envMap!==$t||J.fog===!0&&zt.fog!==Rt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==H.numPlanes||zt.numIntersection!==H.numIntersection)||zt.vertexAlphas!==ne||zt.vertexTangents!==xe||zt.morphTargets!==Ht||zt.morphNormals!==fe||zt.morphColors!==Ke||zt.morphTargetsCount!==Pn||zt.numLightProbeGrids!==Zd(M.state.lightProbeGridArray)?we=!0:(zt.outputColorSpace!==Ct||zt.toneMapping!==Ue)&&(qs=!0):(we=!0,zt.__version=J.version);let In=zt.currentProgram;(we===!0||qs===!0)&&(In=qs===!0?mg(J,O,K,Ct,Ue):Wa(J,O,K),z&&J.isNodeMaterial&&z.onUpdateProgram(J,In,zt));let wl=!1,fs=!1,Ys=!1,Me=In.getUniforms(),_n=zt.uniforms;if(wt.useProgram(In.program)&&(wl=!0,fs=!0,Ys=!0),J.id!==j&&(j=J.id,fs=!0),wl||B!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(U,"projectionMatrix",E.projectionMatrix),Me.setValue(U,"viewMatrix",E.matrixWorldInverse);let fn=Me.map.cameraPosition;fn!==void 0&&fn.setValue(U,Zt.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Me.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,fs=!0,Ys=!0)}if(zt.needsLights&&(Hn.state.sunShadowMap.length>0&&Me.setValue(U,"sunShadowMap",Hn.state.sunShadowMap,Yt),Hn.state.directionalShadowMap.length>0&&Me.setValue(U,"directionalShadowMap",Hn.state.directionalShadowMap,Yt),Hn.state.spotShadowMap.length>0&&Me.setValue(U,"spotShadowMap",Hn.state.spotShadowMap,Yt),Hn.state.pointShadowMap.length>0&&Me.setValue(U,"pointShadowMap",Hn.state.pointShadowMap,Yt)),K.isSkinnedMesh){Me.setOptional(U,K,"bindMatrix"),Me.setOptional(U,K,"bindMatrixInverse");let He=K.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Me.setValue(U,"boneTexture",He.boneTexture,Yt))}K.isBatchedMesh&&(Me.setOptional(U,K,"batchingTexture"),Me.setValue(U,"batchingTexture",K._matricesTexture,Yt),Me.setOptional(U,K,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",K._indirectTexture,Yt),Me.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",K._colorsTexture,Yt));let fi=et.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&C.update(K,et,In),(fs||zt.receiveShadow!==K.receiveShadow)&&(zt.receiveShadow=K.receiveShadow,Me.setValue(U,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&O.environment!==null&&(_n.envMapIntensity.value=O.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=BM()),fs){if(Me.setValue(U,"toneMappingExposure",A.toneMappingExposure),zt.needsLights&&xg(_n,Ys),Rt&&J.fog===!0&&Et.refreshFogUniforms(_n,Rt),Et.refreshMaterialUniforms(_n,J,pt,vt,M.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let He=_,fn=0;for(let Ri of M.state.lightProbeGridArray)Ri.texture!==null&&(He.textures[fn]=Ri.texture,He.min[fn]=Ri.boundingBox.min,He.max[fn]=Ri.boundingBox.max,He.resolution[fn]=Ri.resolution,He.intensity[fn]=Ri.intensity,fn++);for(let Ri in He)He[Ri].length=fn;_n.probesSH.value=He.textures,_n.probesMin.value=He.min,_n.probesMax.value=He.max,_n.probesResolution.value=He.resolution,_n.probesIntensity.value=He.intensity}da.upload(U,Jd(zt),_n,Yt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(da.upload(U,Jd(zt),_n,Yt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Me.setValue(U,"center",K.center),Me.setValue(U,"modelViewMatrix",K.modelViewMatrix),Me.setValue(U,"normalMatrix",K.normalMatrix),Me.setValue(U,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let He=J.uniformsGroups;for(let fn=0,Ri=He.length;fn<Ri;fn++){let Qd=He[fn];bt.update(Qd,In),bt.bind(Qd,In)}}return In}function xg(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function vg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(E,O,et){let J=kt.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=O,kt.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let et=kt.get(E);et.__webglFramebuffer=O,et.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,et=0){ct=E,tt=O,X=et;let J=null,K=!1,Rt=!1;if(E){let Ct=kt.get(E);if(Ct.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(U.FRAMEBUFFER,Ct.__webglFramebuffer),q.copy(E.viewport),Q.copy(E.scissor),_t=E.scissorTest,wt.viewport(q),wt.scissor(Q),wt.setScissorTest(_t),j=-1;return}else if(Ct.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(Ct.__hasExternalTextures)Yt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ne=E.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&kt.has(ne)&&(E.width!==ne.image.width||E.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);let $t=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[O])?J=$t[O][et]:J=$t[O],K=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?J=kt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[et]:J=$t,q.copy(E.viewport),Q.copy(E.scissor),_t=E.scissorTest}else q.copy(At).multiplyScalar(pt).round(),Q.copy(Dt).multiplyScalar(pt).round(),_t=Qt;if(et!==0&&(J=D),wt.bindFramebuffer(U.FRAMEBUFFER,J)&&wt.drawBuffers(E,J),wt.viewport(q),wt.scissor(Q),wt.setScissorTest(_t),K){let Ct=kt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,et)}else if(Rt){let Ct=O;for(let Ut=0;Ut<E.textures.length;Ut++){let $t=kt.get(E.textures[Ut]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,et,Ct)}}else if(E!==null&&et!==0){let Ct=kt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ct.__webglTexture,et)}j=-1};function jd(E){let O=kt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ye.textureFormatReadable(E.format),O.__typeReadable=ye.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,et,J,K,Rt,Bt,Ct=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let $t=wt.getBoundFramebuffer(U.READ_FRAMEBUFFER);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);try{let ne=E.textures[Ct],xe=ne.format,Ht=ne.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct);let fe=jd(ne);if(fe.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-J&&et>=0&&et<=E.height-K&&U.readPixels(O,et,J,K,dt.convert(xe),dt.convert(Ht),Rt)}finally{wt.bindFramebuffer(U.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(E,O,et,J,K,Rt,Bt,Ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(O>=0&&O<=E.width-J&&et>=0&&et<=E.height-K){let $t=wt.getBoundFramebuffer(U.READ_FRAMEBUFFER);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let ne=E.textures[Ct],xe=ne.format,Ht=ne.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct);let fe=jd(ne);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),U.readPixels(O,et,J,K,dt.convert(xe),dt.convert(Ht),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(U.READ_FRAMEBUFFER,$t);let Ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Tm(U,Ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ke),U.deleteSync(Ue),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,et=0){let J=Math.pow(2,-et),K=Math.floor(E.image.width*J),Rt=Math.floor(E.image.height*J),Bt=O!==null?O.x:0,Ct=O!==null?O.y:0;Yt.setTexture2D(E,0),wt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,Bt,Ct,K,Rt),wt.unbindTexture()},this.copyTextureToTexture=function(E,O,et=null,J=null,K=0,Rt=0){let Bt,Ct,Ut,$t,ne,xe,Ht,fe,Ke,Ue=E.isCompressedTexture?E.mipmaps[Rt]:E.image;if(et!==null)Bt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,$t=et.min.x,ne=et.min.y,xe=et.isBox3?et.min.z:0;else{let Me=Math.pow(2,-K);Bt=Math.floor(E.width*Me),Ct=Math.floor(E.height*Me),E.isDataArrayTexture?Ut=Ue.depth:E.isData3DTexture?Ut=Math.floor(Ue.depth*Me):Ut=1,$t=0,ne=0,xe=0}J!==null?(Ht=J.x,fe=J.y,Ke=J.z):(Ht=0,fe=0,Ke=0);let De=dt.convert(O.format),Pn=dt.convert(O.type),zt;O.isData3DTexture?(Yt.setTexture3D(O,0),zt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Yt.setTexture2DArray(O,0),zt=U.TEXTURE_2D_ARRAY):(Yt.setTexture2D(O,0),zt=U.TEXTURE_2D),wt.activeTexture(U.TEXTURE0),wt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),wt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),wt.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=wt.getParameter(U.UNPACK_ROW_LENGTH),we=wt.getParameter(U.UNPACK_IMAGE_HEIGHT),qs=wt.getParameter(U.UNPACK_SKIP_PIXELS),In=wt.getParameter(U.UNPACK_SKIP_ROWS),wl=wt.getParameter(U.UNPACK_SKIP_IMAGES);wt.pixelStorei(U.UNPACK_ROW_LENGTH,Ue.width),wt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue.height),wt.pixelStorei(U.UNPACK_SKIP_PIXELS,$t),wt.pixelStorei(U.UNPACK_SKIP_ROWS,ne),wt.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let fs=E.isDataArrayTexture||E.isData3DTexture,Ys=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Me=kt.get(E),_n=kt.get(O),fi=kt.get(Me.__renderTarget),He=kt.get(_n.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,fi.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let fn=0;fn<Ut;fn++)fs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,K,xe+fn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,Rt,Ke+fn)),U.blitFramebuffer($t,ne,$t+Bt,ne+Ct,Ht,fe,Ht+Bt,fe+Ct,U.DEPTH_BUFFER_BIT,U.NEAREST);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||kt.has(E)){let Me=kt.get(E),_n=kt.get(O);wt.bindFramebuffer(U.READ_FRAMEBUFFER,V),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let fi=0;fi<Ut;fi++)fs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,K,xe+fi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,K),Ys?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_n.__webglTexture,Rt,Ke+fi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_n.__webglTexture,Rt),K!==0?U.blitFramebuffer($t,ne,$t+Bt,ne+Ct,Ht,fe,Ht+Bt,fe+Ct,U.COLOR_BUFFER_BIT,U.NEAREST):Ys?U.copyTexSubImage3D(zt,Rt,Ht,fe,Ke+fi,$t,ne,Bt,Ct):U.copyTexSubImage2D(zt,Rt,Ht,fe,$t,ne,Bt,Ct);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ys?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(zt,Rt,Ht,fe,Ke,Bt,Ct,Ut,De,Pn,Ue.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(zt,Rt,Ht,fe,Ke,Ue.width,Ue.height,Ut,De,Ue.data):U.texSubImage3D(zt,Rt,Ht,fe,Ke,Bt,Ct,Ut,De,Pn,Ue):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Rt,Ht,fe,Bt,Ct,De,Pn,Ue.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Rt,Ht,fe,Ue.width,Ue.height,De,Ue.data):U.texSubImage2D(U.TEXTURE_2D,Rt,Ht,fe,Bt,Ct,De,Pn,Ue);wt.pixelStorei(U.UNPACK_ROW_LENGTH,Hn),wt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we),wt.pixelStorei(U.UNPACK_SKIP_PIXELS,qs),wt.pixelStorei(U.UNPACK_SKIP_ROWS,In),wt.pixelStorei(U.UNPACK_SKIP_IMAGES,wl),Rt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(zt),wt.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){tt=0,X=0,ct=null,wt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Ps={};yg(Ps,{CAST:()=>jo,HG:()=>wi,ITEMS:()=>g0,L:()=>Cs,MUTS:()=>el,Match:()=>Qo,NET:()=>ci,NEXT:()=>Fh,POWER_T:()=>x0,RB:()=>Uh,SERV:()=>ga,W:()=>rs,ballStep:()=>td,clamp:()=>Xe,kindOf:()=>tl,predict:()=>jf,side:()=>Tn,solve:()=>Qf});var rs=6.6,Cs=13,wi=3.5,ci=.95,ga=8.6,Uh=.19,Ko=11,Xe=(i,t,e)=>i<t?t:i>e?e:i,Tn=i=>i?-1:1,on=Math.hypot,jo=[{id:"gorila",st:[2,5,3,2,2]},{id:"rana",st:[4,3,3,3,5]},{id:"zorro",st:[5,4,3,4,3]},{id:"elefante",st:[1,5,5,3,1]},{id:"pulpo",st:[2,2,5,4,2]},{id:"pinguino",st:[4,2,2,4,2]},{id:"camaleon",st:[3,3,3,5,4]},{id:"panda",st:[3,4,2,3,2]}],tl=i=>jo.find(t=>t.id===i)||jo[0],Fh={gorila:1,rana:1,camaleon:1,panda:1},el=["ice","moon","turbo","giant","mini","bomb","fat","coco","ban"],g0=["star","bomb","big","small","ban","x2","coco"],p0=i=>i>1?1+(i-1)*.55:.5+i*.5,m0=i=>i>1?1-(i-1)*.1:1+(1-i)*.3,x0={zorro:7,elefante:4,pulpo:6.8,pinguino:3.7};function td(i,t){let e=i.p[2],n="";i.v[1]-=Ko*t,i.p=[i.p[0]+i.v[0]*t,i.p[1]+i.v[1]*t,i.p[2]+i.v[2]*t];let s=i.p,r=i.v;if(!i.out){(e*s[2]<0||e!==0&&s[2]===0)&&(s[1]<.95+.19*.2?(s[2]=Math.sign(e)*.06,r[2]*=-.16,r[0]*=.4,r[1]=Math.min(r[1],0)*.5,n="net"):s[1]<.95+.19*.9&&(r[2]*=.72,r[1]=Math.max(r[1],1.6),n="cord"));for(let[o,l]of[[0,6.6],[2,13]])Math.abs(s[o])>l-.19&&s[o]*r[o]>0&&(s[1]<3.5?(s[o]=Math.sign(s[o])*(l-.19),r[o]*=-.76,r[2-o]*=.93,r[1]*=.96,n="wall"):Math.abs(s[o])>l+.19&&(i.out=!0,n="out"))}let a=i.out?-1.2:0;if(s[1]<a+.19&&r[1]<0){s[1]=a+.19;let o=i.spin||[.74,.84];r[1]=-r[1]*(i.n?.7:o[0]);let l=i.n?.8:o[1];r[0]*=l,r[2]*=l,i.n=(i.n||0)+1,n="floor"}return n}var Kf=1/120;function jf(i,t=0){let e={p:i.p.slice(),v:i.v.slice(),spin:i.spin,out:i.out,n:i.n||0},n=[],s=t,r=null;for(let a=0;a<480;a++){a%2===0&&n.push({p:e.p,v:e.v.slice(),t:a*Kf,n:s});let o=td(e,Kf);if(o==="floor"&&(s++,r||(r={p:e.p.slice(),t:a*Kf}),s-t>=2||e.out||s>=2)||o==="out")break}return{pts:n,land:r}}function Qf(i,t,e,n,s=.3){for(;;n+=.025){let r=[(t-i[0])/n,(.19-i[1])/n+Ko*n/2,(e-i[2])/n];if(i[2]*e>=0||n>2.6)return{v:r,T:n};let a=-i[2]/r[2];if(i[1]+r[1]*a-Ko*a*a/2>.95+.19+s)return{v:r,T:n}}}var zM=[0,15,30,40],Qo=class{constructor({cast:t,games:e=2,rng:n=Math.random,mod:s="",home:r=t.length/2,rule:a={type:"sets"},mut:o="",items:l=["star"]}={}){let c=[r,t.length-r],h=/target|coins|rally/.test(a.type),p=a.type==="boss";Object.assign(this,{rule:a,many:h,items:l===1?g0:l,count:0,goal:a.to||0,clock:a.time||0,hp:[3,a.hp||0],win:-1,haz:[],coins:[],tgts:[],fuse:0,x2:1,atk:5,rain:2,spun:0}),Object.assign(this,{rng:n,need:e,pts:[0,0],games:[0,0],events:[],over:!1,t:0,server:0,rally:0,longest:0,played:0,fx:[],phase:"intro",phaseT:0}),this.size=r,this.men=t.map((u,f)=>{let d=tl(u),[v,m,g,y,S]=d.st,_=f<r?0:1;return{id:f,team:_,slot:_?f-r:f,sz:1,sz0:1,szT:0,slip:0,combo:0,boss:p&&_?1:0,kind:d.id,speed:4.3+v*.38+(c[_]===1?1.3:0),power:m,reach:1.02+g*.12,control:y,jump:2.35+S*.16,energy:25,assist:0,help:0,stats:{hit:0,win:0,smash:0,fail:0,pow:0,best:0}}}),s&&(this.men[0][s]+=s==="reach"?.12:1),this.ball={p:[0,1,0],v:[0,0,0],held:0},this.order=h?t.map((u,f)=>f).slice(r):Array.from({length:Math.max(...c)*2},(u,f)=>f%2?r+(f>>1)%c[1]:(f>>1)%c[0]),this.sv=0,this.setMut(o,!0),this.setup()}emit(t,e){this.events.push({type:t,...e})}resize(t,e,n=0){t.reach*=p0(e)/p0(t.sz),t.speed*=m0(e)/m0(t.sz),t.sz=e,t.szT=n}setMut(t,e){this.mut=t,Ko=t==="moon"?6:11;for(let n of this.men)n.sz0=(n.boss?1.85:1)*(t==="giant"?1.5:t==="mini"?.62:1),this.resize(n,n.sz0);e||this.emit("mut",{k:t})}get heat(){return this.rule.type==="rally"?Xe(this.count/this.goal,0,1):Xe((this.rally-3)/10,0,1)}get stars(){let{type:t,to:e,time:n}=this.rule;return this.win!==0?0:t==="points"?this.pts[1]<=e*.34?3:this.pts[1]<=e*.67?2:1:t==="boss"||t==="rally"?Xe(this.hp[0],1,3):this.many?this.clock>=n*.4?3:this.clock>=n*.18?2:1:3}get serverId(){return this.order[this.sv%this.order.length]}label(t){if(this.rule.type!=="sets")return String(this.pts[t]);let[e,n]=this.pts;return e>=3&&n>=3?"40":String(zM[Math.min(3,this.pts[t])])}get golden(){return this.rule.type==="sets"&&this.pts[0]===3&&this.pts[1]===3}setup(){let t=!1;if(this.rule.wheel&&this.played&&this.played%2===0&&this.spun!==this.played){this.spun=this.played;let a=el.filter(l=>l!==this.mut&&!(this.past||[]).includes(l)),o=a[Math.floor(this.rng()*a.length)];this.past=[...this.past||[],o].slice(-5),this.setMut(o),t=!0}let e=this.men[this.serverId],n=this.rule.type==="sets"?this.pts[0]+this.pts[1]:this.played,s=n%2===0?1:-1;this.boxX=-s*Tn(e.team),this.receiver=null;let r=s*Tn(e.team);for(let a of this.men){let o=Tn(a.team),l,c,h=this.men.filter(p=>p.team===a.team);if(a.team===e.team)a===e?(l=r*3,c=10):(l=-r*2.6,c=3.4);else{let p=h.length===1?h[0]:h[(n+(a.team?1:0))%2];a===p?(l=-r*3.5,c=10.6,this.receiver=a.id):(l=r*3,c=7)}Object.assign(a,{x:l,z:c*o,y:0,vx:0,vz:0,vy:0,home:Math.sign(l)||1,want:"",wantT:0,charge:0,hitT:9,swing:null,stun:0,slow:0,dive:0,diveD:[0,0],rest:0,sup:!1,fast:0,prev:{},mood:0,slip:0,combo:a.combo||0}),a.sz!==a.sz0&&this.resize(a,a.sz0)}if(this.haz=[],this.x2=1,this.fuse=this.mut==="bomb"?7+this.rng()*5:0,this.fuse0=this.fuse,this.rain=1.6,this.rainOn=0,this.atk=3.5+this.rng()*2,this.mut==="ban")for(let a of[0,1])this.bananas(a,3);this.star=null,this.starT=this.rule.type==="sets"?2.5+this.rng()*5:1.2+this.rng()*2,this.fx=[],this.phase="serve",this.phaseT=t?-1.5:0,this.rally=0,this.last=-1,this.lastId=-1,this.bounces=0,this.path=null,this.serve=!0,this.volleyed=!1,this.ball={p:[e.x+.5*Tn(e.team),.95,e.z-.3*Tn(e.team)],v:[0,0,0],held:1,big:0,hid:0,n:0,spin:null,out:!1,team:-1,pow:""}}can(t){return this.phase==="play"&&this.last!==t&&!this.ball.out&&this.ball.p[2]*Tn(t)>-.15&&this.bounces<2&&!(this.serve&&this.bounces===0)}give(t,e){let n=t.energy;t.energy=Math.min(100,n+e),n<100&&t.energy>=100&&this.emit("ready",{id:t.id})}shoot(t,e){let n=this.ball,s=Tn(t.team),r=this.rng,a=Xe(e.d/t.reach,0,1.4),o=Xe(t.charge/.55,0,1),l=on(t.vx,t.vz)<5,c=t.want||"hit",h=Xe(t.ax||0,-1,1),p=(t.az||0)*-s,u=n.p[1]>1.95&&c==="hit"&&!e.dive,f=Math.abs(t.z)<5,d=n.big&&n.team!==t.team,v=t.sup,m=e.dive||d,g=!m&&o>.55&&a<.72&&l&&!t.slow,y,S,_,T=.28,M=[.74,.84],x=t.power*.02+o*.2+(g?.07:0);if(Math.abs(h)<.2&&!t.bot){let N=this.men.filter(D=>D.team!==t.team),z=N.reduce((D,V)=>D+V.x,0)/N.length;if(h=Xe(-z/6.6,-.45,.45),this.tgts.length){let D=this.tgts.reduce((V,G)=>Math.abs(G.x-t.x)<Math.abs(V.x-t.x)?G:V);h=Xe(D.x/(6.6*.85),-.95,.95)}else if(this.star&&this.star.t>.5&&this.rule.type!=="sets"){let D=Math.abs(n.p[2])/(Math.abs(n.p[2])+8.8);h=Xe((n.p[0]+(this.star.x-n.p[0])/Math.max(.2,D))/(6.6*.85),-.95,.95)}}if(c==="lob"&&p>.45?(c="drop",y=h*6.6*.75,S=-s*2.3,_=.92,T=.16,M=[.6,.35]):c==="lob"?(y=h*6.6*.72,S=-s*(10.6+o*.7),_=1.85+o*.15,T=1.4,M=[.7,.7]):u?(c="smash",y=h*6.6*.85,S=-s*(f?6.2+o*1.4:8.3),_=(f?.5:.68)-x*.55,T=.07,M=[.86,.95],g&&Math.abs(t.z)<3.9&&a<.5&&t.power>2&&(M=[1.32,.72],S=-s*5,c="kick")):(c=f&&this.bounces===0?"volley":"drive",y=h*6.6*.85,S=-s*(c==="volley"?8+o*1.6:9.2+o*1.6),_=(c==="volley"?.7:.96)-x*1.15,T=.16),m&&(c=d&&!e.dive?"heavy":"dive",_=1.45,S=-s*7.6,y*=.6,T=.7,M=[.74,.8]),t.fast>0&&/drive|volley|smash/.test(c)&&(_*=.78,M=[.35,.8]),this.serve&&this.rally===0&&(c="serve"),!m&&c!=="serve"){let N=c==="lob"||c==="drop";N||(_*=1-this.heat*(this.rule.type==="sets"?.22:.32)),_*=this.mut==="turbo"?N?.92:.8:this.mut==="moon"?1.16:this.mut==="fat"?1.1:1}let b="";!t.bot&&c!=="serve"&&(t.combo=g?t.combo+1:0,t.combo>=3&&!v&&!/lob|drop/.test(c)&&(t.combo=0,b="fuego",_*=.74,M=[.55,.88],T=Math.min(T,.12),this.emit("fire",{id:t.id}))),v&&(b=t.kind,t.sup=!1,b==="gorila"&&(_=Math.min(_,.62),S=-s*7.4,M=[.7,.9],c="super"),b==="rana"&&(_=Math.min(_,.8),c="super"),b==="panda"&&(_=Math.max(.9,_),M=[.62,.75],c="super"),b==="camaleon"&&(c="super"));let P=((6-t.control)*.07+a*.3+(t.slow?.3:0)-o*.12)*(t.bot?.55+(t.err||0):.45);y+=(r()-.5)*2*P,S+=(r()-.5)*2.4*P,y=Xe(y,-6.6+.5,6.6-.5),S=-s*Xe(Math.abs(S),1.4,13-.8),t.bot&&c!=="serve"&&r()<t.wild*(.3+a*1.5+on(...n.v)/22+(l?0:.4))&&(r()<.5?S-=s*3:(T=-.5,_*=.72));let{v:A}=Qf(n.p,y,S,Math.max(.36,_),T);this.launch(t,A,M,c,b,g)}launch(t,e,n,s,r,a){let o=this.ball,l=on(...e);Object.assign(o,{v:e,spin:n,held:0,n:0,big:r==="panda"?1:0,hid:r==="camaleon"?1:0,pow:r,team:t.team,out:!1}),this.last=t.team,this.lastId=t.id,this.bounces=0,this.rally++,this.rally>1&&(this.serve=!1),this.hitAt=this.t,this.path=jf(o),this.pathT=0,t.stats.hit++,t.stats.best=Math.max(t.stats.best,l),(s==="smash"||s==="kick")&&t.stats.smash++,this.rule.type==="rally"&&!t.team&&this.count++;let c=o.p;t.swing={kind:s,side:c[0]>=t.x?1:-1,y:c[1],p:c.slice()},t.hitT=0,t.want="",t.charge=0,t.rest=s==="dive"?.55:s==="smash"||s==="kick"?.26:.14,this.give(t,a?17:s==="serve"?4:10),this.emit("hit",{id:t.id,team:t.team,kind:s,pow:r,perfect:a,v:l,p:c.slice()}),this.rule.type==="rally"&&this.count>=this.goal&&this.finish(1)}bananas(t,e){for(let n=0;n<e;n++)this.haz.push({k:"ban",team:t,x:(this.rng()-.5)*10,z:Tn(t)*(2.5+this.rng()*8),t:30})}drop(t,e,n,s=1.15){this.haz.push({k:"coco",team:t,x:Xe(e,-6.6+.6,6.6-.6),z:Xe(Math.abs(n),.8,13-.7)*Tn(t),t:s,t0:s})}take(t,e,n){let s=this.men.filter(a=>a.team!==e.team),r=this.men.filter(a=>a.team===e.team);if(this.emit(t==="star"?"star":"item",{k:t,id:e.id,team:e.team,p:n}),t==="star"&&this.give(e,50),t==="bomb"&&!this.fuse&&(this.fuse=this.fuse0=5.5+this.rng()*2),t==="x2"&&(this.x2=2),t==="ban"&&this.bananas(1-e.team,5),t==="coco"&&(this.rainOn=5,this.rainTeam=1-e.team,this.rain=.1),t==="big")for(let a of r)this.resize(a,a.sz0*1.5,9);if(t==="small")for(let a of s)this.resize(a,a.sz0*.58,9)}world(t){let e=this.ball,n=this.rng;for(let s of this.men)s.szT>0&&(s.szT-=t)<=0&&(this.resize(s,s.sz0),this.emit("back",{id:s.id}));for(let s of this.haz)if(s.t-=t,s.k==="ban")for(let r of this.men)s.t>0&&r.team===s.team&&r.y<.2&&r.slip<=0&&on(r.x-s.x,r.z-s.z)<.55&&(s.t=0,r.stun=.85,r.slip=.85,r.want="",this.emit("slip",{id:r.id}));else if(s.t<=0){this.emit("coco",{p:[s.x,.2,s.z]});for(let r of this.men)r.team===s.team&&on(r.x-s.x,r.z-s.z)<1.15&&(r.stun=r.boss?.4:.9,r.want="",this.emit("bonk",{id:r.id}))}if(this.haz.length&&(this.haz=this.haz.filter(s=>s.t>0)),this.rainOn>0&&(this.rainOn-=t),(this.mut==="coco"||this.rainOn>0)&&(this.rain-=t)<=0){let s=this.rainOn>0?this.men.filter(a=>a.team===this.rainTeam):this.men,r=s[Math.floor(n()*s.length)];this.rain=this.rainOn>0?.55:1.1+n()*.6,this.drop(r.team,r.x+r.vx*.5+(n()-.5)*2.4,r.z+(n()-.5)*2.4)}if(this.rule.type==="boss"&&(this.atk-=t)<=0){let s=this.men.find(r=>r.boss);this.atk=4.6-(1-this.hp[1]/this.rule.hp)*1.8+n(),this.emit("atk",{id:s.id});for(let r of this.men)if(!r.team)for(let a=0;a<2;a++)this.drop(0,r.x+(n()-.5)*(a?6:1.6),r.z+(n()-.5)*(a?5:1.6),1.2+a*.35)}if(this.fuse>0&&(this.fuse-=t)<=0){let s=e.p[2]>0?0:1;this.fuse=0,this.emit("boom",{p:e.p.slice(),team:s});for(let r of this.men)r.team===s&&(r.stun=1);this.point(1-s,"boom");return}if(this.rule.type==="coins"){for(;this.coins.length<3;){let s,r=0;do s={x:(n()-.5)*11,z:1.6+n()*9.4,t:0};while(r++<12&&(on(s.x-this.men[0].x,s.z-this.men[0].z)<3.4||this.coins.some(a=>on(a.x-s.x,a.z-s.z)<2.5)));this.coins.push(s)}for(let s of this.coins)if(s.t+=t,s.t>.3)for(let r of this.men)!r.team&&!s.got&&on(r.x-s.x,r.z-s.z)<.85&&(s.got=1,this.score(s,"coin",[s.x,.8,s.z]));this.coins=this.coins.filter(s=>!s.got)}if(this.rule.type==="target"){for(;this.tgts.length<4;){let s=(n()-.5)*10;this.tgts.push({x:s,x0:s,y:.9+n()*1.5,z:-3-n()*7.5,c:Math.floor(n()*5),s:n()*6,t:0})}for(let s of this.tgts)s.t+=t,this.rule.move&&(s.x=Xe(s.x0+Math.sin(s.t*1.1+s.s)*1.6,-6.6+.7,6.6-.7)),this.last===0&&s.t>.3&&on(e.p[0]-s.x,e.p[1]-s.y,e.p[2]-s.z)<1.2&&(s.got=1,this.score(s,"popped",[s.x,s.y,s.z]));this.tgts=this.tgts.filter(s=>!s.got)}this.clock>0&&(this.clock-=t)<=0&&(this.clock=0,this.finish(0))}score(t,e,n){this.count++,this.emit(e,{p:n,c:t.c}),this.count>=this.goal&&this.finish(1)}finish(t){this.over||(this.over=!0,this.win=t?0:1,this.phase="point",this.phaseT=1.9,this.longest=Math.max(this.longest,this.rally),this.men.forEach(e=>{e.mood=e.team===this.win?1:-1}),this.emit("point",{team:this.win,why:t?"goal":"time",id:-1,by:-1,rally:this.rally,game:!1,end:!0,p:this.ball.p.slice()}))}power(t){if(t.energy<100||t.sup||this.phase!=="play")return!1;t.energy=0,t.stats.pow++;let e=this.men.filter(s=>s.team!==t.team),n=x0[t.kind];if(this.emit("power",{id:t.id,team:t.team,kind:t.kind}),Fh[t.kind])t.sup=!0;else if(t.kind==="zorro")t.fast=n;else if(t.kind==="pulpo")for(let s of[...e,null])this.fx.push({type:"ink",team:1-t.team,t:n,x:s?Xe(s.x+(this.rng()-.5)*2,-6.6+1.4,6.6-1.4):(this.rng()-.5)*7,z:s?Xe(s.z,-13+1.6,13-1.6):-Tn(t.team)*7,r:1.9});else this.fx.push({type:t.kind==="elefante"?"wind":"ice",team:1-t.team,t:n,x:0,z:0,r:0});return!0}move(t,e,n){t.hitT+=n,t.rest=Math.max(0,t.rest-n),t.fast=Math.max(0,t.fast-n),t.stun=Math.max(0,t.stun-n),t.slip=Math.max(0,t.slip-n);let s=Tn(t.team),r=e.mx||0,a=e.mz||0,o=on(r,a);o>1&&(r/=o,a/=o),t.ax=e.ax===void 0?r:e.ax,t.az=e.az===void 0?a:e.az,t.slow=this.fx.some(m=>m.type==="ink"&&m.team===t.team&&on(t.x-m.x,t.z-m.z)<m.r)?1:0;let l=this.mut==="ice"||t.slip>0||this.fx.some(m=>m.type==="ice"&&m.team===t.team),c=this.fx.find(m=>m.type==="wind"&&m.team===t.team),h=this.phase==="play"||this.phase==="point";e.power&&!t.prev.power&&this.power(t),t.prev.power=!!e.power;for(let m of["hit","lob"])e[m]&&!t.prev[m]&&t.stun<=0&&(t.want=m,t.wantT=0,t.charge=0),!e[m]&&t.prev[m]&&t.want===m&&(t.wantT=.001),t.prev[m]=!!e[m];if(t.want&&(t.charge+=n,!t.prev[t.want]&&(t.wantT+=n)>.5&&(t.want="",t.charge=0)),this.phase==="serve"){t.id===this.serverId&&(t.x=Xe(t.x+r*3*n,Math.sign(t.x)>0?.7:-6.6+.8,Math.sign(t.x)>0?6.6-.8:-.7));return}let p=t.speed*(t.fast>0?1.75:1)*(t.slow?.42:1)*(t.want&&t.charge>.1?.8:1)*(t.rest>0?.35:1)*(this.phase==="point"?.35:1);(t.stun>0||!h)&&(p=0);let u=r*p,f=a*p;if(t.dive>0)t.dive-=n,u=t.diveD[0],f=t.diveD[1],t.vx=u,t.vz=f;else{let m=(t.slip>0?5:l?this.mut==="ice"?13:5:t.y>0?14:52)*n,g=u-t.vx,y=f-t.vz,S=on(g,y);S<=m?(t.vx=u,t.vz=f):(t.vx+=g/S*m,t.vz+=y/S*m)}c&&(t.vz+=s*30*n*(t.kind==="elefante"?.4:1)),t.x+=t.vx*n,t.z+=t.vz*n,(t.y>0||t.vy>0)&&(t.vy-=(this.mut==="moon"?10:17)*n,t.y=Math.max(0,t.y+t.vy*n),t.y===0&&(t.vy=0,this.emit("land",{id:t.id}))),t.x=Xe(t.x,-6.6+.45,6.6-.45);let d=Xe(t.z*s,.55,13-.45);d!==t.z*s&&l&&(t.vz*=-.4),t.z=d*s;let v=on(t.vx,t.vz);t.run=v,h&&this.phase==="play"&&this.reachBall(t,n)}reachBall(t){if(!t.want||t.stun>0||t.rest>.2||!this.can(t.team))return;let e=this.ball,n=Tn(t.team),s=this.path&&this.path.pts;if(!s)return;let r=this.t-this.hitAt,a=Math.max(0,Math.round((r-this.pathT)*60)),o=t.z-n*.35;if(t.sup&&t.kind==="rana"){let f=on(e.p[0]-t.x,e.p[2]-t.z);f<6.6&&(this.bounces>0||f<4)&&(this.emit("tongue",{id:t.id,p:e.p.slice()}),this.shoot(t,{d:0}));return}let l=1.75*(t.sz>1?1+(t.sz-1)*.7:.6+t.sz*.4),c=(f,d=t.y)=>{let v=f[1]-d,m=v>l?v-l:v<.35?(.35-v)*.5:0;return on(f[0]-t.x,f[2]-o,m*1.2)};if(t.want==="hit"&&t.y===0&&t.vy===0&&t.dive<=0)for(let f=a+5;f<Math.min(s.length,a+17);f++){let d=s[f].p;if(d[1]<2.05||d[1]>t.jump+1.05||d[2]*n<0||on(d[0]-t.x-t.vx*.15,d[2]-o-t.vz*.15)>t.reach*.8)continue;let v=(f-a)/60,m=Xe(d[1]-1.75,.15,2);if(!(s[f].v[1]>1.5&&d[1]<2.6)){t.vy=Math.min(8.2,m/v+8.5*v),this.emit("jump",{id:t.id});break}}let h=c(e.p),p=s[a+1],u=p?c(p.p,Math.max(0,t.y+t.vy/60)):9;if(h<t.reach&&(u>=h-.004||h<.42)){if(e.p[1]>1.95&&t.y===0&&t.want==="hit"&&t.vy<=0&&e.v[1]>0)return;this.shoot(t,{d:h,dive:t.dive>0});return}if(t.dive<=0&&t.y===0){let f=99,d=0;for(let m=a;m<Math.min(s.length,a+26)&&!(s[m].p[2]*n<0||s[m].n>1);m++){let g=c(s[m].p);g<f&&(f=g,d=m)}let v=(d-a)/60;if(f<90&&v>.05&&v<.3&&d<a+25){let m=s[d].p,g=m[0]-t.x,y=m[2]-o,S=on(g,y),_=t.reach*.85+t.run*v;if(S>_&&S<t.reach+2.5&&m[1]<1.9){let T=Math.min(13,S/Math.max(.12,v));t.dive=Math.max(v,.16)+.04,t.diveD=[g/S*T,y/S*T],this.emit("dive",{id:t.id})}}}}point(t,e){if(this.phase!=="play")return;let n=this.men[this.lastId],s=this.rule.type,r=t===0&&(this.x2>1||e==="boom"||e==="over"||n&&n.team===0&&(this.ball.pow||/smash|kick|super/.test((n.swing||{}).kind)))?2:1;this.fuse=0,this.longest=Math.max(this.longest,this.rally),this.played++,n&&(n.team===t?n.stats.win++:n.stats.fail++),this.men.forEach(c=>{c.mood=c.team===t?1:-1,c.sup=!1,this.give(c,c.team===t?6:16)});let a=!1,o=!1,l=1;this.phase="point",this.won=t,s==="sets"?(this.pts[t]++,this.pts[t]>=4&&(a=!0,this.games[t]++,this.pts=[0,0]),this.phaseT=a?2.8:1.9,o=this.games[t]>=this.need):(this.phaseT=this.many?1.05:1.45,s==="points"?(l=this.x2,this.pts[t]+=l,o=this.pts[t]>=this.rule.to):s==="boss"?(l=t?1:r,this.hp[1-t]=Math.max(0,this.hp[1-t]-l),o=this.hp[1-t]<=0):s==="rally"&&t&&(this.hp[0]--,o=this.hp[0]<=0)),o&&(this.win=t),this.emit("point",{team:t,why:e,id:n?n.id:-1,by:n?n.team:-1,rally:this.rally,game:a,end:o,val:l,p:this.ball.p.slice()}),o&&(this.over=!0,this.phaseT=s==="sets"?3:2.4),this.newGame=s==="sets"?a:this.many||this.played%2===0}touch(t){let e=this.ball,n=this.last,s=e.p[2]>0?0:1;if(t==="net"||t==="cord"){this.path=jf(e,this.bounces),this.pathT=this.t-this.hitAt,this.emit(t,{p:e.p.slice()});return}if(t==="out"){this.emit("over",{p:e.p.slice()}),this.bounces?this.point(n,"over"):this.point(1-n,"out");return}if(t==="wall"){this.emit("wall",{p:e.p.slice(),v:on(...e.v)}),s!==n&&this.bounces===0&&this.point(1-n,"glass");return}if(this.bounces++,this.emit("bounce",{p:e.p.slice(),v:Math.abs(e.v[1]),n:this.bounces,side:s}),e.pow==="gorila"&&this.bounces===1){e.pow="",this.emit("quake",{p:e.p.slice()});for(let r of this.men)r.team!==n&&r.y<.3&&on(r.x-e.p[0],r.z-e.p[2])<4.3&&(r.stun=.55,r.want="")}this.phase==="play"&&(this.bounces===1?s===n&&this.point(1-n,"net"):this.point(n,s===n?"back":"double"))}step(t,e){this.t+=t,this.phase==="play"&&this.world(t),this.phaseT+=this.phase==="serve"?t:-t;let n=this.ball;for(let s of this.fx)s.t-=t;if(this.fx.length&&(this.fx=this.fx.filter(s=>s.t>0)),this.men.forEach((s,r)=>this.move(s,e[r]||{},t)),this.phase==="serve"){let s=this.men[this.serverId],r=Tn(s.team);if(n.p=[s.x+.42*r,.95,s.z-.35*r],this.phaseT>.5&&s.want||this.phaseT>(s.bot?2:this.rule.type==="sets"?9:6)){let a=Xe(s.ax||0,-1,1),o=Xe(s.charge/.5,0,1);if(s.prev[s.want]&&s.charge<.5)return;let l=Math.sign(this.boxX)*Xe(3+a*Math.sign(this.boxX)*2.1,.8,5.2);s.want="hit",this.phase="play",this.phaseT=0;let{v:c}=Qf(n.p,l,-r*(5.6+o*1.5),1.08-o*.2-s.power*.015,.18);this.launch(s,c,[.72,.86],"serve","",!1),this.serve=!0}return}if(this.phase==="play"){let s=this.star;if(s)s.t-=t,this.last>=0&&on(n.p[0]-s.x,n.p[1]-s.y,n.p[2]-s.z)<(this.rule.type==="sets"?.82:1.1)+(n.big?.3:0)?(this.star=null,this.starT=this.rule.type==="sets"?7+this.rng()*6:2.5+this.rng()*2.5,this.take(s.k||"star",this.men[this.lastId],[s.x,s.y,s.z])):s.t<=0&&(this.star=null,this.starT=5+this.rng()*5);else if(this.items.length&&this.rally>(this.rule.type==="sets"?1:0)&&(this.starT-=t)<=0){let r=this.items.filter(a=>a!==this.lastItem&&!(a==="bomb"&&this.fuse>0)&&!(a==="x2"&&this.x2>1));this.star={k:this.lastItem=r.length?r[Math.floor(this.rng()*r.length)]:this.items[0],x:(this.rng()-.5)*8.4,y:this.rule.type==="sets"?1.75+this.rng()*.8:1.55+this.rng()*.5,z:0,t:9},this.emit("starOn",{p:[this.star.x,this.star.y,0]})}}if(this.phase==="play"||this.phase==="point"&&!n.held){let s=td(n,t);s&&this.touch(s),this.phase==="play"&&this.t-this.hitAt>6&&this.point(this.last,"double")}if(this.phase==="point"&&this.phaseT<=0){if(this.over){this.phase="end",Ko=11,this.emit("end",{});return}this.newGame&&this.sv++,this.setup(),this.emit("setup",{})}}};var{clamp:as,side:Oh,W:kM,L:ed}=Ps,xa=Math.hypot,va=class{constructor(t,e,n=Math.random){Object.assign(this,{id:t,s:e,rng:n,in:{},seen:-1,plan:null,t:0,wait:0})}think(t,e){let n=t.men[this.id],s=this.in,r=this.s,a=this.rng,o=Oh(n.team),l=t.ball;if(n.bot=!0,n.err=(1-r)*.75,n.wild=(.035+(1-r)*.1)*(t.men.filter(m=>m.team===n.team).length===1&&!n.boss?1+(1-r)*1.1:1),Object.assign(s,{mx:0,mz:0,hit:!1,lob:!1,power:!1}),t.phase==="serve")return t.serverId!==n.id||(this.wait||(this.wait=t.rule.type==="sets"?.9+a()*.7:.55+a()*.4),t.phaseT>this.wait&&(s.hit=t.phaseT<this.wait+.15+r*.4,s.ax=this.sx===void 0?this.sx=a()*2-1:this.sx)),s;if(this.wait=0,this.sx=void 0,t.phase!=="play")return this.plan=null,s;this.seen!==t.hitAt&&(this.seen=t.hitAt,this.react=t.last===n.team?.1:.42-r*.22+a()*.14+(l.hid&&t.last!==n.team?.4:0),this.plan=null,this.t=0,this.off=[(a()-.5)*2*(1-r)*(l.hid?1.9:.85),(a()-.5)*2*(1-r)*(l.hid?1.9:.7)]),this.path!==t.path&&(this.path=t.path,this.plan=null);let c=t.t-t.hitAt,h,p=t.men.filter(m=>m.team===n.team),u=p.find(m=>m!==n);if(c<this.react)h=[n.x+n.vx*.1,n.z];else if(t.last!==n.team){this.t-=e,(!this.plan||this.t<=0)&&(this.t=.12,this.plan=this.choose(t,n,u));let m=this.plan;if(m){let g=m.t-(c-t.pathT);h=[m.x+this.off[0]*as(g,0,1),m.z+this.off[1]*as(g,0,1)];let y=.2+r*.42;if(g<y&&g>-.25&&(m.mine||n.sup&&n.kind==="rana")){let S=m.lob?"lob":"hit";s[S]=!0,n.want||this.aim(t,n,m)}n.want&&(s[n.want]=!0,s.ax=this.ax,s.az=this.az)}else h=this.post(t,n,u)}else this.plan=null,h=this.post(t,n,u);let f=h[0]-n.x,d=h[1]-n.z,v=xa(f,d);if(v>.12){let m=Math.min(1,v/.55)*(.8+.2*r);s.mx=f/v*m,s.mz=d/v*m,s.ax===void 0&&(s.ax=0)}if(s.az===void 0&&(s.az=0),t.haz.length&&r>.25&&!n.boss)for(let m of t.haz){let g=n.x-m.x,y=n.z-m.z,S=xa(g,y);if(m.team===n.team&&S<(m.k==="ban"?.95:1.5)&&this.dodge(m,r)){let _=S||1;s.mx=as(s.mx*.4+(g||.3)/_,-1,1),s.mz=as(s.mz*.4+y/_,-1,1);break}}if(n.energy>=100&&!n.sup){let m=t.last!==n.team&&c>.2;(Fh[n.kind]||n.kind==="zorro"?m:t.last===n.team&&c<.3)&&a()<.006+r*.05&&(s.power=!0)}return s}dodge(t,e){let n=this.id;return t.see=t.see||{},t.see[n]===void 0&&(t.see[n]=this.rng()<e*.85),t.see[n]}choose(t,e,n){let s=Oh(e.team),r=t.path.pts,a=t.t-t.hitAt-t.pathT,o=t.ball,l=this.s;if(o.out)return null;let c=d=>{let v=null,m=1e9,g=d.speed*(d.fast>0?1.7:1)*(d.slow?.5:1)*.92;for(let y=Math.max(0,Math.floor(a*60));y<r.length;y+=3){let S=r[y];if(S.p[2]*s<.2||S.n>1||t.serve&&S.n===0)continue;let _=S.p[1],T=d.jump+(l>.3?.8:.3);if(_>T||_<.22)continue;let M=S.t-a,x=S.p[0],b=as(S.p[2]*s+.35,.7,ed-.5)*s,P=Math.max(0,xa(x-d.x,b-d.z)-d.reach*.55),A=P/g+.04;if(A>M+.06)continue;let N=_>2.05&&S.v[1]<2,z=Math.abs(b)<5,D=M*.55+Math.abs(_-1)*.7;N?D=z?.1-l*.5+M*.3:1.2-l*.5+M*.4:S.n===0&&(D=z?.5+M*.4+Math.abs(_-1.2)*.3:1.5+M),D+=Math.max(0,A-M*.8)*2,D<m&&(m=D,v={x:x-(x>=d.x?.55:-.55),z:b,t:S.t,h:_,smash:N,near:z,late:A>M*.85,n:S.n})}return v&&{...v,cost:m}},h=c(e),p=!!h;if(n){let d=c(n);if(d&&h){let v=r[Math.min(r.length-1,Math.max(0,Math.round(h.t*60)))].p[0],m=(v*e.home>0?-.35:.35)+(n.bot?0:v*n.home>0?.5:-.1);p=h.cost+m<d.cost||h.cost+m===d.cost&&e.id<n.id}else if(!h&&!d){let v=r[r.length-1].p;if(p=xa(v[0]-e.x,v[2]-e.z)<xa(v[0]-n.x,v[2]-n.z),p)return{x:v[0],z:as(v[2]*s,.7,ed-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}}else if(!h){let d=r[r.length-1].p;return{x:d[0],z:as(d[2]*s,.7,ed-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}if(!p||!h)return null;let u=t.men.filter(d=>d.team!==e.team),f=u.every(d=>Math.abs(d.z)<5.6);return this.lobFor!==t.hitAt&&(this.lobFor=t.hitAt,this.lob=this.rng()<(h.smash?0:f?.2+l*.35:h.late?.4:.07),this.short=this.rng()<(f?0:l*.13)),{...h,mine:!0,lob:this.lob||this.short}}aim(t,e,n){let s=t.men.filter(c=>c.team!==e.team),r=Oh(e.team),a=this.rng,o=0,l=-9;for(let c of[-1,-.6,-.2,.2,.6,1]){let h=c*kM*.8,p=Math.min(...s.map(u=>xa(u.x+u.vx*.3-h,(u.z+r*8.5)*.35)))+a()*(1-this.s)*7;p>l&&(l=p,o=c)}this.ax=o,this.az=this.short&&n.lob?-r:0}post(t,e,n){let s=Oh(e.team),r=t.ball,a=t.men.filter(f=>f.team!==e.team),o,l,c=t.last!==e.team,h=a.some(f=>Math.abs(f.z)>7.6),p=t.path&&t.path.land,u=t.last===e.team&&p&&Math.abs(p.p[2])>9.4;if(l=c?Math.abs(e.z)<5.2?3.7:9:u||h?3.5+(1-this.s)*1.6:8.4,this.s<.2&&(l=Math.max(l,6)),n){let f=n.bot?e.home:(Math.sign(n.x-(e.home>0?.8:-.8))||1)*-1;n.bot||(e.home=f),o=f*3+as(r.p[0],-4,4)*.28}else o=as(r.p[0],-5,5)*.3,l=Math.max(l,c?7.6:5.4);return[o,l*s]}};var mr=[{id:"coco",f:"r",c:["#a8622c","#fff0d2"],up:"control"},{id:"rayo",f:"l",c:["#ffd21f","#1d2a7a"],up:"reach"},{id:"volcan",f:"d",c:["#ff4326","#3a1024"],up:"power"},{id:"sandia",f:"r",c:["#ff5468","#1f9d4d"],up:"control",wins:3},{id:"galaxia",f:"l",c:["#4b22b8","#ff8be0"],up:"reach",wins:6},{id:"oro",f:"d",c:["#ffc22e","#ffffff"],up:"power",wins:10}],Is=i=>mr.find(t=>t.id===i)||mr[0],ad={gorila:"volcan",rana:"rayo",zorro:"coco",elefante:"oro",pulpo:"galaxia",pinguino:"rayo",camaleon:"sandia",panda:"volcan"},od={r:[.182,.365,.125,.1,.56],l:[.176,.41,.1,.095,.58],d:[.176,.47,.075,.135,.585]},ld=(i,t)=>{let[e,n,s,r,a]=od[t];i.moveTo(-.024,.13),i.bezierCurveTo(-.06,.2,-e,n-.13,-e,n),i.bezierCurveTo(-e,n+s,-r,a,0,a),i.bezierCurveTo(r,a,e,n+s,e,n),i.bezierCurveTo(e,n-.13,.06,.2,.024,.13),i.closePath()},v0=i=>{let t=od[i][1]+(i==="d"?-.03:.005),e=[];for(let[n,s]of[[0,1],[.052,6],[.102,11]])for(let r=0;r<s;r++){let a=r/s*6.283+n*9;e.push([Math.cos(a)*n,t+Math.sin(a)*n])}return e},Hi=.2,cd=.11,zh=.5,nd={},id={},sd={};function _0(i,t){let[e,n]=t.c,s=od[t.f][1],r=(o,l,c=0,h=s)=>{i.fillStyle=l,i.beginPath(),i.arc(c,h,o,0,7),i.fill()},a=(o,l)=>{i.fillStyle=l,i.beginPath(),o.forEach(([c,h],p)=>i[p?"lineTo":"moveTo"](c,h)),i.closePath(),i.fill()};if(i.fillStyle=e,i.fillRect(-Hi,cd-.02,Hi*2,zh+.04),t.id==="coco"){r(.142,"#7d431b"),r(.125,n);for(let o of[-1,0,1])r(.021,"#7d431b",o*.05,s+(o?.035:-.03))}if(t.id==="rayo"&&(a([[-.2,.3],[.2,.5],[.2,.62],[-.2,.42]],"#ffef9a"),a([[.055,s+.15],[-.085,s-.02],[-.012,s-.01],[-.055,s-.16],[.09,s+.035],[.012,s+.025]],n)),t.id==="volcan"&&(a([[-.2,.1],[.2,.1],[.2,s-.02],[.13,s+.07],[.085,s-.03],[.03,s+.1],[-.03,s-.01],[-.085,s+.075],[-.13,s-.03],[-.2,s+.05]],"#ff9d1f"),a([[-.2,.1],[.2,.1],[.2,s-.12],[.12,s-.04],[.06,s-.12],[0,s],[-.06,s-.12],[-.12,s-.04],[-.2,s-.12]],"#ffe04a")),t.id==="sandia"){i.fillStyle=n,i.fillRect(-Hi,0,Hi*2,1),r(.155,"#d9f7c8"),r(.14,e);for(let o=0;o<9;o++){let l=o*2.4,c=.03+o*.0105;i.fillStyle="#2a1018",i.beginPath(),i.ellipse(Math.cos(l)*c,s+Math.sin(l)*c,.007,.013,l,0,7),i.fill()}}if(t.id==="galaxia"){let o=i.createRadialGradient(0,s,0,0,s,.2);o.addColorStop(0,"#ff7bd5"),o.addColorStop(.5,"#7a35e0"),o.addColorStop(1,"#26125f"),i.fillStyle=o,i.fillRect(-Hi,0,Hi*2,1);for(let l=0;l<46;l++){let c=l*2.399,h=.024*Math.sqrt(l);r(l%5?.0035:.009,"#ffffff",Math.cos(c)*h,s+Math.sin(c)*h)}i.strokeStyle="#ffe28a",i.lineWidth=.013,i.beginPath(),i.ellipse(0,s,.12,.035,.5,0,7),i.stroke(),r(.045,"#ffd257")}t.id==="oro"&&(a([[-.2,.2],[.2,.42],[.2,.5],[-.2,.28]],"#ffe58c"),a([[-.09,s-.07],[.09,s-.07],[.115,s+.06],[.05,s+.005],[0,s+.095],[-.05,s+.005],[-.115,s+.06]],n),r(.014,"#ff3b7d",0,s-.035)),i.lineWidth=.036,i.strokeStyle=t.id==="sandia"?"#0f6b33":t.id==="oro"?"#e08a00":t.id==="coco"?"#5f2f10":t.id==="galaxia"?"#ff8be0":n,i.beginPath(),ld(i,t.f),i.stroke()}function HM(i){if(nd[i.id])return nd[i.id];let t=document.createElement("canvas"),e=640;t.width=Hi*2*e,t.height=zh*e;let n=t.getContext("2d");n.setTransform(e,0,0,-e,Hi*e,(cd+zh)*e),_0(n,i);let s=new dn(t);return s.colorSpace=Ye,s.anisotropy=4,nd[i.id]=s}function GM(i){if(id[i])return id[i];let t=new Mi;ld(t,i);let e=new Ms;e.moveTo(0,.165),e.lineTo(-.036,.225),e.lineTo(.036,.225),e.closePath(),t.holes.push(e);for(let[a,o]of v0(i)){let l=new Ms;l.absarc(a,o,.0115,0,6.283,!0),t.holes.push(l)}let n=new Ui(t,{depth:.036,bevelEnabled:!0,bevelSize:.009,bevelThickness:.009,bevelSegments:2,curveSegments:9});n.translate(0,0,-.018);let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,(s.getX(a)+Hi)/(Hi*2),(s.getY(a)-cd)/zh);return id[i]=n}var Bh=null,rd=null;function y0(i){let t=Is(i),e=new Ce;Bh||(Bh=new Qi(.023,.15,4,10),Bh.translate(0,.045,0),rd=new je(.031,.031,.02,12),rd.translate(0,-.045,0));let n=new Gt(GM(t.f),new Oe({map:HM(t),roughness:.3,metalness:0})),s=new Gt(Bh,new Oe({color:"#f4f6ff",roughness:.8})),r=new Gt(rd,s.material);return n.castShadow=!0,e.add(n,s,r),e.scale.setScalar(1.34),e.userData.shared=!0,e}function hd(i){if(sd[i])return sd[i];let t=Is(i),e=document.createElement("canvas"),n=150;e.width=80,e.height=112;let s=e.getContext("2d");s.setTransform(n,0,0,-n,40,92),s.lineCap="round",s.strokeStyle="#1a1b4b",s.lineWidth=.075,s.beginPath(),s.moveTo(0,-.05),s.lineTo(0,.16),s.stroke(),s.strokeStyle="#ffffff",s.lineWidth=.042,s.stroke(),s.lineWidth=.034,s.strokeStyle="#1a1b4b",s.beginPath(),ld(s,t.f),s.stroke(),s.save(),s.clip(),_0(s,t),s.restore(),s.fillStyle="rgba(26,27,75,.55)";for(let[r,a]of v0(t.f))s.beginPath(),s.arc(r,a,.008,0,7),s.fill();return sd[i]=e.toDataURL()}var gr=Math.hypot,kh=(i,t,e)=>i<t?t:i>e?e:i,M0=i=>{let t=new It(i);return[t.r,t.g,t.b]},Hh=class{constructor(){this.prims=[],this.paints=[],this.bones=[],this.map={},this.extra=[]}bone(t,e,n){return this.map[t]=this.bones.length,this.bones.push({name:t,parent:e?this.map[e]:-1,pos:n}),this}_p(t,e,n,s,r){let a=n==="T";return this.prims.push({...t,b:this.map[e],c:a?[1,1,1]:M0(n),t:a?1:0,k:s===void 0?.05:s,tag:r||e}),this}ell(t,e,n,s,r,a,o){let l=null;if(o){let d=new ie().makeRotationFromEuler(new Nn(...o)).elements;l=[d[0],d[1],d[2],d[4],d[5],d[6],d[8],d[9],d[10]]}let c=typeof s=="number"?[s,s,s]:s,h=Math.max(...c),p=c.map(d=>1/d),u=c.map(d=>1/d/d),f=Math.min(...c);return this._p({c0:n,rad:h,d(d,v,m){let g=d-n[0],y=v-n[1],S=m-n[2];if(l){let M=g*l[0]+y*l[1]+S*l[2],x=g*l[3]+y*l[4]+S*l[5],b=g*l[6]+y*l[7]+S*l[8];g=M,y=x,S=b}if(f===h)return gr(g,y,S)-h;let _=gr(g*p[0],y*p[1],S*p[2]),T=gr(g*u[0],y*u[1],S*u[2]);return T<1e-6?-f:_*(_-1)/T}},t,e,r,a)}cap(t,e,n,s,r,a,o,l){let c=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],h=c[0]**2+c[1]**2+c[2]**2||1e-9;return this._p({d(p,u,f){let d=p-n[0],v=u-n[1],m=f-n[2],g=kh((d*c[0]+v*c[1]+m*c[2])/h,0,1);return gr(d-c[0]*g,v-c[1]*g,m-c[2]*g)-(r+(a-r)*g)}},t,e,o,l)}chain(t,e,n,s,r){for(let a=0;a<n.length-1;a++)this.cap(Array.isArray(t)?t[Math.min(a,t.length-1)]:t,e,n[a],n[a+1],n[a][3],n[a+1][3],a?Math.min(.02,s||.02):s,r);return this}paint(t,e){let n=t==="T";return this.paints.push({c:n?[1,1,1]:M0(t),t:n?1:0,f:e}),this}dist(t,e,n){let s=1e9;for(let r of this.prims){let a=r.d(t,e,n),o=r.k;if(s>1e8){s=a;continue}if(o<=0){a<s&&(s=a);continue}let l=Math.max(o-Math.abs(s-a),0)/o;s=Math.min(s,a)-l*l*o*.25}return s}grad(t,e,n,s=.006){let r=[this.dist(t+s,e,n)-this.dist(t-s,e,n),this.dist(t,e+s,n)-this.dist(t,e-s,n),this.dist(t,e,n+s)-this.dist(t,e,n-s)],a=gr(...r)||1;return[r[0]/a,r[1]/a,r[2]/a]}hit(t,e,n=1.5){let s=gr(...e),r=e.map(o=>o/s),a=n;for(let o=0;o<90;o++){let l=this.dist(t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a);if(l<.001||(a-=l*.8,a<0))break}return[t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a]}mesh(t=.02){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let B=-1.4;B<=1.4;B+=.1)for(let q=-.2;q<=2.7;q+=.1)for(let Q=-1.4;Q<=1.4;Q+=.1)if(this.dist(B,q,Q)<.13){let _t=[B,q,Q];for(let k=0;k<3;k++)e[k]=Math.min(e[k],_t[k]-.13),n[k]=Math.max(n[k],_t[k]+.13)}let s=5,r=[0,1,2].map(B=>Math.ceil((n[B]-e[B])/t/s)*s+1),[a,o,l]=r,c=new Float32Array(a*o*l).fill(1),h=(B,q,Q)=>B+a*(q+o*Q),p=t*s*.9;for(let B=0;B<l-1;B+=s)for(let q=0;q<o-1;q+=s)for(let Q=0;Q<a-1;Q+=s){let _t=this.dist(e[0]+(Q+s/2)*t,e[1]+(q+s/2)*t,e[2]+(B+s/2)*t);if(Math.abs(_t)>p*1.35){if(_t<0)for(let k=B;k<=B+s;k++)for(let Y=q;Y<=q+s;Y++)for(let ht=Q;ht<=Q+s;ht++)c[h(ht,Y,k)]===1&&(c[h(ht,Y,k)]=-1);continue}for(let k=B;k<=B+s;k++)for(let Y=q;Y<=q+s;Y++)for(let ht=Q;ht<=Q+s;ht++){let vt=h(ht,Y,k);Math.abs(c[vt])===1&&(c[vt]=this.dist(e[0]+ht*t,e[1]+Y*t,e[2]+k*t))}}let u=new Int32Array(a*o*l).fill(-1),f=[],d=[],v=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],m=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],g=new Array(8);for(let B=0;B<l-1;B++)for(let q=0;q<o-1;q++)for(let Q=0;Q<a-1;Q++){let _t=0,k=h(Q,q,B);g[0]=c[k],g[1]=c[k+1],g[2]=c[k+a],g[3]=c[k+a+1],g[4]=c[k+a*o],g[5]=c[k+a*o+1],g[6]=c[k+a*o+a],g[7]=c[k+a*o+a+1];for(let Tt=0;Tt<8;Tt++)g[Tt]<0&&(_t|=1<<Tt);if(_t===0||_t===255)continue;let Y=0,ht=0,vt=0,pt=0;for(let[Tt,qt]of m)if(g[Tt]<0!=g[qt]<0){let At=g[Tt]/(g[Tt]-g[qt]);Y+=v[Tt][0]+(v[qt][0]-v[Tt][0])*At,ht+=v[Tt][1]+(v[qt][1]-v[Tt][1])*At,vt+=v[Tt][2]+(v[qt][2]-v[Tt][2])*At,pt++}u[k]=f.length/3,f.push(e[0]+(Q+Y/pt)*t,e[1]+(q+ht/pt)*t,e[2]+(B+vt/pt)*t)}let y=(B,q,Q,_t,k)=>{B<0||q<0||Q<0||_t<0||(k?d.push(B,q,Q,B,Q,_t):d.push(B,Q,q,B,_t,Q))};for(let B=1;B<l-1;B++)for(let q=1;q<o-1;q++)for(let Q=1;Q<a-1;Q++){let _t=h(Q,q,B),k=c[_t]<0;k!==c[_t+1]<0&&y(u[h(Q,q-1,B-1)],u[h(Q,q,B-1)],u[_t],u[h(Q,q-1,B)],k),k!==c[_t+a]<0&&y(u[h(Q-1,q,B-1)],u[h(Q-1,q,B)],u[_t],u[h(Q,q,B-1)],k),k!==c[_t+a*o]<0&&y(u[h(Q-1,q-1,B)],u[h(Q,q-1,B)],u[_t],u[h(Q-1,q,B)],k)}let S=f.length/3,_=[],T=this.prims,M=new Float64Array(this.bones.length);for(let B=0;B<S;B++){let q=f[B*3],Q=f[B*3+1],_t=f[B*3+2],k=this.grad(q,Q,_t),Y=kh(this.dist(q,Q,_t),-t,t);q-=k[0]*Y,Q-=k[1]*Y,_t-=k[2]*Y,k=this.grad(q,Q,_t);let ht=1e9,vt=T.map(At=>{let Dt=At.d(q,Q,_t);return Dt<ht&&(ht=Dt),Dt});M.fill(0),vt.forEach((At,Dt)=>{let Qt=At-ht;Qt<.16&&(M[T[Dt].b]+=Math.exp(-Qt/.022))});let pt=0;for(let At of[.03,.08,.16])pt+=kh((At-this.dist(q+k[0]*At,Q+k[1]*At,_t+k[2]*At))/At,0,1);let Tt=[...M.keys()].sort((At,Dt)=>M[Dt]-M[At]).slice(0,4),qt=Tt.reduce((At,Dt)=>At+M[Dt],0);_.push({p:[q,Q,_t],n:k,ao:1-pt/3*.75,b:Tt,w:Tt.map(At=>M[At]/qt),c:this.colorAt(q,Q,_t,k)})}let x=[],b=[],P=[],A=[],N=[],z=[],D=new Map,V=0,G=(B,q)=>{let Q=B.k||(B.k=new Map);if(Q.has(q))return Q.get(q);let _t=this.pal[q];return x.push(...B.p),b.push(...B.n),P.push(_t[0]*B.ao,_t[1]*B.ao,_t[2]*B.ao,_t[3]),A.push(...B.b),N.push(...B.w),Q.set(q,V),V++},tt=(B,q,Q)=>{let _t=B.p.map((vt,pt)=>vt+(q.p[pt]-vt)*Q),k=B.n.map((vt,pt)=>vt+(q.n[pt]-vt)*Q),Y=gr(...k)||1,ht=Q<.5?B:q;return{p:_t,n:k.map(vt=>vt/Y),ao:B.ao+(q.ao-B.ao)*Q,b:ht.b,w:ht.w}},X=(B,q,Q,_t)=>{let k=new Map;B.b.forEach((vt,pt)=>k.set(vt,B.w[pt]*(1-Q))),q.b.forEach((vt,pt)=>k.set(vt,(k.get(vt)||0)+q.w[pt]*Q));let Y=[...k].sort((vt,pt)=>pt[1]-vt[1]).slice(0,4),ht=Y.reduce((vt,pt)=>vt+pt[1],0);for(;Y.length<4;)Y.push([0,0]);return _t.b=Y.map(vt=>vt[0]),_t.w=Y.map(vt=>vt[1]/ht),_t},ct=(B,q)=>{let Q=B<q?B*1e6+q:q*1e6+B;if(D.has(Q))return D.get(Q);let _t=_[Math.min(B,q)],k=_[Math.max(B,q)],Y=0,ht=1;for(let Tt=0;Tt<7;Tt++){let qt=(Y+ht)/2,At=tt(_t,k,qt);this.colorAt(...At.p,At.n)===_t.c?Y=qt:ht=qt}let vt=kh((Y+ht)/2,.02,.98),pt=X(_t,k,vt,tt(_t,k,vt));return D.set(Q,pt),pt};for(let B=0;B<d.length;B+=3){let q=[d[B],d[B+1],d[B+2]],Q=q.map(Dt=>_[Dt].c);if(Q[0]===Q[1]&&Q[1]===Q[2]){z.push(...q.map(Dt=>G(_[Dt],Q[0])));continue}let _t=[0,1,2].map(Dt=>Q[Dt]!==Q[(Dt+1)%3]?ct(q[Dt],q[(Dt+1)%3]):null),k=_t.indexOf(null);if(k<0){let Dt=_[q[0]],Qt=X(Dt,_[q[1]],.5,tt(tt(Dt,_[q[1]],.5),_[q[2]],.333));for(let ot=0;ot<3;ot++){let St=G(_[q[ot]],Q[ot]),yt=G(_t[ot],Q[ot]),Pt=G(_t[(ot+2)%3],Q[ot]),Mt=G(Qt,Q[ot]);z.push(St,yt,Mt,St,Mt,Pt)}continue}let Y=k,ht=(k+1)%3,vt=(k+2)%3,pt=_t[ht],Tt=_t[vt],qt=Q[Y],At=Q[vt];z.push(G(_[q[Y]],qt),G(_[q[ht]],qt),G(pt,qt),G(_[q[Y]],qt),G(pt,qt),G(Tt,qt),G(Tt,At),G(pt,At),G(_[q[vt]],At))}let j=new _e;return j.setAttribute("position",new Kt(x,3)),j.setAttribute("normal",new Kt(b,3)),j.setAttribute("color",new Kt(P,4)),j.setAttribute("skinIndex",new vs(A,4)),j.setAttribute("skinWeight",new Kt(N,4)),j.setIndex(z),j}colorAt(t,e,n,s){if(!this.pal){this.pal=[];let l=new Map;for(let c of[...this.prims,...this.paints]){let h=c.c.join()+c.t;l.has(h)||(l.set(h,this.pal.length),this.pal.push([...c.c,c.t])),c.i=l.get(h)}}let r=null,a=1e9;for(let l of this.prims){let c=l.d(t,e,n);c<a&&(a=c,r=l)}let o=r.i;for(let l of this.paints)l.f(t,e,n,r.tag,s)<0&&(o=l.i);return o}};function b0(i,t={}){let e=new Oe({vertexColors:!0,roughness:.62,metalness:0,...t}),n={tc:{value:new It(i)},rim:{value:.55},fl:{value:new me(1,1,1,0)}};return e.userData.u=n,e.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 tc; uniform float rim; uniform vec4 fl;`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(vColor.rgb,vColor.rgb*tc,vColor.a);").replace("#include <opaque_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6); outgoingLight+=fr*rim*(diffuseColor.rgb*.8+.12)*(.45+.55*normal.y); outgoingLight=mix(outgoingLight,fl.rgb,fl.a*(.35+.65*fr));
#include <opaque_fragment>`)},e}var ni=i=>{i(1,"L"),i(-1,"R")};function Ls(i,t){let{hip:e,hx:n,leg:s,legR:r,foot:a,sh:o,arm:l,armR:c,hand:h,chest:p,neck:u,col:f}=t;i.bone("hips",null,[0,e,0]).bone("chest","hips",[0,p,0]).bone("head","chest",[0,u,t.nz||0]),ni((d,v)=>{let m=[d*o[0],o[1],o[2]||0],g=[d*.5,-.866,0],y=m.map((x,b)=>x+g[b]*l[0]),S=y.map((x,b)=>x+g[b]*l[1]);if(i.bone("ua"+v,"chest",m).bone("fa"+v,"ua"+v,y).bone("ha"+v,"fa"+v,S),!t.noArm){i.cap("ua"+v,f.arm,m,y,c[0],c[1],t.ak||.06,"arm").cap("fa"+v,f.fore||f.arm,y,S,c[1],c[2],.03,"fore");let x=S.map((A,N)=>A+g[N]*h*.5),b=[-d*.866,-.5*1,0],P=(A,N,z)=>[x[0]+g[0]*h*A+b[0]*h*N,x[1]+g[1]*h*A+b[1]*h*N,x[2]+h*z];i.ell("ha"+v,f.hand,x,[h*.9,h*.9,h*.98],.03,"hand");for(let A of[-1,0,1])i.cap("ha"+v,f.hand,P(.62,-.42,A*.6),P(.62,.42,A*.6),h*.33,h*.31,.016,"hand");i.cap("ha"+v,f.hand,P(-.1,.62,.55),P(.42,.78,.3),h*.32,h*.27,.02,"hand")}let _=[d*n,e,0],T=[d*n,e-s[0],.012],M=[d*n,e-s[0]-s[1],0];i.bone("th"+v,"hips",_).bone("sh"+v,"th"+v,T).bone("ft"+v,"sh"+v,M),t.noLeg||(i.cap("th"+v,f.leg,_,T,r[0],r[1],.06,"leg").cap("sh"+v,f.shin||f.leg,T,M,r[1],r[2]||r[1],.03,"shin"),i.ell("ft"+v,f.foot,[M[0]+d*.012,a[1]*.92,a[2]*.38],a,.03,"foot"),t.shoe&&i.ell("ft"+v,f.sole||"#ffffff",[M[0]+d*.012,a[1]*.4,a[2]*.38],[a[0]*1.08,a[1]*.55,a[2]*1.07],.012,"sole"))}),i.o=t,t.sleeve&&i.paint("T",(d,v,m,g)=>g==="arm"?Math.abs(d)-o[0]-t.sleeve:1)}var Ds=(i,t,e,n,s,r={})=>i.extra.push({t:"eyes",x:t,y:e,z:n,r:s,...r}),S0=(i,t,e,n="#1a1416",s="head")=>i.extra.push({t:"gloss",c:t,r:e,col:n,bone:s}),VM={gorila(i){let t="#566797",e="#d3dcef",n="#3d4a72";Ls(i,{hip:.5,hx:.17,leg:[.2,.2],legR:[.125,.1,.095],foot:[.115,.085,.17],sh:[.36,1.06],arm:[.34,.33],armR:[.13,.125,.13],hand:.135,chest:.72,neck:1.18,nz:.06,col:{arm:t,fore:n,hand:e,leg:"#22315c",shin:t,foot:"T",sole:"#ffffff"},shoe:!0,ak:.1}),i.ell("hips","#22315c",[0,.56,0],[.27,.17,.22],.05,"short").ell("chest","T",[0,.8,.02],[.33,.27,.26],.08,"torso").ell("chest","T",[0,1,.02],[.37,.22,.26],.1,"torso").ell("chest",t,[0,1.16,-.03],[.3,.14,.2],.1,"neck"),i.ell("head",t,[0,1.36,.08],[.235,.24,.23],.06,"head").ell("head",t,[0,1.55,0],[.13,.1,.16],.12,"head").ell("head",e,[0,1.28,.22],[.2,.13,.135],.035,"muz").ell("head",e,[0,1.42,.235],[.17,.085,.08],.04,"muz").ell("head",t,[0,1.492,.222],[.175,.04,.062],.045,"brow"),ni(s=>i.ell("head",e,[s*.235,1.38,.04],[.04,.068,.05],.015,"ear")),Ds(i,.075,1.415,.275,.052,{iris:"#7a4a1c",lid:n,tone:.3}),i.extra.push({t:"nostril",y:1.33,x:.038,r:.017},{t:"mouth",y:1.235,w:.115}),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.abs(r-.86)-.022:1)},rana(i){let t="#58c22b",e="#d9f2a0",n="#379a1c";Ls(i,{hip:.42,hx:.15,leg:[.19,.2],legR:[.095,.06,.05],foot:[.12,.045,.19],sh:[.21,.74],arm:[.2,.2],armR:[.055,.048,.045],sleeve:.09,hand:.075,chest:.56,neck:.82,col:{arm:t,hand:t,leg:t,foot:n}}),i.ell("hips","#ffffff",[0,.46,0],[.2,.13,.17],.05,"short").ell("chest","T",[0,.64,0],[.215,.2,.18],.06,"torso"),i.ell("head",t,[0,.99,.03],[.33,.21,.26],.05,"head").ell("head",e,[0,.92,.07],[.3,.135,.235],.04,"jaw"),ni(s=>{i.ell("head",t,[s*.17,1.165,.06],.115,.05,"head")}),Ds(i,.172,1.19,.1,.1,{iris:"#ff9d1f",lid:n,slit:!0,sep:!0}),i.extra.push({t:"nostril",y:1.05,x:.035,r:.012},{t:"mouth",y:.965,w:.245}),i.paint(n,(s,r,a,o)=>o==="head"&&a<.1?Math.min(Math.hypot(s-.1,r-1.1,a+.12)-.06,Math.hypot(s+.13,r-1.05,a+.16)-.075,Math.hypot(s,r-1.18,a+.02)-.04):o==="leg"?Math.abs(r-.33)-.02:1).paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.abs(s+r*.9-.56)-.022:1)},zorro(i){let t="#ff7a1c",e="#fff3e2",n="#4a2413";Ls(i,{hip:.5,hx:.11,leg:[.22,.22],legR:[.085,.062,.055],foot:[.082,.066,.145],sh:[.2,.87],arm:[.22,.21],armR:[.058,.05,.05],sleeve:.1,hand:.076,chest:.66,neck:.97,col:{arm:t,fore:n,hand:n,leg:"#ffffff",shin:n,foot:"T",sole:"#ffffff"},shoe:!0}),i.ell("hips","#ffffff",[0,.53,0],[.17,.115,.14],.04,"short").ell("chest","T",[0,.75,0],[.185,.2,.145],.05,"torso").ell("chest",e,[0,.92,.06],[.12,.08,.1],.03,"neck"),i.ell("head",t,[0,1.17,.02],[.255,.215,.22],.05,"head").ell("head",e,[0,1.09,.13],[.21,.12,.14],.04,"cheek").cap("head",e,[0,1.1,.2],[0,1.09,.345],.075,.04,.06,"muz"),ni(s=>i.ell("head",e,[s*.2,1.09,.06],[.09,.08,.08],.04,"cheek")),ni((s,r)=>{i.bone("ear"+r,"head",[s*.15,1.33,0]).cap("ear"+r,t,[s*.145,1.31,0],[s*.205,1.52,-.01],.085,.018,.03,"ear")}),i.paint(n,(s,r,a,o)=>o==="ear"?1.455-r:1).paint(e,(s,r,a,o,l)=>o==="ear"&&l[2]>.45&&r<1.45?Math.abs(Math.abs(s)-.17-(r-1.38)*.28)-.035:1),Ds(i,.098,1.185,.185,.066,{iris:"#1e9e6a",lid:t,tone:.16}),S0(i,[0,1.125,.372],[.036,.028,.028]),i.extra.push({t:"mouth",y:1.05,w:.08}),i.bone("tail1","hips",[0,.5,-.12]).bone("tail2","tail1",[0,.55,-.36]).bone("tail3","tail2",[0,.74,-.56]),i.chain(["tail1","tail2"],t,[[0,.5,-.11,.045],[0,.52,-.34,.12],[0,.72,-.54,.15]],.03,"tail").cap("tail3",e,[0,.72,-.54],[0,.98,-.6],.14,.02,.03,"tail"),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.min(Math.abs(Math.abs(s)-.14)-.016,1):1)},elefante(i){let t="#8fa3c4",e="#7488ab",n="#f5a3b5";Ls(i,{hip:.52,hx:.19,leg:[.21,.2],legR:[.15,.135,.135],foot:[.145,.09,.17],sh:[.34,1],arm:[.27,.25],armR:[.11,.1,.1],sleeve:.16,hand:.115,chest:.74,neck:1.18,nz:.03,col:{arm:t,hand:t,leg:"#ffffff",shin:t,foot:"T",sole:"#ffffff"},shoe:!0,ak:.08}),i.ell("hips","#ffffff",[0,.58,0],[.35,.2,.3],.05,"short").ell("chest","T",[0,.84,.02],[.375,.32,.325],.08,"torso"),i.ell("head",t,[0,1.42,.05],[.285,.27,.26],.06,"head").ell("head",t,[0,1.32,.14],[.19,.16,.18],.06,"head"),i.bone("tr1","head",[0,1.32,.3]).bone("tr2","tr1",[0,1.1,.46]),i.chain(["tr1","tr1","tr2","tr2"],t,[[0,1.36,.24,.1],[0,1.24,.41,.083],[0,1.08,.47,.07],[0,.96,.56,.06],[0,.985,.66,.058]],.06,"trunk"),ni((s,r)=>{i.bone("ear"+r,"head",[s*.25,1.45,0]).ell("ear"+r,t,[s*.46,1.42,-.03],[.24,.285,.062],.05,"ear",[0,s*-.35,s*-.12]).cap("head","#fffbe9",[s*.13,1.22,.24],[s*.17,1.13,.36],.032,.012,.012,"tusk")}),i.paint(n,(s,r,a,o,l)=>o==="ear"&&l[2]>.5?Math.hypot((Math.abs(s)-.47)/.165,(r-1.41)/.21)*.17-.17:1,.012).paint(e,(s,r,a,o)=>o==="trunk"?Math.sin((r*.9-a*.6)*75)*.02+.012:1,.012),Ds(i,.13,1.455,.24,.064,{iris:"#3c66d8",lid:e,tone:.1}),i.extra.push({t:"hair",col:"#4d5b7a",at:[0,1.69,.04],n:3}),i.bone("tail1","hips",[0,.62,-.28]).chain("tail1",e,[[0,.62,-.27,.03],[0,.5,-.4,.022],[0,.42,-.42,.034]],.02,"tail"),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.min(Math.abs(r-.98)-.018,Math.abs(r-.92)-.018):1)},pulpo(i){let t="#b34be0",e="#8a2fc0",n="#ffb3e6";Ls(i,{hip:.46,hx:.12,leg:[.17,.17],legR:[.06,.06],foot:[.05,.05,.05],sh:[.2,.74],arm:[.23,.23],armR:[.062,.055,.05],hand:.07,chest:.6,neck:.82,noLeg:!0,col:{arm:t,hand:t,leg:t,foot:t}}),i.ell("hips",t,[0,.48,0],[.19,.13,.17],.05,"low").ell("chest","T",[0,.66,0],[.195,.17,.165],.05,"torso").ell("chest","#ffffff",[0,.8,.01],[.13,.045,.12],.02,"collar"),i.ell("head",t,[0,1.12,-.02],[.3,.28,.28],.05,"head").ell("head",t,[0,1.3,-.12],[.235,.22,.24],.12,"head").ell("head",t,[0,.98,.06],[.24,.13,.2],.06,"head");for(let s=0;s<6;s++){let r=(s+.5)/6*Math.PI*2,a=Math.sin(r),o=Math.cos(r),l="te"+s;i.bone(l+"a","hips",[a*.1,.43,o*.1]).bone(l+"b",l+"a",[a*.24,.22,o*.24]).chain([l+"a",l+"a",l+"b",l+"b"],t,[[a*.09,.43,o*.09,.085],[a*.2,.3,o*.2,.072],[a*.26,.16,o*.26,.06],[a*.37,.06,o*.37,.048],[a*.47,.085,o*.47,.03]],.05,"tent")}i.paint(n,(s,r,a,o,l)=>o==="tent"&&l[1]<-.25?-.01:1,.02).paint(e,(s,r,a,o)=>o==="head"?Math.min(Math.hypot(s-.16,r-1.4,a+.05)-.05,Math.hypot(s+.13,r-1.45,a+.1)-.062,Math.hypot(s+.24,r-1.28,a+.02)-.036,Math.hypot(s-.05,r-1.52,a+.15)-.04):1),Ds(i,.115,1.13,.2,.088,{iris:"#ffcf1f",lid:e,tone:.12}),i.extra.push({t:"mouth",y:.975,w:.085}),ni(s=>i.extra.push({t:"blush",x:s*.195,y:1.03,r:.04,col:"#ff7ad0"}))},pinguino(i){let t="#24386e",e="#ffffff",n="#ffa51f";Ls(i,{hip:.3,hx:.12,leg:[.11,.11],legR:[.075,.06,.05],foot:[.11,.04,.16],sh:[.25,.74],arm:[.2,.2],armR:[.06,.06,.05],hand:.058,chest:.5,neck:.86,col:{arm:t,hand:t,leg:t,foot:n}}),i.ell("hips",t,[0,.4,0],[.265,.22,.235],.06,"body").ell("chest",t,[0,.62,0],[.255,.28,.22],.1,"body").ell("head",t,[0,1.05,.01],[.235,.225,.22],.07,"head").ell("chest","T",[0,.845,.01],[.2,.055,.185],.025,"scarf").cap("chest","T",[.1,.82,.17],[.15,.63,.235],.045,.055,.015,"scarf"),i.paint(e,(s,r,a,o)=>o==="body"?Math.hypot(s/.2,(r-.5)/.31)*.2-.2+(a<0?1:0):o==="head"?a<.02?1:Math.min(Math.hypot(Math.abs(s)-.085,r-1.07)-.092,Math.hypot(s/1.5,r-.97)-.085):1),i.ell("head",n,[0,1,.24],[.07,.034,.09],.015,"beak").ell("head","#e8801a",[0,.972,.225],[.052,.022,.065],.01,"beak"),Ds(i,.085,1.075,.178,.056,{iris:"#1c2a55",lid:t,tone:.05,big:!0}),ni(s=>i.extra.push({t:"blush",x:s*.15,y:.985,r:.03,col:"#ffa3b8"})),i.bone("tail1","hips",[0,.25,-.2]).cap("tail1",t,[0,.27,-.17],[0,.2,-.33],.07,.02,.04,"tail"),i.extra.push({t:"hair",col:"#24386e",at:[0,1.275,.02],n:3})},camaleon(i){let t="#18c08a",e="#c9f7b0",n="#0f8f78",s="#ffd23c";Ls(i,{hip:.47,hx:.12,leg:[.2,.2],legR:[.082,.06,.055],foot:[.085,.055,.135],sh:[.19,.82],arm:[.22,.21],armR:[.055,.05,.048],sleeve:.1,hand:.075,chest:.62,neck:.92,col:{arm:t,hand:n,leg:"#24315e",shin:t,foot:n}}),i.ell("hips","#24315e",[0,.5,0],[.17,.12,.15],.04,"short").ell("chest","T",[0,.71,0],[.18,.2,.155],.05,"torso"),i.ell("head",t,[0,1.1,.02],[.215,.185,.24],.05,"head").ell("head",t,[0,1.05,.2],[.145,.1,.14],.05,"head").ell("head",e,[0,.99,.1],[.175,.075,.2],.03,"jaw").cap("head",n,[0,1.2,.1],[0,1.42,-.2],.09,.085,.08,"crest").cap("head",s,[0,1.29,.1],[0,1.5,-.2],.03,.045,.02,"crest"),ni(a=>i.ell("head",t,[a*.185,1.15,.09],.108,.03,"socket")),Ds(i,.23,1.155,.125,.07,{iris:"#ff5a2a",lid:n,sep:!0,out:.75}),i.extra.push({t:"mouth",y:1,w:.15},{t:"nostril",y:1.095,x:.035,r:.01}),i.bone("tail1","hips",[0,.47,-.12]).bone("tail2","tail1",[0,.42,-.36]).bone("tail3","tail2",[0,.5,-.6]);let r=[[0,.47,-.1,.08],[0,.4,-.28,.066],[0,.38,-.46,.056]];for(let a=0;a<9;a++){let o=-1.2+a*.75,l=.2*(1-a*.085);r.push([0,.59+Math.sin(o)*l,-.56-Math.cos(o)*l*.9,.05-a*.0033])}i.chain(["tail1","tail2","tail3"],t,r,.03,"tail"),i.paint(n,(a,o,l,c)=>c==="tail"?Math.sin(l*42)*.02+.008:c==="head"?Math.sin((o*1.2-l)*34)*.02+.014+(l>.1?1:0):1,.01).paint("#ffffff",(a,o,l,c)=>c==="torso"?Math.abs(a)-.028:1)},panda(i){let t="#ffffff",e="#2b2733";Ls(i,{hip:.44,hx:.15,leg:[.17,.17],legR:[.115,.1,.09],foot:[.105,.075,.14],sh:[.27,.86],arm:[.22,.21],armR:[.092,.085,.08],sleeve:.12,hand:.092,chest:.62,neck:1,col:{arm:e,hand:e,leg:e,foot:e},ak:.06}),i.ell("hips","#ffffff",[0,.5,0],[.28,.17,.24],.05,"short").ell("chest","T",[0,.7,.015],[.29,.25,.245],.08,"torso").ell("chest",e,[0,.9,-.01],[.22,.09,.17],.07,"yoke"),i.ell("head",t,[0,1.24,.03],[.305,.265,.255],.05,"head").ell("head",t,[0,1.16,.21],[.135,.095,.1],.05,"muz"),ni(n=>{i.ell("head",e,[n*.225,1.455,-.02],[.092,.092,.055],.02,"ear")}),i.cap("head","T",[-.2,1.38,.15],[.2,1.38,.15],.03,.03,.01,"band"),i.prims.pop(),i.paint("T",(n,s,r,a)=>a==="head"?Math.abs(s-1.37-r*.1)-.034:1,.005),i.paint(e,(n,s,r,a)=>(a==="head"||a==="muz")&&r>.05?Math.hypot((Math.abs(n)-.118-(1.22-s)*.35)/.82,(s-1.215)/1.15)-.078:1),Ds(i,.112,1.232,.247,.052,{iris:"#2a1c14",lid:e,tone:.08}),S0(i,[0,1.195,.302],[.038,.026,.024]),i.extra.push({t:"mouth",y:1.12,w:.07}),ni(n=>i.extra.push({t:"blush",x:n*.215,y:1.135,r:.035,col:"#ff9db0"})),i.paint("#ffffff",(n,s,r,a)=>a==="torso"?Math.hypot(n/1.05,s-.74)*(r>0?1:9)-.085:1).paint("T",(n,s,r,a)=>a==="torso"?Math.hypot(n/1.05,s-.74)*(r>0?1:9)-.05:1),i.bone("tail1","hips",[0,.48,-.24]).ell("tail1",t,[0,.5,-.25],.07,.02,"tail")}},ud={};function WM(i){let t=i.iris+(i.slit?"s":"")+(i.big?"b":"");if(ud[t])return ud[t];let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,512,256);let s=128,r=128,a=i.big?50:42,o=n.createRadialGradient(s,r+10,4,s,r,a);o.addColorStop(0,i.iris),o.addColorStop(.75,i.iris),o.addColorStop(1,"#00000088"),n.fillStyle=i.iris,n.beginPath(),n.arc(s,r,a,0,7),n.fill(),n.fillStyle=o,n.fill(),n.lineWidth=5,n.strokeStyle="#1a1420",n.stroke(),n.fillStyle="#120d16",n.beginPath(),i.slit?n.ellipse(s,r,a*.7,a*.34,0,0,7):n.arc(s,r,a*.6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(s+a*.34,r-a*.4,a*.3,0,7),n.fill(),n.beginPath(),n.arc(s-a*.34,r+a*.4,a*.13,0,7),n.fill();let l=new dn(e);return l.colorSpace=Ye,l.anisotropy=4,ud[t]=l}var fd={},nl=null;async function w0(i){try{let t=await fetch(i);if(!t.ok)return;let{head:e,gz:n}=await t.json(),s=atob(n),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);nl={head:e,b:await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}}catch{nl=null}}function XM(i){let t=nl.head[i],e=t.n,n=new _e,s=(r,a,o,l,c=Float32Array,h=e)=>{let p=new r(nl.b,a,h*o),u=new r(1),f=new c(h*o);for(let d=0;d<o;d++){u[0]=0;for(let v=0;v<h;v++)u[0]+=p[d*h+v],f[v*o+d]=l?l(u[0]):u[0]}return new Fe(f,o)};return n.setAttribute("position",s(Int16Array,t.p,3,r=>r/8e3)),n.setAttribute("normal",s(Int8Array,t.m,3,r=>r/120)),n.setAttribute("color",s(Uint8Array,t.c,4,r=>(r/255)**2)),n.setAttribute("skinIndex",s(Uint8Array,t.b,4,null,Uint16Array)),n.setAttribute("skinWeight",s(Uint8Array,t.w,4,r=>r/255)),n.setIndex(s(Int32Array,t.i,1,null,Uint32Array,t.t)),n}function qM(i,t){let e=i+t;if(fd[e])return fd[e];let n=new Hh;return VM[i](n),fd[e]={C:n,geo:nl?XM(i):n.mesh(t)}}function E0(i,t,e=.024,n="coco"){let{C:s,geo:r}=qM(i,e),a=s.bones.map(_=>{let T=new ra;return T.name=_.name,T}),o=new Ce,l={};s.bones.forEach((_,T)=>{let M=_.parent<0?[0,0,0]:s.bones[_.parent].pos;a[T].position.set(_.pos[0]-M[0],_.pos[1]-M[1],_.pos[2]-M[2]),_.parent<0?o.add(a[T]):a[_.parent].add(a[T]),l[_.name]=a[T]});let c=b0(t),h=new xo(r,c);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,o.add(h),o.updateMatrixWorld(!0),h.bind(new vo(a));let p=_=>s.bones[s.map[_]].pos,u=p("head"),f=(_,T=u)=>[_[0]-T[0],_[1]-T[1],_[2]-T[2]],d={eyes:[],lids:[],mouths:{}},v=(_,T)=>new Oe({color:_,roughness:.35,...T}),m=l.head;for(let _ of s.extra){if(_.t==="eyes"&&ni(T=>{let M=new Ce,x=_.sep?[T*_.x,_.y,_.z]:s.hit([T*_.x,_.y,0],[0,0,1]);_.sep||(x[2]-=_.r*.3),M.position.set(...f(x)),_.out&&(M.rotation.y=T*_.out);let b=new Gt(new Ie(_.r,28,20),new Io({map:WM(_),roughness:.12,clearcoat:1,clearcoatRoughness:.05})),P=new Gt(new Ie(_.r*1.1,28,14,0,6.2832,0,1.5708),v(_.lid,{roughness:.6}));_.sep||M.scale.set(1,1.18,1);let A=new Ce;A.add(P),M.add(b,A),m.add(M),d.eyes.push(b),d.lids.push({g:A,s:T,tone:_.tone||0})}),_.t==="gloss"){let T=new Gt(new Ie(1,20,14),v(_.col,{roughness:.2}));T.scale.set(..._.r),T.position.set(...f(_.c)),m.add(T)}if(_.t==="nostril"&&ni(T=>{let M=s.hit([T*_.x,_.y,0],[0,0,1]),x=new Gt(new Ie(1,12,8),v("#1d1620"));x.scale.set(_.r,_.r*.8,_.r*.5),x.position.set(...f(M)),m.add(x)}),_.t==="blush"){let T=s.hit([_.x,_.y,0],[0,0,1]),M=s.grad(...T),x=new Gt(new sr(_.r,20),new Mn({color:_.col,transparent:!0,opacity:.5,depthWrite:!1}));x.position.set(...f(T.map((b,P)=>b+M[P]*.006))),x.lookAt(...x.position.toArray().map((b,P)=>b+M[P])),m.add(x)}if(_.t==="hair")for(let T=0;T<_.n;T++){let M=(T-(_.n-1)/2)*.5,x=new Gt(new bn(.022,.13,8),v(_.col,{roughness:.7}));x.position.set(...f([_.at[0]+M*.07,_.at[1]+.02,_.at[2]])),x.rotation.set(-.35,0,-M),x.castShadow=!0,m.add(x)}if(_.t==="mouth"){let T=(x,b)=>{let P=[];for(let z=0;z<=14;z++){let D=z/14*2-1,V=s.hit([D*b,_.y+(D*D-.5)*x,0],[0,0,1]);P.push(new I(...f(V)))}let A=new ts(new Ni(P),28,.0095,6);return new Gt(A,v("#2a1520",{roughness:.6}))},M=()=>{let x=_.w*.82,b=Math.min(.1,_.w*.75),P=[],A=[],N=12,z=5;for(let G=0;G<=z;G++)for(let tt=0;tt<=N;tt++){let X=tt/N*2-1,ct=-G/z*b*Math.sqrt(Math.max(0,1-X*X)),j=s.hit([X*x,_.y+.012+ct,0],[0,0,1]),B=f(j);P.push(B[0],B[1],B[2]+.007)}for(let G=0;G<z;G++)for(let tt=0;tt<N;tt++){let X=G*(N+1)+tt;A.push(X,X+N+1,X+1,X+1,X+N+1,X+N+2)}let D=new _e;D.setAttribute("position",new Kt(P,3));let V=[];for(let G=0;G<=z;G++)for(let tt=0;tt<=N;tt++)V.push(...G>z*.55?[.95,.25,.3]:[.16,.03,.06]);return D.setAttribute("color",new Kt(V,3)),D.setIndex(A),D.computeVertexNormals(),new Gt(D,new Oe({vertexColors:!0,side:Be,roughness:.6}))};d.mouths={smile:T(.05,_.w),sad:T(-.05,_.w*.8),open:M()};for(let x of Object.values(d.mouths))m.add(x)}}let g=[],y=(_,T)=>{let M=y0(n),x=new I(0,0,1),b=new I(T*.5,-.866,0).cross(x).normalize(),P=s.o.hand*.5;return M.quaternion.setFromRotationMatrix(new ie().makeBasis(new I().crossVectors(x,b),x,b)),M.position.set(T*.5*P,-.866*P,s.o.hand*.5),l[_].add(M),g.push(M),M};y("haR",-1),i==="pulpo"&&y("haL",1);let S={hip:p("hips"),th:p("thL"),sh:p("shL"),ft:p("ftL"),ua:p("uaL"),fa:p("faL"),ha:p("haL")};return{root:o,mesh:h,mat:c,B:l,face:d,palas:g,kind:i,spec:S,C:s,hand:s.o.hand}}var Vh=1.56,qe=(i,t,e)=>new I(i,t,e),$n=Yo.clamp,dd=Yo.lerp,ln=(i,t,e,n,s,r={})=>({uR:qe(...i).normalize(),fR:qe(...t).normalize(),pd:qe(...e).normalize(),uL:qe(...n).normalize(),fL:qe(...s).normalize(),tw:0,ln:0,rl:0,hy:0,hp:0,nw:0,...r}),Re={ready:ln([-.45,-.78,.3],[.25,.05,.95],[.25,.8,.5],[.45,-.78,.3],[-.3,.1,.95],{ln:.16,hy:-.05}),idle:ln([-.38,-.9,.12],[-.1,-.45,.85],[.1,.5,.85],[.38,-.9,.05],[.1,-.75,.5],{ln:.02}),run:ln([-.5,-.8,.15],[-.05,.1,.95],[-.2,.85,.35],[.4,-.85,.1],[-.1,.2,.95],{ln:.3,hy:-.04}),fh0:ln([-.8,-.2,-.5],[-.45,.4,-.75],[-.2,.95,-.15],[.25,-.15,.95],[-.3,.2,.92],{tw:-.75,ln:.12,hy:-.08}),fh1:ln([-.65,-.4,.65],[-.62,-.05,.78],[-.9,.25,.3],[.6,-.6,.3],[.3,.1,.9],{tw:.12,ln:.16,hy:-.06}),fh2:ln([.25,.1,.95],[.75,.55,.15],[.35,.8,-.5],[.75,-.55,-.2],[.5,-.2,.6],{tw:.8,ln:.1}),bh0:ln([.35,-.35,.85],[.85,.05,.2],[.5,.85,-.1],[.45,-.5,.75],[-.35,.1,.9],{tw:.85,ln:.12,hy:-.08}),bh1:ln([-.05,-.35,.92],[.25,-.02,.95],[.9,.3,.25],[.6,-.6,.1],[.4,-.1,.8],{tw:.05,ln:.16,hy:-.06}),bh2:ln([-.75,.15,.6],[-.6,.55,.5],[-.55,.8,-.1],[.7,-.6,-.3],[.4,-.5,.4],{tw:-.7,ln:.08}),sm0:ln([-.6,.6,-.5],[.05,.45,-.9],[.15,-.65,-.7],[.2,.85,.5],[0,.97,.2],{tw:-.55,ln:-.24,hp:-.25}),sm1:ln([-.3,.92,.2],[-.25,.95,.12],[.15,.97,.22],[.5,.1,.7],[-.1,-.2,.9],{tw:.1,ln:.05,hp:-.1}),sm2:ln([.2,-.15,.95],[.35,-.7,.6],[.4,-.85,.35],[.6,-.6,-.2],[.2,-.3,.7],{tw:.6,ln:.55}),lb2:ln([-.25,.75,.6],[.05,.95,.2],[.1,.92,-.25],[.6,-.5,.2],[.3,.2,.9],{tw:.3,ln:-.1}),dv:ln([-.15,.95,.2],[-.05,.98,.15],[.05,.98,.2],[.5,.75,.1],[.3,.9,.2],{hp:-.5}),up:ln([-.5,.82,.05],[-.12,.98,.1],[-.2,.97,.1],[.5,.82,.05],[.12,.98,.1],{ln:-.1,hp:-.2}),sad:ln([-.16,-.97,.12],[-.02,-.93,.35],[0,-.45,.9],[.16,-.97,.12],[.02,-.93,.35],{ln:.42,hp:.5,hy:-.05}),dz:ln([-.6,-.75,0],[-.3,-.85,.3],[-.3,-.6,.7],[.6,-.75,0],[.3,-.85,.3],{hp:.25,hy:-.06}),cast:ln([-.9,.15,.3],[-.35,.9,.3],[-.2,.95,.2],[.9,.15,.3],[.35,.9,.3],{ln:-.18,hp:-.2,hy:-.05}),pound:ln([-.55,-.45,.55],[.8,.35,.5],[.4,.85,.3],[.55,-.45,.55],[-.8,.35,.5],{ln:-.15,hp:-.15})};for(let i of["fh0","fh1","fh2","bh0","bh1","bh2","sm1","sm2","lb2","dv"])Re[i].nw=1;Re.show=ln([-.62,-.78,.12],[-.86,.42,.3],[.1,1,-.06],[.45,-.86,.1],[-.42,-.55,.72],{ln:.02});var A0=["uR","fR","pd","uL","fL"],YM=["tw","ln","rl","hy","hp","nw"],$M=i=>{let t={...i};for(let e of A0)t[e]=i[e].clone();return t},ZM=(i,t,e)=>{for(let n of A0)i[n].lerp(t[n],e).normalize();for(let n of YM)i[n]=dd(i[n],t[n],e)},Ns=new En,_a=new En,ya=new En,il=new ie,T0=qe(0,0,0),sl=qe(0,0,0),rl=qe(0,0,0),Us=qe(0,0,0),JM=new Nn,Gh=class{constructor(t){this.A=t;let e=t.spec,n=(s,r)=>qe(s[0]-r[0],s[1]-r[1],s[2]-r[2]);this.cur=$M(Re.idle),this.ph=0,this.t=Math.random()*9,this.bl=2,this.lag=qe(0,0,0),this.yaw=0,this.sq=0,this.sqv=0,this.look=[0,0],this.mouth="",this.l1=n(e.sh,e.th).length(),this.l2=n(e.ft,e.sh).length(),this.th=n(e.th,e.hip),this.ft=qe(...e.ft),this.dU=qe(.5,-.866,0),this.leg=this.l1+this.l2,this.has=t.C.o.noLeg!==!0,this.hipY=e.hip[1],this.a1=n(e.fa,e.ua).length(),this.a2=n(e.ha,e.fa).length()+t.C.o.hand*.5+.52,this.pd=qe(0,0,1),this.pL=qe(0,0,1),this.rw=0}reach(t,e,n){let s=this.A.B,r=t==="L"?1:-1,a=s.chest;a.updateWorldMatrix(!0,!1);let o=qe(...e).applyMatrix4(il.copy(a.matrixWorld).invert()).sub(s["ua"+t].position),l=this.a1,c=this.a2,h=$n(o.length(),Math.abs(l-c)+.05,l+c-.01),p=o.normalize(),u=Math.acos($n((l*l+h*h-c*c)/(2*l*h),-1,1)),f=qe(r*.9,-.7,-.25);f.addScaledVector(p,-f.dot(p)).normalize();let d=p.clone().multiplyScalar(Math.cos(u)).addScaledVector(f,Math.sin(u)),v=p.multiplyScalar(h).addScaledVector(d,-l).normalize(),m=t==="L"?this.uL:this.uR,g=t==="L"?this.fL:this.fR,y=t==="L"?this.pL:this.pd;m.lerp(d,n).normalize(),g.lerp(v,n).normalize(),y.lerp(v,n).normalize()}setMouth(t){if(this.mouth!==t){this.mouth=t;for(let[e,n]of Object.entries(this.A.face.mouths))n.visible=e===t}}arm(t,e,n,s,r=0){let a=this.A.B,o=t==="L"?1:-1,l=T0.set(o*.5,-.866,0);if(Ns.setFromUnitVectors(l,e),a["ua"+t].quaternion.copy(Ns),_a.setFromUnitVectors(l,n),a["fa"+t].quaternion.copy(Ns).invert().multiply(_a),!s){a["ha"+t].quaternion.identity();return}let c=sl.copy(s),h=rl.copy(n).addScaledVector(s,-n.dot(s));if(h.lengthSq()<1e-4&&h.set(0,.01,1),h.normalize(),r>.01&&(Us.set(-s.x*s.z,-s.y*s.z,1-s.z*s.z),Us.lengthSq()>.02)){let f=qe(0,0,0).crossVectors(s,Us.normalize());f.dot(h)<-.05&&f.negate(),h.lerp(f,r).normalize()}let p=Us.crossVectors(h,c);il.makeBasis(p,h,c),ya.setFromRotationMatrix(il),sl.set(0,0,1),rl.copy(l),Us.crossVectors(rl,sl),il.makeBasis(Us,rl,sl);let u=this.q3||(this.q3=new En);u.setFromRotationMatrix(il).invert(),ya.multiply(u),a["ha"+t].quaternion.copy(_a).invert().multiply(ya)}update(t,e){let n=this.A,s=n.B,r=this.cur,a=n.spec;this.t+=t;let o=this.t,l=Math.hypot(e.vx,e.vz),c=Math.cos(e.yaw),h=Math.sin(e.yaw),p=e.vx*c-e.vz*h,u=e.vx*h+e.vz*c,f=e.y>.02,d=l>1.4?Re.run:e.phase==="idle"?Re.idle:Re.ready,v=11,m="smile",g=e.swing,y=g&&g.fh;if(e.want){let Y=e.ball?(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h:-1;d=e.ball&&e.ball[1]>2.1&&e.want==="hit"||f&&e.want==="hit"?Re.sm0:Y<=.1?Re.fh0:Re.bh0,v=16}if(g&&e.hitT<.5){let Y=e.hitT,ht=g.kind,vt=/smash|kick/.test(ht)||ht==="super"&&g.y>1.9,pt=ht==="lob"||ht==="drop";Y<.05?(d=ht==="dive"?Re.dv:vt?Re.sm1:y?Re.fh1:Re.bh1,v=60):Y<.4&&(d=ht==="dive"?Re.dv:vt?Re.sm2:pt?Re.lb2:y?Re.fh2:Re.bh2,v=20),Y<.45&&(m="open")}if(e.dive>0&&(d=Re.dv,v=24,m="open"),e.cast>0&&(d=Re.cast,v=20,m="open"),e.stun>0&&(d=e.slip>0?Re.up:Re.dz,m=e.slip>0?"open":"sad"),e.mood>0){m="open";let Y=n.kind;d=Y==="gorila"||Y==="panda"?Re.pound:Re.up,v=14}else e.mood<0&&(d=Re.sad,v=5,m="sad");e.pose&&(d=Re[e.pose]||d),e.mouth&&(m=e.mouth),ZM(r,d,1-Math.exp(-v*t)),this.setMouth(m),this.sqv+=(-this.sq*260-this.sqv*15)*t,this.sq+=this.sqv*t,this.air&&!f&&(this.sqv-=2.6),!this.air&&f&&(this.sqv+=2),g&&e.hitT<t*1.5&&(this.sqv+=1),this.air=f;let S=$n(this.sq+(f?.05:0),-.22,.22);n.root.scale.set(1-S*.5,1+S,1-S*.5).multiplyScalar(e.scale||Vh);let _=e.mood>0?Math.abs(Math.sin(o*7.5))*.32:0,T=Math.atan2(Math.sin(e.yaw-this.yaw),Math.cos(e.yaw-this.yaw));this.yaw+=T*Math.min(1,t*14);let M=this.lie=dd(this.lie||0,e.dive>0||e.slip>.12||g&&g.kind==="dive"&&e.hitT<.38?1:0,1-Math.exp(-16*t));n.root.position.set(e.x,e.y+_+M*.16,e.z),n.root.rotation.set(0,this.yaw+(e.mood>0&&(n.kind==="zorro"||n.kind==="camaleon")?Math.sin(o*3.7)*.9:0),0);let x=$n(l/5.5,0,1.25),b=.62+l*.13;this.ph+=l*t/b*Math.PI*2*.72;let P=f?0:Math.abs(Math.sin(this.ph))*.05*x+Math.sin(o*2.3)*.008*(1-x);this.lag.x+=(p-this.lag.x)*Math.min(1,t*6),this.lag.z+=(u-this.lag.z)*Math.min(1,t*6);let A=r.hy*this.hipY*2,N=r.ln*.5+$n(this.lag.z*.035,-.22,.28),z=$n(-this.lag.x*.04,-.3,.3);s.hips.position.y=this.hipY+A+P-x*.03,s.hips.rotation.set(N*.45+M*1.15,r.tw*.28,z*.7+(e.stun>0?Math.sin(o*9)*.12:0)),s.chest.rotation.set(N*.75+Math.sin(o*2.3)*.012,r.tw*.72+Math.sin(this.ph)*-.13*x,z*.4+r.rl),e.mood>0&&d===Re.pound&&(s.chest.rotation.z+=Math.sin(o*15)*.08);let D=this.uL||(this.uL=qe(0,0,0)),V=this.fL||(this.fL=qe(0,0,0)),G=this.uR||(this.uR=qe(0,0,0)),tt=this.fR||(this.fR=qe(0,0,0));if(D.copy(r.uL),V.copy(r.fL),G.copy(r.uR),tt.copy(r.fR),d===Re.run){let Y=Math.sin(this.ph)*.6*x;D.z+=Y,V.y+=Y*.4,G.z-=Y*.5}if(d===Re.pound){let Y=Math.sin(o*15)*.28;V.z+=Y,tt.z-=Y}d===Re.up&&(D.x+=Math.sin(o*11)*.16,G.x+=Math.sin(o*11)*.16),e.stun>0&&(D.z+=Math.sin(o*6)*.3,G.z-=Math.sin(o*6)*.3),this.pd.copy(r.pd),this.pL.set(-r.pd.x,r.pd.y,r.pd.z);let X=0,ct=null;if(g&&g.p&&e.hitT<.16)ct=g.p,X=$n((.16-e.hitT)/.1,0,1);else if(e.want&&e.ball&&!e.pose){let Y=Math.hypot(e.ball[0]-e.x,e.ball[1]-e.y-1.2,e.ball[2]-e.z);ct=e.ball,X=$n((2.5-Y)/1.3,0,1),X*=X}if(X>.01){let Y=n.palas[1]&&(ct[0]-e.x)*c-(ct[2]-e.z)*h>0;this.reach(Y?"L":"R",ct,X)}this.arm("R",G.normalize(),tt.normalize(),this.pd,Math.max(r.nw,X)),n.palas[1]?this.arm("L",D.normalize(),V.normalize(),this.pL,Math.max(r.nw,X)):this.arm("L",D.normalize(),V.normalize());let j=0,B=0;if(e.ball){let Y=(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h,ht=(e.ball[0]-e.x)*h+(e.ball[2]-e.z)*c,vt=e.ball[1]-1.5;j=$n(Math.atan2(Y,Math.max(.3,ht)),-1,1),B=$n(-Math.atan2(vt,Math.hypot(Y,ht)+.4),-.85,.5)}e.gaze&&(j=e.gaze[0],B=e.gaze[1]);let q=this.look;q[0]+=(j-q[0])*Math.min(1,t*9),q[1]+=(B-q[1])*Math.min(1,t*9);let Q=e.mood<0?1:0;s.head.rotation.set(q[1]*.6*(1-Q)+r.hp*.6-N*.9-M*.75,q[0]*.6*(1-Q)-r.tw*.75,(e.stun>0?Math.sin(o*8)*.22:0)-z*.5+(e.mood>0?Math.sin(o*7.5)*.1:0)),this.bl-=t,this.bl<0&&(this.bl=1.6+Math.random()*3.2);let _t=this.bl<.12?1:0,k=e.want?.3:0;for(let Y of n.face.eyes)Y.rotation.set($n(q[1]*.4,-.3,.3),$n(q[0]*.45,-.4,.4),0);for(let Y of n.face.lids){let ht=-.98+Y.tone*1.5+k*.55+Q*.5+(e.stun>0?.7:0);Y.g.rotation.set(_t?.95:ht,0,Y.s*(k*-.9+Q*.55)*-1)}if(this.has){let Y=T0.set(p,0,u);l>.2?Y.divideScalar(l):Y.set(0,0,0);let ht=Math.min(this.leg*.85,b*.32)*Math.min(1,l/2),vt=Y.x,pt=Y.z;for(let[Tt,qt,At]of[["L",1,0],["R",-1,Math.PI]]){let Dt=this.ph+At,Qt=Math.cos(Dt),ot=Math.max(0,Math.sin(Dt)),St=sl.copy(this.th);St.x*=qt,St.applyEuler(s.hips.rotation).add(s.hips.position);let yt=rl.set(this.ft.x*qt*(1+(1-x)*.28),this.ft.y,0);yt.x+=vt*ht*Qt,yt.z+=pt*ht*Qt,yt.y+=ot*(.07+.11*x)*Math.min(1,l/1.5)*this.leg*2.4,(f||_>.05)&&(yt.y-=.02,yt.z-=qt*.1+.06,yt.y+=.08),M>.02&&yt.lerp(Us.set(this.ft.x*qt*1.3,.18,-this.leg*1.05),M);let Pt=yt.sub(St),Mt=$n(Pt.length(),.04,this.leg*.999),Zt=this.l1,Ot=this.l2;Pt.normalize();let te=$n((Zt*Zt+Mt*Mt-Ot*Ot)/(2*Zt*Mt),-1,1),ee=Math.acos(te),ge=Us.set(qt*.22,0,1).addScaledVector(Pt,-(qt*.22*Pt.x+Pt.z)).normalize(),U=qe(0,0,0).copy(Pt).multiplyScalar(Math.cos(ee)).addScaledVector(ge,Math.sin(ee)),ke=U.clone().multiplyScalar(Zt),re=Pt.clone().multiplyScalar(Mt).sub(ke).normalize(),ye=ya.setFromEuler(s.hips.rotation).invert();U.applyQuaternion(ye),re.applyQuaternion(ye);let wt=this.dn||(this.dn=qe(0,-1,0));Ns.setFromUnitVectors(wt,U),s["th"+Tt].quaternion.copy(Ns),_a.setFromUnitVectors(wt,re),s["sh"+Tt].quaternion.copy(Ns).invert().multiply(_a);let Te=pt*Qt*-.25*x+(ot>0?ot*.5*x:0)+(f?.5:0)+M*1.1;Ns.setFromEuler(s.hips.rotation).multiply(_a).invert(),ya.setFromEuler(JM.set(Te,qt*.22,0)),s["ft"+Tt].quaternion.copy(Ns).multiply(ya)}}for(let Y=0;Y<6&&s["te"+Y+"a"];Y++){let ht=(Y+.5)/6*Math.PI*2,vt=Math.sin(this.ph*1.2+Y*2.1)*.5*Math.min(1,x+.02)+Math.sin(o*2.4+Y)*.07+(f?-.25:0)+_*.8;s["te"+Y+"a"].rotation.set(-Math.cos(ht)*vt*.5+this.lag.z*.035,0,Math.sin(ht)*vt*.5-this.lag.x*.035),s["te"+Y+"b"].rotation.set(-Math.cos(ht)*vt,0,Math.sin(ht)*vt)}if(s.tail1){let Y=Math.sin(o*(e.mood>0?14:3)+(l>1?this.ph:0))*(e.mood>0?.4:.16);s.tail1.rotation.set(-this.lag.z*.02+P,Y-this.lag.x*.03,0),s.tail2&&s.tail2.rotation.set(0,Y*.8-this.lag.x*.03,0),s.tail3&&s.tail3.rotation.set(0,Y*.6,0)}if(s.earL){let Y=n.kind==="elefante",ht=Y?Math.sin(o*(e.mood>0||e.cast>0?13:2.2))*(e.mood>0||e.cast>0?.45:.1)+x*.3:Q*.5+x*-.25;Y?(s.earL.rotation.y=ht,s.earR.rotation.y=-ht):(s.earL.rotation.set(x*-.35,0,-ht),s.earR.rotation.set(x*-.35,0,ht))}if(s.tr1){let Y=Math.sin(o*2.6)*.1,ht=e.cast>0||e.wind>0?-1.15:e.mood>0?-1.3+Math.sin(o*12)*.15:Q*.25;this.tk=dd(this.tk||0,ht,Math.min(1,t*9)),s.tr1.rotation.set(this.tk+x*.1,Y-this.lag.x*.04,0),s.tr2.rotation.set(this.tk*.35,Y*1.4,0)}}};function Bn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let d=0;d<f.count;++d)p.push(f.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(p)}for(let h in r){let p=R0(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<p;++u){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);let d=R0(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function R0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Fe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let u=0,f=h.count;u<f;u++)for(let d=0;d<e;d++){let v=h.getComponent(u,d);o.setComponent(u+p,d,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var KM=new Float64Array(1),BE=new Int32Array(KM.buffer);var tn=["#ffb300","#ff3b7d"],Wh=I,Xt=Math.PI,al=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},qn=(i,t,e)=>{i=i.index?i.toNonIndexed():i;for(let o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&i.deleteAttribute(o);let n=i.attributes.position.count,s=new Float32Array(n*3),r=new It(t),a=i.attributes.position;for(let o=0;o<n;o++)e&&r.set(e(a.getX(o),a.getY(o),a.getZ(o))||t),s.set([r.r,r.g,r.b],o*3);return i.setAttribute("color",new Fe(s,3)),i},Ve=(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1)=>i.applyMatrix4(new ie().compose(new Wh(t,e,n),new En().setFromEuler(new Nn(s,r,a)),typeof o=="number"?new Wh(o,o,o):new Wh(...o))),An=(i,t,e,n,...s)=>qn(Ve(new yi(t,e,n),...s),i),Xn=(i,t,e,n,s,...r)=>qn(Ve(new je(t,e,n,s),...r),i),Sn=(i,t,...e)=>qn(Ve(new Ie(t,18,12),...e),i),md=(i,t,e,n,...s)=>qn(Ve(new bn(t,e,n),...s),i),C0=()=>{let[i,t]=al(32,32),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#fff"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new dn(i)},jM=i=>()=>(i=i*16807%2147483647)/2147483647,P0=(i,t,e,n,s=0,r=1)=>i.map(a=>Ve(a,t,e,n,0,s,0,r)),QM=i=>{let t=[],e=.5+i()*.9,n=0;for(let s=0;s<9;s++){let r=s/9;t.push(Xn(s%2?"#b98345":"#a37038",.2-r*.07,.24-r*.07,.62,9,e*r*r,n+.3,0,0,0,-e*r*.32)),n+=.58}for(let s=0;s<9;s++){let r=s/9*Xt*2+i(),a=new pn(.95,3,2,8),o=a.attributes.position;a.rotateX(-Xt/2),a.translate(0,0,1.5);for(let l=0;l<o.count;l++){let c=o.getZ(l),h=c/3;o.setX(l,o.getX(l)*Math.sin(Xt*Math.min(1,h*.9+.12))),o.setY(l,Math.sin(h*2.1)*.75-h*h*1.7-Math.abs(o.getX(l))*.5)}a.computeVertexNormals(),t.push(qn(Ve(a,e,n+.05,0,0,r,0),s%2?"#2fae4a":"#46c456"))}for(let s=0;s<3;s++)t.push(Sn("#7a4a22",.17,e+Math.sin(s*2.1)*.2,n-.12,Math.cos(s*2.1)*.2));return t},pd=(i,t=["#2f9e44","#43b856","#1f8a3a"])=>{let e=2.4+i()*2.6,n=[Xn("#8a5a34",.24,.42,e,9,0,e/2,0)];for(let s=0;s<6;s++)n.push(Sn(t[s%3],1+i()*.7,(i()-.5)*2.4,e+i()*1.6,(i()-.5)*2.4,0,0,0,[1,.82,1]));return n},tb=(i,t)=>{let e=.8+i()*.8,n=[Xn("#7a5236",.16,.24,1,8,0,.5,0)];for(let s=0;s<4;s++)n.push(md(s%2?"#1f8f6b":"#23a077",1.45-s*.3,1.35,11,0,1.35+s*.78,0)),t&&n.push(md("#ffffff",1.08-s*.24,.72,11,0,1.72+s*.78,0));return n.map(s=>Ve(s,0,0,0,0,0,0,e))},eb=(i,t="#ffffff")=>{let e=[],n=5+Math.floor(i()*4);for(let s=0;s<n;s++)e.push(Sn(t,1.6+i()*1.6,(s-n/2)*1.9,i()*.9,(i()-.5)*2,0,0,0,[1.15,.72,1]));return e},Ma=(i,t)=>[qn(Ve(new Ie(2.2,24,18),0,0,0,0,0,0,[1,1.16,1]),i,(e,n,s)=>Math.floor((Math.atan2(s,e)+Xt)/(Xt/4)+.01)%2?i:t),Xn(t,.7,.45,.7,14,0,-2.6,0),An("#a86a35",.8,.6,.8,0,-3.8,0),...[1,-1].flatMap(e=>[1,-1].map(n=>Xn("#6b4a2c",.02,.02,.95,4,e*.35,-3.15,n*.35)))],nb=i=>[Xn("#ffffff",.05,.05,2.5,8,0,1.25,0),qn(Ve(new bn(1.5,.75,16,1,!0),0,2.5,0),i,(t,e,n)=>Math.floor((Math.atan2(n,t)+Xt)/(Xt/4)+.01)%2?i:"#ffffff"),An(i,.8,.16,1.9,1.3,.3,0),An("#ffffff",.8,.16,.7,1.3,.6,-.85,-.7)],I0=(i,t)=>[qn(Ve(new Po(1,1),0,.3,0,i()*3,i()*3,0,[1+i()*.6,.7+i()*.5,1]),t)],ib=(i,t,e)=>{let n=16+i()*16,s=12+i()*9;return[qn(Ve(new bn(s,n,9,5),0,n/2-1,0,0,i()*3,0),t,(r,a)=>a>n*.52?e:t)]},sb=(i,t)=>[Xn("#fff1dc",.28,.4,1.3,12,0,.65,0),qn(Ve(new Ie(1.1,20,10,0,Xt*2,0,Xt/2),0,1.15,0,0,0,0,[1,.85,1]),i),...[0,1,2,3,4].map(e=>Sn("#ffffff",.17,Math.sin(e*1.3)*.75,1.72-e%2*.25,Math.cos(e*1.3)*.75,0,0,0,[1,.5,1]))].map(e=>Ve(e,0,0,0,0,0,0,t)),rb={playa:{sky:["#1b7fe8","#6cc6ff","#dff6ff"],sun:"#fff3d0",sunI:3.1,hemi:["#d3edff","#ffd9a0",1.75],court:"#1b7cf0",court2:"#1569d6",apron:"#22c1c9",edge:"#ffffff",stand:["#ff8a3d","#ffffff"],ground:"#ffe0a3",dir:[-9,17,9]},selva:{sky:["#2f8fd8","#9fe0e6","#f2ffe0"],sun:"#fff0c4",sunI:2.9,hemi:["#dcf6e6","#8fd07a",1.6],court:"#6d4be8",court2:"#5b3ad0",apron:"#e9b45a",edge:"#fff6df",stand:["#c9a36a","#a9824e"],ground:"#58b549",dir:[8,17,8]},nieve:{sky:["#3f6fe0","#9cc8ff","#fbe9ff"],sun:"#fff0ea",sunI:2.5,hemi:["#e6efff","#bcd4ff",1.8],court:"#1d54d8",court2:"#1746bb",apron:"#8fd6f5",edge:"#ffffff",stand:["#e9f4ff","#9fc4ee"],ground:"#f4faff",dir:[-8,15,9]},feria:{sky:["#12103f","#3a2a8c","#c0529f"],sun:"#ffd9f4",sunI:2.2,hemi:["#a99cff","#ff9ad0",1.45],court:"#3a35d6",court2:"#2f2abb",apron:"#7a2fc2",edge:"#ffe9ff",stand:["#5b3fd0","#ff5fa8"],ground:"#4a2f8c",dir:[7,17,9],night:!0}};function L0(i,t){let e=rb[i],n=new Ce,s=jM({playa:11,selva:23,nieve:37,feria:51}[i]),{W:r,L:a}=Ps,o=[],l=(L,F,H={})=>{let rt=new Gt(L,F);return rt.castShadow=!!H.cast,rt.receiveShadow=H.recv!==!1,n.add(rt),rt},c=new ai({vertexColors:!0,side:Be}),h=new Gt(new Ie(230,32,20),new Pe({side:mn,depthWrite:!1,fog:!1,uniforms:{a:{value:new It(e.sky[0])},b:{value:new It(e.sky[1])},c:{value:new It(e.sky[2])},n:{value:e.night?1:0},t:{value:0}},vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b,c; uniform float n,t; float h(vec2 q){ return fract(sin(dot(q,vec2(41.3,289.1)))*45758.5); } void main(){ float y=max(p.y,0.); vec3 k=mix(c,b,smoothstep(0.,.22,y)); k=mix(k,a,smoothstep(.16,.75,y)); if(n>.5){ vec2 g=vec2(atan(p.z,p.x)*60.,p.y*90.); vec2 f=floor(g); float s=step(.965,h(f)); k+=s*smoothstep(.45,.0,length(fract(g)-.5))*smoothstep(.08,.4,y)*(.6+.4*sin(t*2.+h(f+3.)*40.)); } gl_FragColor=vec4(k,1.); }"}));h.renderOrder=-10,n.add(h),o.push((L,F)=>{h.material.uniforms.t.value=F});let p=new po(e.sky[2],55,210),u=t.hi?64:40,[f,d]=al((r*2+1)*u,(a*2+1)*u);d.scale(u,u),d.translate(r+.5,a+.5),d.fillStyle=e.court,d.fillRect(-r-1,-a-1,r*2+2,a*2+2),d.fillStyle=e.court2;for(let L=0;L<13;L++)L%2&&d.fillRect(-r,-a+L*2,r*2,2);for(let L=0;L<(t.hi?26e3:9e3);L++)d.fillStyle=s()<.5?"rgba(255,255,255,.07)":"rgba(0,10,60,.07)",d.fillRect((s()-.5)*r*2.1,(s()-.5)*a*2.05,.035,.035);d.save(),d.globalAlpha=.13,d.fillStyle="#fff",d.font='400 3.1px "Lilita One", sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("PALAZOO",0,4.9),d.rotate(Xt),d.fillText("PALAZOO",0,4.9),d.restore(),d.strokeStyle="#fff",d.lineWidth=.11,d.strokeRect(-r+.06,-a+.06,r*2-.12,a*2-.12),d.beginPath();for(let L of[1,-1])d.moveTo(-r,L*8.6),d.lineTo(r,L*8.6);d.moveTo(0,-8.6-.2),d.lineTo(0,8.6+.2),d.stroke();let v=new dn(f);v.colorSpace=Ye,v.anisotropy=8;let m=l(new pn(r*2+1,a*2+1),new Oe({map:v,roughness:.78}));m.rotation.x=-Xt/2,m.position.y=0,l(Bn([An(e.apron,r*2+8.4,.5,a*2+9,0,-.262,0),An(e.edge,r*2+8.9,.34,a*2+9.5,0,-.42,0)]),c);let[g,y]=al(64,64);y.strokeStyle="#1a2036",y.lineWidth=7,y.strokeRect(0,0,64,64);let S=new dn(g);S.wrapS=S.wrapT=xs,S.repeat.set(r*2/.16,.95/.16),S.anisotropy=4;let _=l(new pn(r*2,.95-.06),new Mn({map:S,transparent:!0,side:Be,opacity:.8}),{recv:!1});_.position.y=.95/2-.03,l(Bn([An("#ffffff",r*2,.11,.05,0,.95-.04,0),An("#ffffff",.09,.95,.04,0,.95/2,0),Xn("#20263d",.08,.08,.95+.14,12,r-.05,.95/2+.05,0),Xn("#20263d",.08,.08,.95+.14,12,-r+.05,.95/2+.05,0)]),c,{cast:!0});let T=4.6,M=2.9,x=[0,1,2].map(()=>new me(0,-9,0,9)),b=0,P=new Pe({transparent:!0,depthWrite:!1,side:Be,uniforms:{h:{value:x},tc:{value:new It(e.sky[1])}},vertexShader:"varying vec3 w; varying vec2 u; varying vec3 n; void main(){ u=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; varying vec2 u; varying vec3 n; uniform vec4 h[3]; uniform vec3 tc; void main(){ vec3 v=normalize(cameraPosition-w); float f=pow(1.-abs(dot(v,n)),2.5); float s=smoothstep(.985,1.,sin((w.x+w.y*.7+w.z)*.55+.8))*.0+smoothstep(.78,.8,sin((w.x+w.z)*1.1+w.y*1.6))*.05; float e=1.-smoothstep(0.,.035,min(min(u.x,1.-u.x)*2.1,min(u.y,1.-u.y)*2.9)); float a=.07+f*.3+s+e*.5; vec3 c=mix(tc,vec3(1.),.55+e*.45);
      for(int i=0;i<3;i++){ float d=distance(w,h[i].xyz),t=h[i].w; float k=smoothstep(.34,0.,abs(d-t*7.))*max(0.,1.-t*1.7)+max(0.,1.-d*2.4)*max(0.,1.-t*5.); a+=k*.75; c=mix(c,vec3(1.),clamp(k,0.,1.)); } gl_FragColor=vec4(c,clamp(a,0.,.92)); }`}),A=(L,F,H,rt,ft,C)=>Ve(new pn(L,F),H,rt,ft,0,C),N=[],z=[],D=[],V=[],G=[],tt=[],X=e.night?"#e7dcff":"#24304f";for(let L of[1,-1]){let H=r*2/5;for(let rt=0;rt<5;rt++)(L>0?z:N).push(A(H-.03,M,-r+H*(rt+.5),M/2,L*a,0));for(let rt of[1,-1])for(let ft=0;ft<2;ft++)N.push(A(T/2-.03,M,rt*r,M/2,L*(a-T/4-ft*T/2),Xt/2))}let ct=L=>L>a-.1?V:D,j=(L,F,H=3.5)=>ct(F).push(An(X,.1,H,.1,L,H/2,F)),B=(L,F,H,rt,ft)=>ct(ft).push(An(X,L,.08,F,H,rt,ft));for(let L of[1,-1]){for(let F of[1,-1])j(F*r,L*a),j(F*r,L*(a-T/2)),j(F*r,L*(a-T)),j(F*r,L*(a-T)*.5);j(L*r,0);for(let F=1;F<5;F++)j(-r+F*r*2/5,L*a);B(r*2,.1,0,3.5,L*a),B(r*2,.06,0,M,L*a),B(.1,a*2,L*r,3.5,0);for(let F of[1,-1])B(.06,T,L*r,M,F*(a-T/2))}l(Bn(D),new ai({vertexColors:!0}),{cast:!0,recv:!1});let q=new ai({vertexColors:!0,transparent:!0,opacity:1}),Q=l(Bn(V),q,{recv:!1});Q.renderOrder=7;let _t=l(Bn(N),P,{recv:!1});_t.renderOrder=6;let k=l(Bn(z),P,{recv:!1});k.renderOrder=6;let[Y,ht]=al(64,64);ht.strokeStyle=e.night?"#cfc0ff":"#33406a",ht.lineWidth=5,ht.strokeRect(0,0,64,64);let vt=new dn(Y);vt.wrapS=vt.wrapT=xs,vt.anisotropy=8;let pt=(L,F,H,rt,ft,C)=>{let Z=A(L,F,H,rt,ft,C),it=Z.attributes.uv;for(let dt=0;dt<it.count;dt++)it.setXY(dt,it.getX(dt)*L/.13,it.getY(dt)*F/.13);(ft>a-.1?tt:G).push(Z)};for(let L of[1,-1]){pt((a-T)*2,3.5,L*r,3.5/2,0,Xt/2),pt(r*2,3.5-M,0,(3.5+M)/2,L*a,0);for(let F of[1,-1])pt(T,3.5-M,F*r,(3.5+M)/2,L*(a-T/2),Xt/2)}let Tt=l(Bn(G),new Mn({map:vt,transparent:!0,opacity:.55,side:Be,depthWrite:!1}),{recv:!1});Tt.renderOrder=5;let qt=l(Bn(tt),Tt.material.clone(),{recv:!1});qt.renderOrder=7;let[At,Dt]=al(2048,96),Qt=new dn(At);Qt.wrapS=xs,Qt.colorSpace=Ye;let ot=(L,F="#1c1f4a",H=["#ffffff",tn[0],tn[1],"#5fe3ff"])=>{Dt.fillStyle=F,Dt.fillRect(0,0,2048,96),Dt.font='400 66px "Lilita One", sans-serif',Dt.textBaseline="middle";let rt=2048/Math.max(1,Math.round(2048/(Dt.measureText(L).width+80)));for(let ft=0,C=0;C<2047;C+=rt,ft++)Dt.fillStyle=H[ft%H.length],Dt.fillText(L,C+24,52),Dt.beginPath(),Dt.arc(C+rt-22,48,11,0,7),Dt.fill();Qt.needsUpdate=!0};ot("PALAZOO");let St=new Mn({map:Qt,color:new It(1.12,1.12,1.12)}),yt=(L,F,H,rt)=>{let ft=Ve(new pn(L,.95),F,.5,H,-.14,0,0),C=ft.attributes.uv;Ve(ft,0,0,0,0,0,0);for(let it=0;it<C.count;it++)C.setX(it,C.getX(it)*L/17);let Z=new Gt(ft,St);ft.translate(-F,0,-H),Z.position.set(F,0,H),Z.rotation.y=rt,n.add(Z)};yt(r*2+6,0,-a-3.6,0),yt(a*2+7,-r-3.4,0,Xt/2),yt(a*2+7,r+3.4,0,-Xt/2),o.push(L=>{Qt.offset.x=(Qt.offset.x+L*.025)%1});let Pt=[],Mt=[],Zt=t.hi?6:5,Ot=(L,F,H,rt)=>{let ft=new ie().makeRotationY(rt).setPosition(F,0,H);for(let C=0;C<Zt;C++){let Z=1.1+C*.82,it=-(C*1.25+.62);Pt.push(An(e.stand[C%2],L,Z,1.25,0,Z/2-.3,it).applyMatrix4(ft));for(let dt=0;dt<L/.92-1;dt++)if(s()<.9){let gt=new Wh(-L/2+.75+dt*.92+(s()-.5)*.12,Z-.32,it+.1).applyMatrix4(ft);Mt.push([gt.x,gt.y,gt.z,rt])}}Pt.push(An(e.edge,L+.5,.3,.4,0,1.1+Zt*.82-.1,-(Zt*1.25+.2)).applyMatrix4(ft))};Ot(r*2+5.4,0,-a-4.4,0),Ot(a*2+3,-r-4.3,-.5,Xt/2),Ot(a*2+3,r+4.3,-.5,-Xt/2),l(Bn(Pt),new ai({vertexColors:!0}));let te=(L,F)=>{L=qn(L,"#fff");let H=L.attributes.position.count,rt=new Float32Array(H).fill(F);return L.setAttribute("kind",new Fe(rt,1)),L},ee=(L,...F)=>Ve(L<.08?new Ie(L,5,4):L<.2?new Ie(L,7,5):new Ie(L,10,7),...F),ge=[[ee(.12,.2,1.2,0),ee(.12,-.2,1.2,0)],[ee(.09,.12,1.36,0,0,0,-.15,[1,2.4,.7]),ee(.09,-.12,1.36,0,0,0,.15,[1,2.4,.7])],[Ve(new bn(.1,.24,6),.17,1.24,0,0,0,-.3),Ve(new bn(.1,.24,6),-.17,1.24,0,0,0,.3)]],U={t:{value:0},hy:{value:.15}},ke=new ai;ke.onBeforeCompile=L=>{Object.assign(L.uniforms,{cT:U.t,cH:U.hy}),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute float kind; attribute vec3 seed; attribute vec3 shirt; varying vec3 vk; uniform float cT,cH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=seed.x*6.283,ju=abs(sin(cT*(3.4+seed.x*2.4+cH*4.)+ph))*(.05+cH*.5)*step(.3-cH*.7,seed.y); transformed.y+=ju; if(kind>2.5) transformed.y-=(1.-clamp(cH*1.5+seed.z*.3,0.,1.))*.5; vk=kind<.5?shirt:kind>1.5&&kind<2.5?vec3(.05,.04,.08):instanceColor;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vk;`).replace("#include <color_fragment>","diffuseColor.rgb=vk;")};let re=[],ye=["#f2a65a","#8d99b8","#ffffff","#b98a5e","#f7d154","#ff9fb5","#7fd18b","#c9a6f2","#6b4a38"],wt=Math.min(Mt.length,t.crowd);for(let L=Mt.length-1;L>0;L--){let F=Math.floor(s()*(L+1));[Mt[L],Mt[F]]=[Mt[F],Mt[L]]}let Te=new Qe,kt=new It;ge.forEach((L,F)=>{let H=Mt.slice(0,wt).filter((it,dt)=>dt%3===F),rt=Bn([te(Ve(new Qi(.24,.3,2,8),0,.4,0),0),te(ee(.3,0,.98,0),1),...L.map(it=>te(it,1)),te(ee(.04,.11,1.02,.27),2),te(ee(.04,-.11,1.02,.27),2),te(ee(.055,0,.92,.29,0,0,0,[1.2,.8,1]),2),te(Ve(new Qi(.07,.3,1,5),.32,.92,.02,0,0,-.35),3),te(Ve(new Qi(.07,.3,1,5),-.32,.92,.02,0,0,.35),3)]),ft=new nr(rt,ke,H.length),C=new Float32Array(H.length*3),Z=new Float32Array(H.length*3);H.forEach((it,dt)=>{Te.position.set(it[0],it[1],it[2]),Te.rotation.y=it[3]+(s()-.5)*.3,Te.scale.setScalar(.86+s()*.28),Te.updateMatrix(),ft.setMatrixAt(dt,Te.matrix),ft.setColorAt(dt,kt.set(ye[Math.floor(s()*ye.length)])),kt.set(s()<.7?tn[it[2]>0?0:1]:["#3aa0ff","#ffffff","#46cf7a","#8b5cf6"][Math.floor(s()*4)]),Z.set([kt.r,kt.g,kt.b],dt*3),C.set([s(),s(),s()],dt*3)}),rt.setAttribute("seed",new Ki(C,3)),rt.setAttribute("shirt",new Ki(Z,3)),ft.frustumCulled=!1,n.add(ft),re.push({m:ft,n:H.length})}),o.push((L,F)=>{U.t.value=F,U.hy.value+=(.12-U.hy.value)*Math.min(1,L*.7)});let Yt=[],R=(L,F,H,rt,ft=-Xt,C=0)=>{for(let Z=0;Z<L;Z++){let it=ft+(Z+s()*.7)/L*(C-ft),dt=H+s()*(rt-H);Yt.push(...P0(F(s),Math.cos(it)*dt,0,Math.sin(it)*dt,s()*6,.9+s()*.5))}},w=(L,F,H,rt,ft,C,Z)=>{let it=new Gt(Bn(L),c);return it.position.set(F,H,rt),it.scale.setScalar(ft),n.add(it),o.push((dt,gt)=>{it.position.y=H+Math.sin(gt*C+F)*Z,it.position.x=F+Math.sin(gt*C*.4+rt)*Z*2}),it},$=new ai({vertexColors:!0,emissive:e.night?"#3a2a80":"#9fb6d8",emissiveIntensity:.45,fog:!1});for(let L=0;L<9;L++){let F=new Gt(Bn(eb(s,e.night?"#a184e6":"#ffffff")),$),H=-Xt*(.04+.92*(L+s()*.5)/9),rt=105+s()*55;F.position.set(Math.cos(H)*rt,17+s()*30,Math.sin(H)*rt),F.scale.setScalar(1.3+s()*1.7),n.add(F),o.push(ft=>{F.position.x+=ft*.5,F.position.x>170&&(F.position.x=-170)})}let mt=(L,F,H)=>{let rt=l(new sr(L,64),new ai({color:F}));return rt.rotation.x=-Xt/2,rt.position.y=H,rt};if(i==="playa"){mt(46,e.ground,-.58);let L=l(new pn(500,500,1,1),new Pe({uniforms:{t:{value:0},f:{value:new It(e.sky[2])}},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec3 w; uniform float t; uniform vec3 f; void main(){ float d=length(w.xz); vec3 c=mix(vec3(.12,.82,.8),vec3(.01,.27,.72),smoothstep(45.,105.,d)); float a=sin(w.x*.55+sin(w.z*.4+t*.7)*1.7+t)*sin(w.z*.62+sin(w.x*.33-t*.5)*1.9); c+=smoothstep(.82,.97,a)*.28*(1.-smoothstep(60.,150.,d)); float s=sin(atan(w.z,w.x)*9.)*1.1+sin(t*.8)*.9; c=mix(c,vec3(1.),smoothstep(1.3,.0,abs(d-47.-s))*.85); c=mix(c,f,smoothstep(90.,230.,d)*.8); gl_FragColor=vec4(c,1.); }"}),{recv:!1});L.rotation.x=-Xt/2,L.position.y=-.8,o.push((F,H)=>{L.material.uniforms.t.value=H}),R(24,QM,25,40,-Xt*1.12,Xt*.12),R(16,F=>nb(["#ff4f6d","#ffb300","#2fb7ff","#7a5cff"][Math.floor(F()*4)]),26,41,-Xt*1.1,Xt*.1),R(12,F=>I0(F,"#c9b08a"),40,47);for(let[F,H,rt]of[[-2.1,125,9],[-.9,140,12],[-1.55,160,8]])Yt.push(...P0([Sn("#e8cf96",1.5,0,-.7,0),Sn("#4fb95a",1.15,0,.05,0,0,0,0,[1,.75,1]),Sn("#3da34b",.7,.7,.1,.2)],Math.cos(F)*H,0,Math.sin(F)*H,0,rt));w(Ma("#ff4f6d","#ffffff"),-24,21,-58,1.5,.5,.8),w(Ma("#ffb300","#7a3cff"),34,27,-74,1.7,.4,1),w(Ma("#2fb7ff","#ffffff"),5,35,-105,1.8,.45,1)}else if(i==="selva"){mt(230,e.ground,-.6),R(46,pd,26,58,-Xt*1.15,Xt*.15),R(16,L=>pd(L,["#1f7f42","#2b9950","#176b38"]).map(F=>Ve(F,0,0,0,0,0,0,2.3)),62,85,-Xt,0),R(15,L=>sb(["#ff4f5e","#ffb300","#c04bff"][Math.floor(L()*3)],1+L()*1.4),22,38,-Xt*1.1,Xt*.1),R(14,L=>I0(L,"#8d9a8a"),24,44);for(let L=0;L<6;L++)Yt.push(An(L%2?"#c9ad78":"#b89a63",25-L*3.7,3,17-L*2.6,0,1.2+L*3,-58));Yt.push(An("#8f7446",3,13,.6,0,6,-49.2),...[-1,1].flatMap(L=>[An("#a98a55",2.4,7,2.4,L*13,3,-45),Sn("#c9ad78",1.9,L*13,7.6,-45),Sn("#ffd23c",.4,L*13-.7,7.9,-43.3),Sn("#ffd23c",.4,L*13+.7,7.9,-43.3)]));for(let L=0;L<12;L++)Yt.push(Sn(L%2?"#2f9e44":"#43b856",1.2+s(),(s()-.5)*26,2+s()*13,-50+s()*3,0,0,0,[1.3,.6,1]))}else if(i==="nieve"){mt(230,e.ground,-.6),R(40,ft=>tb(ft,!0),25,60,-Xt*1.15,Xt*.15),R(13,ft=>ib(ft,"#7f9fe0","#ffffff"),95,130,-Xt*1.05,Xt*.05),R(6,()=>[qn(Ve(new Ie(2.6,22,12,0,Xt*2,0,Xt/2),0,-.3,0),"#eaf5ff"),Xn("#d3e8fb",1,1,2,16,0,.4,2.4,Xt/2),Xn("#24406e",.72,.72,2.06,16,0,.4,2.44,Xt/2)],24,38,-Xt*1.05,Xt*.05),R(9,()=>[Sn("#ffffff",1.1,0,.6,0),Sn("#ffffff",.8,0,2,0),Sn("#ffffff",.56,0,3.05,0),md("#ff8a1f",.1,.6,8,0,3.05,.75,Xt/2),Sn("#1c2238",.08,.2,3.2,.5),Sn("#1c2238",.08,-.2,3.2,.5),Xn("#ff3b7d",.62,.66,.22,14,0,2.55,0)],22,33,-Xt*1.05,Xt*.05);let L=420,F=new Float32Array(L*3);for(let ft=0;ft<L;ft++)F.set([(s()-.5)*50,s()*22,(s()-.5)*56-4],ft*3);let H=new _e;H.setAttribute("position",new Fe(F,3));let rt=new ys(H,new ir({color:"#ffffff",map:C0(),size:.2,transparent:!0,depthWrite:!1}));rt.frustumCulled=!1,n.add(rt),o.push((ft,C)=>{for(let Z=0;Z<L;Z++){let it=F[Z*3+1]-ft*(1+Z%5*.25);it<0&&(it+=22),F[Z*3+1]=it,F[Z*3]+=Math.sin(C+Z)*ft*.4}H.attributes.position.needsUpdate=!0}),w(Ma("#ff3b7d","#ffffff"),-22,22,-60,1.5,.5,.8),w(Ma("#2f7dff","#ffd23c"),30,27,-78,1.6,.4,1)}else{mt(230,e.ground,-.6),R(30,gt=>pd(gt,["#5a2fb0","#7440cf","#46249a"]),30,60,-Xt*1.1,Xt*.1),R(14,gt=>{let bt=["#ff5fa8","#ffb300","#38d6ff","#7cf07a"][Math.floor(gt()*4)];return[Xn("#ffffff",2,2,2.4,16,0,.9,0),qn(Ve(new bn(2.7,2.1,16,1,!0),0,3.1,0),bt,(Wt,xt,ae)=>Math.floor((Math.atan2(ae,Wt)+Xt)/(Xt/8)+.01)%2?bt:"#ffffff"),Sn("#ffd23c",.22,0,4.2,0)]},25,42,-Xt*1.05,Xt*.05);let L=new Ce,F=[],H=15,rt=[qn(new Un(H,.3,8,60),"#ff5fa8"),qn(new Un(H*.55,.2,8,48),"#38d6ff")];for(let gt=0;gt<12;gt++){let bt=gt/12*Xt*2;rt.push(An("#ffd6f0",.22,H,.22,Math.cos(bt)*H/2,Math.sin(bt)*H/2,0,0,0,bt-Xt/2)),F.push([Math.cos(bt)*H,Math.sin(bt)*H])}L.add(new Gt(Bn(rt),new ai({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:.25})));let ft=F.map(([gt,bt],Wt)=>{let xt=new Gt(Bn([Sn(["#ffb300","#ff3b7d","#38d6ff","#7cf07a"][Wt%4],1.25,0,-1.1,0,0,0,0,[1,.9,1]),Xn("#ffffff",1.3,1.3,.2,16,0,-.5,0)]),c);return xt.position.set(gt,bt,0),L.add(xt),xt});L.position.set(13,16.5,-62),n.add(L),Yt.push(An("#ffd6f0",.7,19,.7,8.4,8,-62,0,0,-.5),An("#ffd6f0",.7,19,.7,17.6,8,-62,0,0,.5)),o.push((gt,bt)=>{L.rotation.z=bt*.12;for(let Wt of ft)Wt.rotation.z=-L.rotation.z});let C=260,Z=[],it=[];for(let gt=0;gt<C;gt++){let bt=-Xt*1.1+gt/C*Xt*1.2,Wt=gt%13/13;Z.push(Math.cos(bt)*25,8.4-Math.sin(Wt*Xt)*1.4,Math.sin(bt)*27),kt.set(["#ffd23c","#ff5fa8","#38d6ff","#7cf07a"][gt%4]).multiplyScalar(2.2),it.push(kt.r,kt.g,kt.b)}let dt=new _e;dt.setAttribute("position",new Kt(Z,3)),dt.setAttribute("color",new Kt(it,3)),n.add(new ys(dt,new ir({map:C0(),size:.75,vertexColors:!0,transparent:!0,depthWrite:!1})));for(let gt=0;gt<21;gt++){let bt=-Xt*1.1+gt/20*Xt*1.2;Yt.push(Xn("#3b2478",.1,.14,9,8,Math.cos(bt)*25,4,Math.sin(bt)*27))}w(Ma("#ff5fa8","#ffd23c"),-26,23,-60,1.5,.5,.8)}l(Bn(Yt),c);let at=new Es(e.sun,e.sunI);at.position.set(...e.dir);let Et=at.shadow.camera;if(t.shadow&&(at.castShadow=!0,at.shadow.mapSize.set(t.shadow,t.shadow),Object.assign(Et,{left:-14,right:14,top:17,bottom:-17,near:1,far:48}),at.shadow.bias=-5e-4,at.shadow.normalBias=.025,at.shadow.radius=2.5),n.add(at,at.target,new or(...e.hemi)),e.night){let L=new Es("#7fb0ff",1.1);L.position.set(-9,9,8),n.add(L)}return{g:n,fog:p,T:e,name:i,cheer(L){U.hy.value=Math.max(U.hy.value,L)},led:ot,glassHit(L){x[b].set(L[0],L[1],L[2],0),b=(b+1)%3},near(L){k.visible=Q.visible=qt.visible=L>0,q.opacity=L,q.depthWrite=L>.9,qt.material.opacity=L*.55},crowd:re,sun:at,tick(L,F){for(let H of x)H.w=Math.min(9,H.w+L);for(let H of o)H(L,F)},dispose(){n.traverse(L=>{if(L.geometry&&L.geometry.dispose(),L.material){for(let F of["map"])L.material[F]&&L.material[F].dispose();L.material.dispose()}L.isInstancedMesh&&L.dispose()}),at.shadow.map&&at.shadow.map.dispose()}}}var ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ab=new lr(-1,1,1,-1,0,1),gd=class extends _e{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},ob=new gd,Sa=class{constructor(t){this._mesh=new Gt(ob,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ab)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var wa=class extends Ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pr.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Sa(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ol=class extends Ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Xh=class extends Ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var qh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wa(ba),this.copyPass.material.blending=es,this.timer=new Fo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ol!==void 0&&(a instanceof ol?n=!0:a instanceof Xh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yh=class extends Ei{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var D0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ea=class i extends Ei{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,a,{type:gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new Je(r,a,{type:gn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new Je(r,a,{type:gn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=D0;this.highPassUniforms=pr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ut(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pr.clone(ba.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader,premultipliedAlpha:!0,blending:bi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new Mn,this._fsQuad=new Sa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Pe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ea.BlurDirectionX=new ut(1,0);Ea.BlurDirectionY=new ut(0,1);var xd=[{px:2,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.6,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.3,shadow:1024,bloom:!0,msaa:2,crowd:.7},{px:1.05,shadow:1024,bloom:!1,msaa:0,crowd:.5},{px:.75,shadow:0,bloom:!1,msaa:0,crowd:.3}],lb={uniforms:{tDiffuse:{value:null},sp:{value:0},asp:{value:1},fl:{value:0},fc:{value:new It("#ffffff")},vg:{value:.2}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse; uniform float sp,asp,fl,vg; uniform vec3 fc;
    vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float n=1.-.0576/(p+.24-.76); c*=n/p; return mix(c,vec3(n),1.-1./(.15*(p-n)+1.)); }
    void main(){ vec2 d=u-.5; float r=length(d*vec2(min(1.,asp),min(1.,1./asp))*1.5); vec3 c;
      if(sp>.01){ c=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5),k=sp*.09*smoothstep(.15,.8,r); for(int i=0;i<7;i++) c+=texture2D(tDiffuse,u-d*k*(float(i)+n)/7.).rgb; c/=7.; } else c=texture2D(tDiffuse,u).rgb;
      c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,1.08)); c*=1.-vg*smoothstep(.45,1.15,r); c=mix(c,fc,fl);
      c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(sin(dot(gl_FragCoord.xy,vec2(63.72,10.87)))*43758.5)-.5)/255.; gl_FragColor=vec4(c,1.); }`},$h=class{constructor(t,e){let n=this.R=new Lh({canvas:t,antialias:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=cr,n.toneMapping=oi,n.outputColorSpace=tr,n.info.autoReset=!1,this.scene=new er,this.cam=new yn(40,1,.2,420),this.q=e,this.court=null,this.points=[],this.size()}get lv(){return xd[this.q]}size(){let{R:t,cam:e,lv:n}=this,s=Math.min(n.px,devicePixelRatio||1),r=this.W=innerWidth,a=this.H=innerHeight;if(t.setPixelRatio(s),t.setSize(r,a,!1),e.aspect=r/a,e.updateProjectionMatrix(),this.comp){for(let h of this.comp.passes)h.dispose&&h.dispose();this.comp.dispose()}let o=Math.max(2,Math.floor(r*s)),l=Math.max(2,Math.floor(a*s)),c=this.comp=new qh(t,new Je(o,l,{type:gn,samples:n.msaa}));c.setPixelRatio(1),c.setSize(o,l),c.addPass(new Yh(this.scene,e)),n.bloom&&c.addPass(new Ea(new ut(o/2,l/2),.26,.5,1.3)),this.fin=new wa(lb),this.fin.uniforms.asp.value=r/a,c.addPass(this.fin),this.fit();for(let h of this.points)h.u.h.value=l*.75}fit(){let t=this.court,e=this.lv;if(!t)return;for(let s of t.crowd)s.m.count=Math.floor(s.n*e.crowd);let n=t.sun;n.castShadow=e.shadow>0,e.shadow&&n.shadow.mapSize.x!==e.shadow&&(n.shadow.mapSize.set(e.shadow,e.shadow),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null))}setCourt(t){this.court&&(this.scene.remove(this.court.g),this.court.dispose()),this.court=t,this.scene.add(t.g),this.scene.fog=t.fog,this.fit()}render(t){this.R.info.reset(),this.comp.render(t)}};var cb=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new dn(i)})(),ll=class{constructor(t,e,n){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0}));let s=this.g=new _e;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.sz=new Float32Array(e),s.setAttribute("position",new Fe(this.pos,3)),s.setAttribute("c",new Fe(this.col,4)),s.setAttribute("s",new Fe(this.sz,1)),this.u={m:{value:cb},h:{value:600}};let r=new ys(s,new Pe({uniforms:this.u,transparent:!0,depthWrite:!1,blending:n,toneMapped:!1,vertexShader:"attribute vec4 c; attribute float s; varying vec4 v; uniform float h; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(260.,s*h/-p.z); }",fragmentShader:"uniform sampler2D m; varying vec4 v; void main(){ float a=texture2D(m,gl_PointCoord).a*v.a; if(a<.004) discard; gl_FragColor=vec4(v.rgb,a); }"}));r.frustumCulled=!1,r.renderOrder=6,t.add(r)}add(t,e,n,s,r,a,o={}){let l=this.p[this.i];this.i=(this.i+1)%this.n,Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:e[0],vy:e[1],vz:e[2],t:n,l:n,s,c0:r,c1:a,g:o.g||0,drag:o.drag||0,grow:o.grow||0,a:o.a===void 0?1:o.a})}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e];if(n.t<=0){this.sz[e]=0,this.col[e*4+3]=0;continue}n.t-=t;let s=Math.exp(-n.drag*t);n.vx*=s,n.vy=n.vy*s-n.g*t,n.vz*=s,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.05&&(n.y=.05,n.vy*=-.4);let r=Math.max(0,n.t/n.l),a=1-r;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.sz[e]=n.s*(1+n.grow*a);for(let o=0;o<3;o++)this.col[e*4+o]=n.c0[o]*r+n.c1[o]*a;this.col[e*4+3]=n.a*Math.min(1,r*1.6)}for(let e of["position","c","s"])this.g.attributes[e].needsUpdate=!0}},Zh=class{constructor(t,e,n=34){this.n=n,this.pts=[],this.pos=new Float32Array(n*6),this.al=new Float32Array(n*2);let s=this.g=new _e,r=[];for(let a=0;a<n-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}s.setAttribute("position",new Fe(this.pos,3)),s.setAttribute("a",new Fe(this.al,1)),s.setIndex(r),this.m=new Gt(s,new Pe({uniforms:{c:{value:new It(e).multiplyScalar(1.7)}},transparent:!0,depthWrite:!1,side:Be,blending:bi,vertexShader:"attribute float a; varying float v; void main(){ v=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(c,v*v*.8); }",toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m)}clear(){this.pts.length=0}tick(t,e,n,s=.13){this.pts.unshift({p:t,s:e,a:n?1:0,w:s}),this.pts.length>this.n&&this.pts.pop();for(let r=0;r<this.n;r++){let a=this.pts[Math.min(r,this.pts.length-1)],o=1-r/this.n;for(let l=0;l<3;l++)this.pos[r*6+l]=a.p[l]+a.s[l]*a.w*o,this.pos[r*6+3+l]=a.p[l]-a.s[l]*a.w*o;this.al[r*2]=this.al[r*2+1]=r<this.pts.length?a.a*o:0}this.g.attributes.position.needsUpdate=this.g.attributes.a.needsUpdate=!0}},Jh=class{constructor(t,e=420){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0})),this.o=new Qe,this.m=new nr(new pn(.2,.32),new Oe({side:Be,roughness:.35,metalness:.3}),e),this.c=new It;for(let n=0;n<e;n++)this.m.setColorAt(n,this.c.set("#fff"));this.m.frustumCulled=!1,this.m.count=e,t.add(this.m),this.tick(0)}burst(t,e,n,s=15){for(let r=0;r<n;r++){let a=Math.random()*6.283,o=Math.random(),l=this.p[this.i];Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:Math.cos(a)*o*s,vy:5+Math.random()*s,vz:Math.sin(a)*o*s,t:3+Math.random()*2,a:Math.random()*6,b:Math.random()*6,w:4+Math.random()*9}),this.m.setColorAt(this.i,this.c.set(e[r%e.length])),this.i=(this.i+1)%this.n}this.m.instanceColor.needsUpdate=!0}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e],s=this.o;if(n.t>0){n.t-=t;let r=Math.exp(-1.7*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-7*t,n.x+=n.vx*t,n.y=Math.max(.04,n.y+n.vy*t),n.z+=n.vz*t,n.y>.05&&(n.a+=n.w*t,n.b+=n.w*.6*t),s.position.set(n.x,n.y,n.z),s.rotation.set(n.a,n.b,0),s.scale.setScalar(Math.min(1,n.t))}else s.position.set(0,-20,0),s.scale.setScalar(0);s.updateMatrix(),this.m.setMatrixAt(e,s.matrix)}this.m.instanceMatrix.needsUpdate=!0}},Kh=class{constructor(t){this.t=0,this.u={k:{value:0},c:{value:new It}};let e=new Pe({uniforms:this.u,transparent:!0,depthWrite:!1,blending:bi,side:Be,toneMapped:!1,vertexShader:"varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; uniform float k; uniform vec3 c; void main(){ float f=pow(1.-abs(dot(n,v)),2.4); gl_FragColor=vec4(c*1.3,f*.7*(1.-k)*(1.-k)); }"});this.s=new Gt(new Ie(1,40,28),e),this.r=new Gt(new Un(1,.02,8,90),new Mn({transparent:!0,blending:bi,depthWrite:!1,toneMapped:!1})),this.r.rotation.x=Math.PI/2,this.l=new Uo("#fff",0,60,1.6),t.add(this.s,this.r,this.l),this.tick(0)}fire(t,e,n){this.t=1,this.big=n,this.u.c.value.set(e),this.r.material.color.set(e).multiplyScalar(1.6),this.l.color.set(e);for(let s of[this.s,this.r,this.l])s.position.set(...t)}tick(t){this.t=Math.max(0,this.t-t*1.15);let e=1-this.t,n=1-Math.pow(1-e,3),s=this.t>0;this.s.visible=this.r.visible=s,this.u.k.value=e,this.s.scale.setScalar(.5+n*(this.big?11:6)),this.r.scale.setScalar(.5+n*(this.big?20:11)),this.r.material.opacity=1-e,this.l.intensity=s?this.t*this.t*(this.big?420:200):0}};var en=(i,t=1)=>{let e=new It(i);return[e.r*t,e.g*t,e.b*t]},Ee=(i=1)=>(Math.random()-.5)*2*i,xr=[1.25,1.25,1.25],Ta={gorila:"#ff6a1f",rana:"#ff5fa0",zorro:"#ffd21f",elefante:"#a9e6ff",pulpo:"#7a35d8",pinguino:"#7fe3ff",camaleon:"#55e08a",panda:"#3ddc97",fuego:"#ff6a1f"},jh={star:"#ffd21f",bomb:"#ff4326",big:"#3ddc72",small:"#b05cff",ban:"#ffe14d",x2:"#22c4ff",coco:"#c07a3a"},hb=["#ff3b7d","#22a7ff","#ffd02e","#23c98a","#ff8a1f"],N0={playa:["#7a4522","#4c2810"],selva:["#7a4522","#4c2810"],nieve:["#ffffff","#cfe6ff"],feria:["#ff5fa0","#ffffff"]},vr=(i,t,e={})=>{let n=new Gt(new pn(2,2),new Pe({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 q; varying vec3 w; void main(){ q=position.xy; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec2 q; varying vec3 w; "+i,...e}));return n.rotation.x=-Math.PI/2,n.renderOrder=2,n},ub=()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(8,14,50,.62)"),e.addColorStop(.6,"rgba(8,14,50,.4)"),e.addColorStop(1,"rgba(8,14,50,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new dn(i)},fb=()=>{let i=new Mi;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.45:1;i[t?"lineTo":"moveTo"](Math.cos(e)*n,Math.sin(e)*n)}return new Ui(i,{depth:.3,bevelSize:.1,bevelThickness:.1,bevelSegments:2})},Zn=(i,t={})=>new Oe({color:i,roughness:.5,...t}),_r=new Ie(1,22,16),Rn=(i,t,e,n=[0,0,0],s=[0,0,0],r=1)=>{let a=new Gt(t,e);return a.position.set(...n),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=!0,i.add(a),a},db=()=>{let t=new Ni([[-.62,.32,0],[-.42,-.08,0],[0,-.26,0],[.42,-.08,0],[.62,.32,0]].map(s=>new I(...s))),e=new ts(t,16,.2,9),n=e.attributes.position;for(let s=0;s<=16;s++){let r=t.getPointAt(s/16),a=Math.pow(Math.sin(Math.PI*(.06+s/16*.88)),.55);for(let o=0;o<=9;o++){let l=s*10+o;n.setXYZ(l,r.x+(n.getX(l)-r.x)*a,r.y+(n.getY(l)-r.y)*a,r.z+(n.getZ(l)-r.z)*a)}}return e.computeVertexNormals(),e},U0=()=>{let i=new Mi;return[[0,1],[.85,.1],[.38,.1],[.38,-.9],[-.38,-.9],[-.38,.1],[-.85,.1]].forEach((t,e)=>i[e?"lineTo":"moveTo"](...t)),new Ui(i,{depth:.3,bevelSize:.08,bevelThickness:.08,bevelSegments:2}).translate(0,0,-.15)},pb=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.font='84px "Lilita One",sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=18,n.lineJoin="round",n.strokeStyle="#1a1b4b",n.strokeText(i,64,70),n.fillStyle=t,n.fillText(i,64,70);let s=new dn(e);return s.colorSpace=Ye,s},Qh=class{constructor(t){let e=this.sc=t.scene;this.t=0,this.glow=new ll(e,900,bi),this.dust=new ll(e,700,ns),this.conf=new Jh(e,420),this.shock=new Kh(e),this.shock.l.removeFromParent(),t.points.push(this.glow,this.dust),this.blob=new Mn({map:ub(),transparent:!0,depthWrite:!1});let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d");s.fillStyle="#d4f22a",s.fillRect(0,0,512,256);for(let v=0;v<5e3;v++)s.fillStyle=Math.random()<.5?"rgba(255,255,190,.25)":"rgba(120,150,0,.16)",s.fillRect(Math.random()*512,Math.random()*256,3,2);s.strokeStyle="#ffffff",s.lineWidth=11,s.beginPath();for(let v=0;v<=512;v+=4)s.lineTo(v,128+Math.sin(v/512*Math.PI*4)*62);s.stroke();let r=new dn(n);r.colorSpace=Ye,this.ball=new Gt(new Ie(.19,28,20),new Oe({map:r,roughness:.8,emissive:"#c8ff00",emissiveIntensity:.32,transparent:!0})),this.ball.castShadow=!0,e.add(this.ball),this.bs=new Gt(new pn(1,1),this.blob),this.bs.rotation.x=-Math.PI/2,this.bs.renderOrder=3,e.add(this.bs),this.trail=new Zh(e,"#ffffff",26),this.trail.m.material.blending=ns,this.trail.m.material.fragmentShader="uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(mix(c,vec3(1.3),v*v*.7),v*.85); }";let a="uniform vec3 c; uniform float k,a,st,t; float R(float r,float d,float w){ return smoothstep(w,w*.4,abs(d-r)); } void main(){ float d=length(q),n=atan(q.y,q.x); float s=.3,v=R(s,d,.045)+smoothstep(s,s-.03,d)*.32; v+=R(s+k*.66,d,.03)*step(.02,k); if(st>.5){ float m=abs(mod(n+t*1.4,1.2566)-.6283); float e=.2*cos(1.0472)/cos(1.0472-m*1.35); v=max(v,smoothstep(e+.02,e-.01,d)*1.1);} gl_FragColor=vec4(mix(c,vec3(1.2),R(s,d,.02)*.6),min(1.,v)*a); }";this.u={c:{value:new It(tn[0])},k:{value:0},a:{value:0},st:{value:0},t:{value:0}},this.spot=vr(a,this.u),this.spot.position.y=.024,this.spot.scale.setScalar(2.5),e.add(this.spot),this.lu={c:{value:new It("#ffffff")},a:{value:0}},this.land=vr("uniform vec3 c; uniform float a; void main(){ float d=length(q); float v=smoothstep(.16,.06,abs(d-.7))+smoothstep(.22,.12,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.lu),this.land.position.y=.02,this.land.scale.setScalar(.42),e.add(this.land),this.au={c:{value:new It("#ffffff")},a:{value:0},t:{value:0}},this.aim=vr("uniform vec3 c; uniform float a,t; void main(){ float d=length(q),n=atan(q.y,q.x)+t*2.; float v=smoothstep(.1,.05,abs(d-.8))*step(.35,abs(sin(n*2.)))+smoothstep(.14,.08,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.au),this.aim.position.y=.022,this.aim.scale.setScalar(.8),e.add(this.aim);let o="float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); } float no(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } ";this.inks=[0,1,2,3,4,5].map(v=>{let m={a:{value:0},s:{value:v*7.3},t:{value:0}},g=vr("uniform float a,s,t; "+o+"void main(){ float n=atan(q.y,q.x),d=length(q),e=(.72+.16*sin(n*5.+s)+.08*sin(n*9.-s*2.)+.03*sin(t*3.+n*4.))*a; float v=smoothstep(e+.02,e-.02,d); float g=smoothstep(.5,.9,no(q*4.+s+t*.2))*smoothstep(e,e-.2,d); gl_FragColor=vec4(mix(vec3(.035,.012,.11),vec3(.32,.14,.62),g*.6+smoothstep(e-.16,e,d)*.35),v*.93); }",m);return g.position.y=.026+v*.001,g.visible=!1,e.add(g),{m:g,u:m}}),this.iu={a:{value:0},t:{value:0}},this.ice=vr("uniform float a,t; "+o+"void main(){ float r=no(w.xz*1.3)*.55+no(w.xz*4.)*.3; float cr=smoothstep(.035,.0,abs(no(w.xz*.9+3.)-.5))+smoothstep(.02,.0,abs(no(w.xz*2.1)-.5))*.5; vec3 v=normalize(cameraPosition-w); float gl=pow(1.-v.y,2.); float sp=step(.986,h(floor(w.xz*9.)))*(.5+.5*sin(t*4.+w.x*30.)); vec3 c=mix(vec3(.42,.8,1.),vec3(.92,.98,1.),r+cr*.5+gl*.4)+sp; float e=smoothstep(1.25-a*1.35,1.2-a*1.35,1.-max(abs(q.x),abs(q.y)))*0.+smoothstep(a*1.5,a*1.5-.15,length(q)); gl_FragColor=vec4(c,.72*e*min(1.,a*3.)); }",this.iu),this.ice.scale.set(6.6,13/2,1),this.ice.position.y=.018,e.add(this.ice);let l=new Oe({color:"#ff5f8f",roughness:.35});this.tong=new Gt(new je(.05,.09,1,12),l),this.tip=new Gt(new Ie(.15,16,12),l),this.tong.visible=this.tip.visible=!1,this.tt=0,e.add(this.tong,this.tip),this.sg=fb(),this.sm=new Oe({color:"#ffd21f",emissive:"#ffae00",emissiveIntensity:.5,roughness:.4}),this.star=new Gt(this.sg,this.sm.clone()),this.star.material.emissiveIntensity=.75,this.star.scale.setScalar(.42),this.sg.computeBoundingBox(),this.star.castShadow=!0,this.star.k=0,e.add(this.star),this.sr=vr("uniform float t; void main(){ float d=length(q),n=atan(q.y,q.x); float r=smoothstep(.06,.02,abs(d-.62-.05*sin(n*10.+t*3.))); gl_FragColor=vec4(1.4,1.1,.25,(r+smoothstep(.62,0.,d)*.35)*.8); }",{t:{value:0}},{side:Be}),this.sr.rotation.x=0,e.add(this.sr),this.toys(e),this.arrow=new Gt(new bn(.17,.27,4),new Mn({color:"#ffe14d",toneMapped:!1})),this.arrow.rotation.x=Math.PI,e.add(this.arrow);let c=new Gt(new bn(.23,.37,4),new Mn({color:"#1a1b4b",side:mn}));c.position.y=-.012,this.arrow.add(c);let h=[[0,0],[.42,0],[.42,.1],[.16,.18],[.1,.42],[.16,.55],[.42,.74],[.52,1.1],[.54,1.36],[.48,1.36],[.44,1.1],[.3,.8],[0,.72]].map(v=>new ut(...v)),p=new Oe({color:"#ffbf1f",metalness:.35,roughness:.22,emissive:"#c96f00",emissiveIntensity:.35}),u=this.cup=new Ce;u.add(new Gt(new ar(h,40),p));for(let v of[1,-1]){let m=new Gt(new Un(.24,.05,10,24,Math.PI*1.15),p);m.position.set(v*.5,1.06,0),m.rotation.z=v>0?-Math.PI*.6:Math.PI*.45,u.add(m)}let f=new Gt(this.sg,new Oe({color:"#ffffff",roughness:.3}));f.scale.setScalar(.15),f.position.set(0,1.02,.46),u.add(f);let d=new Gt(new je(.46,.5,.22,32),new Oe({color:"#1a1b4b",roughness:.4}));d.position.y=-.1,u.add(d),u.traverse(v=>{v.castShadow=!0}),u.visible=!1,e.add(u),this.hide()}toys(t){let e=this.bg=db(),n=Zn("#ffd92e",{emissive:"#7a5a00",emissiveIntensity:.25}),s=(u,f)=>{Rn(u,_r,Zn("#23233f",{roughness:.25}),[0,0,0],[0,0,0],f),Rn(u,new je(.3*f,.34*f,.28*f,14),Zn("#6b7296"),[0,f*.98,0]),Rn(u,new je(.07*f,.07*f,.5*f,8),Zn("#e8c48a"),[.08*f,f*1.3,0],[0,0,-.35])};this.kinds={};let r=(u,f)=>{let d=new Ce;f(d),d.visible=!1,this.kinds[u]=d,t.add(d)};r("bomb",u=>s(u,.36)),r("big",u=>Rn(u,U0(),Zn("#35d06a",{emissive:"#0c7a34",emissiveIntensity:.5}),[0,0,0],[0,0,0],.42)),r("small",u=>Rn(u,U0(),Zn("#a95cff",{emissive:"#4b10a0",emissiveIntensity:.5}),[0,0,0],[0,0,Math.PI],.42)),r("ban",u=>Rn(u,e,n,[0,0,0],[0,0,.3],.72)),r("coco",u=>{Rn(u,_r,Zn("#7a4522",{roughness:.9}),[0,0,0],[0,0,0],.36);for(let[f,d]of[[-.1,.08],[.1,.08],[0,-.08]])Rn(u,_r,Zn("#2a1408"),[f,d,.32],[0,0,0],.06)});let a=new go(new ia({map:pb("x2","#5fe3ff"),toneMapped:!1}));a.scale.setScalar(1.25),a.visible=!1,this.kinds.x2=a,t.add(a),this.bub=new Gt(new Ie(1,28,20),new Pe({transparent:!0,depthWrite:!1,uniforms:{c:{value:new It("#fff")},a:{value:1}},vertexShader:"varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; uniform vec3 c; uniform float a; void main(){ float f=1.-abs(dot(n,v)); vec3 h=normalize(v+vec3(-.4,.7,.3)); float s=smoothstep(.93,.97,dot(n,h)); gl_FragColor=vec4(mix(c*1.15,vec3(1.35),s+pow(f,4.)*.4),a*(.16+pow(f,2.)*.75+s*.8)); }"})),this.bub.visible=!1,this.bub.renderOrder=4,t.add(this.bub),this.bm=new Ce,s(this.bm,.27),this.bmm=this.bm.children[0].material,this.bm.visible=!1,t.add(this.bm);let o=(u,f)=>Array.from({length:u},()=>{let d=f();return d.visible=!1,t.add(d),d});this.bans=o(16,()=>{let u=new Ce;return Rn(u,e,n,[0,.16,0],[0,0,0],.46),u.rotation.y=Math.random()*6,u}),this.dm=Zn("#7a4522",{roughness:.85}),this.dn=Zn("#4c2810"),this.drops=o(14,()=>{let u=new Ce;Rn(u,_r,this.dm,[0,0,0],[0,0,0],.42);for(let[f,d]of[[-.13,.1],[.13,.1],[0,-.1]])Rn(u,_r,this.dn,[f,d,.37],[0,0,0],.07);return u}),this.warn=o(14,()=>vr("uniform float k; void main(){ float d=length(q); float v=smoothstep(.09,.04,abs(d-.9))+smoothstep(k,k-.05,d)*.55; gl_FragColor=vec4(1.2,.13,.2,min(1.,v)*.9); }",{k:{value:0}}));for(let u of this.warn)u.position.y=.028,u.scale.setScalar(1.2);let l=new je(.42,.42,.11,26),c=Zn("#ffc21f",{metalness:.3,roughness:.25,emissive:"#c07a00",emissiveIntensity:.5});this.money=o(8,()=>{let u=new Ce;Rn(u,l,c,[0,0,0],[Math.PI/2,0,0]);for(let f of[1,-1])Rn(u,this.sg,c,[0,0,f*.03],[0,f>0?0:Math.PI,0],.24);return u});let h=new bn(.12,.16,10),p=new je(.012,.012,.7,5);this.loons=o(8,()=>{let u=new Ce,f=Zn("#fff",{roughness:.2});return u.m=f,Rn(u,_r,f,[0,.1,0],[0,0,0],[.56,.66,.56]),Rn(u,h,f,[0,-.62,0]),Rn(u,p,Zn("#ffffff"),[0,-1,0]),Rn(u,_r,Zn("#ffffff",{emissive:"#ffffff",emissiveIntensity:.3}),[-.2,.36,.4],[0,0,0],[.1,.14,.05]).castShadow=!1,u})}drawToys(t,e,n){let s=t.star,r=s?s.k||"star":this.lk;s&&(this.lk=r);let a=this.star;for(let h in this.kinds){let p=this.kinds[h];p.visible=h===r&&a.k>.03,p.visible&&(p.position.copy(a.position),p.rotation.y=h==="big"||h==="small"||h==="coco"?Math.sin(this.t*2.4)*.7:this.t*2,p.scale.setScalar((h==="x2"?1.2:1)*a.k*(s&&s.t<2.2?.85+Math.sin(this.t*22)*.15:1)))}r&&r!=="star"&&(a.visible=this.sr.visible=!1);let o=r&&r!=="star"&&a.k>.03;this.bub.visible=!!o,o&&(this.bub.position.copy(a.position),this.bub.scale.setScalar(.8*a.k),this.bub.material.uniforms.c.value.set(jh[r]),s&&Math.random()<e*9&&this.glow.add([s.x+Ee(.6),s.y+Ee(.6),Ee(.3)],[0,.6,0],.5,.22,xr,en(jh[r],1.5)));let l=0,c=0;for(let h of t.haz)if(h.k==="ban"){if(l<16){let p=this.bans[l++];p.visible=!0,p.position.set(h.x,0,h.z),p.scale.setScalar(Math.min(1,(30-h.t)*6))}}else if(c<14){let p=this.drops[c],u=this.warn[c++],f=Math.max(0,h.t/h.t0);p.visible=u.visible=!0,p.position.set(h.x,.3+f*f*15,h.z),p.rotation.x=f*9,p.rotation.z=f*5,u.position.x=h.x,u.position.z=h.z,u.material.uniforms.k.value=.86*(1-f)}for(;l<16;l++)this.bans[l].visible=!1;for(;c<14;c++)this.drops[c].visible=this.warn[c].visible=!1;if(this.dp!==n){this.dp=n;let h=N0[n]||N0.playa;this.dm.color.set(h[0]),this.dn.color.set(h[1])}this.money.forEach((h,p)=>{let u=t.coins[p];if(h.visible=!!u,u){let f=Math.min(1,u.t*4);h.position.set(u.x,.62+Math.sin(this.t*3+p)*.08,u.z),h.rotation.y=this.t*3+p,h.scale.setScalar(f)}}),this.loons.forEach((h,p)=>{let u=t.tgts[p];h.visible=!!u,u&&(h.position.set(u.x,u.y+Math.sin(this.t*2+u.s)*.08,u.z),h.rotation.z=Math.sin(this.t*1.6+u.s)*.1,h.scale.setScalar(Math.min(1,u.t*4)*1.12),h.m.color.set(hb[u.c]))}),t.mut==="moon"&&Math.random()<e*14&&this.glow.add([Ee(6.6),.1,Ee(13)],[0,1.6,0],2.4,.2,xr,en("#9fd8ff",1.2))}drawBomb(t,e,n){let s=e.fuse>0&&!t.out;if(this.bm.visible=s,!s)return;this.ball.visible=!1;let r=e.fuse/7,a=Math.max(0,Math.sin(this.t*(8+(1-Math.min(1,r))*34)));this.bm.position.copy(this.ball.position),this.bm.rotation.z-=t.v[0]*n*.5,this.bm.rotation.x+=t.v[2]*n*.5,this.bm.scale.setScalar(1.5+a*.35),Math.random()<n*40&&this.glow.add([t.p[0],t.p[1],t.p[2]],[0,0,0],.12,2.2,en("#ff5a2a",.5+a*.6),en("#ff2a1a",.3)),this.bmm.emissive.set("#ff1a1a"),this.bmm.emissiveIntensity=a*(1.2-Math.min(1,r)*.6),Math.random()<n*70&&this.glow.add([t.p[0]+Ee(.08),t.p[1]+.5,t.p[2]],[Ee(1.5),1.5,Ee(1.5)],.28,.3,en("#ffffff",1.6),en("#ff9d1f",1.7),{g:5})}boom(t){this.shock.fire(t,"#ff6a1f",!1);for(let e=0;e<46;e++){let n=Math.random()*6.28,s=Ee(1.2),r=5+Math.random()*9;this.glow.add(t,[Math.cos(n)*Math.cos(s)*r,Math.abs(Math.sin(s))*r,Math.sin(n)*Math.cos(s)*r],.4+Math.random()*.5,.9,en("#ffe14d",1.8),en("#ff3a00",1.4),{drag:3,grow:-.4})}this.puff(t,26,{v:7,up:5,s:1,a:.8,c:[.35,.33,.42]})}pop(t,e){for(let n=0;n<16;n++){let s=Math.random()*6.28,r=Ee(1.5),a=3+Math.random()*4;this.dust.add(t,[Math.cos(s)*Math.cos(r)*a,Math.sin(r)*a,Math.sin(s)*Math.cos(r)*a],.35+Math.random()*.3,.3,en(e,1.1),en(e),{drag:3,g:7})}}noToys(){this.bub.visible=this.bm.visible=!1;for(let t of[...Object.values(this.kinds),...this.bans,...this.drops,...this.warn,...this.money,...this.loons])t.visible=!1}hide(){this.noToys(),this.ball.visible=this.bs.visible=this.spot.visible=this.land.visible=this.aim.visible=this.arrow.visible=this.ice.visible=this.cup.visible=this.star.visible=this.sr.visible=!1,this.trail.clear(),this.trail.m.visible=!1;for(let t of this.inks)t.m.visible=!1}puff(t,e,n={}){for(let s=0;s<e;s++){let r=Math.random()*6.28,a=(n.v||2)*(.4+Math.random()*.8);this.dust.add([t[0]+Math.cos(r)*.1,t[1]+.08,t[2]+Math.sin(r)*.1],[Math.cos(r)*a,.5+Math.random()*(n.up||1),Math.sin(r)*a],.3+Math.random()*.3,n.s||.4,n.c||[1,1,1],n.c||[1,1,1],{drag:4,grow:1.3,a:n.a||.55})}}stars(t,e,n,s=6){let r=en(n,1.5);for(let a=0;a<e;a++){let o=Math.random()*6.28,l=Ee(1.2),c=s*(.3+Math.random());this.glow.add(t,[Math.cos(o)*Math.cos(l)*c,Math.sin(l)*c+1.5,Math.sin(o)*Math.cos(l)*c],.25+Math.random()*.35,.28,xr,r,{drag:3,g:6}),this.dust.add(t,[Math.cos(o)*c*.8,Math.sin(l)*c*.8+2,Math.sin(o)*c*.8],.3+Math.random()*.3,.2,r,r,{drag:3,g:8})}}tongue(t,e){this.tt=.22,this.ta=t,this.tb=e}drawBall(t,e,n={}){let s=this.ball,r=t.hid&&!n.over,a=t.big?2.7:n.fat?2.3:1,o=Math.hypot(...t.v);this.k=this.k===void 0?1:this.k+(a-this.k)*Math.min(1,e*14),s.visible=!t.out||t.p[1]>-.9,s.position.set(t.p[0],t.p[1]+(this.k-1)*.19,t.p[2]);let l=Math.min(.28,o*.011);s.scale.setScalar(this.k*1.12),s.rotation.x+=t.v[2]*e*2.2,s.rotation.z-=t.v[0]*e*2.2,s.material.opacity+=((r?n.mine?.34:.07:1)-s.material.opacity)*Math.min(1,e*12),s.castShadow=!r;let c=(.62+Math.min(1.1,t.p[1]*.13))*this.k;this.bs.visible=!t.out&&!r,this.bs.position.set(t.p[0],.03,t.p[2]),this.bs.scale.setScalar(c),this.trail.m.visible=!r;let h=n.cam,p=[h.x-t.p[0],h.y-t.p[1],h.z-t.p[2]],u=t.v,f=[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],d=Math.hypot(...f)||1,v=t.pow==="gorila"||t.pow==="rana"||t.pow==="fuego",m=!v&&(n.heat||0)>.45;e>0&&this.trail.tick(s.position.toArray(),f.map(g=>g/d),o>5&&!t.held&&!t.out,(.1+Math.min(.1,o*.004))*this.k),this.trail.m.material.uniforms.c.value.set(v?Ta[t.pow]:m?n.heat>.9?"#ff3a1f":"#ff9d1f":t.team>=0?tn[t.team]:"#ffffff"),e>0&&(t.pow==="gorila"||t.pow==="fuego"||m)&&Math.random()<e*(m?45*n.heat:90)&&this.glow.add([t.p[0]+Ee(.12),t.p[1]+Ee(.12),t.p[2]+Ee(.12)],[Ee(),1.5,Ee()],.4,.7,en("#ffd21f",1.8),en("#ff3a00",1.2),{grow:-.6}),e>0&&r&&n.mine&&Math.random()<e*24&&this.glow.add([t.p[0]+Ee(.2),t.p[1]+Ee(.2),t.p[2]+Ee(.2)],[0,.5,0],.5,.16,xr,en("#55e08a",1.5))}drawStar(t,e){let n=this.star;n.k+=((t?1:0)-n.k)*Math.min(1,e*9),n.visible=this.sr.visible=n.k>.03,t&&n.position.set(t.x,t.y+Math.sin(this.t*3)*.09,t.z),n.rotation.y=this.t*2.6;let s=t&&t.t<2.2?.8+Math.sin(this.t*22)*.2:1;n.scale.setScalar(.44*n.k*s),this.sr.position.copy(n.position),this.sr.scale.setScalar(1.25*n.k),this.sr.material.uniforms.t.value=this.t,t&&Math.random()<e*12&&this.glow.add([t.x+Ee(.5),t.y+Ee(.5),Ee(.2)],[0,.5,0],.5,.22,xr,en("#ffd21f",1.6))}field(t,e,n,s){let r=0;for(let l of t)if(l.type==="ink"&&r<6){let c=this.inks[r++];c.m.visible=!0,c.m.position.x=l.x,c.m.position.z=l.z,c.m.scale.setScalar(l.r*1.35),c.u.a.value=Math.min(1,(5.5-l.t)*5,l.t*1.6),c.u.t.value=this.t}for(;r<6;r++)this.inks[r].m.visible=!1;let a=s==="ice"?{team:2,t:2.5}:t.find(l=>l.type==="ice");this.ice.visible=!!a,a&&(this.ice.position.z=a.team===2?0:Tn(a.team)*13/2,this.ice.scale.y=a.team===2?13:13/2,this.iu.a.value=a.team===2?1:Math.min(1,(4.5-a.t)*2.2,a.t*1.5),this.iu.t.value=this.t,Math.random()<n*26&&this.glow.add([Ee(6.6),.1,this.ice.position.z+Ee(13/2)],[0,.6,0],.8,.22,xr,en("#7fe3ff",1.3)));let o=t.find(l=>l.type==="wind");if(o){let l=Tn(o.team);for(let c=0;c<3;c++)Math.random()<n*60&&this.dust.add([Ee(6.6),.2+Math.random()*2.6,l*(Math.random()*6-1)],[Ee(1.5),Ee(.5),l*(17+Math.random()*8)],.5,.5,[1.1,1.15,1.2],[1,1,1],{a:.5,grow:.8});Math.random()<n*14&&this.dust.add([Ee(6.6),.3+Math.random()*2,0],[Ee(3),1,l*16],.8,.28,en("#4fc45a"),en("#2f9e44"))}for(let l of e)if(l.fast>0&&Math.random()<n*50&&this.glow.add([l.x+Ee(.3),.2+Math.random()*1.5,l.z+Ee(.3)],[-l.vx*.2,.6,-l.vz*.2],.35,.42,en("#ffffff",1.5),en("#ffc800",1.7)),l.sup&&Math.random()<n*34){let c=Math.random()*6.28;this.glow.add([l.x+Math.cos(c)*.65,.1,l.z+Math.sin(c)*.65],[0,2.6,0],.6,.32,xr,en(Ta[l.kind],1.7))}}tick(t){this.t+=t,this.u.t.value=this.au.t.value=this.t,this.glow.tick(t),this.dust.tick(t),this.conf.tick(t),this.shock.tick(t),this.tt=Math.max(0,this.tt-t);let e=this.tt>0;if(this.tong.visible=this.tip.visible=e,e){let n=Math.min(1,this.tt/.16),s=new I(...this.ta),r=new I(...this.tb).lerp(s,1-n),a=r.clone().sub(s),o=a.length()||.01;this.tong.position.copy(s).addScaledVector(a,.5),this.tong.scale.set(1,o,1),this.tong.quaternion.setFromUnitVectors(new I(0,1,0),a.divideScalar(o)),this.tip.position.copy(r)}}};var Aa=[{place:"playa",prize:"pulpo",lv:[{t:"points",to:3,sk:.02,foes:["rana","panda"],items:["big","ban","star"]},{t:"target",to:6,time:70,sk:.2,foes:["panda","gorila"]},{t:"points",to:4,sk:.1,foes:["zorro","rana"],items:["big","small","star","ban"]},{t:"points",to:4,sk:.14,foes:["gorila","panda"],mut:"bomb"},{t:"points",to:3,sk:.18,foes:["pinguino","rana"],mut:"coco"},{t:"boss",hp:5,sk:.2,foes:["pulpo"]}]},{place:"selva",prize:"camaleon",lv:[{t:"coins",to:15,time:45,sk:.3,foes:["panda","pulpo"]},{t:"points",to:4,sk:.24,foes:["zorro","rana"],mut:"turbo",items:["star","x2"]},{t:"rally",to:15,sk:.42,foes:["gorila","pinguino"]},{t:"points",to:4,sk:.28,foes:["elefante","panda"],mut:"giant",items:["star","coco"]},{t:"points",to:4,sk:.3,foes:["rana","pulpo"],mut:"ban"},{t:"boss",hp:5,sk:.34,foes:["camaleon"]}]},{place:"nieve",prize:"pinguino",lv:[{t:"points",to:4,sk:.34,foes:["zorro","panda"],mut:"ice",items:["star","big"]},{t:"target",to:8,time:70,sk:.45,foes:["rana","gorila"],move:1},{t:"points",to:4,sk:.4,foes:["camaleon","pulpo"],mut:"mini",items:["star","big","x2"]},{t:"points",to:4,sk:.42,foes:["gorila","elefante"],mut:"fat",items:["star","bomb","ban"]},{t:"points",to:4,sk:.44,foes:["zorro","rana"],mut:"bomb",items:["star","small"]},{t:"boss",hp:6,sk:.5,foes:["pinguino"]}]},{place:"feria",prize:"elefante",lv:[{t:"points",to:4,sk:.48,foes:["rana","camaleon"],mut:"moon",items:["star","x2"]},{t:"coins",to:22,time:55,sk:.5,foes:["gorila","pulpo"],mut:"coco"},{t:"rally",to:24,sk:.6,foes:["zorro","pinguino"]},{t:"points",to:6,sk:.56,foes:["zorro","gorila"],wheel:1,items:1},{t:"points",to:4,sk:.5,foes:["rana","panda"],solo:1,items:["star","big","small","coco"]},{t:"boss",hp:7,sk:.64,foes:["elefante"]}]}],os=6,Ra=Aa.length*os,vd=i=>({...Aa[Math.floor(i/os)].lv[i%os],world:Math.floor(i/os),n:i%os,i,place:Aa[Math.floor(i/os)].place});function F0(i,t,e,n){let s=[t,...i.solo?[]:[e]],r=i.foes.map(a=>{let o=i.t!=="boss"&&s.includes(a)&&n.find(l=>!s.includes(l)&&!i.foes.includes(l))||a;return s.push(o),o});return{cast:[t,...i.solo?[]:[e],...r],home:i.solo?1:2,rule:{type:i.t,to:i.to,time:i.time,hp:i.hp,wheel:i.wheel,move:i.move},mut:i.mut||"",items:i.items||[]}}var O0=i=>({cast:i,rule:{type:"points",to:7,wheel:1},items:1});var hl=[{id:"gorra",cost:40},{id:"fiesta",cost:60},{id:"flor",cost:90},{id:"chef",cost:130},{id:"vikingo",cost:180},{id:"mago",cost:240},{id:"gafas",cost:300},{id:"corona",cost:450}],B0={},z0={},gb=i=>i.map(t=>new ut(...t)),cn=(i,t={})=>z0[i+JSON.stringify(t)]||(z0[i+JSON.stringify(t)]=new Oe({color:i,roughness:.55,...t})),hn=(i,t)=>B0[i]||(B0[i]=t()),Le=(i,t,e,n=[0,0,0],s=[0,0,0],r=1)=>{let a=new Gt(t,e);return a.position.set(...n),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=!0,i.add(a),a},cl=()=>cn("#ffc21f",{metalness:.3,roughness:.25,emissive:"#b86a00",emissiveIntensity:.35}),ls=()=>hn("b",()=>new Ie(1,18,14)),k0={gorra(i){let t=cn("#ff3b5c");Le(i,hn("dome",()=>new Ie(1.04,26,14,0,6.2832,0,1.5708)),t,[0,-.05,0],[0,0,0],[1,.82,1]),Le(i,hn("visor",()=>new je(1,1,.1,26,1,!1,-1.25,2.5)),cn("#ffffff"),[0,-.02,.5],[.16,0,0],[.95,1,1.1]),Le(i,ls(),cn("#ffffff"),[0,.8,0],[0,0,0],.13)},fiesta(i){Le(i,hn("cone",()=>new bn(.72,1.75,26)),cn("#22a7ff"),[0,.78,0]);for(let t=0;t<9;t++){let e=.15+t%3*.42,n=t*2.4,s=.74*(1-(e+.1)/1.75);Le(i,ls(),cn(["#ffd02e","#ff3b7d","#ffffff"][t%3]),[Math.cos(n)*s,e,Math.sin(n)*s],[0,0,0],.1)}Le(i,ls(),cn("#ffd02e"),[0,1.68,0],[0,0,0],.24)},flor(i){for(let t=0;t<9;t++){let e=t/9*6.283,n=["#ff5fa0","#ffd02e","#ffffff"][t%3],s=Math.cos(e)*.98,r=Math.sin(e)*.98;for(let a=0;a<5;a++){let o=a/5*6.283;Le(i,ls(),cn(n),[s+Math.cos(o)*.15,.06+Math.sin(o)*.15,r*1.02],[0,0,0],[.13,.13,.09])}Le(i,ls(),cn(n==="#ffd02e"?"#ff9d00":"#ffc21f"),[s*1.09,.06,r*1.12],[0,0,0],.1)}Le(i,hn("ring",()=>new Un(.95,.08,8,30)),cn("#2f9e44"),[0,.02,0],[Math.PI/2,0,0])},chef(i){let t=cn("#ffffff",{roughness:.8});Le(i,hn("band",()=>new je(.86,.82,.75,28)),t,[0,.25,0]);for(let e=0;e<6;e++){let n=e/6*6.283;Le(i,ls(),t,[Math.cos(n)*.5,.95,Math.sin(n)*.5],[0,0,0],.55)}Le(i,ls(),t,[0,1.2,0],[0,0,0],.62)},vikingo(i){Le(i,hn("dome",()=>new Ie(1.04,26,14,0,6.2832,0,1.5708)),cn("#9aa6bd",{metalness:.35,roughness:.35}),[0,-.06,0],[0,0,0],[1,.95,1]),Le(i,hn("rim",()=>new Un(1.02,.13,10,32)),cl(),[0,-.02,0],[Math.PI/2,0,0]),Le(i,hn("crest",()=>new Un(1.02,.1,8,24,Math.PI)),cl(),[0,-.06,0],[0,Math.PI/2,0]);for(let t of[1,-1])Le(i,hn("horn"+t,()=>{let n=new Ni([[.9,.2,0],[1.45,.3,0],[1.7,.85,0],[1.55,1.35,0]].map(a=>new I(a[0]*t,a[1],a[2]))),s=new ts(n,14,.26,10),r=s.attributes.position;for(let a=0;a<=14;a++){let o=n.getPointAt(a/14),l=1-a/14*.93;for(let c=0;c<=10;c++){let h=a*11+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),s}),cn("#fff3d6"))},mago(i){let t=cn("#5b2bd6",{side:Be});Le(i,hn("wiz",()=>new ar(gb([[1.6,0],[1.55,.07],[.82,.16],[.62,.75],[.36,1.45],[.02,2.15]]),30)),t,[0,0,0],[-.1,0,.06]),Le(i,hn("wband",()=>new je(.76,.84,.2,28)),cl(),[0,.27,0],[-.1,0,.06]);for(let[e,n,s]of[[1.5,.75,.14],[.6,1.1,.1],[2.4,1.25,.11],[4.5,.8,.13],[3.6,1.15,.1]]){let r=.74-n*.33;Le(i,hn("st",()=>{let a=new Mi;for(let o=0;o<10;o++){let l=o/10*6.283+1.571,c=o%2?.45:1;a[o?"lineTo":"moveTo"](Math.cos(l)*c,Math.sin(l)*c)}return new Ui(a,{depth:.3,bevelEnabled:!1})}),cl(),[Math.cos(e)*r,n,Math.sin(e)*r],[0,Math.PI/2-e,0],s)}},corona(i){Le(i,hn("crown",()=>{let t=new je(.98,.86,.85,40,6,!0),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getY(n),r=Math.atan2(e.getZ(n),e.getX(n));s>-.1&&e.setY(n,s+(s+.1)*(Math.abs((r/6.283*5+5)%1-.5)*2.6-.75))}return t.computeVertexNormals(),t}),cn("#ffc21f",{metalness:.3,roughness:.25,emissive:"#b86a00",emissiveIntensity:.35,side:Be}),[0,.35,0]);for(let t=0;t<5;t++){let e=(t+.5)/5*6.283,n=t/5*6.283;Le(i,ls(),cn(["#ff3b7d","#22a7ff","#23c98a"][t%3],{roughness:.15}),[Math.cos(e)*.95,.16,Math.sin(e)*.95],[0,0,0],.15),Le(i,ls(),cl(),[Math.cos(n)*1.04,1.2,Math.sin(n)*1.04],[0,0,0],.14)}}},xb={gorila:.15,rana:.19,zorro:.2,elefante:.235,pulpo:.215,pinguino:.19,camaleon:.16,panda:.24},vb={gorila:[1.4,-.02],rana:[1,-.03],zorro:[1.17,0],elefante:[1.42,.02],pulpo:[1.3,-.1],pinguino:[1.05,0],camaleon:[1.1,.1],panda:[1.24,0]},_b={gorila:.05,rana:.04,zorro:.075,elefante:.085,pulpo:.075,pinguino:.07,camaleon:.06,panda:.085};function H0(i,t){if(!hl.find(a=>a.id===t))return null;let n=new Ce,s=i.C.bones[i.C.map.head].pos,r=i.kind;if(n.userData.hat=1,t==="gafas"){let a=i.C.extra.find(u=>u.t==="eyes"),o=Math.max(...i.face.eyes.map(u=>u.parent.position.z))+a.r*1.02,l=a.y-s[1],c=Math.max(a.r*1.25,Math.min(.1,a.x*.92)),h=cn("#14142e",{roughness:.08,metalness:.2}),p=cn("#ff3b7d",{roughness:.3});for(let u of[1,-1])Le(n,hn("lens",()=>new je(1,1,.16,28)),h,[u*a.x,l,o],[Math.PI/2,0,0],[c,c*.8,c*.92]),Le(n,hn("frame",()=>new Un(1,.16,10,28)),p,[u*a.x,l,o],[0,0,0],[c,c*.92,c]),Le(n,hn("leg",()=>new yi(.018,.022,1)),p,[u*(a.x+c),l+c*.3,o-.13],[0,0,0],[1,1,.26]);Le(n,hn("bridge",()=>new yi(1,.024,.024)),p,[0,l+c*.25,o],[0,0,0],[Math.max(.02,(a.x-c)*2.2),1,1])}else{let[a,o]=vb[r],l=i.C.hit([0,a,o],[0,1,0]);k0[t](n),n.scale.setScalar(xb[r]*1.12),n.position.set(0,l[1]-s[1]-_b[r],o-s[2]),n.rotation.x=-.08}return i.B.head.add(n),n}function G0(i){let t=new Ce;if(i==="gafas")for(let e of[1,-1])Le(t,hn("lens",()=>new je(1,1,.16,28)),cn("#14142e",{roughness:.08,metalness:.2}),[e*.85,.5,0],[Math.PI/2,0,0],[.72,.7,.66]),Le(t,hn("frame",()=>new Un(1,.16,10,28)),cn("#ff3b7d",{roughness:.3}),[e*.85,.5,0],[0,0,0],[.74,.68,.74]);else k0[i](t);return t}var Fs=i=>document.getElementById(i),zn={},Jn={x:0,y:0},Ca={},V0={hit:["KeyJ","Space","Mouse","KeyZ","Enter"],lob:["KeyK","Mouse2","KeyX"],power:["KeyL","ShiftLeft","ShiftRight","KeyC"]},W0={},Pa=()=>{for(let i in zn)zn[i]=!1;for(let i in Ca)Ca[i]=!1;Jn.x=Jn.y=0,Fs("base").classList.remove("on");for(let i of document.querySelectorAll("#btns .on"))i.classList.remove("on")};function X0(i,t){addEventListener("keydown",c=>{if(c.code==="Escape"||c.code==="KeyP"){!c.repeat&&t.esc()&&c.preventDefault();return}if(t.live()&&/^(Arrow|Space|Key[WASDJKLZXC]|Shift|Enter)/.test(c.code)){if(c.preventDefault(),c.repeat||t.any())return;zn[c.code]=!0}}),addEventListener("keyup",c=>{zn[c.code]=!1}),addEventListener("blur",Pa),i.addEventListener("contextmenu",c=>c.preventDefault()),i.addEventListener("pointerdown",c=>{!t.live()||t.any()||c.pointerType!=="mouse"||(zn[c.button===2?"Mouse2":"Mouse"]=!0)}),addEventListener("pointerup",c=>{c.pointerType==="mouse"&&(zn.Mouse=!1,zn.Mouse2=!1)});let e=Fs("zone"),n=null,s=0,r=0,a=46,o=c=>{let h=c.clientX-s,p=c.clientY-r,u=Math.hypot(h,p);u>a*1.5&&(s+=h*(1-a*1.5/u),r+=p*(1-a*1.5/u),h=c.clientX-s,p=c.clientY-r,l());let f=Math.max(1,Math.hypot(h,p)/a);Jn.x=h/f/a,Jn.y=p/f/a,Fs("knob").style.transform=`translate(${Jn.x*a}px,${Jn.y*a}px)`},l=()=>{let c=e.getBoundingClientRect();Fs("base").style.left=s-c.left+"px",Fs("base").style.top=r-c.top+"px"};e.addEventListener("pointerdown",c=>{if(c.preventDefault(),!(!t.live()||t.any()||n!==null)){n=c.pointerId;try{e.setPointerCapture(n)}catch{}s=c.clientX,r=c.clientY,l(),Fs("base").classList.add("on"),o(c)}}),e.addEventListener("pointermove",c=>{c.pointerId===n&&o(c)});for(let c of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(c,h=>{h.pointerId===n&&(n=null,Jn.x=Jn.y=0,Fs("base").classList.remove("on"))});for(let[c,h]of[["bH","hit"],["bL","lob"],["bP","power"]]){let p=Fs(c),u=f=>{Ca[h]=f,p.classList.toggle("on",f)};p.addEventListener("pointerdown",f=>{if(f.preventDefault(),!(!t.live()||t.any())){try{p.setPointerCapture(f.pointerId)}catch{}u(!0)}});for(let f of["pointerup","pointercancel","lostpointercapture"])p.addEventListener(f,()=>u(!1));p.addEventListener("contextmenu",f=>f.preventDefault())}}function q0(i={}){let t=0,e=0;if((zn.KeyA||zn.ArrowLeft)&&t--,(zn.KeyD||zn.ArrowRight)&&t++,(zn.KeyW||zn.ArrowUp)&&e--,(zn.KeyS||zn.ArrowDown)&&e++,Jn.x||Jn.y){let r=Math.hypot(Jn.x,Jn.y),a=r<.16?0:1;t=Jn.x*a,e=Jn.y*a}let n={};for(let r in V0)n[r]=!!Ca[r]||V0[r].some(a=>zn[a]);for(let r of navigator.getGamepads&&navigator.getGamepads()||[])if(r&&r.connected&&r.buttons.length>9){let a=c=>!!(r.buttons[c]&&r.buttons[c].pressed),o=r.axes[0]||0,l=r.axes[1]||0;Math.hypot(o,l)>.22&&(t=o,e=l),a(14)&&(t=-1),a(15)&&(t=1),a(12)&&(e=-1),a(13)&&(e=1),n.hit=n.hit||a(0)||a(7),n.lob=n.lob||a(1),n.power=n.power||a(2)||a(3),i.start=a(9)&&!W0.s,W0.s=a(9);break}let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),Object.assign(i,{mx:t,mz:e},n)}var ce=null,Da=null,Bs=null,tu=null,Os={},Mr={mute:!1,music:!0,rush:1};function fl(){if(!ce){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ce=new i,Da=ce.createDynamicsCompressor();let t=Os.master=ce.createGain();t.gain.value=Mr.mute?0:.9,Da.connect(t).connect(ce.destination),Bs=ce.createGain(),Bs.gain.value=0,Bs.connect(Da),tu=ce.createBuffer(1,ce.sampleRate*2,ce.sampleRate);let e=tu.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=(s,r)=>{let a=ce.createBufferSource(),o=ce.createBiquadFilter(),l=ce.createGain();return a.buffer=tu,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=r,l.gain.value=0,a.connect(o).connect(l).connect(Da),a.start(),l};Os.c1=n(560,.6),Os.c2=n(1350,1.1),Os.wind=n(420,.5),setInterval(bb,90)}ce.state==="suspended"&&ce.resume().catch(()=>{})}function Y0(i){Mr.mute=i,ce&&Os.master.gain.setTargetAtTime(i?0:.9,ce.currentTime,.02)}function $0(i){ce&&(i?ce.suspend():ce.resume()).catch(()=>{})}function Z0(i,t){if(!ce)return;let e=ce.currentTime;Os.c1.gain.setTargetAtTime(.012+i*.14,e,.14),Os.c2.gain.setTargetAtTime(.003+i*.07,e,.1),Os.wind.gain.setTargetAtTime(t?.3:0,e,.1)}function oe(i,t,e="square",n=.08,s=0,r=0,a){if(!ce)return;let o=ce.createOscillator(),l=ce.createGain(),c=(a?0:ce.currentTime)+r;o.type=e,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l).connect(a||Da),o.start(c),o.stop(c+t)}function ze(i,t,e=900,n="bandpass",s=0,r=0,a){if(!ce)return;let o=ce.createBufferSource(),l=ce.createBiquadFilter(),c=ce.createGain(),h=(a?0:ce.currentTime)+r;o.buffer=tu,o.loop=!0,l.type=n,l.frequency.setValueAtTime(e,h),s&&l.frequency.exponentialRampToValueAtTime(s,h+i),c.gain.setValueAtTime(t,h),c.gain.exponentialRampToValueAtTime(1e-4,h+i),o.connect(l).connect(c).connect(a||Da),o.start(h,Math.random()),o.stop(h+i)}function yd(i,t){oe(420-i*140,.09,"triangle",.34*t,150),oe(980-i*220,.045,"square",.06*t,420),ze(.05,.3*t,1900),i>.6&&(oe(110,.22,"sine",.4*t,45),ze(.18,.2*t,700,"bandpass",200))}function J0(i){for(let[t,e]of[[1870,.06],[2790,.035],[640,.1]])oe(t,.22,"sine",e*i);ze(.05,.16*i,1200)}var zs=(i,t=.11,e="triangle",n=.16)=>i.forEach((s,r)=>s&&oe(s,t*2.2,e,n,0,r*t)),_d=i=>440*2**((i-69)/12),yb={menu:{bpm:112,ch:[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],mel:"7 . 9 7 . 4 . 2 | 4 . 5 4 . 2 . 0 | 5 . 7 9 . 7 5 . | 4 . 2 . 4 . . . ",key:60},play:{bpm:132,ch:[[60,64,67],[65,69,72],[57,60,64],[67,71,74]],mel:"4 . 4 5 . 7 . 4 | 5 . 5 7 . 9 . 7 | 9 7 . 5 . 4 2 . | 1 . 2 . 4 . 2 . | 4 . 4 5 . 7 . 4 | 9 . 9 10 . 9 7 . | 5 . 4 . 2 . 4 . | 0 . . 2 0 . . . ",key:60}},Mb=[0,2,4,5,7,9,11],yr=null,Ia=0,La=0,ul=0;function cs(i,t=0){yr===i&&ul===t||(yr=i,ul=t,Ia=0,ce&&(La=ce.currentTime+.1,Bs.gain.setTargetAtTime(i?1:0,ce.currentTime,.1)))}function Md(i){ce&&yr&&Bs.gain.setTargetAtTime(i,ce.currentTime,.12)}function bb(){if(!ce||!yr||ce.state!=="running")return;let i=yb[yr],t=30/i.bpm/(yr==="play"?Mr.rush:1);La<ce.currentTime&&(La=ce.currentTime+.05),Bs.gain.value<.01&&Bs.gain.setTargetAtTime(1,ce.currentTime,.1);let e=i.m||(i.m=i.mel.replace(/\|/g," ").trim().split(/\s+/).map(n=>n==="."?null:+n));for(;La<ce.currentTime+.28;){let n=Ia%e.length,s=Math.floor(Ia/8)%i.ch.length,r=Ia%8,a=i.ch[s],o=La+(r%2?t*.12:0),l=Bs,c=Math.floor(Ia/e.length)%2;if((r===0||r===3||r===6)&&oe(_d(a[0]-24+ul+(r===6?7:0)),.24,"triangle",.13,0,o,l),r%4===2||r===7)for(let p of a)oe(_d(p+ul),.1,"triangle",.028,0,o,l);let h=e[n];if(h!==null&&!(c&&yr==="play"&&r%3===1)){let p=_d(i.key+12+ul+Mb[h%7]+12*Math.floor(h/7));oe(p,.3,"sine",.085,0,o,l),oe(p*4,.06,"sine",.028,0,o,l),c&&oe(p*.75,.2,"triangle",.018,0,o,l)}r%4===0&&oe(120,.1,"sine",.16,45,o,l),r%4===2&&ze(.07,.045,1900,"bandpass",0,o,l),ze(.03,r%2?.014:.024,7500,"highpass",0,o,l),La+=t,Ia++}}var dl={es:{tag:"P\xE1del salvaje: poderes, trampas y 24 niveles.",cup:"Aventura",quick:"Modo Locura",how:"Controles",son:"Sonido",soff:"Sin sonido",other:"Catal\xE0",back:"Atr\xE1s",load:"Preparando la pista",play:"Jugar",you:"T\xFA",mate:"Pareja",foes:"Rivales",cont:"Seguir",quit:"Salir",pause:"Pausa",again:"Otra vez",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Terremoto","Su bota sacude el suelo y aturde a los rivales."],rana:["Lenguazo","Atrapa la bola desde lejos con la lengua y la devuelve."],zorro:["Rel\xE1mpago","Corre casi el doble y sus golpes apenas botan."],elefante:["Vendaval","Sopla y empuja a los rivales contra el cristal."],pulpo:["Tinta","Llena su campo de charcos que los frenan."],pinguino:["Pista de hielo","Congela su suelo y resbalan."],camaleon:["Bola invisible","La siguiente bola casi no se ve."],panda:["Bol\xF3n","La siguiente bola es gigante y cuesta devolverla."]},st:["Velocidad","Fuerza","Alcance","Control"],palas:{coco:"Coco",rayo:"Rayo",volcan:"Volc\xE1n",sandia:"Sand\xEDa",galaxia:"Galaxia",oro:"Corona"},shape:{r:"redonda, m\xE1s control",l:"l\xE1grima, m\xE1s alcance",d:"diamante, m\xE1s fuerza"},lockP:i=>i===1?"te falta una victoria":`te faltan ${i} victorias`,newP:i=>`Pala nueva: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE1cil","Normal","Dif\xEDcil","Leyenda"],place:{playa:"Playa",selva:"Selva",nieve:"Nieve",feria:"Feria"},locked:"Supera el nivel anterior",lockC:i=>`Vence al jefe de ${i}`,hit:"Golpe",lob:"Globo",power:"Poder",win:"\xA1Victoria!",lose:"Derrota",unlock:i=>`Nuevo personaje: ${i}`,cols:["","Puntos","Remates","Poderes"],best:"Peloteo m\xE1s largo",change:"Cambiar",ready:"Listo",map:"Mapa",tabs:["Animal","Pala","Gorro","Partido"],modes:["Locura","Cl\xE1sico"],level:i=>`Nivel ${i}`,nextLv:"Siguiente nivel",type:{points:"Partido corto",target:"Globos",coins:"Monedas",rally:"Resistencia",solo:"T\xFA contra dos",wheel:"Ruleta loca",boss:"Jefe"},goal:{points:i=>`Llega antes a ${i} puntos.`,target:(i,t)=>`Revienta ${i} globos con la bola en ${t} segundos.`,coins:(i,t)=>`Recoge ${i} monedas en ${t} segundos sin perder la bola.`,rally:i=>`Devolved ${i} bolas. Cada vez van m\xE1s r\xE1pido y ten\xE9is tres vidas.`,boss:i=>`Qu\xEDtale ${i} corazones. Un remate o un poder le quita dos.`,wheel:"Las reglas cambian cada dos puntos.",loco:"Las reglas cambian cada dos puntos. Gana quien llega a 7.",sets:"P\xE1del normal, a dos juegos."},mut:{ice:["Todo hielo","El suelo resbala"],moon:["Poca gravedad","La bola flota"],turbo:["Turbo","La bola va volando"],giant:["Gigantes","Todos enormes"],mini:["Minis","Todos peque\xF1itos"],bomb:["Bola bomba","Que no explote en tu campo"],fat:["Bola gorda","M\xE1s grande que t\xFA"],coco:["Lluvia loca","Ap\xE1rtate de los c\xEDrculos rojos"],ban:["Pl\xE1tanos","No los pises"]},item:{bomb:"\xA1Bomba!",big:"\xA1Gigantes!",small:"\xA1Encogidos!",ban:"\xA1Pl\xE1tanos!",x2:"\xA1Vale doble!",coco:"\xA1Lluvia!"},fire:"\xA1Bola de fuego!",combo:i=>`\xA1Perfecto! x${i}`,wheel:"Cambio de reglas",bossWin:"\xA1Jefe vencido!",hats:{gorra:"Gorra",fiesta:"Fiesta",flor:"Flores",chef:"Chef",vikingo:"Vikingo",mago:"Mago",gafas:"Gafas",corona:"Corona"},noHat:"Sin gorro",buy:i=>`Comprar por ${i}`,poor:i=>`Te faltan ${i} monedas`,coins:"Monedas",gain:i=>`+${i} monedas`,best3:"Tres estrellas: gana sin apenas fallar",star:"\xA1Estrella!",golden:"Punto de oro",serve:"Saca",skip:"Toca para saltar la repetici\xF3n",replay:"Repetici\xF3n",why:{time:"\xA1Se acab\xF3 el tiempo!",goal:"\xA1Conseguido!",boom:"\xA1Bum!",over:"\xA1Por encima!",back:"\xA1Se la trae!",double:"\xA1Punto!",net:"A la red",out:"Fuera",glass:"Directa al cristal"},smash:"\xA1Remate!",perfect:"\xA1Perfecto!",game:"Juego",match:"\xA1Partido!",yours:"\xA1Tuya!",long:i=>`Peloteo de ${i} golpes`,tip:{move:["Ve al c\xEDrculo del suelo","Ve al c\xEDrculo del suelo"],hit:["Pulsa Golpe antes de que llegue: cuanto antes, m\xE1s fuerte","Pulsa J antes de que llegue: cuanto antes, m\xE1s fuerte"],aim:["Apunta con la palanca al golpear","Apunta con las flechas al golpear"],pow:["Poder lleno: p\xFAlsalo","Poder lleno: pulsa L"],serve:["Pulsa Golpe para sacar","Pulsa J para sacar"],star:["\xA1La estrella llena tu poder!","\xA1La estrella llena tu poder!"]},keys:[["Flechas o W A S D","Moverte y apuntar"],["J, espacio o clic","Golpe. Mant\xE9n para cargar; si va alta, remata"],["K o clic derecho","Globo. Hacia la red, dejada"],["L o may\xFAsculas","Poder, cuando est\xE9 lleno"],["Mando","A golpe, B globo, X poder"]],keysT:[["Pulgar izquierdo","Moverte y apuntar"],["Golpe","Mant\xE9n para cargar; si va alta, remata"],["Globo","Por encima; hacia la red, dejada"],["Poder","Cuando est\xE9 lleno"]],rules:"La bola tiene que botar en el campo rival antes de tocar su cristal. Si bota dos veces, punto. Gana quien se lleva dos juegos."},en:{tag:"Wild padel: powers, traps and 24 levels.",cup:"Adventure",quick:"Crazy Mode",how:"Controls",son:"Sound on",soff:"Sound off",other:"Espa\xF1ol",back:"Back",load:"Setting up the court",play:"Play",you:"You",mate:"Partner",foes:"Rivals",cont:"Resume",quit:"Quit",pause:"Paused",again:"Play again",menu:"Menu",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Earthquake","The bounce shakes the floor and stuns rivals."],rana:["Tongue snap","Grabs far balls with the tongue and returns them."],zorro:["Lightning","Runs almost twice as fast, and shots barely bounce."],elefante:["Gale","Blows rivals back against the glass."],pulpo:["Ink","Fills their court with puddles that slow them."],pinguino:["Ice rink","Freezes their floor so they slide."],camaleon:["Invisible ball","The next ball is almost impossible to see."],panda:["Mega ball","The next ball is giant and hard to return."]},st:["Speed","Power","Reach","Control"],palas:{coco:"Coconut",rayo:"Bolt",volcan:"Volcano",sandia:"Watermelon",galaxia:"Galaxy",oro:"Crown"},shape:{r:"round, more control",l:"teardrop, more reach",d:"diamond, more power"},lockP:i=>i===1?"one more win to go":`${i} more wins to go`,newP:i=>`New racket: ${i}`,size:["1 v 1","2 v 2"],lev:["Easy","Normal","Hard","Legend"],place:{playa:"Beach",selva:"Jungle",nieve:"Snow",feria:"Funfair"},locked:"Beat the previous level",lockC:i=>`Beat the ${i} boss`,hit:"Hit",lob:"Lob",power:"Power",win:"Victory!",lose:"Defeat",unlock:i=>`New character: ${i}`,cols:["","Points","Smashes","Powers"],best:"Longest rally",change:"Change",ready:"Done",map:"Map",tabs:["Animal","Racket","Hat","Match"],modes:["Crazy","Classic"],level:i=>`Level ${i}`,nextLv:"Next level",type:{points:"Short match",target:"Balloons",coins:"Coins",rally:"Endurance",solo:"You against two",wheel:"Crazy wheel",boss:"Boss"},goal:{points:i=>`First to ${i} points wins.`,target:(i,t)=>`Pop ${i} balloons with the ball in ${t} seconds.`,coins:(i,t)=>`Collect ${i} coins in ${t} seconds and keep the ball going.`,rally:i=>`Return ${i} balls. They get faster and you have three lives.`,boss:i=>`Take ${i} hearts. A smash or a power takes two.`,wheel:"The rules change every two points.",loco:"The rules change every two points. First to 7 wins.",sets:"Regular padel, two games to win."},mut:{ice:["All ice","The floor is slippery"],moon:["Low gravity","The ball floats"],turbo:["Turbo","The ball flies"],giant:["Giants","Everyone is huge"],mini:["Minis","Everyone is tiny"],bomb:["Bomb ball","Keep it off your side"],fat:["Fat ball","Bigger than you"],coco:["Crazy rain","Stay out of the red circles"],ban:["Bananas","Do not step on them"]},item:{bomb:"Bomb!",big:"Giants!",small:"Shrunk!",ban:"Bananas!",x2:"Double point!",coco:"Rain!"},fire:"Fireball!",combo:i=>`Perfect! x${i}`,wheel:"New rules",bossWin:"Boss beaten!",hats:{gorra:"Cap",fiesta:"Party",flor:"Flowers",chef:"Chef",vikingo:"Viking",mago:"Wizard",gafas:"Shades",corona:"Crown"},noHat:"No hat",buy:i=>`Buy for ${i}`,poor:i=>`You need ${i} more coins`,coins:"Coins",gain:i=>`+${i} coins`,best3:"Three stars: win with hardly a miss",star:"Star!",golden:"Golden point",serve:"Serving",skip:"Tap to skip the replay",replay:"Replay",why:{time:"Out of time!",goal:"Done!",boom:"Boom!",over:"Over the glass!",back:"Back over the net!",double:"Point!",net:"Into the net",out:"Out",glass:"Straight to the glass"},smash:"Smash!",perfect:"Perfect!",game:"Game",match:"Match!",yours:"Yours!",long:i=>`${i}-hit rally`,tip:{move:["Go to the circle on the floor","Go to the circle on the floor"],hit:["Press Hit before it arrives: earlier is stronger","Press J before it arrives: earlier is stronger"],aim:["Aim with the stick as you hit","Aim with the arrows as you hit"],pow:["Power full: press it","Power full: press L"],serve:["Press Hit to serve","Press J to serve"],star:["The star fills your power!","The star fills your power!"]},keys:[["Arrows or W A S D","Move and aim"],["J, space or click","Hit. Hold to charge; high balls become smashes"],["K or right click","Lob. Towards the net, drop shot"],["L or shift","Power, once full"],["Gamepad","A hit, B lob, X power"]],keysT:[["Left thumb","Move and aim"],["Hit","Hold to charge; high balls become smashes"],["Lob","Over them; towards the net, drop shot"],["Power","Once full"]],rules:"The ball must bounce on the rival court before touching their glass. Two bounces and the point is over. Win two games to take the match."},ca:{tag:"P\xE0del salvatge: poders, trampes i 24 nivells.",cup:"Aventura",quick:"Mode Bogeria",how:"Controls",son:"So",soff:"Sense so",other:"English",back:"Enrere",load:"Preparant la pista",play:"Jugar",you:"Tu",mate:"Parella",foes:"Rivals",cont:"Continuar",quit:"Sortir",pause:"Pausa",again:"Una altra",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Terratr\xE8mol","El seu bot sacseja el terra i atordeix els rivals."],rana:["Llengotada","Atrapa la bola de lluny amb la llengua i la torna."],zorro:["Llampec","Corre gaireb\xE9 el doble i els seus cops gaireb\xE9 no boten."],elefante:["Ventada","Bufa i empeny els rivals contra el vidre."],pulpo:["Tinta","Omple el seu camp de bassals que els frenen."],pinguino:["Pista de gel","Els congela el terra i rellisquen."],camaleon:["Bola invisible","La bola seg\xFCent gaireb\xE9 no es veu."],panda:["Bolassa","La bola seg\xFCent \xE9s gegant i costa de tornar."]},st:["Velocitat","For\xE7a","Abast","Control"],palas:{coco:"Coco",rayo:"Llamp",volcan:"Volc\xE0",sandia:"S\xEDndria",galaxia:"Gal\xE0xia",oro:"Corona"},shape:{r:"rodona, m\xE9s control",l:"ll\xE0grima, m\xE9s abast",d:"diamant, m\xE9s for\xE7a"},lockP:i=>i===1?"et falta una vict\xF2ria":`et falten ${i} vict\xF2ries`,newP:i=>`Pala nova: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE0cil","Normal","Dif\xEDcil","Llegenda"],place:{playa:"Platja",selva:"Selva",nieve:"Neu",feria:"Fira"},locked:"Supera el nivell anterior",lockC:i=>`Ven\xE7 el cap de ${i}`,hit:"Cop",lob:"Globus",power:"Poder",win:"Vict\xF2ria!",lose:"Derrota",unlock:i=>`Personatge nou: ${i}`,cols:["","Punts","Rematades","Poders"],best:"Piloteig m\xE9s llarg",change:"Canviar",ready:"Fet",map:"Mapa",tabs:["Animal","Pala","Barret","Partit"],modes:["Bogeria","Cl\xE0ssic"],level:i=>`Nivell ${i}`,nextLv:"Nivell seg\xFCent",type:{points:"Partit curt",target:"Globus",coins:"Monedes",rally:"Resist\xE8ncia",solo:"Tu contra dos",wheel:"Ruleta boja",boss:"Cap"},goal:{points:i=>`Arriba abans a ${i} punts.`,target:(i,t)=>`Rebenta ${i} globus amb la bola en ${t} segons.`,coins:(i,t)=>`Recull ${i} monedes en ${t} segons sense perdre la bola.`,rally:i=>`Torneu ${i} boles. Cada cop van m\xE9s r\xE0pid i teniu tres vides.`,boss:i=>`Treu-li ${i} cors. Una rematada o un poder en treu dos.`,wheel:"Les regles canvien cada dos punts.",loco:"Les regles canvien cada dos punts. Guanya qui arriba a 7.",sets:"P\xE0del normal, a dos jocs."},mut:{ice:["Tot gel","El terra rellisca"],moon:["Poca gravetat","La bola flota"],turbo:["Turbo","La bola va volant"],giant:["Gegants","Tothom enorme"],mini:["Minis","Tothom petit\xF3"],bomb:["Bola bomba","Que no exploti al teu camp"],fat:["Bola grassa","M\xE9s gran que tu"],coco:["Pluja boja","Aparta\u2019t dels cercles vermells"],ban:["Pl\xE0tans","No els trepitgis"]},item:{bomb:"Bomba!",big:"Gegants!",small:"Encongits!",ban:"Pl\xE0tans!",x2:"Val doble!",coco:"Pluja!"},fire:"Bola de foc!",combo:i=>`Perfecte! x${i}`,wheel:"Canvi de regles",bossWin:"Cap ven\xE7ut!",hats:{gorra:"Gorra",fiesta:"Festa",flor:"Flors",chef:"Xef",vikingo:"V\xEDking",mago:"Mag",gafas:"Ulleres",corona:"Corona"},noHat:"Sense barret",buy:i=>`Comprar per ${i}`,poor:i=>`Et falten ${i} monedes`,coins:"Monedes",gain:i=>`+${i} monedes`,best3:"Tres estrelles: guanya gaireb\xE9 sense fallar",star:"Estrella!",golden:"Punt d'or",serve:"Treu",skip:"Toca per saltar la repetici\xF3",replay:"Repetici\xF3",why:{time:"S\u2019ha acabat el temps!",goal:"Aconseguit!",boom:"Bum!",over:"Per sobre!",back:"Se la torna a endur!",double:"Punt!",net:"A la xarxa",out:"Fora",glass:"Directa al vidre"},smash:"Rematada!",perfect:"Perfecte!",game:"Joc",match:"Partit!",yours:"Teva!",long:i=>`Piloteig de ${i} cops`,tip:{move:["Ves al cercle del terra","Ves al cercle del terra"],hit:["Prem Cop abans que arribi: com m\xE9s aviat, m\xE9s fort","Prem J abans que arribi: com m\xE9s aviat, m\xE9s fort"],aim:["Apunta amb la palanca en colpejar","Apunta amb les fletxes en colpejar"],pow:["Poder ple: prem-lo","Poder ple: prem L"],serve:["Prem Cop per treure","Prem J per treure"],star:["L\u2019estrella omple el teu poder!","L\u2019estrella omple el teu poder!"]},keys:[["Fletxes o W A S D","Moure\u2019t i apuntar"],["J, espai o clic","Cop. Mant\xE9n per carregar; si va alta, remata"],["K o clic dret","Globus. Cap a la xarxa, deixada"],["L o maj\xFAscules","Poder, quan estigui ple"],["Comandament","A cop, B globus, X poder"]],keysT:[["Polze esquerre","Moure\u2019t i apuntar"],["Cop","Mant\xE9n per carregar; si va alta, remata"],["Globus","Per sobre; cap a la xarxa, deixada"],["Poder","Quan estigui ple"]],rules:"La bola ha de botar al camp rival abans de tocar el seu vidre. Si bota dues vegades, punt. Guanya qui s\u2019emporta dos jocs."}};var st=i=>document.getElementById(i),{clamp:nn,side:zd}=Ps,Fa=matchMedia("(prefers-reduced-motion: reduce)").matches,us=matchMedia("(pointer: coarse)").matches,Td=jo.map(i=>i.id),vl=["playa","selva","nieve","feria"],kd=["gorila","rana","zorro","panda"],Ha=Aa.map(i=>i.prize),Ad=[...kd,...Ha],Sb=[.08,.36,.64,.95],nt={lang:/^ca/.test(navigator.language||"")?"ca":/^(es|gl|eu)/.test(navigator.language||"")?"es":"en",mute:!1,q:us?1:0,who:"zorro",mate:"panda",size:1,lev:0,place:"playa",open:0,game:0,st:[],coins:0,hats:[],hat:"",tips:{},games:0,wins:0,pala:"coco"};try{Object.assign(nt,JSON.parse(localStorage.getItem("palazoo")||"{}"))}catch{}for(let[i,t]of[["q",4],["size",1],["lev",3],["game",1],["open",4],["coins",1e6]])nt[i]=nn(nt[i]|0,0,t);dl[nt.lang]||(nt.lang="es");vl.includes(nt.place)||(nt.place="playa");(!nt.tips||typeof nt.tips!="object")&&(nt.tips={});nt.wins|=0;nt.st=(Array.isArray(nt.st)?nt.st:[]).slice(0,Ra).map(i=>nn(i|0,0,3));nt.hats=(Array.isArray(nt.hats)?nt.hats:[]).filter(i=>hl.some(t=>t.id===i));nt.hats.includes(nt.hat)||(nt.hat="");var su=i=>nt.wins>=(i.wins||0);su(Is(nt.pala))||(nt.pala="coco");nt.pala=Is(nt.pala).id;var Wi=()=>{try{localStorage.setItem("palazoo",JSON.stringify(nt))}catch{}},hs=i=>kd.includes(i)||Ha.indexOf(i)>-1&&Ha.indexOf(i)<nt.open;hs(nt.who)||(nt.who="zorro");(!hs(nt.mate)||nt.mate===nt.who)&&(nt.mate=kd.find(i=>i!==nt.who));var Rd=/[?&]q=(\d)/.exec(location.search);Rd&&(nt.q=Math.min(4,+Rd[1]));var lt=dl[nt.lang],de=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Ml=i=>Td.indexOf(i)/7*100+"%",hu=i=>{let t=de("i","face");return t.style.setProperty("--x",Ml(i)),t},pe,Ft,Se="load",hi="adv",W=null,bl=[],ig=null,sn=[],kn=0,ru=0,Oa=0,Cd=.3,wn=0,_l=0,We=0,Ti=!1,au=0,Ws=[],be=null,Vs=null,ou=9,Ne=null,Pd=null,K0=0;var Ai=null,Ga=0,Vi=null;var Ar=[],Na=null,xl=null,Id=0,Ld="",bd=0,Ba=0,wb=0,lu=0,un=0,Sr=0,ks=null,Hs=0,Dd={},Cn=null,j0=0,Q0=0,Nd=class{constructor(t,e,n=ad[t],s=""){this.pala=n,this.hat=s,this.sz=1,this.kind=t,this.team=e,this.A=E0(t,tn[e],void 0,n),this.P=new Gh(this.A),s&&H0(this.A,s),pe.scene.add(this.A.root),this.blob=new Gt(new pn(1.5,1.5),Ft.blob),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=1,pe.scene.add(this.blob),this.st=new Ce;for(let r=0;r<3;r++){let a=new Gt(Ft.sg,Ft.sm);a.scale.setScalar(.09),a.position.set(Math.cos(r*2.09)*.42,0,Math.sin(r*2.09)*.42),this.st.add(a)}this.st.visible=!1,pe.scene.add(this.st),this.yaw=e?0:Math.PI,this.dust=0,this.fl=0}draw(t,e){this.P.update(t,e);let n=this.A.mat.userData.u;this.blob.position.set(e.x,.027,e.z),this.blob.scale.setScalar(this.sz),this.blob.visible=!pe.lv.shadow,this.st.visible=e.stun>0,e.stun>0&&(this.st.position.set(e.x,e.y+this.top+.15,e.z),this.st.rotation.y=kn*6),this.fl=Math.max(0,this.fl-t*3.2);let s=e.sup?.32+Math.sin(kn*14)*.16:e.fast>0?.4:0,r=e.want?nn((e.ch||0)/.55,0,1):0;n.fl.value.w=Math.max(this.fl,s,r>=1?.3+Math.sin(kn*26)*.12:r*.16),r>0&&!e.sup&&!(e.fast>0)?n.fl.value.set(1.1,.92,.35,n.fl.value.w):!e.sup&&!(e.fast>0)&&n.fl.value.set(1,1,1,n.fl.value.w),(e.sup||e.fast>0)&&n.fl.value.set(...new It(Ta[this.kind]).toArray(),n.fl.value.w)}get top(){let t=this.A.mesh.geometry;return t.boundingBox||t.computeBoundingBox(),(t.boundingBox.max.y+(this.hat&&this.hat!=="gafas"?.18:0))*Vh*this.sz}kill(){pe.scene.remove(this.A.root,this.blob,this.st),this.A.root.traverse(t=>{t.isSkinnedMesh?(t.skeleton.dispose(),t.material.dispose()):t.isMesh&&(t.parent.userData.shared||t.geometry.dispose(),t.material.dispose())}),this.blob.geometry.dispose()}};function uu(i){let t=sn;sn=i.map(([e,n,s=ad[e],r=""])=>{let a=t.findIndex(l=>l&&l.kind===e&&l.team===n&&l.pala===s&&l.hat===r);if(a<0)return new Nd(e,n,s,r);let o=t[a];return t[a]=null,o.sz=1,o});for(let e of t)e&&e.kill()}function sg(i){pe.court&&pe.court.name===i||pe.setCourt(L0(i,{hi:!us,shadow:pe.lv.shadow||1024,crowd:us?420:800}))}function Ud(i){let t=st("wipe");t.classList.remove("open"),setTimeout(()=>{i(),pe.render(0),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("open")))},Fa?20:430)}var Va=i=>{Se=i,document.body.dataset.mode=i},Rr=()=>{fl(),oe(620,.07,"triangle",.13,880)},rg=i=>`<svg class="st${i?" y":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z"/></svg>`,tg='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff3b5c" d="M12 21C5 15.500 2 12 2 7.800A5.300 5.300 0 0 1 12 5.500a5.300 5.300 0 0 1 10 2.300C22 12 19 15.500 12 21z"/></svg>',Eb='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="9" fill="#fff"/><path d="M12 8v5l3.500 2M9.500 1.800h5" stroke="#ffd02e" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M12 8.300V13l3 1.800" stroke="#1a1b4b" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>',Sd={};function Tb(i){if(Sd[i])return Sd[i];let t=120,e=pe.R,n=new er,s=G0(i),r=new yn(28,1,.1,30),a=new Je(t,t,{samples:4}),o=new Uint8Array(t*t*4),l=e.getClearAlpha(),c=e.getClearColor(new It).clone();n.add(s,new or("#ffffff","#b9c6ee",2.4));let h=new Es("#fff6e0",2.4);h.position.set(3,5,6),n.add(h);let p=new Qn().setFromObject(s),u=p.getCenter(new I),f=p.getSize(new I);r.position.set(u.x,u.y+1.4,u.z+Math.max(f.x,f.y*1.1)*2.35),r.lookAt(u),e.setRenderTarget(a),e.setClearColor(0,0),e.clear(),e.render(n,r),e.readRenderTargetPixels(a,0,0,t,t,o),e.setRenderTarget(null),e.setClearColor(c,l),a.dispose();let d=de("canvas");d.width=d.height=t;let v=d.getContext("2d"),m=v.createImageData(t,t);for(let g=0;g<t*t;g++){let y=((t-1-Math.floor(g/t))*t+g%t)*4,S=o[y+3]||1;for(let _=0;_<3;_++)m.data[g*4+_]=255*Math.min(1,o[y+_]/S)**(1/2.2);m.data[g*4+3]=o[y+3]}return v.putImageData(m,0,0),Sd[i]=d.toDataURL()}var ag=i=>i===0||nt.st[i-1]>0,og=()=>{for(let i=0;i<Ra;i++)if(!nt.st[i])return i;return Ra-1},Ab=()=>nt.st.reduce((i,t)=>i+(t||0),0);function Fd(i){let t=i.mut&&lt.mut[i.mut],e=i.t==="boss"?`${lt.type.boss}: ${lt.names[i.foes[0]]}`:i.wheel?lt.type.wheel:i.solo?lt.type.solo:i.t==="points"&&t?t[0]:lt.type[i.t],n=lt.goal[i.t](i.t==="boss"?i.hp:i.to,i.time);return{t:e,g:n+(i.wheel?" "+lt.goal.wheel:t?` ${t[1]}.`:"")}}function pl(i,t,e,n){st(i).replaceChildren(...t.map(([s,r])=>{let a=de("button","",r);return a.setAttribute("aria-pressed",s===e),a.onclick=()=>{Rr(),n(s),Wi(),wr()},a}))}function za(){lt=dl[nt.lang],document.documentElement.lang=nt.lang,st("tag").textContent=lt.tag,st("hCup").textContent=lt.cup,st("mBack").textContent=lt.back,st("mP").textContent=lt.play,st("hQuick").textContent=lt.quick,st("hHow").textContent=st("oT").textContent=lt.how,st("hSnd").textContent=st("dS").textContent=nt.mute?lt.soff:lt.son,st("hLang").textContent=lt.other,st("pBack").textContent=lt.back,st("dT").textContent=lt.pause,st("dC").textContent=lt.cont,st("oC").textContent=lt.back,st("dQ").textContent=lt.quit,st("oR").textContent=lt.rules,st("bPause").setAttribute("aria-label",lt.pause),st("rep").textContent=lt.replay,st("skip").textContent=lt.skip;for(let[t,e]of[["bH",lt.hit],["bL",lt.lob],["bP",lt.power]])st(t).querySelector("b").textContent=e;let i=(us?lt.keysT:lt.keys).flatMap(([t,e])=>[de("dt","",t),de("dd","",e)]);st("k1").replaceChildren(...i),st("k2").replaceChildren(...i.map(t=>t.cloneNode(!0)))}function wr(){let i=nt.who,t=tl(i);st("faces").replaceChildren(...Ad.map(u=>{let f=de("button",hs(u)?"":"lk");return f.style.setProperty("--x",Ml(u)),f.setAttribute("aria-label",lt.names[u]+(hs(u)?"":". "+lt.lockC(lt.place[vl[Ha.indexOf(u)]]))),f.setAttribute("aria-pressed",u===(Na||i)),f.onclick=()=>{Rr(),Na=u,hs(u)&&(nt.who=u,nt.mate===u&&(nt.mate=Ad.find(d=>d!==u&&hs(d))),Wi()),wr(),sn[0]&&(sn[0].P.sqv+=3,sn[0].joy=1.1)},f}));let e=Na||i,n=tl(e),s=hs(e);st("wN").textContent=lt.names[e],st("wP").textContent=lt.pow[e][0],st("wD").textContent=s?lt.pow[e][1]:lt.lockC(lt.place[vl[Ha.indexOf(e)]]),st("stats").replaceChildren(...lt.st.map((u,f)=>{let d=de("div"),v=de("dd"),m=["","power","reach","control"][f]===Is(nt.pala).up?1:0;for(let g=0;g<6;g++)v.append(de("i",g<n.st[f]?"y":g<n.st[f]+m?"y p":""));return v.setAttribute("aria-label",n.st[f]+m+"/6"),d.append(de("dt","",u),v),d}));let r=hi==="adv",a=lt.tabs.slice(0,r?3:4);Sr>=a.length&&(Sr=0),pl("tabs",a.map((u,f)=>[f,u]),Sr,u=>{Sr=u,Na=xl=ks=null}),["tA","tP","tH","tG"].forEach((u,f)=>{st(u).hidden=f!==Sr}),st("pCo").textContent=nt.coins,pl("sGame",lt.modes.map((u,f)=>[f,u]),nt.game,u=>{nt.game=u}),st("gameT").textContent=nt.game?lt.goal.sets:lt.goal.loco,pl("sSize",lt.size.map((u,f)=>[f,u]),nt.size,u=>{nt.size=u}),pl("sLev",lt.lev.map((u,f)=>[f,u]),nt.lev,u=>{nt.lev=u}),pl("sPlace",vl.map(u=>[u,lt.place[u]]),nt.place,u=>{nt.place=u});let o=ks===null?nt.hat:ks,l=hl.find(u=>u.id===o),c=!l||nt.hats.includes(o);if(Sr===2){st("hatsB").replaceChildren(...hl.map(f=>{let d=de("button",nt.hats.includes(f.id)?"":"no"),v=de("img"),m=nt.hats.includes(f.id);return v.src=Tb(f.id),v.alt="",d.append(v,de("span",m?"":"coin",m?lt.hats[f.id]:f.cost)),d.setAttribute("aria-label",lt.hats[f.id]+(m?"":`, ${f.cost}`)),d.setAttribute("aria-pressed",f.id===o),d.onclick=()=>{Rr(),m?(nt.hat=nt.hat===f.id&&ks===null?"":f.id,ks=null,Wi()):ks=f.id,wr(),sn[0]&&(sn[0].P.sqv+=3,sn[0].joy=1.1)},d})),st("hatT").querySelector("span").textContent=l?lt.hats[o]:lt.noHat;let u=st("hatT").querySelector("button");if(u.hidden=c,!c){let f=nt.coins>=l.cost;u.disabled=!f,u.textContent=f?lt.buy(l.cost):lt.poor(l.cost-nt.coins),u.onclick=()=>{nt.coins<l.cost||(nt.coins-=l.cost,nt.hats.push(o),nt.hat=o,ks=null,Wi(),zs([784,988,1175,1568],.08),wr(),sn[0]&&(sn[0].joy=1.6))}}}let h=r||nt.size===1;st("mate").hidden=!h,st("mate").querySelector(".face").style.setProperty("--x",Ml(nt.mate)),st("mate").querySelector("span").textContent=`${lt.mate}: ${lt.names[nt.mate]}`,st("pGo").textContent=r?lt.ready:lt.play,st("pGo").disabled=!s,st("pGo").style.opacity=s?1:.45,Se==="pick"&&uu([[e,0,xl||nt.pala,o]]);let p=Is(xl||nt.pala);st("palas").replaceChildren(...mr.map(u=>{let f=de("button",su(u)?"":"lk"),d=de("img");return d.src=hd(u.id),d.alt="",f.append(d),f.setAttribute("aria-label",lt.palas[u.id]+", "+lt.shape[u.f]),f.setAttribute("aria-pressed",u===p),f.onclick=()=>{Rr(),xl=u.id,su(u)&&(nt.pala=u.id,Wi()),wr()},f})),st("palaT").textContent=su(p)?`${lt.palas[p.id]}: ${lt.shape[p.f]}`:`${lt.palas[p.id]}: ${lt.lockP(p.wins-nt.wins)}`}function Er(){Va("home"),W=null,be=null,Ti=!1,Vi=null,Ft.hide(),Pa(),za(),st("hud").classList.remove("re"),st("ink").classList.remove("on"),uu(["zorro","gorila","rana","panda"].map((t,e)=>t===nt.who?[t,e%2,nt.pala,nt.hat]:[t,e%2])),Ai=null,pe.court.near(0),pe.court.led("PALAZOO"),cs("menu")}function Od(i){hi=i,Na=xl=ks=null,Sr=i==="quick"&&nt.games?3:0,Va("pick"),Ft.hide(),wr(),Ai=null,cs("menu")}function Ua(i){hi="adv",W=null,be=null,Ti=!1,Vi=null,Cn=null,Ft.hide(),Pa(),za(),st("hud").classList.remove("re"),st("ink").classList.remove("on"),i||(un=og()),Va("map"),cs("menu"),lg(!0)}var Rb={playa:"linear-gradient(#18b6f2,#ffd98a)",selva:"linear-gradient(#1d9a52,#8fd14f)",nieve:"linear-gradient(#5aa9f5,#e6f4ff)",feria:"linear-gradient(#3b1f9e,#c0379a)"};function lg(i){let t=og();st("mCo").textContent=nt.coins,st("mS").textContent=`${Ab()}/${Ra*3}`,st("worlds").replaceChildren(...Aa.map((s,r)=>{let a=de("div","w"),o=de("div"),l=de("h3","",lt.place[s.place]);return a.style.setProperty("--g",Rb[s.place]),s.lv.forEach((c,h)=>{let p=r*os+h,u=de("button",(nt.st[p]?"ok":"")+(p===t&&!nt.st[p]?" nx":"")),f=de("small");u.disabled=!ag(p),c.t==="boss"?u.append(hu(c.foes[0])):u.append(de("span","",p+1)),f.innerHTML=[1,2,3].map(d=>rg(nt.st[p]>=d)).join(""),u.append(f),u.setAttribute("aria-label",`${lt.level(p+1)}. ${Fd(c).t}`),u.setAttribute("aria-pressed",p===un),u.onclick=()=>{Rr(),un=p,lg()},o.append(u)}),a.append(l,o),a}));let e=vd(un),n=Fd(e);if(st("mT").textContent=`${un+1}. ${n.t}`,st("mG").textContent=n.g,st("mC").querySelector(".face").style.setProperty("--x",Ml(nt.who)),st("mC").querySelector("span").textContent=lt.change,i){let s=st("worlds").querySelector("[aria-pressed=true]");s&&s.scrollIntoView({block:"center"})}}function ka(){let i=hi==="adv",t=i?vd(un):null,e=!i&&nt.game===0,n=i?t.place:nt.place,s=i?t.sk*.8**Math.min(5,Math.max(0,(Dd[un]|0)-1)):Sb[nt.lev],r;if(i)r=F0(t,nt.who,nt.mate,Td);else{let h=nt.size===1?2:1,p=[nt.who,...h===2?[nt.mate]:[],...Td.filter(u=>u!==nt.who&&u!==nt.mate).sort(()=>Math.random()-.5).slice(0,h)];r=e?O0(p):{cast:p}}let a=r.cast,o=r.home||a.length/2,l=a.slice(o),c=o===1&&l.length===1;Hs=0,Cn=null,st("cnt").className="",st("cnt").textContent="",Pa(),document.activeElement&&document.activeElement.blur(),Ud(()=>{sg(n),Ft.hide(),W=new Qo({...r,mod:Is(nt.pala).up}),W.men.forEach(p=>{p.team&&(p.speed*=.84+.16*Math.min(1,s*1.4))});{let p=W.men[0],u=1-Math.min(1,s*1.25);p.speed*=1+u*(o===1?.2:.08),p.reach+=u*(o===1?.3:.12),c&&(W.men[1].speed*=1-u*.16)}bl=W.men.map(p=>p.id?new va(p.id,p.team?s:Math.min(1,Math.max(i?.42:0,s+.16))):null),ig=new va(0,.72),uu(W.men.map(p=>p.id?[p.kind,p.team,void 0,p.boss?"corona":""]:[p.kind,0,nt.pala,nt.hat])),Ar=W.men.map(()=>0),W.sk=s,Va("vs"),Ga=0;let h=(p,u)=>st(p).replaceChildren(...u.map(f=>{let d=de("div");return d.append(hu(f),de("span","",lt.names[f])),d}));h("vA",a.slice(0,o)),h("vB",l),st("vB").classList.toggle("bs",W.rule.type==="boss");{let p=i?Fd(t):{t:e?lt.quick:lt.modes[1],g:e?lt.goal.loco:lt.goal.sets};st("vR").textContent=i?`${lt.place[n]}. ${lt.level(un+1)}`:`${lt.place[n]}. ${lt.lev[nt.lev]}`,st("vT").textContent=p.t,st("vG").textContent=p.g}ru=0,Oa=0,Ws=[],be=null,Vs=null,ou=9,Ne=Pd=null,Ai=null,Vi=null,We=0,Ld="",Cb(),cs("play",{playa:0,selva:-3,nieve:2,feria:-5}[n]),pe.court.near(.3),st("say").className="",st("tip").hidden=!0})}function Cb(){let i=W.rule.type,t=W.many,e=[0,1].map(s=>{let r=de("div");if(r.style.setProperty("--c",tn[s]),t&&s){let a=de("span","ck");a.innerHTML=Eb,r.append(a)}else for(let a of W.men.filter(o=>o.team===s)){let o=de("span","en");o.append(hu(a.kind)),o.id="en"+a.id,r.append(o)}return i==="sets"&&r.append(de("b","","0")),r.append(de("u",i==="sets"||i==="points"?"":"w","")),(i==="sets"||i==="points")&&r.append(de("span","sv")),r}),n=de("div","","");n.id="mut",n.hidden=!0,st("sc").replaceChildren(...e,n),st("bP").querySelector("b").textContent=lt.power,Tr.k=""}var eg=i=>i>4?tg+" "+i:tg.repeat(Math.max(0,i))||"0";function Tr(){let i=W.rule.type,t=W.men[W.serverId].team,e=Math.ceil(W.clock),n=[W.games,W.pts,t,W.phase==="serve",W.hp,W.count,e,W.mut,W.x2].join();if(n!==Tr.k){Tr.k=n,[0,1].forEach(a=>{let o=st("sc").children[a],l=o.querySelector("u"),c=o.querySelector(".sv");i==="sets"&&(o.querySelector("b").textContent=W.games[a]),c&&(c.className=t===a?"sv s":"sv"),i==="sets"||i==="points"?l.textContent=W.label(a):i==="boss"?l.innerHTML=eg(W.hp[a]):a?i==="rally"?l.innerHTML=eg(W.hp[0]):(l.textContent=e,o.classList.toggle("low",e<=10)):l.textContent=`${Math.min(W.count,W.goal)}/${W.goal}`});let s=[W.mut&&lt.mut[W.mut][0],W.x2>1&&"x2"].filter(Boolean).join(" + "),r=st("mut");r.textContent=s,r.hidden=!s||!!Cn}W.many&&e!==Q0&&(Q0=e,e<=10&&e>0&&oe(e<=3?1175:880,.07,"square",.06));for(let s of W.men){let r=st("en"+s.id),a=Math.round(s.energy);r&&r.v!==a&&(r.v=a,r.style.setProperty("--e",a),r.classList.toggle("full",a>=100),s.id||(st("bP").style.setProperty("--e",a),st("bP").classList.toggle("full",a>=100)))}}function Gs(i,t="",e=1.2,n="#fff"){let s=st("say");st("sB").textContent=i,st("sS").textContent=t,st("sS").hidden=!t,s.style.setProperty("--c",n),s.className="",s.offsetWidth,s.className="on",au=e}var eu=new I;function br(i,t,e){if(eu.set(...t).project(pe.cam),eu.z>1)return;let n=de("span","fly",i),s=nn((eu.x*.5+.5)*pe.W,80,pe.W-80),r=(.5-eu.y*.5)*pe.H;n.style.color=e,n.style.transform=`translate(calc(${s}px - 50%),${r}px)`,st("flys").append(n),setTimeout(()=>n.remove(),1e3)}function Bd(i){let t=st("cut");t.className="",t.offsetWidth,t.style.setProperty("--c",tn[i.team]),t.querySelector(".face").style.setProperty("--x",Ml(i.kind)),t.querySelector("span").textContent=`\xA1${lt.pow[i.kind][0]}!`.replace("\xA1",nt.lang==="es"?"\xA1":""),t.className=i.id?"on min":"on",clearTimeout(Bd.t),Bd.t=setTimeout(()=>{t.className=""},i.id?1250:950)}function cg(){let i=W.win===0,t=hi==="adv",e=W.rule.type,n=e==="boss",s=t&&i&&n,r=Math.floor(un/os),a=t?W.stars:0,o=[],l=Hs+(i?15:5);if(nt.games++,t&&(Dd[un]=i?0:(Dd[un]|0)+1),t&&i){let d=nt.st[un]||0;l+=Math.max(0,a-d)*15;for(let v=0;v<=un;v++)nt.st[v]=nt.st[v]||0;nt.st[un]=Math.max(d,a),n&&(l+=d?0:60,r>=nt.open&&(nt.open=r+1,o.push(lt.unlock(lt.names[Ha[r]]))))}if(i){nt.wins++;let d=mr.find(v=>v.wins===nt.wins);d&&(o.push(lt.newP(lt.palas[d.id])),nt.pala=d.id)}nt.coins+=l,t&&i&&!o.length&&a<3&&o.push(lt.best3),Wi(),Vi={win:i,last:s,t:0},Va("end"),st("eT").textContent=s?lt.bossWin:i?lt.win:lt.lose,st("eT").style.color=i?"#ffd02e":"#fff",st("eS").textContent=e==="sets"?`${W.games[0]} \u2013 ${W.games[1]}`:e==="points"?`${W.pts[0]} \u2013 ${W.pts[1]}`:n?"":`${Math.min(W.count,W.goal)}/${W.goal}`,st("eS").hidden=n,st("eK").hidden=!t||!i,st("eK").innerHTML=[1,2,3].map(d=>rg(a>=d)).join(""),[...st("eK").children].forEach((d,v)=>{d.style.animationDelay=.35+v*.28+"s",v<a&&oe(784*[1,1.26,1.5][v],.25,"triangle",.16,0,.4+v*.28)}),st("eM2").textContent=lt.gain(l),st("eI").textContent=o.join(". "),st("eI").hidden=!o.length;let c=st("eB");c.hidden=t,c.replaceChildren();let h=de("tr");lt.cols.forEach(d=>h.append(de("th","",d))),c.append(h);for(let d of W.men){let v=de("tr"),m=de("td");v.style.setProperty("--c",tn[d.team]),m.append(hu(d.kind),de("span","",d.id?lt.names[d.kind]:lt.you)),v.append(m,...[d.stats.win,d.stats.smash,d.stats.pow].map(g=>de("td","",g))),c.append(v)}st("eL").textContent=`${lt.best}: ${W.longest}`;{let d=mr.find(m=>m.wins>nt.wins),v=d?Math.max(0,...mr.filter(m=>(m.wins||0)<=nt.wins).map(m=>m.wins||0)):0;st("eP").hidden=!d,d&&(st("eP").querySelector("img").src=hd(d.id),st("eP").querySelector("span").textContent=`${lt.palas[d.id]}: ${lt.lockP(d.wins-nt.wins)}`,st("eP").querySelector("i").style.width=Math.max(6,(nt.wins-v)/(d.wins-v)*100)+"%")}st("eM").textContent=t?lt.map:lt.menu;let p=t&&i&&un<Ra-1;st("eG").textContent=p?lt.nextLv:lt.again,st("eG").onclick=()=>{Rr(),p&&un++,ka()};let u=i?0:1,f=W.men.filter(d=>d.team===u).map(d=>d.id?[d.kind,u,void 0,d.boss?"corona":""]:[d.kind,u,nt.pala,nt.hat]);uu(f),Ft.hide(),Ft.cup.visible=s,pe.court.near(0),cs(null),Mr.rush=1,Cn=null,zs(i?[523,659,784,1047,0,784,1047]:[440,415,392,330],i?.13:.22),i&&Ft.conf.burst([0,4,3],[...tn,"#ffffff","#22a7ff"],260,13),setTimeout(()=>{Se==="end"&&cs("menu")},2600),Ai=null,We=i?2:.5,st("ink").classList.remove("on"),st("say").className="",st("tip").hidden=!0}function Pb(){let i=W.events.some(t=>t.type==="mut");for(let t of W.events){let e=t.id>=0?W.men[t.id]:null,n=e&&sn[e.id],s=t.p,r=t.id===0;if(t.type==="hit"){let a=/smash|kick/.test(t.kind),o=e.team?.75:1;if(yd(nn(t.v/26,0,1),o),a?(ze(.25,.25,500,"bandpass",120),We=Math.max(We,.8),Ba=1,Fa||(Oa=.1,Cd=.12,wn=Math.max(wn,.32)),Ft.stars(s,16,tn[e.team],7),br(lt.smash,[e.x,2.5+e.y,e.z],tn[e.team])):Ft.stars(s,t.perfect?10:4,tn[e.team],4),t.kind==="dive"&&Ft.puff([e.x,0,e.z],9,{v:3}),t.perfect&&r&&Hs++,t.perfect&&r&&!a&&t.pow!=="fuego"&&(br(e.combo>1?lt.combo(e.combo):lt.perfect,[e.x,2.5,e.z],"#ffd02e"),oe(1320,.12,"triangle",.12),oe(1760,.18,"triangle",.1,0,.06)),t.pow&&(n.fl=1,Ft.shock.fire(s,Ta[t.pow],!1),ze(.4,.3,300,"lowpass",80)),e.team===0&&e.id&&(nt.tips.m=1),r&&(t.kind==="serve"?nt.tips.serve=1:nt.tips.hit=(nt.tips.hit|0)+1),W.rally>=5){let l=st("cnt");l.textContent=W.rally,l.style.color=W.rally>=16?"#ff6a9c":W.rally>=10?"#ffd02e":"#fff",l.className="",l.offsetWidth,l.className="on",oe(440*2**(Math.min(W.rally,24)/12),.07,"sine",.045)}if((W.rally===12||W.rally===20)&&(We=Math.max(We,1.1)),r&&(lu=0,navigator.vibrate&&us))try{navigator.vibrate(a?30:t.perfect?18:8)}catch{}}else if(t.type==="power")Bd(e),Ar[e.id]=.8,Fa||(Oa=r?.85:.22,Cd=r?.05:.25),r&&(nt.tips.pow=1),We=Math.max(We,1),oe(180,.5,"sawtooth",.09,880),oe(270,.5,"square",.04,1320),Ft.shock.fire([e.x,1,e.z],Ta[e.kind],!1),e.kind==="elefante"&&(ze(2.6,.4,500,"bandpass",900),oe(330,.5,"sawtooth",.1,620,.2)),e.kind==="pinguino"&&[1568,2093,2637].forEach((a,o)=>oe(a,.4,"sine",.07,0,.2+o*.07)),e.kind==="pulpo"&&(ze(.4,.4,260,"lowpass",90,.2),e.team&&(st("ink").classList.add("on"),setTimeout(()=>st("ink").classList.remove("on"),1500)));else if(t.type==="mut")i&&Se==="play"&&(Cn={t:.85,n:0,i:0},st("mut").hidden=!0,Gs(lt.mut[t.k][0],lt.wheel,9));else if(t.type==="fire")br(lt.fire,[e.x,2.7,e.z],"#ff8a1f"),Ft.shock.fire([e.x,1.2,e.z],"#ff6a1f",!1),ze(.5,.35,700,"bandpass",150),oe(220,.4,"sawtooth",.1,900),We=Math.max(We,1.2),Ba=1,Hs+=2;else if(t.type==="item"){let a=jh[t.k];Ft.stars(s,26,a,8),zs(t.k==="bomb"?[392,330,392,330]:t.k==="small"?[784,659,523,392]:[523,659,784,1047],.06,"triangle",.15),br(lt.item[t.k],[s[0],s[1]+.4,0],tn[t.team]),We=Math.max(We,1),r&&Hs++,t.k==="big"&&oe(120,.6,"sawtooth",.12,320),t.k==="small"&&oe(900,.5,"sine",.14,260)}else if(t.type==="back")ze(.1,.08,900);else if(t.type==="atk")n.fl=1,n.P.sqv+=3,Ar[e.id]=.6,wn=Math.max(wn,.5),oe(95,.7,"sawtooth",.22,50),ze(.5,.25,200,"lowpass",70);else if(t.type==="boom"){if(Ft.boom(s),wn=Math.max(wn,1.2),_l=Math.max(_l,.5),oe(80,.9,"sine",.8,26),ze(.9,.7,400,"lowpass",50),We=1.6,navigator.vibrate&&us)try{navigator.vibrate(90)}catch{}}else if(t.type==="coco")oe(140,.16,"sine",.3,55),ze(.1,.2,400),Ft.puff(s,10,{v:3.4,s:.5}),wn=Math.max(wn,.22);else if(t.type==="bonk"){if(oe(260,.2,"square",.1,120),Ft.stars([e.x,2,e.z],8,"#ffd21f",4),r&&navigator.vibrate&&us)try{navigator.vibrate(40)}catch{}}else if(t.type==="slip")oe(1100,.35,"sine",.16,300),ze(.2,.12,700),Ft.puff([e.x,0,e.z],8,{v:3});else if(t.type==="coin")oe(988,.08,"square",.06),oe(1319,.22,"square",.06,0,.07),Ft.stars(s,10,"#ffd21f",4),br(`${W.count}/${W.goal}`,s,"#ffd02e"),Hs++;else if(t.type==="popped")ze(.08,.5,1500,"bandpass",500),oe(520,.1,"square",.08,1200),Ft.pop(s,["#ff3b7d","#22a7ff","#ffd02e","#23c98a","#ff8a1f"][t.c]),br(`${W.count}/${W.goal}`,s,"#fff"),We=Math.max(We,.8);else if(t.type==="starOn")[1175,1568,1976].forEach((a,o)=>oe(a,.16,"sine",.06,0,o*.06)),nt.tips.star||(Id=4);else if(t.type==="star")r&&Hs++,Ft.stars(s,26,"#ffd21f",8),zs([1047,1319,1568,2093],.06,"triangle",.15),br(lt.star,[s[0],s[1]+.4,0],tn[t.team]),We=Math.max(We,.9),r&&(nt.tips.star=1);else if(t.type==="ready")r&&(zs([784,988,1319],.07),n.fl=.55);else if(t.type==="tongue")Ft.tongue([e.x,e.y+1.6,e.z-.35*zd(e.team)],s),oe(300,.2,"sine",.25,1500),ze(.12,.2,1400);else if(t.type==="quake")wn=Math.max(wn,1),Ft.shock.fire([s[0],.1,s[2]],"#ff6a1f",!1),Ft.puff(s,26,{v:6,up:3,s:.7,a:.8}),Ft.stars(s,14,"#ff6a1f",7),oe(70,.7,"sine",.7,28),ze(.7,.5,160,"lowpass",50),We=1.3;else if(t.type==="jump")ze(.12,.07,700,"bandpass",1500);else if(t.type==="land")Ft.puff([e.x,0,e.z],6,{v:2});else if(t.type==="dive")ze(.25,.14,500,"bandpass",220),Ft.puff([e.x,0,e.z],6);else if(t.type==="bounce"){let a=nn(t.v/9,.15,1);oe(190,.09,"sine",.3*a,80),ze(.035,.13*a,850),Ft.puff(s,4,{v:1.2,s:.28}),W.ball.big&&(wn=Math.max(wn,.35),oe(80,.3,"sine",.5,40),Ft.puff(s,12,{v:4,s:.6}))}else if(t.type==="wall")J0(nn(t.v/16,.2,1)),pe.court.glassHit(s),Ft.stars(s,4,"#ffffff",2.5);else if(t.type==="net")ze(.16,.2,380),Ft.puff(s,4,{v:1});else if(t.type==="cord")oe(240,.14,"triangle",.2,160),ze(.08,.15,700);else if(t.type==="over")ze(.5,.15,900,"bandpass",300);else if(t.type==="point"){st("cnt").className="";let a=t.team===0,o=tn[t.team],l=W.rule.type==="boss",c=t.id<0?lt.why[t.why]:t.end?l&&a?lt.bossWin:lt.match:t.game?lt.game:t.why==="double"&&a&&t.by===0?lt.yours:lt.why[t.why];if(l&&a){let u=sn[W.men.findIndex(f=>f.boss)];u.fl=1.4,u.P.sqv-=3,wn=Math.max(wn,.6)}a&&t.id===0&&(Hs+=2),Gs(c,l&&!t.end?`${a?lt.names[W.men.find(u=>u.boss).kind]:lt.you} -${t.val}`:t.val>1&&!t.end?lt.item.x2:t.rally>=12?lt.long(t.rally):"",W.many?.9:1.5,o),We=Math.max(We,a?1.6:.8,t.rally/12),pe.court.led(a?"\xA1PALAZO!":"PALAZOO",o,[a?"#1a1b4b":"#ffffff"]),zs(a?t.game?[523,659,784,1047]:[659,784,1047]:[392,330],.09,"triangle",.14),a&&Ft.conf.burst([0,3.4,-1],[...tn,"#ffffff"],t.game?160:60,9);let h=W.men[W.lastId];h&&h.team===t.team&&(t.why==="over"||t.why==="back"||/smash|kick|super|dive/.test((h.swing||{}).kind)||t.rally>=14)&&(t.end||W.rule.type==="sets"&&ou>=2)&&!Fa&&Ws.length>60?(Vs={at:Ws.length-1,team:t.team,id:h.id,hit:Math.round((W.t-W.hitAt)*60),wait:.75},ou=0):ou++}else if(t.type==="setup"){Ws=[],pe.court.led("PALAZOO"),Ne=null;let a=W.men[W.serverId],o=`${lt.serve}: ${a.id?lt.names[a.kind]:lt.you}`,l=W.rule.type;i||!/sets|points/.test(l)||(l==="points"?W.played&&Gs(`${W.pts[0]} \u2013 ${W.pts[1]}`,o,.9):W.golden?Gs(lt.golden,o,1.4,"#ffd02e"):W.pts[0]+W.pts[1]?Gs(`${W.label(0)} \u2013 ${W.label(1)}`,o,1):Gs(`${lt.game} ${W.games[0]} \u2013 ${W.games[1]}`,o,1.2))}else t.type==="end"&&cg()}W.events.length=0}function Ib(i,t){let e=W.men[0];if(W.path!==Pd&&(Pd=W.path,Ne=null),W.phase==="play"&&W.last===1&&W.path){let l=W.t-W.hitAt-W.pathT;if(l>.1&&(!Ne||l>Ne.t+.05||!Ne.mine&&l>(Ne.next||0))){let c=W.men.find(h=>h.team===0&&h.id);Ne=ig.choose(W,e,c)||{mine:!1,t:l+.2,next:l+.15}}}else Ne=null;if(i.ax=i.mx,i.az=i.mz,W.size===1&&W.sk<.7&&W.phase==="play"&&W.last===0&&!i.mx&&!i.mz){let l=-e.x,c=7.4-e.z,h=Math.hypot(l,c);return h>.5&&(i.mx=l/h*.75,i.mz=c/h*.75),i}if(!Ne||!Ne.mine||e.stun>0)return i;let n=Ne.x-e.x,s=Ne.z-e.z,r=Math.hypot(n,s),a=Math.hypot(i.mx,i.mz),o=W.sk<.4?.62:W.sk<.7?.45:.3;if(a>.3&&r>.15)(n*i.mx+s*i.mz)/r/a>.35&&(i.mx+=(n/r*a-i.mx)*o,i.mz+=(s/r*a-i.mz)*o);else if(a<=.3&&r>.12&&r<(W.sk<.4?3:1.4)){let l=Math.min(1,r/.5)*(W.sk<.4?.85:.6);i.mx=n/r*l,i.mz=s/r*l}if(e.want&&r<1.3&&r>.1){let l=Math.min(1,r/.4);i.mx=n/r*l,i.mz=s/r*l}return i}function Lb(i){let t=W.men[0],e=W.phase==="play"&&!i,n=Ft.u,s=e&&Ne&&Ne.mine,r=W.t-W.hitAt-W.pathT;n.a.value+=((s?1:0)-n.a.value)*.3,Ft.spot.visible=n.a.value>.02,s&&(Ft.spot.position.x=Ne.x,Ft.spot.position.z=Ne.z,n.k.value=nn((Ne.t-r)/1.1,0,1),n.st.value=Ne.smash?1:0,n.c.value.set(Ne.smash?"#ff3b7d":"#ffd02e"));let a=e&&W.path&&W.path.land&&W.bounces===0&&!W.ball.hid&&W.path.land.t>r;Ft.land.visible=!!a,a&&(Ft.land.position.x=W.path.land.p[0],Ft.land.position.z=W.path.land.p[2],Ft.lu.a.value=.85,Ft.lu.c.value.set(W.last?"#ff3b7d":"#ffffff"));let o=!i&&t.want&&(W.phase==="play"||W.phase==="serve"&&W.serverId===0);if(Ft.aim.visible=!!o,o){let l=nn(t.charge/.55,0,1),c=W.phase==="serve",h=Math.sign(W.boxX);Ft.aim.position.x=c?h*nn(3+t.ax*h*2.1,.8,5.2):(t.ax||0)*6.6*.85,Ft.aim.position.z=c?-(5.6+l*1.5):t.want==="lob"?t.az<-.45?-2.3:-10.6:-(9.2+l*1.6),Ft.au.a.value=.9,Ft.au.c.value.set(l>=1?"#ffd02e":"#ffffff"),Ft.aim.scale.setScalar(.95-l*.3)}Ft.arrow.visible=!i&&W.phase!=="end",Ft.arrow.position.set(t.x,t.y+sn[0].top+.42+Math.sin(kn*5)*.07,t.z)}function Db(i){let t=W.men[0],e=nt.tips,n="";W.phase==="serve"&&W.serverId===0&&!e.serve&&W.phaseT>.4?n="serve":W.phase==="play"&&Ne&&Ne.mine&&(e.hit|0)<6?n=Math.hypot(Ne.x-t.x,Ne.z-t.z)>1.2?"move":"hit":W.phase==="play"&&t.energy>=100&&!e.pow?n="pow":W.star&&Id>0?(Id-=i,n="star"):W.phase==="play"&&(e.hit|0)>=6&&(e.hit|0)<10&&Ne&&Ne.mine&&(n="aim"),bd-=i,n!==Ld&&(n||bd<0)&&(Ld=n,bd=.9,st("tip").hidden=!n,n&&(st("tip").textContent=lt.tip[n][us?0:1]))}var ng=()=>({q:{p:W.ball.p.slice(),v:W.ball.v.slice(),big:W.ball.big,hid:W.ball.hid,pow:W.ball.pow,team:W.ball.team,held:W.ball.held,out:W.ball.out},m:W.men.map((i,t)=>({x:i.x,y:i.y,z:i.z,vx:i.vx,vz:i.vz,want:i.want,ch:i.charge,hitT:i.hitT,swing:i.swing,dive:i.dive,stun:i.stun,mood:W.phase==="point"?i.mood:0,sup:i.sup,fast:i.fast,cast:Ar[t],sz:i.sz,slip:i.slip})),haz:W.haz.length?W.haz.map(i=>({...i})):[],coins:W.coins.map(i=>({...i})),tgts:W.tgts.map(i=>({...i})),fuse:W.fuse,heat:W.phase==="play"?W.heat:0,mut:W.mut,fx:W.fx.length?W.fx.map(i=>({...i})):[],star:W.star&&{...W.star}}),Nb=(i,t,e)=>{let n=(r,a)=>r+(a-r)*e,s=Math.hypot(i.q.p[0]-t.q.p[0],i.q.p[2]-t.q.p[2])<2;return{...i,q:{...i.q,p:s?i.q.p.map((r,a)=>n(r,t.q.p[a])):i.q.p},m:i.m.map((r,a)=>{let o=t.m[a];return{...r,x:n(r.x,o.x),y:n(r.y,o.y),z:n(r.z,o.z),hitT:o.hitT>r.hitT?n(r.hitT,o.hitT):r.hitT}})}};function Ub(){let i=Vs;Vs=null;let t=Ws.slice(),e=Math.max(0,i.at-i.hit);be={fr:t,t:Math.max(0,e-62),hit:e,end:Math.min(t.length-1,i.at+34),id:i.id,team:i.team,ang:Math.random()<.5?1:-1},st("hud").classList.add("re"),st("rep").hidden=st("skip").hidden=!1,st("say").className="",Ft.trail.clear(),cs(null),ze(.4,.2,1200,"bandpass",300),Ai=null}function hg(){be&&(be=null,st("hud").classList.remove("re"),st("rep").hidden=st("skip").hidden=!0,Ft.trail.clear(),Ai=null,cs("play",{playa:0,selva:-3,nieve:2,feria:-5}[pe.court.name]))}var ml=new I,gl=new I,Gi={p:new I,t:new I,f:40};function Fb(i,t){let{cam:e,W:n,H:s}=pe,r=n/s,a=nn((1.2-r)/.7,0,1),o=40,l=0,c=0,h=5,p=(d,v,m,g)=>{let y={x:0,y:0,w:n,h:s};if(Se==="pick"){let M=st("card").getBoundingClientRect();y=M.width<n-4?{x:0,y:0,w:n-M.width,h:s}:{x:0,y:0,w:n,h:s-M.height}}if(Se==="home"&&(y=r>1?{x:n*.4,y:0,w:n*.6,h:s}:{x:0,y:s*.2,w:n,h:s*.47}),Se==="end"){let M=st("eC").getBoundingClientRect();y=r>1?{x:0,y:s*.1,w:M.left,h:s*.9}:{x:0,y:s*.08,w:n,h:M.top-s*.08}}o=30;let S=Math.tan(o*Math.PI/360),_=Math.max(v/(2*S)*(s/y.h),m/(2*S)*(s/y.w));l=n/2-(y.x+y.w/2),c=s/2-(y.y+y.h/2);let T=Math.sin(kn*.25)*.16;ml.set(Math.sin(T)*_,g+_*.07,d+Math.cos(T)*_),gl.set(0,g,d)};if(Se==="home")p(3.5,3.7,6.5,1.25);else if(Se==="pick")p(3.5,3,2.7,1.24);else if(Se==="end")p(3.5,3.7,Vi.last?5.2:4,1.25);else if(Se==="vs"){let d=Math.min(1,Ga/2.6),v=d*d*(3-2*d);ml.set(Math.sin(1.1-v*1.1)*15,5+v*5,Math.cos(1.1-v*1.1)*21),gl.set(0,1,0),o=42,h=60}else if(be){let d=t.m[be.id],v=t.q.p,m=be.ang,g=zd(be.team);ml.set(nn(d.x+m*4.6,-5.9,5.9),1.5+nn(v[1]*.16,0,1.2),d.z+g*(Math.abs(d.z)>9?-3.4:3.6));let y=nn(1-Math.hypot(v[0]-d.x,v[2]-d.z)/9,.15,.5);gl.set(d.x*(1-y)+v[0]*y,1.1+d.y*.45+nn(v[1]-1,0,4)*.3,d.z*(1-y)+v[2]*y),o=54+a*16,h=Ai?3.5:99}else{let d=t.m[0],v=t.q.p,m=nn(d.x*.3+v[0]*.1,-2.6,2.6)*(1+a*.7);Ba=Math.max(0,Ba-i*2.2);let g=nn(Math.max(d.z,t.m.length>2?t.m[1].z-.6:0)+10.6,17.2,21.8),y=nn((v[1]-3.2)*.16,0,.7);o=40+a*13-Ba*1.8+(W.mut==="giant"?4:0),wb+=i,ml.set(m,6.7+(g-17.2)*.2+a*8.7,g+a*3.2+a*(21.8-g)*.7),gl.set(m*.82,.35-a*.5+y*(1-a),g-23.2+a*1.6),c=-s*.012+a*s*(.11+nn((740-s)/100,0,1)*.012),h=6}Ai||(Ai=1,h=1e4);let u=1-Math.exp(-h*i);Gi.p.lerp(ml,u),Gi.t.lerp(gl,u),Gi.f+=(o-Gi.f)*u,wn=Math.max(0,wn-i*2.4);let f=Fa?0:wn*wn*.3;e.position.set(Gi.p.x+Math.sin(kn*61)*f,Gi.p.y+Math.sin(kn*73)*f,Gi.p.z),e.up.set(0,1,0),e.lookAt(Gi.t),Math.abs(e.fov-Gi.f)>.01&&(e.fov=Gi.f),e.setViewOffset(n,s,l,c,n,s)}var wd={x:0,y:0,z:3.5,vx:0,vz:0,yaw:0,want:"",hitT:9,swing:null,dive:0,stun:0,mood:0,cast:0,ball:null,phase:"idle",scale:1.34};function Ob(i,t){let e=i.q.p,n=W.phase==="point";sn.forEach((s,r)=>{let a=i.m[r],o=s.team?0:Math.PI,l=a.mood&&n&&!be&&W.phaseT<1.75,c=o,h=(e[2]-a.z)*(s.team?1:-1),p=(e[0]-a.x)*(s.team?1:-1);i.q.held||(c+=nn(Math.atan2(p,Math.max(.8,h)),-.75,.75)*.7),l&&s.team===0&&(c=Math.PI*2),a.dive>0&&(c=Math.atan2(a.vx,a.vz));let u=Math.atan2(Math.sin(c-s.yaw),Math.cos(c-s.yaw));s.yaw+=u*Math.min(1,t*10);let f=a.swing;f&&(f.fh=f.side*zd(s.team)>0);let d=i.fx.some(m=>m.type==="wind"&&m.team!==s.team)&&s.kind==="elefante"?1:0;s.sz+=(a.sz-s.sz)*Math.min(1,t*8),s.draw(t,{...a,scale:Vh*s.sz,mood:l||be?a.mood:0,yaw:s.yaw,ball:e,phase:W.phase==="serve"?"ready":"play",wind:d});let v=Math.hypot(a.vx,a.vz);s.dust-=v*t,s.dust<0&&v>4&&a.y<.05&&(s.dust=1.5,Ft.puff([a.x,0,a.z],1,{v:.6,s:.34,a:.4}))})}var cu=performance.now(),nu=0,Ed=0,iu=0,ug=!1,fg=!1;function Hd(i){ug||requestAnimationFrame(Hd);let t=Math.min(.05,(i-cu)/1e3||0),e=(i-cu)/1e3;if(cu=i,Gd(t),!Rd&&!document.hidden&&!Ti&&e<.4&&(nu+=e,Ed++,nu>2.5)){let n=nu/Ed*1e3;nu=Ed=0,iu=n>25?iu+1:0,iu>=2&&nt.q<xd.length-1&&(iu=0,nt.q++,pe.q=nt.q,Wi(),pe.size())}}function Gd(i){kn+=i;let t=null,e=Ti?0:i;if(Se==="vs"&&(Ga+=i,Ga>(hi==="adv"&&!nt.st[un]?3.2:2.6)&&(Va("play"),Ai=1,za(),Tr(),W.mut&&Gs(lt.mut[W.mut][0],lt.mut[W.mut][1],1.5,"#ffd02e"))),(Se==="play"||Se==="vs")&&W){if(Se==="play"&&!Ti){if(be){be.t+=i*60*(Math.abs(be.t-be.hit)<16?.3:.8),e=i*.5;let s=Math.floor(be.t);s>=be.end?hg():(!be.did&&s>=be.hit&&(be.did=1,yd(.9,.8),Ft.stars(be.fr[s].q.p,14,tn[be.team],6)),t=Nb(be.fr[s],be.fr[s+1]||be.fr[s],be.t-s))}if(!be){let s=i;Oa>0&&(Oa-=i,s*=Cd),e=s,ru+=s;let r=1/120,a=q0();a.start&&yl(!0);let o=!1;for(Ib(a,s);ru>=r&&Se==="play";){ru-=r,K0++,o=!0;for(let l=0;l<Ar.length;l++)Ar[l]=Math.max(0,Ar[l]-r);W.step(r,W.men.map((l,c)=>bl[c]?bl[c].think(W,r):a)),K0%2===0&&(W.phase==="play"||W.phase==="point")&&(Ws.push(ng()),Ws.length>420&&(Ws.shift(),Vs&&Vs.at--)),W.events.length&&Pb()}{let l=W.men[0];l.want&&l.charge>.55&&!lu&&(lu=1,oe(1175,.09,"sine",.07,1568)),l.want||(lu=0)}Se==="play"&&(Tr(),Db(s),Vs&&(Vs.wait-=i)<0&&Ub())}}Se!=="end"&&(t||(t=ng()),Ob(t,e),Ft.drawBall(t.q,e,{cam:pe.cam.position,mine:t.q.team===0,over:W.phase==="point",fat:t.mut==="fat",heat:t.heat}),Ft.drawStar(t.star,e),Ft.drawToys(t,e,pe.court.name),Ft.drawBomb(t.q,t,e),Ft.field(t.fx,t.m.map((s,r)=>({...s,kind:W.men[r].kind})),e,t.mut),Lb(!!be||Se==="vs"))}if(Se==="play"&&!Ti&&!be&&W&&(Mr.rush=1+W.heat*.3,W.fuse>0&&W.phase==="play"&&(j0-=i)<0&&(j0=nn(W.fuse/8,.09,.55),oe(W.fuse<2?1400:1e3,.035,"square",.07)),Cn&&(Cn.t-=i,(Cn.n-=i)<0&&Cn.t>0&&(Cn.n=.075,Cn.i=(Cn.i+1)%el.length,st("sB").textContent=lt.mut[el[Cn.i]][0],oe(500+Cn.i*60,.04,"square",.06)),Cn.t<=0&&(Cn=null,Tr.k="",Tr(),Gs(lt.mut[W.mut][0],lt.mut[W.mut][1],1.5,"#ffd02e"),zs([659,784,1047],.07,"triangle",.16)))),Se==="map")return;if(au>0&&(au-=i,au<=0&&(st("say").className="")),Se==="home"){let s=sn.length;sn.forEach((r,a)=>{let o=(a-(s-1)/2)*1.55,l=kn+a*1.7,c=l%7;r.draw(i,{...wd,x:o,z:3.5-Math.abs(a-1.5)*.5,yaw:-o*.1,mood:c<1.1?1:0,gaze:[Math.sin(l*.7)*.35,Math.sin(l*.5)*.12-.05],pose:c<1.1?"":c>4&&c<4.6?"fh0":c>=4.6&&c<4.9?"fh2":"show"})})}else if(Se==="pick"&&sn[0]){let s=sn[0];s.joy=Math.max(0,(s.joy||0)-i),s.draw(i,{...wd,yaw:Math.sin(kn*.6)*.55,mood:s.joy>0?1:0,gaze:[Math.sin(kn*.9)*-.3,-.05],pose:s.joy>0?"":kn%9<3.4?"show":kn%9<4?"fh0":"show"})}else if(Se==="end"){Vi.t+=i;let s=sn.length;sn.forEach((r,a)=>{let o=s>1?(a?1:-1)*(Vi.last?1.55:.95):Vi.last?-1.2:0;r.draw(i,{...wd,x:o,yaw:0,mood:1})}),Vi.last&&(Ft.cup.position.set(s>1?0:1,.35+Math.sin(kn*2)*.06,3.6),Ft.cup.rotation.y=kn*1.1,Ft.cup.scale.setScalar(1.15),Math.random()<i*26&&Ft.glow.add([Ft.cup.position.x+(Math.random()-.5)*1.4,.4+Math.random()*1.8,3.9],[0,.4,0],.6,.3,[1.5,1.4,1],[1.6,1,.2])),Vi.win&&Math.random()<i*1.6&&Ft.conf.burst([(Math.random()-.5)*8,5,1],[...tn,"#ffffff","#22a7ff"],30,7)}if(Ti){pe.render(0);return}Fb(i,t),We=Math.max(0,We-i*.7),We>.15&&pe.court.cheer(Math.min(1,We*.75)),Z0(Se==="play"||Se==="end"?.15+Math.min(1,We*.6):.06,0),pe.court.tick(i,kn),Ft.tick(be?i*.5:Se==="play"?e:i),_l=Math.max(0,_l-i*3);let n=pe.fin.uniforms;n.fl.value=_l*.5,n.sp.value=Fa?0:Oa>.15?.4:Ba*.35,fg||pe.render(i)}function yl(i){Se!=="play"||Ti===i||(Ti=i,st("dPause").hidden=!i,Pa(),Md(i?.25:1),i?st("dC").focus():document.activeElement&&document.activeElement.blur())}var dg=()=>{hi==="adv"?Ua(!0):Er()};function Bb(){return st("dHow").hidden?Se==="play"?(yl(!Ti),!0):Se==="pick"?(dg(),!0):Se==="map"?(Er(),!0):!1:(st("dHow").hidden=!0,!0)}(async()=>{za(),st("ld").textContent=lt.load;let i=st("bar").firstChild,t=n=>{i.style.width=n+"%"},e=()=>new Promise(n=>setTimeout(n,16));st("logo").replaceChildren(...[..."PALAZOO"].map((n,s)=>{let r=de("b","",n);return r.style.transform=`rotate(${[-7,4,-3,5,-4,6,-5][s]}deg) translateY(${[2,-3,2,-2,3,-4,1][s]}%)`,r.style.color=["#ffd02e","#fff","#ff6a9c","#fff","#ffd02e","#5fd0ff","#7df0b4"][s],r})),document.body.classList.toggle("touch",us);try{await Promise.race([Promise.all([w0("animales.json"),document.fonts?Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load("800 16px Nunito")]).catch(()=>{}):0]),new Promise(s=>setTimeout(s,2e4))]),t(45),await e(),pe=new $h(st("c"),nt.q),Ft=new Qh(pe),pe.size(),Mr.mute=nt.mute,t(60),await e(),sg(vl[Math.min(nt.open,3)]),t(80),await e(),X0(st("c"),{live:()=>Se==="play"&&!Ti,any:()=>(fl(),be?(hg(),!0):!1),esc:Bb}),Er(),t(100),addEventListener("resize",()=>{pe.size(),Ai=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&yl(!0),$0(document.hidden)});let n=(s,r)=>{st(s).onclick=()=>{Rr(),r()}};n("hCup",()=>{nt.st[0]?Ua():(hi="adv",un=0,ka())}),n("mBack",Er),n("mP",()=>{ag(un)&&ka()}),n("mC",()=>Od("adv")),n("hQuick",()=>Od("quick")),n("pBack",dg),n("pGo",()=>{hs(Na||nt.who)&&(hi==="adv"?Ua(!0):ka())}),n("hHow",()=>{st("dHow").hidden=!1,st("oC").focus()}),n("oC",()=>{st("dHow").hidden=!0});for(let s of["hSnd","dS"])n(s,()=>{nt.mute=!nt.mute,Y0(nt.mute),Wi(),za()});n("hLang",()=>{let s=Object.keys(dl);nt.lang=s[(s.indexOf(nt.lang)+1)%s.length],Wi(),za()}),n("bPause",()=>yl(!0)),n("dC",()=>yl(!1)),n("dQ",()=>{st("dPause").hidden=!0,Md(1),Ud(hi==="adv"?()=>Ua(!0):Er)}),n("eM",()=>Ud(hi==="adv"?()=>Ua():Er)),n("mate",()=>{let s=Ad.filter(r=>hs(r)&&r!==nt.who);nt.mate=s[(s.indexOf(nt.mate)+1)%s.length],Wi(),wr()}),st("vs").onclick=()=>{Ga>.3&&(Ga=9)},st("hud").addEventListener("pointerdown",()=>fl()),addEventListener("pointerdown",fl,{once:!0}),Gd(.016),await e(),st("load").hidden=!0,requestAnimationFrame(Hd)}catch(n){st("ld").textContent=nt.lang==="es"?"Este navegador no puede mostrar gr\xE1ficos 3D.":"This browser cannot show 3D graphics.",console.error(n)}})();window.PZ={level(i){hi="adv",un=i,ka()},toMap:Ua,toPick:Od,home:Er,get spin(){return Cn},get M(){return W},get mode(){return Se},get replay(){return be},get plan(){return Ne},get stage(){return pe},get views(){return sn},tin:Ca,save:nt,step:Gd,start:ka,finish:cg,get bots(){return bl},auto(i){bl[0]=new va(0,i)},get mg(){return Ft},hold(i){ug=i,i||(cu=performance.now(),requestAnimationFrame(Hd))},set nodraw(i){fg=i}};})();
