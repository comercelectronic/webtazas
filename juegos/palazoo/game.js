(()=>{var o0=Object.defineProperty;var l0=(i,t)=>{for(var e in t)o0(i,e,{get:t[e],enumerable:!0})};var Kd=0,hu=1,Qd=2;var ks=1,jd=2,Ar=3,as=0,en=1,He=2,Fi=0,Oi=1,oi=2,uu=3,fu=4,tp=5;var Hs=100,ep=101,np=102,ip=103,sp=104,rp=200,ap=201,op=202,lp=203,du=204,pu=205,cp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,xp=214,ml=0,gl=1,xl=2,ur=3,_l=4,vl=5,yl=6,Ml=7,Jl=0,_p=1,vp=2,Zn=0,mu=1,gu=2,xu=3,_u=4,vu=5,yu=6,Mu=7,Kh="attached",yp="detached",Su=300,Bi=301,os=302,Xa=303,qa=304,$i=1e3,gi=1001,Sl=1002,ze=1003,$l=1004;var bu=1005;var Rn=1006,Mp=1007;var Gs=1008;var Un=1009,wu=1010,Eu=1011,Rr=1012,Kl=1013,li=1014,Mn=1015,nn=1016,Ql=1017,jl=1018,Vs=1020,Tu=35902,Au=35899,Ru=1021,Cu=1022,Jn=1023,xi=1026,Mi=1027,tc=1028,ec=1029,ls=1030,nc=1031;var ic=1033,Ya=33776,Za=33777,Ja=33778,$a=33779,sc=35840,rc=35841,ac=35842,oc=35843,lc=36196,cc=37492,hc=37496,uc=37488,fc=37489,Ka=37490,dc=37491,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,vc=37813,yc=37814,Mc=37815,Sc=37816,bc=37817,wc=37818,Ec=37819,Tc=37820,Ac=37821,Rc=36492,Cc=36494,Pc=36495,Ic=36283,Lc=36284,Qa=36285,Dc=36286;var pa=2300,bl=2301,dl=2302,Qh=2303,jh=2400,tu=2401,eu=2402;var Sp=3200;var ja=0,bp=1,zi="",Ve="srgb",Ds="srgb-linear",ma="linear",be="srgb";var pl=7680;var wp=519,Ep=512,Tp=513,Ap=514,Pu=515,Rp=516,Cp=517,Iu=518,Lu=519,Pp=35044;var Du="300 es",Xn=2e3,fr=2001;function c0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var h0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(h0.Float16Array=Float16Array);function u0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=ga("canvas");return i.style.display="block",i}var cd={},dr=null;function Nu(...i){let t="THREE."+i.shift();dr?dr("log",t,...i):console.log(t,...i)}function Lp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Lp(i);let t="THREE."+i.shift();if(dr)dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Lp(i);let t="THREE."+i.shift();if(dr)dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in cd||(cd[t]=!0,$t(...i))}function Dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Np={[ml]:ml,[xl]:yl,[_l]:_l,[ur]:vl,[gl]:gl,[yl]:xl,[Ml]:Ml,[vl]:ur},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,ha=Math.PI/180,pr=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Uu(i,t){return(i%t+t)%t}function f0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function d0(i,t,e){return i!==t?(e-i)/(t-i):0}function ua(i,t,e){return(1-e)*i+e*t}function p0(i,t,e,n){return ua(i,t,1-Math.exp(-e*n))}function m0(i,t=1){return t-Math.abs(Uu(i,t*2)-t)}function g0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function x0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function v0(i,t){return i+Math.random()*(t-i)}function y0(i){return i*(.5-Math.random())}function M0(i){i!==void 0&&(hd=i);let t=hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function S0(i){return i*ha}function b0(i){return i*pr}function w0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function E0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function to(i){return Math.pow(2,Math.floor(Math.log2(i)))}function T0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var eo={DEG2RAD:ha,RAD2DEG:pr,generateUUID:cs,clamp:oe,euclideanModulo:Uu,mapLinear:f0,inverseLerp:d0,lerp:ua,damp:p0,pingpong:m0,smoothstep:g0,smootherstep:x0,randInt:_0,randFloat:v0,randFloatSpread:y0,seededRandom:M0,degToRad:S0,radToDeg:b0,isPowerOfTwo:w0,ceilPowerOfTwo:E0,floorPowerOfTwo:to,setQuaternionFromProperEuler:T0,normalize:Fp,denormalize:Up},Gu=class Gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var mt=Gu,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],f=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==p||h!==f){let m=l*u+c*p+h*f+d*_;m<0&&(u=-u,p=-p,f=-f,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+u*o,c=c*g+p*o,h=h*g+f*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+f*o,d=d*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-o*p,t[e+2]=c*f+h*p+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var D=Vu,wh=new D,ud=new dn,Wu=class Wu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],_=s[0],m=s[3],g=s[6],y=s[1],w=s[4],v=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*_+o*y+l*T,r[3]=a*m+o*w+l*M,r[6]=a*g+o*v+l*x,r[1]=c*_+h*y+d*T,r[4]=c*m+h*w+d*M,r[7]=c*g+h*v+d*x,r[2]=u*_+p*y+f*T,r[5]=u*m+p*w+f*M,r[8]=u*g+p*v+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=e*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var se=Wu,Eh=new se,fd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A0(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:be,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var me=A0();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=ga("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},R0=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var C0=0,Ah=new D,Cn=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=Rn,a=Gs,o=Jn,l=Un,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=cs(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Su;Cn.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(p+1)/2,T=(g+1)/2,M=(h+u)/4,x=(d+_)/4,S=(f+m)/4;return w>v&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-f)*(m-f)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var fe=Xu,El=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends El{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xa=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zl=class Zl{constructor(t,e,n,s,r,a,o,l,c,h,d,u,p,f,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,p,f,_,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,p,f,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,f=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,f=c*h,_=c*d;e[0]=u+_*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,f=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,f=o*h,_=o*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,f=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=f*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,p=a*c,f=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P0,t,I0)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),qi.crossVectors(n,zn),qi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),qi.crossVectors(n,zn)),qi.normalize(),Fo.crossVectors(zn,qi),s[0]=qi.x,s[4]=Fo.x,s[8]=zn.x,s[1]=qi.y,s[5]=Fo.y,s[9]=zn.y,s[2]=qi.z,s[6]=Fo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],_=n[6],m=n[10],g=n[14],y=n[3],w=n[7],v=n[11],T=n[15],M=s[0],x=s[4],S=s[8],P=s[12],A=s[1],N=s[5],z=s[9],L=s[13],V=s[2],G=s[6],j=s[10],W=s[14],at=s[3],K=s[7],B=s[11],X=s[15];return r[0]=a*M+o*A+l*V+c*at,r[4]=a*x+o*N+l*G+c*K,r[8]=a*S+o*z+l*j+c*B,r[12]=a*P+o*L+l*W+c*X,r[1]=h*M+d*A+u*V+p*at,r[5]=h*x+d*N+u*G+p*K,r[9]=h*S+d*z+u*j+p*B,r[13]=h*P+d*L+u*W+p*X,r[2]=f*M+_*A+m*V+g*at,r[6]=f*x+_*N+m*G+g*K,r[10]=f*S+_*z+m*j+g*B,r[14]=f*P+_*L+m*W+g*X,r[3]=y*M+w*A+v*V+T*at,r[7]=y*x+w*N+v*G+T*K,r[11]=y*S+w*z+v*j+T*B,r[15]=y*P+w*L+v*W+T*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],f=t[3],_=t[7],m=t[11],g=t[15],y=l*p-c*u,w=o*p-c*d,v=o*u-l*d,T=a*p-c*h,M=a*u-l*h,x=a*d-o*h;return e*(_*y-m*w+g*v)-n*(f*y-m*T+g*M)+s*(f*w-_*T+g*x)-r*(f*v-_*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],_=t[13],m=t[14],g=t[15],y=e*o-n*a,w=e*l-s*a,v=e*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,S=h*_-d*f,P=h*m-u*f,A=h*g-p*f,N=d*m-u*_,z=d*g-p*_,L=u*g-p*m,V=y*L-w*z+v*N+T*A-M*P+x*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/V;return t[0]=(o*L-l*z+c*N)*G,t[1]=(s*z-n*L-r*N)*G,t[2]=(_*x-m*M+g*T)*G,t[3]=(u*M-d*x-p*T)*G,t[4]=(l*A-a*L-c*P)*G,t[5]=(e*L-s*A+r*P)*G,t[6]=(m*v-f*x-g*w)*G,t[7]=(h*x-u*v+p*w)*G,t[8]=(a*z-o*A+c*S)*G,t[9]=(n*A-e*z-r*S)*G,t[10]=(f*M-_*v+g*y)*G,t[11]=(d*v-h*M-p*y)*G,t[12]=(o*P-a*N-l*S)*G,t[13]=(e*N-n*P+s*S)*G,t[14]=(_*w-f*T-m*y)*G,t[15]=(h*T-d*w+u*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,_=a*h,m=a*d,g=o*d,y=l*c,w=l*h,v=l*d,T=n.x,M=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(p+v)*T,s[2]=(f-w)*T,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(u+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(f+w)*x,s[9]=(m-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),f,_;if(l)f=r/(a-r),_=a*r/(a-r);else if(o===Xn)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===fr)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),f,_;if(l)f=1/(a-r),_=a/(a-r);else if(o===Xn)f=-2/(a-r),_=-(a+r)/(a-r);else if(o===fr)f=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zl.prototype.isMatrix4=!0;var ie=Zl,Ks=new D,jn=new ie,P0=new D(0,0,0),I0=new D(1,1,1),qi=new D,Fo=new D,zn=new D,pd=new ie,md=new dn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},L0=0,gd=new D,Qs=new dn,Ai=new ie,Oo=new D,ea=new D,D0=new D,N0=new dn,xd=new D(1,0,0),_d=new D(0,1,0),vd=new D(0,0,1),yd={type:"added"},U0={type:"removed"},js={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ch=!0,Ph=!0,$e=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new yn,n=new dn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new se}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(ea,Oo,this.up):Ai.lookAt(Oo,ea,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),js.child=t,this.dispatchEvent(js),js.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U0),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,N0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=t}};$e.DEFAULT_UP=new D(0,1,0);var Je=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},As={h:0,s:0,l:0};function Ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Uu(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ih(a,r,t+1/3),this.g=Ih(a,r,t),this.b=Ih(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return me.workingToColorSpace(_n.copy(this),t),Math.round(oe(_n.r*255,0,255))*65536+Math.round(oe(_n.g*255,0,255))*256+Math.round(oe(_n.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Ve){me.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(As),ti.s===0&&(ti.h=As.h),As.s===0&&(As.h=ti.h);let n=ua(ti.h,As.h,e),s=ua(ti.s,As.s,e),r=ua(ti.l,As.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Lt;Lt.NAMES=Op;var va=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ya=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new D,Ri=new D,Lh=new D,Ci=new D,tr=new D,er=new D,Md=new D,Dh=new D,Nh=new D,Uh=new D,Fh=new fe,Oh=new fe,Bh=new fe,Ma=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ri.subVectors(n,e),Lh.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ri),l=ei.dot(Lh),c=Ri.dot(Ri),h=Ri.dot(Lh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,n),Bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Bh,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ri.subVectors(t,e),ei.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ei.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,n),er.subVectors(r,n),Dh.subVectors(t,n);let l=tr.dot(Dh),c=er.dot(Dh);if(l<=0&&c<=0)return e.copy(n);Nh.subVectors(t,s);let h=tr.dot(Nh),d=er.dot(Nh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(tr,a);Uh.subVectors(t,r);let p=tr.dot(Uh),f=er.dot(Uh);if(f>=0&&p<=f)return e.copy(r);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(er,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return Md.subVectors(r,s),o=(d-h)/(d-h+(p-f)),e.copy(s).addScaledVector(Md,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),zo.subVectors(this.max,na),nr.subVectors(t.a,na),ir.subVectors(t.b,na),sr.subVectors(t.c,na),!zh(O0,nr,ir,sr,zo)))return!1;Yi.subVectors(ir,nr),Zi.subVectors(sr,ir),Rs.subVectors(nr,sr);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-Rs.z,Rs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,Rs.z,0,-Rs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-Rs.y,Rs.x,0];return zh(e,nr,ir,sr,zo)?(ko.crossVectors(Yi,Zi),e=[ko.x,ko.y,ko.z],zh(e,nr,ir,sr,zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new D,new D,new D,new D,new D,new D,new D,new D],ni=new D,Bo=new si,nr=new D,ir=new D,sr=new D,Yi=new D,Zi=new D,Rs=new D,na=new D,zo=new D,ko=new D,Cs=new D,O0=[1,0,0,0,1,0,0,0,1];function zh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new D,Ho=new mt,B0=0,Ue=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pp,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?Fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.array)}};var Ki=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},z0=new si,ia=new D,kh=new D,ri=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(kh)),this.expandByPoint(ia.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k0=0,Wn=new ie,Hh=new $e,rr=new D,kn=new si,sa=new si,pi=new D,Go=new D,Vo=new D,ve=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c0(t)?xr:Ki)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,kn.min),Vo.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(Vo)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Go.addVectors(kn.min,sa.min),Vo.addVectors(kn.max,sa.max),kn.expandByPoint(Go),kn.expandByPoint(Vo)):(kn.expandByPoint(sa.min),kn.expandByPoint(sa.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(t,c),pi.add(rr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,d=new D,u=new D,p=new mt,f=new mt,_=new mt,m=new D,g=new D;function y(P,A,N){c[P]=c[A]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),d.sub(h),u.sub(h),f.sub(p),_.sub(p);let z=1/(f.x*_.y-_.x*f.y);isFinite(z)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(z),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(z),o[P].add(m),o[A].add(m),o[N].add(m),l[P].add(g),l[A].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,A=w.length;P<A;++P){let N=w[P],z=N.start,L=N.count;for(let V=z,G=Math.min(t.count,z+L);V<G;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new D,T=new D,M=new D,x=new D;function S(P){M.fromBufferAttribute(s,P),x.copy(M);let A=o[P];v.copy(A),v.sub(M.multiplyScalar(M.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),T.crossVectors(x,A);let z=T.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,z)}for(let P=0,A=n.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new Ue(u,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new D,H0=new D,G0=new se,ii=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gh.subVectors(n,e).cross(H0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||G0.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},V0=0,vi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Oi,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pu,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ii=new D,Vh=new D,Wo=new D,Xo=new D,_r=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vh.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wo),o=Xo.dot(this.direction),l=-Xo.dot(Wo),c=Xo.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vh).addScaledVector(Wo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,f=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,w=n.z-a.z,v=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,S,P,A,N,z,L,V,G,j,W,at;if(v>=T&&v>=M?(P=l,z=d,G=f,at=g,l>=0?(x=c,S=h,A=u,N=p,L=_,V=m,j=y,W=w):(x=h,S=c,A=p,N=u,L=m,V=_,j=w,W=y)):T>=M?(P=c,z=u,G=_,at=y,c>=0?(x=h,S=l,A=p,N=d,L=m,V=f,j=w,W=g):(x=l,S=h,A=d,N=p,L=f,V=m,j=g,W=w)):(P=h,z=p,G=m,at=w,h>=0?(x=l,S=c,A=d,N=u,L=f,V=_,j=g,W=y):(x=c,S=l,A=u,N=d,L=_,V=f,j=y,W=g)),P===0)return null;let K=x/P,B=S/P,X=1/P,Q=A-K*z,_t=N-B*z,k=L-K*G,q=V-B*G,ot=j-K*at,xt=W-B*at,ut=ot*q-xt*k,Tt=Q*xt-_t*ot,Xt=k*_t-q*Q;if(s){if(ut<0||Tt<0||Xt<0)return null}else if((ut<0||Tt<0||Xt<0)&&(ut>0||Tt>0||Xt>0))return null;let At=ut+Tt+Xt;if(At===0)return null;let Dt=X*(ut*z+Tt*G+Xt*at);return(At>0?Dt<0:Dt>0)?null:this.at(Dt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sd=new ie,Ps=new _r,qo=new ri,bd=new D,Yo=new D,Zo=new D,Jo=new D,wd=new D,Ed=new D,Td=new D,$o=new mt,Ko=new mt,Qo=new mt,Wh=new fe,jo=new fe,Ad=new D,tl=new D,Yt=class extends $e{constructor(t=new ve,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){jo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Wh.fromBufferAttribute(a[c],e),o?jo.addScaledVector(Wh,d):jo.addScaledVector(Wh.sub(n),d))}n.add(jo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(qo.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(qo,bd)===null||Ps.origin.distanceToSquared(bd)>(t.far-t.near)**2))&&(Sd.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Sd),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=u.length;f<_;f++){let m=u[f],g=a[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=w;v<T;v+=3){let M=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=el(this,g,t,n,c,h,d,M,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){let y=o.getX(m),w=o.getX(m+1),v=o.getX(m+2);s=el(this,a,t,n,c,h,d,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=u.length;f<_;f++){let m=u[f],g=a[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=w;v<T;v+=3){let M=v,x=v+1,S=v+2;s=el(this,g,t,n,c,h,d,M,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){let y=m,w=m+1,v=m+2;s=el(this,a,t,n,c,h,d,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function W0(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===as,o),l===null)return null;tl.copy(o),tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tl);return c<e.near||c>e.far?null:{distance:c,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Yo),i.getVertexAttribute("position",l,Zo),i.getVertexAttribute("position",c,Jo);let h=W0(i,t,e,n,Yo,Zo,Jo,Ad);if(h){let d=new D;Ma.getBarycoord(Ad,Yo,Zo,Jo,d),s&&(i.getVertexAttribute("uv",o,$o),i.getVertexAttribute("uv",l,Ko),i.getVertexAttribute("uv",c,Qo),h.uv=new mt().addScaledVector($o,d.x).addScaledVector(Ko,d.y).addScaledVector(Qo,d.z)),r&&(i.getVertexAttribute("uv1",o,$o),i.getVertexAttribute("uv1",l,Ko),i.getVertexAttribute("uv1",c,Qo),h.uv1=new mt().addScaledVector($o,d.x).addScaledVector(Ko,d.y).addScaledVector(Qo,d.z)),a&&(i.getVertexAttribute("normal",o,wd),i.getVertexAttribute("normal",l,Ed),i.getVertexAttribute("normal",c,Td),h.normal=new D().addScaledVector(wd,d.x).addScaledVector(Ed,d.y).addScaledVector(Td,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Ma.getNormal(Yo,Zo,Jo,u.normal),h.face=u,h.barycoord=d}return h}var ra=new fe,Rd=new fe,Cd=new fe,Pd=new fe,aa=new fe,nl=new D,Xh=new ri,Id=new ie,qh=new _r,Sa=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nl),this.boundingSphere.expandByPoint(nl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),t.ray.intersectsSphere(Xh)!==!1&&(Id.copy(s).invert(),qh.copy(t.ray).applyMatrix4(Id),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(aa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,aa),n.x=aa.x,n.y=aa.y,n.z=aa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Rd.fromBufferAttribute(s.attributes.skinIndex,t),Cd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ra.copy(e),e.set(0,0,0,0)):(ra.set(e.x,e.y,e.z,1),e.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cd.getComponent(r);if(a!==0){let o=Rd.getComponent(r);Pd.copy(ra).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Pd,a)}}return e.isVector4&&(e.w=ra.w),e.applyMatrix4(this.bindMatrixInverse)}},vr=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},yr=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ze,h=ze,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ld=new ie,X0=new ie,ba=class i{constructor(t=[],e=[]){this.uuid=cs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:X0;Ld.multiplyMatrices(o,e[r]),Ld.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new yr(e,t,t,Jn,Mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&($t("Skeleton: No bone found with UUID:",r),a=new vr),this.bones.push(a),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Di=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new ie,Dd=new ie,il=[],Nd=new si,q0=new ie,oa=new Yt,la=new ri,Ns=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Nd.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),la.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Dd.multiplyMatrices(n,ar),oa.matrixWorld=Dd,oa.raycast(t,il);for(let a=0,o=il.length;a<o;a++){let l=il[a];l.instanceId=r,l.object=this,e.push(l)}il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,tc,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new ri,Y0=new mt(.5,.5),sl=new D,Qi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],_=r[9],m=r[10],g=r[11],y=r[12],w=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,g-f,T-y).normalize(),s[1].setComponents(c+a,p+h,g+f,T+y).normalize(),s[2].setComponents(c+o,p+d,g+_,T+w).normalize(),s[3].setComponents(c-o,p-d,g-_,T-w).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,p-u,g-m,T-v).normalize();else if(s[4].setComponents(c-l,p-u,g-m,T-v).normalize(),e===Xn)s[5].setComponents(c+l,p+u,g+m,T+v).normalize();else if(e===fr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=Y0.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new ie,Al=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Us=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new ie,nu=new _r,rl=new ri,al=new D,ji=class extends $e{constructor(t=new ve,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;Fd.copy(s).invert(),nu.copy(t.ray).applyMatrix4(Fd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,_=p;f<_;f++){let m=c.getX(f);al.fromBufferAttribute(d,m),Od(al,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,_=p;f<_;f++)al.fromBufferAttribute(d,f),Od(al,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Od(i,t,e,n,s,r,a){let o=nu.distanceSqToPoint(i);if(o<e){let l=new D;nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wa=class extends Cn{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hn=class extends Cn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Cn{constructor(t,e,n=li,s,r,a,o=ze,l=ze,c,h=xi,d=1){if(h!==xi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Ni{constructor(t,e=li,n=Bi,s,r,a=ze,o=ze,l,c=xi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ts=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function f(_,m,g,y,w,v,T,M,x,S,P){let A=v/x,N=T/S,z=v/2,L=T/2,V=M/2,G=x+1,j=S+1,W=0,at=0,K=new D;for(let B=0;B<j;B++){let X=B*N-L;for(let Q=0;Q<G;Q++){let _t=Q*A-z;K[_]=_t*y,K[m]=X*w,K[g]=V,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[g]=M>0?1:-1,h.push(K.x,K.y,K.z),d.push(Q/x),d.push(1-B/S),W+=1}}for(let B=0;B<S;B++)for(let X=0;X<x;X++){let Q=u+X+G*B,_t=u+X+G*(B+1),k=u+(X+1)+G*(B+1),q=u+(X+1)+G*B;l.push(Q,_t,q),l.push(_t,k,q),at+=6}o.addGroup(p,at,P),p+=at,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ui=class i extends ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,p=2*d+u,f=n*2+r,_=s+1,m=new D,g=new D;for(let y=0;y<=f;y++){let w=0,v=0,T=0,M=0;if(y<=n){let P=y/n,A=P*Math.PI/2;v=-h-t*Math.cos(A),T=t*Math.sin(A),M=-t*Math.cos(A),w=P*d}else if(y<=n+r){let P=(y-n)/r;v=-h+P*e,T=t,M=0,w=d+P*u}else{let P=(y-n-r)/n,A=P*Math.PI/2;v=h+t*Math.sin(A),T=t*Math.cos(A),M=t*Math.sin(A),w=d+u+P*d}let x=Math.max(0,Math.min(1,w/p)),S=0;y===0?S=-.5/s:y===f&&(S=.5/s);for(let P=0;P<=s;P++){let A=P/s,N=A*Math.PI*2,z=Math.sin(N),L=Math.cos(N);g.x=-T*L,g.y=v,g.z=T*z,o.push(g.x,g.y,g.z),m.set(-T*L,M,T*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(y>0){let P=(y-1)*_;for(let A=0;A<s;A++){let N=P+A,z=P+A+1,L=y*_+A,V=y*_+A+1;a.push(N,z,L),a.push(z,V,L)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Fs=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ai=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,_=[],m=n/2,g=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function y(){let v=new D,T=new D,M=0,x=(e-t)/n;for(let S=0;S<=r;S++){let P=[],A=S/r,N=A*(e-t)+t;for(let z=0;z<=s;z++){let L=z/s,V=L*l+o,G=Math.sin(V),j=Math.cos(V);T.x=N*G,T.y=-A*n+m,T.z=N*j,d.push(T.x,T.y,T.z),v.set(G,x,j).normalize(),u.push(v.x,v.y,v.z),p.push(L,1-A),P.push(f++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=_[P][S],N=_[P+1][S],z=_[P+1][S+1],L=_[P][S+1];(t>0||P!==0)&&(h.push(A,N,L),M+=3),(e>0||P!==r-1)&&(h.push(N,z,L),M+=3)}c.addGroup(g,M,0),g+=M}function w(v){let T=f,M=new mt,x=new D,S=0,P=v===!0?t:e,A=v===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),f++;let N=f;for(let z=0;z<=s;z++){let V=z/s*l+o,G=Math.cos(V),j=Math.sin(V);x.x=P*j,x.y=m*A,x.z=P*G,d.push(x.x,x.y,x.z),u.push(0,A,0),M.x=G*.5+.5,M.y=j*.5*A+.5,p.push(M.x,M.y),f++}for(let z=0;z<s;z++){let L=T+z,V=N+z;v===!0?h.push(V,V+1,L):h.push(V+1,V,L),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pn=class i extends ai{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new D,v=new D,T=new D;for(let M=0;M<e.length;M+=3)p(e[M+0],w),p(e[M+1],v),p(e[M+2],T),l(w,v,T,y)}function l(y,w,v,T){let M=T+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let P=y.clone().lerp(v,S/M),A=w.clone().lerp(v,S/M),N=M-S;for(let z=0;z<=N;z++)z===0&&S===M?x[S][z]=P:x[S][z]=P.clone().lerp(A,z/N)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let A=Math.floor(P/2);P%2===0?(u(x[S][A+1]),u(x[S+1][A]),u(x[S][A])):(u(x[S][A+1]),u(x[S+1][A+1]),u(x[S+1][A]))}}function c(y){let w=new D;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let y=new D;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(v,1-T)}f(),d()}function d(){for(let y=0;y<a.length;y+=6){let w=a[y+0],v=a[y+2],T=a[y+4],M=Math.max(w,v,T),x=Math.min(w,v,T);M>.9&&x<.1&&(w<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,w){let v=y*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function f(){let y=new D,w=new D,v=new D,T=new D,M=new mt,x=new mt,S=new mt;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),M.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(y).add(w).add(v).divideScalar(3);let N=m(T);_(M,A+0,y,N),_(x,A+2,w,N),_(S,A+4,v,N)}}function _(y,w,v,T){T<0&&y.x===1&&(a[w]=y.x-1),v.x===0&&v.z===0&&(a[w]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new ie;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Bd=new D,zd=new D,Yh=new Ou,Zh=new Ou,Jh=new Ou,Sr=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zd.subVectors(s[0],s[1]).add(s[0]),c=zd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),Yh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,_,m),Zh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,_,m),Jh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,_,m)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Zh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Jh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Yh.calc(l),Zh.calc(l),Jh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Z0(i,t){let e=1-i;return e*e*t}function J0(i,t){return 2*(1-i)*i*t}function $0(i,t){return i*i*t}function fa(i,t,e,n){return Z0(i,t)+J0(i,e)+$0(i,n)}function K0(i,t){let e=1-i;return e*e*e*t}function Q0(i,t){let e=1-i;return 3*e*e*i*t}function j0(i,t){return 3*(1-i)*i*i*t}function tg(i,t){return i*i*i*t}function da(i,t,e,n,s){return K0(i,t)+Q0(i,e)+j0(i,n)+tg(i,s)}var Aa=class extends Hn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends Hn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y),da(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends Hn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Hn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Hn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Hn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y),fa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(kd(o,l.x,c.x,h.x,d.x),kd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Sr,CubicBezierCurve:Aa,CubicBezierCurve3:Pl,EllipseCurve:Mr,LineCurve:Ra,LineCurve3:Il,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Pa,SplineCurve:Ia}),Dl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ll[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},es=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ra(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ca(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Aa(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ns=class extends es{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new es().fromJSON(s))}return this}};function eg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ag(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let p=i[u],f=i[u+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return La(r,a,e,o,l,c,0),a}function Bp(i,t,e,n,s){let r;if(s===xg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Hd(a/n|0,i[a],i[a+1],r);return r&&br(r,r.next)&&(Na(r),r=r.next),r}function Os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||Be(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ug(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ig(i,n,s,r):ng(i)){t.push(l.i,i.i,c.i),Na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sg(Os(i),t),La(i,t,e,n,s,r,2)):a===2&&rg(i,t,e,n,s,r):La(Os(i),t,e,n,s,r,1);break}}}function ng(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&ca(s,o,r,l,a,c,f.x,f.y)&&Be(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ig(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),f=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),g=iu(p,f,t,e,n),y=iu(_,m,t,e,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=g&&v&&v.z<=y;){if(w.x>=p&&w.x<=_&&w.y>=f&&w.y<=m&&w!==s&&w!==a&&ca(o,h,l,d,c,u,w.x,w.y)&&Be(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=p&&v.x<=_&&v.y>=f&&v.y<=m&&v!==s&&v!==a&&ca(o,h,l,d,c,u,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=g;){if(w.x>=p&&w.x<=_&&w.y>=f&&w.y<=m&&w!==s&&w!==a&&ca(o,h,l,d,c,u,w.x,w.y)&&Be(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=m&&v!==s&&v!==a&&ca(o,h,l,d,c,u,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!br(n,s)&&kp(n,e,e.next,s)&&Da(n,s)&&Da(s,n)&&(t.push(n.i,e.i,s.i),Na(e),Na(e.next),e=i=s),e=e.next}while(e!==i);return Os(e)}function rg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pg(a,o)){let l=Hp(a,o);a=Os(a,a.next),l=Os(l,l.next),La(a,t,e,n,s,r,0),La(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ag(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Bp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dg(c))}s.sort(og);for(let r=0;r<s.length;r++)e=lg(s[r],e);return e}function og(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lg(i,t){let e=cg(i,t);if(!e)return t;let n=Hp(e,i);return Os(n,n.next),Os(e,e.next)}function cg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&zp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Da(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&hg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function hg(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function ug(i,t,e,n){let s=i;do s.z===0&&(s.z=iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fg(s)}function fg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ca(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&zp(i,t,e,n,s,r,a,o)}function pg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mg(i,t)&&(Da(i,t)&&Da(t,i)&&gg(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||br(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function kp(i,t,e,n){let s=ll(Be(i,t,e)),r=ll(Be(i,t,n)),a=ll(Be(e,n,i)),o=ll(Be(e,n,t));return!!(s!==r&&a!==o||s===0&&ol(i,e,t)||r===0&&ol(i,n,t)||a===0&&ol(e,i,n)||o===0&&ol(e,t,n))}function ol(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ll(i){return i>0?1:i<0?-1:0}function mg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function gg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hp(i,t){let e=su(i.i,i.x,i.y),n=su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hd(i,t,e,n){let s=su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function su(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ru=class{static triangulate(t,e,n=2){return eg(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gd(t),Vd(n,t);let a=t.length;e.forEach(Gd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vd(n,e[l]);let o=ru.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bs=class i extends ve{constructor(t=new ns([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_g,w,v=!1,T,M,x,S;if(g){w=g.getSpacedPoints(h),v=!0,u=!1;let st=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,st),M=new D,x=new D,S=new D}u||(m=0,p=0,f=0,_=0);let P=o.extractPoints(c),A=P.shape,N=P.holes;!Ls.isClockWise(A)&&(A=A.reverse());for(let st=0,St=N.length;st<St;st++){let vt=N[st];Ls.isClockWise(vt)&&(N[st]=vt.reverse())}function L(st){let vt=10000000000000001e-36,Pt=st[0];for(let yt=1;yt<=st.length;yt++){let Jt=yt%st.length,Ft=st[Jt],te=Ft.x-Pt.x,ee=Ft.y-Pt.y,de=te*te+ee*ee,U=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Pt.x),Math.abs(Pt.y)),Le=vt*U*U;if(de<=Le){st.splice(Jt,1),yt--;continue}Pt=Ft}}L(A),N.forEach(L);let V=N.length,G=A;for(let st=0;st<V;st++){let St=N[st];A=A.concat(St)}function j(st,St,vt){return St||jt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(St,vt)}let W=A.length;function at(st,St,vt){let Pt,yt,Jt,Ft=st.x-St.x,te=st.y-St.y,ee=vt.x-st.x,de=vt.y-st.y,U=Ft*Ft+te*te,Le=Ft*de-te*ee;if(Math.abs(Le)>Number.EPSILON){let re=Math.sqrt(U),xe=Math.sqrt(ee*ee+de*de),bt=St.x-te/re,Se=St.y+Ft/re,zt=vt.x-de/xe,qt=vt.y+ee/xe,R=((zt-bt)*de-(qt-Se)*ee)/(Ft*de-te*ee);Pt=bt+Ft*R-st.x,yt=Se+te*R-st.y;let b=Pt*Pt+yt*yt;if(b<=2)return new mt(Pt,yt);Jt=Math.sqrt(b/2)}else{let re=!1;Ft>Number.EPSILON?ee>Number.EPSILON&&(re=!0):Ft<-Number.EPSILON?ee<-Number.EPSILON&&(re=!0):Math.sign(te)===Math.sign(de)&&(re=!0),re?(Pt=-te,yt=Ft,Jt=Math.sqrt(U)):(Pt=Ft,yt=te,Jt=Math.sqrt(U/2))}return new mt(Pt/Jt,yt/Jt)}let K=[];for(let st=0,St=G.length,vt=St-1,Pt=st+1;st<St;st++,vt++,Pt++)vt===St&&(vt=0),Pt===St&&(Pt=0),K[st]=at(G[st],G[vt],G[Pt]);let B=[],X,Q=K.concat();for(let st=0,St=V;st<St;st++){let vt=N[st];X=[];for(let Pt=0,yt=vt.length,Jt=yt-1,Ft=Pt+1;Pt<yt;Pt++,Jt++,Ft++)Jt===yt&&(Jt=0),Ft===yt&&(Ft=0),X[Pt]=at(vt[Pt],vt[Jt],vt[Ft]);B.push(X),Q=Q.concat(X)}let _t;if(m===0)_t=Ls.triangulateShape(G,N);else{let st=[],St=[];for(let vt=0;vt<m;vt++){let Pt=vt/m,yt=p*Math.cos(Pt*Math.PI/2),Jt=f*Math.sin(Pt*Math.PI/2)+_;for(let Ft=0,te=G.length;Ft<te;Ft++){let ee=j(G[Ft],K[Ft],Jt);Tt(ee.x,ee.y,-yt),Pt===0&&st.push(ee)}for(let Ft=0,te=V;Ft<te;Ft++){let ee=N[Ft];X=B[Ft];let de=[];for(let U=0,Le=ee.length;U<Le;U++){let re=j(ee[U],X[U],Jt);Tt(re.x,re.y,-yt),Pt===0&&de.push(re)}Pt===0&&St.push(de)}}_t=Ls.triangulateShape(st,St)}let k=_t.length,q=f+_;for(let st=0;st<W;st++){let St=u?j(A[st],Q[st],q):A[st];v?(x.copy(T.normals[0]).multiplyScalar(St.x),M.copy(T.binormals[0]).multiplyScalar(St.y),S.copy(w[0]).add(x).add(M),Tt(S.x,S.y,S.z)):Tt(St.x,St.y,0)}for(let st=1;st<=h;st++)for(let St=0;St<W;St++){let vt=u?j(A[St],Q[St],q):A[St];v?(x.copy(T.normals[st]).multiplyScalar(vt.x),M.copy(T.binormals[st]).multiplyScalar(vt.y),S.copy(w[st]).add(x).add(M),Tt(S.x,S.y,S.z)):Tt(vt.x,vt.y,d/h*st)}for(let st=m-1;st>=0;st--){let St=st/m,vt=p*Math.cos(St*Math.PI/2),Pt=f*Math.sin(St*Math.PI/2)+_;for(let yt=0,Jt=G.length;yt<Jt;yt++){let Ft=j(G[yt],K[yt],Pt);Tt(Ft.x,Ft.y,d+vt)}for(let yt=0,Jt=N.length;yt<Jt;yt++){let Ft=N[yt];X=B[yt];for(let te=0,ee=Ft.length;te<ee;te++){let de=j(Ft[te],X[te],Pt);v?Tt(de.x,de.y+w[h-1].y,w[h-1].x+vt):Tt(de.x,de.y,d+vt)}}}ot(),xt();function ot(){let st=s.length/3;if(u){let St=0,vt=W*St;for(let Pt=0;Pt<k;Pt++){let yt=_t[Pt];Xt(yt[2]+vt,yt[1]+vt,yt[0]+vt)}St=h+m*2,vt=W*St;for(let Pt=0;Pt<k;Pt++){let yt=_t[Pt];Xt(yt[0]+vt,yt[1]+vt,yt[2]+vt)}}else{for(let St=0;St<k;St++){let vt=_t[St];Xt(vt[2],vt[1],vt[0])}for(let St=0;St<k;St++){let vt=_t[St];Xt(vt[0]+W*h,vt[1]+W*h,vt[2]+W*h)}}n.addGroup(st,s.length/3-st,0)}function xt(){let st=s.length/3,St=0;ut(G,St),St+=G.length;for(let vt=0,Pt=N.length;vt<Pt;vt++){let yt=N[vt];ut(yt,St),St+=yt.length}n.addGroup(st,s.length/3-st,1)}function ut(st,St){let vt=st.length;for(;--vt>=0;){let Pt=vt,yt=vt-1;yt<0&&(yt=st.length-1);for(let Jt=0,Ft=h+m*2;Jt<Ft;Jt++){let te=W*Jt,ee=W*(Jt+1),de=St+Pt+te,U=St+yt+te,Le=St+yt+ee,re=St+Pt+ee;At(de,U,Le,re)}}}function Tt(st,St,vt){l.push(st),l.push(St),l.push(vt)}function Xt(st,St,vt){Dt(st),Dt(St),Dt(vt);let Pt=s.length/3,yt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Qt(yt[0]),Qt(yt[1]),Qt(yt[2])}function At(st,St,vt,Pt){Dt(st),Dt(St),Dt(Pt),Dt(St),Dt(vt),Dt(Pt);let yt=s.length/3,Jt=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);Qt(Jt[0]),Qt(Jt[1]),Qt(Jt[3]),Qt(Jt[1]),Qt(Jt[2]),Qt(Jt[3])}function Dt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Qt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ll[s.type]().fromJSON(s)),new i(n,t.options)}},_g={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],f=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-d),new mt(u,1-f),new mt(_,1-g)]:[new mt(o,1-l),new mt(h,1-d),new mt(p,1-f),new mt(m,1-g)]}};function vg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ua=class i extends Rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fa=class i extends ve{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,u=new mt,p=new D,f=new D,_=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,f.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(f)}for(let y=0;y<=e;y++){let w=n+y*h*s,v=Math.sin(w),T=Math.cos(w);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*v,d.y=t[M].y,d.z=t[M].x*T,a.push(d.x,d.y,d.z),u.x=y/e,u.y=M/(t.length-1),o.push(u.x,u.y);let x=l[3*M+0]*v,S=l[3*M+1],P=l[3*M+0]*T;c.push(x,S,P)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let v=w+y*t.length,T=v,M=v+t.length,x=v+t.length+1,S=v+1;r.push(T,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var tn=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],f=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let w=0;w<c;w++){let v=w*d-r;f.push(v,-y,0),_.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,v=y+c*(g+1),T=y+1+c*(g+1),M=y+1+c*g;p.push(w,v,M),p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var We=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,p=[],f=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],w=g/n,v=a+w*o,T=t*Math.cos(v),M=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;d.x=-M*Math.cos(A),d.y=T,d.z=M*Math.sin(A),f.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(P+x,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=h[g][y+1],v=h[g][y],T=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&p.push(w,v,M),(g!==n-1||l<Math.PI)&&p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yi=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,p=new D,f=new D;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,y,v),l.push(y,w,v)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Oa=class i extends ve{constructor(t=new Pa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new mt,h=new D,d=[],u=[],p=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function _(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),y(),g()}function m(w){h=t.getPointAt(w/e,h);let v=a.normals[w],T=a.binormals[w];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*v.x+S*T.x,l.y=P*v.y+S*T.y,l.z=P*v.z+S*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=e;w++)for(let v=1;v<=s;v++){let T=(s+1)*(w-1)+(v-1),M=(s+1)*w+(v-1),x=(s+1)*w+v,S=(s+1)*(w-1)+v;f.push(T,M,S),f.push(M,x,S)}}function y(){for(let w=0;w<=e;w++)for(let v=0;v<=s;v++)c.x=w/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ll[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wd(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Xs={clone:Ws,merge:Sn},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nl=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ba=class extends ke{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Yn=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ul=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:r=t,o=2*e-n;break;case eu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:a=t,l=2*n-e;break;case eu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),_=f*f,m=_*f,g=-u*m+2*u*_-u*f,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*f+1,w=(-1-p)*m+(1.5+p)*_+.5*f,v=p*m-p*_;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+w*a[l+T]+v*a[d+T];return r}},Bl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},zl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kl=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(n-e)/(s-e),_=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*f;return r}let u=o*2,p=t-1;for(let f=0;f!==o;++f){let _=a[c+f],m=a[l+f],g=p*u+f*2,y=d[g],w=d[g+1],v=t*u+f*2,T=h[v],M=h[v+1],x=wg(n,e,y,T,s);r[f]=Gp(x,_,w,M,m)}return r}};function Gp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Gp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),cl(t.settings)&&(n.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case Qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;cl(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;cl(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&u0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let _=e[d+f];if(_!==e[u+f]||_!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=bl;var ss=class extends Gn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=pa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";var Gl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="number";var Vl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},za=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Gn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=pa;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$h=new ie,Yd=new D,Zd=new D,Ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yd),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hl=new D,ul=new dn,mi=new D,Ga=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hl,ul,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(hl,ul,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new D,Jd=new mt,$d=new mt,vn=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,$d),e.subVectors($d,Jd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var au=class extends Ha{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},Va=class extends wr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zs=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ou=class extends Ha{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lr=-90,cr=1,Tr=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new vn(lr,cr,t,e);r.layers=this.layers,this.add(r);let a=new vn(lr,cr,t,e);a.layers=this.layers,this.add(a);let o=new vn(lr,cr,t,e);o.layers=this.layers,this.add(o);let l=new vn(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new vn(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Yl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Eg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Eg(){this._document.hidden===!1&&this.reset()}var zu="\\[\\]\\.:\\/",Tg=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",Ag="[^"+zu.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",ku),Cg=/(WCOD+)?/.source.replace("WCOD",Ag),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Lg=new RegExp("^"+Rg+Cg+Pg+Ig+"$"),Dg=["material","materials","bones","map"],fl=["__proto__","constructor","prototype"],lu=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tg,"")}static parseTrackName(t){let e=Lg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(fl.includes(n)||fl.includes(e.objectIndex)||fl.includes(s)||fl.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=lu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);var qu=class qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var cu=qu;function Hu(i,t,e,n){let s=Ng(n);switch(e){case Ru:return i*t;case tc:return i*t/s.components*s.byteLength;case ec:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case Cu:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case ic:return i*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case sc:case ac:return Math.max(i,8)*Math.max(t,8)/2;case lc:case cc:case uc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:case Ka:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ng(i){switch(i){case Un:case wu:return{byteLength:1,components:1};case Rr:case Eu:case nn:return{byteLength:2,components:1};case Ql:case jl:return{byteLength:2,components:4};case li:case Kl:case Mn:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function um(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hg(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let f=1;f<u.length;f++){let _=u[p],m=u[f];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,u[p]=m)}u.length=p+1;for(let f=0,_=u.length;f<_;f++){let m=u[f];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,fx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dx=`#ifdef USE_ANISOTROPY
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,zx=`uniform sampler2D dfgLUT;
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
}`,kx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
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
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform float backgroundBlurriness;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Gg,alphahash_pars_fragment:Vg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:Zg,aomap_pars_fragment:Jg,batching_pars_vertex:$g,batching_vertex:Kg,begin_vertex:Qg,beginnormal_vertex:jg,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ax,color_fragment:ox,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:ux,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:_x,envmap_fragment:vx,envmap_common_pars_fragment:yx,envmap_pars_fragment:Mx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Dx,envmap_vertex:bx,fog_vertex:wx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Ix,lights_pars_begin:Lx,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ox,lights_physical_fragment:Bx,lights_physical_pars_fragment:zx,lights_fragment_begin:kx,lights_fragment_maps:Hx,lights_fragment_end:Gx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:Zx,map_pars_fragment:Jx,map_particle_fragment:$x,map_particle_pars_fragment:Kx,metalnessmap_fragment:Qx,metalnessmap_pars_fragment:jx,morphinstance_vertex:t_,morphcolor_vertex:e_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:r_,normal_fragment_maps:a_,normal_pars_fragment:o_,normal_pars_vertex:l_,normal_vertex:c_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:x_,project_vertex:__,dithering_fragment:v_,dithering_pars_fragment:y_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:w_,shadowmap_vertex:E_,shadowmask_pars_fragment:T_,skinbase_vertex:A_,skinning_pars_vertex:R_,skinning_vertex:C_,skinnormal_vertex:P_,specularmap_fragment:I_,specularmap_pars_fragment:L_,tonemapping_fragment:D_,tonemapping_pars_fragment:N_,transmission_fragment:U_,transmission_pars_fragment:F_,uv_pars_fragment:O_,uv_pars_vertex:B_,uv_vertex:z_,worldpos_vertex:k_,background_vert:H_,background_frag:G_,backgroundCube_vert:V_,backgroundCube_frag:W_,cube_vert:X_,cube_frag:q_,depth_vert:Y_,depth_frag:Z_,distance_vert:J_,distance_frag:$_,equirect_vert:K_,equirect_frag:Q_,linedashed_vert:j_,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:av,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:_v,sprite_vert:vv,sprite_frag:yv},so=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Fi});r.uniforms.tEquirect.value=e;let a=new Yt(s,r),o=e.minFilter;return e.minFilter===Gs&&(e.minFilter=Rn),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Yt(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(i,t,e){return new so(i,{minFilter:Gs,generateMipmaps:t,type:nn,colorSpace:Ds,depthBuffer:e})}function Pr(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:en,blending:Fi,depthTest:!1,depthWrite:!1})}function Wp(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xp(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mv=256,qp=256,Sv=512,Ju=class{constructor(t){this._cubeMapGenerator=new Fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(to(6/r),16),Mv),o=Math.min(2*a,qp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oc(a,!1,!1),n.texture.minFilter=Rn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(to(s),qp),Sv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bv(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},bi={basic:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Sn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Sn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Sn([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Sn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Sn([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Sn([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Sn([Nt.common,Nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Sn([Nt.lights,Nt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};bi.physical={uniforms:Sn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Nc={r:0,b:0,g:0},wv=new ie,fm=new se;fm.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,f=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Bi||x===os||x===Xa||x===qa)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new Ju(i)),x.renderTarget=f.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let M=!1,x=_(T);x===null?w(a,o):x&&x.isColor&&(w(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new Yt(new ts(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Ws(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=me.getTransfer(x.colorSpace)!==be,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Yt(new tn(2,2),new Ae({name:"BackgroundMaterial",uniforms:Ws(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,M){T.getRGB(Nc,Bu(i)),e.buffers.color.setClear(Nc.r,Nc.g,Nc.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:g,addToRenderList:y,dispose:v}}function Tv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,z,L,V,G){let j=!1,W=d(N,V,L,z);r!==W&&(r=W,c(r.object)),j=p(N,V,L,G),j&&f(N,V,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(N,z,L,V),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,z,L,V){let G=V.wireframe===!0,j=n[z.id];j===void 0&&(j={},n[z.id]=j);let W=N.isInstancedMesh===!0?N.id:0,at=j[W];at===void 0&&(at={},j[W]=at);let K=at[L.id];K===void 0&&(K={},at[L.id]=K);let B=K[G];return B===void 0&&(B=u(l()),K[G]=B),B}function u(N){let z=[],L=[],V=[];for(let G=0;G<e;G++)z[G]=0,L[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:V,object:N,attributes:{},index:null}}function p(N,z,L,V){let G=r.attributes,j=z.attributes,W=0,at=L.getAttributes();for(let K in at)if(at[K].location>=0){let X=G[K],Q=j[K];if(Q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function f(N,z,L,V){let G={},j=z.attributes,W=0,at=L.getAttributes();for(let K in at)if(at[K].location>=0){let X=j[K];X===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(X=N.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),G[K]=Q,W++}r.attributes=G,r.attributesNum=W,r.index=V}function _(){let N=r.newAttributes;for(let z=0,L=N.length;z<L;z++)N[z]=0}function m(N){g(N,0)}function g(N,z){let L=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;L[N]=1,V[N]===0&&(i.enableVertexAttribArray(N),V[N]=1),G[N]!==z&&(i.vertexAttribDivisor(N,z),G[N]=z)}function y(){let N=r.newAttributes,z=r.enabledAttributes;for(let L=0,V=z.length;L<V;L++)z[L]!==N[L]&&(i.disableVertexAttribArray(L),z[L]=0)}function w(N,z,L,V,G,j,W){W===!0?i.vertexAttribIPointer(N,z,L,G,j):i.vertexAttribPointer(N,z,L,V,G,j)}function v(N,z,L,V){_();let G=V.attributes,j=L.getAttributes(),W=z.defaultAttributeValues;for(let at in j){let K=j[at];if(K.location>=0){let B=G[at];if(B===void 0&&(at==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),at==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let X=B.normalized,Q=B.itemSize,_t=t.get(B);if(_t===void 0)continue;let k=_t.buffer,q=_t.type,ot=_t.bytesPerElement,xt=q===i.INT||q===i.UNSIGNED_INT||B.gpuType===Kl;if(B.isInterleavedBufferAttribute){let ut=B.data,Tt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Xt=B.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let At=0;At<K.locationSize;At++)g(K.location+At,ut.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let At=0;At<K.locationSize;At++)m(K.location+At);i.bindBuffer(i.ARRAY_BUFFER,k);for(let At=0;At<K.locationSize;At++)w(K.location+At,Q/K.locationSize,q,X,Tt*ot,(Xt+Q/K.locationSize*At)*ot,xt)}else{if(B.isInstancedBufferAttribute){for(let ut=0;ut<K.locationSize;ut++)g(K.location+ut,B.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ut=0;ut<K.locationSize;ut++)m(K.location+ut);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ut=0;ut<K.locationSize;ut++)w(K.location+ut,Q/K.locationSize,q,X,Q*ot,Q/K.locationSize*ut*ot,xt)}}else if(W!==void 0){let X=W[at];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(K.location,X);break;case 3:i.vertexAttrib3fv(K.location,X);break;case 4:i.vertexAttrib4fv(K.location,X);break;default:i.vertexAttrib1fv(K.location,X)}}}}y()}function T(){P();for(let N in n){let z=n[N];for(let L in z){let V=z[L];for(let G in V){let j=V[G];for(let W in j)h(j[W].object),delete j[W];delete V[G]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let L in z){let V=z[L];for(let G in V){let j=V[G];for(let W in j)h(j[W].object),delete j[W];delete V[G]}}delete n[N.id]}function x(N){for(let z in n){let L=n[z];for(let V in L){let G=L[V];if(G[N.id]===void 0)continue;let j=G[N.id];for(let W in j)h(j[W].object),delete j[W];delete G[N.id]}}}function S(N){for(let z in n){let L=n[z],V=N.isInstancedMesh===!0?N.id:0,G=L[V];if(G!==void 0){for(let j in G){let W=G[j];for(let at in W)h(W[at].object),delete W[at];delete G[j]}delete L[V],Object.keys(L).length===0&&delete n[z]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Av(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Un&&x!==Mn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:T,samples:M}}function Cv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,w=y*4,v=g.clippingState||null;l.value=v,v=h(f,u,w,p);for(let T=0;T!==w;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,f){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,f!==!0||m===null){let g=p+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,v=p;w!==_;++w,v+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Yp=256,Pv=3,Iv=20,dm=256,pm=16,Lv=3,Dv=new D,Nv=new Lt,Bc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Nv));let m=new Tr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yp,to(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===os?this._setSize(t.image.length===0?Yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),n=Math.log2(t)-Pv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Fv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ov());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Uv(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function Fv(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function Ov(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iv}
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
	`)}function Bv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Xa||p===qa)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let _=new so(f.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Xa||p===qa,_=p===Bi||p===os;if(f||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Bc(i)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return f&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Bc(i)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Xa?u.mapping=Bi:p===qa&&(u.mapping=os),u}function l(u){let p=0,f=6;for(let _=0;_<f;_++)u[_]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function zv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function kv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(f){let _=f.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(f){let _=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,w=m.count>=65535?xr:Ki,v=new w(Math.ceil(y/3)*6,1),T=v.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,P=0;S<y;S+=3){let A=x[S+0],N=x[S+1],z=x[S+2];T[P++]=A,T[P++]=N,T[P++]=N,T[P++]=z,T[P++]=z,T[P++]=A}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let P=x+0,A=x+1,N=x+2;T[S++]=P,T[S++]=A,T[S++]=A,T[S++]=N,T[S++]=N,T[S++]=P}}v.version=g;let M=r.get(f);M&&t.remove(M),r.set(f,v)}function u(f){let _=r.get(f);if(_){let m=f.index;m!==null&&_.version<m.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Hv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vv(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;p===!0&&(w=1),f===!0&&(w=2),_===!0&&(w=3);let v=o.attributes.position.count*w,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*T*4*d),x=new xa(M,v,T,d);x.type=Mn,x.needsUpdate=!0;let S=w*4;for(let A=0;A<d;A++){let N=m[A],z=g[A],L=y[A],V=v*T*4*A;for(let G=0;G<N.count;G++){let j=G*S;p===!0&&(s.fromBufferAttribute(N,G),M[V+j+0]=s.x,M[V+j+1]=s.y,M[V+j+2]=s.z,M[V+j+3]=0),f===!0&&(s.fromBufferAttribute(z,G),M[V+j+4]=s.x,M[V+j+5]=s.y,M[V+j+6]=s.z,M[V+j+7]=0),_===!0&&(s.fromBufferAttribute(L,G),M[V+j+8]=s.x,M[V+j+9]=s.y,M[V+j+10]=s.z,M[V+j+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new mt(v,T)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Xv={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[_u]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function qv(i,t,e,n,s,r){let a=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Yt(h,d),p=new zs(-1,1,1,-1,0,1),f=null,_=null,m=!1,g,y=null,w=[],v=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<w.length;S++){let P=w[S];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){w=M,v=w.length>0&&w[0].isRenderPass===!0;let x=a.width,S=a.height;w.length>0&&o===null&&(o=new Xe(x,S,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(x,S,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ni(x,S),r===!0&&(c.format=Mi,c.type=Vs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<w.length;A++){let N=w[A];N.setSize&&N.setSize(x,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Zn&&w.length===0)return!1;if(y=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return v===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let P=a,A=o;for(let N=0;N<w.length;N++){let z=w[N];z.enabled!==!1&&(z.render(M,A,P,S),z.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(f!==M.outputColorSpace||_!==M.toneMapping){f=M.outputColorSpace,_=M.toneMapping,d.defines={},me.getTransfer(f)===be&&(d.defines.SRGB_TRANSFER="");let N=Xv[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(u,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var mm=new Cn,gm=new Ni(1,1),xm=new Ea(1),_m=new xa,vm=new Tl,ym=new wa,Zp=[],Jp=[],$p=new Float32Array(16),Kp=new Float32Array(9),Qp=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kc(i,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Kv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),rn(e,n)}}function Qv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Kp.set(n),i.uniformMatrix3fv(this.addr,!1,Kp),rn(e,n)}}function jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),rn(e,n)}}function ty(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Hc(i){return i.version===0&&(i.compareFunction=Lu,i.needsUpdate=!0),i}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hc(gm):r=mm,e.setTexture2D(t||r,s)}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vm,s)}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hc(xm):r=ym,e.setTextureCube(t||r,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_m,s)}function fy(i){switch(i){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return $v;case 35674:return Kv;case 35675:return Qv;case 35676:return jv;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function dy(i,t){i.uniform1fv(this.addr,t)}function py(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function my(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function gy(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function xy(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _y(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vy(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yy(i,t){i.uniform1iv(this.addr,t)}function My(i,t){i.uniform2iv(this.addr,t)}function Sy(i,t){i.uniform3iv(this.addr,t)}function by(i,t){i.uniform4iv(this.addr,t)}function wy(i,t){i.uniform1uiv(this.addr,t)}function Ey(i,t){i.uniform2uiv(this.addr,t)}function Ty(i,t){i.uniform3uiv(this.addr,t)}function Ay(i,t){i.uniform4uiv(this.addr,t)}function Ry(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hc(gm):a=mm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cy(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vm,r[a])}function Py(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hc(xm):a=ym;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Iy(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_m,r[a])}function Ly(i){switch(i){case 5126:return dy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return _y;case 35676:return vy;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return Sy;case 35669:case 35673:return by;case 5125:return wy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Iy}}var $u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fy(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function jp(i,t){i.seq.push(t),i.map[t.id]=t}function Dy(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),a=Yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jp(e,c===void 0?new $u(o,i,t):new Ku(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Qu(o),jp(e,d)),e=d}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ny=37297,Uy=0;function Fy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var em=new se;function Oy(i){me._getMatrix(em,me.workingColorSpace,i);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fy(i.getShaderSource(t),o)}else return r}function By(i,t){let e=Oy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zy={[mu]:"Linear",[gu]:"Reinhard",[xu]:"Cineon",[_u]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[vu]:"Custom"};function ky(i,t){let e=zy[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new D;function Hy(){me.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Vy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function io(i){return i!==""}function im(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(Xy,qy)}function qy(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(Yy,Zy)}function Zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Jy={[ks]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function $y(i){return Jy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ky={[os]:"ENVMAP_MODE_REFRACTION"};function Qy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ky[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jy={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function t1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jy[i.combine]||"ENVMAP_BLENDING_NONE"}function e1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$y(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qy(e),d=t1(e),u=Gy(e),p=Vy(r),f=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(io).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(io).join(`
`),m.length>0&&(m+=`
`)):(_=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?he.tonemapping_pars_fragment:"",e.toneMapping!==Zn?ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,By("linearToOutputTexel",e.outputColorSpace),Hy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),a=ju(a),a=im(a,e),a=sm(a,e),o=ju(o),o=im(o,e),o=sm(o,e),a=rm(a),o=rm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+a,w=g+m+o,v=tm(s,s.VERTEX_SHADER,y),T=tm(s,s.FRAGMENT_SHADER,w);s.attachShader(f,v),s.attachShader(f,T),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",z=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(T)||"",V=N.trim(),G=z.trim(),j=L.trim(),W=!0,at=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,v,T);else{let K=nm(s,v,"vertex"),B=nm(s,T,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+K+`
`+B)}else V!==""?$t("WebGLProgram: Program Info Log:",V):(G===""||j==="")&&(at=!1);at&&(A.diagnostics={runnable:W,programLog:V,vertexShader:{log:G,prefix:_},fragmentShader:{log:j,prefix:m}})}s.deleteShader(v),s.deleteShader(T),x=new Cr(s,f),S=Wy(s,f)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(f,Ny)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uy++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=v,this.fragmentShader=T,this}var n1=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ef(t),e.set(t,n)),n}},ef=class{constructor(t){this.id=n1++,this.code=t,this.usedTimes=0}};function i1(i){return i===ls||i===Ka||i===Qa}function s1(i,t,e,n,s,r){let a=new _a,o=new tf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,S,P,A,N,z){let L=A.fog,V=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||G,j),at=u[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let B=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,X=B!==void 0?B.length:0,Q=0;V.morphAttributes.position!==void 0&&(Q=1),V.morphAttributes.normal!==void 0&&(Q=2),V.morphAttributes.color!==void 0&&(Q=3);let _t,k,q,ot;if(at){let It=bi[at];_t=It.vertexShader,k=It.fragmentShader}else{_t=x.vertexShader,k=x.fragmentShader;let It=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,It,ce),q=It.id,ot=ce.id}let xt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Xt=N.isBatchedMesh===!0,At=!!x.map,Dt=!!x.matcap,Qt=!!W,st=Qt&&W.isPMREMTexture===!0,St=!!x.aoMap,vt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Jt=!!x.displacementMap,Ft=!!x.emissiveMap,te=!!x.metalnessMap,ee=!!x.roughnessMap,de=x.anisotropy>0,U=x.clearcoat>0,Le=x.diffuseRoughness>0,re=x.dispersion>0,xe=x.retroreflectivity>0,bt=x.iridescence>0,Se=x.sheen>0,zt=x.transmission>0,qt=de&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,Y=U&&!!x.clearcoatRoughnessMap,ft=Le&&!!x.diffuseRoughnessMap,it=bt&&!!x.iridescenceMap,Et=bt&&!!x.iridescenceThicknessMap,I=Se&&!!x.sheenColorMap,F=Se&&!!x.sheenRoughnessMap,H=!!x.specularMap,nt=!!x.specularColorMap,ct=!!x.specularIntensityMap,C=zt&&!!x.transmissionMap,Z=zt&&!!x.thicknessMap,et=!!x.gradientMap,ht=!!x.alphaMap,dt=x.alphaTest>0,Mt=!!x.alphaHash,Vt=!!x.extensions,pt=Zn;x.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let ae=st?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ht={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:_t,fragmentShader:k,defines:x.defines,customVertexShaderID:q,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Xt,batchingColor:Xt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Dt,envMap:Qt,envMapMode:Qt&&W.mapping,envMapPMREM:st,envMapMaxLod:st?ae.length-1:null,envMapSize:st?ae[0].width:null,aoMap:St,lightMap:vt,bumpMap:Pt,normalMap:yt,displacementMap:Jt,emissiveMap:Ft,normalMapObjectSpace:yt&&x.normalMapType===bp,normalMapTangentSpace:yt&&x.normalMapType===ja,packedNormalMap:yt&&x.normalMapType===ja&&i1(x.normalMap.format),metalnessMap:te,roughnessMap:ee,anisotropy:de,anisotropyMap:qt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:Le,diffuseRoughnessMap:ft,dispersion:re,retroreflection:xe,iridescence:bt,iridescenceMap:it,iridescenceThicknessMap:Et,sheen:Se,sheenColorMap:I,sheenRoughnessMap:F,specularMap:H,specularColorMap:nt,specularIntensityMap:ct,transmission:zt,transmissionMap:C,thicknessMap:Z,gradientMap:et,opaque:x.transparent===!1&&x.blending===Oi&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:dt,alphaHash:Mt,combine:x.combine,mapUv:At&&p(x.map.channel),aoMapUv:St&&p(x.aoMap.channel),lightMapUv:vt&&p(x.lightMap.channel),bumpMapUv:Pt&&p(x.bumpMap.channel),normalMapUv:yt&&p(x.normalMap.channel),displacementMapUv:Jt&&p(x.displacementMap.channel),emissiveMapUv:Ft&&p(x.emissiveMap.channel),metalnessMapUv:te&&p(x.metalnessMap.channel),roughnessMapUv:ee&&p(x.roughnessMap.channel),anisotropyMapUv:qt&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:I&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(x.sheenRoughnessMap.channel),specularMapUv:H&&p(x.specularMap.channel),specularColorMapUv:nt&&p(x.specularColorMap.channel),specularIntensityMapUv:ct&&p(x.specularIntensityMap.channel),transmissionMapUv:C&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:ht&&p(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(yt||de),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(At||ht),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=u[x.type],P;if(S){let A=bi[S];P=Xs.clone(A.uniforms)}else P=x.uniforms;return P}function w(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new e1(i,S,x,s),c.push(P),h.set(S,P)),P}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:M}}function r1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function om(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,_,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:p,material:f,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=f,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,p,f,_,m,g,y){y.reversedDepth===!0&&(m=-m);let w=o(u,p,f,_,m,g);f.transmission>0?n.push(w):f.transparent===!0?s.push(w):e.push(w)}function c(u,p,f,_,m,g){let y=o(u,p,f,_,m,g);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,p){e.length>1&&e.sort(u||a1),n.length>1&&n.sort(p||om),s.length>1&&s.sort(p||om)}function d(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function o1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lm,i.set(n,[a])):s>=r.length?(a=new lm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Lt};break;case"SpotLight":e={position:new D,direction:new D,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function c1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h1=0;function u1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f1(i){let t=new l1,e=c1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ie,a=new ie;function o(c){let h=0,d=0,u=0,p=0,f=0,_=0,m=0,g=0,y=0,w=0,v=0,T=0,M=0,x=0,S=0,P=0;c.sort(u1);for(let N=0,z=c.length;N<z;N++){let L=c[N],V=L.color,G=L.intensity,j=L.distance,W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ls?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*G,d+=V.g*G,u+=V.b*G;else if(L.isSunLight){let at=t.get(L);if(at.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,B=e.get(L);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[f]=B,n.sunShadowMap[f]=W;let X=K.getViewportCount();for(let Q=0;Q<X;Q++)n.sunShadowMatrix[_+Q]=K.getMatrix(Q),n.sunShadowCascade[_+Q]=K._cascadeData[Q];_+=X,f++}n.sun[p]=at,p++}else if(L.isDirectionalLight){let at=t.get(L);if(at.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,B=e.get(L);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=at,m++}else if(L.isSpotLight){let at=t.get(L);at.position.setFromMatrixPosition(L.matrixWorld),at.color.copy(V).multiplyScalar(G),at.distance=j,at.coneCos=Math.cos(L.angle),at.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),at.decay=L.decay,n.spot[y]=at;let K=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,K.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[y]=K.matrix,L.castShadow){let B=e.get(L);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=W,x++}y++}else if(L.isRectAreaLight){let at=t.get(L);at.color.copy(V).multiplyScalar(G),at.halfWidth.set(L.width*.5,0,0),at.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=at,w++}else if(L.isPointLight){let at=t.get(L);if(at.color.copy(L.color).multiplyScalar(L.intensity),at.distance=L.distance,at.decay=L.decay,L.castShadow){let K=L.shadow,B=e.get(L);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=at,g++}else if(L.isHemisphereLight){let at=t.get(L);at.skyColor.copy(L.color).multiplyScalar(G),at.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[v]=at,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==w||A.hemiLength!==v||A.numSunShadows!==f||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=v,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=w,A.hemiLength=v,A.numSunShadows=f,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=S,n.version=h1++)}function l(c,h){let d=0,u=0,p=0,f=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(v.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function cm(i){let t=new f1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cm(i),t.set(s,[o])):r>=a.length?(o=new cm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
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
}`,g1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],x1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],hm=new ie,no=new D,Zu=new D;function _1(i,t,e){let n=new Qi,s=new mt,r=new mt,a=new fe,o=new Ul,l=new Fl,c={},h=e.maxTextureSize,d={[as]:en,[en]:as,[He]:He},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new ve;f.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yt(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===jd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Fi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(G=>G.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,G=M.length;V<G;V++){let j=M[V],W=j.shadow;if(W===void 0){$t("WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let at=W.getFrameExtents();s.multiply(at),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,W.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=K,W.map===null||L===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ar){if(j.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Xe(s.x,s.y,{format:ls,type:nn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),W.map.texture.name=j.name+".shadowMap",W.map.depthTexture=new Ni(s.x,s.y,Mn),W.map.depthTexture.name=j.name+".shadowMapDepth",W.map.depthTexture.format=xi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ze,W.map.depthTexture.magFilter=ze}else j.isPointLight?(W.map=new so(s.x),W.map.depthTexture=new Ea(s.x,li)):(W.map=new Xe(s.x,s.y),W.map.depthTexture=new Ni(s.x,s.y,li)),W.map.depthTexture.name=j.name+".shadowMap",W.map.depthTexture.format=xi,this.type===ks?(W.map.depthTexture.compareFunction=K?Iu:Pu,W.map.depthTexture.minFilter=Rn,W.map.depthTexture.magFilter=Rn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ze,W.map.depthTexture.magFilter=ze);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let B=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();j.isPointLight!==!0&&W.updateMatrices(j,S);let X=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Q=0;Q<B;Q++){let _t=W.getCamera(Q);if(j.isPointLight){let k=W.camera,q=W.matrix,ot=j.distance||k.far;ot!==k.far&&(k.far=ot,k.updateProjectionMatrix()),no.setFromMatrixPosition(j.matrixWorld),k.position.copy(no),Zu.copy(k.position),Zu.add(g1[Q]),k.up.copy(x1[Q]),k.lookAt(Zu),k.updateMatrixWorld(),q.makeTranslation(-no.x,-no.y,-no.z),hm.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W._frustum.setFromProjectionMatrix(hm,k.coordinateSystem,k.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(W.map),i.clear());let k=W.getViewport(Q);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),z.viewport(a)}n=W.getFrustum(Q),v(x,S,_t,j,X,this.type)}W.isPointLightShadow!==!0&&this.type===Ar&&y(W,S),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,A,N)};function y(M,x){let S=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xe(s.x,s.y,{format:ls,type:nn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,p,_,null)}function w(M,x,S,P){let A=null,N=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=A.uuid,L=x.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let G=V[L];G===void 0&&(G=A.clone(),V[L]=G,x.addEventListener("dispose",T)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Ar?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=i.properties.get(A);z.light=S}return A}function v(M,x,S,P,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Ar)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let V=t.update(M),G=M.material;if(Array.isArray(G)){let j=V.groups;for(let W=0,at=j.length;W<at;W++){let K=j[W],B=G[K.materialIndex];if(B&&B.visible){let X=w(M,B,P,N);M.onBeforeShadow(i,M,x,S,V,X,K),i.renderBufferDirect(S,null,V,X,M,K),M.onAfterShadow(i,M,x,S,V,X,K)}}}else if(G.visible){let j=w(M,G,P,N);M.onBeforeShadow(i,M,x,S,V,j,null),i.renderBufferDirect(S,null,V,j,M,null),M.onAfterShadow(i,M,x,S,V,j,null)}}let L=M.children;for(let V=0,G=L.length;V<G;V++)v(L[V],x,S,P,A,N)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let P=c[S],A=M.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function v1(i,t){function e(){let C=!1,Z=new fe,et=null,ht=new fe(0,0,0,0);return{setMask:function(dt){et!==dt&&!C&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){C=dt},setClear:function(dt,Mt,Vt,pt,ae){ae===!0&&(dt*=pt,Mt*=pt,Vt*=pt),Z.set(dt,Mt,Vt,pt),ht.equals(Z)===!1&&(i.clearColor(dt,Mt,Vt,pt),ht.copy(Z))},reset:function(){C=!1,et=null,ht.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,et=null,ht=null,dt=null;return{setReversed:function(Mt){if(Z!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Z=Mt;let pt=dt;dt=null,this.setClear(pt)}},getReversed:function(){return Z},setTest:function(Mt){Mt?ut(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Mt){et!==Mt&&!C&&(i.depthMask(Mt),et=Mt)},setFunc:function(Mt){if(Z&&(Mt=Np[Mt]),ht!==Mt){switch(Mt){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Mt}},setLocked:function(Mt){C=Mt},setClear:function(Mt){dt!==Mt&&(dt=Mt,Z&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){C=!1,et=null,ht=null,dt=null,Z=!1}}}function s(){let C=!1,Z=null,et=null,ht=null,dt=null,Mt=null,Vt=null,pt=null,ae=null;return{setTest:function(Ht){C||(Ht?ut(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Ht){Z!==Ht&&!C&&(i.stencilMask(Ht),Z=Ht)},setFunc:function(Ht,It,ce){(et!==Ht||ht!==It||dt!==ce)&&(i.stencilFunc(Ht,It,ce),et=Ht,ht=It,dt=ce)},setOp:function(Ht,It,ce){(Mt!==Ht||Vt!==It||pt!==ce)&&(i.stencilOp(Ht,It,ce),Mt=Ht,Vt=It,pt=ce)},setLocked:function(Ht){C=Ht},setClear:function(Ht){ae!==Ht&&(i.clearStencil(Ht),ae=Ht)},reset:function(){C=!1,Z=null,et=null,ht=null,dt=null,Mt=null,Vt=null,pt=null,ae=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],_=null,m=!1,g=null,y=null,w=null,v=null,T=null,M=null,x=null,S=new Lt(0,0,0),P=0,A=!1,N=null,z=null,L=null,V=null,G=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,at=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=at>=1):K.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=at>=2);let B=null,X={},Q=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),k=new fe().fromArray(Q),q=new fe().fromArray(_t);function ot(C,Z,et,ht){let dt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(C,Mt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<et;Vt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Z+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return Mt}let xt={};xt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(ur),yt(!1),Jt(hu),ut(i.CULL_FACE),vt(Fi);function ut(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Tt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Xt(C,Z){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[C]===Z?!1:(i.bindFramebuffer(C,Z),u[C]=Z,!0)}function At(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Dt(C,Z){let et=f,ht=!1;if(C){et=p.get(Z),et===void 0&&(et=[],p.set(Z,et));let dt=C.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Vt=dt.length;Mt<Vt;Mt++)et[Mt]=i.COLOR_ATTACHMENT0+Mt;et.length=dt.length,ht=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ht=!0);ht&&i.drawBuffers(et)}function Qt(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let st={[Hs]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};st[ip]=i.MIN,st[sp]=i.MAX;let St={[rp]:i.ZERO,[ap]:i.ONE,[op]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(C,Z,et,ht,dt,Mt,Vt,pt,ae,Ht){if(C===Fi){m===!0&&(Tt(i.BLEND),m=!1);return}if(m===!1&&(ut(i.BLEND),m=!0),C!==tp){if(C!==g||Ht!==A){if((y!==Hs||T!==Hs)&&(i.blendEquation(i.FUNC_ADD),y=Hs,T=Hs),Ht)switch(C){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",C);break}else switch(C){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",C);break}w=null,v=null,M=null,x=null,S.set(0,0,0),P=0,g=C,A=Ht}return}dt=dt||Z,Mt=Mt||et,Vt=Vt||ht,(Z!==y||dt!==T)&&(i.blendEquationSeparate(st[Z],st[dt]),y=Z,T=dt),(et!==w||ht!==v||Mt!==M||Vt!==x)&&(i.blendFuncSeparate(St[et],St[ht],St[Mt],St[Vt]),w=et,v=ht,M=Mt,x=Vt),(pt.equals(S)===!1||ae!==P)&&(i.blendColor(pt.r,pt.g,pt.b,ae),S.copy(pt),P=ae),g=C,A=!1}function Pt(C,Z){C.side===He?Tt(i.CULL_FACE):ut(i.CULL_FACE);let et=C.side===en;Z&&(et=!et),yt(et),C.blending===Oi&&C.transparent===!1?vt(Fi):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ht=C.stencilWrite;o.setTest(ht),ht&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),te(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Jt(C){C!==Kd?(ut(i.CULL_FACE),C!==z&&(C===hu?i.cullFace(i.BACK):C===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),z=C}function Ft(C){C!==L&&(W&&i.lineWidth(C),L=C)}function te(C,Z,et){C?(ut(i.POLYGON_OFFSET_FILL),(V!==Z||G!==et)&&(V=Z,G=et,a.getReversed()&&(Z=-Z,et=-et),i.polygonOffset(Z,et))):Tt(i.POLYGON_OFFSET_FILL)}function ee(C){C?ut(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function de(C){C===void 0&&(C=i.TEXTURE0+j-1),B!==C&&(i.activeTexture(C),B=C)}function U(C,Z,et){et===void 0&&(B===null?et=i.TEXTURE0+j-1:et=B);let ht=X[et];ht===void 0&&(ht={type:void 0,texture:void 0},X[et]=ht),(ht.type!==C||ht.texture!==Z)&&(B!==et&&(i.activeTexture(et),B=et),i.bindTexture(C,Z||xt[C]),ht.type=C,ht.texture=Z)}function Le(){let C=X[B];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function bt(){try{i.texSubImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function Se(){try{i.texSubImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function R(){try{i.texStorage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function b(){try{i.texStorage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function Y(){try{i.texImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function ft(){try{i.texImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function it(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function Et(C,Z){d[C]!==Z&&(i.pixelStorei(C,Z),d[C]=Z)}function I(C){k.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),k.copy(C))}function F(C){q.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),q.copy(C))}function H(C,Z){let et=c.get(Z);et===void 0&&(et=new WeakMap,c.set(Z,et));let ht=et.get(C);ht===void 0&&(ht=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,ht,ht),et.set(C,ht))}function nt(C,Z,et){let dt=c.get(Z).get(C);l[dt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,et),l[dt]=et)}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,X={},u={},l={},p=new WeakMap,f=[],_=null,m=!1,g=null,y=null,w=null,v=null,T=null,M=null,x=null,S=new Lt(0,0,0),P=0,A=!1,N=null,z=null,L=null,V=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Tt,bindFramebuffer:Xt,getBoundFramebuffer:At,drawBuffers:Dt,useProgram:Qt,setBlending:vt,setMaterial:Pt,setFlipSided:yt,setCullFace:Jt,setLineWidth:Ft,setPolygonOffset:te,setScissorTest:ee,activeTexture:de,bindTexture:U,unbindTexture:Le,compressedTexImage2D:re,compressedTexImage3D:xe,texImage2D:Y,texImage3D:ft,pixelStorei:Et,getParameter:it,updateUBOMapping:H,uniformBlockBinding:nt,texStorage2D:R,texStorage3D:b,texSubImage2D:bt,texSubImage3D:Se,compressedTexSubImage2D:zt,compressedTexSubImage3D:qt,scissor:I,viewport:F,reset:ct}}function y1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,_=new FinalizationRegistry(R=>f.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):ga("canvas")}function y(R,b,Y){let ft=1,it=qt(R);if((it.width>Y||it.height>Y)&&(ft=Y/Math.max(it.width,it.height)),ft<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Et=Math.floor(ft*it.width),I=Math.floor(ft*it.height);u===void 0&&(u=g(Et,I));let F=b?g(Et,I):u;return F.width=Et,F.height=I,F.getContext("2d").drawImage(R,0,0,Et,I),$t("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Et+"x"+I+")."),F}else return"data"in R&&$t("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function w(R){return R.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,Y,ft,it,Et=!1){if(R!==null){if(i[R]!==void 0)return i[R];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let I;ft&&(I=t.get("EXT_texture_norm16"),I||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=b;if(b===i.RED&&(Y===i.FLOAT&&(F=i.R32F),Y===i.HALF_FLOAT&&(F=i.R16F),Y===i.UNSIGNED_BYTE&&(F=i.R8),Y===i.UNSIGNED_SHORT&&I&&(F=I.R16_EXT),Y===i.SHORT&&I&&(F=I.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(F=i.R8UI),Y===i.UNSIGNED_SHORT&&(F=i.R16UI),Y===i.UNSIGNED_INT&&(F=i.R32UI),Y===i.BYTE&&(F=i.R8I),Y===i.SHORT&&(F=i.R16I),Y===i.INT&&(F=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(F=i.RG32F),Y===i.HALF_FLOAT&&(F=i.RG16F),Y===i.UNSIGNED_BYTE&&(F=i.RG8),Y===i.UNSIGNED_SHORT&&I&&(F=I.RG16_EXT),Y===i.SHORT&&I&&(F=I.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(F=i.RG8UI),Y===i.UNSIGNED_SHORT&&(F=i.RG16UI),Y===i.UNSIGNED_INT&&(F=i.RG32UI),Y===i.BYTE&&(F=i.RG8I),Y===i.SHORT&&(F=i.RG16I),Y===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(F=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(F=i.RGB16UI),Y===i.UNSIGNED_INT&&(F=i.RGB32UI),Y===i.BYTE&&(F=i.RGB8I),Y===i.SHORT&&(F=i.RGB16I),Y===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),Y===i.UNSIGNED_INT&&(F=i.RGBA32UI),Y===i.BYTE&&(F=i.RGBA8I),Y===i.SHORT&&(F=i.RGBA16I),Y===i.INT&&(F=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_SHORT&&I&&(F=I.RGB16_EXT),Y===i.SHORT&&I&&(F=I.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),b===i.RGBA){let H=Et?ma:me.getTransfer(it);Y===i.FLOAT&&(F=i.RGBA32F),Y===i.HALF_FLOAT&&(F=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(F=H===be?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&I&&(F=I.RGBA16_EXT),Y===i.SHORT&&I&&(F=I.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function x(R,b){let Y;return R?b===null||b===li||b===Vs?Y=i.DEPTH24_STENCIL8:b===Mn?Y=i.DEPTH32F_STENCIL8:b===Rr&&(Y=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Vs?Y=i.DEPTH_COMPONENT24:b===Mn?Y=i.DEPTH_COMPONENT32F:b===Rr&&(Y=i.DEPTH_COMPONENT16),Y}function S(R,b){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==ze&&R.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,f.add(b),_.register(R,b,b)}function A(R){let b=n.get(R).__ref;b!==void 0&&(f.delete(b),_.unregister(b))}function N(R){L(R.target)}function z(R){V(R.target)}function L(R){R.removeEventListener("dispose",N),A(R),j(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function V(R){R.removeEventListener("dispose",z),A(R),at(R)}function G(){for(let R of f){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?V(b):L(b))}f.clear(),d.clear()}function j(R){let b=n.get(R);if(b.__webglInit===void 0)return;let Y=R.source,ft=p.get(Y);if(ft){let it=ft[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&W(R),Object.keys(ft).length===0&&p.delete(Y)}n.remove(R)}function W(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let Y=R.source,ft=p.get(Y);delete ft[b.__cacheKey],a.memory.textures--}function at(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&L(Y),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let Et=0;Et<b.__webglFramebuffer[it].length;Et++)i.deleteFramebuffer(b.__webglFramebuffer[it][Et]);else i.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)i.deleteFramebuffer(b.__webglFramebuffer[it]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ft=R.textures;for(let it=0,Et=ft.length;it<Et;it++){let I=n.get(ft[it]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(ft[it])}n.remove(R)}let K=0;function B(){K=0}function X(){return K}function Q(R){K=R}function _t(){let R=K;return R>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function k(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function q(R,b){let Y=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let ft=R.image;if(ft===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(Y,R,b);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function ot(R,b){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){vt(Y,R,b);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function xt(R,b){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){vt(Y,R,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function ut(R,b){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Pt(Y,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let Tt={[$i]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},Xt={[ze]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[bu]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Mp]:i.LINEAR_MIPMAP_NEAREST,[Gs]:i.LINEAR_MIPMAP_LINEAR},At={[Ep]:i.NEVER,[Lu]:i.ALWAYS,[Tp]:i.LESS,[Pu]:i.LEQUAL,[Ap]:i.EQUAL,[Iu]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function Dt(R,b){let Y=b.magFilter,ft=b.minFilter;if(b.type===Mn&&b.format!==xi&&b.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((Y!==ze||ft!==ze&&ft!==$l)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=ze,ft=ft!==ze&&ft!==Rn&&b.mipmaps.length>0?$l:ze),i.texParameteri(R,i.TEXTURE_WRAP_S,Tt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Tt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Tt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Xt[Y]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Xt[ft]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ze||b.minFilter!==bu&&b.minFilter!==Gs||b.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Qt(R,b){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),P(b));let ft=b.source,it=p.get(ft);it===void 0&&(it={},p.set(ft,it));let Et=k(b);if(Et!==R.__cacheKey){it[Et]===void 0&&(it[Et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),it[Et].usedTimes++;let I=it[R.__cacheKey];I!==void 0&&(it[R.__cacheKey].usedTimes--,I.usedTimes===0&&W(b)),R.__cacheKey=Et,R.__webglTexture=it[Et].texture}return Y}function st(R,b,Y){return Math.floor(Math.floor(R/Y)/b)}function St(R,b,Y,ft){let Et=R.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,ft,b.data);else{Et.sort((ct,C)=>ct.start-C.start);let I=0;for(let ct=1;ct<Et.length;ct++){let C=Et[I],Z=Et[ct],et=C.start+C.count,ht=st(Z.start,b.width,4),dt=st(C.start,b.width,4);Z.start<=et+1&&ht===dt&&st(Z.start+Z.count-1,b.width,4)===ht?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++I,Et[I]=Z)}Et.length=I+1;let F=e.getParameter(i.UNPACK_ROW_LENGTH),H=e.getParameter(i.UNPACK_SKIP_PIXELS),nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ct=0,C=Et.length;ct<C;ct++){let Z=Et[ct],et=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),dt=et%b.width,Mt=Math.floor(et/b.width),Vt=ht,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,dt,Mt,Vt,pt,Y,ft,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,F),e.pixelStorei(i.UNPACK_SKIP_PIXELS,H),e.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function vt(R,b,Y){let ft=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ft=i.TEXTURE_3D);let it=Qt(R,b),Et=b.source;e.bindTexture(ft,R.__webglTexture,i.TEXTURE0+Y);let I=n.get(Et);if(Et.version!==I.__version||it===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pt=me.getPrimaries(me.workingColorSpace),ae=b.colorSpace===zi?null:me.getPrimaries(b.colorSpace),Ht=b.colorSpace===zi||pt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let H=y(b.image,!1,s.maxTextureSize);H=zt(b,H);let nt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),C=M(b.internalFormat,nt,ct,b.normalized,b.colorSpace,b.isVideoTexture);Dt(ft,b);let Z,et=b.mipmaps,ht=b.isVideoTexture!==!0,dt=I.__version===void 0||it===!0,Mt=Et.dataReady,Vt=S(b,H);if(b.isDepthTexture)C=x(b.format===Mi,b.type),dt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,C,H.width,H.height):e.texImage2D(i.TEXTURE_2D,0,C,H.width,H.height,0,nt,ct,null));else if(b.isDataTexture)if(et.length>0){ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Vt,C,et[0].width,et[0].height);for(let pt=0,ae=et.length;pt<ae;pt++)Z=et[pt],ht?Mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Z.width,Z.height,nt,ct,Z.data):e.texImage2D(i.TEXTURE_2D,pt,C,Z.width,Z.height,0,nt,ct,Z.data);b.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(i.TEXTURE_2D,Vt,C,H.width,H.height),Mt&&St(b,H,nt,ct)):e.texImage2D(i.TEXTURE_2D,0,C,H.width,H.height,0,nt,ct,H.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,C,et[0].width,et[0].height,H.depth);for(let pt=0,ae=et.length;pt<ae;pt++)if(Z=et[pt],b.format!==Jn)if(nt!==null)if(ht){if(Mt)if(b.layerUpdates.size>0){let Ht=Hu(Z.width,Z.height,b.format,b.type);for(let It of b.layerUpdates){let ce=Z.data.subarray(It*Ht/Z.data.BYTES_PER_ELEMENT,(It+1)*Ht/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,It,Z.width,Z.height,1,nt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,H.depth,nt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,C,Z.width,Z.height,H.depth,0,Z.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,H.depth,nt,ct,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,C,Z.width,Z.height,H.depth,0,nt,ct,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Vt,C,et[0].width,et[0].height);for(let pt=0,ae=et.length;pt<ae;pt++)Z=et[pt],b.format!==Jn?nt!==null?ht?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Z.width,Z.height,nt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,C,Z.width,Z.height,0,Z.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Z.width,Z.height,nt,ct,Z.data):e.texImage2D(i.TEXTURE_2D,pt,C,Z.width,Z.height,0,nt,ct,Z.data)}else if(b.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,C,H.width,H.height,H.depth),Mt)if(b.layerUpdates.size>0){let pt=Hu(H.width,H.height,b.format,b.type);for(let ae of b.layerUpdates){let Ht=H.data.subarray(ae*pt/H.data.BYTES_PER_ELEMENT,(ae+1)*pt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,H.width,H.height,1,nt,ct,Ht)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,nt,ct,H.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,H.width,H.height,H.depth,0,nt,ct,H.data);else if(b.isData3DTexture)ht?(dt&&e.texStorage3D(i.TEXTURE_3D,Vt,C,H.width,H.height,H.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,nt,ct,H.data)):e.texImage3D(i.TEXTURE_3D,0,C,H.width,H.height,H.depth,0,nt,ct,H.data);else if(b.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(i.TEXTURE_2D,Vt,C,H.width,H.height);else{let pt=H.width,ae=H.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,C,pt,ae,0,nt,ct,null),pt>>=1,ae>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==pt){pt.appendChild(H),d.add(b),pt.onpaint=ce=>{let Ye=ce.changedElements;for(let Kn of d)Ye.includes(Kn.image)&&(Kn.needsUpdate=!0)},pt.requestPaint();return}let ae;try{ae=pt.getElementImageDefaultSize(H)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;pt.requestPaint();return}let Ht=Math.ceil(ae.width),It=Math.ceil(ae.height);if(Ht===0||It===0)return;(dt||R.__width!==Ht||R.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,It,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ht,R.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,H,{width:Ht,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(ht&&dt){let pt=qt(et[0]);e.texStorage2D(i.TEXTURE_2D,Vt,C,pt.width,pt.height)}for(let pt=0,ae=et.length;pt<ae;pt++)Z=et[pt],ht?Mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,nt,ct,Z):e.texImage2D(i.TEXTURE_2D,pt,C,nt,ct,Z);b.generateMipmaps=!1}else if(ht){if(dt){let pt=qt(H);e.texStorage2D(i.TEXTURE_2D,Vt,C,pt.width,pt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt,ct,H)}else e.texImage2D(i.TEXTURE_2D,0,C,nt,ct,H);w(b)&&b.mipmapsAutoUpdate===!0&&v(ft),I.__version=Et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pt(R,b,Y){if(b.image.length!==6)return;let ft=Qt(R,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let Et=n.get(it);if(it.version!==Et.__version||ft===!0){e.activeTexture(i.TEXTURE0+Y);let I=me.getPrimaries(me.workingColorSpace),F=b.colorSpace===zi?null:me.getPrimaries(b.colorSpace),H=b.colorSpace===zi||I===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let nt=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,C=[];for(let It=0;It<6;It++)!nt&&!ct?C[It]=y(b.image[It],!0,s.maxCubemapSize):C[It]=ct?b.image[It].image:b.image[It],C[It]=zt(b,C[It]);let Z=C[0],et=r.convert(b.format,b.colorSpace),ht=r.convert(b.type),dt=M(b.internalFormat,et,ht,b.normalized,b.colorSpace),Mt=b.isVideoTexture!==!0,Vt=Et.__version===void 0||ft===!0,pt=it.dataReady,ae=S(b,Z);Dt(i.TEXTURE_CUBE_MAP,b);let Ht;if(b.isDepthTexture){if(dt=x(b.format===Mi,b.type),Vt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Z.width,Z.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,dt,Z.width,Z.height,0,et,ht,null)}else if(nt){Mt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,dt,Z.width,Z.height);for(let It=0;It<6;It++){Ht=C[It].mipmaps;for(let ce=0;ce<Ht.length;ce++){let Ye=Ht[ce];b.format!==Jn?et!==null?Mt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,0,0,Ye.width,Ye.height,et,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,dt,Ye.width,Ye.height,0,Ye.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,0,0,Ye.width,Ye.height,et,ht,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,dt,Ye.width,Ye.height,0,et,ht,Ye.data)}}}else{if(Ht=b.mipmaps,Mt&&Vt){Ht.length>0&&ae++;let It=qt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,dt,It.width,It.height)}for(let It=0;It<6;It++)if(ct){Mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,C[It].width,C[It].height,et,ht,C[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,dt,C[It].width,C[It].height,0,et,ht,C[It].data);for(let ce=0;ce<Ht.length;ce++){let Kn=Ht[ce].image[It].image;Mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,0,0,Kn.width,Kn.height,et,ht,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,dt,Kn.width,Kn.height,0,et,ht,Kn.data)}}else{Mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,et,ht,C[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,dt,et,ht,C[It]);for(let ce=0;ce<Ht.length;ce++){let Ye=Ht[ce];Mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,0,0,et,ht,Ye.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,dt,et,ht,Ye.image[It])}}}w(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Et.__version=it.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function yt(R,b,Y,ft,it,Et){let I=r.convert(Y.format,Y.colorSpace),F=r.convert(Y.type),H=M(Y.internalFormat,I,F,Y.normalized,Y.colorSpace),nt=n.get(b),ct=n.get(Y);if(ct.__renderTarget=b,!nt.__hasExternalTextures){let C=Math.max(1,b.width>>Et),Z=Math.max(1,b.height>>Et);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Et,H,C,Z,b.depth,0,I,F,null):e.texImage2D(it,Et,H,C,Z,0,I,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,it,ct.__webglTexture,0,xe(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,it,ct.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(R,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let ft=b.depthTexture,it=ft&&ft.isDepthTexture?ft.type:null,Et=x(b.stencilBuffer,it),I=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(b),Et,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(b),Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,R)}else{let ft=b.textures;for(let it=0;it<ft.length;it++){let Et=ft[it],I=r.convert(Et.format,Et.colorSpace),F=r.convert(Et.type),H=M(Et.internalFormat,I,F,Et.normalized,Et.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(b),H,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(b),H,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,H,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(R,b,Y){let ft=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(b.depthTexture);it.__renderTarget=b;let Et=ft?b.depthTexture.image[0]:b.depthTexture.image;(!it.__webglTexture||Et.width!==b.width||Et.height!==b.height)&&(Et.width=b.width,Et.height=b.height,b.depthTexture.needsUpdate=!0),ft?ut(b.depthTexture,0):q(b.depthTexture,0);let I=it.__webglTexture,F=xe(b),H=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,nt=b.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===xi)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,H,I,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,nt,H,I,0);else if(b.depthTexture.format===Mi)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,H,I,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,nt,H,I,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(R){let b=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ft=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ft){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ft.removeEventListener("dispose",it)};ft.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=ft}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let ft=0;ft<6;ft++)Ft(b.__webglFramebuffer[ft],R,ft);else R.texture.mipmaps.length>0?Ft(b.__webglFramebuffer[0],R,0):Ft(b.__webglFramebuffer,R,0);else if(Y){b.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ft]),b.__webglDepthbuffer[ft]===void 0)b.__webglDepthbuffer[ft]=i.createRenderbuffer(),Jt(b.__webglDepthbuffer[ft],R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=b.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Et)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Jt(b.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,b,Y){let ft=n.get(R);b!==void 0&&yt(ft.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&te(R)}function de(R){let b=R.texture,Y=n.get(R),ft=n.get(b);R.addEventListener("dispose",z),P(R);let it=R.textures,Et=R.isWebGLCubeRenderTarget===!0,I=it.length>1;if(I||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=b.version,a.memory.textures++),Et){Y.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps.length>0){Y.__webglFramebuffer[F]=[];for(let H=0;H<b.mipmaps.length;H++)Y.__webglFramebuffer[F][H]=i.createFramebuffer()}else Y.__webglFramebuffer[F]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)Y.__webglFramebuffer[F]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(I)for(let F=0,H=it.length;F<H;F++){let nt=n.get(it[F]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&bt(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let F=0;F<it.length;F++){let H=it[F];Y.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[F]);let nt=r.convert(H.format,H.colorSpace),ct=r.convert(H.type),C=M(H.internalFormat,nt,ct,H.normalized,H.colorSpace,R.isXRRenderTarget===!0),Z=xe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,Y.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)yt(Y.__webglFramebuffer[F][H],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,H);else yt(Y.__webglFramebuffer[F],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);w(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(I){for(let F=0,H=it.length;F<H;F++){let nt=it[F],ct=n.get(nt),C=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,ct.__webglTexture),Dt(C,nt),yt(Y.__webglFramebuffer,R,nt,i.COLOR_ATTACHMENT0+F,C,0),w(nt)&&v(C)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,ft.__webglTexture),Dt(F,b),b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)yt(Y.__webglFramebuffer[H],R,b,i.COLOR_ATTACHMENT0,F,H);else yt(Y.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,F,0);w(b)?v(F):b.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&te(R)}function U(R){let b=R.textures;for(let Y=0,ft=b.length;Y<ft;Y++){let it=b[Y];if(w(it)&&it.mipmapsAutoUpdate===!0){let Et=T(R),I=n.get(it).__webglTexture;e.bindTexture(Et,I),v(Et),e.unbindTexture()}}}let Le=[];function re(R){if(R.samples>0){if(bt(R)===!1){let b=R.textures,Y=R.width,ft=R.height,it=i.COLOR_BUFFER_BIT,Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=n.get(R),F=b.length>1;if(F)for(let nt=0;nt<b.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let nt=0;nt<b.length;nt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,I.__webglColorRenderbuffer[nt]);let ct=n.get(b[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,Y,ft,0,0,Y,ft,it,i.NEAREST),l===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+nt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Le.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let nt=0;nt<b.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,I.__webglColorRenderbuffer[nt]);let ct=n.get(b[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xe(R){return Math.min(s.maxSamples,R.samples)}function bt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function zt(R,b){let Y=R.colorSpace,ft=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Ds&&Y!==zi&&(me.getTransfer(Y)===be?(ft!==Jn||it!==Un)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Y)),b}function qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=B,this.getTextureUnits=X,this.setTextureUnits=Q,this.setTexture2D=q,this.setTexture2DArray=ot,this.setTexture3D=xt,this.setTextureCube=ut,this.rebindTextures=ee,this.setupRenderTarget=de,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=bt,this.dispose=G}function M1(i,t){function e(n,s=zi){let r,a=me.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Cu)return i.RGB;if(n===Jn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===Ja||n===$a)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===ac||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===hc||n===uc||n===fc||n===Ka||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Cc||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Lc||n===Qa||n===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:S1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,_=typeof XRWebGLBinding<"u",m=new nf,g={},y=e.getContextAttributes(),w=null,v=null,T=[],M=[],x=new mt,S=null,P=null,A=new vn;A.viewport=new fe;let N=new vn;N.viewport=new fe;let z=[A,N],L=new Yl,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let q=T[k];return q===void 0&&(q=new gr,T[k]=q),q.getTargetRaySpace()},this.getControllerGrip=function(k){let q=T[k];return q===void 0&&(q=new gr,T[k]=q),q.getGripSpace()},this.getHand=function(k){let q=T[k];return q===void 0&&(q=new gr,T[k]=q),q.getHandSpace()};function j(k){let q=M.indexOf(k.inputSource);if(q===-1)return;let ot=T[q];ot!==void 0&&(ot.update(k.inputSource,k.frame,c||a),ot.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",at);for(let k=0;k<T.length;k++){let q=M[k];q!==null&&(M[k]=null,T[k].disconnect(q))}V=null,G=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(w),p=null,u=null,d=null,s=null,v=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let k=P.camera;k.fov=P.fov,k.zoom=P.zoom,k.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",W),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,xt=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?Mi:xi,xt=y.stencil?Vs:li);let Tt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Xe(u.textureWidth,u.textureHeight,{format:Jn,type:Un,depthTexture:new Ni(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Xe(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(k){for(let q=0;q<k.removed.length;q++){let ot=k.removed[q],xt=M.indexOf(ot);xt>=0&&(M[xt]=null,T[xt].disconnect(ot))}for(let q=0;q<k.added.length;q++){let ot=k.added[q],xt=M.indexOf(ot);if(xt===-1){for(let Tt=0;Tt<T.length;Tt++)if(Tt>=M.length){M.push(ot),xt=Tt;break}else if(M[Tt]===null){M[Tt]=ot,xt=Tt;break}if(xt===-1)break}let ut=T[xt];ut&&ut.connect(ot)}}function K(k,q){q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let q=k.near,ot=k.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),L.near=N.near=A.near=q,L.far=N.far=A.far=ot,(V!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,G=L.far),L.layers.mask=k.layers.mask|6,A.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let xt=k.parent,ut=L.cameras;K(L,xt);for(let Tt=0;Tt<ut.length;Tt++)K(ut[Tt],xt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&k.isPerspectiveCamera&&(P={camera:k,fov:k.fov,zoom:k.zoom}),B(k,L,xt)};function B(k,q,ot){ot===null?k.matrix.copy(q.matrixWorld):(k.matrix.copy(ot.matrixWorld),k.matrix.invert(),k.matrix.multiply(q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=pr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(k){return g[k]};let X=null;function Q(k,q){if(h=q.getViewerPose(c||a),f=q,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let xt=!1;ot.length!==L.cameras.length&&(L.cameras.length=0,xt=!0);for(let At=0;At<ot.length;At++){let Dt=ot[At],Qt=null;if(p!==null)Qt=p.getViewport(Dt);else{let St=d.getViewSubImage(u,Dt);Qt=St.viewport,At===0&&(t.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(v))}let st=z[At];st===void 0&&(st=new vn,st.layers.enable(At),st.viewport=new fe,z[At]=st),st.matrix.fromArray(Dt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Dt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),At===0&&(L.matrix.copy(st.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xt===!0&&L.cameras.push(st)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let At=d.getDepthInformation(ot[0]);At&&At.isValid&&At.texture&&m.init(At,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let At=0;At<ot.length;At++){let Dt=ot[At].camera;if(Dt){let Qt=g[Dt];Qt||(Qt=new Ta,g[Dt]=Qt);let st=d.getCameraImage(Dt);Qt.sourceTexture=st}}}}for(let ot=0;ot<T.length;ot++){let xt=M[ot],ut=T[ot];xt!==null&&ut!==void 0&&ut.update(xt,q,c||a)}X&&X(k,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),f=null}let _t=new um;_t.setAnimationLoop(Q),this.setAnimationLoop=function(k){X=k},this.dispose=function(){}}},w1=new ie,Mm=new se;Mm.set(-1,0,0,0,1,0,0,0,1);function E1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Bu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T1(i,t,e,n){let s={},r={};function a(y,w){let v=w.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,w){let v=s[y.id];v===void 0&&(f(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(y,T);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let w=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,x=v.length;M<x;M++){let S=v[M];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],M,P,T);else h(S,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,v,T){if(u(y,w,v,T)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let A=x[P],N=_(A,!0);d(A,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function d(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function u(y,w,v,T){let M=y.value,x=w+"_"+v;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let S=T[x],P=!1;for(let A=0;A<M.length;A++)p(M[A],S,A)===!0&&(P=!0);return P}return p(M,T,x)}function p(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let T=w[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function f(y){let w=y.uniforms,v=0,T=16;for(let x=0,S=w.length;x<S;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,N=P.length;A<N;A++){let z=P[A],L=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(w[x])||Array.isArray(z.value),G=v;for(let W=0,at=L.length;W<at;W++){let K=L[W],B=_(K,V),X=v%T,Q=X%B.boundary,_t=X+Q;v+=Q,_t!==0&&T-_t<B.storage&&(v+=T-_t),W===0&&(G=v),v+=B.storage}let j=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new j((v-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let M=v%T;return M>0&&(v+=T-M),y.__size=v,y.__cache={},this}function _(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var A1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function R1(){return Si===null&&(Si=new yr(A1,16,16,ls,nn),Si.name="DFG_LUT",Si.minFilter=Rn,Si.magFilter=Rn,Si.wrapS=gi,Si.wrapT=gi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var zc=class{constructor(t={}){let{canvas:e=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Un}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=p,m=new Set([ic,nc,ec]),g=new Set([Un,li,Rr,Vs,Ql,jl]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,z=null,L=null,V=null,G=null;this._outputColorSpace=Ve;let j=0,W=0,at=null,K=-1,B=null,X=new fe,Q=new fe,_t=null,k=new Lt(0),q=0,ot=e.width,xt=e.height,ut=1,Tt=null,Xt=null,At=new fe(0,0,ot,xt),Dt=new fe(0,0,ot,xt),Qt=!1,st=new Qi,St=new Al,vt=!1,Pt=!1,yt=new ie,Jt=new D,Ft=new fe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function de(){return at===null?ut:1}let U=n;function Le(E,O){return e.getContext(E,O)}let re,xe,bt,Se,zt,qt,R,b,Y,ft,it,Et,I,F,H,nt,ct,C,Z,et,ht,dt,Mt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",It,!1),U===null){let O="webgl2";if(U=Le(O,E),U===null)throw Le(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",It,!1),jt("WebGLRenderer: "+E.message),E}function Vt(){re=new zv(U),re.init(),ht=new M1(U,re),xe=new Rv(U,re,t,ht),bt=new v1(U,re),xe.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),L=U.createFramebuffer(),V=U.createFramebuffer(),G=U.createFramebuffer(),Se=new Gv(U),zt=new r1,qt=new y1(U,re,bt,zt,xe,ht,Se),R=new Bv(A),b=new Hg(U),dt=new Tv(U,b),Y=new kv(U,b,Se,dt),ft=new Wv(U,Y,b,dt,Se),C=new Vv(U,xe,qt),H=new Cv(zt),it=new s1(A,R,re,xe,dt,H),Et=new E1(A,zt),I=new o1,F=new d1(re),ct=new Ev(A,R,bt,ft,f,l),nt=new _1(A,ft,xe),Mt=new T1(U,Se,xe,bt),Z=new Av(U,re,Se),et=new Hv(U,re,Se),Se.programs=it.programs,A.capabilities=xe,A.extensions=re,A.properties=zt,A.renderLists=I,A.shadowMap=nt,A.state=bt,A.info=Se}_!==Un&&(P=new qv(_,e.width,e.height,o,s,r));let pt=new sf(A,U);this.xr=pt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E===void 0||E===ut||(ut=E,this.setSize(ot,xt,!1))},this.getSize=function(E){return E.set(ot,xt)},this.setSize=function(E,O,tt=!0){if(pt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=E,xt=O,e.width=Math.floor(E*ut),e.height=Math.floor(O*ut),tt===!0&&(e.style.width=E+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(ot*ut,xt*ut).floor()},this.setDrawingBufferSize=function(E,O,tt){ot=E,xt=O,ut=tt,e.width=Math.floor(E*tt),e.height=Math.floor(O*tt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(_===Un){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,O,tt,J){E.isVector4?At.set(E.x,E.y,E.z,E.w):At.set(E,O,tt,J),bt.viewport(X.copy(At).multiplyScalar(de()).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,O,tt,J){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,O,tt,J),bt.scissor(Q.copy(Dt).multiplyScalar(de()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(E){bt.setScissorTest(Qt=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){Xt=E},this.getClearColor=function(E){return E.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,tt=!0){let J=0;if(E){let $=!1;if(at!==null){let Rt=at.texture.format;$=m.has(Rt)}if($){let Rt=at.texture.type,Ot=g.has(Rt),Ct=ct.getClearColor(),Ut=ct.getClearAlpha(),Zt=Ct.r,ne=Ct.g,pe=Ct.b;Ot?(y[0]=Zt,y[1]=ne,y[2]=pe,y[3]=Ut,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=Zt,w[1]=ne,w[2]=pe,w[3]=Ut,U.clearBufferiv(U.COLOR,0,w))}else J|=U.COLOR_BUFFER_BIT}O&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",It,!1),P!==null&&P.dispose(),ct.dispose(),I.dispose(),F.dispose(),qt.dispose(),zt.dispose(),R.dispose(),ft.dispose(),Y.dispose(),dt.dispose(),Mt.dispose(),it.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",jf),pt.removeEventListener("sessionend",td),ws.stop()};function ae(E){E.preventDefault(),Nu("WebGLRenderer: Context Lost."),N=!0}function Ht(){Nu("WebGLRenderer: Context Restored."),N=!1;let E=Se.autoReset,O=nt.enabled,tt=nt.autoUpdate,J=nt.needsUpdate,$=nt.type;Vt(),Se.autoReset=E,nt.enabled=O,nt.autoUpdate=tt,nt.needsUpdate=J,nt.type=$}function It(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let O=E.target;O.removeEventListener("dispose",ce),Ye(O)}function Ye(E){Kn(E),zt.remove(E)}function Kn(E){let O=zt.get(E).programs;O!==void 0&&(O.forEach(function(tt){it.releaseProgram(tt)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,tt,J,$,Rt){O===null&&(O=te);let Ot=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ct=s0(E,O,tt,J,$);bt.setMaterial(J,Ot);let Ut=tt.index,Zt=1;if(J.wireframe===!0){if(Ut=Y.getWireframeAttribute(tt),Ut===void 0)return;Zt=2}let ne=tt.drawRange,pe=tt.attributes.position,kt=ne.start*Zt,ue=(ne.start+ne.count)*Zt;Rt!==null&&(kt=Math.max(kt,Rt.start*Zt),ue=Math.min(ue,(Rt.start+Rt.count)*Zt)),Ut!==null?(kt=Math.max(kt,0),ue=Math.min(ue,Ut.count)):pe!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,pe.count));let Ge=ue-kt;if(Ge<0||Ge===1/0)return;dt.setup($,J,Ct,tt,Ut);let Ie,Re=Z;if(Ut!==null&&(Ie=b.get(Ut),Re=et,Re.setIndex(Ie)),$.isMesh)J.wireframe===!0?(bt.setLineWidth(J.wireframeLinewidth*de()),Re.setMode(U.LINES)):Re.setMode(U.TRIANGLES);else if($.isLine){let mn=J.linewidth;mn===void 0&&(mn=1),bt.setLineWidth(mn*de()),$.isLineSegments?Re.setMode(U.LINES):$.isLineLoop?Re.setMode(U.LINE_LOOP):Re.setMode(U.LINE_STRIP)}else $.isPoints?Re.setMode(U.POINTS):$.isSprite&&Re.setMode(U.TRIANGLES);if($.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Re.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let mn=$._multiDrawStarts,Bt=$._multiDrawCounts,An=$._multiDrawCount,ye=Ut?b.get(Ut).bytesPerElement:1,Es=zt.get(J).currentProgram.getUniforms();for(let gn=0;gn<An;gn++)Es.setValue(U,"_gl_DrawID",gn),Re.render(mn[gn]/ye,Bt[gn])}else if($.isInstancedMesh)Re.renderInstances(kt,Ge,$.count);else if(tt.isInstancedBufferGeometry){let mn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Bt=Math.min(tt.instanceCount,mn);Re.renderInstances(kt,Ge,Bt)}else Re.render(kt,Ge)};function Qf(E,O,tt,J){z!==null&&E.isNodeMaterial&&z.setObject(J,E),vt===!0&&H.setState(E,tt,!1),E.transparent===!0&&E.side===He&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,ta(E,O,J),E.side=as,E.needsUpdate=!0,ta(E,O,J),E.side=He):ta(E,O,J)}this.compile=function(E,O,tt=null){tt===null&&(tt=E),z!==null&&z.renderStart(E,O,tt),M=F.get(tt),M.init(O),S.push(M),tt.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),E!==tt&&E.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,vt=H.init(this.clippingPlanes,Pt),vt===!0&&H.setGlobalState(this.clippingPlanes,O),z!==null&&nt.render(M.state.shadowsArray,tt,O);let J=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Ot=0;Ot<Rt.length;Ot++){let Ct=Rt[Ot];Qf(Ct,tt,O,$),J.add(Ct)}else Qf(Rt,tt,O,$),J.add(Rt)}),M=S.pop(),z!==null&&z.renderEnd(),J},this.compileAsync=function(E,O,tt=null){let J=this.compile(E,O,tt);return new Promise($=>{function Rt(){if(J.forEach(function(Ot){let Ut=zt.get(Ot).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(Ot)}),J.size===0){$(E);return}setTimeout(Rt,10)}re.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Sh=null;function n0(E){Sh&&Sh(E)}function jf(){ws.stop()}function td(){ws.start()}let ws=new um;ws.setAnimationLoop(n0),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(E){Sh=E,pt.setAnimationLoop(E),E===null?ws.stop():ws.start()},pt.addEventListener("sessionstart",jf),pt.addEventListener("sessionend",td),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(E,O);let tt=pt.enabled===!0&&pt.isPresenting===!0,J=P!==null&&(at===null||tt)&&P.begin(A,at);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(O),O=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,at),M=F.get(E,S.length),M.init(O),M.state.textureUnits=qt.getTextureUnits(),S.push(M),yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?St.setFromArrayCamera(O):st.setFromProjectionMatrix(yt,Xn,O.reversedDepth),Pt=this.localClippingEnabled,vt=H.init(this.clippingPlanes,Pt),T=I.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ot=A.xr.getDepthSensingMesh();Ot!==null&&bh(Ot,O,-1/0,A.sortObjects)}bh(E,O,0,A.sortObjects),T.finish(),z!==null&&z.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(Tt,Xt),ee=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ee&&ct.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),vt===!0&&H.beginShadows();let $=M.state.shadowsArray;if(nt.render($,E,O),vt===!0&&H.endShadows(),(J&&P.hasRenderPass())===!1){let Ot=T.opaque,Ct=T.transmissive;if(M.setupLights(),O.isArrayCamera){let Ut=O.cameras;if(Ct.length>0)for(let Zt=0,ne=Ut.length;Zt<ne;Zt++){let pe=Ut[Zt];nd(Ot,Ct,E,pe)}ee&&ct.render(E);for(let Zt=0,ne=Ut.length;Zt<ne;Zt++){let pe=Ut[Zt];ed(T,E,pe,pe.viewport)}}else Ct.length>0&&nd(Ot,Ct,E,O),ee&&ct.render(E),ed(T,E,O)}at!==null&&W===0&&(qt.updateMultisampleRenderTarget(at),qt.updateRenderTargetMipmap(at)),J&&P.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),dt.resetDefaultState(),K=-1,B=null,S.pop(),S.length>0?(M=S[S.length-1],qt.setTextureUnits(M.state.textureUnits),vt===!0&&H.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,z!==null&&z.renderEnd()};function bh(E,O,tt,J){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ot=O.isArrayCamera?St:st;if(!E.frustumCulled||E.intersectsFrustum(Ot)){J&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(yt);let Ct=ft.update(E),Ut=E.material;Ut.visible&&T.push(E,Ct,Ut,tt,Ft.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Ot=O.isArrayCamera?St:st;if(!E.frustumCulled||E.intersectsFrustum(Ot)){let Ct=ft.update(E),Ut=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ft.copy(Ct.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(yt)),Array.isArray(Ut)){let Zt=Ct.groups;for(let ne=0,pe=Zt.length;ne<pe;ne++){let kt=Zt[ne],ue=Ut[kt.materialIndex];ue&&ue.visible&&T.push(E,Ct,ue,tt,Ft.z,kt,O)}}else Ut.visible&&T.push(E,Ct,Ut,tt,Ft.z,null,O)}}}let Rt=E.children;for(let Ot=0,Ct=Rt.length;Ot<Ct;Ot++)bh(Rt[Ot],O,tt,J)}function ed(E,O,tt,J){let{opaque:$,transmissive:Rt,transparent:Ot}=E;M.setupLightsView(tt),vt===!0&&H.setGlobalState(A.clippingPlanes,tt),J&&bt.viewport(X.copy(J)),$.length>0&&No($,O,tt),Rt.length>0&&No(Rt,O,tt),Ot.length>0&&No(Ot,O,tt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function nd(E,O,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let kt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new Xe(1,1,{generateMipmaps:!0,type:kt?nn:Un,minFilter:Gs,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Rt=M.state.transmissionRenderTarget[J.id],Ot=J.viewport||X;Rt.setSize(Ot.z*A.transmissionResolutionScale,Ot.w*A.transmissionResolutionScale);let Ct=A.getRenderTarget(),Ut=A.getActiveCubeFace(),Zt=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(k),q=A.getClearAlpha(),q<1&&A.setClearColor(16777215,.5),A.clear(),ee&&ct.render(tt);let ne=A.toneMapping;A.toneMapping=Zn;let pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),vt===!0&&H.setGlobalState(A.clippingPlanes,J),No(E,tt,J),qt.updateMultisampleRenderTarget(Rt),qt.updateRenderTargetMipmap(Rt),re.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,Ge=O.length;ue<Ge;ue++){let Ie=O[ue],{object:Re,geometry:mn,material:Bt,group:An}=Ie;if(Bt.side===He&&Re.layers.test(J.layers)){let ye=Bt.side;Bt.side=en,Bt.needsUpdate=!0,id(Re,tt,J,mn,Bt,An),Bt.side=ye,Bt.needsUpdate=!0,kt=!0}}kt===!0&&(qt.updateMultisampleRenderTarget(Rt),qt.updateRenderTargetMipmap(Rt))}A.setRenderTarget(Ct,Ut,Zt),A.setClearColor(k,q),pe!==void 0&&(J.viewport=pe),A.toneMapping=ne}function No(E,O,tt){let J=O.isScene===!0?O.overrideMaterial:null;for(let $=0,Rt=E.length;$<Rt;$++){let Ot=E[$],{object:Ct,geometry:Ut,group:Zt}=Ot,ne=Ot.material;ne.allowOverride===!0&&J!==null&&(ne=J),Ct.layers.test(tt.layers)&&id(Ct,O,tt,Ut,ne,Zt)}}function id(E,O,tt,J,$,Rt){z!==null&&$.isNodeMaterial&&z.setObject(E,$),E.onBeforeRender(A,O,tt,J,$,Rt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(A,O,tt,J,E,Rt),$.transparent===!0&&$.side===He&&$.forceSinglePass===!1?($.side=en,$.needsUpdate=!0,A.renderBufferDirect(tt,O,J,$,E,Rt),$.side=as,$.needsUpdate=!0,A.renderBufferDirect(tt,O,J,$,E,Rt),$.side=He):A.renderBufferDirect(tt,O,J,$,E,Rt),E.onAfterRender(A,O,tt,J,$,Rt)}function sd(E){let O=0;for(let tt of E)tt.texture!==null&&O++;return O}function ta(E,O,tt){O.isScene!==!0&&(O=te);let J=zt.get(E),$=M.state.lights,Rt=M.state.shadowsArray,Ot=$.state.version,Ct=it.getParameters(E,$.state,Rt,O,tt,M.state.lightProbeGridArray),Ut=it.getProgramCacheKey(Ct),Zt=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,J.fog=O.fog;let ne=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=R.get(E.envMap||J.environment,ne),J.envMapRotation=J.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Zt===void 0&&(E.addEventListener("dispose",ce),Zt=new Map,J.programs=Zt,J.programVariants=new Map);let pe=Zt.get(Ut);if(pe!==void 0){if(J.currentProgram===pe&&J.lightsStateVersion===Ot)return ad(E,Ct),pe}else Ct.uniforms=it.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,tt,Ct),E.onBeforeCompile(Ct,A),pe=it.acquireProgram(Ct,Ut),Zt.set(Ut,pe),J.uniforms=Ct.uniforms;let kt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=H.uniform),ad(E,Ct),J.needsLights=a0(E),J.lightsStateVersion=Ot,J.needsLights&&(kt.ambientLightColor.value=$.state.ambient,kt.sunLights.value=$.state.sun,kt.sunLightShadows.value=$.state.sunShadow,kt.directionalLights.value=$.state.directional,kt.directionalLightShadows.value=$.state.directionalShadow,kt.spotLights.value=$.state.spot,kt.spotLightShadows.value=$.state.spotShadow,kt.rectAreaLights.value=$.state.rectArea,kt.ltc_1.value=$.state.rectAreaLTC1,kt.ltc_2.value=$.state.rectAreaLTC2,kt.pointLights.value=$.state.point,kt.pointLightShadows.value=$.state.pointShadow,kt.hemisphereLights.value=$.state.hemi,kt.sunShadowMatrix.value=$.state.sunShadowMatrix,kt.sunShadowCascade.value=$.state.sunShadowCascade,kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,kt.spotLightMatrix.value=$.state.spotLightMatrix,kt.spotLightMap.value=$.state.spotLightMap,kt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=sd(M.state.lightProbeGridArray),J.currentProgram=pe,J.uniformsList=null,pe}function i0(E,O,tt,J,$){let Rt=zt.get(E),Ot=Rt.currentProgram.id+","+J+","+$,Ct=Rt.programVariants.get(Ot);return Ct===void 0?(Ct=ta(E,O,tt),Rt.programVariants.set(Ot,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=$),Ct}function rd(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ad(E,O){let tt=zt.get(E);tt.outputColorSpace=O.outputColorSpace,tt.batching=O.batching,tt.batchingColor=O.batchingColor,tt.instancing=O.instancing,tt.instancingColor=O.instancingColor,tt.instancingMorph=O.instancingMorph,tt.skinning=O.skinning,tt.morphTargets=O.morphTargets,tt.morphNormals=O.morphNormals,tt.morphColors=O.morphColors,tt.morphTargetsCount=O.morphTargetsCount,tt.numClippingPlanes=O.numClippingPlanes,tt.numIntersection=O.numClipIntersection,tt.vertexAlphas=O.vertexAlphas,tt.vertexTangents=O.vertexTangents,tt.toneMapping=O.toneMapping}function s0(E,O,tt,J,$){O.isScene!==!0&&(O=te),qt.resetTextureUnits();let Rt=O.fog,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?O.environment:null,Ct=at===null?A.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:me.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Zt=R.get(J.envMap||Ot,Ut),ne=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pe=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!tt.morphAttributes.position,ue=!!tt.morphAttributes.normal,Ge=!!tt.morphAttributes.color,Ie=Zn;J.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let Re=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,mn=Re!==void 0?Re.length:0,Bt=zt.get(J),An=M.state.lights;if(vt===!0&&(Pt===!0||E!==B)){let De=E===B&&J.id===K;H.setState(J,E,De)}let ye=!1,Es=!1;J.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==An.state.version||$.isBatchedMesh&&Bt.batching===!1||!$.isBatchedMesh&&Bt.batching===!0||$.isBatchedMesh&&Bt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Bt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Bt.instancing===!1||!$.isInstancedMesh&&Bt.instancing===!0||$.isSkinnedMesh&&Bt.skinning===!1||!$.isSkinnedMesh&&Bt.skinning===!0||$.isInstancedMesh&&Bt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Bt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Bt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Bt.instancingMorph===!1&&$.morphTexture!==null||Bt.envMap!==Zt||J.fog===!0&&Bt.fog!==Rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==H.numPlanes||Bt.numIntersection!==H.numIntersection)||Bt.vertexAlphas!==ne||Bt.vertexTangents!==pe||Bt.morphTargets!==kt||Bt.morphNormals!==ue||Bt.morphColors!==Ge||Bt.morphTargetsCount!==mn||Bt.numLightProbeGrids!==sd(M.state.lightProbeGridArray)?ye=!0:(Bt.outputColorSpace!==Ct||Bt.toneMapping!==Ie)&&(Es=!0):(ye=!0,Bt.__version=J.version);let gn=Bt.currentProgram;(ye===!0||Es===!0)&&(gn=Es===!0?i0(J,O,$,Ct,Ie):ta(J,O,$),z&&J.isNodeMaterial&&z.onUpdateProgram(J,gn,Bt));let Uo=!1,Xi=!1,Ts=!1,_e=gn.getUniforms(),ln=Bt.uniforms;if(bt.useProgram(gn.program)&&(Uo=!0,Xi=!0,Ts=!0),J.id!==K&&(K=J.id,Xi=!0),Uo||B!==E){bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(U,"projectionMatrix",E.projectionMatrix),_e.setValue(U,"viewMatrix",E.matrixWorldInverse);let je=_e.map.cameraPosition;je!==void 0&&je.setValue(U,Jt.setFromMatrixPosition(E.matrixWorld)),xe.logarithmicDepthBuffer&&_e.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,Xi=!0,Ts=!0)}if(Bt.needsLights&&(An.state.sunShadowMap.length>0&&_e.setValue(U,"sunShadowMap",An.state.sunShadowMap,qt),An.state.directionalShadowMap.length>0&&_e.setValue(U,"directionalShadowMap",An.state.directionalShadowMap,qt),An.state.spotShadowMap.length>0&&_e.setValue(U,"spotShadowMap",An.state.spotShadowMap,qt),An.state.pointShadowMap.length>0&&_e.setValue(U,"pointShadowMap",An.state.pointShadowMap,qt)),$.isSkinnedMesh){_e.setOptional(U,$,"bindMatrix"),_e.setOptional(U,$,"bindMatrixInverse");let De=$.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),_e.setValue(U,"boneTexture",De.boneTexture,qt))}$.isBatchedMesh&&(_e.setOptional(U,$,"batchingTexture"),_e.setValue(U,"batchingTexture",$._matricesTexture,qt),_e.setOptional(U,$,"batchingIdTexture"),_e.setValue(U,"batchingIdTexture",$._indirectTexture,qt),_e.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&_e.setValue(U,"batchingColorTexture",$._colorsTexture,qt));let Qn=tt.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&C.update($,tt,gn),(Xi||Bt.receiveShadow!==$.receiveShadow)&&(Bt.receiveShadow=$.receiveShadow,_e.setValue(U,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&O.environment!==null&&(ln.envMapIntensity.value=O.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=R1()),Xi){if(_e.setValue(U,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&r0(ln,Ts),Rt&&J.fog===!0&&Et.refreshFogUniforms(ln,Rt),Et.refreshMaterialUniforms(ln,J,ut,xt,M.state.transmissionRenderTarget[E.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let De=v,je=0;for(let di of M.state.lightProbeGridArray)di.texture!==null&&(De.textures[je]=di.texture,De.min[je]=di.boundingBox.min,De.max[je]=di.boundingBox.max,De.resolution[je]=di.resolution,De.intensity[je]=di.intensity,je++);for(let di in De)De[di].length=je;ln.probesSH.value=De.textures,ln.probesMin.value=De.min,ln.probesMax.value=De.max,ln.probesResolution.value=De.resolution,ln.probesIntensity.value=De.intensity}Cr.upload(U,rd(Bt),ln,qt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Cr.upload(U,rd(Bt),ln,qt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(U,"center",$.center),_e.setValue(U,"modelViewMatrix",$.modelViewMatrix),_e.setValue(U,"normalMatrix",$.normalMatrix),_e.setValue(U,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let De=J.uniformsGroups;for(let je=0,di=De.length;je<di;je++){let ld=De[je];Mt.update(ld,gn),Mt.bind(ld,gn)}}return gn}function r0(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function a0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(E,O,tt){let J=zt.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=O,zt.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let tt=zt.get(E);tt.__webglFramebuffer=O,tt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,tt=0){at=E,j=O,W=tt;let J=null,$=!1,Rt=!1;if(E){let Ct=zt.get(E);if(Ct.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(U.FRAMEBUFFER,Ct.__webglFramebuffer),X.copy(E.viewport),Q.copy(E.scissor),_t=E.scissorTest,bt.viewport(X),bt.scissor(Q),bt.setScissorTest(_t),K=-1;return}else if(Ct.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(Ct.__hasExternalTextures)qt.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ne=E.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&zt.has(ne)&&(E.width!==ne.image.width||E.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);let Zt=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?J=Zt[O][tt]:J=Zt[O],$=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?J=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?J=Zt[tt]:J=Zt,X.copy(E.viewport),Q.copy(E.scissor),_t=E.scissorTest}else X.copy(At).multiplyScalar(ut).round(),Q.copy(Dt).multiplyScalar(ut).round(),_t=Qt;if(tt!==0&&(J=L),bt.bindFramebuffer(U.FRAMEBUFFER,J)&&bt.drawBuffers(E,J),bt.viewport(X),bt.scissor(Q),bt.setScissorTest(_t),$){let Ct=zt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,tt)}else if(Rt){let Ct=O;for(let Ut=0;Ut<E.textures.length;Ut++){let Zt=zt.get(E.textures[Ut]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ut,Zt.__webglTexture,tt,Ct)}}else if(E!==null&&tt!==0){let Ct=zt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ct.__webglTexture,tt)}K=-1};function od(E){let O=zt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=xe.textureFormatReadable(E.format),O.__typeReadable=xe.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,tt,J,$,Rt,Ot,Ct=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Zt=bt.getBoundFramebuffer(U.READ_FRAMEBUFFER);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);try{let ne=E.textures[Ct],pe=ne.format,kt=ne.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct);let ue=od(ne);if(ue.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-J&&tt>=0&&tt<=E.height-$&&U.readPixels(O,tt,J,$,ht.convert(pe),ht.convert(kt),Rt)}finally{bt.bindFramebuffer(U.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(E,O,tt,J,$,Rt,Ot,Ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(O>=0&&O<=E.width-J&&tt>=0&&tt<=E.height-$){let Zt=bt.getBoundFramebuffer(U.READ_FRAMEBUFFER);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let ne=E.textures[Ct],pe=ne.format,kt=ne.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct);let ue=od(ne);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),U.readPixels(O,tt,J,$,ht.convert(pe),ht.convert(kt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(U.READ_FRAMEBUFFER,Zt);let Ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Dp(U,Ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ge),U.deleteSync(Ie),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,tt=0){let J=Math.pow(2,-tt),$=Math.floor(E.image.width*J),Rt=Math.floor(E.image.height*J),Ot=O!==null?O.x:0,Ct=O!==null?O.y:0;qt.setTexture2D(E,0),bt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,tt,0,0,Ot,Ct,$,Rt),bt.unbindTexture()},this.copyTextureToTexture=function(E,O,tt=null,J=null,$=0,Rt=0){let Ot,Ct,Ut,Zt,ne,pe,kt,ue,Ge,Ie=E.isCompressedTexture?E.mipmaps[Rt]:E.image;if(tt!==null)Ot=tt.max.x-tt.min.x,Ct=tt.max.y-tt.min.y,Ut=tt.isBox3?tt.max.z-tt.min.z:1,Zt=tt.min.x,ne=tt.min.y,pe=tt.isBox3?tt.min.z:0;else{let _e=Math.pow(2,-$);Ot=Math.floor(E.width*_e),Ct=Math.floor(E.height*_e),E.isDataArrayTexture?Ut=Ie.depth:E.isData3DTexture?Ut=Math.floor(Ie.depth*_e):Ut=1,Zt=0,ne=0,pe=0}J!==null?(kt=J.x,ue=J.y,Ge=J.z):(kt=0,ue=0,Ge=0);let Re=ht.convert(O.format),mn=ht.convert(O.type),Bt;O.isData3DTexture?(qt.setTexture3D(O,0),Bt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qt.setTexture2DArray(O,0),Bt=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(O,0),Bt=U.TEXTURE_2D),bt.activeTexture(U.TEXTURE0),bt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),bt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),bt.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let An=bt.getParameter(U.UNPACK_ROW_LENGTH),ye=bt.getParameter(U.UNPACK_IMAGE_HEIGHT),Es=bt.getParameter(U.UNPACK_SKIP_PIXELS),gn=bt.getParameter(U.UNPACK_SKIP_ROWS),Uo=bt.getParameter(U.UNPACK_SKIP_IMAGES);bt.pixelStorei(U.UNPACK_ROW_LENGTH,Ie.width),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ie.height),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),bt.pixelStorei(U.UNPACK_SKIP_ROWS,ne),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,pe);let Xi=E.isDataArrayTexture||E.isData3DTexture,Ts=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let _e=zt.get(E),ln=zt.get(O),Qn=zt.get(_e.__renderTarget),De=zt.get(ln.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Qn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let je=0;je<Ut;je++)Xi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,$,pe+je),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(O).__webglTexture,Rt,Ge+je)),U.blitFramebuffer(Zt,ne,Zt+Ot,ne+Ct,kt,ue,kt+Ot,ue+Ct,U.DEPTH_BUFFER_BIT,U.NEAREST);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||zt.has(E)){let _e=zt.get(E),ln=zt.get(O);bt.bindFramebuffer(U.READ_FRAMEBUFFER,V),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Qn=0;Qn<Ut;Qn++)Xi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.__webglTexture,$,pe+Qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,$),Ts?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,Rt,Ge+Qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,Rt),$!==0?U.blitFramebuffer(Zt,ne,Zt+Ot,ne+Ct,kt,ue,kt+Ot,ue+Ct,U.COLOR_BUFFER_BIT,U.NEAREST):Ts?U.copyTexSubImage3D(Bt,Rt,kt,ue,Ge+Qn,Zt,ne,Ot,Ct):U.copyTexSubImage2D(Bt,Rt,kt,ue,Zt,ne,Ot,Ct);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ts?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Bt,Rt,kt,ue,Ge,Ot,Ct,Ut,Re,mn,Ie.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,Rt,kt,ue,Ge,Ie.width,Ie.height,Ut,Re,Ie.data):U.texSubImage3D(Bt,Rt,kt,ue,Ge,Ot,Ct,Ut,Re,mn,Ie):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Rt,kt,ue,Ot,Ct,Re,mn,Ie.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Rt,kt,ue,Ie.width,Ie.height,Re,Ie.data):U.texSubImage2D(U.TEXTURE_2D,Rt,kt,ue,Ot,Ct,Re,mn,Ie);bt.pixelStorei(U.UNPACK_ROW_LENGTH,An),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,Es),bt.pixelStorei(U.UNPACK_SKIP_ROWS,gn),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,Uo),Rt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(Bt),bt.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){j=0,W=0,at=null,bt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var us={};l0(us,{CAST:()=>ro,G:()=>C1,HG:()=>ci,L:()=>oo,Match:()=>ao,NET:()=>$n,NEXT:()=>Vc,POWER_T:()=>Sm,RB:()=>Gc,SERV:()=>Lr,W:()=>hs,ballStep:()=>lf,clamp:()=>bn,kindOf:()=>lo,predict:()=>af,side:()=>In,solve:()=>of});var hs=6.6,oo=13,ci=3.5,$n=.95,Lr=8.6,Gc=.19,C1=11,bn=(i,t,e)=>i<t?t:i>e?e:i,In=i=>i?-1:1,Fn=Math.hypot,ro=[{id:"gorila",st:[2,5,3,2,2]},{id:"rana",st:[4,3,3,3,5]},{id:"zorro",st:[5,4,3,4,3]},{id:"elefante",st:[1,5,5,3,1]},{id:"pulpo",st:[2,2,5,4,2]},{id:"pinguino",st:[4,2,2,4,2]},{id:"camaleon",st:[3,3,3,5,4]},{id:"panda",st:[3,4,2,3,2]}],lo=i=>ro.find(t=>t.id===i)||ro[0],Vc={gorila:1,rana:1,camaleon:1,panda:1},Sm={zorro:7,elefante:4,pulpo:6.8,pinguino:3.7};function lf(i,t){let e=i.p[2],n="";i.v[1]-=11*t,i.p=[i.p[0]+i.v[0]*t,i.p[1]+i.v[1]*t,i.p[2]+i.v[2]*t];let s=i.p,r=i.v;if(!i.out){(e*s[2]<0||e!==0&&s[2]===0)&&(s[1]<.95+.19*.2?(s[2]=Math.sign(e)*.06,r[2]*=-.16,r[0]*=.4,r[1]=Math.min(r[1],0)*.5,n="net"):s[1]<.95+.19*.9&&(r[2]*=.72,r[1]=Math.max(r[1],1.6),n="cord"));for(let[o,l]of[[0,6.6],[2,13]])Math.abs(s[o])>l-.19&&s[o]*r[o]>0&&(s[1]<3.5?(s[o]=Math.sign(s[o])*(l-.19),r[o]*=-.76,r[2-o]*=.93,r[1]*=.96,n="wall"):Math.abs(s[o])>l+.19&&(i.out=!0,n="out"))}let a=i.out?-1.2:0;if(s[1]<a+.19&&r[1]<0){s[1]=a+.19;let o=i.spin||[.74,.84];r[1]=-r[1]*(i.n?.7:o[0]);let l=i.n?.8:o[1];r[0]*=l,r[2]*=l,i.n=(i.n||0)+1,n="floor"}return n}var rf=1/120;function af(i,t=0){let e={p:i.p.slice(),v:i.v.slice(),spin:i.spin,out:i.out,n:i.n||0},n=[],s=t,r=null;for(let a=0;a<480;a++){a%2===0&&n.push({p:e.p,v:e.v.slice(),t:a*rf,n:s});let o=lf(e,rf);if(o==="floor"&&(s++,r||(r={p:e.p.slice(),t:a*rf}),s-t>=2||e.out||s>=2)||o==="out")break}return{pts:n,land:r}}function of(i,t,e,n,s=.3){for(;;n+=.025){let r=[(t-i[0])/n,(.19-i[1])/n+11*n/2,(e-i[2])/n];if(i[2]*e>=0||n>2.6)return{v:r,T:n};let a=-i[2]/r[2];if(i[1]+r[1]*a-11*a*a/2>.95+.19+s)return{v:r,T:n}}}var P1=[0,15,30,40],ao=class{constructor({cast:t,games:e=2,rng:n=Math.random,mod:s=""}={}){Object.assign(this,{rng:n,need:e,pts:[0,0],games:[0,0],events:[],over:!1,t:0,server:0,rally:0,longest:0,played:0,fx:[],phase:"intro",phaseT:0});let r=t.length/2;this.size=r,this.men=t.map((a,o)=>{let l=lo(a),[c,h,d,u,p]=l.st;return{id:o,team:o<r?0:1,slot:o%r,kind:l.id,speed:4.3+c*.38+(r===1?1.3:0),power:h,reach:1.02+d*.12,control:u,jump:2.35+p*.16,energy:25,assist:0,help:0,stats:{hit:0,win:0,smash:0,fail:0,pow:0,best:0}}}),s&&(this.men[0][s]+=s==="reach"?.12:1),this.ball={p:[0,1,0],v:[0,0,0],held:0},this.order=r===1?[0,1]:[0,2,1,3],this.sv=0,this.setup()}emit(t,e){this.events.push({type:t,...e})}get serverId(){return this.order[this.sv%this.order.length]}label(t){let[e,n]=this.pts;return e>=3&&n>=3?"40":String(P1[Math.min(3,this.pts[t])])}get golden(){return this.pts[0]===3&&this.pts[1]===3}setup(){let t=this.men[this.serverId],e=this.pts[0]+this.pts[1],n=e%2===0?1:-1;this.boxX=-n*In(t.team),this.receiver=null;let s=n*In(t.team);for(let r of this.men){let a=In(r.team),o,l,c=this.men.filter(h=>h.team===r.team);if(r.team===t.team)r===t?(o=s*3,l=10):(o=-s*2.6,l=3.4);else{let h=c.length===1?c[0]:c[(e+(r.team?1:0))%2];r===h?(o=-s*3.5,l=10.6,this.receiver=r.id):(o=s*3,l=7)}Object.assign(r,{x:o,z:l*a,y:0,vx:0,vz:0,vy:0,home:Math.sign(o)||1,want:"",wantT:0,charge:0,hitT:9,swing:null,stun:0,slow:0,dive:0,diveD:[0,0],rest:0,sup:!1,fast:0,prev:{},mood:0})}this.star=null,this.starT=2.5+this.rng()*5,this.fx=[],this.phase="serve",this.phaseT=0,this.rally=0,this.last=-1,this.lastId=-1,this.bounces=0,this.path=null,this.serve=!0,this.volleyed=!1,this.ball={p:[t.x+.5*In(t.team),.95,t.z-.3*In(t.team)],v:[0,0,0],held:1,big:0,hid:0,n:0,spin:null,out:!1,team:-1,pow:""}}can(t){return this.phase==="play"&&this.last!==t&&!this.ball.out&&this.ball.p[2]*In(t)>-.15&&this.bounces<2&&!(this.serve&&this.bounces===0)}give(t,e){let n=t.energy;t.energy=Math.min(100,n+e),n<100&&t.energy>=100&&this.emit("ready",{id:t.id})}shoot(t,e){let n=this.ball,s=In(t.team),r=this.rng,a=bn(e.d/t.reach,0,1.4),o=bn(t.charge/.55,0,1),l=Fn(t.vx,t.vz)<5,c=t.want||"hit",h=bn(t.ax||0,-1,1),d=(t.az||0)*-s,u=n.p[1]>1.95&&c==="hit"&&!e.dive,p=Math.abs(t.z)<5,f=n.big&&n.team!==t.team,_=t.sup,m=e.dive||f,g=!m&&o>.55&&a<.72&&l&&!t.slow,y,w,v,T=.28,M=[.74,.84],x=t.power*.02+o*.2+(g?.07:0);if(Math.abs(h)<.2&&!t.bot){let N=this.men.filter(L=>L.team!==t.team),z=N.reduce((L,V)=>L+V.x,0)/N.length;h=bn(-z/6.6,-.45,.45)}c==="lob"&&d>.45?(c="drop",y=h*6.6*.75,w=-s*2.3,v=.92,T=.16,M=[.6,.35]):c==="lob"?(y=h*6.6*.72,w=-s*(10.6+o*.7),v=1.85+o*.15,T=1.4,M=[.7,.7]):u?(c="smash",y=h*6.6*.85,w=-s*(p?6.2+o*1.4:8.3),v=(p?.5:.68)-x*.55,T=.07,M=[.86,.95],g&&Math.abs(t.z)<3.9&&a<.5&&t.power>2&&(M=[1.32,.72],w=-s*5,c="kick")):(c=p&&this.bounces===0?"volley":"drive",y=h*6.6*.85,w=-s*(c==="volley"?8+o*1.6:9.2+o*1.6),v=(c==="volley"?.7:.96)-x*1.15,T=.16),m&&(c=f&&!e.dive?"heavy":"dive",v=1.45,w=-s*7.6,y*=.6,T=.7,M=[.74,.8]),t.fast>0&&/drive|volley|smash/.test(c)&&(v*=.78,M=[.35,.8]),this.serve&&this.rally===0&&(c="serve");let S="";_&&(S=t.kind,t.sup=!1,S==="gorila"&&(v=Math.min(v,.62),w=-s*7.4,M=[.7,.9],c="super"),S==="rana"&&(v=Math.min(v,.8),c="super"),S==="panda"&&(v=Math.max(.9,v),M=[.62,.75],c="super"),S==="camaleon"&&(c="super"));let P=((6-t.control)*.07+a*.3+(t.slow?.3:0)-o*.12)*(t.bot?.55+(t.err||0):.45);y+=(r()-.5)*2*P,w+=(r()-.5)*2.4*P,y=bn(y,-6.6+.5,6.6-.5),w=-s*bn(Math.abs(w),1.4,13-.8),t.bot&&c!=="serve"&&r()<t.wild*(.3+a*1.5+Fn(...n.v)/22+(l?0:.4))&&(r()<.5?w-=s*3:(T=-.5,v*=.72));let{v:A}=of(n.p,y,w,Math.max(.36,v),T);this.launch(t,A,M,c,S,g)}launch(t,e,n,s,r,a){let o=this.ball,l=Fn(...e);Object.assign(o,{v:e,spin:n,held:0,n:0,big:r==="panda"?1:0,hid:r==="camaleon"?1:0,pow:r,team:t.team,out:!1}),this.last=t.team,this.lastId=t.id,this.bounces=0,this.rally++,this.rally>1&&(this.serve=!1),this.hitAt=this.t,this.path=af(o),this.pathT=0,t.stats.hit++,t.stats.best=Math.max(t.stats.best,l),(s==="smash"||s==="kick")&&t.stats.smash++;let c=o.p;t.swing={kind:s,side:c[0]>=t.x?1:-1,y:c[1],p:c.slice()},t.hitT=0,t.want="",t.charge=0,t.rest=s==="dive"?.55:s==="smash"||s==="kick"?.26:.14,this.give(t,a?17:s==="serve"?4:10),this.emit("hit",{id:t.id,team:t.team,kind:s,pow:r,perfect:a,v:l,p:c.slice()})}power(t){if(t.energy<100||t.sup||this.phase!=="play")return!1;t.energy=0,t.stats.pow++;let e=this.men.filter(s=>s.team!==t.team),n=Sm[t.kind];if(this.emit("power",{id:t.id,team:t.team,kind:t.kind}),Vc[t.kind])t.sup=!0;else if(t.kind==="zorro")t.fast=n;else if(t.kind==="pulpo")for(let s of[...e,null])this.fx.push({type:"ink",team:1-t.team,t:n,x:s?bn(s.x+(this.rng()-.5)*2,-6.6+1.4,6.6-1.4):(this.rng()-.5)*7,z:s?bn(s.z,-13+1.6,13-1.6):-In(t.team)*7,r:1.9});else this.fx.push({type:t.kind==="elefante"?"wind":"ice",team:1-t.team,t:n,x:0,z:0,r:0});return!0}move(t,e,n){t.hitT+=n,t.rest=Math.max(0,t.rest-n),t.fast=Math.max(0,t.fast-n),t.stun=Math.max(0,t.stun-n);let s=In(t.team),r=e.mx||0,a=e.mz||0,o=Fn(r,a);o>1&&(r/=o,a/=o),t.ax=e.ax===void 0?r:e.ax,t.az=e.az===void 0?a:e.az,t.slow=this.fx.some(m=>m.type==="ink"&&m.team===t.team&&Fn(t.x-m.x,t.z-m.z)<m.r)?1:0;let l=this.fx.some(m=>m.type==="ice"&&m.team===t.team),c=this.fx.find(m=>m.type==="wind"&&m.team===t.team),h=this.phase==="play"||this.phase==="point";e.power&&!t.prev.power&&this.power(t),t.prev.power=!!e.power;for(let m of["hit","lob"])e[m]&&!t.prev[m]&&t.stun<=0&&(t.want=m,t.wantT=0,t.charge=0),!e[m]&&t.prev[m]&&t.want===m&&(t.wantT=.001),t.prev[m]=!!e[m];if(t.want&&(t.charge+=n,!t.prev[t.want]&&(t.wantT+=n)>.5&&(t.want="",t.charge=0)),this.phase==="serve"){t.id===this.serverId&&(t.x=bn(t.x+r*3*n,Math.sign(t.x)>0?.7:-6.6+.8,Math.sign(t.x)>0?6.6-.8:-.7));return}let d=t.speed*(t.fast>0?1.75:1)*(t.slow?.42:1)*(t.want&&t.charge>.1?.8:1)*(t.rest>0?.35:1)*(this.phase==="point"?.35:1);(t.stun>0||!h)&&(d=0);let u=r*d,p=a*d;if(t.dive>0)t.dive-=n,u=t.diveD[0],p=t.diveD[1],t.vx=u,t.vz=p;else{let m=(l?5:t.y>0?14:52)*n,g=u-t.vx,y=p-t.vz,w=Fn(g,y);w<=m?(t.vx=u,t.vz=p):(t.vx+=g/w*m,t.vz+=y/w*m)}c&&(t.vz+=s*30*n*(t.kind==="elefante"?.4:1)),t.x+=t.vx*n,t.z+=t.vz*n,(t.y>0||t.vy>0)&&(t.vy-=17*n,t.y=Math.max(0,t.y+t.vy*n),t.y===0&&(t.vy=0,this.emit("land",{id:t.id}))),t.x=bn(t.x,-6.6+.45,6.6-.45);let f=bn(t.z*s,.55,13-.45);f!==t.z*s&&l&&(t.vz*=-.4),t.z=f*s;let _=Fn(t.vx,t.vz);t.run=_,h&&this.phase==="play"&&this.reachBall(t,n)}reachBall(t){if(!t.want||t.stun>0||t.rest>.2||!this.can(t.team))return;let e=this.ball,n=In(t.team),s=this.path&&this.path.pts;if(!s)return;let r=this.t-this.hitAt,a=Math.max(0,Math.round((r-this.pathT)*60)),o=t.z-n*.35;if(t.sup&&t.kind==="rana"){let u=Fn(e.p[0]-t.x,e.p[2]-t.z);u<6.6&&(this.bounces>0||u<4)&&(this.emit("tongue",{id:t.id,p:e.p.slice()}),this.shoot(t,{d:0}));return}let l=(u,p=t.y)=>{let f=u[1]-p,_=f>1.75?f-1.75:f<.35?(.35-f)*.5:0;return Fn(u[0]-t.x,u[2]-o,_*1.2)};if(t.want==="hit"&&t.y===0&&t.vy===0&&t.dive<=0)for(let u=a+5;u<Math.min(s.length,a+17);u++){let p=s[u].p;if(p[1]<2.05||p[1]>t.jump+1.05||p[2]*n<0||Fn(p[0]-t.x-t.vx*.15,p[2]-o-t.vz*.15)>t.reach*.8)continue;let f=(u-a)/60,_=bn(p[1]-1.75,.15,2);if(!(s[u].v[1]>1.5&&p[1]<2.6)){t.vy=Math.min(8.2,_/f+8.5*f),this.emit("jump",{id:t.id});break}}let c=l(e.p),h=s[a+1],d=h?l(h.p,Math.max(0,t.y+t.vy/60)):9;if(c<t.reach&&(d>=c-.004||c<.42)){if(e.p[1]>1.95&&t.y===0&&t.want==="hit"&&t.vy<=0&&e.v[1]>0)return;this.shoot(t,{d:c,dive:t.dive>0});return}if(t.dive<=0&&t.y===0){let u=99,p=0;for(let _=a;_<Math.min(s.length,a+26)&&!(s[_].p[2]*n<0||s[_].n>1);_++){let m=l(s[_].p);m<u&&(u=m,p=_)}let f=(p-a)/60;if(u<90&&f>.05&&f<.3&&p<a+25){let _=s[p].p,m=_[0]-t.x,g=_[2]-o,y=Fn(m,g),w=t.reach*.85+t.run*f;if(y>w&&y<t.reach+2.5&&_[1]<1.9){let v=Math.min(13,y/Math.max(.12,f));t.dive=Math.max(f,.16)+.04,t.diveD=[m/y*v,g/y*v],this.emit("dive",{id:t.id})}}}}point(t,e){if(this.phase!=="play")return;let n=this.men[this.lastId];this.longest=Math.max(this.longest,this.rally),this.played++,n&&(n.team===t?n.stats.win++:n.stats.fail++),this.men.forEach(o=>{o.mood=o.team===t?1:-1,o.sup=!1,this.give(o,o.team===t?6:16)}),this.pts[t]++;let s=!1;this.pts[t]>=4&&(s=!0,this.games[t]++,this.pts=[0,0]),this.phase="point",this.phaseT=s?2.8:2.1,this.won=t;let a=this.games[t]>=this.need;this.emit("point",{team:t,why:e,id:n?n.id:-1,by:n?n.team:-1,rally:this.rally,game:s,end:a,p:this.ball.p.slice()}),a&&(this.over=!0,this.phaseT=3),this.newGame=s}touch(t){let e=this.ball,n=this.last,s=e.p[2]>0?0:1;if(t==="net"||t==="cord"){this.path=af(e,this.bounces),this.pathT=this.t-this.hitAt,this.emit(t,{p:e.p.slice()});return}if(t==="out"){this.emit("over",{p:e.p.slice()}),this.bounces?this.point(n,"over"):this.point(1-n,"out");return}if(t==="wall"){this.emit("wall",{p:e.p.slice(),v:Fn(...e.v)}),s!==n&&this.bounces===0&&this.point(1-n,"glass");return}if(this.bounces++,this.emit("bounce",{p:e.p.slice(),v:Math.abs(e.v[1]),n:this.bounces,side:s}),e.pow==="gorila"&&this.bounces===1){e.pow="",this.emit("quake",{p:e.p.slice()});for(let r of this.men)r.team!==n&&r.y<.3&&Fn(r.x-e.p[0],r.z-e.p[2])<4.3&&(r.stun=.55,r.want="")}this.phase==="play"&&(this.bounces===1?s===n&&this.point(1-n,"net"):this.point(n,s===n?"back":"double"))}step(t,e){this.t+=t,this.phaseT+=this.phase==="serve"?t:-t;let n=this.ball;for(let s of this.fx)s.t-=t;if(this.fx.length&&(this.fx=this.fx.filter(s=>s.t>0)),this.men.forEach((s,r)=>this.move(s,e[r]||{},t)),this.phase==="serve"){let s=this.men[this.serverId],r=In(s.team);if(n.p=[s.x+.42*r,.95,s.z-.35*r],this.phaseT>.5&&s.want||this.phaseT>(s.bot?2:9)){let a=bn(s.ax||0,-1,1),o=bn(s.charge/.5,0,1);if(s.prev[s.want]&&s.charge<.5)return;let l=Math.sign(this.boxX)*bn(3+a*Math.sign(this.boxX)*2.1,.8,5.2);s.want="hit",this.phase="play",this.phaseT=0;let{v:c}=of(n.p,l,-r*(5.6+o*1.5),1.08-o*.2-s.power*.015,.18);this.launch(s,c,[.72,.86],"serve","",!1),this.serve=!0}return}if(this.phase==="play"){let s=this.star;s?(s.t-=t,this.last>=0&&Fn(n.p[0]-s.x,n.p[1]-s.y,n.p[2]-s.z)<.82+(n.big?.3:0)?(this.star=null,this.starT=7+this.rng()*6,this.give(this.men[this.lastId],50),this.emit("star",{id:this.lastId,team:this.last,p:[s.x,s.y,s.z]})):s.t<=0&&(this.star=null,this.starT=5+this.rng()*5)):this.rally>1&&(this.starT-=t)<=0&&(this.star={x:(this.rng()-.5)*8.4,y:1.75+this.rng()*.8,z:0,t:9},this.emit("starOn",{p:[this.star.x,this.star.y,0]}))}if(this.phase==="play"||this.phase==="point"&&!n.held){let s=lf(n,t);s&&this.touch(s),this.phase==="play"&&this.t-this.hitAt>6&&this.point(this.last,"double")}if(this.phase==="point"&&this.phaseT<=0){if(this.over){this.phase="end",this.emit("end",{});return}this.newGame&&this.sv++,this.setup(),this.emit("setup",{})}}};var{clamp:qs,side:Wc,W:I1,L:cf}=us,co=Math.hypot,Dr=class{constructor(t,e,n=Math.random){Object.assign(this,{id:t,s:e,rng:n,in:{},seen:-1,plan:null,t:0,wait:0})}think(t,e){let n=t.men[this.id],s=this.in,r=this.s,a=this.rng,o=Wc(n.team),l=t.ball;if(n.bot=!0,n.err=(1-r)*.75,n.wild=(.035+(1-r)*.1)*(t.size===1?1+(1-r)*1.1:1),Object.assign(s,{mx:0,mz:0,hit:!1,lob:!1,power:!1}),t.phase==="serve")return t.serverId!==n.id||(this.wait||(this.wait=.9+a()*.7),t.phaseT>this.wait&&(s.hit=t.phaseT<this.wait+.15+r*.4,s.ax=this.sx===void 0?this.sx=a()*2-1:this.sx)),s;if(this.wait=0,this.sx=void 0,t.phase!=="play")return this.plan=null,s;this.seen!==t.hitAt&&(this.seen=t.hitAt,this.react=t.last===n.team?.1:.42-r*.22+a()*.14+(l.hid&&t.last!==n.team?.4:0),this.plan=null,this.t=0,this.off=[(a()-.5)*2*(1-r)*(l.hid?1.9:.85),(a()-.5)*2*(1-r)*(l.hid?1.9:.7)]),this.path!==t.path&&(this.path=t.path,this.plan=null);let c=t.t-t.hitAt,h,d=t.men.filter(m=>m.team===n.team),u=d.find(m=>m!==n);if(c<this.react)h=[n.x+n.vx*.1,n.z];else if(t.last!==n.team){this.t-=e,(!this.plan||this.t<=0)&&(this.t=.12,this.plan=this.choose(t,n,u));let m=this.plan;if(m){let g=m.t-(c-t.pathT);h=[m.x+this.off[0]*qs(g,0,1),m.z+this.off[1]*qs(g,0,1)];let y=.2+r*.42;if(g<y&&g>-.25&&(m.mine||n.sup&&n.kind==="rana")){let w=m.lob?"lob":"hit";s[w]=!0,n.want||this.aim(t,n,m)}n.want&&(s[n.want]=!0,s.ax=this.ax,s.az=this.az)}else h=this.post(t,n,u)}else this.plan=null,h=this.post(t,n,u);let p=h[0]-n.x,f=h[1]-n.z,_=co(p,f);if(_>.12){let m=Math.min(1,_/.55)*(.8+.2*r);s.mx=p/_*m,s.mz=f/_*m,s.ax===void 0&&(s.ax=0)}if(s.az===void 0&&(s.az=0),n.energy>=100&&!n.sup){let m=t.last!==n.team&&c>.2;(Vc[n.kind]||n.kind==="zorro"?m:t.last===n.team&&c<.3)&&a()<.006+r*.05&&(s.power=!0)}return s}choose(t,e,n){let s=Wc(e.team),r=t.path.pts,a=t.t-t.hitAt-t.pathT,o=t.ball,l=this.s;if(o.out)return null;let c=f=>{let _=null,m=1e9,g=f.speed*(f.fast>0?1.7:1)*(f.slow?.5:1)*.92;for(let y=Math.max(0,Math.floor(a*60));y<r.length;y+=3){let w=r[y];if(w.p[2]*s<.2||w.n>1||t.serve&&w.n===0)continue;let v=w.p[1],T=f.jump+(l>.3?.8:.3);if(v>T||v<.22)continue;let M=w.t-a,x=w.p[0],S=qs(w.p[2]*s+.35,.7,cf-.5)*s,P=Math.max(0,co(x-f.x,S-f.z)-f.reach*.55),A=P/g+.04;if(A>M+.06)continue;let N=v>2.05&&w.v[1]<2,z=Math.abs(S)<5,L=M*.55+Math.abs(v-1)*.7;N?L=z?.1-l*.5+M*.3:1.2-l*.5+M*.4:w.n===0&&(L=z?.5+M*.4+Math.abs(v-1.2)*.3:1.5+M),L+=Math.max(0,A-M*.8)*2,L<m&&(m=L,_={x:x-(x>=f.x?.55:-.55),z:S,t:w.t,h:v,smash:N,near:z,late:A>M*.85,n:w.n})}return _&&{..._,cost:m}},h=c(e),d=!!h;if(n){let f=c(n);if(f&&h){let _=r[Math.min(r.length-1,Math.max(0,Math.round(h.t*60)))].p[0],m=(_*e.home>0?-.35:.35)+(n.bot?0:_*n.home>0?.5:-.1);d=h.cost+m<f.cost||h.cost+m===f.cost&&e.id<n.id}else if(!h&&!f){let _=r[r.length-1].p;if(d=co(_[0]-e.x,_[2]-e.z)<co(_[0]-n.x,_[2]-n.z),d)return{x:_[0],z:qs(_[2]*s,.7,cf-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}}else if(!h){let f=r[r.length-1].p;return{x:f[0],z:qs(f[2]*s,.7,cf-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}if(!d||!h)return null;let u=t.men.filter(f=>f.team!==e.team),p=u.every(f=>Math.abs(f.z)<5.6);return this.lobFor!==t.hitAt&&(this.lobFor=t.hitAt,this.lob=this.rng()<(h.smash?0:p?.2+l*.35:h.late?.4:.07),this.short=this.rng()<(p?0:l*.13)),{...h,mine:!0,lob:this.lob||this.short}}aim(t,e,n){let s=t.men.filter(c=>c.team!==e.team),r=Wc(e.team),a=this.rng,o=0,l=-9;for(let c of[-1,-.6,-.2,.2,.6,1]){let h=c*I1*.8,d=Math.min(...s.map(u=>co(u.x+u.vx*.3-h,(u.z+r*8.5)*.35)))+a()*(1-this.s)*7;d>l&&(l=d,o=c)}this.ax=o,this.az=this.short&&n.lob?-r:0}post(t,e,n){let s=Wc(e.team),r=t.ball,a=t.men.filter(p=>p.team!==e.team),o,l,c=t.last!==e.team,h=a.some(p=>Math.abs(p.z)>7.6),d=t.path&&t.path.land,u=t.last===e.team&&d&&Math.abs(d.p[2])>9.4;if(l=c?Math.abs(e.z)<5.2?3.7:9:u||h?3.5+(1-this.s)*1.6:8.4,this.s<.2&&(l=Math.max(l,6)),n){let p=n.bot?e.home:(Math.sign(n.x-(e.home>0?.8:-.8))||1)*-1;n.bot||(e.home=p),o=p*3+qs(r.p[0],-4,4)*.28}else o=qs(r.p[0],-5,5)*.3,l=Math.max(l,c?7.6:5.4);return[o,l*s]}};var Ys=[{id:"coco",f:"r",c:["#a8622c","#fff0d2"],up:"control"},{id:"rayo",f:"l",c:["#ffd21f","#1d2a7a"],up:"reach"},{id:"volcan",f:"d",c:["#ff4326","#3a1024"],up:"power"},{id:"sandia",f:"r",c:["#ff5468","#1f9d4d"],up:"control",wins:3},{id:"galaxia",f:"l",c:["#4b22b8","#ff8be0"],up:"reach",wins:6},{id:"oro",f:"d",c:["#ffc22e","#ffffff"],up:"power",wins:10}],fs=i=>Ys.find(t=>t.id===i)||Ys[0],pf={gorila:"volcan",rana:"rayo",zorro:"coco",elefante:"oro",pulpo:"galaxia",pinguino:"rayo",camaleon:"sandia",panda:"volcan"},mf={r:[.182,.365,.125,.1,.56],l:[.176,.41,.1,.095,.58],d:[.176,.47,.075,.135,.585]},gf=(i,t)=>{let[e,n,s,r,a]=mf[t];i.moveTo(-.024,.13),i.bezierCurveTo(-.06,.2,-e,n-.13,-e,n),i.bezierCurveTo(-e,n+s,-r,a,0,a),i.bezierCurveTo(r,a,e,n+s,e,n),i.bezierCurveTo(e,n-.13,.06,.2,.024,.13),i.closePath()},bm=i=>{let t=mf[i][1]+(i==="d"?-.03:.005),e=[];for(let[n,s]of[[0,1],[.052,6],[.102,11]])for(let r=0;r<s;r++){let a=r/s*6.283+n*9;e.push([Math.cos(a)*n,t+Math.sin(a)*n])}return e},wi=.2,xf=.11,qc=.5,hf={},uf={},ff={};function wm(i,t){let[e,n]=t.c,s=mf[t.f][1],r=(o,l,c=0,h=s)=>{i.fillStyle=l,i.beginPath(),i.arc(c,h,o,0,7),i.fill()},a=(o,l)=>{i.fillStyle=l,i.beginPath(),o.forEach(([c,h],d)=>i[d?"lineTo":"moveTo"](c,h)),i.closePath(),i.fill()};if(i.fillStyle=e,i.fillRect(-wi,xf-.02,wi*2,qc+.04),t.id==="coco"){r(.142,"#7d431b"),r(.125,n);for(let o of[-1,0,1])r(.021,"#7d431b",o*.05,s+(o?.035:-.03))}if(t.id==="rayo"&&(a([[-.2,.3],[.2,.5],[.2,.62],[-.2,.42]],"#ffef9a"),a([[.055,s+.15],[-.085,s-.02],[-.012,s-.01],[-.055,s-.16],[.09,s+.035],[.012,s+.025]],n)),t.id==="volcan"&&(a([[-.2,.1],[.2,.1],[.2,s-.02],[.13,s+.07],[.085,s-.03],[.03,s+.1],[-.03,s-.01],[-.085,s+.075],[-.13,s-.03],[-.2,s+.05]],"#ff9d1f"),a([[-.2,.1],[.2,.1],[.2,s-.12],[.12,s-.04],[.06,s-.12],[0,s],[-.06,s-.12],[-.12,s-.04],[-.2,s-.12]],"#ffe04a")),t.id==="sandia"){i.fillStyle=n,i.fillRect(-wi,0,wi*2,1),r(.155,"#d9f7c8"),r(.14,e);for(let o=0;o<9;o++){let l=o*2.4,c=.03+o*.0105;i.fillStyle="#2a1018",i.beginPath(),i.ellipse(Math.cos(l)*c,s+Math.sin(l)*c,.007,.013,l,0,7),i.fill()}}if(t.id==="galaxia"){let o=i.createRadialGradient(0,s,0,0,s,.2);o.addColorStop(0,"#ff7bd5"),o.addColorStop(.5,"#7a35e0"),o.addColorStop(1,"#26125f"),i.fillStyle=o,i.fillRect(-wi,0,wi*2,1);for(let l=0;l<46;l++){let c=l*2.399,h=.024*Math.sqrt(l);r(l%5?.0035:.009,"#ffffff",Math.cos(c)*h,s+Math.sin(c)*h)}i.strokeStyle="#ffe28a",i.lineWidth=.013,i.beginPath(),i.ellipse(0,s,.12,.035,.5,0,7),i.stroke(),r(.045,"#ffd257")}t.id==="oro"&&(a([[-.2,.2],[.2,.42],[.2,.5],[-.2,.28]],"#ffe58c"),a([[-.09,s-.07],[.09,s-.07],[.115,s+.06],[.05,s+.005],[0,s+.095],[-.05,s+.005],[-.115,s+.06]],n),r(.014,"#ff3b7d",0,s-.035)),i.lineWidth=.036,i.strokeStyle=t.id==="sandia"?"#0f6b33":t.id==="oro"?"#e08a00":t.id==="coco"?"#5f2f10":t.id==="galaxia"?"#ff8be0":n,i.beginPath(),gf(i,t.f),i.stroke()}function L1(i){if(hf[i.id])return hf[i.id];let t=document.createElement("canvas"),e=640;t.width=wi*2*e,t.height=qc*e;let n=t.getContext("2d");n.setTransform(e,0,0,-e,wi*e,(xf+qc)*e),wm(n,i);let s=new hn(t);return s.colorSpace=Ve,s.anisotropy=4,hf[i.id]=s}function D1(i){if(uf[i])return uf[i];let t=new ns;gf(t,i);let e=new es;e.moveTo(0,.165),e.lineTo(-.036,.225),e.lineTo(.036,.225),e.closePath(),t.holes.push(e);for(let[a,o]of bm(i)){let l=new es;l.absarc(a,o,.0115,0,6.283,!0),t.holes.push(l)}let n=new Bs(t,{depth:.036,bevelEnabled:!0,bevelSize:.009,bevelThickness:.009,bevelSegments:2,curveSegments:9});n.translate(0,0,-.018);let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,(s.getX(a)+wi)/(wi*2),(s.getY(a)-xf)/qc);return uf[i]=n}var Xc=null,df=null;function Em(i){let t=fs(i),e=new Je;Xc||(Xc=new Ui(.023,.15,4,10),Xc.translate(0,.045,0),df=new ai(.031,.031,.02,12),df.translate(0,-.045,0));let n=new Yt(D1(t.f),new ke({map:L1(t),roughness:.3,metalness:0})),s=new Yt(Xc,new ke({color:"#f4f6ff",roughness:.8})),r=new Yt(df,s.material);return n.castShadow=!0,e.add(n,s,r),e.scale.setScalar(1.34),e.userData.shared=!0,e}function _f(i){if(ff[i])return ff[i];let t=fs(i),e=document.createElement("canvas"),n=150;e.width=80,e.height=112;let s=e.getContext("2d");s.setTransform(n,0,0,-n,40,92),s.lineCap="round",s.strokeStyle="#1a1b4b",s.lineWidth=.075,s.beginPath(),s.moveTo(0,-.05),s.lineTo(0,.16),s.stroke(),s.strokeStyle="#ffffff",s.lineWidth=.042,s.stroke(),s.lineWidth=.034,s.strokeStyle="#1a1b4b",s.beginPath(),gf(s,t.f),s.stroke(),s.save(),s.clip(),wm(s,t),s.restore(),s.fillStyle="rgba(26,27,75,.55)";for(let[r,a]of bm(t.f))s.beginPath(),s.arc(r,a,.008,0,7),s.fill();return ff[i]=e.toDataURL()}var Zs=Math.hypot,Yc=(i,t,e)=>i<t?t:i>e?e:i,Tm=i=>{let t=new Lt(i);return[t.r,t.g,t.b]},Zc=class{constructor(){this.prims=[],this.paints=[],this.bones=[],this.map={},this.extra=[]}bone(t,e,n){return this.map[t]=this.bones.length,this.bones.push({name:t,parent:e?this.map[e]:-1,pos:n}),this}_p(t,e,n,s,r){let a=n==="T";return this.prims.push({...t,b:this.map[e],c:a?[1,1,1]:Tm(n),t:a?1:0,k:s===void 0?.05:s,tag:r||e}),this}ell(t,e,n,s,r,a,o){let l=null;if(o){let f=new ie().makeRotationFromEuler(new yn(...o)).elements;l=[f[0],f[1],f[2],f[4],f[5],f[6],f[8],f[9],f[10]]}let c=typeof s=="number"?[s,s,s]:s,h=Math.max(...c),d=c.map(f=>1/f),u=c.map(f=>1/f/f),p=Math.min(...c);return this._p({c0:n,rad:h,d(f,_,m){let g=f-n[0],y=_-n[1],w=m-n[2];if(l){let M=g*l[0]+y*l[1]+w*l[2],x=g*l[3]+y*l[4]+w*l[5],S=g*l[6]+y*l[7]+w*l[8];g=M,y=x,w=S}if(p===h)return Zs(g,y,w)-h;let v=Zs(g*d[0],y*d[1],w*d[2]),T=Zs(g*u[0],y*u[1],w*u[2]);return T<1e-6?-p:v*(v-1)/T}},t,e,r,a)}cap(t,e,n,s,r,a,o,l){let c=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],h=c[0]**2+c[1]**2+c[2]**2||1e-9;return this._p({d(d,u,p){let f=d-n[0],_=u-n[1],m=p-n[2],g=Yc((f*c[0]+_*c[1]+m*c[2])/h,0,1);return Zs(f-c[0]*g,_-c[1]*g,m-c[2]*g)-(r+(a-r)*g)}},t,e,o,l)}chain(t,e,n,s,r){for(let a=0;a<n.length-1;a++)this.cap(Array.isArray(t)?t[Math.min(a,t.length-1)]:t,e,n[a],n[a+1],n[a][3],n[a+1][3],a?Math.min(.02,s||.02):s,r);return this}paint(t,e){let n=t==="T";return this.paints.push({c:n?[1,1,1]:Tm(t),t:n?1:0,f:e}),this}dist(t,e,n){let s=1e9;for(let r of this.prims){let a=r.d(t,e,n),o=r.k;if(s>1e8){s=a;continue}if(o<=0){a<s&&(s=a);continue}let l=Math.max(o-Math.abs(s-a),0)/o;s=Math.min(s,a)-l*l*o*.25}return s}grad(t,e,n,s=.006){let r=[this.dist(t+s,e,n)-this.dist(t-s,e,n),this.dist(t,e+s,n)-this.dist(t,e-s,n),this.dist(t,e,n+s)-this.dist(t,e,n-s)],a=Zs(...r)||1;return[r[0]/a,r[1]/a,r[2]/a]}hit(t,e,n=1.5){let s=Zs(...e),r=e.map(o=>o/s),a=n;for(let o=0;o<90;o++){let l=this.dist(t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a);if(l<.001||(a-=l*.8,a<0))break}return[t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a]}mesh(t=.02){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let B=-1.4;B<=1.4;B+=.1)for(let X=-.2;X<=2.7;X+=.1)for(let Q=-1.4;Q<=1.4;Q+=.1)if(this.dist(B,X,Q)<.13){let _t=[B,X,Q];for(let k=0;k<3;k++)e[k]=Math.min(e[k],_t[k]-.13),n[k]=Math.max(n[k],_t[k]+.13)}let s=5,r=[0,1,2].map(B=>Math.ceil((n[B]-e[B])/t/s)*s+1),[a,o,l]=r,c=new Float32Array(a*o*l).fill(1),h=(B,X,Q)=>B+a*(X+o*Q),d=t*s*.9;for(let B=0;B<l-1;B+=s)for(let X=0;X<o-1;X+=s)for(let Q=0;Q<a-1;Q+=s){let _t=this.dist(e[0]+(Q+s/2)*t,e[1]+(X+s/2)*t,e[2]+(B+s/2)*t);if(Math.abs(_t)>d*1.35){if(_t<0)for(let k=B;k<=B+s;k++)for(let q=X;q<=X+s;q++)for(let ot=Q;ot<=Q+s;ot++)c[h(ot,q,k)]===1&&(c[h(ot,q,k)]=-1);continue}for(let k=B;k<=B+s;k++)for(let q=X;q<=X+s;q++)for(let ot=Q;ot<=Q+s;ot++){let xt=h(ot,q,k);Math.abs(c[xt])===1&&(c[xt]=this.dist(e[0]+ot*t,e[1]+q*t,e[2]+k*t))}}let u=new Int32Array(a*o*l).fill(-1),p=[],f=[],_=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],m=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],g=new Array(8);for(let B=0;B<l-1;B++)for(let X=0;X<o-1;X++)for(let Q=0;Q<a-1;Q++){let _t=0,k=h(Q,X,B);g[0]=c[k],g[1]=c[k+1],g[2]=c[k+a],g[3]=c[k+a+1],g[4]=c[k+a*o],g[5]=c[k+a*o+1],g[6]=c[k+a*o+a],g[7]=c[k+a*o+a+1];for(let Tt=0;Tt<8;Tt++)g[Tt]<0&&(_t|=1<<Tt);if(_t===0||_t===255)continue;let q=0,ot=0,xt=0,ut=0;for(let[Tt,Xt]of m)if(g[Tt]<0!=g[Xt]<0){let At=g[Tt]/(g[Tt]-g[Xt]);q+=_[Tt][0]+(_[Xt][0]-_[Tt][0])*At,ot+=_[Tt][1]+(_[Xt][1]-_[Tt][1])*At,xt+=_[Tt][2]+(_[Xt][2]-_[Tt][2])*At,ut++}u[k]=p.length/3,p.push(e[0]+(Q+q/ut)*t,e[1]+(X+ot/ut)*t,e[2]+(B+xt/ut)*t)}let y=(B,X,Q,_t,k)=>{B<0||X<0||Q<0||_t<0||(k?f.push(B,X,Q,B,Q,_t):f.push(B,Q,X,B,_t,Q))};for(let B=1;B<l-1;B++)for(let X=1;X<o-1;X++)for(let Q=1;Q<a-1;Q++){let _t=h(Q,X,B),k=c[_t]<0;k!==c[_t+1]<0&&y(u[h(Q,X-1,B-1)],u[h(Q,X,B-1)],u[_t],u[h(Q,X-1,B)],k),k!==c[_t+a]<0&&y(u[h(Q-1,X,B-1)],u[h(Q-1,X,B)],u[_t],u[h(Q,X,B-1)],k),k!==c[_t+a*o]<0&&y(u[h(Q-1,X-1,B)],u[h(Q,X-1,B)],u[_t],u[h(Q-1,X,B)],k)}let w=p.length/3,v=[],T=this.prims,M=new Float64Array(this.bones.length);for(let B=0;B<w;B++){let X=p[B*3],Q=p[B*3+1],_t=p[B*3+2],k=this.grad(X,Q,_t),q=Yc(this.dist(X,Q,_t),-t,t);X-=k[0]*q,Q-=k[1]*q,_t-=k[2]*q,k=this.grad(X,Q,_t);let ot=1e9,xt=T.map(At=>{let Dt=At.d(X,Q,_t);return Dt<ot&&(ot=Dt),Dt});M.fill(0),xt.forEach((At,Dt)=>{let Qt=At-ot;Qt<.16&&(M[T[Dt].b]+=Math.exp(-Qt/.022))});let ut=0;for(let At of[.03,.08,.16])ut+=Yc((At-this.dist(X+k[0]*At,Q+k[1]*At,_t+k[2]*At))/At,0,1);let Tt=[...M.keys()].sort((At,Dt)=>M[Dt]-M[At]).slice(0,4),Xt=Tt.reduce((At,Dt)=>At+M[Dt],0);v.push({p:[X,Q,_t],n:k,ao:1-ut/3*.75,b:Tt,w:Tt.map(At=>M[At]/Xt),c:this.colorAt(X,Q,_t,k)})}let x=[],S=[],P=[],A=[],N=[],z=[],L=new Map,V=0,G=(B,X)=>{let Q=B.k||(B.k=new Map);if(Q.has(X))return Q.get(X);let _t=this.pal[X];return x.push(...B.p),S.push(...B.n),P.push(_t[0]*B.ao,_t[1]*B.ao,_t[2]*B.ao,_t[3]),A.push(...B.b),N.push(...B.w),Q.set(X,V),V++},j=(B,X,Q)=>{let _t=B.p.map((xt,ut)=>xt+(X.p[ut]-xt)*Q),k=B.n.map((xt,ut)=>xt+(X.n[ut]-xt)*Q),q=Zs(...k)||1,ot=Q<.5?B:X;return{p:_t,n:k.map(xt=>xt/q),ao:B.ao+(X.ao-B.ao)*Q,b:ot.b,w:ot.w}},W=(B,X,Q,_t)=>{let k=new Map;B.b.forEach((xt,ut)=>k.set(xt,B.w[ut]*(1-Q))),X.b.forEach((xt,ut)=>k.set(xt,(k.get(xt)||0)+X.w[ut]*Q));let q=[...k].sort((xt,ut)=>ut[1]-xt[1]).slice(0,4),ot=q.reduce((xt,ut)=>xt+ut[1],0);for(;q.length<4;)q.push([0,0]);return _t.b=q.map(xt=>xt[0]),_t.w=q.map(xt=>xt[1]/ot),_t},at=(B,X)=>{let Q=B<X?B*1e6+X:X*1e6+B;if(L.has(Q))return L.get(Q);let _t=v[Math.min(B,X)],k=v[Math.max(B,X)],q=0,ot=1;for(let Tt=0;Tt<7;Tt++){let Xt=(q+ot)/2,At=j(_t,k,Xt);this.colorAt(...At.p,At.n)===_t.c?q=Xt:ot=Xt}let xt=Yc((q+ot)/2,.02,.98),ut=W(_t,k,xt,j(_t,k,xt));return L.set(Q,ut),ut};for(let B=0;B<f.length;B+=3){let X=[f[B],f[B+1],f[B+2]],Q=X.map(Dt=>v[Dt].c);if(Q[0]===Q[1]&&Q[1]===Q[2]){z.push(...X.map(Dt=>G(v[Dt],Q[0])));continue}let _t=[0,1,2].map(Dt=>Q[Dt]!==Q[(Dt+1)%3]?at(X[Dt],X[(Dt+1)%3]):null),k=_t.indexOf(null);if(k<0){let Dt=v[X[0]],Qt=W(Dt,v[X[1]],.5,j(j(Dt,v[X[1]],.5),v[X[2]],.333));for(let st=0;st<3;st++){let St=G(v[X[st]],Q[st]),vt=G(_t[st],Q[st]),Pt=G(_t[(st+2)%3],Q[st]),yt=G(Qt,Q[st]);z.push(St,vt,yt,St,yt,Pt)}continue}let q=k,ot=(k+1)%3,xt=(k+2)%3,ut=_t[ot],Tt=_t[xt],Xt=Q[q],At=Q[xt];z.push(G(v[X[q]],Xt),G(v[X[ot]],Xt),G(ut,Xt),G(v[X[q]],Xt),G(ut,Xt),G(Tt,Xt),G(Tt,At),G(ut,At),G(v[X[xt]],At))}let K=new ve;return K.setAttribute("position",new Kt(x,3)),K.setAttribute("normal",new Kt(S,3)),K.setAttribute("color",new Kt(P,4)),K.setAttribute("skinIndex",new Ki(A,4)),K.setAttribute("skinWeight",new Kt(N,4)),K.setIndex(z),K}colorAt(t,e,n,s){if(!this.pal){this.pal=[];let l=new Map;for(let c of[...this.prims,...this.paints]){let h=c.c.join()+c.t;l.has(h)||(l.set(h,this.pal.length),this.pal.push([...c.c,c.t])),c.i=l.get(h)}}let r=null,a=1e9;for(let l of this.prims){let c=l.d(t,e,n);c<a&&(a=c,r=l)}let o=r.i;for(let l of this.paints)l.f(t,e,n,r.tag,s)<0&&(o=l.i);return o}};function Am(i,t={}){let e=new ke({vertexColors:!0,roughness:.62,metalness:0,...t}),n={tc:{value:new Lt(i)},rim:{value:.55},fl:{value:new fe(1,1,1,0)}};return e.userData.u=n,e.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 tc; uniform float rim; uniform vec4 fl;`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(vColor.rgb,vColor.rgb*tc,vColor.a);").replace("#include <opaque_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6); outgoingLight+=fr*rim*(diffuseColor.rgb*.8+.12)*(.45+.55*normal.y); outgoingLight=mix(outgoingLight,fl.rgb,fl.a*(.35+.65*fr));
#include <opaque_fragment>`)},e}var Vn=i=>{i(1,"L"),i(-1,"R")};function ds(i,t){let{hip:e,hx:n,leg:s,legR:r,foot:a,sh:o,arm:l,armR:c,hand:h,chest:d,neck:u,col:p}=t;i.bone("hips",null,[0,e,0]).bone("chest","hips",[0,d,0]).bone("head","chest",[0,u,t.nz||0]),Vn((f,_)=>{let m=[f*o[0],o[1],o[2]||0],g=[f*.5,-.866,0],y=m.map((x,S)=>x+g[S]*l[0]),w=y.map((x,S)=>x+g[S]*l[1]);if(i.bone("ua"+_,"chest",m).bone("fa"+_,"ua"+_,y).bone("ha"+_,"fa"+_,w),!t.noArm){i.cap("ua"+_,p.arm,m,y,c[0],c[1],t.ak||.06,"arm").cap("fa"+_,p.fore||p.arm,y,w,c[1],c[2],.03,"fore");let x=w.map((A,N)=>A+g[N]*h*.5),S=[-f*.866,-.5*1,0],P=(A,N,z)=>[x[0]+g[0]*h*A+S[0]*h*N,x[1]+g[1]*h*A+S[1]*h*N,x[2]+h*z];i.ell("ha"+_,p.hand,x,[h*.9,h*.9,h*.98],.03,"hand");for(let A of[-1,0,1])i.cap("ha"+_,p.hand,P(.62,-.42,A*.6),P(.62,.42,A*.6),h*.33,h*.31,.016,"hand");i.cap("ha"+_,p.hand,P(-.1,.62,.55),P(.42,.78,.3),h*.32,h*.27,.02,"hand")}let v=[f*n,e,0],T=[f*n,e-s[0],.012],M=[f*n,e-s[0]-s[1],0];i.bone("th"+_,"hips",v).bone("sh"+_,"th"+_,T).bone("ft"+_,"sh"+_,M),t.noLeg||(i.cap("th"+_,p.leg,v,T,r[0],r[1],.06,"leg").cap("sh"+_,p.shin||p.leg,T,M,r[1],r[2]||r[1],.03,"shin"),i.ell("ft"+_,p.foot,[M[0]+f*.012,a[1]*.92,a[2]*.38],a,.03,"foot"),t.shoe&&i.ell("ft"+_,p.sole||"#ffffff",[M[0]+f*.012,a[1]*.4,a[2]*.38],[a[0]*1.08,a[1]*.55,a[2]*1.07],.012,"sole"))}),i.o=t,t.sleeve&&i.paint("T",(f,_,m,g)=>g==="arm"?Math.abs(f)-o[0]-t.sleeve:1)}var ps=(i,t,e,n,s,r={})=>i.extra.push({t:"eyes",x:t,y:e,z:n,r:s,...r}),Rm=(i,t,e,n="#1a1416",s="head")=>i.extra.push({t:"gloss",c:t,r:e,col:n,bone:s}),N1={gorila(i){let t="#566797",e="#d3dcef",n="#3d4a72";ds(i,{hip:.5,hx:.17,leg:[.2,.2],legR:[.125,.1,.095],foot:[.115,.085,.17],sh:[.36,1.06],arm:[.34,.33],armR:[.13,.125,.13],hand:.135,chest:.72,neck:1.18,nz:.06,col:{arm:t,fore:n,hand:e,leg:"#22315c",shin:t,foot:"T",sole:"#ffffff"},shoe:!0,ak:.1}),i.ell("hips","#22315c",[0,.56,0],[.27,.17,.22],.05,"short").ell("chest","T",[0,.8,.02],[.33,.27,.26],.08,"torso").ell("chest","T",[0,1,.02],[.37,.22,.26],.1,"torso").ell("chest",t,[0,1.16,-.03],[.3,.14,.2],.1,"neck"),i.ell("head",t,[0,1.36,.08],[.235,.24,.23],.06,"head").ell("head",t,[0,1.55,0],[.13,.1,.16],.12,"head").ell("head",e,[0,1.28,.22],[.2,.13,.135],.035,"muz").ell("head",e,[0,1.42,.235],[.17,.085,.08],.04,"muz").ell("head",t,[0,1.492,.222],[.175,.04,.062],.045,"brow"),Vn(s=>i.ell("head",e,[s*.235,1.38,.04],[.04,.068,.05],.015,"ear")),ps(i,.075,1.415,.275,.052,{iris:"#7a4a1c",lid:n,tone:.3}),i.extra.push({t:"nostril",y:1.33,x:.038,r:.017},{t:"mouth",y:1.235,w:.115}),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.abs(r-.86)-.022:1)},rana(i){let t="#58c22b",e="#d9f2a0",n="#379a1c";ds(i,{hip:.42,hx:.15,leg:[.19,.2],legR:[.095,.06,.05],foot:[.12,.045,.19],sh:[.21,.74],arm:[.2,.2],armR:[.055,.048,.045],sleeve:.09,hand:.075,chest:.56,neck:.82,col:{arm:t,hand:t,leg:t,foot:n}}),i.ell("hips","#ffffff",[0,.46,0],[.2,.13,.17],.05,"short").ell("chest","T",[0,.64,0],[.215,.2,.18],.06,"torso"),i.ell("head",t,[0,.99,.03],[.33,.21,.26],.05,"head").ell("head",e,[0,.92,.07],[.3,.135,.235],.04,"jaw"),Vn(s=>{i.ell("head",t,[s*.17,1.165,.06],.115,.05,"head")}),ps(i,.172,1.19,.1,.1,{iris:"#ff9d1f",lid:n,slit:!0,sep:!0}),i.extra.push({t:"nostril",y:1.05,x:.035,r:.012},{t:"mouth",y:.965,w:.245}),i.paint(n,(s,r,a,o)=>o==="head"&&a<.1?Math.min(Math.hypot(s-.1,r-1.1,a+.12)-.06,Math.hypot(s+.13,r-1.05,a+.16)-.075,Math.hypot(s,r-1.18,a+.02)-.04):o==="leg"?Math.abs(r-.33)-.02:1).paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.abs(s+r*.9-.56)-.022:1)},zorro(i){let t="#ff7a1c",e="#fff3e2",n="#4a2413";ds(i,{hip:.5,hx:.11,leg:[.22,.22],legR:[.085,.062,.055],foot:[.082,.066,.145],sh:[.2,.87],arm:[.22,.21],armR:[.058,.05,.05],sleeve:.1,hand:.076,chest:.66,neck:.97,col:{arm:t,fore:n,hand:n,leg:"#ffffff",shin:n,foot:"T",sole:"#ffffff"},shoe:!0}),i.ell("hips","#ffffff",[0,.53,0],[.17,.115,.14],.04,"short").ell("chest","T",[0,.75,0],[.185,.2,.145],.05,"torso").ell("chest",e,[0,.92,.06],[.12,.08,.1],.03,"neck"),i.ell("head",t,[0,1.17,.02],[.255,.215,.22],.05,"head").ell("head",e,[0,1.09,.13],[.21,.12,.14],.04,"cheek").cap("head",e,[0,1.1,.2],[0,1.09,.345],.075,.04,.06,"muz"),Vn(s=>i.ell("head",e,[s*.2,1.09,.06],[.09,.08,.08],.04,"cheek")),Vn((s,r)=>{i.bone("ear"+r,"head",[s*.15,1.33,0]).cap("ear"+r,t,[s*.145,1.31,0],[s*.205,1.52,-.01],.085,.018,.03,"ear")}),i.paint(n,(s,r,a,o)=>o==="ear"?1.455-r:1).paint(e,(s,r,a,o,l)=>o==="ear"&&l[2]>.45&&r<1.45?Math.abs(Math.abs(s)-.17-(r-1.38)*.28)-.035:1),ps(i,.098,1.185,.185,.066,{iris:"#1e9e6a",lid:t,tone:.16}),Rm(i,[0,1.125,.372],[.036,.028,.028]),i.extra.push({t:"mouth",y:1.05,w:.08}),i.bone("tail1","hips",[0,.5,-.12]).bone("tail2","tail1",[0,.55,-.36]).bone("tail3","tail2",[0,.74,-.56]),i.chain(["tail1","tail2"],t,[[0,.5,-.11,.045],[0,.52,-.34,.12],[0,.72,-.54,.15]],.03,"tail").cap("tail3",e,[0,.72,-.54],[0,.98,-.6],.14,.02,.03,"tail"),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.min(Math.abs(Math.abs(s)-.14)-.016,1):1)},elefante(i){let t="#8fa3c4",e="#7488ab",n="#f5a3b5";ds(i,{hip:.52,hx:.19,leg:[.21,.2],legR:[.15,.135,.135],foot:[.145,.09,.17],sh:[.34,1],arm:[.27,.25],armR:[.11,.1,.1],sleeve:.16,hand:.115,chest:.74,neck:1.18,nz:.03,col:{arm:t,hand:t,leg:"#ffffff",shin:t,foot:"T",sole:"#ffffff"},shoe:!0,ak:.08}),i.ell("hips","#ffffff",[0,.58,0],[.35,.2,.3],.05,"short").ell("chest","T",[0,.84,.02],[.375,.32,.325],.08,"torso"),i.ell("head",t,[0,1.42,.05],[.285,.27,.26],.06,"head").ell("head",t,[0,1.32,.14],[.19,.16,.18],.06,"head"),i.bone("tr1","head",[0,1.32,.3]).bone("tr2","tr1",[0,1.1,.46]),i.chain(["tr1","tr1","tr2","tr2"],t,[[0,1.36,.24,.1],[0,1.24,.41,.083],[0,1.08,.47,.07],[0,.96,.56,.06],[0,.985,.66,.058]],.06,"trunk"),Vn((s,r)=>{i.bone("ear"+r,"head",[s*.25,1.45,0]).ell("ear"+r,t,[s*.46,1.42,-.03],[.24,.285,.062],.05,"ear",[0,s*-.35,s*-.12]).cap("head","#fffbe9",[s*.13,1.22,.24],[s*.17,1.13,.36],.032,.012,.012,"tusk")}),i.paint(n,(s,r,a,o,l)=>o==="ear"&&l[2]>.5?Math.hypot((Math.abs(s)-.47)/.165,(r-1.41)/.21)*.17-.17:1,.012).paint(e,(s,r,a,o)=>o==="trunk"?Math.sin((r*.9-a*.6)*75)*.02+.012:1,.012),ps(i,.13,1.455,.24,.064,{iris:"#3c66d8",lid:e,tone:.1}),i.extra.push({t:"hair",col:"#4d5b7a",at:[0,1.69,.04],n:3}),i.bone("tail1","hips",[0,.62,-.28]).chain("tail1",e,[[0,.62,-.27,.03],[0,.5,-.4,.022],[0,.42,-.42,.034]],.02,"tail"),i.paint("#ffffff",(s,r,a,o)=>o==="torso"?Math.min(Math.abs(r-.98)-.018,Math.abs(r-.92)-.018):1)},pulpo(i){let t="#b34be0",e="#8a2fc0",n="#ffb3e6";ds(i,{hip:.46,hx:.12,leg:[.17,.17],legR:[.06,.06],foot:[.05,.05,.05],sh:[.2,.74],arm:[.23,.23],armR:[.062,.055,.05],hand:.07,chest:.6,neck:.82,noLeg:!0,col:{arm:t,hand:t,leg:t,foot:t}}),i.ell("hips",t,[0,.48,0],[.19,.13,.17],.05,"low").ell("chest","T",[0,.66,0],[.195,.17,.165],.05,"torso").ell("chest","#ffffff",[0,.8,.01],[.13,.045,.12],.02,"collar"),i.ell("head",t,[0,1.12,-.02],[.3,.28,.28],.05,"head").ell("head",t,[0,1.3,-.12],[.235,.22,.24],.12,"head").ell("head",t,[0,.98,.06],[.24,.13,.2],.06,"head");for(let s=0;s<6;s++){let r=(s+.5)/6*Math.PI*2,a=Math.sin(r),o=Math.cos(r),l="te"+s;i.bone(l+"a","hips",[a*.1,.43,o*.1]).bone(l+"b",l+"a",[a*.24,.22,o*.24]).chain([l+"a",l+"a",l+"b",l+"b"],t,[[a*.09,.43,o*.09,.085],[a*.2,.3,o*.2,.072],[a*.26,.16,o*.26,.06],[a*.37,.06,o*.37,.048],[a*.47,.085,o*.47,.03]],.05,"tent")}i.paint(n,(s,r,a,o,l)=>o==="tent"&&l[1]<-.25?-.01:1,.02).paint(e,(s,r,a,o)=>o==="head"?Math.min(Math.hypot(s-.16,r-1.4,a+.05)-.05,Math.hypot(s+.13,r-1.45,a+.1)-.062,Math.hypot(s+.24,r-1.28,a+.02)-.036,Math.hypot(s-.05,r-1.52,a+.15)-.04):1),ps(i,.115,1.13,.2,.088,{iris:"#ffcf1f",lid:e,tone:.12}),i.extra.push({t:"mouth",y:.975,w:.085}),Vn(s=>i.extra.push({t:"blush",x:s*.195,y:1.03,r:.04,col:"#ff7ad0"}))},pinguino(i){let t="#24386e",e="#ffffff",n="#ffa51f";ds(i,{hip:.3,hx:.12,leg:[.11,.11],legR:[.075,.06,.05],foot:[.11,.04,.16],sh:[.25,.74],arm:[.2,.2],armR:[.06,.06,.05],hand:.058,chest:.5,neck:.86,col:{arm:t,hand:t,leg:t,foot:n}}),i.ell("hips",t,[0,.4,0],[.265,.22,.235],.06,"body").ell("chest",t,[0,.62,0],[.255,.28,.22],.1,"body").ell("head",t,[0,1.05,.01],[.235,.225,.22],.07,"head").ell("chest","T",[0,.845,.01],[.2,.055,.185],.025,"scarf").cap("chest","T",[.1,.82,.17],[.15,.63,.235],.045,.055,.015,"scarf"),i.paint(e,(s,r,a,o)=>o==="body"?Math.hypot(s/.2,(r-.5)/.31)*.2-.2+(a<0?1:0):o==="head"?a<.02?1:Math.min(Math.hypot(Math.abs(s)-.085,r-1.07)-.092,Math.hypot(s/1.5,r-.97)-.085):1),i.ell("head",n,[0,1,.24],[.07,.034,.09],.015,"beak").ell("head","#e8801a",[0,.972,.225],[.052,.022,.065],.01,"beak"),ps(i,.085,1.075,.178,.056,{iris:"#1c2a55",lid:t,tone:.05,big:!0}),Vn(s=>i.extra.push({t:"blush",x:s*.15,y:.985,r:.03,col:"#ffa3b8"})),i.bone("tail1","hips",[0,.25,-.2]).cap("tail1",t,[0,.27,-.17],[0,.2,-.33],.07,.02,.04,"tail"),i.extra.push({t:"hair",col:"#24386e",at:[0,1.275,.02],n:3})},camaleon(i){let t="#18c08a",e="#c9f7b0",n="#0f8f78",s="#ffd23c";ds(i,{hip:.47,hx:.12,leg:[.2,.2],legR:[.082,.06,.055],foot:[.085,.055,.135],sh:[.19,.82],arm:[.22,.21],armR:[.055,.05,.048],sleeve:.1,hand:.075,chest:.62,neck:.92,col:{arm:t,hand:n,leg:"#24315e",shin:t,foot:n}}),i.ell("hips","#24315e",[0,.5,0],[.17,.12,.15],.04,"short").ell("chest","T",[0,.71,0],[.18,.2,.155],.05,"torso"),i.ell("head",t,[0,1.1,.02],[.215,.185,.24],.05,"head").ell("head",t,[0,1.05,.2],[.145,.1,.14],.05,"head").ell("head",e,[0,.99,.1],[.175,.075,.2],.03,"jaw").cap("head",n,[0,1.2,.1],[0,1.42,-.2],.09,.085,.08,"crest").cap("head",s,[0,1.29,.1],[0,1.5,-.2],.03,.045,.02,"crest"),Vn(a=>i.ell("head",t,[a*.185,1.15,.09],.108,.03,"socket")),ps(i,.23,1.155,.125,.07,{iris:"#ff5a2a",lid:n,sep:!0,out:.75}),i.extra.push({t:"mouth",y:1,w:.15},{t:"nostril",y:1.095,x:.035,r:.01}),i.bone("tail1","hips",[0,.47,-.12]).bone("tail2","tail1",[0,.42,-.36]).bone("tail3","tail2",[0,.5,-.6]);let r=[[0,.47,-.1,.08],[0,.4,-.28,.066],[0,.38,-.46,.056]];for(let a=0;a<9;a++){let o=-1.2+a*.75,l=.2*(1-a*.085);r.push([0,.59+Math.sin(o)*l,-.56-Math.cos(o)*l*.9,.05-a*.0033])}i.chain(["tail1","tail2","tail3"],t,r,.03,"tail"),i.paint(n,(a,o,l,c)=>c==="tail"?Math.sin(l*42)*.02+.008:c==="head"?Math.sin((o*1.2-l)*34)*.02+.014+(l>.1?1:0):1,.01).paint("#ffffff",(a,o,l,c)=>c==="torso"?Math.abs(a)-.028:1)},panda(i){let t="#ffffff",e="#2b2733";ds(i,{hip:.44,hx:.15,leg:[.17,.17],legR:[.115,.1,.09],foot:[.105,.075,.14],sh:[.27,.86],arm:[.22,.21],armR:[.092,.085,.08],sleeve:.12,hand:.092,chest:.62,neck:1,col:{arm:e,hand:e,leg:e,foot:e},ak:.06}),i.ell("hips","#ffffff",[0,.5,0],[.28,.17,.24],.05,"short").ell("chest","T",[0,.7,.015],[.29,.25,.245],.08,"torso").ell("chest",e,[0,.9,-.01],[.22,.09,.17],.07,"yoke"),i.ell("head",t,[0,1.24,.03],[.305,.265,.255],.05,"head").ell("head",t,[0,1.16,.21],[.135,.095,.1],.05,"muz"),Vn(n=>{i.ell("head",e,[n*.225,1.455,-.02],[.092,.092,.055],.02,"ear")}),i.cap("head","T",[-.2,1.38,.15],[.2,1.38,.15],.03,.03,.01,"band"),i.prims.pop(),i.paint("T",(n,s,r,a)=>a==="head"?Math.abs(s-1.37-r*.1)-.034:1,.005),i.paint(e,(n,s,r,a)=>(a==="head"||a==="muz")&&r>.05?Math.hypot((Math.abs(n)-.118-(1.22-s)*.35)/.82,(s-1.215)/1.15)-.078:1),ps(i,.112,1.232,.247,.052,{iris:"#2a1c14",lid:e,tone:.08}),Rm(i,[0,1.195,.302],[.038,.026,.024]),i.extra.push({t:"mouth",y:1.12,w:.07}),Vn(n=>i.extra.push({t:"blush",x:n*.215,y:1.135,r:.035,col:"#ff9db0"})),i.paint("#ffffff",(n,s,r,a)=>a==="torso"?Math.hypot(n/1.05,s-.74)*(r>0?1:9)-.085:1).paint("T",(n,s,r,a)=>a==="torso"?Math.hypot(n/1.05,s-.74)*(r>0?1:9)-.05:1),i.bone("tail1","hips",[0,.48,-.24]).ell("tail1",t,[0,.5,-.25],.07,.02,"tail")}},vf={};function U1(i){let t=i.iris+(i.slit?"s":"")+(i.big?"b":"");if(vf[t])return vf[t];let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,512,256);let s=128,r=128,a=i.big?50:42,o=n.createRadialGradient(s,r+10,4,s,r,a);o.addColorStop(0,i.iris),o.addColorStop(.75,i.iris),o.addColorStop(1,"#00000088"),n.fillStyle=i.iris,n.beginPath(),n.arc(s,r,a,0,7),n.fill(),n.fillStyle=o,n.fill(),n.lineWidth=5,n.strokeStyle="#1a1420",n.stroke(),n.fillStyle="#120d16",n.beginPath(),i.slit?n.ellipse(s,r,a*.7,a*.34,0,0,7):n.arc(s,r,a*.6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(s+a*.34,r-a*.4,a*.3,0,7),n.fill(),n.beginPath(),n.arc(s-a*.34,r+a*.4,a*.13,0,7),n.fill();let l=new hn(e);return l.colorSpace=Ve,l.anisotropy=4,vf[t]=l}var yf={},ho=null;async function Cm(i){try{let t=await fetch(i);if(!t.ok)return;let{head:e,gz:n}=await t.json(),s=atob(n),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);ho={head:e,b:await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}}catch{ho=null}}function F1(i){let t=ho.head[i],e=t.n,n=new ve,s=(r,a,o,l,c=Float32Array,h=e)=>{let d=new r(ho.b,a,h*o),u=new r(1),p=new c(h*o);for(let f=0;f<o;f++){u[0]=0;for(let _=0;_<h;_++)u[0]+=d[f*h+_],p[_*o+f]=l?l(u[0]):u[0]}return new Ue(p,o)};return n.setAttribute("position",s(Int16Array,t.p,3,r=>r/8e3)),n.setAttribute("normal",s(Int8Array,t.m,3,r=>r/120)),n.setAttribute("color",s(Uint8Array,t.c,4,r=>(r/255)**2)),n.setAttribute("skinIndex",s(Uint8Array,t.b,4,null,Uint16Array)),n.setAttribute("skinWeight",s(Uint8Array,t.w,4,r=>r/255)),n.setIndex(s(Int32Array,t.i,1,null,Uint32Array,t.t)),n}function O1(i,t){let e=i+t;if(yf[e])return yf[e];let n=new Zc;return N1[i](n),yf[e]={C:n,geo:ho?F1(i):n.mesh(t)}}function Pm(i,t,e=.024,n="coco"){let{C:s,geo:r}=O1(i,e),a=s.bones.map(v=>{let T=new vr;return T.name=v.name,T}),o=new Je,l={};s.bones.forEach((v,T)=>{let M=v.parent<0?[0,0,0]:s.bones[v.parent].pos;a[T].position.set(v.pos[0]-M[0],v.pos[1]-M[1],v.pos[2]-M[2]),v.parent<0?o.add(a[T]):a[v.parent].add(a[T]),l[v.name]=a[T]});let c=Am(t),h=new Sa(r,c);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,o.add(h),o.updateMatrixWorld(!0),h.bind(new ba(a));let d=v=>s.bones[s.map[v]].pos,u=d("head"),p=(v,T=u)=>[v[0]-T[0],v[1]-T[1],v[2]-T[2]],f={eyes:[],lids:[],mouths:{}},_=(v,T)=>new ke({color:v,roughness:.35,...T}),m=l.head;for(let v of s.extra){if(v.t==="eyes"&&Vn(T=>{let M=new Je,x=v.sep?[T*v.x,v.y,v.z]:s.hit([T*v.x,v.y,0],[0,0,1]);v.sep||(x[2]-=v.r*.3),M.position.set(...p(x)),v.out&&(M.rotation.y=T*v.out);let S=new Yt(new We(v.r,28,20),new Ba({map:U1(v),roughness:.12,clearcoat:1,clearcoatRoughness:.05})),P=new Yt(new We(v.r*1.1,28,14,0,6.2832,0,1.5708),_(v.lid,{roughness:.6}));v.sep||M.scale.set(1,1.18,1);let A=new Je;A.add(P),M.add(S,A),m.add(M),f.eyes.push(S),f.lids.push({g:A,s:T,tone:v.tone||0})}),v.t==="gloss"){let T=new Yt(new We(1,20,14),_(v.col,{roughness:.2}));T.scale.set(...v.r),T.position.set(...p(v.c)),m.add(T)}if(v.t==="nostril"&&Vn(T=>{let M=s.hit([T*v.x,v.y,0],[0,0,1]),x=new Yt(new We(1,12,8),_("#1d1620"));x.scale.set(v.r,v.r*.8,v.r*.5),x.position.set(...p(M)),m.add(x)}),v.t==="blush"){let T=s.hit([v.x,v.y,0],[0,0,1]),M=s.grad(...T),x=new Yt(new Fs(v.r,20),new cn({color:v.col,transparent:!0,opacity:.5,depthWrite:!1}));x.position.set(...p(T.map((S,P)=>S+M[P]*.006))),x.lookAt(...x.position.toArray().map((S,P)=>S+M[P])),m.add(x)}if(v.t==="hair")for(let T=0;T<v.n;T++){let M=(T-(v.n-1)/2)*.5,x=new Yt(new Pn(.022,.13,8),_(v.col,{roughness:.7}));x.position.set(...p([v.at[0]+M*.07,v.at[1]+.02,v.at[2]])),x.rotation.set(-.35,0,-M),x.castShadow=!0,m.add(x)}if(v.t==="mouth"){let T=(x,S)=>{let P=[];for(let z=0;z<=14;z++){let L=z/14*2-1,V=s.hit([L*S,v.y+(L*L-.5)*x,0],[0,0,1]);P.push(new D(...p(V)))}let A=new Oa(new Sr(P),28,.0095,6);return new Yt(A,_("#2a1520",{roughness:.6}))},M=()=>{let x=v.w*.82,S=Math.min(.1,v.w*.75),P=[],A=[],N=12,z=5;for(let G=0;G<=z;G++)for(let j=0;j<=N;j++){let W=j/N*2-1,at=-G/z*S*Math.sqrt(Math.max(0,1-W*W)),K=s.hit([W*x,v.y+.012+at,0],[0,0,1]),B=p(K);P.push(B[0],B[1],B[2]+.007)}for(let G=0;G<z;G++)for(let j=0;j<N;j++){let W=G*(N+1)+j;A.push(W,W+N+1,W+1,W+1,W+N+1,W+N+2)}let L=new ve;L.setAttribute("position",new Kt(P,3));let V=[];for(let G=0;G<=z;G++)for(let j=0;j<=N;j++)V.push(...G>z*.55?[.95,.25,.3]:[.16,.03,.06]);return L.setAttribute("color",new Kt(V,3)),L.setIndex(A),L.computeVertexNormals(),new Yt(L,new ke({vertexColors:!0,side:He,roughness:.6}))};f.mouths={smile:T(.05,v.w),sad:T(-.05,v.w*.8),open:M()};for(let x of Object.values(f.mouths))m.add(x)}}let g=[],y=(v,T)=>{let M=Em(n),x=new D(0,0,1),S=new D(T*.5,-.866,0).cross(x).normalize(),P=s.o.hand*.5;return M.quaternion.setFromRotationMatrix(new ie().makeBasis(new D().crossVectors(x,S),x,S)),M.position.set(T*.5*P,-.866*P,s.o.hand*.5),l[v].add(M),g.push(M),M};y("haR",-1),i==="pulpo"&&y("haL",1);let w={hip:d("hips"),th:d("thL"),sh:d("shL"),ft:d("ftL"),ua:d("uaL"),fa:d("faL"),ha:d("haL")};return{root:o,mesh:h,mat:c,B:l,face:f,palas:g,kind:i,spec:w,C:s,hand:s.o.hand}}var Sf=1.56,Oe=(i,t,e)=>new D(i,t,e),On=eo.clamp,Mf=eo.lerp,Ke=(i,t,e,n,s,r={})=>({uR:Oe(...i).normalize(),fR:Oe(...t).normalize(),pd:Oe(...e).normalize(),uL:Oe(...n).normalize(),fL:Oe(...s).normalize(),tw:0,ln:0,rl:0,hy:0,hp:0,nw:0,...r}),we={ready:Ke([-.45,-.78,.3],[.25,.05,.95],[.25,.8,.5],[.45,-.78,.3],[-.3,.1,.95],{ln:.16,hy:-.05}),idle:Ke([-.38,-.9,.12],[-.1,-.45,.85],[.1,.5,.85],[.38,-.9,.05],[.1,-.75,.5],{ln:.02}),run:Ke([-.5,-.8,.15],[-.05,.1,.95],[-.2,.85,.35],[.4,-.85,.1],[-.1,.2,.95],{ln:.3,hy:-.04}),fh0:Ke([-.8,-.2,-.5],[-.45,.4,-.75],[-.2,.95,-.15],[.25,-.15,.95],[-.3,.2,.92],{tw:-.75,ln:.12,hy:-.08}),fh1:Ke([-.65,-.4,.65],[-.62,-.05,.78],[-.9,.25,.3],[.6,-.6,.3],[.3,.1,.9],{tw:.12,ln:.16,hy:-.06}),fh2:Ke([.25,.1,.95],[.75,.55,.15],[.35,.8,-.5],[.75,-.55,-.2],[.5,-.2,.6],{tw:.8,ln:.1}),bh0:Ke([.35,-.35,.85],[.85,.05,.2],[.5,.85,-.1],[.45,-.5,.75],[-.35,.1,.9],{tw:.85,ln:.12,hy:-.08}),bh1:Ke([-.05,-.35,.92],[.25,-.02,.95],[.9,.3,.25],[.6,-.6,.1],[.4,-.1,.8],{tw:.05,ln:.16,hy:-.06}),bh2:Ke([-.75,.15,.6],[-.6,.55,.5],[-.55,.8,-.1],[.7,-.6,-.3],[.4,-.5,.4],{tw:-.7,ln:.08}),sm0:Ke([-.6,.6,-.5],[.05,.45,-.9],[.15,-.65,-.7],[.2,.85,.5],[0,.97,.2],{tw:-.55,ln:-.24,hp:-.25}),sm1:Ke([-.3,.92,.2],[-.25,.95,.12],[.15,.97,.22],[.5,.1,.7],[-.1,-.2,.9],{tw:.1,ln:.05,hp:-.1}),sm2:Ke([.2,-.15,.95],[.35,-.7,.6],[.4,-.85,.35],[.6,-.6,-.2],[.2,-.3,.7],{tw:.6,ln:.55}),lb2:Ke([-.25,.75,.6],[.05,.95,.2],[.1,.92,-.25],[.6,-.5,.2],[.3,.2,.9],{tw:.3,ln:-.1}),dv:Ke([-.15,.95,.2],[-.05,.98,.15],[.05,.98,.2],[.5,.75,.1],[.3,.9,.2],{hp:-.5}),up:Ke([-.5,.82,.05],[-.12,.98,.1],[-.2,.97,.1],[.5,.82,.05],[.12,.98,.1],{ln:-.1,hp:-.2}),sad:Ke([-.16,-.97,.12],[-.02,-.93,.35],[0,-.45,.9],[.16,-.97,.12],[.02,-.93,.35],{ln:.42,hp:.5,hy:-.05}),dz:Ke([-.6,-.75,0],[-.3,-.85,.3],[-.3,-.6,.7],[.6,-.75,0],[.3,-.85,.3],{hp:.25,hy:-.06}),cast:Ke([-.9,.15,.3],[-.35,.9,.3],[-.2,.95,.2],[.9,.15,.3],[.35,.9,.3],{ln:-.18,hp:-.2,hy:-.05}),pound:Ke([-.55,-.45,.55],[.8,.35,.5],[.4,.85,.3],[.55,-.45,.55],[-.8,.35,.5],{ln:-.15,hp:-.15})};for(let i of["fh0","fh1","fh2","bh0","bh1","bh2","sm1","sm2","lb2","dv"])we[i].nw=1;we.show=Ke([-.62,-.78,.12],[-.86,.42,.3],[.1,1,-.06],[.45,-.86,.1],[-.42,-.55,.72],{ln:.02});var Lm=["uR","fR","pd","uL","fL"],B1=["tw","ln","rl","hy","hp","nw"],z1=i=>{let t={...i};for(let e of Lm)t[e]=i[e].clone();return t},k1=(i,t,e)=>{for(let n of Lm)i[n].lerp(t[n],e).normalize();for(let n of B1)i[n]=Mf(i[n],t[n],e)},ms=new dn,Nr=new dn,Ur=new dn,uo=new ie,Im=Oe(0,0,0),fo=Oe(0,0,0),po=Oe(0,0,0),gs=Oe(0,0,0),H1=new yn,Jc=class{constructor(t){this.A=t;let e=t.spec,n=(s,r)=>Oe(s[0]-r[0],s[1]-r[1],s[2]-r[2]);this.cur=z1(we.idle),this.ph=0,this.t=Math.random()*9,this.bl=2,this.lag=Oe(0,0,0),this.yaw=0,this.sq=0,this.sqv=0,this.look=[0,0],this.mouth="",this.l1=n(e.sh,e.th).length(),this.l2=n(e.ft,e.sh).length(),this.th=n(e.th,e.hip),this.ft=Oe(...e.ft),this.dU=Oe(.5,-.866,0),this.leg=this.l1+this.l2,this.has=t.C.o.noLeg!==!0,this.hipY=e.hip[1],this.a1=n(e.fa,e.ua).length(),this.a2=n(e.ha,e.fa).length()+t.C.o.hand*.5+.52,this.pd=Oe(0,0,1),this.pL=Oe(0,0,1),this.rw=0}reach(t,e,n){let s=this.A.B,r=t==="L"?1:-1,a=s.chest;a.updateWorldMatrix(!0,!1);let o=Oe(...e).applyMatrix4(uo.copy(a.matrixWorld).invert()).sub(s["ua"+t].position),l=this.a1,c=this.a2,h=On(o.length(),Math.abs(l-c)+.05,l+c-.01),d=o.normalize(),u=Math.acos(On((l*l+h*h-c*c)/(2*l*h),-1,1)),p=Oe(r*.9,-.7,-.25);p.addScaledVector(d,-p.dot(d)).normalize();let f=d.clone().multiplyScalar(Math.cos(u)).addScaledVector(p,Math.sin(u)),_=d.multiplyScalar(h).addScaledVector(f,-l).normalize(),m=t==="L"?this.uL:this.uR,g=t==="L"?this.fL:this.fR,y=t==="L"?this.pL:this.pd;m.lerp(f,n).normalize(),g.lerp(_,n).normalize(),y.lerp(_,n).normalize()}setMouth(t){if(this.mouth!==t){this.mouth=t;for(let[e,n]of Object.entries(this.A.face.mouths))n.visible=e===t}}arm(t,e,n,s,r=0){let a=this.A.B,o=t==="L"?1:-1,l=Im.set(o*.5,-.866,0);if(ms.setFromUnitVectors(l,e),a["ua"+t].quaternion.copy(ms),Nr.setFromUnitVectors(l,n),a["fa"+t].quaternion.copy(ms).invert().multiply(Nr),!s){a["ha"+t].quaternion.identity();return}let c=fo.copy(s),h=po.copy(n).addScaledVector(s,-n.dot(s));if(h.lengthSq()<1e-4&&h.set(0,.01,1),h.normalize(),r>.01&&(gs.set(-s.x*s.z,-s.y*s.z,1-s.z*s.z),gs.lengthSq()>.02)){let p=Oe(0,0,0).crossVectors(s,gs.normalize());p.dot(h)<-.05&&p.negate(),h.lerp(p,r).normalize()}let d=gs.crossVectors(h,c);uo.makeBasis(d,h,c),Ur.setFromRotationMatrix(uo),fo.set(0,0,1),po.copy(l),gs.crossVectors(po,fo),uo.makeBasis(gs,po,fo);let u=this.q3||(this.q3=new dn);u.setFromRotationMatrix(uo).invert(),Ur.multiply(u),a["ha"+t].quaternion.copy(Nr).invert().multiply(Ur)}update(t,e){let n=this.A,s=n.B,r=this.cur,a=n.spec;this.t+=t;let o=this.t,l=Math.hypot(e.vx,e.vz),c=Math.cos(e.yaw),h=Math.sin(e.yaw),d=e.vx*c-e.vz*h,u=e.vx*h+e.vz*c,p=e.y>.02,f=l>1.4?we.run:e.phase==="idle"?we.idle:we.ready,_=11,m="smile",g=e.swing,y=g&&g.fh;if(e.want){let q=e.ball?(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h:-1;f=e.ball&&e.ball[1]>2.1&&e.want==="hit"||p&&e.want==="hit"?we.sm0:q<=.1?we.fh0:we.bh0,_=16}if(g&&e.hitT<.5){let q=e.hitT,ot=g.kind,xt=/smash|kick/.test(ot)||ot==="super"&&g.y>1.9,ut=ot==="lob"||ot==="drop";q<.05?(f=ot==="dive"?we.dv:xt?we.sm1:y?we.fh1:we.bh1,_=60):q<.4&&(f=ot==="dive"?we.dv:xt?we.sm2:ut?we.lb2:y?we.fh2:we.bh2,_=20),q<.45&&(m="open")}if(e.dive>0&&(f=we.dv,_=24,m="open"),e.cast>0&&(f=we.cast,_=20,m="open"),e.stun>0&&(f=we.dz,m="sad"),e.mood>0){m="open";let q=n.kind;f=q==="gorila"||q==="panda"?we.pound:we.up,_=14}else e.mood<0&&(f=we.sad,_=5,m="sad");e.pose&&(f=we[e.pose]||f),e.mouth&&(m=e.mouth),k1(r,f,1-Math.exp(-_*t)),this.setMouth(m),this.sqv+=(-this.sq*260-this.sqv*15)*t,this.sq+=this.sqv*t,this.air&&!p&&(this.sqv-=2.6),!this.air&&p&&(this.sqv+=2),g&&e.hitT<t*1.5&&(this.sqv+=1),this.air=p;let w=On(this.sq+(p?.05:0),-.22,.22);n.root.scale.set(1-w*.5,1+w,1-w*.5).multiplyScalar(e.scale||Sf);let v=e.mood>0?Math.abs(Math.sin(o*7.5))*.32:0,T=Math.atan2(Math.sin(e.yaw-this.yaw),Math.cos(e.yaw-this.yaw));this.yaw+=T*Math.min(1,t*14);let M=this.lie=Mf(this.lie||0,e.dive>0||g&&g.kind==="dive"&&e.hitT<.38?1:0,1-Math.exp(-16*t));n.root.position.set(e.x,e.y+v+M*.16,e.z),n.root.rotation.set(0,this.yaw+(e.mood>0&&(n.kind==="zorro"||n.kind==="camaleon")?Math.sin(o*3.7)*.9:0),0);let x=On(l/5.5,0,1.25),S=.62+l*.13;this.ph+=l*t/S*Math.PI*2*.72;let P=p?0:Math.abs(Math.sin(this.ph))*.05*x+Math.sin(o*2.3)*.008*(1-x);this.lag.x+=(d-this.lag.x)*Math.min(1,t*6),this.lag.z+=(u-this.lag.z)*Math.min(1,t*6);let A=r.hy*this.hipY*2,N=r.ln*.5+On(this.lag.z*.035,-.22,.28),z=On(-this.lag.x*.04,-.3,.3);s.hips.position.y=this.hipY+A+P-x*.03,s.hips.rotation.set(N*.45+M*1.15,r.tw*.28,z*.7+(e.stun>0?Math.sin(o*9)*.12:0)),s.chest.rotation.set(N*.75+Math.sin(o*2.3)*.012,r.tw*.72+Math.sin(this.ph)*-.13*x,z*.4+r.rl),e.mood>0&&f===we.pound&&(s.chest.rotation.z+=Math.sin(o*15)*.08);let L=this.uL||(this.uL=Oe(0,0,0)),V=this.fL||(this.fL=Oe(0,0,0)),G=this.uR||(this.uR=Oe(0,0,0)),j=this.fR||(this.fR=Oe(0,0,0));if(L.copy(r.uL),V.copy(r.fL),G.copy(r.uR),j.copy(r.fR),f===we.run){let q=Math.sin(this.ph)*.6*x;L.z+=q,V.y+=q*.4,G.z-=q*.5}if(f===we.pound){let q=Math.sin(o*15)*.28;V.z+=q,j.z-=q}f===we.up&&(L.x+=Math.sin(o*11)*.16,G.x+=Math.sin(o*11)*.16),e.stun>0&&(L.z+=Math.sin(o*6)*.3,G.z-=Math.sin(o*6)*.3),this.pd.copy(r.pd),this.pL.set(-r.pd.x,r.pd.y,r.pd.z);let W=0,at=null;if(g&&g.p&&e.hitT<.16)at=g.p,W=On((.16-e.hitT)/.1,0,1);else if(e.want&&e.ball&&!e.pose){let q=Math.hypot(e.ball[0]-e.x,e.ball[1]-e.y-1.2,e.ball[2]-e.z);at=e.ball,W=On((2.5-q)/1.3,0,1),W*=W}if(W>.01){let q=n.palas[1]&&(at[0]-e.x)*c-(at[2]-e.z)*h>0;this.reach(q?"L":"R",at,W)}this.arm("R",G.normalize(),j.normalize(),this.pd,Math.max(r.nw,W)),n.palas[1]?this.arm("L",L.normalize(),V.normalize(),this.pL,Math.max(r.nw,W)):this.arm("L",L.normalize(),V.normalize());let K=0,B=0;if(e.ball){let q=(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h,ot=(e.ball[0]-e.x)*h+(e.ball[2]-e.z)*c,xt=e.ball[1]-1.5;K=On(Math.atan2(q,Math.max(.3,ot)),-1,1),B=On(-Math.atan2(xt,Math.hypot(q,ot)+.4),-.85,.5)}e.gaze&&(K=e.gaze[0],B=e.gaze[1]);let X=this.look;X[0]+=(K-X[0])*Math.min(1,t*9),X[1]+=(B-X[1])*Math.min(1,t*9);let Q=e.mood<0?1:0;s.head.rotation.set(X[1]*.6*(1-Q)+r.hp*.6-N*.9-M*.75,X[0]*.6*(1-Q)-r.tw*.75,(e.stun>0?Math.sin(o*8)*.22:0)-z*.5+(e.mood>0?Math.sin(o*7.5)*.1:0)),this.bl-=t,this.bl<0&&(this.bl=1.6+Math.random()*3.2);let _t=this.bl<.12?1:0,k=e.want?.3:0;for(let q of n.face.eyes)q.rotation.set(On(X[1]*.4,-.3,.3),On(X[0]*.45,-.4,.4),0);for(let q of n.face.lids){let ot=-.98+q.tone*1.5+k*.55+Q*.5+(e.stun>0?.7:0);q.g.rotation.set(_t?.95:ot,0,q.s*(k*-.9+Q*.55)*-1)}if(this.has){let q=Im.set(d,0,u);l>.2?q.divideScalar(l):q.set(0,0,0);let ot=Math.min(this.leg*.85,S*.32)*Math.min(1,l/2),xt=q.x,ut=q.z;for(let[Tt,Xt,At]of[["L",1,0],["R",-1,Math.PI]]){let Dt=this.ph+At,Qt=Math.cos(Dt),st=Math.max(0,Math.sin(Dt)),St=fo.copy(this.th);St.x*=Xt,St.applyEuler(s.hips.rotation).add(s.hips.position);let vt=po.set(this.ft.x*Xt*(1+(1-x)*.28),this.ft.y,0);vt.x+=xt*ot*Qt,vt.z+=ut*ot*Qt,vt.y+=st*(.07+.11*x)*Math.min(1,l/1.5)*this.leg*2.4,(p||v>.05)&&(vt.y-=.02,vt.z-=Xt*.1+.06,vt.y+=.08),M>.02&&vt.lerp(gs.set(this.ft.x*Xt*1.3,.18,-this.leg*1.05),M);let Pt=vt.sub(St),yt=On(Pt.length(),.04,this.leg*.999),Jt=this.l1,Ft=this.l2;Pt.normalize();let te=On((Jt*Jt+yt*yt-Ft*Ft)/(2*Jt*yt),-1,1),ee=Math.acos(te),de=gs.set(Xt*.22,0,1).addScaledVector(Pt,-(Xt*.22*Pt.x+Pt.z)).normalize(),U=Oe(0,0,0).copy(Pt).multiplyScalar(Math.cos(ee)).addScaledVector(de,Math.sin(ee)),Le=U.clone().multiplyScalar(Jt),re=Pt.clone().multiplyScalar(yt).sub(Le).normalize(),xe=Ur.setFromEuler(s.hips.rotation).invert();U.applyQuaternion(xe),re.applyQuaternion(xe);let bt=this.dn||(this.dn=Oe(0,-1,0));ms.setFromUnitVectors(bt,U),s["th"+Tt].quaternion.copy(ms),Nr.setFromUnitVectors(bt,re),s["sh"+Tt].quaternion.copy(ms).invert().multiply(Nr);let Se=ut*Qt*-.25*x+(st>0?st*.5*x:0)+(p?.5:0)+M*1.1;ms.setFromEuler(s.hips.rotation).multiply(Nr).invert(),Ur.setFromEuler(H1.set(Se,Xt*.22,0)),s["ft"+Tt].quaternion.copy(ms).multiply(Ur)}}for(let q=0;q<6&&s["te"+q+"a"];q++){let ot=(q+.5)/6*Math.PI*2,xt=Math.sin(this.ph*1.2+q*2.1)*.5*Math.min(1,x+.02)+Math.sin(o*2.4+q)*.07+(p?-.25:0)+v*.8;s["te"+q+"a"].rotation.set(-Math.cos(ot)*xt*.5+this.lag.z*.035,0,Math.sin(ot)*xt*.5-this.lag.x*.035),s["te"+q+"b"].rotation.set(-Math.cos(ot)*xt,0,Math.sin(ot)*xt)}if(s.tail1){let q=Math.sin(o*(e.mood>0?14:3)+(l>1?this.ph:0))*(e.mood>0?.4:.16);s.tail1.rotation.set(-this.lag.z*.02+P,q-this.lag.x*.03,0),s.tail2&&s.tail2.rotation.set(0,q*.8-this.lag.x*.03,0),s.tail3&&s.tail3.rotation.set(0,q*.6,0)}if(s.earL){let q=n.kind==="elefante",ot=q?Math.sin(o*(e.mood>0||e.cast>0?13:2.2))*(e.mood>0||e.cast>0?.45:.1)+x*.3:Q*.5+x*-.25;q?(s.earL.rotation.y=ot,s.earR.rotation.y=-ot):(s.earL.rotation.set(x*-.35,0,-ot),s.earR.rotation.set(x*-.35,0,ot))}if(s.tr1){let q=Math.sin(o*2.6)*.1,ot=e.cast>0||e.wind>0?-1.15:e.mood>0?-1.3+Math.sin(o*12)*.15:Q*.25;this.tk=Mf(this.tk||0,ot,Math.min(1,t*9)),s.tr1.rotation.set(this.tk+x*.1,q-this.lag.x*.04,0),s.tr2.rotation.set(this.tk*.35,q*1.4,0)}}};function wn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Dm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][u]);let f=Dm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Dm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Mn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ue(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<e;f++){let _=h.getComponent(u,f);o.setComponent(u+d,f,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var G1=new Float64Array(1),Sw=new Int32Array(G1.buffer);var Qe=["#ffb300","#ff3b7d"],$c=D,Wt=Math.PI,mo=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Dn=(i,t,e)=>{i=i.index?i.toNonIndexed():i;for(let o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&i.deleteAttribute(o);let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Lt(t),a=i.attributes.position;for(let o=0;o<n;o++)e&&r.set(e(a.getX(o),a.getY(o),a.getZ(o))||t),s.set([r.r,r.g,r.b],o*3);return i.setAttribute("color",new Ue(s,3)),i},Fe=(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1)=>i.applyMatrix4(new ie().compose(new $c(t,e,n),new dn().setFromEuler(new yn(s,r,a)),typeof o=="number"?new $c(o,o,o):new $c(...o))),pn=(i,t,e,n,...s)=>Dn(Fe(new ts(t,e,n),...s),i),Ln=(i,t,e,n,s,...r)=>Dn(Fe(new ai(t,e,n,s),...r),i),un=(i,t,...e)=>Dn(Fe(new We(t,18,12),...e),i),wf=(i,t,e,n,...s)=>Dn(Fe(new Pn(t,e,n),...s),i),Nm=()=>{let[i,t]=mo(32,32),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#fff"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new hn(i)},V1=i=>()=>(i=i*16807%2147483647)/2147483647,Um=(i,t,e,n,s=0,r=1)=>i.map(a=>Fe(a,t,e,n,0,s,0,r)),W1=i=>{let t=[],e=.5+i()*.9,n=0;for(let s=0;s<9;s++){let r=s/9;t.push(Ln(s%2?"#b98345":"#a37038",.2-r*.07,.24-r*.07,.62,9,e*r*r,n+.3,0,0,0,-e*r*.32)),n+=.58}for(let s=0;s<9;s++){let r=s/9*Wt*2+i(),a=new tn(.95,3,2,8),o=a.attributes.position;a.rotateX(-Wt/2),a.translate(0,0,1.5);for(let l=0;l<o.count;l++){let c=o.getZ(l),h=c/3;o.setX(l,o.getX(l)*Math.sin(Wt*Math.min(1,h*.9+.12))),o.setY(l,Math.sin(h*2.1)*.75-h*h*1.7-Math.abs(o.getX(l))*.5)}a.computeVertexNormals(),t.push(Dn(Fe(a,e,n+.05,0,0,r,0),s%2?"#2fae4a":"#46c456"))}for(let s=0;s<3;s++)t.push(un("#7a4a22",.17,e+Math.sin(s*2.1)*.2,n-.12,Math.cos(s*2.1)*.2));return t},bf=(i,t=["#2f9e44","#43b856","#1f8a3a"])=>{let e=2.4+i()*2.6,n=[Ln("#8a5a34",.24,.42,e,9,0,e/2,0)];for(let s=0;s<6;s++)n.push(un(t[s%3],1+i()*.7,(i()-.5)*2.4,e+i()*1.6,(i()-.5)*2.4,0,0,0,[1,.82,1]));return n},X1=(i,t)=>{let e=.8+i()*.8,n=[Ln("#7a5236",.16,.24,1,8,0,.5,0)];for(let s=0;s<4;s++)n.push(wf(s%2?"#1f8f6b":"#23a077",1.45-s*.3,1.35,11,0,1.35+s*.78,0)),t&&n.push(wf("#ffffff",1.08-s*.24,.72,11,0,1.72+s*.78,0));return n.map(s=>Fe(s,0,0,0,0,0,0,e))},q1=(i,t="#ffffff")=>{let e=[],n=5+Math.floor(i()*4);for(let s=0;s<n;s++)e.push(un(t,1.6+i()*1.6,(s-n/2)*1.9,i()*.9,(i()-.5)*2,0,0,0,[1.15,.72,1]));return e},Fr=(i,t)=>[Dn(Fe(new We(2.2,24,18),0,0,0,0,0,0,[1,1.16,1]),i,(e,n,s)=>Math.floor((Math.atan2(s,e)+Wt)/(Wt/4)+.01)%2?i:t),Ln(t,.7,.45,.7,14,0,-2.6,0),pn("#a86a35",.8,.6,.8,0,-3.8,0),...[1,-1].flatMap(e=>[1,-1].map(n=>Ln("#6b4a2c",.02,.02,.95,4,e*.35,-3.15,n*.35)))],Y1=i=>[Ln("#ffffff",.05,.05,2.5,8,0,1.25,0),Dn(Fe(new Pn(1.5,.75,16,1,!0),0,2.5,0),i,(t,e,n)=>Math.floor((Math.atan2(n,t)+Wt)/(Wt/4)+.01)%2?i:"#ffffff"),pn(i,.8,.16,1.9,1.3,.3,0),pn("#ffffff",.8,.16,.7,1.3,.6,-.85,-.7)],Fm=(i,t)=>[Dn(Fe(new Ua(1,1),0,.3,0,i()*3,i()*3,0,[1+i()*.6,.7+i()*.5,1]),t)],Z1=(i,t,e)=>{let n=16+i()*16,s=12+i()*9;return[Dn(Fe(new Pn(s,n,9,5),0,n/2-1,0,0,i()*3,0),t,(r,a)=>a>n*.52?e:t)]},J1=(i,t)=>[Ln("#fff1dc",.28,.4,1.3,12,0,.65,0),Dn(Fe(new We(1.1,20,10,0,Wt*2,0,Wt/2),0,1.15,0,0,0,0,[1,.85,1]),i),...[0,1,2,3,4].map(e=>un("#ffffff",.17,Math.sin(e*1.3)*.75,1.72-e%2*.25,Math.cos(e*1.3)*.75,0,0,0,[1,.5,1]))].map(e=>Fe(e,0,0,0,0,0,0,t)),$1={playa:{sky:["#1b7fe8","#6cc6ff","#dff6ff"],sun:"#fff3d0",sunI:3.1,hemi:["#d3edff","#ffd9a0",1.75],court:"#1b7cf0",court2:"#1569d6",apron:"#22c1c9",edge:"#ffffff",stand:["#ff8a3d","#ffffff"],ground:"#ffe0a3",dir:[-9,17,9]},selva:{sky:["#2f8fd8","#9fe0e6","#f2ffe0"],sun:"#fff0c4",sunI:2.9,hemi:["#dcf6e6","#8fd07a",1.6],court:"#6d4be8",court2:"#5b3ad0",apron:"#e9b45a",edge:"#fff6df",stand:["#c9a36a","#a9824e"],ground:"#58b549",dir:[8,17,8]},nieve:{sky:["#3f6fe0","#9cc8ff","#fbe9ff"],sun:"#fff0ea",sunI:2.5,hemi:["#e6efff","#bcd4ff",1.8],court:"#1d54d8",court2:"#1746bb",apron:"#8fd6f5",edge:"#ffffff",stand:["#e9f4ff","#9fc4ee"],ground:"#f4faff",dir:[-8,15,9]},feria:{sky:["#12103f","#3a2a8c","#c0529f"],sun:"#ffd9f4",sunI:2.2,hemi:["#a99cff","#ff9ad0",1.45],court:"#3a35d6",court2:"#2f2abb",apron:"#7a2fc2",edge:"#ffe9ff",stand:["#5b3fd0","#ff5fa8"],ground:"#4a2f8c",dir:[7,17,9],night:!0}};function Om(i,t){let e=$1[i],n=new Je,s=V1({playa:11,selva:23,nieve:37,feria:51}[i]),{W:r,L:a}=us,o=[],l=(I,F,H={})=>{let nt=new Yt(I,F);return nt.castShadow=!!H.cast,nt.receiveShadow=H.recv!==!1,n.add(nt),nt},c=new Yn({vertexColors:!0,side:He}),h=new Yt(new We(230,32,20),new Ae({side:en,depthWrite:!1,fog:!1,uniforms:{a:{value:new Lt(e.sky[0])},b:{value:new Lt(e.sky[1])},c:{value:new Lt(e.sky[2])},n:{value:e.night?1:0},t:{value:0}},vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b,c; uniform float n,t; float h(vec2 q){ return fract(sin(dot(q,vec2(41.3,289.1)))*45758.5); } void main(){ float y=max(p.y,0.); vec3 k=mix(c,b,smoothstep(0.,.22,y)); k=mix(k,a,smoothstep(.16,.75,y)); if(n>.5){ vec2 g=vec2(atan(p.z,p.x)*60.,p.y*90.); vec2 f=floor(g); float s=step(.965,h(f)); k+=s*smoothstep(.45,.0,length(fract(g)-.5))*smoothstep(.08,.4,y)*(.6+.4*sin(t*2.+h(f+3.)*40.)); } gl_FragColor=vec4(k,1.); }"}));h.renderOrder=-10,n.add(h),o.push((I,F)=>{h.material.uniforms.t.value=F});let d=new va(e.sky[2],55,210),u=t.hi?64:40,[p,f]=mo((r*2+1)*u,(a*2+1)*u);f.scale(u,u),f.translate(r+.5,a+.5),f.fillStyle=e.court,f.fillRect(-r-1,-a-1,r*2+2,a*2+2),f.fillStyle=e.court2;for(let I=0;I<13;I++)I%2&&f.fillRect(-r,-a+I*2,r*2,2);for(let I=0;I<(t.hi?26e3:9e3);I++)f.fillStyle=s()<.5?"rgba(255,255,255,.07)":"rgba(0,10,60,.07)",f.fillRect((s()-.5)*r*2.1,(s()-.5)*a*2.05,.035,.035);f.save(),f.globalAlpha=.13,f.fillStyle="#fff",f.font='400 3.1px "Lilita One", sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText("PALAZOO",0,4.9),f.rotate(Wt),f.fillText("PALAZOO",0,4.9),f.restore(),f.strokeStyle="#fff",f.lineWidth=.11,f.strokeRect(-r+.06,-a+.06,r*2-.12,a*2-.12),f.beginPath();for(let I of[1,-1])f.moveTo(-r,I*8.6),f.lineTo(r,I*8.6);f.moveTo(0,-8.6-.2),f.lineTo(0,8.6+.2),f.stroke();let _=new hn(p);_.colorSpace=Ve,_.anisotropy=8;let m=l(new tn(r*2+1,a*2+1),new ke({map:_,roughness:.78}));m.rotation.x=-Wt/2,m.position.y=0,l(wn([pn(e.apron,r*2+8.4,.5,a*2+9,0,-.262,0),pn(e.edge,r*2+8.9,.34,a*2+9.5,0,-.42,0)]),c);let[g,y]=mo(64,64);y.strokeStyle="#1a2036",y.lineWidth=7,y.strokeRect(0,0,64,64);let w=new hn(g);w.wrapS=w.wrapT=$i,w.repeat.set(r*2/.16,.95/.16),w.anisotropy=4;let v=l(new tn(r*2,.95-.06),new cn({map:w,transparent:!0,side:He,opacity:.8}),{recv:!1});v.position.y=.95/2-.03,l(wn([pn("#ffffff",r*2,.11,.05,0,.95-.04,0),pn("#ffffff",.09,.95,.04,0,.95/2,0),Ln("#20263d",.08,.08,.95+.14,12,r-.05,.95/2+.05,0),Ln("#20263d",.08,.08,.95+.14,12,-r+.05,.95/2+.05,0)]),c,{cast:!0});let T=4.6,M=2.9,x=[0,1,2].map(()=>new fe(0,-9,0,9)),S=0,P=new Ae({transparent:!0,depthWrite:!1,side:He,uniforms:{h:{value:x},tc:{value:new Lt(e.sky[1])}},vertexShader:"varying vec3 w; varying vec2 u; varying vec3 n; void main(){ u=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; varying vec2 u; varying vec3 n; uniform vec4 h[3]; uniform vec3 tc; void main(){ vec3 v=normalize(cameraPosition-w); float f=pow(1.-abs(dot(v,n)),2.5); float s=smoothstep(.985,1.,sin((w.x+w.y*.7+w.z)*.55+.8))*.0+smoothstep(.78,.8,sin((w.x+w.z)*1.1+w.y*1.6))*.05; float e=1.-smoothstep(0.,.035,min(min(u.x,1.-u.x)*2.1,min(u.y,1.-u.y)*2.9)); float a=.07+f*.3+s+e*.5; vec3 c=mix(tc,vec3(1.),.55+e*.45);
      for(int i=0;i<3;i++){ float d=distance(w,h[i].xyz),t=h[i].w; float k=smoothstep(.34,0.,abs(d-t*7.))*max(0.,1.-t*1.7)+max(0.,1.-d*2.4)*max(0.,1.-t*5.); a+=k*.75; c=mix(c,vec3(1.),clamp(k,0.,1.)); } gl_FragColor=vec4(c,clamp(a,0.,.92)); }`}),A=(I,F,H,nt,ct,C)=>Fe(new tn(I,F),H,nt,ct,0,C),N=[],z=[],L=[],V=[],G=[],j=[],W=e.night?"#e7dcff":"#24304f";for(let I of[1,-1]){let H=r*2/5;for(let nt=0;nt<5;nt++)(I>0?z:N).push(A(H-.03,M,-r+H*(nt+.5),M/2,I*a,0));for(let nt of[1,-1])for(let ct=0;ct<2;ct++)N.push(A(T/2-.03,M,nt*r,M/2,I*(a-T/4-ct*T/2),Wt/2))}let at=I=>I>a-.1?V:L,K=(I,F,H=3.5)=>at(F).push(pn(W,.1,H,.1,I,H/2,F)),B=(I,F,H,nt,ct)=>at(ct).push(pn(W,I,.08,F,H,nt,ct));for(let I of[1,-1]){for(let F of[1,-1])K(F*r,I*a),K(F*r,I*(a-T/2)),K(F*r,I*(a-T)),K(F*r,I*(a-T)*.5);K(I*r,0);for(let F=1;F<5;F++)K(-r+F*r*2/5,I*a);B(r*2,.1,0,3.5,I*a),B(r*2,.06,0,M,I*a),B(.1,a*2,I*r,3.5,0);for(let F of[1,-1])B(.06,T,I*r,M,F*(a-T/2))}l(wn(L),new Yn({vertexColors:!0}),{cast:!0,recv:!1});let X=new Yn({vertexColors:!0,transparent:!0,opacity:1}),Q=l(wn(V),X,{recv:!1});Q.renderOrder=7;let _t=l(wn(N),P,{recv:!1});_t.renderOrder=6;let k=l(wn(z),P,{recv:!1});k.renderOrder=6;let[q,ot]=mo(64,64);ot.strokeStyle=e.night?"#cfc0ff":"#33406a",ot.lineWidth=5,ot.strokeRect(0,0,64,64);let xt=new hn(q);xt.wrapS=xt.wrapT=$i,xt.anisotropy=8;let ut=(I,F,H,nt,ct,C)=>{let Z=A(I,F,H,nt,ct,C),et=Z.attributes.uv;for(let ht=0;ht<et.count;ht++)et.setXY(ht,et.getX(ht)*I/.13,et.getY(ht)*F/.13);(ct>a-.1?j:G).push(Z)};for(let I of[1,-1]){ut((a-T)*2,3.5,I*r,3.5/2,0,Wt/2),ut(r*2,3.5-M,0,(3.5+M)/2,I*a,0);for(let F of[1,-1])ut(T,3.5-M,F*r,(3.5+M)/2,I*(a-T/2),Wt/2)}let Tt=l(wn(G),new cn({map:xt,transparent:!0,opacity:.55,side:He,depthWrite:!1}),{recv:!1});Tt.renderOrder=5;let Xt=l(wn(j),Tt.material.clone(),{recv:!1});Xt.renderOrder=7;let[At,Dt]=mo(2048,96),Qt=new hn(At);Qt.wrapS=$i,Qt.colorSpace=Ve;let st=(I,F="#1c1f4a",H=["#ffffff",Qe[0],Qe[1],"#5fe3ff"])=>{Dt.fillStyle=F,Dt.fillRect(0,0,2048,96),Dt.font='400 66px "Lilita One", sans-serif',Dt.textBaseline="middle";let nt=2048/Math.max(1,Math.round(2048/(Dt.measureText(I).width+80)));for(let ct=0,C=0;C<2047;C+=nt,ct++)Dt.fillStyle=H[ct%H.length],Dt.fillText(I,C+24,52),Dt.beginPath(),Dt.arc(C+nt-22,48,11,0,7),Dt.fill();Qt.needsUpdate=!0};st("PALAZOO");let St=new cn({map:Qt,color:new Lt(1.12,1.12,1.12)}),vt=(I,F,H,nt)=>{let ct=Fe(new tn(I,.95),F,.5,H,-.14,0,0),C=ct.attributes.uv;Fe(ct,0,0,0,0,0,0);for(let et=0;et<C.count;et++)C.setX(et,C.getX(et)*I/17);let Z=new Yt(ct,St);ct.translate(-F,0,-H),Z.position.set(F,0,H),Z.rotation.y=nt,n.add(Z)};vt(r*2+6,0,-a-3.6,0),vt(a*2+7,-r-3.4,0,Wt/2),vt(a*2+7,r+3.4,0,-Wt/2),o.push(I=>{Qt.offset.x=(Qt.offset.x+I*.025)%1});let Pt=[],yt=[],Jt=t.hi?6:5,Ft=(I,F,H,nt)=>{let ct=new ie().makeRotationY(nt).setPosition(F,0,H);for(let C=0;C<Jt;C++){let Z=1.1+C*.82,et=-(C*1.25+.62);Pt.push(pn(e.stand[C%2],I,Z,1.25,0,Z/2-.3,et).applyMatrix4(ct));for(let ht=0;ht<I/.92-1;ht++)if(s()<.9){let dt=new $c(-I/2+.75+ht*.92+(s()-.5)*.12,Z-.32,et+.1).applyMatrix4(ct);yt.push([dt.x,dt.y,dt.z,nt])}}Pt.push(pn(e.edge,I+.5,.3,.4,0,1.1+Jt*.82-.1,-(Jt*1.25+.2)).applyMatrix4(ct))};Ft(r*2+5.4,0,-a-4.4,0),Ft(a*2+3,-r-4.3,-.5,Wt/2),Ft(a*2+3,r+4.3,-.5,-Wt/2),l(wn(Pt),new Yn({vertexColors:!0}));let te=(I,F)=>{I=Dn(I,"#fff");let H=I.attributes.position.count,nt=new Float32Array(H).fill(F);return I.setAttribute("kind",new Ue(nt,1)),I},ee=(I,...F)=>Fe(I<.08?new We(I,5,4):I<.2?new We(I,7,5):new We(I,10,7),...F),de=[[ee(.12,.2,1.2,0),ee(.12,-.2,1.2,0)],[ee(.09,.12,1.36,0,0,0,-.15,[1,2.4,.7]),ee(.09,-.12,1.36,0,0,0,.15,[1,2.4,.7])],[Fe(new Pn(.1,.24,6),.17,1.24,0,0,0,-.3),Fe(new Pn(.1,.24,6),-.17,1.24,0,0,0,.3)]],U={t:{value:0},hy:{value:.15}},Le=new Yn;Le.onBeforeCompile=I=>{Object.assign(I.uniforms,{cT:U.t,cH:U.hy}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
attribute float kind; attribute vec3 seed; attribute vec3 shirt; varying vec3 vk; uniform float cT,cH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=seed.x*6.283,ju=abs(sin(cT*(3.4+seed.x*2.4+cH*4.)+ph))*(.05+cH*.5)*step(.3-cH*.7,seed.y); transformed.y+=ju; if(kind>2.5) transformed.y-=(1.-clamp(cH*1.5+seed.z*.3,0.,1.))*.5; vk=kind<.5?shirt:kind>1.5&&kind<2.5?vec3(.05,.04,.08):instanceColor;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vk;`).replace("#include <color_fragment>","diffuseColor.rgb=vk;")};let re=[],xe=["#f2a65a","#8d99b8","#ffffff","#b98a5e","#f7d154","#ff9fb5","#7fd18b","#c9a6f2","#6b4a38"],bt=Math.min(yt.length,t.crowd);for(let I=yt.length-1;I>0;I--){let F=Math.floor(s()*(I+1));[yt[I],yt[F]]=[yt[F],yt[I]]}let Se=new $e,zt=new Lt;de.forEach((I,F)=>{let H=yt.slice(0,bt).filter((et,ht)=>ht%3===F),nt=wn([te(Fe(new Ui(.24,.3,2,8),0,.4,0),0),te(ee(.3,0,.98,0),1),...I.map(et=>te(et,1)),te(ee(.04,.11,1.02,.27),2),te(ee(.04,-.11,1.02,.27),2),te(ee(.055,0,.92,.29,0,0,0,[1.2,.8,1]),2),te(Fe(new Ui(.07,.3,1,5),.32,.92,.02,0,0,-.35),3),te(Fe(new Ui(.07,.3,1,5),-.32,.92,.02,0,0,.35),3)]),ct=new Ns(nt,Le,H.length),C=new Float32Array(H.length*3),Z=new Float32Array(H.length*3);H.forEach((et,ht)=>{Se.position.set(et[0],et[1],et[2]),Se.rotation.y=et[3]+(s()-.5)*.3,Se.scale.setScalar(.86+s()*.28),Se.updateMatrix(),ct.setMatrixAt(ht,Se.matrix),ct.setColorAt(ht,zt.set(xe[Math.floor(s()*xe.length)])),zt.set(s()<.7?Qe[et[2]>0?0:1]:["#3aa0ff","#ffffff","#46cf7a","#8b5cf6"][Math.floor(s()*4)]),Z.set([zt.r,zt.g,zt.b],ht*3),C.set([s(),s(),s()],ht*3)}),nt.setAttribute("seed",new Di(C,3)),nt.setAttribute("shirt",new Di(Z,3)),ct.frustumCulled=!1,n.add(ct),re.push({m:ct,n:H.length})}),o.push((I,F)=>{U.t.value=F,U.hy.value+=(.12-U.hy.value)*Math.min(1,I*.7)});let qt=[],R=(I,F,H,nt,ct=-Wt,C=0)=>{for(let Z=0;Z<I;Z++){let et=ct+(Z+s()*.7)/I*(C-ct),ht=H+s()*(nt-H);qt.push(...Um(F(s),Math.cos(et)*ht,0,Math.sin(et)*ht,s()*6,.9+s()*.5))}},b=(I,F,H,nt,ct,C,Z)=>{let et=new Yt(wn(I),c);return et.position.set(F,H,nt),et.scale.setScalar(ct),n.add(et),o.push((ht,dt)=>{et.position.y=H+Math.sin(dt*C+F)*Z,et.position.x=F+Math.sin(dt*C*.4+nt)*Z*2}),et},Y=new Yn({vertexColors:!0,emissive:e.night?"#3a2a80":"#9fb6d8",emissiveIntensity:.45,fog:!1});for(let I=0;I<9;I++){let F=new Yt(wn(q1(s,e.night?"#a184e6":"#ffffff")),Y),H=-Wt*(.04+.92*(I+s()*.5)/9),nt=105+s()*55;F.position.set(Math.cos(H)*nt,17+s()*30,Math.sin(H)*nt),F.scale.setScalar(1.3+s()*1.7),n.add(F),o.push(ct=>{F.position.x+=ct*.5,F.position.x>170&&(F.position.x=-170)})}let ft=(I,F,H)=>{let nt=l(new Fs(I,64),new Yn({color:F}));return nt.rotation.x=-Wt/2,nt.position.y=H,nt};if(i==="playa"){ft(46,e.ground,-.58);let I=l(new tn(500,500,1,1),new Ae({uniforms:{t:{value:0},f:{value:new Lt(e.sky[2])}},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec3 w; uniform float t; uniform vec3 f; void main(){ float d=length(w.xz); vec3 c=mix(vec3(.12,.82,.8),vec3(.01,.27,.72),smoothstep(45.,105.,d)); float a=sin(w.x*.55+sin(w.z*.4+t*.7)*1.7+t)*sin(w.z*.62+sin(w.x*.33-t*.5)*1.9); c+=smoothstep(.82,.97,a)*.28*(1.-smoothstep(60.,150.,d)); float s=sin(atan(w.z,w.x)*9.)*1.1+sin(t*.8)*.9; c=mix(c,vec3(1.),smoothstep(1.3,.0,abs(d-47.-s))*.85); c=mix(c,f,smoothstep(90.,230.,d)*.8); gl_FragColor=vec4(c,1.); }"}),{recv:!1});I.rotation.x=-Wt/2,I.position.y=-.8,o.push((F,H)=>{I.material.uniforms.t.value=H}),R(24,W1,25,40,-Wt*1.12,Wt*.12),R(16,F=>Y1(["#ff4f6d","#ffb300","#2fb7ff","#7a5cff"][Math.floor(F()*4)]),26,41,-Wt*1.1,Wt*.1),R(12,F=>Fm(F,"#c9b08a"),40,47);for(let[F,H,nt]of[[-2.1,125,9],[-.9,140,12],[-1.55,160,8]])qt.push(...Um([un("#e8cf96",1.5,0,-.7,0),un("#4fb95a",1.15,0,.05,0,0,0,0,[1,.75,1]),un("#3da34b",.7,.7,.1,.2)],Math.cos(F)*H,0,Math.sin(F)*H,0,nt));b(Fr("#ff4f6d","#ffffff"),-24,21,-58,1.5,.5,.8),b(Fr("#ffb300","#7a3cff"),34,27,-74,1.7,.4,1),b(Fr("#2fb7ff","#ffffff"),5,35,-105,1.8,.45,1)}else if(i==="selva"){ft(230,e.ground,-.6),R(46,bf,26,58,-Wt*1.15,Wt*.15),R(16,I=>bf(I,["#1f7f42","#2b9950","#176b38"]).map(F=>Fe(F,0,0,0,0,0,0,2.3)),62,85,-Wt,0),R(15,I=>J1(["#ff4f5e","#ffb300","#c04bff"][Math.floor(I()*3)],1+I()*1.4),22,38,-Wt*1.1,Wt*.1),R(14,I=>Fm(I,"#8d9a8a"),24,44);for(let I=0;I<6;I++)qt.push(pn(I%2?"#c9ad78":"#b89a63",25-I*3.7,3,17-I*2.6,0,1.2+I*3,-58));qt.push(pn("#8f7446",3,13,.6,0,6,-49.2),...[-1,1].flatMap(I=>[pn("#a98a55",2.4,7,2.4,I*13,3,-45),un("#c9ad78",1.9,I*13,7.6,-45),un("#ffd23c",.4,I*13-.7,7.9,-43.3),un("#ffd23c",.4,I*13+.7,7.9,-43.3)]));for(let I=0;I<12;I++)qt.push(un(I%2?"#2f9e44":"#43b856",1.2+s(),(s()-.5)*26,2+s()*13,-50+s()*3,0,0,0,[1.3,.6,1]))}else if(i==="nieve"){ft(230,e.ground,-.6),R(40,ct=>X1(ct,!0),25,60,-Wt*1.15,Wt*.15),R(13,ct=>Z1(ct,"#7f9fe0","#ffffff"),95,130,-Wt*1.05,Wt*.05),R(6,()=>[Dn(Fe(new We(2.6,22,12,0,Wt*2,0,Wt/2),0,-.3,0),"#eaf5ff"),Ln("#d3e8fb",1,1,2,16,0,.4,2.4,Wt/2),Ln("#24406e",.72,.72,2.06,16,0,.4,2.44,Wt/2)],24,38,-Wt*1.05,Wt*.05),R(9,()=>[un("#ffffff",1.1,0,.6,0),un("#ffffff",.8,0,2,0),un("#ffffff",.56,0,3.05,0),wf("#ff8a1f",.1,.6,8,0,3.05,.75,Wt/2),un("#1c2238",.08,.2,3.2,.5),un("#1c2238",.08,-.2,3.2,.5),Ln("#ff3b7d",.62,.66,.22,14,0,2.55,0)],22,33,-Wt*1.05,Wt*.05);let I=420,F=new Float32Array(I*3);for(let ct=0;ct<I;ct++)F.set([(s()-.5)*50,s()*22,(s()-.5)*56-4],ct*3);let H=new ve;H.setAttribute("position",new Ue(F,3));let nt=new ji(H,new Us({color:"#ffffff",map:Nm(),size:.2,transparent:!0,depthWrite:!1}));nt.frustumCulled=!1,n.add(nt),o.push((ct,C)=>{for(let Z=0;Z<I;Z++){let et=F[Z*3+1]-ct*(1+Z%5*.25);et<0&&(et+=22),F[Z*3+1]=et,F[Z*3]+=Math.sin(C+Z)*ct*.4}H.attributes.position.needsUpdate=!0}),b(Fr("#ff3b7d","#ffffff"),-22,22,-60,1.5,.5,.8),b(Fr("#2f7dff","#ffd23c"),30,27,-78,1.6,.4,1)}else{ft(230,e.ground,-.6),R(30,dt=>bf(dt,["#5a2fb0","#7440cf","#46249a"]),30,60,-Wt*1.1,Wt*.1),R(14,dt=>{let Mt=["#ff5fa8","#ffb300","#38d6ff","#7cf07a"][Math.floor(dt()*4)];return[Ln("#ffffff",2,2,2.4,16,0,.9,0),Dn(Fe(new Pn(2.7,2.1,16,1,!0),0,3.1,0),Mt,(Vt,pt,ae)=>Math.floor((Math.atan2(ae,Vt)+Wt)/(Wt/8)+.01)%2?Mt:"#ffffff"),un("#ffd23c",.22,0,4.2,0)]},25,42,-Wt*1.05,Wt*.05);let I=new Je,F=[],H=15,nt=[Dn(new yi(H,.3,8,60),"#ff5fa8"),Dn(new yi(H*.55,.2,8,48),"#38d6ff")];for(let dt=0;dt<12;dt++){let Mt=dt/12*Wt*2;nt.push(pn("#ffd6f0",.22,H,.22,Math.cos(Mt)*H/2,Math.sin(Mt)*H/2,0,0,0,Mt-Wt/2)),F.push([Math.cos(Mt)*H,Math.sin(Mt)*H])}I.add(new Yt(wn(nt),new Yn({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:.25})));let ct=F.map(([dt,Mt],Vt)=>{let pt=new Yt(wn([un(["#ffb300","#ff3b7d","#38d6ff","#7cf07a"][Vt%4],1.25,0,-1.1,0,0,0,0,[1,.9,1]),Ln("#ffffff",1.3,1.3,.2,16,0,-.5,0)]),c);return pt.position.set(dt,Mt,0),I.add(pt),pt});I.position.set(13,16.5,-62),n.add(I),qt.push(pn("#ffd6f0",.7,19,.7,8.4,8,-62,0,0,-.5),pn("#ffd6f0",.7,19,.7,17.6,8,-62,0,0,.5)),o.push((dt,Mt)=>{I.rotation.z=Mt*.12;for(let Vt of ct)Vt.rotation.z=-I.rotation.z});let C=260,Z=[],et=[];for(let dt=0;dt<C;dt++){let Mt=-Wt*1.1+dt/C*Wt*1.2,Vt=dt%13/13;Z.push(Math.cos(Mt)*25,8.4-Math.sin(Vt*Wt)*1.4,Math.sin(Mt)*27),zt.set(["#ffd23c","#ff5fa8","#38d6ff","#7cf07a"][dt%4]).multiplyScalar(2.2),et.push(zt.r,zt.g,zt.b)}let ht=new ve;ht.setAttribute("position",new Kt(Z,3)),ht.setAttribute("color",new Kt(et,3)),n.add(new ji(ht,new Us({map:Nm(),size:.75,vertexColors:!0,transparent:!0,depthWrite:!1})));for(let dt=0;dt<21;dt++){let Mt=-Wt*1.1+dt/20*Wt*1.2;qt.push(Ln("#3b2478",.1,.14,9,8,Math.cos(Mt)*25,4,Math.sin(Mt)*27))}b(Fr("#ff5fa8","#ffd23c"),-26,23,-60,1.5,.5,.8)}l(wn(qt),c);let it=new Er(e.sun,e.sunI);it.position.set(...e.dir);let Et=it.shadow.camera;if(t.shadow&&(it.castShadow=!0,it.shadow.mapSize.set(t.shadow,t.shadow),Object.assign(Et,{left:-14,right:14,top:17,bottom:-17,near:1,far:48}),it.shadow.bias=-5e-4,it.shadow.normalBias=.025,it.shadow.radius=2.5),n.add(it,it.target,new ka(...e.hemi)),e.night){let I=new Er("#7fb0ff",1.1);I.position.set(-9,9,8),n.add(I)}return{g:n,fog:d,T:e,name:i,cheer(I){U.hy.value=Math.max(U.hy.value,I)},led:st,glassHit(I){x[S].set(I[0],I[1],I[2],0),S=(S+1)%3},near(I){k.visible=Q.visible=Xt.visible=I>0,X.opacity=I,X.depthWrite=I>.9,Xt.material.opacity=I*.55},crowd:re,sun:it,tick(I,F){for(let H of x)H.w=Math.min(9,H.w+I);for(let H of o)H(I,F)},dispose(){n.traverse(I=>{if(I.geometry&&I.geometry.dispose(),I.material){for(let F of["map"])I.material[F]&&I.material[F].dispose();I.material.dispose()}I.isInstancedMesh&&I.dispose()}),it.shadow.map&&it.shadow.map.dispose()}}}var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},K1=new zs(-1,1,1,-1,0,1),Ef=class extends ve{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},Q1=new Ef,Br=class{constructor(t){this._mesh=new Yt(Q1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,K1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var zr=class extends hi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xs.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Br(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var go=class extends hi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Kc=class extends hi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Qc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new mt);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zr(Or),this.copyPass.material.blending=Fi,this.timer=new Wa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}go!==void 0&&(a instanceof go?n=!0:a instanceof Kc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jc=class extends hi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Lt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Bm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var kr=class i extends hi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new mt(t.x,t.y):new mt(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,a,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Xe(r,a,{type:nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Xe(r,a,{type:nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Bm;this.highPassUniforms=Xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new mt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xs.clone(Or.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new cn,this._fsQuad=new Br(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new mt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ae({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new mt(.5,.5)},direction:{value:new mt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};kr.BlurDirectionX=new mt(1,0);kr.BlurDirectionY=new mt(0,1);var Tf=[{px:2,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.6,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.3,shadow:1024,bloom:!0,msaa:2,crowd:.7},{px:1.05,shadow:1024,bloom:!1,msaa:0,crowd:.5},{px:.75,shadow:0,bloom:!1,msaa:0,crowd:.3}],j1={uniforms:{tDiffuse:{value:null},sp:{value:0},asp:{value:1},fl:{value:0},fc:{value:new Lt("#ffffff")},vg:{value:.2}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse; uniform float sp,asp,fl,vg; uniform vec3 fc;
    vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float n=1.-.0576/(p+.24-.76); c*=n/p; return mix(c,vec3(n),1.-1./(.15*(p-n)+1.)); }
    void main(){ vec2 d=u-.5; float r=length(d*vec2(min(1.,asp),min(1.,1./asp))*1.5); vec3 c;
      if(sp>.01){ c=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5),k=sp*.09*smoothstep(.15,.8,r); for(int i=0;i<7;i++) c+=texture2D(tDiffuse,u-d*k*(float(i)+n)/7.).rgb; c/=7.; } else c=texture2D(tDiffuse,u).rgb;
      c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,1.08)); c*=1.-vg*smoothstep(.45,1.15,r); c=mix(c,fc,fl);
      c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(sin(dot(gl_FragCoord.xy,vec2(63.72,10.87)))*43758.5)-.5)/255.; gl_FragColor=vec4(c,1.); }`},th=class{constructor(t,e){let n=this.R=new zc({canvas:t,antialias:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=ks,n.toneMapping=Zn,n.outputColorSpace=Ds,n.info.autoReset=!1,this.scene=new ya,this.cam=new vn(40,1,.2,420),this.q=e,this.court=null,this.points=[],this.size()}get lv(){return Tf[this.q]}size(){let{R:t,cam:e,lv:n}=this,s=Math.min(n.px,devicePixelRatio||1),r=this.W=innerWidth,a=this.H=innerHeight;if(t.setPixelRatio(s),t.setSize(r,a,!1),e.aspect=r/a,e.updateProjectionMatrix(),this.comp){for(let h of this.comp.passes)h.dispose&&h.dispose();this.comp.dispose()}let o=Math.max(2,Math.floor(r*s)),l=Math.max(2,Math.floor(a*s)),c=this.comp=new Qc(t,new Xe(o,l,{type:nn,samples:n.msaa}));c.setPixelRatio(1),c.setSize(o,l),c.addPass(new jc(this.scene,e)),n.bloom&&c.addPass(new kr(new mt(o/2,l/2),.26,.5,1.3)),this.fin=new zr(j1),this.fin.uniforms.asp.value=r/a,c.addPass(this.fin),this.fit();for(let h of this.points)h.u.h.value=l*.75}fit(){let t=this.court,e=this.lv;if(!t)return;for(let s of t.crowd)s.m.count=Math.floor(s.n*e.crowd);let n=t.sun;n.castShadow=e.shadow>0,e.shadow&&n.shadow.mapSize.x!==e.shadow&&(n.shadow.mapSize.set(e.shadow,e.shadow),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null))}setCourt(t){this.court&&(this.scene.remove(this.court.g),this.court.dispose()),this.court=t,this.scene.add(t.g),this.scene.fog=t.fog,this.fit()}render(t){this.R.info.reset(),this.comp.render(t)}};var tM=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new hn(i)})(),xo=class{constructor(t,e,n){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0}));let s=this.g=new ve;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.sz=new Float32Array(e),s.setAttribute("position",new Ue(this.pos,3)),s.setAttribute("c",new Ue(this.col,4)),s.setAttribute("s",new Ue(this.sz,1)),this.u={m:{value:tM},h:{value:600}};let r=new ji(s,new Ae({uniforms:this.u,transparent:!0,depthWrite:!1,blending:n,toneMapped:!1,vertexShader:"attribute vec4 c; attribute float s; varying vec4 v; uniform float h; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(260.,s*h/-p.z); }",fragmentShader:"uniform sampler2D m; varying vec4 v; void main(){ float a=texture2D(m,gl_PointCoord).a*v.a; if(a<.004) discard; gl_FragColor=vec4(v.rgb,a); }"}));r.frustumCulled=!1,r.renderOrder=6,t.add(r)}add(t,e,n,s,r,a,o={}){let l=this.p[this.i];this.i=(this.i+1)%this.n,Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:e[0],vy:e[1],vz:e[2],t:n,l:n,s,c0:r,c1:a,g:o.g||0,drag:o.drag||0,grow:o.grow||0,a:o.a===void 0?1:o.a})}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e];if(n.t<=0){this.sz[e]=0,this.col[e*4+3]=0;continue}n.t-=t;let s=Math.exp(-n.drag*t);n.vx*=s,n.vy=n.vy*s-n.g*t,n.vz*=s,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.05&&(n.y=.05,n.vy*=-.4);let r=Math.max(0,n.t/n.l),a=1-r;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.sz[e]=n.s*(1+n.grow*a);for(let o=0;o<3;o++)this.col[e*4+o]=n.c0[o]*r+n.c1[o]*a;this.col[e*4+3]=n.a*Math.min(1,r*1.6)}for(let e of["position","c","s"])this.g.attributes[e].needsUpdate=!0}},eh=class{constructor(t,e,n=34){this.n=n,this.pts=[],this.pos=new Float32Array(n*6),this.al=new Float32Array(n*2);let s=this.g=new ve,r=[];for(let a=0;a<n-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}s.setAttribute("position",new Ue(this.pos,3)),s.setAttribute("a",new Ue(this.al,1)),s.setIndex(r),this.m=new Yt(s,new Ae({uniforms:{c:{value:new Lt(e).multiplyScalar(1.7)}},transparent:!0,depthWrite:!1,side:He,blending:oi,vertexShader:"attribute float a; varying float v; void main(){ v=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(c,v*v*.8); }",toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m)}clear(){this.pts.length=0}tick(t,e,n,s=.13){this.pts.unshift({p:t,s:e,a:n?1:0,w:s}),this.pts.length>this.n&&this.pts.pop();for(let r=0;r<this.n;r++){let a=this.pts[Math.min(r,this.pts.length-1)],o=1-r/this.n;for(let l=0;l<3;l++)this.pos[r*6+l]=a.p[l]+a.s[l]*a.w*o,this.pos[r*6+3+l]=a.p[l]-a.s[l]*a.w*o;this.al[r*2]=this.al[r*2+1]=r<this.pts.length?a.a*o:0}this.g.attributes.position.needsUpdate=this.g.attributes.a.needsUpdate=!0}},nh=class{constructor(t,e=420){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0})),this.o=new $e,this.m=new Ns(new tn(.2,.32),new ke({side:He,roughness:.35,metalness:.3}),e),this.c=new Lt;for(let n=0;n<e;n++)this.m.setColorAt(n,this.c.set("#fff"));this.m.frustumCulled=!1,this.m.count=e,t.add(this.m),this.tick(0)}burst(t,e,n,s=15){for(let r=0;r<n;r++){let a=Math.random()*6.283,o=Math.random(),l=this.p[this.i];Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:Math.cos(a)*o*s,vy:5+Math.random()*s,vz:Math.sin(a)*o*s,t:3+Math.random()*2,a:Math.random()*6,b:Math.random()*6,w:4+Math.random()*9}),this.m.setColorAt(this.i,this.c.set(e[r%e.length])),this.i=(this.i+1)%this.n}this.m.instanceColor.needsUpdate=!0}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e],s=this.o;if(n.t>0){n.t-=t;let r=Math.exp(-1.7*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-7*t,n.x+=n.vx*t,n.y=Math.max(.04,n.y+n.vy*t),n.z+=n.vz*t,n.y>.05&&(n.a+=n.w*t,n.b+=n.w*.6*t),s.position.set(n.x,n.y,n.z),s.rotation.set(n.a,n.b,0),s.scale.setScalar(Math.min(1,n.t))}else s.position.set(0,-20,0),s.scale.setScalar(0);s.updateMatrix(),this.m.setMatrixAt(e,s.matrix)}this.m.instanceMatrix.needsUpdate=!0}},ih=class{constructor(t){this.t=0,this.u={k:{value:0},c:{value:new Lt}};let e=new Ae({uniforms:this.u,transparent:!0,depthWrite:!1,blending:oi,side:He,toneMapped:!1,vertexShader:"varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; uniform float k; uniform vec3 c; void main(){ float f=pow(1.-abs(dot(n,v)),2.4); gl_FragColor=vec4(c*1.3,f*.7*(1.-k)*(1.-k)); }"});this.s=new Yt(new We(1,40,28),e),this.r=new Yt(new yi(1,.02,8,90),new cn({transparent:!0,blending:oi,depthWrite:!1,toneMapped:!1})),this.r.rotation.x=Math.PI/2,this.l=new Va("#fff",0,60,1.6),t.add(this.s,this.r,this.l),this.tick(0)}fire(t,e,n){this.t=1,this.big=n,this.u.c.value.set(e),this.r.material.color.set(e).multiplyScalar(1.6),this.l.color.set(e);for(let s of[this.s,this.r,this.l])s.position.set(...t)}tick(t){this.t=Math.max(0,this.t-t*1.15);let e=1-this.t,n=1-Math.pow(1-e,3),s=this.t>0;this.s.visible=this.r.visible=s,this.u.k.value=e,this.s.scale.setScalar(.5+n*(this.big?11:6)),this.r.scale.setScalar(.5+n*(this.big?20:11)),this.r.material.opacity=1-e,this.l.intensity=s?this.t*this.t*(this.big?420:200):0}};var ui=(i,t=1)=>{let e=new Lt(i);return[e.r*t,e.g*t,e.b*t]},qe=(i=1)=>(Math.random()-.5)*2*i,_o=[1.25,1.25,1.25],Gr={gorila:"#ff6a1f",rana:"#ff5fa0",zorro:"#ffd21f",elefante:"#a9e6ff",pulpo:"#7a35d8",pinguino:"#7fe3ff",camaleon:"#55e08a",panda:"#3ddc97"},Hr=(i,t,e={})=>{let n=new Yt(new tn(2,2),new Ae({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 q; varying vec3 w; void main(){ q=position.xy; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec2 q; varying vec3 w; "+i,...e}));return n.rotation.x=-Math.PI/2,n.renderOrder=2,n},eM=()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(8,14,50,.62)"),e.addColorStop(.6,"rgba(8,14,50,.4)"),e.addColorStop(1,"rgba(8,14,50,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new hn(i)},nM=()=>{let i=new ns;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.45:1;i[t?"lineTo":"moveTo"](Math.cos(e)*n,Math.sin(e)*n)}return new Bs(i,{depth:.3,bevelSize:.1,bevelThickness:.1,bevelSegments:2})},sh=class{constructor(t){let e=this.sc=t.scene;this.t=0,this.glow=new xo(e,900,oi),this.dust=new xo(e,700,Oi),this.conf=new nh(e,420),this.shock=new ih(e),this.shock.l.removeFromParent(),t.points.push(this.glow,this.dust),this.blob=new cn({map:eM(),transparent:!0,depthWrite:!1});let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d");s.fillStyle="#d4f22a",s.fillRect(0,0,512,256);for(let _=0;_<5e3;_++)s.fillStyle=Math.random()<.5?"rgba(255,255,190,.25)":"rgba(120,150,0,.16)",s.fillRect(Math.random()*512,Math.random()*256,3,2);s.strokeStyle="#ffffff",s.lineWidth=11,s.beginPath();for(let _=0;_<=512;_+=4)s.lineTo(_,128+Math.sin(_/512*Math.PI*4)*62);s.stroke();let r=new hn(n);r.colorSpace=Ve,this.ball=new Yt(new We(.19,28,20),new ke({map:r,roughness:.8,emissive:"#c8ff00",emissiveIntensity:.32,transparent:!0})),this.ball.castShadow=!0,e.add(this.ball),this.bs=new Yt(new tn(1,1),this.blob),this.bs.rotation.x=-Math.PI/2,this.bs.renderOrder=3,e.add(this.bs),this.trail=new eh(e,"#ffffff",26),this.trail.m.material.blending=Oi,this.trail.m.material.fragmentShader="uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(mix(c,vec3(1.3),v*v*.7),v*.85); }";let a="uniform vec3 c; uniform float k,a,st,t; float R(float r,float d,float w){ return smoothstep(w,w*.4,abs(d-r)); } void main(){ float d=length(q),n=atan(q.y,q.x); float s=.3,v=R(s,d,.045)+smoothstep(s,s-.03,d)*.32; v+=R(s+k*.66,d,.03)*step(.02,k); if(st>.5){ float m=abs(mod(n+t*1.4,1.2566)-.6283); float e=.2*cos(1.0472)/cos(1.0472-m*1.35); v=max(v,smoothstep(e+.02,e-.01,d)*1.1);} gl_FragColor=vec4(mix(c,vec3(1.2),R(s,d,.02)*.6),min(1.,v)*a); }";this.u={c:{value:new Lt(Qe[0])},k:{value:0},a:{value:0},st:{value:0},t:{value:0}},this.spot=Hr(a,this.u),this.spot.position.y=.024,this.spot.scale.setScalar(2.5),e.add(this.spot),this.lu={c:{value:new Lt("#ffffff")},a:{value:0}},this.land=Hr("uniform vec3 c; uniform float a; void main(){ float d=length(q); float v=smoothstep(.16,.06,abs(d-.7))+smoothstep(.22,.12,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.lu),this.land.position.y=.02,this.land.scale.setScalar(.42),e.add(this.land),this.au={c:{value:new Lt("#ffffff")},a:{value:0},t:{value:0}},this.aim=Hr("uniform vec3 c; uniform float a,t; void main(){ float d=length(q),n=atan(q.y,q.x)+t*2.; float v=smoothstep(.1,.05,abs(d-.8))*step(.35,abs(sin(n*2.)))+smoothstep(.14,.08,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.au),this.aim.position.y=.022,this.aim.scale.setScalar(.8),e.add(this.aim);let o="float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); } float no(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } ";this.inks=[0,1,2,3,4,5].map(_=>{let m={a:{value:0},s:{value:_*7.3},t:{value:0}},g=Hr("uniform float a,s,t; "+o+"void main(){ float n=atan(q.y,q.x),d=length(q),e=(.72+.16*sin(n*5.+s)+.08*sin(n*9.-s*2.)+.03*sin(t*3.+n*4.))*a; float v=smoothstep(e+.02,e-.02,d); float g=smoothstep(.5,.9,no(q*4.+s+t*.2))*smoothstep(e,e-.2,d); gl_FragColor=vec4(mix(vec3(.035,.012,.11),vec3(.32,.14,.62),g*.6+smoothstep(e-.16,e,d)*.35),v*.93); }",m);return g.position.y=.026+_*.001,g.visible=!1,e.add(g),{m:g,u:m}}),this.iu={a:{value:0},t:{value:0}},this.ice=Hr("uniform float a,t; "+o+"void main(){ float r=no(w.xz*1.3)*.55+no(w.xz*4.)*.3; float cr=smoothstep(.035,.0,abs(no(w.xz*.9+3.)-.5))+smoothstep(.02,.0,abs(no(w.xz*2.1)-.5))*.5; vec3 v=normalize(cameraPosition-w); float gl=pow(1.-v.y,2.); float sp=step(.986,h(floor(w.xz*9.)))*(.5+.5*sin(t*4.+w.x*30.)); vec3 c=mix(vec3(.42,.8,1.),vec3(.92,.98,1.),r+cr*.5+gl*.4)+sp; float e=smoothstep(1.25-a*1.35,1.2-a*1.35,1.-max(abs(q.x),abs(q.y)))*0.+smoothstep(a*1.5,a*1.5-.15,length(q)); gl_FragColor=vec4(c,.72*e*min(1.,a*3.)); }",this.iu),this.ice.scale.set(6.6,13/2,1),this.ice.position.y=.018,e.add(this.ice);let l=new ke({color:"#ff5f8f",roughness:.35});this.tong=new Yt(new ai(.05,.09,1,12),l),this.tip=new Yt(new We(.15,16,12),l),this.tong.visible=this.tip.visible=!1,this.tt=0,e.add(this.tong,this.tip),this.sg=nM(),this.sm=new ke({color:"#ffd21f",emissive:"#ffae00",emissiveIntensity:.5,roughness:.4}),this.star=new Yt(this.sg,this.sm.clone()),this.star.material.emissiveIntensity=.75,this.star.scale.setScalar(.42),this.sg.computeBoundingBox(),this.star.castShadow=!0,this.star.k=0,e.add(this.star),this.sr=Hr("uniform float t; void main(){ float d=length(q),n=atan(q.y,q.x); float r=smoothstep(.06,.02,abs(d-.62-.05*sin(n*10.+t*3.))); gl_FragColor=vec4(1.4,1.1,.25,(r+smoothstep(.62,0.,d)*.35)*.8); }",{t:{value:0}},{side:He}),this.sr.rotation.x=0,e.add(this.sr),this.arrow=new Yt(new Pn(.17,.27,4),new cn({color:"#ffe14d",toneMapped:!1})),this.arrow.rotation.x=Math.PI,e.add(this.arrow);let c=new Yt(new Pn(.23,.37,4),new cn({color:"#1a1b4b",side:en}));c.position.y=-.012,this.arrow.add(c);let h=[[0,0],[.42,0],[.42,.1],[.16,.18],[.1,.42],[.16,.55],[.42,.74],[.52,1.1],[.54,1.36],[.48,1.36],[.44,1.1],[.3,.8],[0,.72]].map(_=>new mt(..._)),d=new ke({color:"#ffbf1f",metalness:.35,roughness:.22,emissive:"#c96f00",emissiveIntensity:.35}),u=this.cup=new Je;u.add(new Yt(new Fa(h,40),d));for(let _ of[1,-1]){let m=new Yt(new yi(.24,.05,10,24,Math.PI*1.15),d);m.position.set(_*.5,1.06,0),m.rotation.z=_>0?-Math.PI*.6:Math.PI*.45,u.add(m)}let p=new Yt(this.sg,new ke({color:"#ffffff",roughness:.3}));p.scale.setScalar(.15),p.position.set(0,1.02,.46),u.add(p);let f=new Yt(new ai(.46,.5,.22,32),new ke({color:"#1a1b4b",roughness:.4}));f.position.y=-.1,u.add(f),u.traverse(_=>{_.castShadow=!0}),u.visible=!1,e.add(u),this.hide()}hide(){this.ball.visible=this.bs.visible=this.spot.visible=this.land.visible=this.aim.visible=this.arrow.visible=this.ice.visible=this.cup.visible=this.star.visible=this.sr.visible=!1,this.trail.clear(),this.trail.m.visible=!1;for(let t of this.inks)t.m.visible=!1}puff(t,e,n={}){for(let s=0;s<e;s++){let r=Math.random()*6.28,a=(n.v||2)*(.4+Math.random()*.8);this.dust.add([t[0]+Math.cos(r)*.1,t[1]+.08,t[2]+Math.sin(r)*.1],[Math.cos(r)*a,.5+Math.random()*(n.up||1),Math.sin(r)*a],.3+Math.random()*.3,n.s||.4,n.c||[1,1,1],n.c||[1,1,1],{drag:4,grow:1.3,a:n.a||.55})}}stars(t,e,n,s=6){let r=ui(n,1.5);for(let a=0;a<e;a++){let o=Math.random()*6.28,l=qe(1.2),c=s*(.3+Math.random());this.glow.add(t,[Math.cos(o)*Math.cos(l)*c,Math.sin(l)*c+1.5,Math.sin(o)*Math.cos(l)*c],.25+Math.random()*.35,.28,_o,r,{drag:3,g:6}),this.dust.add(t,[Math.cos(o)*c*.8,Math.sin(l)*c*.8+2,Math.sin(o)*c*.8],.3+Math.random()*.3,.2,r,r,{drag:3,g:8})}}tongue(t,e){this.tt=.22,this.ta=t,this.tb=e}drawBall(t,e,n={}){let s=this.ball,r=t.hid&&!n.over,a=t.big?2.7:1,o=Math.hypot(...t.v);this.k=this.k===void 0?1:this.k+(a-this.k)*Math.min(1,e*14),s.visible=!t.out||t.p[1]>-.9,s.position.set(t.p[0],t.p[1]+(this.k-1)*.19,t.p[2]);let l=Math.min(.28,o*.011);s.scale.setScalar(this.k*1.12),s.rotation.x+=t.v[2]*e*2.2,s.rotation.z-=t.v[0]*e*2.2,s.material.opacity+=((r?n.mine?.34:.07:1)-s.material.opacity)*Math.min(1,e*12),s.castShadow=!r;let c=(.62+Math.min(1.1,t.p[1]*.13))*this.k;this.bs.visible=!t.out&&!r,this.bs.position.set(t.p[0],.03,t.p[2]),this.bs.scale.setScalar(c),this.trail.m.visible=!r;let h=n.cam,d=[h.x-t.p[0],h.y-t.p[1],h.z-t.p[2]],u=t.v,p=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],f=Math.hypot(...p)||1,_=t.pow==="gorila"||t.pow==="rana";e>0&&this.trail.tick(s.position.toArray(),p.map(m=>m/f),o>5&&!t.held&&!t.out,(.1+Math.min(.1,o*.004))*this.k),this.trail.m.material.uniforms.c.value.set(_?Gr[t.pow]:t.team>=0?Qe[t.team]:"#ffffff"),e>0&&t.pow==="gorila"&&Math.random()<e*90&&this.glow.add([t.p[0]+qe(.12),t.p[1]+qe(.12),t.p[2]+qe(.12)],[qe(),1.5,qe()],.4,.7,ui("#ffd21f",1.8),ui("#ff3a00",1.2),{grow:-.6}),e>0&&r&&n.mine&&Math.random()<e*24&&this.glow.add([t.p[0]+qe(.2),t.p[1]+qe(.2),t.p[2]+qe(.2)],[0,.5,0],.5,.16,_o,ui("#55e08a",1.5))}drawStar(t,e){let n=this.star;n.k+=((t?1:0)-n.k)*Math.min(1,e*9),n.visible=this.sr.visible=n.k>.03,t&&n.position.set(t.x,t.y+Math.sin(this.t*3)*.09,t.z),n.rotation.y=this.t*2.6;let s=t&&t.t<2.2?.8+Math.sin(this.t*22)*.2:1;n.scale.setScalar(.44*n.k*s),this.sr.position.copy(n.position),this.sr.scale.setScalar(1.25*n.k),this.sr.material.uniforms.t.value=this.t,t&&Math.random()<e*12&&this.glow.add([t.x+qe(.5),t.y+qe(.5),qe(.2)],[0,.5,0],.5,.22,_o,ui("#ffd21f",1.6))}field(t,e,n){let s=0;for(let o of t)if(o.type==="ink"&&s<6){let l=this.inks[s++];l.m.visible=!0,l.m.position.x=o.x,l.m.position.z=o.z,l.m.scale.setScalar(o.r*1.35),l.u.a.value=Math.min(1,(5.5-o.t)*5,o.t*1.6),l.u.t.value=this.t}for(;s<6;s++)this.inks[s].m.visible=!1;let r=t.find(o=>o.type==="ice");this.ice.visible=!!r,r&&(this.ice.position.z=In(r.team)*13/2,this.iu.a.value=Math.min(1,(4.5-r.t)*2.2,r.t*1.5),this.iu.t.value=this.t,Math.random()<n*26&&this.glow.add([qe(6.6),.1,this.ice.position.z+qe(13/2)],[0,.6,0],.8,.22,_o,ui("#7fe3ff",1.3)));let a=t.find(o=>o.type==="wind");if(a){let o=In(a.team);for(let l=0;l<3;l++)Math.random()<n*60&&this.dust.add([qe(6.6),.2+Math.random()*2.6,o*(Math.random()*6-1)],[qe(1.5),qe(.5),o*(17+Math.random()*8)],.5,.5,[1.1,1.15,1.2],[1,1,1],{a:.5,grow:.8});Math.random()<n*14&&this.dust.add([qe(6.6),.3+Math.random()*2,0],[qe(3),1,o*16],.8,.28,ui("#4fc45a"),ui("#2f9e44"))}for(let o of e)if(o.fast>0&&Math.random()<n*50&&this.glow.add([o.x+qe(.3),.2+Math.random()*1.5,o.z+qe(.3)],[-o.vx*.2,.6,-o.vz*.2],.35,.42,ui("#ffffff",1.5),ui("#ffc800",1.7)),o.sup&&Math.random()<n*34){let l=Math.random()*6.28;this.glow.add([o.x+Math.cos(l)*.65,.1,o.z+Math.sin(l)*.65],[0,2.6,0],.6,.32,_o,ui(Gr[o.kind],1.7))}}tick(t){this.t+=t,this.u.t.value=this.au.t.value=this.t,this.glow.tick(t),this.dust.tick(t),this.conf.tick(t),this.shock.tick(t),this.tt=Math.max(0,this.tt-t);let e=this.tt>0;if(this.tong.visible=this.tip.visible=e,e){let n=Math.min(1,this.tt/.16),s=new D(...this.ta),r=new D(...this.tb).lerp(s,1-n),a=r.clone().sub(s),o=a.length()||.01;this.tong.position.copy(s).addScaledVector(a,.5),this.tong.scale.set(1,o,1),this.tong.quaternion.setFromUnitVectors(new D(0,1,0),a.divideScalar(o)),this.tip.position.copy(r)}}};var xs=i=>document.getElementById(i),En={},Bn={x:0,y:0},Vr={},zm={hit:["KeyJ","Space","Mouse","KeyZ","Enter"],lob:["KeyK","Mouse2","KeyX"],power:["KeyL","ShiftLeft","ShiftRight","KeyC"]},km={},vo=()=>{for(let i in En)En[i]=!1;for(let i in Vr)Vr[i]=!1;Bn.x=Bn.y=0,xs("base").classList.remove("on");for(let i of document.querySelectorAll("#btns .on"))i.classList.remove("on")};function Hm(i,t){addEventListener("keydown",c=>{if(c.code==="Escape"||c.code==="KeyP"){!c.repeat&&t.esc()&&c.preventDefault();return}if(t.live()&&/^(Arrow|Space|Key[WASDJKLZXC]|Shift|Enter)/.test(c.code)){if(c.preventDefault(),c.repeat||t.any())return;En[c.code]=!0}}),addEventListener("keyup",c=>{En[c.code]=!1}),addEventListener("blur",vo),i.addEventListener("contextmenu",c=>c.preventDefault()),i.addEventListener("pointerdown",c=>{!t.live()||t.any()||c.pointerType!=="mouse"||(En[c.button===2?"Mouse2":"Mouse"]=!0)}),addEventListener("pointerup",c=>{c.pointerType==="mouse"&&(En.Mouse=!1,En.Mouse2=!1)});let e=xs("zone"),n=null,s=0,r=0,a=46,o=c=>{let h=c.clientX-s,d=c.clientY-r,u=Math.hypot(h,d);u>a*1.5&&(s+=h*(1-a*1.5/u),r+=d*(1-a*1.5/u),h=c.clientX-s,d=c.clientY-r,l());let p=Math.max(1,Math.hypot(h,d)/a);Bn.x=h/p/a,Bn.y=d/p/a,xs("knob").style.transform=`translate(${Bn.x*a}px,${Bn.y*a}px)`},l=()=>{let c=e.getBoundingClientRect();xs("base").style.left=s-c.left+"px",xs("base").style.top=r-c.top+"px"};e.addEventListener("pointerdown",c=>{if(c.preventDefault(),!(!t.live()||t.any()||n!==null)){n=c.pointerId;try{e.setPointerCapture(n)}catch{}s=c.clientX,r=c.clientY,l(),xs("base").classList.add("on"),o(c)}}),e.addEventListener("pointermove",c=>{c.pointerId===n&&o(c)});for(let c of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(c,h=>{h.pointerId===n&&(n=null,Bn.x=Bn.y=0,xs("base").classList.remove("on"))});for(let[c,h]of[["bH","hit"],["bL","lob"],["bP","power"]]){let d=xs(c),u=p=>{Vr[h]=p,d.classList.toggle("on",p)};d.addEventListener("pointerdown",p=>{if(p.preventDefault(),!(!t.live()||t.any())){try{d.setPointerCapture(p.pointerId)}catch{}u(!0)}});for(let p of["pointerup","pointercancel","lostpointercapture"])d.addEventListener(p,()=>u(!1));d.addEventListener("contextmenu",p=>p.preventDefault())}}function Gm(i={}){let t=0,e=0;if((En.KeyA||En.ArrowLeft)&&t--,(En.KeyD||En.ArrowRight)&&t++,(En.KeyW||En.ArrowUp)&&e--,(En.KeyS||En.ArrowDown)&&e++,Bn.x||Bn.y){let r=Math.hypot(Bn.x,Bn.y),a=r<.16?0:1;t=Bn.x*a,e=Bn.y*a}let n={};for(let r in zm)n[r]=!!Vr[r]||zm[r].some(a=>En[a]);for(let r of navigator.getGamepads&&navigator.getGamepads()||[])if(r&&r.connected&&r.buttons.length>9){let a=c=>!!(r.buttons[c]&&r.buttons[c].pressed),o=r.axes[0]||0,l=r.axes[1]||0;Math.hypot(o,l)>.22&&(t=o,e=l),a(14)&&(t=-1),a(15)&&(t=1),a(12)&&(e=-1),a(13)&&(e=1),n.hit=n.hit||a(0)||a(7),n.lob=n.lob||a(1),n.power=n.power||a(2)||a(3),i.start=a(9)&&!km.s,km.s=a(9);break}let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),Object.assign(i,{mx:t,mz:e},n)}var le=null,qr=null,vs=null,rh=null,_s={},ah={mute:!1,music:!0};function Mo(){if(!le){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;le=new i,qr=le.createDynamicsCompressor();let t=_s.master=le.createGain();t.gain.value=ah.mute?0:.9,qr.connect(t).connect(le.destination),vs=le.createGain(),vs.gain.value=0,vs.connect(qr),rh=le.createBuffer(1,le.sampleRate*2,le.sampleRate);let e=rh.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=(s,r)=>{let a=le.createBufferSource(),o=le.createBiquadFilter(),l=le.createGain();return a.buffer=rh,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=r,l.gain.value=0,a.connect(o).connect(l).connect(qr),a.start(),l};_s.c1=n(560,.6),_s.c2=n(1350,1.1),_s.wind=n(420,.5),setInterval(rM,90)}le.state==="suspended"&&le.resume().catch(()=>{})}function Vm(i){ah.mute=i,le&&_s.master.gain.setTargetAtTime(i?0:.9,le.currentTime,.02)}function Wm(i){le&&(i?le.suspend():le.resume()).catch(()=>{})}function Xm(i,t){if(!le)return;let e=le.currentTime;_s.c1.gain.setTargetAtTime(.012+i*.14,e,.14),_s.c2.gain.setTargetAtTime(.003+i*.07,e,.1),_s.wind.gain.setTargetAtTime(t?.3:0,e,.1)}function Ce(i,t,e="square",n=.08,s=0,r=0,a){if(!le)return;let o=le.createOscillator(),l=le.createGain(),c=(a?0:le.currentTime)+r;o.type=e,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l).connect(a||qr),o.start(c),o.stop(c+t)}function an(i,t,e=900,n="bandpass",s=0,r=0,a){if(!le)return;let o=le.createBufferSource(),l=le.createBiquadFilter(),c=le.createGain(),h=(a?0:le.currentTime)+r;o.buffer=rh,o.loop=!0,l.type=n,l.frequency.setValueAtTime(e,h),s&&l.frequency.exponentialRampToValueAtTime(s,h+i),c.gain.setValueAtTime(t,h),c.gain.exponentialRampToValueAtTime(1e-4,h+i),o.connect(l).connect(c).connect(a||qr),o.start(h,Math.random()),o.stop(h+i)}function Rf(i,t){Ce(420-i*140,.09,"triangle",.34*t,150),Ce(980-i*220,.045,"square",.06*t,420),an(.05,.3*t,1900),i>.6&&(Ce(110,.22,"sine",.4*t,45),an(.18,.2*t,700,"bandpass",200))}function qm(i){for(let[t,e]of[[1870,.06],[2790,.035],[640,.1]])Ce(t,.22,"sine",e*i);an(.05,.16*i,1200)}var So=(i,t=.11,e="triangle",n=.16)=>i.forEach((s,r)=>s&&Ce(s,t*2.2,e,n,0,r*t)),Af=i=>440*2**((i-69)/12),iM={menu:{bpm:112,ch:[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],mel:"7 . 9 7 . 4 . 2 | 4 . 5 4 . 2 . 0 | 5 . 7 9 . 7 5 . | 4 . 2 . 4 . . . ",key:60},play:{bpm:132,ch:[[60,64,67],[65,69,72],[57,60,64],[67,71,74]],mel:"4 . 4 5 . 7 . 4 | 5 . 5 7 . 9 . 7 | 9 7 . 5 . 4 2 . | 1 . 2 . 4 . 2 . | 4 . 4 5 . 7 . 4 | 9 . 9 10 . 9 7 . | 5 . 4 . 2 . 4 . | 0 . . 2 0 . . . ",key:60}},sM=[0,2,4,5,7,9,11],Yr=null,Wr=0,Xr=0,yo=0;function ys(i,t=0){Yr===i&&yo===t||(Yr=i,yo=t,Wr=0,le&&(Xr=le.currentTime+.1,vs.gain.setTargetAtTime(i?1:0,le.currentTime,.1)))}function Cf(i){le&&Yr&&vs.gain.setTargetAtTime(i,le.currentTime,.12)}function rM(){if(!le||!Yr||le.state!=="running")return;let i=iM[Yr],t=30/i.bpm;Xr<le.currentTime&&(Xr=le.currentTime+.05),vs.gain.value<.01&&vs.gain.setTargetAtTime(1,le.currentTime,.1);let e=i.m||(i.m=i.mel.replace(/\|/g," ").trim().split(/\s+/).map(n=>n==="."?null:+n));for(;Xr<le.currentTime+.28;){let n=Wr%e.length,s=Math.floor(Wr/8)%i.ch.length,r=Wr%8,a=i.ch[s],o=Xr+(r%2?t*.12:0),l=vs,c=Math.floor(Wr/e.length)%2;if((r===0||r===3||r===6)&&Ce(Af(a[0]-24+yo+(r===6?7:0)),.24,"triangle",.13,0,o,l),r%4===2||r===7)for(let d of a)Ce(Af(d+yo),.1,"triangle",.028,0,o,l);let h=e[n];if(h!==null&&!(c&&Yr==="play"&&r%3===1)){let d=Af(i.key+12+yo+sM[h%7]+12*Math.floor(h/7));Ce(d,.3,"sine",.085,0,o,l),Ce(d*4,.06,"sine",.028,0,o,l),c&&Ce(d*.75,.2,"triangle",.018,0,o,l)}r%4===0&&Ce(120,.1,"sine",.16,45,o,l),r%4===2&&an(.07,.045,1900,"bandpass",0,o,l),an(.03,r%2?.014:.024,7500,"highpass",0,o,l),Xr+=t,Wr++}}var bo={es:{tag:"P\xE1del salvaje. Ocho animales, cada uno con su poder.",cup:"Torneo",quick:"Partido r\xE1pido",how:"Controles",son:"Sonido",soff:"Sin sonido",other:"Catal\xE0",back:"Atr\xE1s",load:"Preparando la pista",play:"Jugar",you:"T\xFA",mate:"Pareja",foes:"Rivales",cont:"Seguir",quit:"Salir",pause:"Pausa",again:"Otra vez",next:"Siguiente partido",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Terremoto","Su bota sacude el suelo y aturde a los rivales."],rana:["Lenguazo","Atrapa la bola desde lejos con la lengua y la devuelve."],zorro:["Rel\xE1mpago","Corre casi el doble y sus golpes apenas botan."],elefante:["Vendaval","Sopla y empuja a los rivales contra el cristal."],pulpo:["Tinta","Llena su campo de charcos que los frenan."],pinguino:["Pista de hielo","Congela su suelo y resbalan."],camaleon:["Bola invisible","La siguiente bola casi no se ve."],panda:["Bol\xF3n","La siguiente bola es gigante y cuesta devolverla."]},st:["Velocidad","Fuerza","Alcance","Control"],palas:{coco:"Coco",rayo:"Rayo",volcan:"Volc\xE1n",sandia:"Sand\xEDa",galaxia:"Galaxia",oro:"Corona"},shape:{r:"redonda, m\xE1s control",l:"l\xE1grima, m\xE1s alcance",d:"diamante, m\xE1s fuerza"},lockP:i=>i===1?"te falta una victoria":`te faltan ${i} victorias`,newP:i=>`Pala nueva: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE1cil","Normal","Dif\xEDcil","Leyenda"],place:{playa:"Playa",selva:"Selva",nieve:"Nieve",feria:"Feria"},cups:["Copa Coco","Copa Liana","Copa Glaciar","Copa Noria"],round:["Cuartos","Semifinal","Final"],locked:"Gana la copa anterior",lockC:i=>`Se consigue en la ${i}`,won:"Ganada",hit:"Golpe",lob:"Globo",power:"Poder",win:"\xA1Victoria!",lose:"Derrota",champ:i=>`\xA1${i} ganada!`,unlock:i=>`Nuevo personaje: ${i}`,cols:["","Puntos","Remates","Poderes"],best:"Peloteo m\xE1s largo",star:"\xA1Estrella!",golden:"Punto de oro",serve:"Saca",skip:"Toca para saltar la repetici\xF3n",replay:"Repetici\xF3n",why:{over:"\xA1Por encima!",back:"\xA1Se la trae!",double:"\xA1Punto!",net:"A la red",out:"Fuera",glass:"Directa al cristal"},smash:"\xA1Remate!",perfect:"\xA1Perfecto!",game:"Juego",match:"\xA1Partido!",yours:"\xA1Tuya!",long:i=>`Peloteo de ${i} golpes`,tip:{move:["Ve al c\xEDrculo del suelo","Ve al c\xEDrculo del suelo"],hit:["Pulsa Golpe antes de que llegue: cuanto antes, m\xE1s fuerte","Pulsa J antes de que llegue: cuanto antes, m\xE1s fuerte"],aim:["Apunta con la palanca al golpear","Apunta con las flechas al golpear"],pow:["Poder lleno: p\xFAlsalo","Poder lleno: pulsa L"],serve:["Pulsa Golpe para sacar","Pulsa J para sacar"],star:["\xA1La estrella llena tu poder!","\xA1La estrella llena tu poder!"]},keys:[["Flechas o W A S D","Moverte y apuntar"],["J, espacio o clic","Golpe. Mant\xE9n para cargar; si va alta, remata"],["K o clic derecho","Globo. Hacia la red, dejada"],["L o may\xFAsculas","Poder, cuando est\xE9 lleno"],["Mando","A golpe, B globo, X poder"]],keysT:[["Pulgar izquierdo","Moverte y apuntar"],["Golpe","Mant\xE9n para cargar; si va alta, remata"],["Globo","Por encima; hacia la red, dejada"],["Poder","Cuando est\xE9 lleno"]],rules:"La bola tiene que botar en el campo rival antes de tocar su cristal. Si bota dos veces, punto. Gana quien se lleva dos juegos."},en:{tag:"Wild padel. Eight animals, each with a power.",cup:"Tournament",quick:"Quick match",how:"Controls",son:"Sound on",soff:"Sound off",other:"Espa\xF1ol",back:"Back",load:"Setting up the court",play:"Play",you:"You",mate:"Partner",foes:"Rivals",cont:"Resume",quit:"Quit",pause:"Paused",again:"Play again",next:"Next match",menu:"Menu",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Earthquake","The bounce shakes the floor and stuns rivals."],rana:["Tongue snap","Grabs far balls with the tongue and returns them."],zorro:["Lightning","Runs almost twice as fast, and shots barely bounce."],elefante:["Gale","Blows rivals back against the glass."],pulpo:["Ink","Fills their court with puddles that slow them."],pinguino:["Ice rink","Freezes their floor so they slide."],camaleon:["Invisible ball","The next ball is almost impossible to see."],panda:["Mega ball","The next ball is giant and hard to return."]},st:["Speed","Power","Reach","Control"],palas:{coco:"Coconut",rayo:"Bolt",volcan:"Volcano",sandia:"Watermelon",galaxia:"Galaxy",oro:"Crown"},shape:{r:"round, more control",l:"teardrop, more reach",d:"diamond, more power"},lockP:i=>i===1?"one more win to go":`${i} more wins to go`,newP:i=>`New racket: ${i}`,size:["1 v 1","2 v 2"],lev:["Easy","Normal","Hard","Legend"],place:{playa:"Beach",selva:"Jungle",nieve:"Snow",feria:"Fairground"},cups:["Coconut Cup","Vine Cup","Glacier Cup","Big Wheel Cup"],round:["Quarter-final","Semi-final","Final"],locked:"Win the previous cup",lockC:i=>`Unlocked in the ${i}`,won:"Won",hit:"Hit",lob:"Lob",power:"Power",win:"Victory!",lose:"Defeat",champ:i=>`${i} won!`,unlock:i=>`New character: ${i}`,cols:["","Points","Smashes","Powers"],best:"Longest rally",star:"Star!",golden:"Golden point",serve:"Serving",skip:"Tap to skip the replay",replay:"Replay",why:{over:"Over the glass!",back:"Back over the net!",double:"Point!",net:"Into the net",out:"Out",glass:"Straight to the glass"},smash:"Smash!",perfect:"Perfect!",game:"Game",match:"Match!",yours:"Yours!",long:i=>`${i}-hit rally`,tip:{move:["Go to the circle on the floor","Go to the circle on the floor"],hit:["Press Hit before it arrives: earlier is stronger","Press J before it arrives: earlier is stronger"],aim:["Aim with the stick as you hit","Aim with the arrows as you hit"],pow:["Power full: press it","Power full: press L"],serve:["Press Hit to serve","Press J to serve"],star:["The star fills your power!","The star fills your power!"]},keys:[["Arrows or W A S D","Move and aim"],["J, space or click","Hit. Hold to charge; high balls become smashes"],["K or right click","Lob. Towards the net, drop shot"],["L or shift","Power, once full"],["Gamepad","A hit, B lob, X power"]],keysT:[["Left thumb","Move and aim"],["Hit","Hold to charge; high balls become smashes"],["Lob","Over them; towards the net, drop shot"],["Power","Once full"]],rules:"The ball must bounce on the rival court before touching their glass. Two bounces and the point is over. Win two games to take the match."},ca:{tag:"P\xE0del salvatge. Vuit animals, cadascun amb el seu poder.",cup:"Torneig",quick:"Partit r\xE0pid",how:"Controls",son:"So",soff:"Sense so",other:"English",back:"Enrere",load:"Preparant la pista",play:"Jugar",you:"Tu",mate:"Parella",foes:"Rivals",cont:"Continuar",quit:"Sortir",pause:"Pausa",again:"Una altra",next:"Partit seg\xFCent",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Croa",zorro:"Zas",elefante:"Trompo",pulpo:"Octavia",pinguino:"Polo",camaleon:"Iris",panda:"Bao"},pow:{gorila:["Terratr\xE8mol","El seu bot sacseja el terra i atordeix els rivals."],rana:["Llengotada","Atrapa la bola de lluny amb la llengua i la torna."],zorro:["Llampec","Corre gaireb\xE9 el doble i els seus cops gaireb\xE9 no boten."],elefante:["Ventada","Bufa i empeny els rivals contra el vidre."],pulpo:["Tinta","Omple el seu camp de bassals que els frenen."],pinguino:["Pista de gel","Els congela el terra i rellisquen."],camaleon:["Bola invisible","La bola seg\xFCent gaireb\xE9 no es veu."],panda:["Bolassa","La bola seg\xFCent \xE9s gegant i costa de tornar."]},st:["Velocitat","For\xE7a","Abast","Control"],palas:{coco:"Coco",rayo:"Llamp",volcan:"Volc\xE0",sandia:"S\xEDndria",galaxia:"Gal\xE0xia",oro:"Corona"},shape:{r:"rodona, m\xE9s control",l:"ll\xE0grima, m\xE9s abast",d:"diamant, m\xE9s for\xE7a"},lockP:i=>i===1?"et falta una vict\xF2ria":`et falten ${i} vict\xF2ries`,newP:i=>`Pala nova: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE0cil","Normal","Dif\xEDcil","Llegenda"],place:{playa:"Platja",selva:"Selva",nieve:"Neu",feria:"Fira"},cups:["Copa Coco","Copa Liana","Copa Glacera","Copa N\xF2ria"],round:["Quarts","Semifinal","Final"],locked:"Guanya la copa anterior",lockC:i=>`S'aconsegueix a la ${i}`,won:"Guanyada",hit:"Cop",lob:"Globus",power:"Poder",win:"Vict\xF2ria!",lose:"Derrota",champ:i=>`${i} guanyada!`,unlock:i=>`Personatge nou: ${i}`,cols:["","Punts","Rematades","Poders"],best:"Piloteig m\xE9s llarg",star:"Estrella!",golden:"Punt d'or",serve:"Treu",skip:"Toca per saltar la repetici\xF3",replay:"Repetici\xF3",why:{over:"Per sobre!",back:"Se la torna a endur!",double:"Punt!",net:"A la xarxa",out:"Fora",glass:"Directa al vidre"},smash:"Rematada!",perfect:"Perfecte!",game:"Joc",match:"Partit!",yours:"Teva!",long:i=>`Piloteig de ${i} cops`,tip:{move:["Ves al cercle del terra","Ves al cercle del terra"],hit:["Prem Cop abans que arribi: com m\xE9s aviat, m\xE9s fort","Prem J abans que arribi: com m\xE9s aviat, m\xE9s fort"],aim:["Apunta amb la palanca en colpejar","Apunta amb les fletxes en colpejar"],pow:["Poder ple: prem-lo","Poder ple: prem L"],serve:["Prem Cop per treure","Prem J per treure"],star:["L\u2019estrella omple el teu poder!","L\u2019estrella omple el teu poder!"]},keys:[["Fletxes o W A S D","Moure\u2019t i apuntar"],["J, espai o clic","Cop. Mant\xE9n per carregar; si va alta, remata"],["K o clic dret","Globus. Cap a la xarxa, deixada"],["L o maj\xFAscules","Poder, quan estigui ple"],["Comandament","A cop, B globus, X poder"]],keysT:[["Polze esquerre","Moure\u2019t i apuntar"],["Cop","Mant\xE9n per carregar; si va alta, remata"],["Globus","Per sobre; cap a la xarxa, deixada"],["Poder","Quan estigui ple"]],rules:"La bola ha de botar al camp rival abans de tocar el seu vidre. Si bota dues vegades, punt. Guanya qui s\u2019emporta dos jocs."}};var gt=i=>document.getElementById(i),{clamp:on,side:Yf}=us,Zr=matchMedia("(prefers-reduced-motion: reduce)").matches,Js=matchMedia("(pointer: coarse)").matches,Jm=ro.map(i=>i.id),_h=["playa","selva","nieve","feria"],vh=["gorila","rana","zorro","panda"],Ss=["pulpo","pinguino","camaleon","elefante"],Ff=[...vh,...Ss],aM=[[["rana","panda"],["zorro","gorila"],["rana","pulpo"]],[["panda","zorro"],["gorila","pulpo"],["rana","pinguino"]],[["pinguino","zorro"],["pulpo","gorila"],["panda","camaleon"]],[["camaleon","pulpo"],["pinguino","gorila"],["zorro","elefante"]]],oM=[.06,.3,.52,.74],lM=[.08,.36,.64,.95],rt={lang:/^ca/.test(navigator.language||"")?"ca":/^(es|gl|eu)/.test(navigator.language||"")?"es":"en",mute:!1,q:Js?1:0,who:"zorro",mate:"panda",size:1,lev:0,place:"playa",cup:0,round:0,open:0,tips:{},games:0,wins:0,pala:"coco"};try{Object.assign(rt,JSON.parse(localStorage.getItem("palazoo")||"{}"))}catch{}for(let[i,t]of[["q",4],["size",1],["lev",3],["cup",3],["round",2],["open",4]])rt[i]=on(rt[i]|0,0,t);bo[rt.lang]||(rt.lang="es");_h.includes(rt.place)||(rt.place="playa");(!rt.tips||typeof rt.tips!="object")&&(rt.tips={});rt.cup=Math.min(rt.cup,rt.open,3);rt.wins|=0;var uh=i=>rt.wins>=(i.wins||0);uh(fs(rt.pala))||(rt.pala="coco");rt.pala=fs(rt.pala).id;var Vi=()=>{try{localStorage.setItem("palazoo",JSON.stringify(rt))}catch{}},Hi=i=>vh.includes(i)||Ss.indexOf(i)>-1&&Ss.indexOf(i)<rt.open;Hi(rt.who)||(rt.who="zorro");(!Hi(rt.mate)||rt.mate===rt.who)&&(rt.mate=vh.find(i=>i!==rt.who));var Of=/[?&]q=(\d)/.exec(location.search);Of&&(rt.q=Math.min(4,+Of[1]));var wt=bo[rt.lang],Te=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},xh=i=>Jm.indexOf(i)/7*100+"%",Zf=i=>{let t=Te("i","face");return t.style.setProperty("--x",xh(i)),t},ge,Gt,Ee="load",yh="cup",lt=null,Io=[],$m=null,Nn=[],Tn=0,fh=0,Jr=0,Bf=.3,Ti=0,Pf=0,fn=0,Wi=!1,dh=0,bs=[],Me=null,Ms=null,ph=9,Pe=null,zf=null,Ym=0;var fi=null,jr=0,Gi=null;var $r=[],Ao=null,kf=null,Hf=0,Gf="",If=0,Ro=0,cM=0,mh=0,Vf=class{constructor(t,e,n=pf[t]){this.pala=n,this.kind=t,this.team=e,this.A=Pm(t,Qe[e],void 0,n),this.P=new Jc(this.A),ge.scene.add(this.A.root),this.blob=new Yt(new tn(1.5,1.5),Gt.blob),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=1,ge.scene.add(this.blob),this.st=new Je;for(let s=0;s<3;s++){let r=new Yt(Gt.sg,Gt.sm);r.scale.setScalar(.09),r.position.set(Math.cos(s*2.09)*.42,0,Math.sin(s*2.09)*.42),this.st.add(r)}this.st.visible=!1,ge.scene.add(this.st),this.yaw=e?0:Math.PI,this.dust=0,this.fl=0}draw(t,e){this.P.update(t,e);let n=this.A.mat.userData.u;this.blob.position.set(e.x,.027,e.z),this.blob.visible=!ge.lv.shadow,this.st.visible=e.stun>0,e.stun>0&&(this.st.position.set(e.x,e.y+this.top+.15,e.z),this.st.rotation.y=Tn*6),this.fl=Math.max(0,this.fl-t*3.2);let s=e.sup?.32+Math.sin(Tn*14)*.16:e.fast>0?.4:0,r=e.want?on((e.ch||0)/.55,0,1):0;n.fl.value.w=Math.max(this.fl,s,r>=1?.3+Math.sin(Tn*26)*.12:r*.16),r>0&&!e.sup&&!(e.fast>0)?n.fl.value.set(1.1,.92,.35,n.fl.value.w):!e.sup&&!(e.fast>0)&&n.fl.value.set(1,1,1,n.fl.value.w),(e.sup||e.fast>0)&&n.fl.value.set(...new Lt(Gr[this.kind]).toArray(),n.fl.value.w)}get top(){let t=this.A.mesh.geometry;return t.boundingBox||t.computeBoundingBox(),t.boundingBox.max.y*Sf}kill(){ge.scene.remove(this.A.root,this.blob,this.st),this.A.root.traverse(t=>{t.isSkinnedMesh?(t.skeleton.dispose(),t.material.dispose()):t.isMesh&&(t.parent.userData.shared||t.geometry.dispose(),t.material.dispose())}),this.blob.geometry.dispose()}};function Mh(i){let t=Nn;Nn=i.map(([e,n,s=pf[e]])=>{let r=t.findIndex(o=>o&&o.kind===e&&o.team===n&&o.pala===s);if(r<0)return new Vf(e,n,s);let a=t[r];return t[r]=null,a});for(let e of t)e&&e.kill()}function Km(i){ge.court&&ge.court.name===i||ge.setCourt(Om(i,{hi:!Js,shadow:ge.lv.shadow||1024,crowd:Js?420:800}))}function Wf(i){let t=gt("wipe");t.classList.remove("open"),setTimeout(()=>{i(),ge.render(0),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("open")))},Zr?20:430)}var Do=i=>{Ee=i,document.body.dataset.mode=i},Kr=()=>{Mo(),Ce(620,.07,"triangle",.13,880)},hM=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${i}" d="M6 3h12v2h3v3a4 4 0 0 1-4 4 5 5 0 0 1-4 3v3h3v3H8v-3h3v-3a5 5 0 0 1-4-3 4 4 0 0 1-4-4V5h3zm0 4H5v1a2 2 0 0 0 1 1.700zm12 2.700A2 2 0 0 0 19 8V7h-1z"/></svg>`;function Lf(i,t,e,n){gt(i).replaceChildren(...t.map(([s,r])=>{let a=Te("button","",r);return a.setAttribute("aria-pressed",s===e),a.onclick=()=>{Kr(),n(s),Vi(),Qr()},a}))}function Co(){wt=bo[rt.lang],document.documentElement.lang=rt.lang,gt("tag").textContent=wt.tag,gt("hCup").textContent=wt.cup,gt("hQuick").textContent=wt.quick,gt("hHow").textContent=gt("oT").textContent=wt.how,gt("hSnd").textContent=gt("dS").textContent=rt.mute?wt.soff:wt.son,gt("hLang").textContent=wt.other,gt("pBack").textContent=wt.back,gt("pGo").textContent=wt.play,gt("dT").textContent=wt.pause,gt("dC").textContent=wt.cont,gt("oC").textContent=wt.back,gt("dQ").textContent=wt.quit,gt("oR").textContent=wt.rules,gt("bPause").setAttribute("aria-label",wt.pause),gt("rep").textContent=wt.replay,gt("skip").textContent=wt.skip;for(let[t,e]of[["bH",wt.hit],["bL",wt.lob],["bP",wt.power]])gt(t).querySelector("b").textContent=e;let i=(Js?wt.keysT:wt.keys).flatMap(([t,e])=>[Te("dt","",t),Te("dd","",e)]);gt("k1").replaceChildren(...i),gt("k2").replaceChildren(...i.map(t=>t.cloneNode(!0)))}function Qr(){let i=rt.who,t=lo(i);gt("faces").replaceChildren(...Ff.map(l=>{let c=Te("button",Hi(l)?"":"lk");return c.style.setProperty("--x",xh(l)),c.setAttribute("aria-label",wt.names[l]+(Hi(l)?"":". "+wt.lockC(wt.cups[Ss.indexOf(l)]))),c.setAttribute("aria-pressed",l===(Ao||i)),c.onclick=()=>{Kr(),Ao=l,Hi(l)&&(rt.who=l,rt.mate===l&&(rt.mate=Ff.find(h=>h!==l&&Hi(h))),Vi()),Qr(),Nn[0]&&(Nn[0].P.sqv+=3,Nn[0].joy=1.1)},c}));let e=Ao||i,n=lo(e),s=Hi(e);gt("wN").textContent=wt.names[e],gt("wP").textContent=wt.pow[e][0],gt("wD").textContent=s?wt.pow[e][1]:wt.lockC(wt.cups[Ss.indexOf(e)]),gt("stats").replaceChildren(...wt.st.map((l,c)=>{let h=Te("div"),d=Te("dd"),u=["","power","reach","control"][c]===fs(rt.pala).up?1:0;for(let p=0;p<6;p++)d.append(Te("i",p<n.st[c]?"y":p<n.st[c]+u?"y p":""));return d.setAttribute("aria-label",n.st[c]+u+"/6"),h.append(Te("dt","",l),d),h}));let r=yh==="cup";gt("cups").hidden=!r;for(let l of["sSize","sLev","sPlace"])gt(l).hidden=r;r?gt("cups").replaceChildren(...wt.cups.map((l,c)=>{let h=Te("button"),d=c>rt.open;return h.innerHTML=hM(d?"#aab3d6":c<rt.open?"#ffb300":rt.cup===c?"#fff":"#22a7ff"),h.append(Te("span","",l),Te("small","",d?"":c<rt.open?wt.won:c===rt.cup&&rt.round?wt.round[rt.round]:wt.names[Ss[c]])),h.disabled=d,d&&(h.title=wt.locked),h.setAttribute("aria-pressed",c===rt.cup),h.onclick=()=>{Kr(),rt.cup!==c&&(rt.round=0),rt.cup=c,Vi(),Qr()},h})):(Lf("sSize",wt.size.map((l,c)=>[c,l]),rt.size,l=>{rt.size=l}),Lf("sLev",wt.lev.map((l,c)=>[c,l]),rt.lev,l=>{rt.lev=l}),Lf("sPlace",_h.map(l=>[l,wt.place[l]]),rt.place,l=>{rt.place=l}));let a=r||rt.size===1;gt("mate").hidden=!a,gt("mate").querySelector(".face").style.setProperty("--x",xh(rt.mate)),gt("mate").querySelector("span").textContent=`${wt.mate}: ${wt.names[rt.mate]}`,gt("pGo").disabled=!s,gt("pGo").style.opacity=s?1:.45,Ee==="pick"&&Mh([[e,0,rt.pala]]);let o=fs(kf||rt.pala);gt("palas").replaceChildren(...Ys.map(l=>{let c=Te("button",uh(l)?"":"lk"),h=Te("img");return h.src=_f(l.id),h.alt="",c.append(h),c.setAttribute("aria-label",wt.palas[l.id]+", "+wt.shape[l.f]),c.setAttribute("aria-pressed",l===o),c.onclick=()=>{Kr(),kf=l.id,uh(l)&&(rt.pala=l.id,Vi()),Qr()},c})),gt("palaT").textContent=uh(o)?`${wt.palas[o.id]}: ${wt.shape[o.f]}`:`${wt.palas[o.id]}: ${wt.lockP(o.wins-rt.wins)}`}function To(){Do("home"),lt=null,Me=null,Wi=!1,Gi=null,Gt.hide(),vo(),Co(),gt("hud").classList.remove("re"),gt("ink").classList.remove("on"),Mh(["zorro","gorila","rana","panda"].map((t,e)=>[t,e%2])),fi=null,ge.court.near(0),ge.court.led("PALAZOO"),ys("menu")}function Xf(i){yh=i,Ao=kf=null,Do("pick"),Gt.hide(),Qr(),fi=null,ys("menu")}function Jf(){let i=yh==="cup",t=i||rt.size===1?2:1,e=i?_h[rt.cup]:rt.place,n=i?oM[rt.cup]+rt.round*.08:lM[rt.lev],s;if(i){let a=[rt.who,rt.mate];s=aM[rt.cup][rt.round].map(o=>o),s=s.map((o,l)=>{if(!a.includes(o)||rt.round===2&&l===1)return o;let c=vh.concat(Ss.slice(0,rt.cup+1)).find(h=>!a.includes(h)&&!s.includes(h))||o;return a.push(c),c})}else s=Jm.filter(o=>o!==rt.who&&o!==rt.mate).sort(()=>Math.random()-.5).slice(0,t);let r=[rt.who,...t===2?[rt.mate]:[],...s];vo(),document.activeElement&&document.activeElement.blur(),Wf(()=>{Km(e),Gt.hide(),lt=new ao({cast:r,mod:fs(rt.pala).up}),lt.men.forEach(o=>{o.team&&(o.speed*=.84+.16*Math.min(1,n*1.4))});{let o=lt.men[0],l=1-Math.min(1,n*1.25);o.speed*=1+l*(t===1?.2:.08),o.reach+=l*(t===1?.3:.12),t===1&&(lt.men[1].speed*=1-l*.16)}Io=lt.men.map(o=>o.id?new Dr(o.id,o.team?n:Math.min(1,n+.16)):null),$m=new Dr(0,.72),Mh(lt.men.map(o=>o.id?[o.kind,o.team]:[o.kind,0,rt.pala])),$r=lt.men.map(()=>0),lt.sk=n,Do("vs"),jr=0;let a=(o,l)=>gt(o).replaceChildren(...l.map(c=>{let h=Te("div");return h.append(Zf(c),Te("span","",wt.names[c])),h}));a("vA",r.slice(0,t)),a("vB",s),gt("vR").textContent=i?`${wt.cups[rt.cup]}. ${wt.round[rt.round]}`:`${wt.place[e]}. ${wt.lev[rt.lev]}`,fh=0,Jr=0,bs=[],Me=null,Ms=null,ph=9,Pe=zf=null,fi=null,Gi=null,fn=0,Gf="",uM(),ys("play",{playa:0,selva:-3,nieve:2,feria:-5}[e]),ge.court.near(.3),gt("say").className="",gt("tip").hidden=!0})}function uM(){let i=[0,1].map(t=>{let e=Te("div");e.style.setProperty("--c",Qe[t]);for(let n of lt.men.filter(s=>s.team===t)){let s=Te("span","en");s.append(Zf(n.kind)),s.id="en"+n.id,e.append(s)}return e.append(Te("b","","0"),Te("u","","0"),Te("span","sv")),e});gt("sc").replaceChildren(...i),gt("bP").querySelector("b").textContent=wt.power,Lo.k=""}function Lo(){let i=lt.men[lt.serverId].team,t=[lt.games,lt.pts,i,lt.phase==="serve"].join();t!==Lo.k&&(Lo.k=t,[0,1].forEach(e=>{let n=gt("sc").children[e];n.querySelector("b").textContent=lt.games[e],n.querySelector("u").textContent=lt.label(e),n.querySelector(".sv").className=i===e?"sv s":"sv"}));for(let e of lt.men){let n=gt("en"+e.id),s=Math.round(e.energy);n.v!==s&&(n.v=s,n.style.setProperty("--e",s),n.classList.toggle("full",s>=100),e.id||(gt("bP").style.setProperty("--e",s),gt("bP").classList.toggle("full",s>=100)))}}function oh(i,t="",e=1.2,n="#fff"){let s=gt("say");gt("sB").textContent=i,gt("sS").textContent=t,gt("sS").hidden=!t,s.style.setProperty("--c",n),s.className="",s.offsetWidth,s.className="on",dh=e}var lh=new D;function Df(i,t,e){if(lh.set(...t).project(ge.cam),lh.z>1)return;let n=Te("span","fly",i),s=on((lh.x*.5+.5)*ge.W,80,ge.W-80),r=(.5-lh.y*.5)*ge.H;n.style.color=e,n.style.transform=`translate(calc(${s}px - 50%),${r}px)`,gt("flys").append(n),setTimeout(()=>n.remove(),1e3)}function qf(i){let t=gt("cut");t.className="",t.offsetWidth,t.style.setProperty("--c",Qe[i.team]),t.querySelector(".face").style.setProperty("--x",xh(i.kind)),t.querySelector("span").textContent=`\xA1${wt.pow[i.kind][0]}!`.replace("\xA1",rt.lang==="es"?"\xA1":""),t.className=i.id?"on min":"on",clearTimeout(qf.t),qf.t=setTimeout(()=>{t.className=""},i.id?1250:950)}function Qm(){let i=lt.games[0]>lt.games[1],t=yh==="cup",e=t&&i&&rt.round===2,n="";rt.games++;let s=rt.cup;if(t&&i&&(e?(n=wt.champ(wt.cups[rt.cup]),rt.cup===rt.open&&(n+=" "+wt.unlock(wt.names[Ss[rt.cup]]),rt.open++),rt.round=0,rt.cup<3&&rt.cup++):(rt.round++,n=`${wt.cups[s]}. ${wt.round[rt.round]}`)),i){rt.wins++;let c=Ys.find(h=>h.wins===rt.wins);c&&(n+=(n?". ":"")+wt.newP(wt.palas[c.id]),rt.pala=c.id)}Vi(),Gi={win:i,last:e,t:0},Do("end"),gt("eT").textContent=i?wt.win:wt.lose,gt("eT").style.color=i?"#ffd02e":"#fff",gt("eS").textContent=`${lt.games[0]} \u2013 ${lt.games[1]}`,gt("eI").textContent=n,gt("eI").hidden=!n;let r=gt("eB");r.replaceChildren();let a=Te("tr");wt.cols.forEach(c=>a.append(Te("th","",c))),r.append(a);for(let c of lt.men){let h=Te("tr"),d=Te("td");h.style.setProperty("--c",Qe[c.team]),d.append(Zf(c.kind),Te("span","",c.id?wt.names[c.kind]:wt.you)),h.append(d,...[c.stats.win,c.stats.smash,c.stats.pow].map(u=>Te("td","",u))),r.append(h)}gt("eL").textContent=`${wt.best}: ${lt.longest}`;{let c=Ys.find(d=>d.wins>rt.wins),h=c?Math.max(0,...Ys.filter(d=>(d.wins||0)<=rt.wins).map(d=>d.wins||0)):0;gt("eP").hidden=!c,c&&(gt("eP").querySelector("img").src=_f(c.id),gt("eP").querySelector("span").textContent=`${wt.palas[c.id]}: ${wt.lockP(c.wins-rt.wins)}`,gt("eP").querySelector("i").style.width=Math.max(6,(rt.wins-h)/(c.wins-h)*100)+"%")}gt("eM").textContent=wt.menu,gt("eG").textContent=i&&t?wt.next:wt.again,gt("eG").onclick=()=>{Kr(),e?Xf("cup"):Jf()};let o=i?0:1,l=lt.men.filter(c=>c.team===o).map(c=>c.id?[c.kind,o]:[c.kind,o,rt.pala]);Mh(l),Gt.hide(),Gt.cup.visible=e,ge.court.near(0),ys(null),So(i?[523,659,784,1047,0,784,1047]:[440,415,392,330],i?.13:.22),i&&Gt.conf.burst([0,4,3],[...Qe,"#ffffff","#22a7ff"],260,13),setTimeout(()=>{Ee==="end"&&ys("menu")},2600),fi=null,fn=i?2:.5,gt("ink").classList.remove("on"),gt("say").className="",gt("tip").hidden=!0}function fM(){for(let i of lt.events){let t=i.id>=0?lt.men[i.id]:null,e=t&&Nn[t.id],n=i.p,s=i.id===0;if(i.type==="hit"){let r=/smash|kick/.test(i.kind),a=t.team?.75:1;if(Rf(on(i.v/26,0,1),a),r?(an(.25,.25,500,"bandpass",120),fn=Math.max(fn,.8),Ro=1,Zr||(Jr=.1,Bf=.12,Ti=Math.max(Ti,.32)),Gt.stars(n,16,Qe[t.team],7),Df(wt.smash,[t.x,2.5+t.y,t.z],Qe[t.team])):Gt.stars(n,i.perfect?10:4,Qe[t.team],4),i.kind==="dive"&&Gt.puff([t.x,0,t.z],9,{v:3}),i.perfect&&s&&!r&&(Df(wt.perfect,[t.x,2.5,t.z],"#ffd02e"),Ce(1320,.12,"triangle",.12),Ce(1760,.18,"triangle",.1,0,.06)),i.pow&&(e.fl=1,Gt.shock.fire(n,Gr[i.pow],!1),an(.4,.3,300,"lowpass",80)),t.team===0&&t.id&&(rt.tips.m=1),s&&(i.kind==="serve"?rt.tips.serve=1:rt.tips.hit=(rt.tips.hit|0)+1),lt.rally>=5){let o=gt("cnt");o.textContent=lt.rally,o.style.color=lt.rally>=16?"#ff6a9c":lt.rally>=10?"#ffd02e":"#fff",o.className="",o.offsetWidth,o.className="on",Ce(440*2**(Math.min(lt.rally,24)/12),.07,"sine",.045)}if((lt.rally===12||lt.rally===20)&&(fn=Math.max(fn,1.1)),s&&(mh=0,navigator.vibrate&&Js))try{navigator.vibrate(r?30:i.perfect?18:8)}catch{}}else if(i.type==="power")qf(t),$r[t.id]=.8,Zr||(Jr=s?.85:.22,Bf=s?.05:.25),s&&(rt.tips.pow=1),fn=Math.max(fn,1),Ce(180,.5,"sawtooth",.09,880),Ce(270,.5,"square",.04,1320),Gt.shock.fire([t.x,1,t.z],Gr[t.kind],!1),t.kind==="elefante"&&(an(2.6,.4,500,"bandpass",900),Ce(330,.5,"sawtooth",.1,620,.2)),t.kind==="pinguino"&&[1568,2093,2637].forEach((r,a)=>Ce(r,.4,"sine",.07,0,.2+a*.07)),t.kind==="pulpo"&&(an(.4,.4,260,"lowpass",90,.2),t.team&&(gt("ink").classList.add("on"),setTimeout(()=>gt("ink").classList.remove("on"),1500)));else if(i.type==="starOn")[1175,1568,1976].forEach((r,a)=>Ce(r,.16,"sine",.06,0,a*.06)),rt.tips.star||(Hf=4);else if(i.type==="star")Gt.stars(n,26,"#ffd21f",8),So([1047,1319,1568,2093],.06,"triangle",.15),Df(wt.star,[n[0],n[1]+.4,0],Qe[i.team]),fn=Math.max(fn,.9),s&&(rt.tips.star=1);else if(i.type==="ready")s&&(So([784,988,1319],.07),e.fl=.55);else if(i.type==="tongue")Gt.tongue([t.x,t.y+1.6,t.z-.35*Yf(t.team)],n),Ce(300,.2,"sine",.25,1500),an(.12,.2,1400);else if(i.type==="quake")Ti=Math.max(Ti,1),Gt.shock.fire([n[0],.1,n[2]],"#ff6a1f",!1),Gt.puff(n,26,{v:6,up:3,s:.7,a:.8}),Gt.stars(n,14,"#ff6a1f",7),Ce(70,.7,"sine",.7,28),an(.7,.5,160,"lowpass",50),fn=1.3;else if(i.type==="jump")an(.12,.07,700,"bandpass",1500);else if(i.type==="land")Gt.puff([t.x,0,t.z],6,{v:2});else if(i.type==="dive")an(.25,.14,500,"bandpass",220),Gt.puff([t.x,0,t.z],6);else if(i.type==="bounce"){let r=on(i.v/9,.15,1);Ce(190,.09,"sine",.3*r,80),an(.035,.13*r,850),Gt.puff(n,4,{v:1.2,s:.28}),lt.ball.big&&(Ti=Math.max(Ti,.35),Ce(80,.3,"sine",.5,40),Gt.puff(n,12,{v:4,s:.6}))}else if(i.type==="wall")qm(on(i.v/16,.2,1)),ge.court.glassHit(n),Gt.stars(n,4,"#ffffff",2.5);else if(i.type==="net")an(.16,.2,380),Gt.puff(n,4,{v:1});else if(i.type==="cord")Ce(240,.14,"triangle",.2,160),an(.08,.15,700);else if(i.type==="over")an(.5,.15,900,"bandpass",300);else if(i.type==="point"){gt("cnt").className="";let r=i.team===0,a=Qe[i.team],o=i.end?wt.match:i.game?wt.game:i.why==="double"&&r&&i.by===0?wt.yours:wt.why[i.why];oh(o,i.rally>=12?wt.long(i.rally):"",1.7,a),fn=Math.max(fn,r?1.6:.8,i.rally/12),ge.court.led(r?"\xA1PALAZO!":"PALAZOO",a,[r?"#1a1b4b":"#ffffff"]),So(r?i.game?[523,659,784,1047]:[659,784,1047]:[392,330],.09,"triangle",.14),r&&Gt.conf.burst([0,3.4,-1],[...Qe,"#ffffff"],i.game?160:60,9);let l=lt.men[lt.lastId];l&&l.team===i.team&&(i.why==="over"||i.why==="back"||/smash|kick|super|dive/.test((l.swing||{}).kind)||i.rally>=14)&&(ph>=2||i.end)&&!Zr&&bs.length>60?(Ms={at:bs.length-1,team:i.team,id:l.id,hit:Math.round((lt.t-lt.hitAt)*60),wait:.75},ph=0):ph++}else if(i.type==="setup"){bs=[],ge.court.led("PALAZOO"),Pe=null;let r=lt.men[lt.serverId],a=`${wt.serve}: ${r.id?wt.names[r.kind]:wt.you}`;lt.golden?oh(wt.golden,a,1.4,"#ffd02e"):lt.pts[0]+lt.pts[1]?oh(`${lt.label(0)} \u2013 ${lt.label(1)}`,a,1):oh(`${wt.game} ${lt.games[0]} \u2013 ${lt.games[1]}`,a,1.2)}else i.type==="end"&&Qm()}lt.events.length=0}function dM(i,t){let e=lt.men[0];if(lt.path!==zf&&(zf=lt.path,Pe=null),lt.phase==="play"&&lt.last===1&&lt.path){let l=lt.t-lt.hitAt-lt.pathT;if(l>.1&&(!Pe||l>Pe.t+.05||!Pe.mine&&l>(Pe.next||0))){let c=lt.men.find(h=>h.team===0&&h.id);Pe=$m.choose(lt,e,c)||{mine:!1,t:l+.2,next:l+.15}}}else Pe=null;if(i.ax=i.mx,i.az=i.mz,lt.size===1&&lt.sk<.7&&lt.phase==="play"&&lt.last===0&&!i.mx&&!i.mz){let l=-e.x,c=7.4-e.z,h=Math.hypot(l,c);return h>.5&&(i.mx=l/h*.75,i.mz=c/h*.75),i}if(!Pe||!Pe.mine||e.stun>0)return i;let n=Pe.x-e.x,s=Pe.z-e.z,r=Math.hypot(n,s),a=Math.hypot(i.mx,i.mz),o=lt.sk<.4?.62:lt.sk<.7?.45:.3;if(a>.3&&r>.15)(n*i.mx+s*i.mz)/r/a>.35&&(i.mx+=(n/r*a-i.mx)*o,i.mz+=(s/r*a-i.mz)*o);else if(a<=.3&&r>.12&&r<(lt.sk<.4?3:1.4)){let l=Math.min(1,r/.5)*(lt.sk<.4?.85:.6);i.mx=n/r*l,i.mz=s/r*l}if(e.want&&r<1.3&&r>.1){let l=Math.min(1,r/.4);i.mx=n/r*l,i.mz=s/r*l}return i}function pM(i){let t=lt.men[0],e=lt.phase==="play"&&!i,n=Gt.u,s=e&&Pe&&Pe.mine,r=lt.t-lt.hitAt-lt.pathT;n.a.value+=((s?1:0)-n.a.value)*.3,Gt.spot.visible=n.a.value>.02,s&&(Gt.spot.position.x=Pe.x,Gt.spot.position.z=Pe.z,n.k.value=on((Pe.t-r)/1.1,0,1),n.st.value=Pe.smash?1:0,n.c.value.set(Pe.smash?"#ff3b7d":"#ffd02e"));let a=e&&lt.path&&lt.path.land&&lt.bounces===0&&!lt.ball.hid&&lt.path.land.t>r;Gt.land.visible=!!a,a&&(Gt.land.position.x=lt.path.land.p[0],Gt.land.position.z=lt.path.land.p[2],Gt.lu.a.value=.85,Gt.lu.c.value.set(lt.last?"#ff3b7d":"#ffffff"));let o=!i&&t.want&&(lt.phase==="play"||lt.phase==="serve"&&lt.serverId===0);if(Gt.aim.visible=!!o,o){let l=on(t.charge/.55,0,1),c=lt.phase==="serve",h=Math.sign(lt.boxX);Gt.aim.position.x=c?h*on(3+t.ax*h*2.1,.8,5.2):(t.ax||0)*6.6*.85,Gt.aim.position.z=c?-(5.6+l*1.5):t.want==="lob"?t.az<-.45?-2.3:-10.6:-(9.2+l*1.6),Gt.au.a.value=.9,Gt.au.c.value.set(l>=1?"#ffd02e":"#ffffff"),Gt.aim.scale.setScalar(.95-l*.3)}Gt.arrow.visible=!i&&lt.phase!=="end",Gt.arrow.position.set(t.x,t.y+Nn[0].top+.42+Math.sin(Tn*5)*.07,t.z)}function mM(i){let t=lt.men[0],e=rt.tips,n="";lt.phase==="serve"&&lt.serverId===0&&!e.serve&&lt.phaseT>.4?n="serve":lt.phase==="play"&&Pe&&Pe.mine&&(e.hit|0)<6?n=Math.hypot(Pe.x-t.x,Pe.z-t.z)>1.2?"move":"hit":lt.phase==="play"&&t.energy>=100&&!e.pow?n="pow":lt.star&&Hf>0?(Hf-=i,n="star"):lt.phase==="play"&&(e.hit|0)>=6&&(e.hit|0)<10&&Pe&&Pe.mine&&(n="aim"),If-=i,n!==Gf&&(n||If<0)&&(Gf=n,If=.9,gt("tip").hidden=!n,n&&(gt("tip").textContent=wt.tip[n][Js?0:1]))}var Zm=()=>({q:{p:lt.ball.p.slice(),v:lt.ball.v.slice(),big:lt.ball.big,hid:lt.ball.hid,pow:lt.ball.pow,team:lt.ball.team,held:lt.ball.held,out:lt.ball.out},m:lt.men.map((i,t)=>({x:i.x,y:i.y,z:i.z,vx:i.vx,vz:i.vz,want:i.want,ch:i.charge,hitT:i.hitT,swing:i.swing,dive:i.dive,stun:i.stun,mood:lt.phase==="point"?i.mood:0,sup:i.sup,fast:i.fast,cast:$r[t]})),fx:lt.fx.length?lt.fx.map(i=>({...i})):[],star:lt.star&&{...lt.star}}),gM=(i,t,e)=>{let n=(r,a)=>r+(a-r)*e,s=Math.hypot(i.q.p[0]-t.q.p[0],i.q.p[2]-t.q.p[2])<2;return{...i,q:{...i.q,p:s?i.q.p.map((r,a)=>n(r,t.q.p[a])):i.q.p},m:i.m.map((r,a)=>{let o=t.m[a];return{...r,x:n(r.x,o.x),y:n(r.y,o.y),z:n(r.z,o.z),hitT:o.hitT>r.hitT?n(r.hitT,o.hitT):r.hitT}})}};function xM(){let i=Ms;Ms=null;let t=bs.slice(),e=Math.max(0,i.at-i.hit);Me={fr:t,t:Math.max(0,e-62),hit:e,end:Math.min(t.length-1,i.at+34),id:i.id,team:i.team,ang:Math.random()<.5?1:-1},gt("hud").classList.add("re"),gt("rep").hidden=gt("skip").hidden=!1,gt("say").className="",Gt.trail.clear(),ys(null),an(.4,.2,1200,"bandpass",300),fi=null}function jm(){Me&&(Me=null,gt("hud").classList.remove("re"),gt("rep").hidden=gt("skip").hidden=!0,Gt.trail.clear(),fi=null,ys("play",{playa:0,selva:-3,nieve:2,feria:-5}[ge.court.name]))}var wo=new D,Eo=new D,Ei={p:new D,t:new D,f:40};function _M(i,t){let{cam:e,W:n,H:s}=ge,r=n/s,a=on((1.2-r)/.7,0,1),o=40,l=0,c=0,h=5,d=(f,_,m,g)=>{let y={x:0,y:0,w:n,h:s};if(Ee==="pick"){let M=gt("card").getBoundingClientRect();y=M.width<n-4?{x:0,y:0,w:n-M.width,h:s}:{x:0,y:0,w:n,h:s-M.height}}if(Ee==="home"&&(y=r>1?{x:n*.4,y:0,w:n*.6,h:s}:{x:0,y:s*.2,w:n,h:s*.47}),Ee==="end"){let M=gt("eC").getBoundingClientRect();y=r>1?{x:0,y:s*.1,w:M.left,h:s*.9}:{x:0,y:s*.08,w:n,h:M.top-s*.08}}o=30;let w=Math.tan(o*Math.PI/360),v=Math.max(_/(2*w)*(s/y.h),m/(2*w)*(s/y.w));l=n/2-(y.x+y.w/2),c=s/2-(y.y+y.h/2);let T=Math.sin(Tn*.25)*.16;wo.set(Math.sin(T)*v,g+v*.07,f+Math.cos(T)*v),Eo.set(0,g,f)};if(Ee==="home")d(3.5,3.7,6.5,1.25);else if(Ee==="pick")d(3.5,3,2.7,1.24);else if(Ee==="end")d(3.5,3.7,Gi.last?5.2:4,1.25);else if(Ee==="vs"){let f=Math.min(1,jr/2.6),_=f*f*(3-2*f);wo.set(Math.sin(1.1-_*1.1)*15,5+_*5,Math.cos(1.1-_*1.1)*21),Eo.set(0,1,0),o=42,h=60}else if(Me){let f=t.m[Me.id],_=t.q.p,m=Me.ang,g=Yf(Me.team);wo.set(on(f.x+m*4.6,-5.9,5.9),1.5+on(_[1]*.16,0,1.2),f.z+g*(Math.abs(f.z)>9?-3.4:3.6));let y=on(1-Math.hypot(_[0]-f.x,_[2]-f.z)/9,.15,.5);Eo.set(f.x*(1-y)+_[0]*y,1.1+f.y*.45+on(_[1]-1,0,4)*.3,f.z*(1-y)+_[2]*y),o=54+a*16,h=fi?3.5:99}else{let f=t.m[0],_=t.q.p,m=on(f.x*.3+_[0]*.1,-2.6,2.6)*(1+a*.7);Ro=Math.max(0,Ro-i*2.2);let g=on(Math.max(f.z,t.m.length>2?t.m[1].z-.6:0)+10.6,17.2,21.8),y=on((_[1]-3.2)*.16,0,.7);o=40+a*13-Ro*1.8,cM+=i,wo.set(m,6.7+(g-17.2)*.2+a*8.7,g+a*3.2+a*(21.8-g)*.7),Eo.set(m*.82,.35-a*.5+y*(1-a),g-23.2+a*1.6),c=-s*.012+a*s*(.11+on((740-s)/100,0,1)*.012),h=6}fi||(fi=1,h=1e4);let u=1-Math.exp(-h*i);Ei.p.lerp(wo,u),Ei.t.lerp(Eo,u),Ei.f+=(o-Ei.f)*u,Ti=Math.max(0,Ti-i*2.4);let p=Zr?0:Ti*Ti*.3;e.position.set(Ei.p.x+Math.sin(Tn*61)*p,Ei.p.y+Math.sin(Tn*73)*p,Ei.p.z),e.up.set(0,1,0),e.lookAt(Ei.t),Math.abs(e.fov-Ei.f)>.01&&(e.fov=Ei.f),e.setViewOffset(n,s,l,c,n,s)}var Nf={x:0,y:0,z:3.5,vx:0,vz:0,yaw:0,want:"",hitT:9,swing:null,dive:0,stun:0,mood:0,cast:0,ball:null,phase:"idle",scale:1.34};function vM(i,t){let e=i.q.p,n=lt.phase==="point";Nn.forEach((s,r)=>{let a=i.m[r],o=s.team?0:Math.PI,l=a.mood&&n&&!Me&&lt.phaseT<1.75,c=o,h=(e[2]-a.z)*(s.team?1:-1),d=(e[0]-a.x)*(s.team?1:-1);i.q.held||(c+=on(Math.atan2(d,Math.max(.8,h)),-.75,.75)*.7),l&&s.team===0&&(c=Math.PI*2),a.dive>0&&(c=Math.atan2(a.vx,a.vz));let u=Math.atan2(Math.sin(c-s.yaw),Math.cos(c-s.yaw));s.yaw+=u*Math.min(1,t*10);let p=a.swing;p&&(p.fh=p.side*Yf(s.team)>0);let f=i.fx.some(m=>m.type==="wind"&&m.team!==s.team)&&s.kind==="elefante"?1:0;s.draw(t,{...a,mood:l||Me?a.mood:0,yaw:s.yaw,ball:e,phase:lt.phase==="serve"?"ready":"play",wind:f});let _=Math.hypot(a.vx,a.vz);s.dust-=_*t,s.dust<0&&_>4&&a.y<.05&&(s.dust=1.5,Gt.puff([a.x,0,a.z],1,{v:.6,s:.34,a:.4}))})}var gh=performance.now(),ch=0,Uf=0,hh=0,t0=!1,e0=!1;function $f(i){t0||requestAnimationFrame($f);let t=Math.min(.05,(i-gh)/1e3||0),e=(i-gh)/1e3;if(gh=i,Kf(t),!Of&&!document.hidden&&!Wi&&e<.4&&(ch+=e,Uf++,ch>2.5)){let n=ch/Uf*1e3;ch=Uf=0,hh=n>25?hh+1:0,hh>=2&&rt.q<Tf.length-1&&(hh=0,rt.q++,ge.q=rt.q,Vi(),ge.size())}}function Kf(i){Tn+=i;let t=null,e=Wi?0:i;if(Ee==="vs"&&(jr+=i,jr>2.7&&(Do("play"),fi=1,Co(),Lo())),(Ee==="play"||Ee==="vs")&&lt){if(Ee==="play"&&!Wi){if(Me){Me.t+=i*60*(Math.abs(Me.t-Me.hit)<16?.3:.8),e=i*.5;let s=Math.floor(Me.t);s>=Me.end?jm():(!Me.did&&s>=Me.hit&&(Me.did=1,Rf(.9,.8),Gt.stars(Me.fr[s].q.p,14,Qe[Me.team],6)),t=gM(Me.fr[s],Me.fr[s+1]||Me.fr[s],Me.t-s))}if(!Me){let s=i;Jr>0&&(Jr-=i,s*=Bf),e=s,fh+=s;let r=1/120,a=Gm();a.start&&Po(!0);let o=!1;for(dM(a,s);fh>=r&&Ee==="play";){fh-=r,Ym++,o=!0;for(let l=0;l<$r.length;l++)$r[l]=Math.max(0,$r[l]-r);lt.step(r,lt.men.map((l,c)=>Io[c]?Io[c].think(lt,r):a)),Ym%2===0&&(lt.phase==="play"||lt.phase==="point")&&(bs.push(Zm()),bs.length>420&&(bs.shift(),Ms&&Ms.at--)),lt.events.length&&fM()}{let l=lt.men[0];l.want&&l.charge>.55&&!mh&&(mh=1,Ce(1175,.09,"sine",.07,1568)),l.want||(mh=0)}Ee==="play"&&(Lo(),mM(s),Ms&&(Ms.wait-=i)<0&&xM())}}Ee!=="end"&&(t||(t=Zm()),vM(t,e),Gt.drawBall(t.q,e,{cam:ge.cam.position,mine:t.q.team===0,over:lt.phase==="point"}),Gt.drawStar(t.star,e),Gt.field(t.fx,t.m.map((s,r)=>({...s,kind:lt.men[r].kind})),e),pM(!!Me||Ee==="vs"))}if(dh>0&&(dh-=i,dh<=0&&(gt("say").className="")),Ee==="home"){let s=Nn.length;Nn.forEach((r,a)=>{let o=(a-(s-1)/2)*1.55,l=Tn+a*1.7,c=l%7;r.draw(i,{...Nf,x:o,z:3.5-Math.abs(a-1.5)*.5,yaw:-o*.1,mood:c<1.1?1:0,gaze:[Math.sin(l*.7)*.35,Math.sin(l*.5)*.12-.05],pose:c<1.1?"":c>4&&c<4.6?"fh0":c>=4.6&&c<4.9?"fh2":"show"})})}else if(Ee==="pick"&&Nn[0]){let s=Nn[0];s.joy=Math.max(0,(s.joy||0)-i),s.draw(i,{...Nf,yaw:Math.sin(Tn*.6)*.55,mood:s.joy>0?1:0,gaze:[Math.sin(Tn*.9)*-.3,-.05],pose:s.joy>0?"":Tn%9<3.4?"show":Tn%9<4?"fh0":"show"})}else if(Ee==="end"){Gi.t+=i;let s=Nn.length;Nn.forEach((r,a)=>{let o=s>1?(a?1:-1)*(Gi.last?1.55:.95):Gi.last?-1.2:0;r.draw(i,{...Nf,x:o,yaw:0,mood:1})}),Gi.last&&(Gt.cup.position.set(s>1?0:1,.35+Math.sin(Tn*2)*.06,3.6),Gt.cup.rotation.y=Tn*1.1,Gt.cup.scale.setScalar(1.15),Math.random()<i*26&&Gt.glow.add([Gt.cup.position.x+(Math.random()-.5)*1.4,.4+Math.random()*1.8,3.9],[0,.4,0],.6,.3,[1.5,1.4,1],[1.6,1,.2])),Gi.win&&Math.random()<i*1.6&&Gt.conf.burst([(Math.random()-.5)*8,5,1],[...Qe,"#ffffff","#22a7ff"],30,7)}if(Wi){ge.render(0);return}_M(i,t),fn=Math.max(0,fn-i*.7),fn>.15&&ge.court.cheer(Math.min(1,fn*.75)),Xm(Ee==="play"||Ee==="end"?.15+Math.min(1,fn*.6):.06,0),ge.court.tick(i,Tn),Gt.tick(Me?i*.5:Ee==="play"?e:i),Pf=Math.max(0,Pf-i*3);let n=ge.fin.uniforms;n.fl.value=Pf*.5,n.sp.value=Zr?0:Jr>.15?.4:Ro*.35,e0||ge.render(i)}function Po(i){Ee!=="play"||Wi===i||(Wi=i,gt("dPause").hidden=!i,vo(),Cf(i?.25:1),i?gt("dC").focus():document.activeElement&&document.activeElement.blur())}function yM(){return gt("dHow").hidden?Ee==="play"?(Po(!Wi),!0):Ee==="pick"?(To(),!0):!1:(gt("dHow").hidden=!0,!0)}(async()=>{Co(),gt("ld").textContent=wt.load;let i=gt("bar").firstChild,t=n=>{i.style.width=n+"%"},e=()=>new Promise(n=>setTimeout(n,16));gt("logo").replaceChildren(...[..."PALAZOO"].map((n,s)=>{let r=Te("b","",n);return r.style.transform=`rotate(${[-7,4,-3,5,-4,6,-5][s]}deg) translateY(${[2,-3,2,-2,3,-4,1][s]}%)`,r.style.color=["#ffd02e","#fff","#ff6a9c","#fff","#ffd02e","#5fd0ff","#7df0b4"][s],r})),document.body.classList.toggle("touch",Js);try{await Promise.race([Promise.all([Cm("animales.json"),document.fonts?Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load("800 16px Nunito")]).catch(()=>{}):0]),new Promise(s=>setTimeout(s,2e4))]),t(45),await e(),ge=new th(gt("c"),rt.q),Gt=new sh(ge),ge.size(),ah.mute=rt.mute,t(60),await e(),Km(_h[Math.min(rt.cup,3)]),t(80),await e(),Hm(gt("c"),{live:()=>Ee==="play"&&!Wi,any:()=>(Mo(),Me?(jm(),!0):!1),esc:yM}),To(),t(100),addEventListener("resize",()=>{ge.size(),fi=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&Po(!0),Wm(document.hidden)});let n=(s,r)=>{gt(s).onclick=()=>{Kr(),r()}};n("hCup",()=>Xf("cup")),n("hQuick",()=>Xf("quick")),n("pBack",To),n("pGo",()=>{Hi(Ao||rt.who)&&Jf()}),n("hHow",()=>{gt("dHow").hidden=!1,gt("oC").focus()}),n("oC",()=>{gt("dHow").hidden=!0});for(let s of["hSnd","dS"])n(s,()=>{rt.mute=!rt.mute,Vm(rt.mute),Vi(),Co()});n("hLang",()=>{let s=Object.keys(bo);rt.lang=s[(s.indexOf(rt.lang)+1)%s.length],Vi(),Co()}),n("bPause",()=>Po(!0)),n("dC",()=>Po(!1)),n("dQ",()=>{gt("dPause").hidden=!0,Cf(1),Wf(To)}),n("eM",()=>Wf(To)),n("mate",()=>{let s=Ff.filter(r=>Hi(r)&&r!==rt.who);rt.mate=s[(s.indexOf(rt.mate)+1)%s.length],Vi(),Qr()}),gt("vs").onclick=()=>{jr=Math.max(jr,2.6)},gt("hud").addEventListener("pointerdown",()=>Mo()),addEventListener("pointerdown",Mo,{once:!0}),Kf(.016),await e(),gt("load").hidden=!0,requestAnimationFrame($f)}catch(n){gt("ld").textContent=rt.lang==="es"?"Este navegador no puede mostrar gr\xE1ficos 3D.":"This browser cannot show 3D graphics.",console.error(n)}})();window.PZ={get M(){return lt},get mode(){return Ee},get replay(){return Me},get plan(){return Pe},get stage(){return ge},get views(){return Nn},tin:Vr,save:rt,step:Kf,start:Jf,finish:Qm,get bots(){return Io},auto(i){Io[0]=new Dr(0,i)},get mg(){return Gt},hold(i){t0=i,i||(gh=performance.now(),requestAnimationFrame($f))},set nodraw(i){e0=i}};})();
