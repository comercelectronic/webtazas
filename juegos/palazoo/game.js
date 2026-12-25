(()=>{var z1=Object.defineProperty;var k1=(i,t)=>{for(var e in t)z1(i,e,{get:t[e],enumerable:!0})};var Wm=0,ed=1,Xm=2;var Hr=1,qm=2,qa=3,ir=0,En=1,Ue=2,Rs=0,Cs=1,xi=2,nd=3,id=4,$m=5;var Gr=100,Ym=101,Zm=102,Jm=103,Km=104,jm=200,Qm=201,t0=202,e0=203,sd=204,rd=205,n0=206,i0=207,s0=208,r0=209,a0=210,o0=211,l0=212,c0=213,h0=214,Xc=0,qc=1,$c=2,Ca=3,Yc=4,Zc=5,Jc=6,Kc=7,Eh=0,u0=1,f0=2,Ei=0,ad=1,od=2,ld=3,cd=4,hd=5,ud=6,fd=7,Gf="attached",d0="detached",dd=300,Ps=301,sr=302,vl=303,yl=304,Xs=1e3,ts=1001,jc=1002,on=1003,Th=1004;var pd=1005;var jn=1006,p0=1007;var Vr=1008;var ii=1009,md=1010,gd=1011,$a=1012,Ah=1013,Wi=1014,Xn=1015,Tn=1016,Rh=1017,Ch=1018,Wr=1020,xd=35902,vd=35899,yd=1021,_d=1022,Ti=1023,es=1026,is=1027,Ph=1028,Ih=1029,rr=1030,Lh=1031;var Dh=1033,_l=33776,Ml=33777,bl=33778,Sl=33779,Nh=35840,Uh=35841,Fh=35842,Oh=35843,Bh=36196,zh=37492,kh=37496,Hh=37488,Gh=37489,wl=37490,Vh=37491,Wh=37808,Xh=37809,qh=37810,$h=37811,Yh=37812,Zh=37813,Jh=37814,Kh=37815,jh=37816,Qh=37817,tu=37818,eu=37819,nu=37820,iu=37821,su=36492,ru=36494,au=36495,ou=36283,lu=36284,El=36285,cu=36286;var Vo=2300,Qc=2301,Vc=2302,Vf=2303,Wf=2400,Xf=2401,qf=2402;var m0=3200;var Tl=0,g0=1,Is="",tn="srgb",Ur="srgb-linear",Wo="linear",Oe="srgb";var Wc=7680;var x0=519,v0=512,y0=513,_0=514,Md=515,M0=516,b0=517,bd=518,Sd=519,wd=35044;var Ed="300 es",bi=2e3,Pa=2001;function H1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var G1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(G1.Float16Array=Float16Array);function V1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S0(){let i=Xo("canvas");return i.style.display="block",i}var Qp={},Ia=null;function qo(...i){let t="THREE."+i.shift();Ia?Ia("log",t,...i):console.log(t,...i)}function w0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=w0(i);let t="THREE."+i.shift();if(Ia)Ia("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=w0(i);let t="THREE."+i.shift();if(Ia)Ia("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){let t=i.join(" ");t in Qp||(Qp[t]=!0,ee(...i))}function E0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var T0={[Xc]:Xc,[$c]:Jc,[Yc]:Yc,[Ca]:Zc,[qc]:qc,[Jc]:$c,[Kc]:Kc,[Zc]:Ca},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tm=1234567,zo=Math.PI/180,La=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function W1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function X1(i,t,e){return i!==t?(e-i)/(t-i):0}function ko(i,t,e){return(1-e)*i+e*t}function q1(i,t,e,n){return ko(i,t,1-Math.exp(-e*n))}function $1(i,t=1){return t-Math.abs(Td(i,t*2)-t)}function Y1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Z1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function J1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function K1(i,t){return i+Math.random()*(t-i)}function j1(i){return i*(.5-Math.random())}function Q1(i){i!==void 0&&(tm=i);let t=tm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tx(i){return i*zo}function ex(i){return i*La}function nx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ix(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sx(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),u=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*p,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*u,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*u,o*c);break;case"ZYZ":i.set(l*u,l*d,o*h,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rl={DEG2RAD:zo,RAD2DEG:La,generateUUID:ss,clamp:me,euclideanModulo:Td,mapLinear:W1,inverseLerp:X1,lerp:ko,damp:q1,pingpong:$1,smoothstep:Y1,smootherstep:Z1,randInt:J1,randFloat:K1,randFloatSpread:j1,seededRandom:Q1,degToRad:tx,radToDeg:ex,isPowerOfTwo:nx,ceilPowerOfTwo:ix,floorPowerOfTwo:Al,setQuaternionFromProperEuler:sx,normalize:Rd,denormalize:Ad},Nd=class Nd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nd.prototype.isVector2=!0;var gt=Nd,Bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],d=r[a+1],u=r[a+2],v=r[a+3];if(p!==v||l!==f||c!==d||h!==u){let m=l*f+c*d+h*u+p*v;m<0&&(f=-f,d=-d,u=-u,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+u*o,p=p*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+u*o,p=p*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],d=r[a+2],u=r[a+3];return t[e]=o*u+h*p+l*d-c*f,t[e+1]=l*u+h*f+c*p-o*d,t[e+2]=c*u+h*d+o*f-l*p,t[e+3]=h*u-o*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),f=l(n/2),d=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*d*u,this._y=c*d*p-f*h*u,this._z=c*h*u+f*d*p,this._w=c*h*p-f*d*u;break;case"YXZ":this._x=f*h*p+c*d*u,this._y=c*d*p-f*h*u,this._z=c*h*u-f*d*p,this._w=c*h*p+f*d*u;break;case"ZXY":this._x=f*h*p-c*d*u,this._y=c*d*p+f*h*u,this._z=c*h*u+f*d*p,this._w=c*h*p-f*d*u;break;case"ZYX":this._x=f*h*p-c*d*u,this._y=c*d*p+f*h*u,this._z=c*h*u-f*d*p,this._w=c*h*p+f*d*u;break;case"YZX":this._x=f*h*p+c*d*u,this._y=c*d*p+f*h*u,this._z=c*h*u-f*d*p,this._w=c*h*p-f*d*u;break;case"XZY":this._x=f*h*p-c*d*u,this._y=c*d*p-f*h*u,this._z=c*h*u+f*d*p,this._w=c*h*p+f*d*u;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=n+o+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ud=class Ud{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(em.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(em.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pf.copy(this).projectOnVector(t),this.sub(pf)}reflect(t){return this.sub(pf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ud.prototype.isVector3=!0;var U=Ud,pf=new U,em=new Bn,Fd=class Fd{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],d=n[5],u=n[8],v=s[0],m=s[3],g=s[6],_=s[1],b=s[4],M=s[7],E=s[2],y=s[5],x=s[8];return r[0]=a*v+o*_+l*E,r[3]=a*m+o*b+l*y,r[6]=a*g+o*M+l*x,r[1]=c*v+h*_+p*E,r[4]=c*m+h*b+p*y,r[7]=c*g+h*M+p*x,r[2]=f*v+d*_+u*E,r[5]=f*m+d*b+u*y,r[8]=f*g+d*M+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,f=o*l-h*r,d=c*r-a*l,u=e*p+n*f+s*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/u;return t[0]=p*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mf.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mf.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fd.prototype.isMatrix3=!0;var he=Fd,mf=new he,nm=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rx(){let i={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=Ra(s.r),s.g=Ra(s.g),s.b=Ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ur]:{primaries:t,whitePoint:n,transfer:Wo,toXYZ:nm,fromXYZ:im,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:nm,fromXYZ:im,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Ee=rx();function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ha,th=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ha===void 0&&(ha=Xo("canvas")),ha.width=t.width,ha.height=t.height;let s=ha.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ha}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ax=0,Da=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gf(s[a].image)):r.push(gf(s[a]))}else r=gf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var ox=0,xf=new U,Qn=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ts,s=ts,r=jn,a=Vr,o=Ti,l=ii,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=ss(),this.name="",this.source=new Da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=dd;Qn.DEFAULT_ANISOTROPY=1;var Od=class Od{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],d=l[5],u=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(u+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,E=(g+1)/2,y=(h+f)/4,x=(p+v)/4,S=(u+m)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-u)*(m-u)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-u)/_,this.y=(p-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Od.prototype.isVector4=!0;var Me=Od,eh=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Da(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$o=class extends Qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends Qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wh=class wh{constructor(t,e,n,s,r,a,o,l,c,h,p,f,d,u,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,f,d,u,v,m)}set(t,e,n,s,r,a,o,l,c,h,p,f,d,u,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=d,g[7]=u,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ua.setFromMatrixColumn(t,0).length(),r=1/ua.setFromMatrixColumn(t,1).length(),a=1/ua.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*p,u=o*h,v=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=d+u*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=u+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*p,u=c*h,v=c*p;e[0]=f+v*o,e[4]=u*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=d*o-u,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*p,u=c*h,v=c*p;e[0]=f-v*o,e[4]=-a*p,e[8]=u+d*o,e[1]=d+u*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*p,u=o*h,v=o*p;e[0]=l*h,e[4]=u*c-d,e[8]=f*c+v,e[1]=l*p,e[5]=v*c+f,e[9]=d*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,u=o*l,v=o*c;e[0]=l*h,e[4]=v-f*p,e[8]=u*p+d,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*p+u,e[10]=f-v*p}else if(t.order==="XZY"){let f=a*l,d=a*c,u=o*l,v=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+v,e[5]=a*h,e[9]=d*p-u,e[2]=u*p-d,e[6]=o*h,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lx,t,cx)}lookAt(t,e,n){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Hs.crossVectors(n,hi),Hs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Hs.crossVectors(n,hi)),Hs.normalize(),cc.crossVectors(hi,Hs),s[0]=Hs.x,s[4]=cc.x,s[8]=hi.x,s[1]=Hs.y,s[5]=cc.y,s[9]=hi.y,s[2]=Hs.z,s[6]=cc.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],d=n[13],u=n[2],v=n[6],m=n[10],g=n[14],_=n[3],b=n[7],M=n[11],E=n[15],y=s[0],x=s[4],S=s[8],R=s[12],A=s[1],L=s[5],H=s[9],N=s[13],W=s[2],G=s[6],nt=s[10],Y=s[14],ot=s[3],Z=s[7],X=s[11],J=s[15];return r[0]=a*y+o*A+l*W+c*ot,r[4]=a*x+o*L+l*G+c*Z,r[8]=a*S+o*H+l*nt+c*X,r[12]=a*R+o*N+l*Y+c*J,r[1]=h*y+p*A+f*W+d*ot,r[5]=h*x+p*L+f*G+d*Z,r[9]=h*S+p*H+f*nt+d*X,r[13]=h*R+p*N+f*Y+d*J,r[2]=u*y+v*A+m*W+g*ot,r[6]=u*x+v*L+m*G+g*Z,r[10]=u*S+v*H+m*nt+g*X,r[14]=u*R+v*N+m*Y+g*J,r[3]=_*y+b*A+M*W+E*ot,r[7]=_*x+b*L+M*G+E*Z,r[11]=_*S+b*H+M*nt+E*X,r[15]=_*R+b*N+M*Y+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],d=t[14],u=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,b=o*d-c*p,M=o*f-l*p,E=a*d-c*h,y=a*f-l*h,x=a*p-o*h;return e*(v*_-m*b+g*M)-n*(u*_-m*E+g*y)+s*(u*b-v*E+g*x)-r*(u*M-v*y+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],d=t[11],u=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,b=e*l-s*a,M=e*c-r*a,E=n*l-s*o,y=n*c-r*o,x=s*c-r*l,S=h*v-p*u,R=h*m-f*u,A=h*g-d*u,L=p*m-f*v,H=p*g-d*v,N=f*g-d*m,W=_*N-b*H+M*L+E*A-y*R+x*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/W;return t[0]=(o*N-l*H+c*L)*G,t[1]=(s*H-n*N-r*L)*G,t[2]=(v*x-m*y+g*E)*G,t[3]=(f*y-p*x-d*E)*G,t[4]=(l*A-a*N-c*R)*G,t[5]=(e*N-s*A+r*R)*G,t[6]=(m*M-u*x-g*b)*G,t[7]=(h*x-f*M+d*b)*G,t[8]=(a*H-o*A+c*S)*G,t[9]=(n*A-e*H-r*S)*G,t[10]=(u*y-v*M+g*_)*G,t[11]=(p*M-h*y-d*_)*G,t[12]=(o*R-a*L-l*S)*G,t[13]=(e*L-n*R+s*S)*G,t[14]=(v*b-u*E-m*_)*G,t[15]=(h*E-p*b+f*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,f=r*c,d=r*h,u=r*p,v=a*h,m=a*p,g=o*p,_=l*c,b=l*h,M=l*p,E=n.x,y=n.y,x=n.z;return s[0]=(1-(v+g))*E,s[1]=(d+M)*E,s[2]=(u-b)*E,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(f+g))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(u+b)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ua.set(s[0],s[1],s[2]).length(),o=ua.set(s[4],s[5],s[6]).length(),l=ua.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fi.copy(this);let c=1/a,h=1/o,p=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=p,Fi.elements[9]*=p,Fi.elements[10]*=p,e.setFromRotationMatrix(Fi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bi,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),u,v;if(l)u=r/(a-r),v=a*r/(a-r);else if(o===bi)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Pa)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bi,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),u,v;if(l)u=1/(a-r),v=a/(a-r);else if(o===bi)u=-2/(a-r),v=-(a+r)/(a-r);else if(o===Pa)u=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wh.prototype.isMatrix4=!0;var ae=wh,ua=new U,Fi=new ae,lx=new U(0,0,0),cx=new U(1,1,1),Hs=new U,cc=new U,hi=new U,sm=new ae,rm=new Bn,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rm.setFromEuler(this),this.setFromQuaternion(rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hx=0,am=new U,fa=new Bn,vs=new ae,hc=new U,Ao=new U,ux=new U,fx=new Bn,om=new U(1,0,0),lm=new U(0,1,0),cm=new U(0,0,1),hm={type:"added"},dx={type:"removed"},da={type:"childadded",child:null},vf={type:"childremoved",child:null},yf=!0,_f=!0,dn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ln,n=new Bn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new he}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=yf,this.matrixWorldAutoUpdate=_f,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.multiply(fa),this}rotateOnWorldAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.premultiply(fa),this}rotateX(t){return this.rotateOnAxis(om,t)}rotateY(t){return this.rotateOnAxis(lm,t)}rotateZ(t){return this.rotateOnAxis(cm,t)}translateOnAxis(t,e){return am.copy(t).applyQuaternion(this.quaternion),this.position.add(am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(om,t)}translateY(t){return this.translateOnAxis(lm,t)}translateZ(t){return this.translateOnAxis(cm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hc.copy(t):hc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(Ao,hc,this.up):vs.lookAt(hc,Ao,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),fa.setFromRotationMatrix(vs),this.quaternion.premultiply(fa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hm),da.child=t,this.dispatchEvent(da),da.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dx),vf.child=t,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hm),da.child=t,this.dispatchEvent(da),da.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,ux),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,fx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),f=a(t.skeletons),d=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_f}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_f=t}};dn.DEFAULT_UP=new U(0,1,0);var Te=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,u=.005;c.inputState.pinching&&f>d+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(px)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Mf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Td(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mf(a,r,t+1/3),this.g=Mf(a,r,t),this.b=Mf(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=A0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Ra(t.r),this.g=Ra(t.g),this.b=Ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Ee.workingToColorSpace(Wn.copy(this),t),Math.round(me(Wn.r*255,0,255))*65536+Math.round(me(Wn.g*255,0,255))*256+Math.round(me(Wn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=tn){Ee.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,s=Wn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Cr),Oi.s===0&&(Oi.h=Cr.h),Cr.s===0&&(Cr.h=Oi.h);let n=ko(Oi.h,Cr.h,e),s=ko(Oi.s,Cr.s,e),r=ko(Oi.l,Cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new bt;bt.NAMES=A0;var Zo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new U,ys=new U,bf=new U,_s=new U,pa=new U,ma=new U,um=new U,Sf=new U,wf=new U,Ef=new U,Tf=new Me,Af=new Me,Rf=new Me,Ua=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bi.subVectors(t,e),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bi.subVectors(s,e),ys.subVectors(n,e),bf.subVectors(t,e);let a=Bi.dot(Bi),o=Bi.dot(ys),l=Bi.dot(bf),c=ys.dot(ys),h=ys.dot(bf),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-o*h)*f,u=(a*h-o*l)*f;return r.set(1-d-u,u,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(a,_s.y),l.addScaledVector(o,_s.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tf.setScalar(0),Af.setScalar(0),Rf.setScalar(0),Tf.fromBufferAttribute(t,e),Af.fromBufferAttribute(t,n),Rf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tf,r.x),a.addScaledVector(Af,r.y),a.addScaledVector(Rf,r.z),a}static isFrontFacing(t,e,n,s){return Bi.subVectors(n,e),ys.subVectors(t,e),Bi.cross(ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Bi.cross(ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pa.subVectors(s,n),ma.subVectors(r,n),Sf.subVectors(t,n);let l=pa.dot(Sf),c=ma.dot(Sf);if(l<=0&&c<=0)return e.copy(n);wf.subVectors(t,s);let h=pa.dot(wf),p=ma.dot(wf);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(pa,a);Ef.subVectors(t,r);let d=pa.dot(Ef),u=ma.dot(Ef);if(u>=0&&d<=u)return e.copy(r);let v=d*c-l*u;if(v<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ma,o);let m=h*u-d*p;if(m<=0&&p-h>=0&&d-u>=0)return um.subVectors(r,s),o=(p-h)/(p-h+(d-u)),e.copy(s).addScaledVector(um,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(pa,a).addScaledVector(ma,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ro),fc.subVectors(this.max,Ro),ga.subVectors(t.a,Ro),xa.subVectors(t.b,Ro),va.subVectors(t.c,Ro),!Cf(mx,ga,xa,va,fc)))return!1;Gs.subVectors(xa,ga),Vs.subVectors(va,xa),Pr.subVectors(ga,va);let e=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-Pr.z,Pr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,Pr.z,0,-Pr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-Pr.y,Pr.x,0];return Cf(e,ga,xa,va,fc)?(dc.crossVectors(Gs,Vs),e=[dc.x,dc.y,dc.z],Cf(e,ga,xa,va,fc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new U,new U,new U,new U,new U,new U,new U,new U],zi=new U,uc=new ti,ga=new U,xa=new U,va=new U,Gs=new U,Vs=new U,Pr=new U,Ro=new U,fc=new U,dc=new U,Ir=new U,mx=[1,0,0,0,1,0,0,0,1];function Cf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ir.fromArray(i,r);let o=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=t.dot(Ir),c=e.dot(Ir),h=n.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vn=new U,pc=new gt,gx=0,qe=class extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pc.fromBufferAttribute(this,e),pc.applyMatrix3(t),this.setXY(e,pc.x,pc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.array)}};var qs=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},xx=new ti,Co=new U,Pf=new U,Hi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Co,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(Pf)),this.expandByPoint(Co.copy(t.center).sub(Pf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vx=0,Mi=new ae,If=new dn,ya=new U,ui=new ti,Po=new ti,ji=new U,mc=new U,gc=new U,ve=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H1(t)?Fa:qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return If.lookAt(t),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,ui.min),gc.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(mc),this.boundingBox.expandByPoint(gc)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Po.setFromBufferAttribute(o),this.morphTargetsRelative?(mc.addVectors(ui.min,Po.min),gc.addVectors(ui.max,Po.max),ui.expandByPoint(mc),ui.expandByPoint(gc)):(ui.expandByPoint(Po.min),ui.expandByPoint(Po.max))}ui.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ji.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ji.fromBufferAttribute(o,c),l&&(ya.fromBufferAttribute(t,c),ji.add(ya)),s=Math.max(s,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let h=new U,p=new U,f=new U,d=new gt,u=new gt,v=new gt,m=new U,g=new U;function _(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),p.sub(h),f.sub(h),u.sub(d),v.sub(d);let H=1/(u.x*v.y-v.x*u.y);isFinite(H)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(f,-u.y).multiplyScalar(H),g.copy(f).multiplyScalar(u.x).addScaledVector(p,-v.x).multiplyScalar(H),o[R].add(m),o[A].add(m),o[L].add(m),l[R].add(g),l[A].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){let L=b[R],H=L.start,N=L.count;for(let W=H,G=Math.min(t.count,H+N);W<G;W+=3)_(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new U,E=new U,y=new U,x=new U;function S(R){y.fromBufferAttribute(s,R),x.copy(y);let A=o[R];M.copy(A),M.sub(y.multiplyScalar(y.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,A);let H=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,H)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let u=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),d=0,u=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[u++]=c[d++]}return new qe(f,h,p)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wd,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Kn=new U,Oa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.data.array)}},Lf=new U,yx=new U,_x=new he,ki=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lf.subVectors(n,e).cross(yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_x.getNormalMatrix(t),s=this.coplanarPoint(Lf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mx=0,Gi=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Cs,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=rd,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ba=class extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_a,Io=new U,Ma=new U,ba=new U,Sa=new gt,Lo=new gt,R0=new ae,xc=new U,Do=new U,vc=new U,dm=new gt,Df=new gt,pm=new gt,Ko=class extends dn{constructor(t=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",_a===void 0){_a=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jo(e,5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute("position",new Oa(n,3,0,!1)),_a.setAttribute("uv",new Oa(n,2,3,!1))}this.geometry=_a,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ma.setFromMatrixScale(this.matrixWorld),R0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ma.multiplyScalar(-ba.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;yc(xc.set(-.5,-.5,0),ba,a,Ma,s,r),yc(Do.set(.5,-.5,0),ba,a,Ma,s,r),yc(vc.set(.5,.5,0),ba,a,Ma,s,r),dm.set(0,0),Df.set(1,0),pm.set(1,1);let o=t.ray.intersectTriangle(xc,Do,vc,!1,Io);if(o===null&&(yc(Do.set(-.5,.5,0),ba,a,Ma,s,r),Df.set(0,1),o=t.ray.intersectTriangle(xc,vc,Do,!1,Io),o===null))return;let l=t.ray.origin.distanceTo(Io);l<t.near||l>t.far||e.push({distance:l,point:Io.clone(),uv:Ua.getInterpolation(Io,xc,Do,vc,dm,Df,pm,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yc(i,t,e,n,s,r){Sa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lo.x=r*Sa.x-s*Sa.y,Lo.y=s*Sa.x+r*Sa.y):Lo.copy(Sa),i.copy(t),i.x+=Lo.x,i.y+=Lo.y,i.applyMatrix4(R0)}var bs=new U,Nf=new U,_c=new U,Mc=new U,za=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nf.copy(t).add(e).multiplyScalar(.5),_c.copy(e).sub(t).normalize(),Mc.copy(this.origin).sub(Nf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_c),o=Mc.dot(this.direction),l=-Mc.dot(_c),c=Mc.lengthSq(),h=Math.abs(1-a*a),p,f,d,u;if(h>0)if(p=a*l-o,f=a*o-l,u=r*h,p>=0)if(f>=-u)if(f<=u){let v=1/h;p*=v,f*=v,d=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;else f<=-u?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=u?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Nf).addScaledVector(_c,f),d}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,f=t.y-a.y,d=t.z-a.z,u=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,b=n.z-a.z,M=Math.abs(l),E=Math.abs(c),y=Math.abs(h),x,S,R,A,L,H,N,W,G,nt,Y,ot;if(M>=E&&M>=y?(R=l,H=p,G=u,ot=g,l>=0?(x=c,S=h,A=f,L=d,N=v,W=m,nt=_,Y=b):(x=h,S=c,A=d,L=f,N=m,W=v,nt=b,Y=_)):E>=y?(R=c,H=f,G=v,ot=_,c>=0?(x=h,S=l,A=d,L=p,N=m,W=u,nt=b,Y=g):(x=l,S=h,A=p,L=d,N=u,W=m,nt=g,Y=b)):(R=h,H=d,G=m,ot=b,h>=0?(x=l,S=c,A=p,L=f,N=u,W=v,nt=g,Y=_):(x=c,S=l,A=f,L=p,N=v,W=u,nt=_,Y=g)),R===0)return null;let Z=x/R,X=S/R,J=1/R,tt=A-Z*H,xt=L-X*H,q=N-Z*G,pt=W-X*G,yt=nt-Z*ot,st=Y-X*ot,lt=yt*pt-st*q,wt=tt*st-xt*yt,Qt=q*xt-pt*tt;if(s){if(lt<0||wt<0||Qt<0)return null}else if((lt<0||wt<0||Qt<0)&&(lt>0||wt>0||Qt>0))return null;let Rt=lt+wt+Qt;if(Rt===0)return null;let It=J*(lt*H+wt*G+Qt*ot);return(Rt>0?It<0:It>0)?null:this.at(It/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mm=new ae,Lr=new za,bc=new Hi,gm=new U,Sc=new U,wc=new U,Ec=new U,xm=new U,vm=new U,ym=new U,Tc=new gt,Ac=new gt,Rc=new gt,Uf=new Me,Cc=new Me,_m=new U,Pc=new U,Bt=class extends dn{constructor(t=new ve,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Cc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(Uf.fromBufferAttribute(a[c],e),o?Cc.addScaledVector(Uf,p):Cc.addScaledVector(Uf.sub(n),p))}n.add(Cc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),Lr.copy(t.ray).recast(t.near),!(bc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(bc,gm)===null||Lr.origin.distanceToSquared(gm)>(t.far-t.near)**2))&&(mm.copy(r).invert(),Lr.copy(t.ray).applyMatrix4(mm),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,v=f.length;u<v;u++){let m=f[u],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,E=b;M<E;M+=3){let y=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=Ic(this,g,t,n,c,h,p,y,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=u,g=v;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Ic(this,a,t,n,c,h,p,_,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,v=f.length;u<v;u++){let m=f[u],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,E=b;M<E;M+=3){let y=M,x=M+1,S=M+2;s=Ic(this,g,t,n,c,h,p,y,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=u,g=v;m<g;m+=3){let _=m,b=m+1,M=m+2;s=Ic(this,a,t,n,c,h,p,_,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bx(i,t,e,n,s,r,a,o){let l;if(t.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ir,o),l===null)return null;Pc.copy(o),Pc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pc);return c<e.near||c>e.far?null:{distance:c,point:Pc.clone(),object:i}}function Ic(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Sc),i.getVertexAttribute("position",l,wc),i.getVertexAttribute("position",c,Ec);let h=bx(i,t,e,n,Sc,wc,Ec,_m);if(h){let p=new U;Ua.getBarycoord(_m,Sc,wc,Ec,p),s&&(i.getVertexAttribute("uv",o,Tc),i.getVertexAttribute("uv",l,Ac),i.getVertexAttribute("uv",c,Rc),h.uv=new gt().addScaledVector(Tc,p.x).addScaledVector(Ac,p.y).addScaledVector(Rc,p.z)),r&&(i.getVertexAttribute("uv1",o,Tc),i.getVertexAttribute("uv1",l,Ac),i.getVertexAttribute("uv1",c,Rc),h.uv1=new gt().addScaledVector(Tc,p.x).addScaledVector(Ac,p.y).addScaledVector(Rc,p.z)),a&&(i.getVertexAttribute("normal",o,xm),i.getVertexAttribute("normal",l,vm),i.getVertexAttribute("normal",c,ym),h.normal=new U().addScaledVector(xm,p.x).addScaledVector(vm,p.y).addScaledVector(ym,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Ua.getNormal(Sc,wc,Ec,f.normal),h.face=f,h.barycoord=p}return h}var No=new Me,Mm=new Me,bm=new Me,Sm=new Me,Uo=new Me,Lc=new U,Ff=new Hi,wm=new ae,Of=new za,jo=class extends Bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gf,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lc),this.boundingBox.expandByPoint(Lc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lc),this.boundingSphere.expandByPoint(Lc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ff.copy(this.boundingSphere),Ff.applyMatrix4(s),t.ray.intersectsSphere(Ff)!==!1&&(wm.copy(s).invert(),Of.copy(t.ray).applyMatrix4(wm),!(this.boundingBox!==null&&Of.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Of)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Uo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Uo),n.x=Uo.x,n.y=Uo.y,n.z=Uo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===d0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Mm.fromBufferAttribute(s.attributes.skinIndex,t),bm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(No.copy(e),e.set(0,0,0,0)):(No.set(e.x,e.y,e.z,1),e.set(0,0,0)),No.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=bm.getComponent(r);if(a!==0){let o=Mm.getComponent(r);Sm.copy(No).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Sm,a)}}return e.isVector4&&(e.w=No.w),e.applyMatrix4(this.bindMatrixInverse)}},ka=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ha=class extends Qn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=on,h=on,p,f){super(null,a,o,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Em=new ae,Sx=new ae,Qo=class i{constructor(t=[],e=[]){this.uuid=ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Sx;Em.multiplyMatrices(o,e[r]),Em.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ha(e,t,t,Ti,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(ee("Skeleton: No bone found with UUID:",r),a=new ka),this.bones.push(a),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ws=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wa=new ae,Tm=new ae,Dc=[],Am=new ti,wx=new ae,Fo=new Bt,Oo=new Hi,$s=class extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wa),Am.copy(t.boundingBox).applyMatrix4(wa),this.boundingBox.union(Am)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wa),Oo.copy(t.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(Oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),t.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wa),Tm.multiplyMatrices(n,wa),Fo.matrixWorld=Tm,Fo.raycast(t,Dc);for(let a=0,o=Dc.length;a<o;a++){let l=Dc[a];l.instanceId=r,l.object=this,e.push(l)}Dc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,Ph,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new Hi,Ex=new gt(.5,.5),Nc=new U,Ys=class{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,a=new ki){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],d=r[7],u=r[8],v=r[9],m=r[10],g=r[11],_=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-u,E-_).normalize(),s[1].setComponents(c+a,d+h,g+u,E+_).normalize(),s[2].setComponents(c+o,d+p,g+v,E+b).normalize(),s[3].setComponents(c-o,d-p,g-v,E-b).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,E-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-M).normalize(),e===bi)s[5].setComponents(c+l,d+f,g+m,E+M).normalize();else if(e===Pa)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){Dr.center.set(0,0,0);let e=Ex.distanceTo(t.center);return Dr.radius=.7071067811865476+e,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nc.x=s.normal.x>0?t.max.x:t.min.x,Nc.y=s.normal.y>0?t.max.y:t.min.y,Nc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rm=new ae,ih=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ys),n[s].setFromProjectionMatrix(Rm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zs=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cm=new ae,$f=new za,Uc=new Hi,Fc=new U,Es=class extends dn{constructor(t=new ve,e=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,t.ray.intersectsSphere(Uc)===!1)return;Cm.copy(s).invert(),$f.copy(t.ray).applyMatrix4(Cm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let u=f,v=d;u<v;u++){let m=c.getX(u);Fc.fromBufferAttribute(p,m),Pm(Fc,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let u=f,v=d;u<v;u++)Fc.fromBufferAttribute(p,u),Pm(Fc,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pm(i,t,e,n,s,r,a){let o=$f.distanceSqToPoint(i);if(o<e){let l=new U;$f.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var tl=class extends Qn{constructor(t=[],e=Ps,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends Qn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends Qn{constructor(t,e,n=Wi,s,r,a,o=on,l=on,c,h=es,p=1){if(h!==es&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Da(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},el=class extends Ts{constructor(t,e=Wi,n=Ps,s,r,a=on,o=on,l,c=es){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nl=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fi=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,d=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(p,2));function u(v,m,g,_,b,M,E,y,x,S,R){let A=M/x,L=E/S,H=M/2,N=E/2,W=y/2,G=x+1,nt=S+1,Y=0,ot=0,Z=new U;for(let X=0;X<nt;X++){let J=X*L-N;for(let tt=0;tt<G;tt++){let xt=tt*A-H;Z[v]=xt*_,Z[m]=J*b,Z[g]=W,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=y>0?1:-1,h.push(Z.x,Z.y,Z.z),p.push(tt/x),p.push(1-X/S),Y+=1}}for(let X=0;X<S;X++)for(let J=0;J<x;J++){let tt=f+J+G*X,xt=f+J+G*(X+1),q=f+(J+1)+G*(X+1),pt=f+(J+1)+G*X;l.push(tt,xt,pt),l.push(xt,q,pt),ot+=6}o.addGroup(d,ot,R),d+=ot,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},di=class i extends ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,p=Math.PI/2*t,f=e,d=2*p+f,u=n*2+r,v=s+1,m=new U,g=new U;for(let _=0;_<=u;_++){let b=0,M=0,E=0,y=0;if(_<=n){let R=_/n,A=R*Math.PI/2;M=-h-t*Math.cos(A),E=t*Math.sin(A),y=-t*Math.cos(A),b=R*p}else if(_<=n+r){let R=(_-n)/r;M=-h+R*e,E=t,y=0,b=p+R*f}else{let R=(_-n-r)/n,A=R*Math.PI/2;M=h+t*Math.sin(A),E=t*Math.cos(A),y=t*Math.sin(A),b=p+f+R*p}let x=Math.max(0,Math.min(1,b/d)),S=0;_===0?S=-.5/s:_===u&&(S=.5/s);for(let R=0;R<=s;R++){let A=R/s,L=A*Math.PI*2,H=Math.sin(L),N=Math.cos(L);g.x=-E*N,g.y=M,g.z=E*H,o.push(g.x,g.y,g.z),m.set(-E*N,y,E*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(_>0){let R=(_-1)*v;for(let A=0;A<s;A++){let L=R+A,H=R+A+1,N=_*v+A,W=_*v+A+1;a.push(L,H,N),a.push(H,W,N)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Js=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let d=n+p/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],d=[],u=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function _(){let M=new U,E=new U,y=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,L=A*(e-t)+t;for(let H=0;H<=s;H++){let N=H/s,W=N*l+o,G=Math.sin(W),nt=Math.cos(W);E.x=L*G,E.y=-A*n+m,E.z=L*nt,p.push(E.x,E.y,E.z),M.set(G,x,nt).normalize(),f.push(M.x,M.y,M.z),d.push(N,1-A),R.push(u++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=v[R][S],L=v[R+1][S],H=v[R+1][S+1],N=v[R][S+1];(t>0||R!==0)&&(h.push(A,L,N),y+=3),(e>0||R!==r-1)&&(h.push(L,H,N),y+=3)}c.addGroup(g,y,0),g+=y}function b(M){let E=u,y=new gt,x=new U,S=0,R=M===!0?t:e,A=M===!0?1:-1;for(let H=1;H<=s;H++)p.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),u++;let L=u;for(let H=0;H<=s;H++){let W=H/s*l+o,G=Math.cos(W),nt=Math.sin(W);x.x=R*nt,x.y=m*A,x.z=R*G,p.push(x.x,x.y,x.z),f.push(0,A,0),y.x=G*.5+.5,y.y=nt*.5*A+.5,d.push(y.x,y.y),u++}for(let H=0;H<s;H++){let N=E+H,W=L+H;M===!0?h.push(W,W+1,N):h.push(W+1,W,N),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dn=class i extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sh=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new U,M=new U,E=new U;for(let y=0;y<e.length;y+=3)d(e[y+0],b),d(e[y+1],M),d(e[y+2],E),l(b,M,E,_)}function l(_,b,M,E){let y=E+1,x=[];for(let S=0;S<=y;S++){x[S]=[];let R=_.clone().lerp(M,S/y),A=b.clone().lerp(M,S/y),L=y-S;for(let H=0;H<=L;H++)H===0&&S===y?x[S][H]=R:x[S][H]=R.clone().lerp(A,H/L)}for(let S=0;S<y;S++)for(let R=0;R<2*(y-S)-1;R++){let A=Math.floor(R/2);R%2===0?(f(x[S][A+1]),f(x[S+1][A]),f(x[S][A])):(f(x[S][A+1]),f(x[S+1][A+1]),f(x[S+1][A]))}}function c(_){let b=new U;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let _=new U;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let M=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(M,1-E)}u(),p()}function p(){for(let _=0;_<a.length;_+=6){let b=a[_+0],M=a[_+2],E=a[_+4],y=Math.max(b,M,E),x=Math.min(b,M,E);y>.9&&x<.1&&(b<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let M=_*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function u(){let _=new U,b=new U,M=new U,E=new U,y=new gt,x=new gt,S=new gt;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),y.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),E.copy(_).add(b).add(M).divideScalar(3);let L=m(E);v(y,A+0,_,L),v(x,A+2,b,L),v(S,A+4,M,L)}}function v(_,b,M,E){E<0&&_.x===1&&(a[b]=_.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new ae;for(let d=0;d<=t;d++){let u=d/t;s[d]=this.getTangentAt(u,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,u))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],d*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ga=class extends pi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*p+this.aX,c=f*p+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rh=class extends Ga{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Im=new U,Lm=new U,Bf=new Cd,zf=new Cd,kf=new Cd,wi=class extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lm.subVectors(s[0],s[1]).add(s[0]),c=Lm);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Im.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Im),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),u<1e-4&&(u=v),m<1e-4&&(m=v),Bf.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,u,v,m),zf.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,u,v,m),kf.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,u,v,m)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),zf.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),kf.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(Bf.calc(l),zf.calc(l),kf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dm(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Tx(i,t){let e=1-i;return e*e*t}function Ax(i,t){return 2*(1-i)*i*t}function Rx(i,t){return i*i*t}function Ho(i,t,e,n){return Tx(i,t)+Ax(i,e)+Rx(i,n)}function Cx(i,t){let e=1-i;return e*e*e*t}function Px(i,t){let e=1-i;return 3*e*e*i*t}function Ix(i,t){return 3*(1-i)*i*i*t}function Lx(i,t){return i*i*i*t}function Go(i,t,e,n,s){return Cx(i,t)+Px(i,e)+Ix(i,n)+Lx(i,s)}var il=class extends pi{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(t,s.x,r.x,a.x,o.x),Go(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ah=class extends pi{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(t,s.x,r.x,a.x,o.x),Go(t,s.y,r.y,a.y,o.y),Go(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends pi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oh=class extends pi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends pi{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ho(t,s.x,r.x,a.x),Ho(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends pi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ho(t,s.x,r.x,a.x),Ho(t,s.y,r.y,a.y),Ho(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Dm(o,l.x,c.x,h.x,p.x),Dm(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},lh=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:wi,CubicBezierCurve:il,CubicBezierCurve3:ah,EllipseCurve:Ga,LineCurve:sl,LineCurve3:oh,QuadraticBezierCurve:rl,QuadraticBezierCurve3:al,SplineCurve:ol}),ch=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new lh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ks=class extends ch{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sl(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new rl(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new il(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ol(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ga(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},As=class extends Ks{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ks().fromJSON(s))}return this}};function Dx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=C0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bx(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let f=e;f<s;f+=e){let d=i[f],u=i[f+1];d<o&&(o=d),u<l&&(l=u),d>h&&(h=d),u>p&&(p=u)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return ll(r,a,e,o,l,c,0),a}function C0(i,t,e,n,s){let r;if(s===Zx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Nm(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Nm(a/n|0,i[a],i[a+1],r);return r&&Va(r,r.next)&&(hl(r),r=r.next),r}function Or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Va(e,e.next)||an(e.prev,e,e.next)===0)){if(hl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ll(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ux(i,n,s,r):Nx(i)){t.push(l.i,i.i,c.i),hl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fx(Or(i),t),ll(i,t,e,n,s,r,2)):a===2&&Ox(i,t,e,n,s,r):ll(Or(i),t,e,n,s,r,1);break}}}function Nx(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=f&&u.y>=p&&u.y<=d&&Bo(s,o,r,l,a,c,u.x,u.y)&&an(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Ux(i,t,e,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,f=a.y,d=Math.min(o,l,c),u=Math.min(h,p,f),v=Math.max(o,l,c),m=Math.max(h,p,f),g=Yf(d,u,t,e,n),_=Yf(v,m,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=g&&M&&M.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=u&&b.y<=m&&b!==s&&b!==a&&Bo(o,h,l,p,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=v&&M.y>=u&&M.y<=m&&M!==s&&M!==a&&Bo(o,h,l,p,c,f,M.x,M.y)&&an(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=v&&b.y>=u&&b.y<=m&&b!==s&&b!==a&&Bo(o,h,l,p,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=u&&M.y<=m&&M!==s&&M!==a&&Bo(o,h,l,p,c,f,M.x,M.y)&&an(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Fx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Va(n,s)&&I0(n,e,e.next,s)&&cl(n,s)&&cl(s,n)&&(t.push(n.i,e.i,s.i),hl(e),hl(e.next),e=i=s),e=e.next}while(e!==i);return Or(e)}function Ox(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qx(a,o)){let l=L0(a,o);a=Or(a,a.next),l=Or(l,l.next),ll(a,t,e,n,s,r,0),ll(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bx(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=C0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xx(c))}s.sort(zx);for(let r=0;r<s.length;r++)e=kx(s[r],e);return e}function zx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kx(i,t){let e=Hx(i,t);if(!e)return t;let n=L0(e,i);return Or(n,n.next),Or(e,e.next)}function Hx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Va(i,e))return e;do{if(Va(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&P0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);cl(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&Gx(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function Gx(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function Vx(i,t,e,n){let s=i;do s.z===0&&(s.z=Yf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wx(s)}function Wx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Yf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function P0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Bo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&P0(i,t,e,n,s,r,a,o)}function qx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$x(i,t)&&(cl(i,t)&&cl(t,i)&&Yx(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Va(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Va(i,t){return i.x===t.x&&i.y===t.y}function I0(i,t,e,n){let s=Bc(an(i,t,e)),r=Bc(an(i,t,n)),a=Bc(an(e,n,i)),o=Bc(an(e,n,t));return!!(s!==r&&a!==o||s===0&&Oc(i,e,t)||r===0&&Oc(i,n,t)||a===0&&Oc(e,i,n)||o===0&&Oc(e,t,n))}function Oc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bc(i){return i>0?1:i<0?-1:0}function $x(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&I0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cl(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function Yx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function L0(i,t){let e=Zf(i.i,i.x,i.y),n=Zf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nm(i,t,e,n){let s=Zf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jf=class{static triangulate(t,e,n=2){return Dx(t,e,n)}},Nr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Um(t),Fm(n,t);let a=t.length;e.forEach(Um);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fm(n,e[l]);let o=Jf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Um(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var js=class i extends ve{constructor(t=new As([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Jx,b,M=!1,E,y,x,S;if(g){b=g.getSpacedPoints(h),M=!0,f=!1;let ht=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ht),y=new U,x=new U,S=new U}f||(m=0,d=0,u=0,v=0);let R=o.extractPoints(c),A=R.shape,L=R.holes;!Nr.isClockWise(A)&&(A=A.reverse());for(let ht=0,Et=L.length;ht<Et;ht++){let St=L[ht];Nr.isClockWise(St)&&(L[ht]=St.reverse())}function N(ht){let St=10000000000000001e-36,Nt=ht[0];for(let _t=1;_t<=ht.length;_t++){let Jt=_t%ht.length,zt=ht[Jt],ie=zt.x-Nt.x,pe=zt.y-Nt.y,be=ie*ie+pe*pe,B=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Ke=St*B*B;if(be<=Ke){ht.splice(Jt,1),_t--;continue}Nt=zt}}N(A),L.forEach(N);let W=L.length,G=A;for(let ht=0;ht<W;ht++){let Et=L[ht];A=A.concat(Et)}function nt(ht,Et,St){return Et||se("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Et,St)}let Y=A.length;function ot(ht,Et,St){let Nt,_t,Jt,zt=ht.x-Et.x,ie=ht.y-Et.y,pe=St.x-ht.x,be=St.y-ht.y,B=zt*zt+ie*ie,Ke=zt*be-ie*pe;if(Math.abs(Ke)>Number.EPSILON){let fe=Math.sqrt(B),Ie=Math.sqrt(pe*pe+be*be),Tt=Et.x-ie/fe,De=Et.y+zt/fe,Ht=St.x-be/Ie,kt=St.y+pe/Ie,C=((Ht-Tt)*be-(kt-De)*pe)/(zt*be-ie*pe);Nt=Tt+zt*C-ht.x,_t=De+ie*C-ht.y;let w=Nt*Nt+_t*_t;if(w<=2)return new gt(Nt,_t);Jt=Math.sqrt(w/2)}else{let fe=!1;zt>Number.EPSILON?pe>Number.EPSILON&&(fe=!0):zt<-Number.EPSILON?pe<-Number.EPSILON&&(fe=!0):Math.sign(ie)===Math.sign(be)&&(fe=!0),fe?(Nt=-ie,_t=zt,Jt=Math.sqrt(B)):(Nt=zt,_t=ie,Jt=Math.sqrt(B/2))}return new gt(Nt/Jt,_t/Jt)}let Z=[];for(let ht=0,Et=G.length,St=Et-1,Nt=ht+1;ht<Et;ht++,St++,Nt++)St===Et&&(St=0),Nt===Et&&(Nt=0),Z[ht]=ot(G[ht],G[St],G[Nt]);let X=[],J,tt=Z.concat();for(let ht=0,Et=W;ht<Et;ht++){let St=L[ht];J=[];for(let Nt=0,_t=St.length,Jt=_t-1,zt=Nt+1;Nt<_t;Nt++,Jt++,zt++)Jt===_t&&(Jt=0),zt===_t&&(zt=0),J[Nt]=ot(St[Nt],St[Jt],St[zt]);X.push(J),tt=tt.concat(J)}let xt;if(m===0)xt=Nr.triangulateShape(G,L);else{let ht=[],Et=[];for(let St=0;St<m;St++){let Nt=St/m,_t=d*Math.cos(Nt*Math.PI/2),Jt=u*Math.sin(Nt*Math.PI/2)+v;for(let zt=0,ie=G.length;zt<ie;zt++){let pe=nt(G[zt],Z[zt],Jt);wt(pe.x,pe.y,-_t),Nt===0&&ht.push(pe)}for(let zt=0,ie=W;zt<ie;zt++){let pe=L[zt];J=X[zt];let be=[];for(let B=0,Ke=pe.length;B<Ke;B++){let fe=nt(pe[B],J[B],Jt);wt(fe.x,fe.y,-_t),Nt===0&&be.push(fe)}Nt===0&&Et.push(be)}}xt=Nr.triangulateShape(ht,Et)}let q=xt.length,pt=u+v;for(let ht=0;ht<Y;ht++){let Et=f?nt(A[ht],tt[ht],pt):A[ht];M?(x.copy(E.normals[0]).multiplyScalar(Et.x),y.copy(E.binormals[0]).multiplyScalar(Et.y),S.copy(b[0]).add(x).add(y),wt(S.x,S.y,S.z)):wt(Et.x,Et.y,0)}for(let ht=1;ht<=h;ht++)for(let Et=0;Et<Y;Et++){let St=f?nt(A[Et],tt[Et],pt):A[Et];M?(x.copy(E.normals[ht]).multiplyScalar(St.x),y.copy(E.binormals[ht]).multiplyScalar(St.y),S.copy(b[ht]).add(x).add(y),wt(S.x,S.y,S.z)):wt(St.x,St.y,p/h*ht)}for(let ht=m-1;ht>=0;ht--){let Et=ht/m,St=d*Math.cos(Et*Math.PI/2),Nt=u*Math.sin(Et*Math.PI/2)+v;for(let _t=0,Jt=G.length;_t<Jt;_t++){let zt=nt(G[_t],Z[_t],Nt);wt(zt.x,zt.y,p+St)}for(let _t=0,Jt=L.length;_t<Jt;_t++){let zt=L[_t];J=X[_t];for(let ie=0,pe=zt.length;ie<pe;ie++){let be=nt(zt[ie],J[ie],Nt);M?wt(be.x,be.y+b[h-1].y,b[h-1].x+St):wt(be.x,be.y,p+St)}}}yt(),st();function yt(){let ht=s.length/3;if(f){let Et=0,St=Y*Et;for(let Nt=0;Nt<q;Nt++){let _t=xt[Nt];Qt(_t[2]+St,_t[1]+St,_t[0]+St)}Et=h+m*2,St=Y*Et;for(let Nt=0;Nt<q;Nt++){let _t=xt[Nt];Qt(_t[0]+St,_t[1]+St,_t[2]+St)}}else{for(let Et=0;Et<q;Et++){let St=xt[Et];Qt(St[2],St[1],St[0])}for(let Et=0;Et<q;Et++){let St=xt[Et];Qt(St[0]+Y*h,St[1]+Y*h,St[2]+Y*h)}}n.addGroup(ht,s.length/3-ht,0)}function st(){let ht=s.length/3,Et=0;lt(G,Et),Et+=G.length;for(let St=0,Nt=L.length;St<Nt;St++){let _t=L[St];lt(_t,Et),Et+=_t.length}n.addGroup(ht,s.length/3-ht,1)}function lt(ht,Et){let St=ht.length;for(;--St>=0;){let Nt=St,_t=St-1;_t<0&&(_t=ht.length-1);for(let Jt=0,zt=h+m*2;Jt<zt;Jt++){let ie=Y*Jt,pe=Y*(Jt+1),be=Et+Nt+ie,B=Et+_t+ie,Ke=Et+_t+pe,fe=Et+Nt+pe;Rt(be,B,Ke,fe)}}}function wt(ht,Et,St){l.push(ht),l.push(Et),l.push(St)}function Qt(ht,Et,St){It(ht),It(Et),It(St);let Nt=s.length/3,_t=_.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);oe(_t[0]),oe(_t[1]),oe(_t[2])}function Rt(ht,Et,St,Nt){It(ht),It(Et),It(Nt),It(Et),It(St),It(Nt);let _t=s.length/3,Jt=_.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);oe(Jt[0]),oe(Jt[1]),oe(Jt[3]),oe(Jt[1]),oe(Jt[2]),oe(Jt[3])}function It(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function oe(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lh[s.type]().fromJSON(s)),new i(n,t.options)}},Jx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],f=t[s*3],d=t[s*3+1],u=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-p),new gt(f,1-u),new gt(v,1-g)]:[new gt(o,1-l),new gt(h,1-p),new gt(d,1-u),new gt(m,1-g)]}};function Kx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class i extends sh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ul=class i extends ve{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new U,f=new gt,d=new U,u=new U,v=new U,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,u.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(u)}for(let _=0;_<=e;_++){let b=n+_*h*s,M=Math.sin(b),E=Math.cos(b);for(let y=0;y<=t.length-1;y++){p.x=t[y].x*M,p.y=t[y].y,p.z=t[y].x*E,a.push(p.x,p.y,p.z),f.x=_/e,f.y=y/(t.length-1),o.push(f.x,f.y);let x=l[3*y+0]*M,S=l[3*y+1],R=l[3*y+0]*E;c.push(x,S,R)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let M=b+_*t.length,E=M,y=M+t.length,x=M+t.length+1,S=M+1;r.push(E,y,S),r.push(x,S,y)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var pn=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,f=e/l,d=[],u=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let b=0;b<c;b++){let M=b*p-r;u.push(M,-_,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+c*g,M=_+c*(g+1),E=_+1+c*(g+1),y=_+1+c*g;d.push(b,M,y),d.push(M,E,y)}this.setIndex(d),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ze=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new U,f=new U,d=[],u=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,M=a+b*o,E=t*Math.cos(M),y=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;p.x=-y*Math.cos(A),p.y=E,p.z=y*Math.sin(A),u.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),m.push(R+x,1-b),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let b=h[g][_+1],M=h[g][_],E=h[g+1][_],y=h[g+1][_+1];(g!==0||a>0)&&d.push(b,M,y),(g!==n-1||l<Math.PI)&&d.push(M,E,y)}this.setIndex(d),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sn=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=new U,d=new U,u=new U;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),u.subVectors(d,f).normalize(),h.push(u.x,u.y,u.z),p.push(g/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Vi=class i extends ve{constructor(t=new al(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new gt,h=new U,p=[],f=[],d=[],u=[];v(),this.setIndex(u),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),_(),g()}function m(b){h=t.getPointAt(b/e,h);let M=a.normals[b],E=a.binormals[b];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+S*E.x,l.y=R*M.y+S*E.y,l.z=R*M.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),y=(s+1)*b+(M-1),x=(s+1)*b+M,S=(s+1)*(b-1)+M;u.push(E,y,S),u.push(y,x,S)}}function _(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new lh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Om(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Om(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=Xr(i[e]);for(let s in n)t[s]=n[s]}return t}function Om(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var qr={clone:Xr,merge:qn},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hh=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends He{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var mi=class extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Eh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uh=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fh=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ea(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dh=class extends Qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xf:r=t,o=2*e-n;break;case qf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xf:a=t,l=2*n-e;break;case qf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,u=(n-e)/(s-e),v=u*u,m=v*u,g=-f*m+2*f*v-f*u,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*u+1,b=(-1-d)*m+(1.5+d)*v+.5*u,M=d*m-d*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+b*a[l+E]+M*a[p+E];return r}},ph=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},mh=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gh=class extends Qs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let u=(n-e)/(s-e),v=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*u;return r}let f=o*2,d=t-1;for(let u=0;u!==o;++u){let v=a[c+u],m=a[l+u],g=d*f+u*2,_=p[g],b=p[g+1],M=t*f+u*2,E=h[M],y=h[M+1],x=nv(n,e,_,E,s);r[u]=D0(x,v,b,y,m)}return r}};function D0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ev(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=D0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ev(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ea(e,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ea(t.times,Array),values:Ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zc(t.settings)&&(n.settings={inTangents:Ea(t.settings.inTangents,Array),outTangents:Ea(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case Qc:e=this.InterpolantFactoryMethodLinear;break;case Vc:e=this.InterpolantFactoryMethodSmooth;break;case Vf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return Vf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zc(this.settings)&&(Bm(this.settings.inTangents,t),Bm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zc(this.settings)&&(zm(this.settings.inTangents,t),zm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&V1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,d=p+n;for(let u=0;u!==n;++u){let v=e[p+u];if(v!==e[f+u]||v!==e[d+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Qc;var tr=class extends gi{constructor(t,e,n){super(t,e,n)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Vo;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};xh.prototype.ValueTypeName="color";var vh=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};vh.prototype.ValueTypeName="number";var yh=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},dl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends gi{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Vo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};_h.prototype.ValueTypeName="vector";var Mh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],u=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},N0=new Mh,bh=class{constructor(t){this.manager=t!==void 0?t:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zr=class extends Wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hf=new ae,km=new U,Hm=new U,pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;km.setFromMatrixPosition(t.matrixWorld),e.position.copy(km),Hm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Pa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kc=new U,Hc=new Bn,Qi=new U,ml=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kc,Hc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Hc,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(kc,Hc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Hc,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ws=new U,Gm=new gt,Vm=new gt,In=class extends ml{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z)}getViewSize(t,e){return this.getViewBounds(t,Gm,Vm),e.subVectors(Vm,Gm)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kf=class extends pl{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},gl=class extends Wa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},kr=class extends ml{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jf=class extends pl{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ta=-90,Aa=1,Xa=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Ta,Aa,t,e);s.layers=this.layers,this.add(s);let r=new In(Ta,Aa,t,e);r.layers=this.layers,this.add(r);let a=new In(Ta,Aa,t,e);a.layers=this.layers,this.add(a);let o=new In(Ta,Aa,t,e);o.layers=this.layers,this.add(o);let l=new In(Ta,Aa,t,e);l.layers=this.layers,this.add(l);let c=new In(Ta,Aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,d),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Sh=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},xl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=iv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function iv(){this._document.hidden===!1&&this.reset()}var Id="\\[\\]\\.:\\/",sv=new RegExp("["+Id+"]","g"),Ld="[^"+Id+"]",rv="[^"+Id.replace("\\.","")+"]",av=/((?:WC+[\/:])*)/.source.replace("WC",Ld),ov=/(WCOD+)?/.source.replace("WCOD",rv),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),hv=new RegExp("^"+av+ov+lv+cv+"$"),uv=["material","materials","bones","map"],Gc=["__proto__","constructor","prototype"],Qf=class{constructor(t,e,n){let s=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(t){let e=hv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gc.includes(n)||Gc.includes(e.objectIndex)||Gc.includes(s)||Gc.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Qf;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y2=new Float32Array(1);var Bd=class Bd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bd.prototype.isMatrix2=!0;var td=Bd;function Dd(i,t,e,n){let s=fv(n);switch(e){case yd:return i*t;case Ph:return i*t/s.components*s.byteLength;case Ih:return i*t/s.components*s.byteLength;case rr:return i*t*2/s.components*s.byteLength;case Lh:return i*t*2/s.components*s.byteLength;case _d:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case Dh:return i*t*4/s.components*s.byteLength;case _l:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uh:case Oh:return Math.max(i,16)*Math.max(t,8)/4;case Nh:case Fh:return Math.max(i,8)*Math.max(t,8)/2;case Bh:case zh:case Hh:case Gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kh:case wl:case Vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $h:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case su:case ru:case au:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ou:case lu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fv(i){switch(i){case ii:case md:return{byteLength:1,components:1};case $a:case gd:case Tn:return{byteLength:2,components:1};case Rh:case Ch:return{byteLength:2,components:4};case Wi:case Ah:case Xn:return{byteLength:4,components:1};case xd:case vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ng(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xv(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,p),l.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let p=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let d=0;for(let u=1;u<f.length;u++){let v=f[d],m=f[u];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let u=0,v=f.length;u<v;u++){let m=f[u];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yv=`#ifdef USE_ALPHAHASH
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
#endif`,_v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wv=`#ifdef USE_AOMAP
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
#endif`,Ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tv=`#ifdef USE_BATCHING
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
#endif`,Av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iv=`#ifdef USE_IRIDESCENCE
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
#endif`,Lv=`#ifdef USE_BUMPMAP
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
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hv=`#define PI 3.141592653589793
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
} // validated`,Gv=`vec3 transformedNormal = objectNormal;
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
#endif`,Vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qv=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sy=`#ifdef USE_GRADIENTMAP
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
}`,ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ly=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cy=`#ifdef USE_ANISOTROPY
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
#endif`,hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,py=`PhysicalMaterial material;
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
#endif`,my=`uniform sampler2D dfgLUT;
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
}`,gy=`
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ay=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform float backgroundBlurriness;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,z_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:vv,alphahash_pars_fragment:yv,alphamap_fragment:_v,alphamap_pars_fragment:Mv,alphatest_fragment:bv,alphatest_pars_fragment:Sv,aomap_fragment:wv,aomap_pars_fragment:Ev,batching_pars_vertex:Tv,batching_vertex:Av,begin_vertex:Rv,beginnormal_vertex:Cv,bsdfs:Pv,iridescence_fragment:Iv,bumpmap_pars_fragment:Lv,clipping_planes_fragment:Dv,clipping_planes_pars_fragment:Nv,clipping_planes_pars_vertex:Uv,clipping_planes_vertex:Fv,color_fragment:Ov,color_pars_fragment:Bv,color_pars_vertex:zv,color_vertex:kv,common:Hv,defaultnormal_vertex:Gv,displacementmap_pars_vertex:Vv,displacementmap_vertex:Wv,emissivemap_fragment:Xv,emissivemap_pars_fragment:qv,colorspace_fragment:$v,colorspace_pars_fragment:Yv,envmap_fragment:Zv,envmap_common_pars_fragment:Jv,envmap_pars_fragment:Kv,envmap_pars_vertex:jv,envmap_physical_pars_fragment:cy,envmap_vertex:Qv,fog_vertex:ty,fog_pars_vertex:ey,fog_fragment:ny,fog_pars_fragment:iy,gradientmap_pars_fragment:sy,lightmap_pars_fragment:ry,lights_lambert_fragment:ay,lights_lambert_pars_fragment:oy,lights_pars_begin:ly,lights_toon_fragment:hy,lights_toon_pars_fragment:uy,lights_phong_fragment:fy,lights_phong_pars_fragment:dy,lights_physical_fragment:py,lights_physical_pars_fragment:my,lights_fragment_begin:gy,lights_fragment_maps:xy,lights_fragment_end:vy,lightprobes_pars_fragment:yy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:Sy,map_fragment:wy,map_pars_fragment:Ey,map_particle_fragment:Ty,map_particle_pars_fragment:Ay,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Py,morphcolor_vertex:Iy,morphnormal_vertex:Ly,morphtarget_pars_vertex:Dy,morphtarget_vertex:Ny,normal_fragment_begin:Uy,normal_fragment_maps:Fy,normal_pars_fragment:Oy,normal_pars_vertex:By,normal_vertex:zy,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:Gy,clearcoat_pars_fragment:Vy,iridescence_pars_fragment:Wy,opaque_fragment:Xy,packing:qy,premultiplied_alpha_fragment:$y,project_vertex:Yy,dithering_fragment:Zy,dithering_pars_fragment:Jy,roughnessmap_fragment:Ky,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:a_,specularmap_fragment:o_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:v_,backgroundCube_vert:y_,backgroundCube_frag:__,cube_vert:M_,cube_frag:b_,depth_vert:S_,depth_frag:w_,distance_vert:E_,distance_frag:T_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:I_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:U_,meshmatcap_frag:F_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:z_,meshphong_frag:k_,meshphysical_vert:H_,meshphysical_frag:G_,meshtoon_vert:V_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:$_,shadow_frag:Y_,sprite_vert:Z_,sprite_frag:J_},Il=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Rs});r.uniforms.tEquirect.value=e;let a=new Bt(s,r),o=e.minFilter;return e.minFilter===Vr&&(e.minFilter=jn),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},du=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new Bt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ps||t.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pu(i,t,e){return new Il(i,{minFilter:Vr,generateMipmaps:t,type:Tn,colorSpace:Ur,depthBuffer:e})}function Za(i,t,e){return new Le({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:En,blending:Rs,depthTest:!1,depthWrite:!1})}function U0(i){return Za(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function F0(i){return Za(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K_=256,O0=256,j_=512,Hd=class{constructor(t){this._cubeMapGenerator=new du(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),K_),o=Math.min(2*a,O0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pu(a,!1,!1),n.texture.minFilter=jn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q_());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ps||t.mapping===sr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),O0),j_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Q_(){return Za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},as={basic:{uniforms:qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:qn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:qn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new bt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:qn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:qn([Ut.points,Ut.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:qn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:qn([Ut.common,Ut.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:qn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:qn([Ut.sprite,Ut.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:qn([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:qn([Ut.lights,Ut.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};as.physical={uniforms:qn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var uu={r:0,b:0,g:0},tM=new ae,ig=new he;ig.set(-1,0,0,0,1,0,0,0,1);function eM(i,t,e,n,s,r){let a=new bt(0),o=s===!0?0:1,l,c,h=null,p=0,f=null,d=new WeakMap,u=null;function v(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Ps||x===sr||x===vl||x===yl)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(E):y=t.get(y)}return y}function m(E){let y=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==S){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;u===null&&(u=new Hd(i)),x.renderTarget=u.fromTexture(y,S,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let y=!1,x=v(E);x===null?b(a,o):x&&x.isColor&&(b(x,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,y){let x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new Bt(new fi(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Xr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ig),c.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Oe,(h!==x||p!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Bt(new pn(2,2),new Le({name:"BackgroundMaterial",uniforms:Xr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,y){E.getRGB(uu,Pd(i)),e.buffers.color.setClear(uu.r,uu.g,uu.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:g,addToRenderList:_,dispose:M}}function nM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,H,N,W,G){let nt=!1,Y=p(L,W,N,H);r!==Y&&(r=Y,c(r.object)),nt=d(L,W,N,G),nt&&u(L,W,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,M(L,H,N,W),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function p(L,H,N,W){let G=W.wireframe===!0,nt=n[H.id];nt===void 0&&(nt={},n[H.id]=nt);let Y=L.isInstancedMesh===!0?L.id:0,ot=nt[Y];ot===void 0&&(ot={},nt[Y]=ot);let Z=ot[N.id];Z===void 0&&(Z={},ot[N.id]=Z);let X=Z[G];return X===void 0&&(X=f(l()),Z[G]=X),X}function f(L){let H=[],N=[],W=[];for(let G=0;G<e;G++)H[G]=0,N[G]=0,W[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:W,object:L,attributes:{},index:null}}function d(L,H,N,W){let G=r.attributes,nt=H.attributes,Y=0,ot=N.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let J=G[Z],tt=nt[Z];if(tt===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),J===void 0||J.attribute!==tt||tt&&J.data!==tt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function u(L,H,N,W){let G={},nt=H.attributes,Y=0,ot=N.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let J=nt[Z];J===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let tt={};tt.attribute=J,J&&J.data&&(tt.data=J.data),G[Z]=tt,Y++}r.attributes=G,r.attributesNum=Y,r.index=W}function v(){let L=r.newAttributes;for(let H=0,N=L.length;H<N;H++)L[H]=0}function m(L){g(L,0)}function g(L,H){let N=r.newAttributes,W=r.enabledAttributes,G=r.attributeDivisors;N[L]=1,W[L]===0&&(i.enableVertexAttribArray(L),W[L]=1),G[L]!==H&&(i.vertexAttribDivisor(L,H),G[L]=H)}function _(){let L=r.newAttributes,H=r.enabledAttributes;for(let N=0,W=H.length;N<W;N++)H[N]!==L[N]&&(i.disableVertexAttribArray(N),H[N]=0)}function b(L,H,N,W,G,nt,Y){Y===!0?i.vertexAttribIPointer(L,H,N,G,nt):i.vertexAttribPointer(L,H,N,W,G,nt)}function M(L,H,N,W){v();let G=W.attributes,nt=N.getAttributes(),Y=H.defaultAttributeValues;for(let ot in nt){let Z=nt[ot];if(Z.location>=0){let X=G[ot];if(X===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let J=X.normalized,tt=X.itemSize,xt=t.get(X);if(xt===void 0)continue;let q=xt.buffer,pt=xt.type,yt=xt.bytesPerElement,st=pt===i.INT||pt===i.UNSIGNED_INT||X.gpuType===Ah;if(X.isInterleavedBufferAttribute){let lt=X.data,wt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Qt=X.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Rt=0;Rt<Z.locationSize;Rt++)g(Z.location+Rt,lt.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<Z.locationSize;Rt++)m(Z.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Rt=0;Rt<Z.locationSize;Rt++)b(Z.location+Rt,tt/Z.locationSize,pt,J,wt*yt,(Qt+tt/Z.locationSize*Rt)*yt,st)}else{if(X.isInstancedBufferAttribute){for(let lt=0;lt<Z.locationSize;lt++)g(Z.location+lt,X.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let lt=0;lt<Z.locationSize;lt++)m(Z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let lt=0;lt<Z.locationSize;lt++)b(Z.location+lt,tt/Z.locationSize,pt,J,tt*yt,tt/Z.locationSize*lt*yt,st)}}else if(Y!==void 0){let J=Y[ot];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(Z.location,J);break;case 3:i.vertexAttrib3fv(Z.location,J);break;case 4:i.vertexAttrib4fv(Z.location,J);break;default:i.vertexAttrib1fv(Z.location,J)}}}}_()}function E(){R();for(let L in n){let H=n[L];for(let N in H){let W=H[N];for(let G in W){let nt=W[G];for(let Y in nt)h(nt[Y].object),delete nt[Y];delete W[G]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let N in H){let W=H[N];for(let G in W){let nt=W[G];for(let Y in nt)h(nt[Y].object),delete nt[Y];delete W[G]}}delete n[L.id]}function x(L){for(let H in n){let N=n[H];for(let W in N){let G=N[W];if(G[L.id]===void 0)continue;let nt=G[L.id];for(let Y in nt)h(nt[Y].object),delete nt[Y];delete G[L.id]}}}function S(L){for(let H in n){let N=n[H],W=L.isInstancedMesh===!0?L.id:0,G=N[W];if(G!==void 0){for(let nt in G){let Y=G[nt];for(let ot in Y)h(Y[ot].object),delete Y[ot];delete G[nt]}delete N[W],Object.keys(N).length===0&&delete n[H]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function iM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ti&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ii&&x!==Xn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:y}}function rM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ki,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,d){let u=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||u===null||u.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,b=_*4,M=g.clippingState||null;l.value=M,M=h(u,f,b,d);for(let E=0;E!==b;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,d,u){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,u!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==v;++b,M+=4)a.copy(p[b]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var B0=256,aM=3,oM=20,sg=256,rg=16,lM=3,cM=new U,hM=new bt,mu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new du(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=cM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,u=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(hM));let m=new Xa(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=u,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(B0,Al(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===sr?this._setSize(t.image.length===0?B0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pu(t,!1,!1),n=Math.log2(t)-aM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uM(),this._integrationMaterial=fM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-lM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function uM(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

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
	`)}function fM(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rg}},`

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
	`)}function dM(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oM}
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
	`)}function pM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===vl||d===yl)if(t.has(f)){let u=t.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let v=new Il(u.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,u=d===vl||d===yl,v=d===Ps||d===sr;if(u||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new mu(i)),m=u?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return u&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new mu(i)),m=u?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===vl?f.mapping=Ps:d===yl&&(f.mapping=sr),f}function l(f){let d=0,u=6;for(let v=0;v<u;v++)f[v]!==void 0&&d++;return d===u}function c(f){let d=f.target;d.removeEventListener("dispose",c);let u=t.get(d);u!==void 0&&(t.delete(d),u.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let u=e.get(d);u!==void 0&&(e.delete(d),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function mM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function gM(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let v=r.get(u);v&&(t.remove(v),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(u){let v=u.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function p(u){let v=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,b=m.count>=65535?Fa:qs,M=new b(Math.ceil(_/3)*6,1),E=M.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,R=0;S<_;S+=3){let A=x[S+0],L=x[S+1],H=x[S+2];E[R++]=A,E[R++]=L,E[R++]=L,E[R++]=H,E[R++]=H,E[R++]=A}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let R=x+0,A=x+1,L=x+2;E[S++]=R,E[S++]=A,E[S++]=A,E[S++]=L,E[S++]=L,E[S++]=R}}M.version=g;let y=r.get(u);y&&t.remove(y),r.set(u,M)}function f(u){let v=r.get(u);if(v){let m=u.index;m!==null&&v.version<m.version&&p(u)}else p(u);return r.get(u)}function d(){for(let u in s){let v=s[u].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function xM(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,p*a,d),e.update(f,n,d))}function h(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yM(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==p){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),u===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*E*4*p),x=new $o(y,M,E,p);x.type=Xn,x.needsUpdate=!0;let S=b*4;for(let A=0;A<p;A++){let L=m[A],H=g[A],N=_[A],W=M*E*4*A;for(let G=0;G<L.count;G++){let nt=G*S;d===!0&&(s.fromBufferAttribute(L,G),y[W+nt+0]=s.x,y[W+nt+1]=s.y,y[W+nt+2]=s.z,y[W+nt+3]=0),u===!0&&(s.fromBufferAttribute(H,G),y[W+nt+4]=s.x,y[W+nt+5]=s.y,y[W+nt+6]=s.z,y[W+nt+7]=0),v===!0&&(s.fromBufferAttribute(N,G),y[W+nt+8]=s.x,y[W+nt+9]=s.y,y[W+nt+10]=s.z,y[W+nt+11]=N.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new gt(M,E)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let u=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _M(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var MM={[ad]:"LINEAR_TONE_MAPPING",[od]:"REINHARD_TONE_MAPPING",[ld]:"CINEON_TONE_MAPPING",[cd]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[fd]:"NEUTRAL_TONE_MAPPING",[hd]:"CUSTOM_TONE_MAPPING"};function bM(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let p=new hh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(h,p),d=new kr(-1,1,1,-1,0,1),u=null,v=null,m=!1,g,_=null,b=[],M=!1,E=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(y,x)}},this.setEffects=function(y){b=y,M=b.length>0&&b[0].isRenderPass===!0;let x=a.width,S=a.height;b.length>0&&o===null&&(o=new ln(x,S,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(x,S,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ts(x,S),r===!0&&(c.format=is,c.type=Wr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<b.length;A++){let L=b[A];L.setSize&&L.setSize(x,S),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===Ei&&b.length===0)return!1;if(_=x,x!==null){let S=x.width,R=x.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Ei,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let R=a,A=o;for(let L=0;L<b.length;L++){let H=b[L];H.enabled!==!1&&(H.render(y,A,R,S),H.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(u!==y.outputColorSpace||v!==y.toneMapping){u=y.outputColorSpace,v=y.toneMapping,p.defines={},Ee.getTransfer(u)===Oe&&(p.defines.SRGB_TRANSFER="");let L=MM[v];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var ag=new Qn,og=new Ts(1,1),lg=new el(1),cg=new $o,hg=new nh,ug=new tl,z0=[],k0=[],H0=new Float32Array(16),G0=new Float32Array(9),V0=new Float32Array(4);function Ja(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xu(i,t){let e=k0[t];e===void 0&&(e=new Int32Array(t),k0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function SM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function AM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;V0.set(n),i.uniformMatrix2fv(this.addr,!1,V0),Rn(e,n)}}function RM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;G0.set(n),i.uniformMatrix3fv(this.addr,!1,G0),Rn(e,n)}}function CM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;H0.set(n),i.uniformMatrix4fv(this.addr,!1,H0),Rn(e,n)}}function PM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function IM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function LM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function DM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function NM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function UM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function FM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function OM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function vu(i){return i.version===0&&(i.compareFunction=Sd,i.needsUpdate=!0),i}function BM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vu(og):r=ag,e.setTexture2D(t||r,s)}function zM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hg,s)}function kM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vu(lg):r=ug,e.setTextureCube(t||r,s)}function HM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cg,s)}function GM(i){switch(i){case 5126:return SM;case 35664:return wM;case 35665:return EM;case 35666:return TM;case 35674:return AM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return PM;case 35667:case 35671:return IM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return NM;case 36294:return UM;case 36295:return FM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return HM}}function VM(i,t){i.uniform1fv(this.addr,t)}function WM(i,t){let e=Ja(t,this.size,2);i.uniform2fv(this.addr,e)}function XM(i,t){let e=Ja(t,this.size,3);i.uniform3fv(this.addr,e)}function qM(i,t){let e=Ja(t,this.size,4);i.uniform4fv(this.addr,e)}function $M(i,t){let e=Ja(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function YM(i,t){let e=Ja(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ZM(i,t){let e=Ja(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function JM(i,t){i.uniform1iv(this.addr,t)}function KM(i,t){i.uniform2iv(this.addr,t)}function jM(i,t){i.uniform3iv(this.addr,t)}function QM(i,t){i.uniform4iv(this.addr,t)}function tb(i,t){i.uniform1uiv(this.addr,t)}function eb(i,t){i.uniform2uiv(this.addr,t)}function nb(i,t){i.uniform3uiv(this.addr,t)}function ib(i,t){i.uniform4uiv(this.addr,t)}function sb(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vu(og):a=ag;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rb(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hg,r[a])}function ab(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vu(lg):a=ug;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ob(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cg,r[a])}function lb(i){switch(i){case 5126:return VM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return $M;case 35675:return YM;case 35676:return ZM;case 5124:case 35670:return JM;case 35667:case 35671:return KM;case 35668:case 35672:return jM;case 35669:case 35673:return QM;case 5125:return tb;case 36294:return eb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return ob}}var Gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=GM(e.type)}},Vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lb(e.type)}},Wd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zd=/(\w+)(\])?(\[|\.)?/g;function W0(i,t){i.seq.push(t),i.map[t.id]=t}function cb(i,t,e){let n=i.name,s=n.length;for(zd.lastIndex=0;;){let r=zd.exec(n),a=zd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){W0(e,c===void 0?new Gd(o,i,t):new Vd(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Wd(o),W0(e,p)),e=p}}}var Ya=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function X0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hb=37297,ub=0;function fb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var q0=new he;function db(i){Ee._getMatrix(q0,Ee.workingColorSpace,i);let t=`mat3( ${q0.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Wo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fb(i.getShaderSource(t),o)}else return r}function pb(i,t){let e=db(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mb={[ad]:"Linear",[od]:"Reinhard",[ld]:"Cineon",[cd]:"ACESFilmic",[ud]:"AgX",[fd]:"Neutral",[hd]:"Custom"};function gb(i,t){let e=mb[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fu=new U;function xb(){Ee.getLuminanceCoefficients(fu);let i=fu.x.toFixed(4),t=fu.y.toFixed(4),e=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function yb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _b(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pl(i){return i!==""}function Y0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Z0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(i){return i.replace(Mb,bb)}function bb(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xd(e)}var Sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(i){return i.replace(Sb,wb)}function wb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Eb={[Hr]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function Tb(i){return Eb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ab={[sr]:"ENVMAP_MODE_REFRACTION"};function Rb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ab[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cb={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[u0]:"ENVMAP_BLENDING_MIX",[f0]:"ENVMAP_BLENDING_ADD"};function Pb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cb[i.combine]||"ENVMAP_BLENDING_NONE"}function Ib(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rb(e),p=Pb(e),f=vb(e),d=yb(r),u=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pl).join(`
`),m.length>0&&(m+=`
`)):(v=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),m=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ei?gb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,pb("linearToOutputTexel",e.outputColorSpace),xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pl).join(`
`)),a=Xd(a),a=Y0(a,e),a=Z0(a,e),o=Xd(o),o=Y0(o,e),o=Z0(o,e),a=J0(a),o=J0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,b=g+m+o,M=X0(s,s.VERTEX_SHADER,_),E=X0(s,s.FRAGMENT_SHADER,b);s.attachShader(u,M),s.attachShader(u,E),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function y(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(u)||"",H=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(E)||"",W=L.trim(),G=H.trim(),nt=N.trim(),Y=!0,ot=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,M,E);else{let Z=$0(s,M,"vertex"),X=$0(s,E,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+Z+`
`+X)}else W!==""?ee("WebGLProgram: Program Info Log:",W):(G===""||nt==="")&&(ot=!1);ot&&(A.diagnostics={runnable:Y,programLog:W,vertexShader:{log:G,prefix:v},fragmentShader:{log:nt,prefix:m}})}s.deleteShader(M),s.deleteShader(E),x=new Ya(s,u),S=_b(s,u)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(u,hb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ub++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=E,this}var Lb=0,qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $d(t),e.set(t,n)),n}},$d=class{constructor(t){this.id=Lb++,this.code=t,this.usedTimes=0}};function Db(i){return i===rr||i===wl||i===El}function Nb(i,t,e,n,s,r){let a=new Yo,o=new qd,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,S,R,A,L,H){let N=A.fog,W=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,nt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||G,nt),ot=f[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let X=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,J=X!==void 0?X.length:0,tt=0;W.morphAttributes.position!==void 0&&(tt=1),W.morphAttributes.normal!==void 0&&(tt=2),W.morphAttributes.color!==void 0&&(tt=3);let xt,q,pt,yt;if(ot){let Lt=as[ot];xt=Lt.vertexShader,q=Lt.fragmentShader}else{xt=x.vertexShader,q=x.fragmentShader;let Lt=o.getVertexShaderStage(x),Ft=o.getFragmentShaderStage(x);o.update(x,Lt,Ft),pt=Lt.id,yt=Ft.id}let st=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),wt=L.isInstancedMesh===!0,Qt=L.isBatchedMesh===!0,Rt=!!x.map,It=!!x.matcap,oe=!!Y,ht=oe&&Y.isPMREMTexture===!0,Et=!!x.aoMap,St=!!x.lightMap,Nt=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,Jt=!!x.displacementMap,zt=!!x.emissiveMap,ie=!!x.metalnessMap,pe=!!x.roughnessMap,be=x.anisotropy>0,B=x.clearcoat>0,Ke=x.diffuseRoughness>0,fe=x.dispersion>0,Ie=x.retroreflectivity>0,Tt=x.iridescence>0,De=x.sheen>0,Ht=x.transmission>0,kt=be&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,w=B&&!!x.clearcoatNormalMap,j=B&&!!x.clearcoatRoughnessMap,vt=Ke&&!!x.diffuseRoughnessMap,ct=Tt&&!!x.iridescenceMap,At=Tt&&!!x.iridescenceThicknessMap,D=De&&!!x.sheenColorMap,F=De&&!!x.sheenRoughnessMap,$=!!x.specularMap,at=!!x.specularColorMap,ut=!!x.specularIntensityMap,P=Ht&&!!x.transmissionMap,K=Ht&&!!x.thicknessMap,it=!!x.gradientMap,ft=!!x.alphaMap,dt=x.alphaTest>0,Mt=!!x.alphaHash,$t=!!x.extensions,mt=Ei;x.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(mt=i.toneMapping);let ce=ht?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Gt={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:xt,fragmentShader:q,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:Qt,batchingColor:Qt&&L._colorsTexture!==null,instancing:wt,instancingColor:wt&&L.instanceColor!==null,instancingMorph:wt&&L.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:It,envMap:oe,envMapMode:oe&&Y.mapping,envMapPMREM:ht,envMapMaxLod:ht?ce.length-1:null,envMapSize:ht?ce[0].width:null,aoMap:Et,lightMap:St,bumpMap:Nt,normalMap:_t,displacementMap:Jt,emissiveMap:zt,normalMapObjectSpace:_t&&x.normalMapType===g0,normalMapTangentSpace:_t&&x.normalMapType===Tl,packedNormalMap:_t&&x.normalMapType===Tl&&Db(x.normalMap.format),metalnessMap:ie,roughnessMap:pe,anisotropy:be,anisotropyMap:kt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Ke,diffuseRoughnessMap:vt,dispersion:fe,retroreflection:Ie,iridescence:Tt,iridescenceMap:ct,iridescenceThicknessMap:At,sheen:De,sheenColorMap:D,sheenRoughnessMap:F,specularMap:$,specularColorMap:at,specularIntensityMap:ut,transmission:Ht,transmissionMap:P,thicknessMap:K,gradientMap:it,opaque:x.transparent===!1&&x.blending===Cs&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:dt,alphaHash:Mt,combine:x.combine,mapUv:Rt&&d(x.map.channel),aoMapUv:Et&&d(x.aoMap.channel),lightMapUv:St&&d(x.lightMap.channel),bumpMapUv:Nt&&d(x.bumpMap.channel),normalMapUv:_t&&d(x.normalMap.channel),displacementMapUv:Jt&&d(x.displacementMap.channel),emissiveMapUv:zt&&d(x.emissiveMap.channel),metalnessMapUv:ie&&d(x.metalnessMap.channel),roughnessMapUv:pe&&d(x.roughnessMap.channel),anisotropyMapUv:kt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:D&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:F&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:at&&d(x.specularColorMap.channel),specularIntensityMapUv:ut&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_t||be),vertexNormals:!!W.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(Rt||ft),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||W.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:tt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&Ee.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ue,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],R;if(S){let A=as[S];R=qr.clone(A.uniforms)}else R=x.uniforms;return R}function b(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Ib(i,S,x,s),c.push(R),h.set(S,R)),R}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function y(){o.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:y}}function Ub(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function j0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Q0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,u,v,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:u,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=u,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,u,v,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(f,d,u,v,m,g);u.transmission>0?n.push(b):u.transparent===!0?s.push(b):e.push(b)}function c(f,d,u,v,m,g){let _=o(f,d,u,v,m,g);u.transmission>0?n.unshift(_):u.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Fb),n.length>1&&n.sort(d||j0),s.length>1&&s.sort(d||j0)}function p(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Ob(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Q0,i.set(n,[a])):s>=r.length?(a=new Q0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new bt};break;case"SpotLight":e={position:new U,direction:new U,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function zb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kb=0;function Hb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gb(i){let t=new Bb,e=zb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new ae,a=new ae;function o(c){let h=0,p=0,f=0,d=0,u=0,v=0,m=0,g=0,_=0,b=0,M=0,E=0,y=0,x=0,S=0,R=0;c.sort(Hb);for(let L=0,H=c.length;L<H;L++){let N=c[L],W=N.color,G=N.intensity,nt=N.distance,Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===rr?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=W.r*G,p+=W.g*G,f+=W.b*G;else if(N.isSunLight){let ot=t.get(N);if(ot.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Z=N.shadow,X=e.get(N);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[u]=X,n.sunShadowMap[u]=Y;let J=Z.getViewportCount();for(let tt=0;tt<J;tt++)n.sunShadowMatrix[v+tt]=Z.getMatrix(tt),n.sunShadowCascade[v+tt]=Z._cascadeData[tt];v+=J,u++}n.sun[d]=ot,d++}else if(N.isDirectionalLight){let ot=t.get(N);if(ot.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Z=N.shadow,X=e.get(N);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=ot,m++}else if(N.isSpotLight){let ot=t.get(N);ot.position.setFromMatrixPosition(N.matrixWorld),ot.color.copy(W).multiplyScalar(G),ot.distance=nt,ot.coneCos=Math.cos(N.angle),ot.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ot.decay=N.decay,n.spot[_]=ot;let Z=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,Z.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[_]=Z.matrix,N.castShadow){let X=e.get(N);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=Y,x++}_++}else if(N.isRectAreaLight){let ot=t.get(N);ot.color.copy(W).multiplyScalar(G),ot.halfWidth.set(N.width*.5,0,0),ot.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=ot,b++}else if(N.isPointLight){let ot=t.get(N);if(ot.color.copy(N.color).multiplyScalar(N.intensity),ot.distance=N.distance,ot.decay=N.decay,N.castShadow){let Z=N.shadow,X=e.get(N);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,X.shadowCameraNear=Z.camera.near,X.shadowCameraFar=Z.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=ot,g++}else if(N.isHemisphereLight){let ot=t.get(N);ot.skyColor.copy(N.color).multiplyScalar(G),ot.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[M]=ot,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==b||A.hemiLength!==M||A.numSunShadows!==u||A.numDirectionalShadows!==E||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=b,A.hemiLength=M,A.numSunShadows=u,A.numDirectionalShadows=E,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=S,n.version=kb++)}function l(c,h){let p=0,f=0,d=0,u=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=n.spot[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(M.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function tg(i){let t=new Gb(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vb(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tg(i),t.set(s,[o])):r>=a.length?(o=new tg(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xb=`uniform sampler2D shadow_pass;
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
}`,qb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],$b=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],eg=new ae,Cl=new U,kd=new U;function Yb(i,t,e){let n=new Ys,s=new gt,r=new gt,a=new Me,o=new uh,l=new fh,c={},h=e.maxTextureSize,p={[ir]:En,[En]:ir,[Ue]:Ue},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Wb,fragmentShader:Xb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let u=new ve;u.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(u,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let g=this.type;this.render=function(y,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===qm&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Rs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(G=>G.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,G=y.length;W<G;W++){let nt=y[W],Y=nt.shadow;if(Y===void 0){ee("WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ot=Y.getFrameExtents();s.multiply(ot),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,Y.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||N===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===qa){if(nt.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ln(s.x,s.y,{format:rr,type:Tn,minFilter:jn,magFilter:jn,generateMipmaps:!1}),Y.map.texture.name=nt.name+".shadowMap",Y.map.depthTexture=new Ts(s.x,s.y,Xn),Y.map.depthTexture.name=nt.name+".shadowMapDepth",Y.map.depthTexture.format=es,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=on,Y.map.depthTexture.magFilter=on}else nt.isPointLight?(Y.map=new Il(s.x),Y.map.depthTexture=new el(s.x,Wi)):(Y.map=new ln(s.x,s.y),Y.map.depthTexture=new Ts(s.x,s.y,Wi)),Y.map.depthTexture.name=nt.name+".shadowMap",Y.map.depthTexture.format=es,this.type===Hr?(Y.map.depthTexture.compareFunction=Z?bd:Md,Y.map.depthTexture.minFilter=jn,Y.map.depthTexture.magFilter=jn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=on,Y.map.depthTexture.magFilter=on);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let X=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();nt.isPointLight!==!0&&Y.updateMatrices(nt,S);let J=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let tt=0;tt<X;tt++){let xt=Y.getCamera(tt);if(nt.isPointLight){let q=Y.camera,pt=Y.matrix,yt=nt.distance||q.far;yt!==q.far&&(q.far=yt,q.updateProjectionMatrix()),Cl.setFromMatrixPosition(nt.matrixWorld),q.position.copy(Cl),kd.copy(q.position),kd.add(qb[tt]),q.up.copy($b[tt]),q.lookAt(kd),q.updateMatrixWorld(),pt.makeTranslation(-Cl.x,-Cl.y,-Cl.z),eg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(eg,q.coordinateSystem,q.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(Y.map),i.clear());let q=Y.getViewport(tt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),H.viewport(a)}n=Y.getFrustum(tt),M(x,S,xt,nt,J,this.type)}Y.isPointLightShadow!==!0&&this.type===qa&&_(Y,S),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,L)};function _(y,x){let S=t.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new ln(s.x,s.y,{format:rr,type:Tn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function b(y,x,S,R){let A=null,L=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=A.uuid,N=x.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let G=W[N];G===void 0&&(G=A.clone(),W[N]=G,x.addEventListener("dispose",E)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,R===qa?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:p[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=S}return A}function M(y,x,S,R,A,L){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===qa)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let W=t.update(y),G=y.material;if(Array.isArray(G)){let nt=W.groups;for(let Y=0,ot=nt.length;Y<ot;Y++){let Z=nt[Y],X=G[Z.materialIndex];if(X&&X.visible){let J=b(y,X,R,L);y.onBeforeShadow(i,y,x,S,W,J,Z),i.renderBufferDirect(S,null,W,J,y,Z),y.onAfterShadow(i,y,x,S,W,J,Z)}}}else if(G.visible){let nt=b(y,G,R,L);y.onBeforeShadow(i,y,x,S,W,nt,null),i.renderBufferDirect(S,null,W,nt,y,null),y.onAfterShadow(i,y,x,S,W,nt,null)}}let N=y.children;for(let W=0,G=N.length;W<G;W++)M(N[W],x,S,R,A,L)}function E(y){y.target.removeEventListener("dispose",E);for(let S in c){let R=c[S],A=y.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Zb(i,t){function e(){let P=!1,K=new Me,it=null,ft=new Me(0,0,0,0);return{setMask:function(dt){it!==dt&&!P&&(i.colorMask(dt,dt,dt,dt),it=dt)},setLocked:function(dt){P=dt},setClear:function(dt,Mt,$t,mt,ce){ce===!0&&(dt*=mt,Mt*=mt,$t*=mt),K.set(dt,Mt,$t,mt),ft.equals(K)===!1&&(i.clearColor(dt,Mt,$t,mt),ft.copy(K))},reset:function(){P=!1,it=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,it=null,ft=null,dt=null;return{setReversed:function(Mt){if(K!==Mt){let $t=t.get("EXT_clip_control");Mt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=Mt;let mt=dt;dt=null,this.setClear(mt)}},getReversed:function(){return K},setTest:function(Mt){Mt?lt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(Mt){it!==Mt&&!P&&(i.depthMask(Mt),it=Mt)},setFunc:function(Mt){if(K&&(Mt=T0[Mt]),ft!==Mt){switch(Mt){case Xc:i.depthFunc(i.NEVER);break;case qc:i.depthFunc(i.ALWAYS);break;case $c:i.depthFunc(i.LESS);break;case Ca:i.depthFunc(i.LEQUAL);break;case Yc:i.depthFunc(i.EQUAL);break;case Zc:i.depthFunc(i.GEQUAL);break;case Jc:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){dt!==Mt&&(dt=Mt,K&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){P=!1,it=null,ft=null,dt=null,K=!1}}}function s(){let P=!1,K=null,it=null,ft=null,dt=null,Mt=null,$t=null,mt=null,ce=null;return{setTest:function(Gt){P||(Gt?lt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Gt){K!==Gt&&!P&&(i.stencilMask(Gt),K=Gt)},setFunc:function(Gt,Lt,Ft){(it!==Gt||ft!==Lt||dt!==Ft)&&(i.stencilFunc(Gt,Lt,Ft),it=Gt,ft=Lt,dt=Ft)},setOp:function(Gt,Lt,Ft){(Mt!==Gt||$t!==Lt||mt!==Ft)&&(i.stencilOp(Gt,Lt,Ft),Mt=Gt,$t=Lt,mt=Ft)},setLocked:function(Gt){P=Gt},setClear:function(Gt){ce!==Gt&&(i.clearStencil(Gt),ce=Gt)},reset:function(){P=!1,K=null,it=null,ft=null,dt=null,Mt=null,$t=null,mt=null,ce=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},f={},d=new WeakMap,u=[],v=null,m=!1,g=null,_=null,b=null,M=null,E=null,y=null,x=null,S=new bt(0,0,0),R=0,A=!1,L=null,H=null,N=null,W=null,G=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ot=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=ot>=2);let X=null,J={},tt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),q=new Me().fromArray(tt),pt=new Me().fromArray(xt);function yt(P,K,it,ft){let dt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(P,Mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<it;$t++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(K+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return Mt}let st={};st[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ca),_t(!1),Jt(ed),lt(i.CULL_FACE),St(Rs);function lt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function wt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Qt(P,K){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[P]===K?!1:(i.bindFramebuffer(P,K),f[P]=K,!0)}function Rt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function It(P,K){let it=u,ft=!1;if(P){it=d.get(K),it===void 0&&(it=[],d.set(K,it));let dt=P.textures;if(it.length!==dt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,$t=dt.length;Mt<$t;Mt++)it[Mt]=i.COLOR_ATTACHMENT0+Mt;it.length=dt.length,ft=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ft=!0);ft&&i.drawBuffers(it)}function oe(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let ht={[Gr]:i.FUNC_ADD,[Ym]:i.FUNC_SUBTRACT,[Zm]:i.FUNC_REVERSE_SUBTRACT};ht[Jm]=i.MIN,ht[Km]=i.MAX;let Et={[jm]:i.ZERO,[Qm]:i.ONE,[t0]:i.SRC_COLOR,[sd]:i.SRC_ALPHA,[a0]:i.SRC_ALPHA_SATURATE,[s0]:i.DST_COLOR,[n0]:i.DST_ALPHA,[e0]:i.ONE_MINUS_SRC_COLOR,[rd]:i.ONE_MINUS_SRC_ALPHA,[r0]:i.ONE_MINUS_DST_COLOR,[i0]:i.ONE_MINUS_DST_ALPHA,[o0]:i.CONSTANT_COLOR,[l0]:i.ONE_MINUS_CONSTANT_COLOR,[c0]:i.CONSTANT_ALPHA,[h0]:i.ONE_MINUS_CONSTANT_ALPHA};function St(P,K,it,ft,dt,Mt,$t,mt,ce,Gt){if(P===Rs){m===!0&&(wt(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),P!==$m){if(P!==g||Gt!==A){if((_!==Gr||E!==Gr)&&(i.blendEquation(i.FUNC_ADD),_=Gr,E=Gr),Gt)switch(P){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",P);break}else switch(P){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nd:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",P);break}b=null,M=null,y=null,x=null,S.set(0,0,0),R=0,g=P,A=Gt}return}dt=dt||K,Mt=Mt||it,$t=$t||ft,(K!==_||dt!==E)&&(i.blendEquationSeparate(ht[K],ht[dt]),_=K,E=dt),(it!==b||ft!==M||Mt!==y||$t!==x)&&(i.blendFuncSeparate(Et[it],Et[ft],Et[Mt],Et[$t]),b=it,M=ft,y=Mt,x=$t),(mt.equals(S)===!1||ce!==R)&&(i.blendColor(mt.r,mt.g,mt.b,ce),S.copy(mt),R=ce),g=P,A=!1}function Nt(P,K){P.side===Ue?wt(i.CULL_FACE):lt(i.CULL_FACE);let it=P.side===En;K&&(it=!it),_t(it),P.blending===Cs&&P.transparent===!1?St(Rs):St(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;o.setTest(ft),ft&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Jt(P){P!==Wm?(lt(i.CULL_FACE),P!==H&&(P===ed?i.cullFace(i.BACK):P===Xm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),H=P}function zt(P){P!==N&&(Y&&i.lineWidth(P),N=P)}function ie(P,K,it){P?(lt(i.POLYGON_OFFSET_FILL),(W!==K||G!==it)&&(W=K,G=it,a.getReversed()&&(K=-K,it=-it),i.polygonOffset(K,it))):wt(i.POLYGON_OFFSET_FILL)}function pe(P){P?lt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function be(P){P===void 0&&(P=i.TEXTURE0+nt-1),X!==P&&(i.activeTexture(P),X=P)}function B(P,K,it){it===void 0&&(X===null?it=i.TEXTURE0+nt-1:it=X);let ft=J[it];ft===void 0&&(ft={type:void 0,texture:void 0},J[it]=ft),(ft.type!==P||ft.texture!==K)&&(X!==it&&(i.activeTexture(it),X=it),i.bindTexture(P,K||st[P]),ft.type=P,ft.texture=K)}function Ke(){let P=J[X];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function De(){try{i.texSubImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){se("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){se("WebGLState:",P)}}function j(){try{i.texImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function vt(){try{i.texImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function ct(P){return p[P]!==void 0?p[P]:i.getParameter(P)}function At(P,K){p[P]!==K&&(i.pixelStorei(P,K),p[P]=K)}function D(P){q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function F(P){pt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pt.copy(P))}function $(P,K){let it=c.get(K);it===void 0&&(it=new WeakMap,c.set(K,it));let ft=it.get(P);ft===void 0&&(ft=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,ft,ft),it.set(P,ft))}function at(P,K,it){let dt=c.get(K).get(P);l[dt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,it),l[dt]=it)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},X=null,J={},f={},l={},d=new WeakMap,u=[],v=null,m=!1,g=null,_=null,b=null,M=null,E=null,y=null,x=null,S=new bt(0,0,0),R=0,A=!1,L=null,H=null,N=null,W=null,G=null,q.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:wt,bindFramebuffer:Qt,getBoundFramebuffer:Rt,drawBuffers:It,useProgram:oe,setBlending:St,setMaterial:Nt,setFlipSided:_t,setCullFace:Jt,setLineWidth:zt,setPolygonOffset:ie,setScissorTest:pe,activeTexture:be,bindTexture:B,unbindTexture:Ke,compressedTexImage2D:fe,compressedTexImage3D:Ie,texImage2D:j,texImage3D:vt,pixelStorei:At,getParameter:ct,updateUBOMapping:$,uniformBlockBinding:at,texStorage2D:C,texStorage3D:w,texSubImage2D:Tt,texSubImage3D:De,compressedTexSubImage2D:Ht,compressedTexSubImage3D:kt,scissor:D,viewport:F,reset:ut}}function Jb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,p=new Set,f,d=new WeakMap,u=new Set,v=new FinalizationRegistry(C=>u.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Xo("canvas")}function _(C,w,j){let vt=1,ct=kt(C);if((ct.width>j||ct.height>j)&&(vt=j/Math.max(ct.width,ct.height)),vt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let At=Math.floor(vt*ct.width),D=Math.floor(vt*ct.height);f===void 0&&(f=g(At,D));let F=w?g(At,D):f;return F.width=At,F.height=D,F.getContext("2d").drawImage(C,0,0,At,D),ee("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+At+"x"+D+")."),F}else return"data"in C&&ee("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),C;return C}function b(C){return C.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,w,j,vt,ct,At=!1){if(C!==null){if(i[C]!==void 0)return i[C];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let D;vt&&(D=t.get("EXT_texture_norm16"),D||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=w;if(w===i.RED&&(j===i.FLOAT&&(F=i.R32F),j===i.HALF_FLOAT&&(F=i.R16F),j===i.UNSIGNED_BYTE&&(F=i.R8),j===i.UNSIGNED_SHORT&&D&&(F=D.R16_EXT),j===i.SHORT&&D&&(F=D.R16_SNORM_EXT)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.R8UI),j===i.UNSIGNED_SHORT&&(F=i.R16UI),j===i.UNSIGNED_INT&&(F=i.R32UI),j===i.BYTE&&(F=i.R8I),j===i.SHORT&&(F=i.R16I),j===i.INT&&(F=i.R32I)),w===i.RG&&(j===i.FLOAT&&(F=i.RG32F),j===i.HALF_FLOAT&&(F=i.RG16F),j===i.UNSIGNED_BYTE&&(F=i.RG8),j===i.UNSIGNED_SHORT&&D&&(F=D.RG16_EXT),j===i.SHORT&&D&&(F=D.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.RG8UI),j===i.UNSIGNED_SHORT&&(F=i.RG16UI),j===i.UNSIGNED_INT&&(F=i.RG32UI),j===i.BYTE&&(F=i.RG8I),j===i.SHORT&&(F=i.RG16I),j===i.INT&&(F=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.RGB8UI),j===i.UNSIGNED_SHORT&&(F=i.RGB16UI),j===i.UNSIGNED_INT&&(F=i.RGB32UI),j===i.BYTE&&(F=i.RGB8I),j===i.SHORT&&(F=i.RGB16I),j===i.INT&&(F=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),j===i.UNSIGNED_INT&&(F=i.RGBA32UI),j===i.BYTE&&(F=i.RGBA8I),j===i.SHORT&&(F=i.RGBA16I),j===i.INT&&(F=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_SHORT&&D&&(F=D.RGB16_EXT),j===i.SHORT&&D&&(F=D.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),w===i.RGBA){let $=At?Wo:Ee.getTransfer(ct);j===i.FLOAT&&(F=i.RGBA32F),j===i.HALF_FLOAT&&(F=i.RGBA16F),j===i.UNSIGNED_BYTE&&(F=$===Oe?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&D&&(F=D.RGBA16_EXT),j===i.SHORT&&D&&(F=D.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function x(C,w){let j;return C?w===null||w===Wi||w===Wr?j=i.DEPTH24_STENCIL8:w===Xn?j=i.DEPTH32F_STENCIL8:w===$a&&(j=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wi||w===Wr?j=i.DEPTH_COMPONENT24:w===Xn?j=i.DEPTH_COMPONENT32F:w===$a&&(j=i.DEPTH_COMPONENT16),j}function S(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==jn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,u.add(w),v.register(C,w,w)}function A(C){let w=n.get(C).__ref;w!==void 0&&(u.delete(w),v.unregister(w))}function L(C){N(C.target)}function H(C){W(C.target)}function N(C){C.removeEventListener("dispose",L),A(C),nt(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function W(C){C.removeEventListener("dispose",H),A(C),ot(C)}function G(){for(let C of u){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?W(w):N(w))}u.clear(),p.clear()}function nt(C){let w=n.get(C);if(w.__webglInit===void 0)return;let j=C.source,vt=d.get(j);if(vt){let ct=vt[w.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&Y(C),Object.keys(vt).length===0&&d.delete(j)}n.remove(C)}function Y(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let j=C.source,vt=d.get(j);delete vt[w.__cacheKey],a.memory.textures--}function ot(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&N(j),C.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(w.__webglFramebuffer[ct]))for(let At=0;At<w.__webglFramebuffer[ct].length;At++)i.deleteFramebuffer(w.__webglFramebuffer[ct][At]);else i.deleteFramebuffer(w.__webglFramebuffer[ct]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ct])}else{if(Array.isArray(w.__webglFramebuffer))for(let ct=0;ct<w.__webglFramebuffer.length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[ct]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ct=0;ct<w.__webglColorRenderbuffer.length;ct++)w.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ct]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let vt=C.textures;for(let ct=0,At=vt.length;ct<At;ct++){let D=n.get(vt[ct]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(vt[ct])}n.remove(C)}let Z=0;function X(){Z=0}function J(){return Z}function tt(C){Z=C}function xt(){let C=Z;return C>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,C}function q(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function pt(C,w){let j=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let vt=C.image;if(vt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{St(j,C,w);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function yt(C,w){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){St(j,C,w);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function st(C,w){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){St(j,C,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function lt(C,w){let j=n.get(C);if(C.version>0&&j.__version!==C.version){Nt(j,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let wt={[Xs]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[jc]:i.MIRRORED_REPEAT},Qt={[on]:i.NEAREST,[Th]:i.NEAREST_MIPMAP_NEAREST,[pd]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[p0]:i.LINEAR_MIPMAP_NEAREST,[Vr]:i.LINEAR_MIPMAP_LINEAR},Rt={[v0]:i.NEVER,[Sd]:i.ALWAYS,[y0]:i.LESS,[Md]:i.LEQUAL,[_0]:i.EQUAL,[bd]:i.GEQUAL,[M0]:i.GREATER,[b0]:i.NOTEQUAL};function It(C,w){let j=w.magFilter,vt=w.minFilter;if(w.type===Xn&&w.format!==es&&w.format!==is&&t.has("OES_texture_float_linear")===!1&&((j!==on||vt!==on&&vt!==Th)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=on,vt=vt!==on&&vt!==jn&&w.mipmaps.length>0?Th:on),i.texParameteri(C,i.TEXTURE_WRAP_S,wt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,wt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,wt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Qt[j]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Qt[vt]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==pd&&w.minFilter!==Vr||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(C,w){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),R(w));let vt=w.source,ct=d.get(vt);ct===void 0&&(ct={},d.set(vt,ct));let At=q(w);if(At!==C.__cacheKey){ct[At]===void 0&&(ct[At]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ct[At].usedTimes++;let D=ct[C.__cacheKey];D!==void 0&&(ct[C.__cacheKey].usedTimes--,D.usedTimes===0&&Y(w)),C.__cacheKey=At,C.__webglTexture=ct[At].texture}return j}function ht(C,w,j){return Math.floor(Math.floor(C/j)/w)}function Et(C,w,j,vt){let At=C.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,vt,w.data);else{At.sort((ut,P)=>ut.start-P.start);let D=0;for(let ut=1;ut<At.length;ut++){let P=At[D],K=At[ut],it=P.start+P.count,ft=ht(K.start,w.width,4),dt=ht(P.start,w.width,4);K.start<=it+1&&ft===dt&&ht(K.start+K.count-1,w.width,4)===ft?P.count=Math.max(P.count,K.start+K.count-P.start):(++D,At[D]=K)}At.length=D+1;let F=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ut=0,P=At.length;ut<P;ut++){let K=At[ut],it=Math.floor(K.start/4),ft=Math.ceil(K.count/4),dt=it%w.width,Mt=Math.floor(it/w.width),$t=ft,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,dt,Mt,$t,mt,j,vt,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,F),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function St(C,w,j){let vt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(vt=i.TEXTURE_3D);let ct=oe(C,w),At=w.source;e.bindTexture(vt,C.__webglTexture,i.TEXTURE0+j);let D=n.get(At);if(At.version!==D.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let mt=Ee.getPrimaries(Ee.workingColorSpace),ce=w.colorSpace===Is?null:Ee.getPrimaries(w.colorSpace),Gt=w.colorSpace===Is||mt===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let $=_(w.image,!1,s.maxTextureSize);$=Ht(w,$);let at=r.convert(w.format,w.colorSpace),ut=r.convert(w.type),P=y(w.internalFormat,at,ut,w.normalized,w.colorSpace,w.isVideoTexture);It(vt,w);let K,it=w.mipmaps,ft=w.isVideoTexture!==!0,dt=D.__version===void 0||ct===!0,Mt=At.dataReady,$t=S(w,$);if(w.isDepthTexture)P=x(w.format===is,w.type),dt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,at,ut,null));else if(w.isDataTexture)if(it.length>0){ft&&dt&&e.texStorage2D(i.TEXTURE_2D,$t,P,it[0].width,it[0].height);for(let mt=0,ce=it.length;mt<ce;mt++)K=it[mt],ft?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,K.width,K.height,at,ut,K.data):e.texImage2D(i.TEXTURE_2D,mt,P,K.width,K.height,0,at,ut,K.data);w.generateMipmaps=!1}else ft?(dt&&e.texStorage2D(i.TEXTURE_2D,$t,P,$.width,$.height),Mt&&Et(w,$,at,ut)):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,at,ut,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,P,it[0].width,it[0].height,$.depth);for(let mt=0,ce=it.length;mt<ce;mt++)if(K=it[mt],w.format!==Ti)if(at!==null)if(ft){if(Mt)if(w.layerUpdates.size>0){let Gt=Dd(K.width,K.height,w.format,w.type);for(let Lt of w.layerUpdates){let Ft=K.data.subarray(Lt*Gt/K.data.BYTES_PER_ELEMENT,(Lt+1)*Gt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Lt,K.width,K.height,1,at,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,K.width,K.height,$.depth,at,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,P,K.width,K.height,$.depth,0,K.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,K.width,K.height,$.depth,at,ut,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,P,K.width,K.height,$.depth,0,at,ut,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&dt&&e.texStorage2D(i.TEXTURE_2D,$t,P,it[0].width,it[0].height);for(let mt=0,ce=it.length;mt<ce;mt++)K=it[mt],w.format!==Ti?at!==null?ft?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,K.width,K.height,at,K.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,P,K.width,K.height,0,K.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,K.width,K.height,at,ut,K.data):e.texImage2D(i.TEXTURE_2D,mt,P,K.width,K.height,0,at,ut,K.data)}else if(w.isDataArrayTexture)if(ft){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,P,$.width,$.height,$.depth),Mt)if(w.layerUpdates.size>0){let mt=Dd($.width,$.height,w.format,w.type);for(let ce of w.layerUpdates){let Gt=$.data.subarray(ce*mt/$.data.BYTES_PER_ELEMENT,(ce+1)*mt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,$.width,$.height,1,at,ut,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,at,ut,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,at,ut,$.data);else if(w.isData3DTexture)ft?(dt&&e.texStorage3D(i.TEXTURE_3D,$t,P,$.width,$.height,$.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,at,ut,$.data)):e.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,at,ut,$.data);else if(w.isFramebufferTexture){if(dt)if(ft)e.texStorage2D(i.TEXTURE_2D,$t,P,$.width,$.height);else{let mt=$.width,ce=$.height;for(let Gt=0;Gt<$t;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,P,mt,ce,0,at,ut,null),mt>>=1,ce>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==mt){mt.appendChild($),p.add(w),mt.onpaint=Ft=>{let te=Ft.changedElements;for(let Se of p)te.includes(Se.image)&&(Se.needsUpdate=!0)},mt.requestPaint();return}let ce;try{ce=mt.getElementImageDefaultSize($)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;mt.requestPaint();return}let Gt=Math.ceil(ce.width),Lt=Math.ceil(ce.height);if(Gt===0||Lt===0)return;(dt||C.__width!==Gt||C.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Gt,C.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Gt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ft&&dt){let mt=kt(it[0]);e.texStorage2D(i.TEXTURE_2D,$t,P,mt.width,mt.height)}for(let mt=0,ce=it.length;mt<ce;mt++)K=it[mt],ft?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,at,ut,K):e.texImage2D(i.TEXTURE_2D,mt,P,at,ut,K);w.generateMipmaps=!1}else if(ft){if(dt){let mt=kt($);e.texStorage2D(i.TEXTURE_2D,$t,P,mt.width,mt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,ut,$)}else e.texImage2D(i.TEXTURE_2D,0,P,at,ut,$);b(w)&&w.mipmapsAutoUpdate===!0&&M(vt),D.__version=At.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Nt(C,w,j){if(w.image.length!==6)return;let vt=oe(C,w),ct=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let At=n.get(ct);if(ct.version!==At.__version||vt===!0){e.activeTexture(i.TEXTURE0+j);let D=Ee.getPrimaries(Ee.workingColorSpace),F=w.colorSpace===Is?null:Ee.getPrimaries(w.colorSpace),$=w.colorSpace===Is||D===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,ut=w.image[0]&&w.image[0].isDataTexture,P=[];for(let Lt=0;Lt<6;Lt++)!at&&!ut?P[Lt]=_(w.image[Lt],!0,s.maxCubemapSize):P[Lt]=ut?w.image[Lt].image:w.image[Lt],P[Lt]=Ht(w,P[Lt]);let K=P[0],it=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),dt=y(w.internalFormat,it,ft,w.normalized,w.colorSpace),Mt=w.isVideoTexture!==!0,$t=At.__version===void 0||vt===!0,mt=ct.dataReady,ce=S(w,K);It(i.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(dt=x(w.format===is,w.type),$t)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,K.width,K.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,dt,K.width,K.height,0,it,ft,null)}else if(at){Mt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,dt,K.width,K.height);for(let Lt=0;Lt<6;Lt++){Gt=P[Lt].mipmaps;for(let Ft=0;Ft<Gt.length;Ft++){let te=Gt[Ft];w.format!==Ti?it!==null?Mt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft,0,0,te.width,te.height,it,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft,dt,te.width,te.height,0,te.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft,0,0,te.width,te.height,it,ft,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft,dt,te.width,te.height,0,it,ft,te.data)}}}else{if(Gt=w.mipmaps,Mt&&$t){Gt.length>0&&ce++;let Lt=kt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,dt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(ut){Mt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,P[Lt].width,P[Lt].height,it,ft,P[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,dt,P[Lt].width,P[Lt].height,0,it,ft,P[Lt].data);for(let Ft=0;Ft<Gt.length;Ft++){let Se=Gt[Ft].image[Lt].image;Mt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft+1,0,0,Se.width,Se.height,it,ft,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft+1,dt,Se.width,Se.height,0,it,ft,Se.data)}}else{Mt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,it,ft,P[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,dt,it,ft,P[Lt]);for(let Ft=0;Ft<Gt.length;Ft++){let te=Gt[Ft];Mt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft+1,0,0,it,ft,te.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft+1,dt,it,ft,te.image[Lt])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),At.__version=ct.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function _t(C,w,j,vt,ct,At){let D=r.convert(j.format,j.colorSpace),F=r.convert(j.type),$=y(j.internalFormat,D,F,j.normalized,j.colorSpace),at=n.get(w),ut=n.get(j);if(ut.__renderTarget=w,!at.__hasExternalTextures){let P=Math.max(1,w.width>>At),K=Math.max(1,w.height>>At);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,At,$,P,K,w.depth,0,D,F,null):e.texImage2D(ct,At,$,P,K,0,D,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ct,ut.__webglTexture,0,Ie(w)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ct,ut.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let vt=w.depthTexture,ct=vt&&vt.isDepthTexture?vt.type:null,At=x(w.stencilBuffer,ct),D=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),At,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),At,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,At,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,C)}else{let vt=w.textures;for(let ct=0;ct<vt.length;ct++){let At=vt[ct],D=r.convert(At.format,At.colorSpace),F=r.convert(At.type),$=y(At.internalFormat,D,F,At.normalized,At.colorSpace);Tt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),$,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(C,w,j){let vt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(w.depthTexture);ct.__renderTarget=w;let At=vt?w.depthTexture.image[0]:w.depthTexture.image;(!ct.__webglTexture||At.width!==w.width||At.height!==w.height)&&(At.width=w.width,At.height=w.height,w.depthTexture.needsUpdate=!0),vt?lt(w.depthTexture,0):pt(w.depthTexture,0);let D=ct.__webglTexture,F=Ie(w),$=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,at=w.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===es)Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,D,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,D,0);else if(w.depthTexture.format===is)Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,D,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,D,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(C){let w=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let vt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),vt){let ct=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,vt.removeEventListener("dispose",ct)};vt.addEventListener("dispose",ct),w.__depthDisposeCallback=ct}w.__boundDepthTexture=vt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let vt=0;vt<6;vt++)zt(w.__webglFramebuffer[vt],C,vt);else C.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],C,0):zt(w.__webglFramebuffer,C,0);else if(j){w.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[vt]),w.__webglDepthbuffer[vt]===void 0)w.__webglDepthbuffer[vt]=i.createRenderbuffer(),Jt(w.__webglDepthbuffer[vt],C,!1);else{let ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,At)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Jt(w.__webglDepthbuffer,C,!1);else{let ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,w,j){let vt=n.get(C);w!==void 0&&_t(vt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&ie(C)}function be(C){let w=C.texture,j=n.get(C),vt=n.get(w);C.addEventListener("dispose",H),R(C);let ct=C.textures,At=C.isWebGLCubeRenderTarget===!0,D=ct.length>1;if(D||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=w.version,a.memory.textures++),At){j.__webglFramebuffer=[];for(let F=0;F<6;F++)if(w.mipmaps.length>0){j.__webglFramebuffer[F]=[];for(let $=0;$<w.mipmaps.length;$++)j.__webglFramebuffer[F][$]=i.createFramebuffer()}else j.__webglFramebuffer[F]=i.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let F=0;F<w.mipmaps.length;F++)j.__webglFramebuffer[F]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(D)for(let F=0,$=ct.length;F<$;F++){let at=n.get(ct[F]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Tt(C)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let F=0;F<ct.length;F++){let $=ct[F];j.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[F]);let at=r.convert($.format,$.colorSpace),ut=r.convert($.type),P=y($.internalFormat,at,ut,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),K=Ie(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,j.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(j.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),It(i.TEXTURE_CUBE_MAP,w);for(let F=0;F<6;F++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)_t(j.__webglFramebuffer[F][$],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,$);else _t(j.__webglFramebuffer[F],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);b(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(D){for(let F=0,$=ct.length;F<$;F++){let at=ct[F],ut=n.get(at),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,ut.__webglTexture),It(P,at),_t(j.__webglFramebuffer,C,at,i.COLOR_ATTACHMENT0+F,P,0),b(at)&&M(P)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,vt.__webglTexture),It(F,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)_t(j.__webglFramebuffer[$],C,w,i.COLOR_ATTACHMENT0,F,$);else _t(j.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,F,0);b(w)?M(F):w.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ie(C)}function B(C){let w=C.textures;for(let j=0,vt=w.length;j<vt;j++){let ct=w[j];if(b(ct)&&ct.mipmapsAutoUpdate===!0){let At=E(C),D=n.get(ct).__webglTexture;e.bindTexture(At,D),M(At),e.unbindTexture()}}}let Ke=[];function fe(C){if(C.samples>0){if(Tt(C)===!1){let w=C.textures,j=C.width,vt=C.height,ct=i.COLOR_BUFFER_BIT,At=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(C),F=w.length>1;if(F)for(let at=0;at<w.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let at=0;at<w.length;at++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[at]);let ut=n.get(w[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,j,vt,0,0,j,vt,ct,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+at),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ke.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let at=0;at<w.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,D.__webglColorRenderbuffer[at]);let ut=n.get(w[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ie(C){return Math.min(s.maxSamples,C.samples)}function Tt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Ht(C,w){let j=C.colorSpace,vt=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==Ur&&j!==Is&&(Ee.getTransfer(j)===Oe?(vt!==Ti||ct!==ii)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",j)),w}function kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=tt,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=st,this.setTextureCube=lt,this.rebindTextures=pe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Tt,this.dispose=G}function Kb(i,t){function e(n,s=Is){let r,a=Ee.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===md)return i.BYTE;if(n===gd)return i.SHORT;if(n===$a)return i.UNSIGNED_SHORT;if(n===Ah)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===yd)return i.ALPHA;if(n===_d)return i.RGB;if(n===Ti)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Ph)return i.RED;if(n===Ih)return i.RED_INTEGER;if(n===rr)return i.RG;if(n===Lh)return i.RG_INTEGER;if(n===Dh)return i.RGBA_INTEGER;if(n===_l||n===Ml||n===bl||n===Sl)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nh||n===Uh||n===Fh||n===Oh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bh||n===zh||n===kh||n===Hh||n===Gh||n===wl||n===Vh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bh||n===zh)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hh)return r.COMPRESSED_R11_EAC;if(n===Gh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wl)return r.COMPRESSED_RG11_EAC;if(n===Vh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wh||n===Xh||n===qh||n===$h||n===Yh||n===Zh||n===Jh||n===Kh||n===jh||n===Qh||n===tu||n===eu||n===nu||n===iu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$h)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===iu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===su||n===ru||n===au)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===su)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ou||n===lu||n===El||n===cu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ou)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qb=`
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

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new nl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:jb,fragmentShader:Qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,d=null,u=null,v=typeof XRWebGLBinding<"u",m=new Yd,g={},_=e.getContextAttributes(),b=null,M=null,E=[],y=[],x=new gt,S=null,R=null,A=new In;A.viewport=new Me;let L=new In;L.viewport=new Me;let H=[A,L],N=new Sh,W=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pt=E[q];return pt===void 0&&(pt=new Na,E[q]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(q){let pt=E[q];return pt===void 0&&(pt=new Na,E[q]=pt),pt.getGripSpace()},this.getHand=function(q){let pt=E[q];return pt===void 0&&(pt=new Na,E[q]=pt),pt.getHandSpace()};function nt(q){let pt=y.indexOf(q.inputSource);if(pt===-1)return;let yt=E[pt];yt!==void 0&&(yt.update(q.inputSource,q.frame,c||a),yt.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ot);for(let q=0;q<E.length;q++){let pt=y[q];pt!==null&&(y[q]=null,E[q].disconnect(pt))}W=null,G=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(b),d=null,f=null,p=null,s=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,st=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?is:es,st=_.stencil?Wr:Wi);let wt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ln(f.textureWidth,f.textureHeight,{format:Ti,type:ii,depthTexture:new Ts(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ln(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(q){for(let pt=0;pt<q.removed.length;pt++){let yt=q.removed[pt],st=y.indexOf(yt);st>=0&&(y[st]=null,E[st].disconnect(yt))}for(let pt=0;pt<q.added.length;pt++){let yt=q.added[pt],st=y.indexOf(yt);if(st===-1){for(let wt=0;wt<E.length;wt++)if(wt>=y.length){y.push(yt),st=wt;break}else if(y[wt]===null){y[wt]=yt,st=wt;break}if(st===-1)break}let lt=E[st];lt&&lt.connect(yt)}}function Z(q,pt){pt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let pt=q.near,yt=q.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),N.near=L.near=A.near=pt,N.far=L.far=A.far=yt,(W!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,G=N.far),N.layers.mask=q.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let st=q.parent,lt=N.cameras;Z(N,st);for(let wt=0;wt<lt.length;wt++)Z(lt[wt],st);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),X(q,N,st)};function X(q,pt,yt){yt===null?q.matrix.copy(pt.matrixWorld):(q.matrix.copy(yt.matrixWorld),q.matrix.invert(),q.matrix.multiply(pt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pt.projectionMatrix),q.projectionMatrixInverse.copy(pt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=La*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(q){return g[q]};let J=null;function tt(q,pt){if(h=pt.getViewerPose(c||a),u=pt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let st=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,st=!0);for(let Rt=0;Rt<yt.length;Rt++){let It=yt[Rt],oe=null;if(d!==null)oe=d.getViewport(It);else{let Et=p.getViewSubImage(f,It);oe=Et.viewport,Rt===0&&(t.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(M))}let ht=H[Rt];ht===void 0&&(ht=new In,ht.layers.enable(Rt),ht.viewport=new Me,H[Rt]=ht),ht.matrix.fromArray(It.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(It.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(oe.x,oe.y,oe.width,oe.height),Rt===0&&(N.matrix.copy(ht.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),st===!0&&N.cameras.push(ht)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Rt=p.getDepthInformation(yt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Rt=0;Rt<yt.length;Rt++){let It=yt[Rt].camera;if(It){let oe=g[It];oe||(oe=new nl,g[It]=oe);let ht=p.getCameraImage(It);oe.sourceTexture=ht}}}}for(let yt=0;yt<E.length;yt++){let st=y[yt],lt=E[yt];st!==null&&lt!==void 0&&lt.update(st,pt,c||a)}J&&J(q,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),u=null}let xt=new ng;xt.setAnimationLoop(tt),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},tS=new ae,fg=new he;fg.set(-1,0,0,0,1,0,0,0,1);function eS(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Pd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,M=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nS(i,t,e,n){let s={},r={};function a(_,b){let M=b.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,b){let M=s[_.id];M===void 0&&(u(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(_,E);let y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let b=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,x=M.length;y<x;y++){let S=M[y];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],y,R,E);else h(S,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,M,E){if(f(_,b,M,E)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let A=x[R],L=v(A,!0);p(A,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function p(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function f(_,b,M,E){let y=_.value,x=b+"_"+M;if(Array.isArray(y)){E[x]===void 0&&(E[x]=[]);let S=E[x],R=!1;for(let A=0;A<y.length;A++)d(y[A],S,A)===!0&&(R=!0);return R}return d(y,E,x)}function d(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let E=b[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function u(_){let b=_.uniforms,M=0,E=16;for(let x=0,S=b.length;x<S;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,L=R.length;A<L;A++){let H=R[A],N=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(b[x])||Array.isArray(H.value),G=M;for(let Y=0,ot=N.length;Y<ot;Y++){let Z=N[Y],X=v(Z,W),J=M%E,tt=J%X.boundary,xt=J+tt;M+=tt,xt!==0&&E-xt<X.storage&&(M+=E-xt),Y===0&&(G=M),M+=X.storage}let nt=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new nt((M-G)/Float32Array.BYTES_PER_ELEMENT),H.__offset=G}}let y=M%E;return y>0&&(M+=E-y),_.__size=M,_.__cache={},this}function v(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var iS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function sS(){return rs===null&&(rs=new Ha(iS,16,16,rr,Tn),rs.name="DFG_LUT",rs.minFilter=jn,rs.magFilter=jn,rs.wrapS=ts,rs.wrapT=ts,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var gu=class{constructor(t={}){let{canvas:e=S0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let v=d,m=new Set([Dh,Lh,Ih]),g=new Set([ii,Wi,$a,Wr,Rh,Ch]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,H=null,N=null,W=null,G=null;this._outputColorSpace=tn;let nt=0,Y=0,ot=null,Z=-1,X=null,J=new Me,tt=new Me,xt=null,q=new bt(0),pt=0,yt=e.width,st=e.height,lt=1,wt=null,Qt=null,Rt=new Me(0,0,yt,st),It=new Me(0,0,yt,st),oe=!1,ht=new Ys,Et=new ih,St=!1,Nt=!1,_t=new ae,Jt=new U,zt=new Me,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function be(){return ot===null?lt:1}let B=n;function Ke(T,V){return e.getContext(T,V)}let fe,Ie,Tt,De,Ht,kt,C,w,j,vt,ct,At,D,F,$,at,ut,P,K,it,ft,dt,Mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),B===null){let V="webgl2";if(B=Ke(V,T),B===null)throw Ke(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),se("WebGLRenderer: "+T.message),T}function $t(){fe=new mM(B),fe.init(),ft=new Kb(B,fe),Ie=new sM(B,fe,t,ft),Tt=new Zb(B,fe),Ie.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),N=B.createFramebuffer(),W=B.createFramebuffer(),G=B.createFramebuffer(),De=new vM(B),Ht=new Ub,kt=new Jb(B,fe,Tt,Ht,Ie,ft,De),C=new pM(A),w=new xv(B),dt=new nM(B,w),j=new gM(B,w,De,dt),vt=new _M(B,j,w,dt,De),P=new yM(B,Ie,kt),$=new rM(Ht),ct=new Nb(A,C,fe,Ie,dt,$),At=new eS(A,Ht),D=new Ob,F=new Vb(fe),ut=new eM(A,C,Tt,vt,u,l),at=new Yb(A,vt,Ie),Mt=new nS(B,De,Ie,Tt),K=new iM(B,fe,De),it=new xM(B,fe,De),De.programs=ct.programs,A.capabilities=Ie,A.extensions=fe,A.properties=Ht,A.renderLists=D,A.shadowMap=at,A.state=Tt,A.info=De}v!==ii&&(R=new bM(v,e.width,e.height,o,s,r));let mt=new Zd(A,B);this.xr=mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(T){T===void 0||T===lt||(lt=T,this.setSize(yt,st,!1))},this.getSize=function(T){return T.set(yt,st)},this.setSize=function(T,V,rt=!0){if(mt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,st=V,e.width=Math.floor(T*lt),e.height=Math.floor(V*lt),rt===!0&&(e.style.width=T+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(yt*lt,st*lt).floor()},this.setDrawingBufferSize=function(T,V,rt){yt=T,st=V,lt=rt,e.width=Math.floor(T*rt),e.height=Math.floor(V*rt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(v===ii){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(Rt)},this.setViewport=function(T,V,rt,Q){T.isVector4?Rt.set(T.x,T.y,T.z,T.w):Rt.set(T,V,rt,Q),Tt.viewport(J.copy(Rt).multiplyScalar(be()).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,V,rt,Q){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,V,rt,Q),Tt.scissor(tt.copy(It).multiplyScalar(be()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(T){Tt.setScissorTest(oe=T)},this.setOpaqueSort=function(T){wt=T},this.setTransparentSort=function(T){Qt=T},this.getClearColor=function(T){return T.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,rt=!0){let Q=0;if(T){let et=!1;if(ot!==null){let Ct=ot.texture.format;et=m.has(Ct)}if(et){let Ct=ot.texture.type,Vt=g.has(Ct),Pt=ut.getClearColor(),Ot=ut.getClearAlpha(),Kt=Pt.r,le=Pt.g,we=Pt.b;Vt?(_[0]=Kt,_[1]=le,_[2]=we,_[3]=Ot,B.clearBufferuiv(B.COLOR,0,_)):(b[0]=Kt,b[1]=le,b[2]=we,b[3]=Ot,B.clearBufferiv(B.COLOR,0,b))}else Q|=B.COLOR_BUFFER_BIT}V&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),R!==null&&R.dispose(),ut.dispose(),D.dispose(),F.dispose(),kt.dispose(),Ht.dispose(),C.dispose(),vt.dispose(),j.dispose(),dt.dispose(),Mt.dispose(),ct.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ci),mt.removeEventListener("sessionend",ca),Ni.stop()};function ce(T){T.preventDefault(),qo("WebGLRenderer: Context Lost."),L=!0}function Gt(){qo("WebGLRenderer: Context Restored."),L=!1;let T=De.autoReset,V=at.enabled,rt=at.autoUpdate,Q=at.needsUpdate,et=at.type;$t(),De.autoReset=T,at.enabled=V,at.autoUpdate=rt,at.needsUpdate=Q,at.type=et}function Lt(T){se("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){let V=T.target;V.removeEventListener("dispose",Ft),te(V)}function te(T){Se(T),Ht.remove(T)}function Se(T){let V=Ht.get(T).programs;V!==void 0&&(V.forEach(function(rt){ct.releaseProgram(rt)}),(T.isShaderMaterial||T.isNodeMaterial)&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,rt,Q,et,Ct){V===null&&(V=ie);let Vt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Pt=F1(T,V,rt,Q,et);Tt.setMaterial(Q,Vt);let Ot=rt.index,Kt=1;if(Q.wireframe===!0){if(Ot=j.getWireframeAttribute(rt),Ot===void 0)return;Kt=2}let le=rt.drawRange,we=rt.attributes.position,qt=le.start*Kt,_e=(le.start+le.count)*Kt;Ct!==null&&(qt=Math.max(qt,Ct.start*Kt),_e=Math.min(_e,(Ct.start+Ct.count)*Kt)),Ot!==null?(qt=Math.max(qt,0),_e=Math.min(_e,Ot.count)):we!=null&&(qt=Math.max(qt,0),_e=Math.min(_e,we.count));let fn=_e-qt;if(fn<0||fn===1/0)return;dt.setup(et,Q,Pt,rt,Ot);let $e,Xe=K;if(Ot!==null&&($e=w.get(Ot),Xe=it,Xe.setIndex($e)),et.isMesh)Q.wireframe===!0?(Tt.setLineWidth(Q.wireframeLinewidth*be()),Xe.setMode(B.LINES)):Xe.setMode(B.TRIANGLES);else if(et.isLine){let Hn=Q.linewidth;Hn===void 0&&(Hn=1),Tt.setLineWidth(Hn*be()),et.isLineSegments?Xe.setMode(B.LINES):et.isLineLoop?Xe.setMode(B.LINE_LOOP):Xe.setMode(B.LINE_STRIP)}else et.isPoints?Xe.setMode(B.POINTS):et.isSprite&&Xe.setMode(B.TRIANGLES);if(et.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Xe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Hn=et._multiDrawStarts,Wt=et._multiDrawCounts,Jn=et._multiDrawCount,Ne=Ot?w.get(Ot).bytesPerElement:1,Ar=Ht.get(Q).currentProgram.getUniforms();for(let Gn=0;Gn<Jn;Gn++)Ar.setValue(B,"_gl_DrawID",Gn),Xe.render(Hn[Gn]/Ne,Wt[Gn])}else if(et.isInstancedMesh)Xe.renderInstances(qt,fn,et.count);else if(rt.isInstancedBufferGeometry){let Hn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Wt=Math.min(rt.instanceCount,Hn);Xe.renderInstances(qt,fn,Wt)}else Xe.render(qt,fn)};function Zn(T,V,rt,Q){H!==null&&T.isNodeMaterial&&H.setObject(Q,T),St===!0&&$.setState(T,rt,!1),T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,To(T,V,Q),T.side=ir,T.needsUpdate=!0,To(T,V,Q),T.side=Ue):To(T,V,Q)}this.compile=function(T,V,rt=null){rt===null&&(rt=T),H!==null&&H.renderStart(T,V,rt),y=F.get(rt),y.init(V),S.push(y),rt.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),T!==rt&&T.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),y.setupLights(),H!==null&&H.updateLights(y.state.lightsArray),Nt=this.localClippingEnabled,St=$.init(this.clippingPlanes,Nt),St===!0&&$.setGlobalState(this.clippingPlanes,V),H!==null&&at.render(y.state.shadowsArray,rt,V);let Q=new Set;return T.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Ct=et.material;if(Ct)if(Array.isArray(Ct))for(let Vt=0;Vt<Ct.length;Vt++){let Pt=Ct[Vt];Zn(Pt,rt,V,et),Q.add(Pt)}else Zn(Ct,rt,V,et),Q.add(Ct)}),y=S.pop(),H!==null&&H.renderEnd(),Q},this.compileAsync=function(T,V,rt=null){let Q=this.compile(T,V,rt);return new Promise(et=>{function Ct(){if(Q.forEach(function(Vt){let Ot=Ht.get(Vt).currentProgram;(Ot===void 0||Ot.isReady())&&Q.delete(Vt)}),Q.size===0){et(T);return}setTimeout(Ct,10)}fe.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let On=null;function Di(T){On&&On(T)}function ci(){Ni.stop()}function ca(){Ni.start()}let Ni=new ng;Ni.setAnimationLoop(Di),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){On=T,mt.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},mt.addEventListener("sessionstart",ci),mt.addEventListener("sessionend",ca),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(T,V);let rt=mt.enabled===!0&&mt.isPresenting===!0,Q=R!==null&&(ot===null||rt)&&R.begin(A,ot);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,V,ot),y=F.get(T,S.length),y.init(V),y.state.textureUnits=kt.getTextureUnits(),S.push(y),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Et.setFromArrayCamera(V):ht.setFromProjectionMatrix(_t,bi,V.reversedDepth),Nt=this.localClippingEnabled,St=$.init(this.clippingPlanes,Nt),E=D.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Vt=A.xr.getDepthSensingMesh();Vt!==null&&xs(Vt,V,-1/0,A.sortObjects)}xs(T,V,0,A.sortObjects),E.finish(),H!==null&&H.updateLights(y.state.lightsArray),A.sortObjects===!0&&E.sort(wt,Qt),pe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,pe&&ut.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),St===!0&&$.beginShadows();let et=y.state.shadowsArray;if(at.render(et,T,V),St===!0&&$.endShadows(),(Q&&R.hasRenderPass())===!1){let Vt=E.opaque,Pt=E.transmissive;if(y.setupLights(),V.isArrayCamera){let Ot=V.cameras;if(Pt.length>0)for(let Kt=0,le=Ot.length;Kt<le;Kt++){let we=Ot[Kt];qp(Vt,Pt,T,we)}pe&&ut.render(T);for(let Kt=0,le=Ot.length;Kt<le;Kt++){let we=Ot[Kt];Eo(E,T,we,we.viewport)}}else Pt.length>0&&qp(Vt,Pt,T,V),pe&&ut.render(T),Eo(E,T,V)}ot!==null&&Y===0&&(kt.updateMultisampleRenderTarget(ot),kt.updateRenderTargetMipmap(ot)),Q&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,V),dt.resetDefaultState(),Z=-1,X=null,S.pop(),S.length>0?(y=S[S.length-1],kt.setTextureUnits(y.state.textureUnits),St===!0&&$.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,H!==null&&H.renderEnd()};function xs(T,V,rt,Q){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)rt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Vt=V.isArrayCamera?Et:ht;if(!T.frustumCulled||T.intersectsFrustum(Vt)){Q&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let Pt=vt.update(T),Ot=T.material;Ot.visible&&E.push(T,Pt,Ot,rt,zt.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Vt=V.isArrayCamera?Et:ht;if(!T.frustumCulled||T.intersectsFrustum(Vt)){let Pt=vt.update(T),Ot=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),zt.copy(Pt.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(Ot)){let Kt=Pt.groups;for(let le=0,we=Kt.length;le<we;le++){let qt=Kt[le],_e=Ot[qt.materialIndex];_e&&_e.visible&&E.push(T,Pt,_e,rt,zt.z,qt,V)}}else Ot.visible&&E.push(T,Pt,Ot,rt,zt.z,null,V)}}}let Ct=T.children;for(let Vt=0,Pt=Ct.length;Vt<Pt;Vt++)xs(Ct[Vt],V,rt,Q)}function Eo(T,V,rt,Q){let{opaque:et,transmissive:Ct,transparent:Vt}=T;y.setupLightsView(rt),St===!0&&$.setGlobalState(A.clippingPlanes,rt),Q&&Tt.viewport(J.copy(Q)),et.length>0&&oc(et,V,rt),Ct.length>0&&oc(Ct,V,rt),Vt.length>0&&oc(Vt,V,rt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function qp(T,V,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Q.id]===void 0){let qt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Q.id]=new ln(1,1,{generateMipmaps:!0,type:qt?Tn:ii,minFilter:Vr,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Ct=y.state.transmissionRenderTarget[Q.id],Vt=Q.viewport||J;Ct.setSize(Vt.z*A.transmissionResolutionScale,Vt.w*A.transmissionResolutionScale);let Pt=A.getRenderTarget(),Ot=A.getActiveCubeFace(),Kt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(q),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),pe&&ut.render(rt);let le=A.toneMapping;A.toneMapping=Ei;let we=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),y.setupLightsView(Q),St===!0&&$.setGlobalState(A.clippingPlanes,Q),oc(T,rt,Q),kt.updateMultisampleRenderTarget(Ct),kt.updateRenderTargetMipmap(Ct),fe.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _e=0,fn=V.length;_e<fn;_e++){let $e=V[_e],{object:Xe,geometry:Hn,material:Wt,group:Jn}=$e;if(Wt.side===Ue&&Xe.layers.test(Q.layers)){let Ne=Wt.side;Wt.side=En,Wt.needsUpdate=!0,$p(Xe,rt,Q,Hn,Wt,Jn),Wt.side=Ne,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(kt.updateMultisampleRenderTarget(Ct),kt.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Pt,Ot,Kt),A.setClearColor(q,pt),we!==void 0&&(Q.viewport=we),A.toneMapping=le}function oc(T,V,rt){let Q=V.isScene===!0?V.overrideMaterial:null;for(let et=0,Ct=T.length;et<Ct;et++){let Vt=T[et],{object:Pt,geometry:Ot,group:Kt}=Vt,le=Vt.material;le.allowOverride===!0&&Q!==null&&(le=Q),Pt.layers.test(rt.layers)&&$p(Pt,V,rt,Ot,le,Kt)}}function $p(T,V,rt,Q,et,Ct){H!==null&&et.isNodeMaterial&&H.setObject(T,et),T.onBeforeRender(A,V,rt,Q,et,Ct),T.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),et.onBeforeRender(A,V,rt,Q,T,Ct),et.transparent===!0&&et.side===Ue&&et.forceSinglePass===!1?(et.side=En,et.needsUpdate=!0,A.renderBufferDirect(rt,V,Q,et,T,Ct),et.side=ir,et.needsUpdate=!0,A.renderBufferDirect(rt,V,Q,et,T,Ct),et.side=Ue):A.renderBufferDirect(rt,V,Q,et,T,Ct),T.onAfterRender(A,V,rt,Q,et,Ct)}function Yp(T){let V=0;for(let rt of T)rt.texture!==null&&V++;return V}function To(T,V,rt){V.isScene!==!0&&(V=ie);let Q=Ht.get(T),et=y.state.lights,Ct=y.state.shadowsArray,Vt=et.state.version,Pt=ct.getParameters(T,et.state,Ct,V,rt,y.state.lightProbeGridArray),Ot=ct.getProgramCacheKey(Pt),Kt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let le=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=C.get(T.envMap||Q.environment,le),Q.envMapRotation=Q.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",Ft),Kt=new Map,Q.programs=Kt,Q.programVariants=new Map);let we=Kt.get(Ot);if(we!==void 0){if(Q.currentProgram===we&&Q.lightsStateVersion===Vt)return Jp(T,Pt),we}else Pt.uniforms=ct.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,rt,Pt),T.onBeforeCompile(Pt,A),we=ct.acquireProgram(Pt,Ot),Kt.set(Ot,we),Q.uniforms=Pt.uniforms;let qt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=$.uniform),Jp(T,Pt),Q.needsLights=B1(T),Q.lightsStateVersion=Vt,Q.needsLights&&(qt.ambientLightColor.value=et.state.ambient,qt.sunLights.value=et.state.sun,qt.sunLightShadows.value=et.state.sunShadow,qt.directionalLights.value=et.state.directional,qt.directionalLightShadows.value=et.state.directionalShadow,qt.spotLights.value=et.state.spot,qt.spotLightShadows.value=et.state.spotShadow,qt.rectAreaLights.value=et.state.rectArea,qt.ltc_1.value=et.state.rectAreaLTC1,qt.ltc_2.value=et.state.rectAreaLTC2,qt.pointLights.value=et.state.point,qt.pointLightShadows.value=et.state.pointShadow,qt.hemisphereLights.value=et.state.hemi,qt.sunShadowMatrix.value=et.state.sunShadowMatrix,qt.sunShadowCascade.value=et.state.sunShadowCascade,qt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,qt.spotLightMatrix.value=et.state.spotLightMatrix,qt.spotLightMap.value=et.state.spotLightMap,qt.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=Yp(y.state.lightProbeGridArray),Q.currentProgram=we,Q.uniformsList=null,we}function U1(T,V,rt,Q,et){let Ct=Ht.get(T),Vt=Ct.currentProgram.id+","+Q+","+et,Pt=Ct.programVariants.get(Vt);return Pt===void 0?(Pt=To(T,V,rt),Ct.programVariants.set(Vt,Pt)):(Ct.currentProgram=Pt,Ct.uniformsList=null,Ct.outputColorSpace=Q,Ct.toneMapping=et),Pt}function Zp(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Ya.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Jp(T,V){let rt=Ht.get(T);rt.outputColorSpace=V.outputColorSpace,rt.batching=V.batching,rt.batchingColor=V.batchingColor,rt.instancing=V.instancing,rt.instancingColor=V.instancingColor,rt.instancingMorph=V.instancingMorph,rt.skinning=V.skinning,rt.morphTargets=V.morphTargets,rt.morphNormals=V.morphNormals,rt.morphColors=V.morphColors,rt.morphTargetsCount=V.morphTargetsCount,rt.numClippingPlanes=V.numClippingPlanes,rt.numIntersection=V.numClipIntersection,rt.vertexAlphas=V.vertexAlphas,rt.vertexTangents=V.vertexTangents,rt.toneMapping=V.toneMapping}function F1(T,V,rt,Q,et){V.isScene!==!0&&(V=ie),kt.resetTextureUnits();let Ct=V.fog,Vt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Pt=ot===null?A.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ee.workingColorSpace,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Kt=C.get(Q.envMap||Vt,Ot),le=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,we=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qt=!!rt.morphAttributes.position,_e=!!rt.morphAttributes.normal,fn=!!rt.morphAttributes.color,$e=Ei;Q.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&($e=A.toneMapping);let Xe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Hn=Xe!==void 0?Xe.length:0,Wt=Ht.get(Q),Jn=y.state.lights;if(St===!0&&(Nt===!0||T!==X)){let je=T===X&&Q.id===Z;$.setState(Q,T,je)}let Ne=!1,Ar=!1;Q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Jn.state.version||et.isBatchedMesh&&Wt.batching===!1||!et.isBatchedMesh&&Wt.batching===!0||et.isBatchedMesh&&Wt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Wt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Wt.instancing===!1||!et.isInstancedMesh&&Wt.instancing===!0||et.isSkinnedMesh&&Wt.skinning===!1||!et.isSkinnedMesh&&Wt.skinning===!0||et.isInstancedMesh&&Wt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Wt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Wt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Wt.instancingMorph===!1&&et.morphTexture!==null||Wt.envMap!==Kt||Q.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==$.numPlanes||Wt.numIntersection!==$.numIntersection)||Wt.vertexAlphas!==le||Wt.vertexTangents!==we||Wt.morphTargets!==qt||Wt.morphNormals!==_e||Wt.morphColors!==fn||Wt.morphTargetsCount!==Hn||Wt.numLightProbeGrids!==Yp(y.state.lightProbeGridArray)?Ne=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==$e)&&(Ar=!0):(Ne=!0,Wt.__version=Q.version);let Gn=Wt.currentProgram;(Ne===!0||Ar===!0)&&(Gn=Ar===!0?U1(Q,V,et,Pt,$e):To(Q,V,et),H&&Q.isNodeMaterial&&H.onUpdateProgram(Q,Gn,Wt));let lc=!1,ks=!1,Rr=!1,Ce=Gn.getUniforms(),Pn=Wt.uniforms;if(Tt.useProgram(Gn.program)&&(lc=!0,ks=!0,Rr=!0),Q.id!==Z&&(Z=Q.id,ks=!0),lc||X!==T){Tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ce.setValue(B,"projectionMatrix",T.projectionMatrix),Ce.setValue(B,"viewMatrix",T.matrixWorldInverse);let wn=Ce.map.cameraPosition;wn!==void 0&&wn.setValue(B,Jt.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&Ce.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ce.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,ks=!0,Rr=!0)}if(Wt.needsLights&&(Jn.state.sunShadowMap.length>0&&Ce.setValue(B,"sunShadowMap",Jn.state.sunShadowMap,kt),Jn.state.directionalShadowMap.length>0&&Ce.setValue(B,"directionalShadowMap",Jn.state.directionalShadowMap,kt),Jn.state.spotShadowMap.length>0&&Ce.setValue(B,"spotShadowMap",Jn.state.spotShadowMap,kt),Jn.state.pointShadowMap.length>0&&Ce.setValue(B,"pointShadowMap",Jn.state.pointShadowMap,kt)),et.isSkinnedMesh){Ce.setOptional(B,et,"bindMatrix"),Ce.setOptional(B,et,"bindMatrixInverse");let je=et.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ce.setValue(B,"boneTexture",je.boneTexture,kt))}et.isBatchedMesh&&(Ce.setOptional(B,et,"batchingTexture"),Ce.setValue(B,"batchingTexture",et._matricesTexture,kt),Ce.setOptional(B,et,"batchingIdTexture"),Ce.setValue(B,"batchingIdTexture",et._indirectTexture,kt),Ce.setOptional(B,et,"batchingColorTexture"),et._colorsTexture!==null&&Ce.setValue(B,"batchingColorTexture",et._colorsTexture,kt));let Ui=rt.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&P.update(et,rt,Gn),(ks||Wt.receiveShadow!==et.receiveShadow)&&(Wt.receiveShadow=et.receiveShadow,Ce.setValue(B,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Pn.envMapIntensity.value=V.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=sS()),ks){if(Ce.setValue(B,"toneMappingExposure",A.toneMappingExposure),Wt.needsLights&&O1(Pn,Rr),Ct&&Q.fog===!0&&At.refreshFogUniforms(Pn,Ct),At.refreshMaterialUniforms(Pn,Q,lt,st,y.state.transmissionRenderTarget[T.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let je=M,wn=0;for(let Ki of y.state.lightProbeGridArray)Ki.texture!==null&&(je.textures[wn]=Ki.texture,je.min[wn]=Ki.boundingBox.min,je.max[wn]=Ki.boundingBox.max,je.resolution[wn]=Ki.resolution,je.intensity[wn]=Ki.intensity,wn++);for(let Ki in je)je[Ki].length=wn;Pn.probesSH.value=je.textures,Pn.probesMin.value=je.min,Pn.probesMax.value=je.max,Pn.probesResolution.value=je.resolution,Pn.probesIntensity.value=je.intensity}Ya.upload(B,Zp(Wt),Pn,kt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ya.upload(B,Zp(Wt),Pn,kt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ce.setValue(B,"center",et.center),Ce.setValue(B,"modelViewMatrix",et.modelViewMatrix),Ce.setValue(B,"normalMatrix",et.normalMatrix),Ce.setValue(B,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let je=Q.uniformsGroups;for(let wn=0,Ki=je.length;wn<Ki;wn++){let jp=je[wn];Mt.update(jp,Gn),Mt.bind(jp,Gn)}}return Gn}function O1(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function B1(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(T,V,rt){let Q=Ht.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=V,Ht.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let rt=Ht.get(T);rt.__webglFramebuffer=V,rt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,rt=0){ot=T,nt=V,Y=rt;let Q=null,et=!1,Ct=!1;if(T){let Pt=Ht.get(T);if(Pt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(B.FRAMEBUFFER,Pt.__webglFramebuffer),J.copy(T.viewport),tt.copy(T.scissor),xt=T.scissorTest,Tt.viewport(J),Tt.scissor(tt),Tt.setScissorTest(xt),Z=-1;return}else if(Pt.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(Pt.__hasExternalTextures)kt.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let le=T.depthTexture;if(Pt.__boundDepthTexture!==le){if(le!==null&&Ht.has(le)&&(T.width!==le.image.width||T.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ct=!0);let Kt=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[V])?Q=Kt[V][rt]:Q=Kt[V],et=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?Q=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?Q=Kt[rt]:Q=Kt,J.copy(T.viewport),tt.copy(T.scissor),xt=T.scissorTest}else J.copy(Rt).multiplyScalar(lt).round(),tt.copy(It).multiplyScalar(lt).round(),xt=oe;if(rt!==0&&(Q=N),Tt.bindFramebuffer(B.FRAMEBUFFER,Q)&&Tt.drawBuffers(T,Q),Tt.viewport(J),Tt.scissor(tt),Tt.setScissorTest(xt),et){let Pt=Ht.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pt.__webglTexture,rt)}else if(Ct){let Pt=V;for(let Ot=0;Ot<T.textures.length;Ot++){let Kt=Ht.get(T.textures[Ot]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ot,Kt.__webglTexture,rt,Pt)}}else if(T!==null&&rt!==0){let Pt=Ht.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,rt)}Z=-1};function Kp(T){let V=Ht.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=Ie.textureFormatReadable(T.format),V.__typeReadable=Ie.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,rt,Q,et,Ct,Vt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Kt=Tt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,Ot);try{let le=T.textures[Pt],we=le.format,qt=le.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let _e=Kp(le);if(_e.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Q&&rt>=0&&rt<=T.height-et&&B.readPixels(V,rt,Q,et,ft.convert(we),ft.convert(qt),Ct)}finally{Tt.bindFramebuffer(B.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(T,V,rt,Q,et,Ct,Vt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(V>=0&&V<=T.width-Q&&rt>=0&&rt<=T.height-et){let Kt=Tt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,Ot);let le=T.textures[Pt],we=le.format,qt=le.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let _e=Kp(le);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,fn),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),B.readPixels(V,rt,Q,et,ft.convert(we),ft.convert(qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(B.READ_FRAMEBUFFER,Kt);let $e=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await E0(B,$e,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,fn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(fn),B.deleteSync($e),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,rt=0){let Q=Math.pow(2,-rt),et=Math.floor(T.image.width*Q),Ct=Math.floor(T.image.height*Q),Vt=V!==null?V.x:0,Pt=V!==null?V.y:0;kt.setTexture2D(T,0),Tt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,rt,0,0,Vt,Pt,et,Ct),Tt.unbindTexture()},this.copyTextureToTexture=function(T,V,rt=null,Q=null,et=0,Ct=0){let Vt,Pt,Ot,Kt,le,we,qt,_e,fn,$e=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(rt!==null)Vt=rt.max.x-rt.min.x,Pt=rt.max.y-rt.min.y,Ot=rt.isBox3?rt.max.z-rt.min.z:1,Kt=rt.min.x,le=rt.min.y,we=rt.isBox3?rt.min.z:0;else{let Ce=Math.pow(2,-et);Vt=Math.floor(T.width*Ce),Pt=Math.floor(T.height*Ce),T.isDataArrayTexture?Ot=$e.depth:T.isData3DTexture?Ot=Math.floor($e.depth*Ce):Ot=1,Kt=0,le=0,we=0}Q!==null?(qt=Q.x,_e=Q.y,fn=Q.z):(qt=0,_e=0,fn=0);let Xe=ft.convert(V.format),Hn=ft.convert(V.type),Wt;V.isData3DTexture?(kt.setTexture3D(V,0),Wt=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(kt.setTexture2DArray(V,0),Wt=B.TEXTURE_2D_ARRAY):(kt.setTexture2D(V,0),Wt=B.TEXTURE_2D),Tt.activeTexture(B.TEXTURE0),Tt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),Tt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Tt.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let Jn=Tt.getParameter(B.UNPACK_ROW_LENGTH),Ne=Tt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ar=Tt.getParameter(B.UNPACK_SKIP_PIXELS),Gn=Tt.getParameter(B.UNPACK_SKIP_ROWS),lc=Tt.getParameter(B.UNPACK_SKIP_IMAGES);Tt.pixelStorei(B.UNPACK_ROW_LENGTH,$e.width),Tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$e.height),Tt.pixelStorei(B.UNPACK_SKIP_PIXELS,Kt),Tt.pixelStorei(B.UNPACK_SKIP_ROWS,le),Tt.pixelStorei(B.UNPACK_SKIP_IMAGES,we);let ks=T.isDataArrayTexture||T.isData3DTexture,Rr=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Ce=Ht.get(T),Pn=Ht.get(V),Ui=Ht.get(Ce.__renderTarget),je=Ht.get(Pn.__renderTarget);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,Ui.__webglFramebuffer),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let wn=0;wn<Ot;wn++)ks&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,et,we+wn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(V).__webglTexture,Ct,fn+wn)),B.blitFramebuffer(Kt,le,Kt+Vt,le+Pt,qt,_e,qt+Vt,_e+Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(et!==0||T.isRenderTargetTexture||Ht.has(T)){let Ce=Ht.get(T),Pn=Ht.get(V);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,W),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let Ui=0;Ui<Ot;Ui++)ks?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,et,we+Ui):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,et),Rr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pn.__webglTexture,Ct,fn+Ui):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pn.__webglTexture,Ct),et!==0?B.blitFramebuffer(Kt,le,Kt+Vt,le+Pt,qt,_e,qt+Vt,_e+Pt,B.COLOR_BUFFER_BIT,B.NEAREST):Rr?B.copyTexSubImage3D(Wt,Ct,qt,_e,fn+Ui,Kt,le,Vt,Pt):B.copyTexSubImage2D(Wt,Ct,qt,_e,Kt,le,Vt,Pt);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rr?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Wt,Ct,qt,_e,fn,Vt,Pt,Ot,Xe,Hn,$e.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Wt,Ct,qt,_e,fn,$e.width,$e.height,Ot,Xe,$e.data):B.texSubImage3D(Wt,Ct,qt,_e,fn,Vt,Pt,Ot,Xe,Hn,$e):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ct,qt,_e,Vt,Pt,Xe,Hn,$e.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ct,qt,_e,$e.width,$e.height,Xe,$e.data):B.texSubImage2D(B.TEXTURE_2D,Ct,qt,_e,Vt,Pt,Xe,Hn,$e);Tt.pixelStorei(B.UNPACK_ROW_LENGTH,Jn),Tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ne),Tt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ar),Tt.pixelStorei(B.UNPACK_SKIP_ROWS,Gn),Tt.pixelStorei(B.UNPACK_SKIP_IMAGES,lc),Ct===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap(Wt),Tt.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){nt=0,Y=0,ot=null,Tt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var or={};k1(or,{CAST:()=>Dl,GIMS:()=>Fl,HG:()=>qi,ITEMS:()=>mg,L:()=>Xi,MUTS:()=>ar,Match:()=>Nl,NET:()=>Ai,NEXT:()=>_u,POWER_T:()=>gg,RB:()=>yu,SERV:()=>ja,W:()=>vi,ballStep:()=>jd,clamp:()=>Ze,kindOf:()=>Ul,predict:()=>Kd,side:()=>Cn,solve:()=>Ll});var vi=6.6,Xi=13,qi=3.5,Ai=.95,ja=8.6,yu=.19,Ka=11,Ze=(i,t,e)=>i<t?t:i>e?e:i,Cn=i=>i?-1:1,en=Math.hypot,Dl=[{id:"gorila",st:[2,5,3,2,2]},{id:"rana",st:[4,3,3,3,5]},{id:"zorro",st:[5,4,3,4,3]},{id:"elefante",st:[1,5,5,3,1]},{id:"pulpo",st:[2,2,5,4,2]},{id:"lobo",st:[4,2,2,4,2]},{id:"camaleon",st:[3,3,3,5,4]},{id:"toro",st:[3,4,2,3,2]}],Ul=i=>Dl.find(t=>t.id===i)||Dl[0],_u={gorila:1,rana:1,camaleon:1,toro:1},ar=["ice","moon","turbo","giant","mini","bomb","fat","coco","ban"],mg=["star","bomb","big","small","ban","x2","coco"],Fl={azotea:"portal",playa:"ola",selva:"seta",nieve:"bola",feria:"pin"},dg=i=>i>1?1+(i-1)*.55:.5+i*.5,pg=i=>i>1?1-(i-1)*.1:1+(1-i)*.3,gg={zorro:7,elefante:4,pulpo:6.8,lobo:3.7};function jd(i,t){let e=i.p[2],n="";i.v[1]-=Ka*t,i.p=[i.p[0]+i.v[0]*t,i.p[1]+i.v[1]*t,i.p[2]+i.v[2]*t];let s=i.p,r=i.v;if(!i.out){(e*s[2]<0||e!==0&&s[2]===0)&&(s[1]<.95+.19*.2?(s[2]=Math.sign(e)*.06,r[2]*=-.16,r[0]*=.4,r[1]=Math.min(r[1],0)*.5,n="net"):s[1]<.95+.19*.9&&(r[2]*=.72,r[1]=Math.max(r[1],1.6),n="cord"));for(let[o,l]of[[0,6.6],[2,13]])Math.abs(s[o])>l-.19&&s[o]*r[o]>0&&(s[1]<3.5?(s[o]=Math.sign(s[o])*(l-.19),r[o]*=-.76,r[2-o]*=.93,r[1]*=.96,n="wall"):Math.abs(s[o])>l+.19&&(i.out=!0,n="out"))}let a=i.out?-1.2:0;if(s[1]<a+.19&&r[1]<0){s[1]=a+.19;let o=i.spin||[.74,.84];r[1]=-r[1]*(i.n?.7:o[0]);let l=i.n?.8:o[1];r[0]*=l,r[2]*=l,i.n=(i.n||0)+1,n="floor"}return n}var Jd=1/120;function Kd(i,t=0){let e={p:i.p.slice(),v:i.v.slice(),spin:i.spin,out:i.out,n:i.n||0},n=[],s=t,r=null;for(let a=0;a<480;a++){a%2===0&&n.push({p:e.p,v:e.v.slice(),t:a*Jd,n:s});let o=jd(e,Jd);if(o==="floor"&&(s++,r||(r={p:e.p.slice(),t:a*Jd}),s-t>=2||e.out||s>=2)||o==="out")break}return{pts:n,land:r}}function Ll(i,t,e,n,s=.3){for(;;n+=.025){let r=[(t-i[0])/n,(.19-i[1])/n+Ka*n/2,(e-i[2])/n];if(i[2]*e>=0||n>2.6)return{v:r,T:n};let a=-i[2]/r[2];if(i[1]+r[1]*a-Ka*a*a/2>.95+.19+s)return{v:r,T:n}}}var rS=[0,15,30,40],Nl=class{constructor({cast:t,games:e=2,rng:n=Math.random,mod:s="",home:r=t.length/2,rule:a={type:"sets"},mut:o="",items:l=["star"],gim:c="",pro:h=0}={}){let p=[r,t.length-r],f=/target|coins|rally/.test(a.type),d=a.type==="boss";Object.assign(this,{rule:a,many:f,items:l===1?mg:l,count:0,goal:a.to||0,clock:a.time||0,hp:[3,a.hp||0],win:-1,haz:[],coins:[],tgts:[],fuse:0,x2:1,atk:5,rain:2,spun:0}),Object.assign(this,{rng:n,need:e,pts:[0,0],games:[0,0],events:[],over:!1,t:0,server:0,rally:0,longest:0,played:0,fx:[],phase:"intro",phaseT:0}),this.size=r,this.gim=c,this.gz=[],this.wave=null,this.gt=3,this.men=t.map((u,v)=>{let m=Ul(u),[g,_,b,M,E]=m.st,y=v<r?0:1;return{id:v,team:y,slot:y?v-r:v,sz:1,sz0:1,szT:0,slip:0,combo:0,boss:d&&y?1:0,kind:m.id,speed:4.3+g*.38+(p[y]===1?1.3:0),power:_,reach:1.02+b*.12,control:M,jump:2.35+E*.16,energy:25,assist:0,help:0,stats:{hit:0,win:0,smash:0,fail:0,pow:0,best:0}}}),s&&(this.men[0][s]+=s==="reach"?.12:1),this.men[0].pro=h>0?1:0,this.men[0].quick=h>1?1.25:1,this.ball={p:[0,1,0],v:[0,0,0],held:0},this.order=f?t.map((u,v)=>v).slice(r):Array.from({length:Math.max(...p)*2},(u,v)=>v%2?r+(v>>1)%p[1]:(v>>1)%p[0]),this.sv=0,this.setMut(o,!0),this.setup()}emit(t,e){this.events.push({type:t,...e})}resize(t,e,n=0){t.reach*=dg(e)/dg(t.sz),t.speed*=pg(e)/pg(t.sz),t.sz=e,t.szT=n}setMut(t,e){this.mut=t,Ka=t==="moon"?6:11;for(let n of this.men)n.sz0=(n.boss?1.85:1)*(t==="giant"?1.5:t==="mini"?.62:1),this.resize(n,n.sz0);e||this.emit("mut",{k:t})}get heat(){return this.rule.type==="rally"?Ze(this.count/this.goal,0,1):Ze((this.rally-3)/10,0,1)}get stars(){let{type:t,to:e,time:n}=this.rule;return this.win!==0?0:t==="points"?this.pts[1]<=e*.34?3:this.pts[1]<=e*.67?2:1:t==="boss"||t==="rally"?Ze(this.hp[0],1,3):this.many?this.clock>=n*.4?3:this.clock>=n*.18?2:1:3}get serverId(){return this.order[this.sv%this.order.length]}label(t){if(this.rule.type!=="sets")return String(this.pts[t]);let[e,n]=this.pts;return e>=3&&n>=3?"40":String(rS[Math.min(3,this.pts[t])])}get golden(){return this.rule.type==="sets"&&this.pts[0]===3&&this.pts[1]===3}setup(){let t=!1;if(this.rule.wheel&&this.played&&this.played%2===0&&this.spun!==this.played){this.spun=this.played;let a=ar.filter(l=>l!==this.mut&&!(this.past||[]).includes(l)),o=a[Math.floor(this.rng()*a.length)];this.past=[...this.past||[],o].slice(-5),this.setMut(o),t=!0}let e=this.men[this.serverId],n=this.rule.type==="sets"?this.pts[0]+this.pts[1]:this.played,s=n%2===0?1:-1;this.boxX=-s*Cn(e.team),this.receiver=null;let r=s*Cn(e.team);for(let a of this.men){let o=Cn(a.team),l,c,h=this.men.filter(p=>p.team===a.team);if(a.team===e.team)a===e?(l=r*3,c=10):(l=-r*2.6,c=3.4);else{let p=h.length===1?h[0]:h[(n+(a.team?1:0))%2];a===p?(l=-r*3.5,c=10.6,this.receiver=a.id):(l=r*3,c=7)}Object.assign(a,{x:l,z:c*o,y:0,vx:0,vz:0,vy:0,home:Math.sign(l)||1,want:"",wantT:0,charge:0,hitT:9,swing:null,stun:0,slow:0,dive:0,diveD:[0,0],rest:0,sup:!1,fast:0,prev:{},mood:0,slip:0,combo:a.combo||0}),a.sz!==a.sz0&&this.resize(a,a.sz0)}if(this.haz=[],this.x2=1,this.fuse=this.mut==="bomb"?7+this.rng()*5:0,this.fuse0=this.fuse,this.rain=1.6,this.rainOn=0,this.atk=3.5+this.rng()*2,this.mut==="ban")for(let a of[0,1])this.bananas(a,3);{let a=this.rng;if(this.gz=[],this.wave=null,this.gt=2.2+a()*2.5,this.gim==="seta")for(let o of[0,1])for(let l of[-1,1])this.gz.push({k:"seta",x:l*(1.5+a()*3.4),z:Cn(o)*(4+a()*5.4),s:9});if(this.gim==="pin")for(let o of[0,1])this.gz.push({k:"pin",x0:(o?1:-1)*2.9,x:(o?1:-1)*2.9,y:1.75+a()*.35,z:0,f:a()*6,s:9});if(this.gim==="portal")for(let o of[0,1])this.gz.push({k:"por",x0:(o?1:-1)*3.3,x:(o?1:-1)*3.3,y:1.7+a()*.3,z:0,f:a()*6,s:9})}this.star=null,this.starT=this.rule.type==="sets"?2.5+this.rng()*5:1.2+this.rng()*2,this.fx=[],this.phase="serve",this.phaseT=t?-1.5:0,this.rally=0,this.last=-1,this.lastId=-1,this.bounces=0,this.path=null,this.serve=!0,this.volleyed=!1,this.ball={p:[e.x+.5*Cn(e.team),.95,e.z-.3*Cn(e.team)],v:[0,0,0],held:1,big:0,hid:0,n:0,spin:null,out:!1,team:-1,pow:""}}can(t){return this.phase==="play"&&this.last!==t&&!this.ball.out&&this.ball.p[2]*Cn(t)>-.15&&this.bounces<2&&!(this.serve&&this.bounces===0)}give(t,e){let n=t.energy;t.energy=Math.min(100,n+e*(t.quick||1)),n<100&&t.energy>=100&&this.emit("ready",{id:t.id})}shoot(t,e){let n=this.ball,s=Cn(t.team),r=this.rng,a=Ze(e.d/t.reach,0,1.4),o=Ze(t.charge/.55,0,1),l=en(t.vx,t.vz)<5,c=t.want||"hit",h=Ze(t.ax||0,-1,1),p=(t.az||0)*-s,f=n.p[1]>1.95&&c==="hit"&&!e.dive,d=Math.abs(t.z)<5,u=n.big&&n.team!==t.team,v=t.sup,m=e.dive||u,g=!m&&o>.55&&a<.72&&l&&!t.slow,_,b,M,E=.28,y=[.74,.84],x=t.power*.02+o*.2+(g?.07:0);if(Math.abs(h)<.2&&!t.bot){let L=this.men.filter(N=>N.team!==t.team),H=L.reduce((N,W)=>N+W.x,0)/L.length;if(h=Ze(-H/6.6,-.45,.45),this.tgts.length){let N=this.tgts.reduce((W,G)=>Math.abs(G.x-t.x)<Math.abs(W.x-t.x)?G:W);h=Ze(N.x/(6.6*.85),-.95,.95)}else if(this.star&&this.star.t>.5&&this.rule.type!=="sets"){let N=Math.abs(n.p[2])/(Math.abs(n.p[2])+8.8);h=Ze((n.p[0]+(this.star.x-n.p[0])/Math.max(.2,N))/(6.6*.85),-.95,.95)}}if(c==="lob"&&p>.45?(c="drop",_=h*6.6*.75,b=-s*2.3,M=.92,E=.16,y=[.6,.35]):c==="lob"?(_=h*6.6*.72,b=-s*(10.6+o*.7),M=1.85+o*.15,E=1.4,y=[.7,.7]):f?(c="smash",_=h*6.6*.85,b=-s*(d?6.2+o*1.4:8.3),M=(d?.5:.68)-x*.55,E=.07,y=[.86,.95],g&&Math.abs(t.z)<3.9&&a<.5&&t.power>2&&(y=[1.32,.72],b=-s*5,c="kick")):(c=d&&this.bounces===0?"volley":"drive",_=h*6.6*.85,b=-s*(c==="volley"?8+o*1.6:9.2+o*1.6),M=(c==="volley"?.7:.96)-x*1.15,E=.16),m&&(c=u&&!e.dive?"heavy":"dive",M=1.45,b=-s*7.6,_*=.6,E=.7,y=[.74,.8]),t.fast>0&&/drive|volley|smash/.test(c)&&(M*=.78,y=[.35,.8]),this.serve&&this.rally===0&&(c="serve"),!m&&c!=="serve"){let L=c==="lob"||c==="drop";L||(M*=1-this.heat*(this.rule.type==="sets"?.22:.32)),M*=this.mut==="turbo"?L?.92:.8:this.mut==="moon"?1.16:this.mut==="fat"?1.1:1}let S="";!t.bot&&c!=="serve"&&(t.combo=g?t.combo+1:0,t.combo>=3&&!v&&!/lob|drop/.test(c)&&(t.combo=0,S="fuego",M*=.74,y=[.55,.88],E=Math.min(E,.12),this.emit("fire",{id:t.id}))),v&&(S=t.kind,t.sup=!1,S==="gorila"&&(M=Math.min(M,.62),b=-s*7.4,y=[.7,.9],c="super"),S==="rana"&&(M=Math.min(M,.8),c="super"),S==="toro"&&(M=Math.max(.9,M),y=[.62,.75],c="super"),S==="camaleon"&&(c="super"),t.pro&&/rana|toro|camaleon/.test(S)&&(M*=.84));let R=((6-t.control)*.07+a*.3+(t.slow?.3:0)-o*.12)*(t.bot?.55+(t.err||0):.45);_+=(r()-.5)*2*R,b+=(r()-.5)*2.4*R,_=Ze(_,-6.6+.5,6.6-.5),b=-s*Ze(Math.abs(b),1.4,13-.8),t.bot&&c!=="serve"&&r()<t.wild*(.3+a*1.5+en(...n.v)/22+(l?0:.4))&&(r()<.5?b-=s*3:(E=-.5,M*=.72));let{v:A}=Ll(n.p,_,b,Math.max(.36,M),E);this.launch(t,A,y,c,S,g)}launch(t,e,n,s,r,a){let o=this.ball,l=en(...e);Object.assign(o,{v:e,spin:n,held:0,n:0,big:r==="toro"?1:0,hid:r==="camaleon"?1:0,pow:r,team:t.team,out:!1}),this.last=t.team,this.lastId=t.id,this.bounces=0,this.rally++,this.rally>1&&(this.serve=!1),this.hitAt=this.t,this.path=Kd(o),this.pathT=0,t.stats.hit++,t.stats.best=Math.max(t.stats.best,l),(s==="smash"||s==="kick")&&t.stats.smash++,this.rule.type==="rally"&&!t.team&&this.count++;let c=o.p;t.swing={kind:s,side:c[0]>=t.x?1:-1,y:c[1],p:c.slice()},t.hitT=0,t.want="",t.charge=0,t.rest=s==="dive"?.55:s==="smash"||s==="kick"?.26:.14,this.give(t,a?17:s==="serve"?4:10),this.emit("hit",{id:t.id,team:t.team,kind:s,pow:r,perfect:a,v:l,p:c.slice()}),this.rule.type==="rally"&&this.count>=this.goal&&this.finish(1)}bananas(t,e){for(let n=0;n<e;n++)this.haz.push({k:"ban",team:t,x:(this.rng()-.5)*10,z:Cn(t)*(2.5+this.rng()*8),t:30})}drop(t,e,n,s=1.15){this.haz.push({k:"coco",team:t,x:Ze(e,-6.6+.6,6.6-.6),z:Ze(Math.abs(n),.8,13-.7)*Cn(t),t:s,t0:s})}take(t,e,n){let s=this.men.filter(a=>a.team!==e.team),r=this.men.filter(a=>a.team===e.team);if(this.emit(t==="star"?"star":"item",{k:t,id:e.id,team:e.team,p:n}),t==="star"&&this.give(e,50),t==="bomb"&&!this.fuse&&(this.fuse=this.fuse0=5.5+this.rng()*2),t==="x2"&&(this.x2=2),t==="ban"&&this.bananas(1-e.team,5),t==="coco"&&(this.rainOn=5,this.rainTeam=1-e.team,this.rain=.1),t==="big")for(let a of r)this.resize(a,a.sz0*1.5,9);if(t==="small")for(let a of s)this.resize(a,a.sz0*.58,9)}world(t){let e=this.ball,n=this.rng;for(let s of this.men)s.szT>0&&(s.szT-=t)<=0&&(this.resize(s,s.sz0),this.emit("back",{id:s.id}));for(let s of this.haz)if(s.t-=t,s.k==="bola"){if(s.w>0?s.w-=t:s.x+=s.v*t,s.x*s.v>(6.6+1.2)*Math.abs(s.v)&&(s.t=0),s.w<=0)for(let r of this.men)s.t>0&&r.y<.6&&r.stun<=0&&en(r.x-s.x,r.z-s.z)<.95&&(s.t=0,r.stun=r.boss?.3:.85,r.slip=r.boss?0:.85,r.want="",this.emit("crash",{id:r.id,p:[s.x,.6,s.z]}))}else if(s.k==="ban")for(let r of this.men)s.t>0&&r.team===s.team&&r.y<.2&&r.slip<=0&&en(r.x-s.x,r.z-s.z)<.55&&(s.t=0,r.stun=.85,r.slip=.85,r.want="",this.emit("slip",{id:r.id}));else if(s.t<=0){this.emit("coco",{p:[s.x,.2,s.z]});for(let r of this.men)r.team===s.team&&en(r.x-s.x,r.z-s.z)<1.15&&(r.stun=r.boss?.4:.9,r.want="",this.emit("bonk",{id:r.id}))}if(this.gim&&this.place(t),this.haz.length&&(this.haz=this.haz.filter(s=>s.t>0)),this.rainOn>0&&(this.rainOn-=t),(this.mut==="coco"||this.rainOn>0)&&(this.rain-=t)<=0){let s=this.rainOn>0?this.men.filter(a=>a.team===this.rainTeam):this.men,r=s[Math.floor(n()*s.length)];this.rain=this.rainOn>0?.55:1.1+n()*.6,this.drop(r.team,r.x+r.vx*.5+(n()-.5)*2.4,r.z+(n()-.5)*2.4)}if(this.rule.type==="boss"&&(this.atk-=t)<=0){let s=this.men.find(r=>r.boss);this.atk=4.6-(1-this.hp[1]/this.rule.hp)*1.8+n(),this.emit("atk",{id:s.id});for(let r of this.men)if(!r.team)for(let a=0;a<2;a++)this.drop(0,r.x+(n()-.5)*(a?6:1.6),r.z+(n()-.5)*(a?5:1.6),1.2+a*.35)}if(this.fuse>0&&(this.fuse-=t)<=0){let s=e.p[2]>0?0:1;this.fuse=0,this.emit("boom",{p:e.p.slice(),team:s});for(let r of this.men)r.team===s&&(r.stun=1);this.point(1-s,"boom");return}if(this.rule.type==="coins"){for(;this.coins.length<3;){let s,r=0;do s={x:(n()-.5)*11,z:1.6+n()*9.4,t:0};while(r++<12&&(en(s.x-this.men[0].x,s.z-this.men[0].z)<3.4||this.coins.some(a=>en(a.x-s.x,a.z-s.z)<2.5)));this.coins.push(s)}for(let s of this.coins)if(s.t+=t,s.t>.3)for(let r of this.men)!r.team&&!s.got&&en(r.x-s.x,r.z-s.z)<.85&&(s.got=1,this.score(s,"coin",[s.x,.8,s.z]));this.coins=this.coins.filter(s=>!s.got)}if(this.rule.type==="target"){for(;this.tgts.length<4;){let s=(n()-.5)*10;this.tgts.push({x:s,x0:s,y:.9+n()*1.5,z:-3-n()*7.5,c:Math.floor(n()*5),s:n()*6,t:0})}for(let s of this.tgts)s.t+=t,this.rule.move&&(s.x=Ze(s.x0+Math.sin(s.t*1.1+s.s)*1.6,-6.6+.7,6.6-.7)),this.last===0&&s.t>.3&&en(e.p[0]-s.x,e.p[1]-s.y,e.p[2]-s.z)<1.2&&(s.got=1,this.score(s,"popped",[s.x,s.y,s.z]));this.tgts=this.tgts.filter(s=>!s.got)}this.clock>0&&(this.clock-=t)<=0&&(this.clock=0,this.finish(0))}place(t){let e=this.ball,n=this.rng;for(let s of this.gz)s.s+=t;if(this.gim==="ola"){let s=this.wave;if(s){s.t+=t,s.t>1.1&&(s.x+=s.d*5.4*t);for(let r of this.men)!s.wet.includes(r.id)&&this.soaked(r)&&(s.wet.push(r.id),this.emit("splash",{id:r.id}));s.x*s.d>6.6+.6&&(this.wave=null,this.gt=5+n()*4)}else if((this.gt-=t)<=0){let r=n()<.5?1:-1;this.wave={d:r,x:-r*(6.6+.6),t:0,wet:[]},this.emit("wave",{d:r})}}if(this.gim==="bola"&&(this.gt-=t)<=0){let s=this.men[Math.floor(n()*this.men.length)],r=n()<.5?1:-1;this.gt=2.6+n()*2.2,this.haz.push({k:"bola",team:s.team,x:-r*(6.6+1.1),z:Ze(Math.abs(s.z)+(n()-.5)*2,1.4,13-1.2)*Cn(s.team),v:r*6.6,w:1.05,t:9}),this.emit("roll",{d:r})}if(this.gim==="seta"){for(let s of this.men)if(s.hop=Math.max(0,(s.hop||0)-t),s.hop===0&&s.y===0&&s.vy===0&&s.dive<=0&&s.stun<=0){for(let r of this.gz)if(en(s.x-r.x,s.z-r.z)<.62){s.vy=6.4,s.hop=1.4,r.s=0,this.emit("boing",{id:s.id,p:[r.x,.5,r.z]});break}}}if(this.gim==="portal"){for(let[s,r]of this.gz.entries())if(r.x=r.x0+Math.sin(this.t*.7+r.f)*1.5,r.s>.7&&this.bounces===0&&this.last>=0&&en(e.p[0]-r.x,e.p[1]-r.y,e.p[2])<.85+(e.big?.25:0)){let a=this.gz[1-s],o=Math.sign(e.v[2])||1,l=e.p.slice();r.s=a.s=0,e.p=[a.x,a.y,o*.12];let{v:c}=Ll(e.p,Ze(a.x*.55+(n()-.5)*6,-6.6+.6,6.6-.6),o*(6+n()*4.6),.72,.12);e.v=c,e.spin=[.7,.86],this.redo(),this.give(this.men[this.lastId],14),this.emit("warp",{id:this.lastId,p:l,p2:e.p.slice(),i:s});break}}if(this.gim==="pin"){for(let s of this.gz)if(s.x=s.x0+Math.sin(this.t*.8+s.f)*2.3,s.s>.5&&this.bounces===0&&this.last>=0&&en(e.p[0]-s.x,e.p[1]-s.y,e.p[2])<.72+(e.big?.25:0)){s.s=0;let r=Math.sign(e.v[2])||1,{v:a}=Ll(e.p,(n()-.5)*9.4,r*(5+n()*5),.95,.12);e.v=a,e.spin=[.74,.84],this.redo(),this.give(this.men[this.lastId],14),this.emit("ping",{id:this.lastId,p:[s.x,s.y,0]})}}}soaked(t){let e=this.wave;return!!e&&e.t>1.1&&t.y<.5&&Math.abs(t.x-e.x)<1.05}redo(){this.path=Kd(this.ball,this.bounces),this.pathT=this.t-this.hitAt}score(t,e,n){this.count++,this.emit(e,{p:n,c:t.c}),this.count>=this.goal&&this.finish(1)}finish(t){this.over||(this.over=!0,this.win=t?0:1,this.phase="point",this.phaseT=1.9,this.longest=Math.max(this.longest,this.rally),this.men.forEach(e=>{e.mood=e.team===this.win?1:-1}),this.emit("point",{team:this.win,why:t?"goal":"time",id:-1,by:-1,rally:this.rally,game:!1,end:!0,p:this.ball.p.slice()}))}power(t){if(t.energy<100||t.sup||this.phase!=="play")return!1;t.energy=0,t.stats.pow++;let e=this.men.filter(s=>s.team!==t.team),n=gg[t.kind];if(this.emit("power",{id:t.id,team:t.team,kind:t.kind}),_u[t.kind])t.sup=!0;else if(t.kind==="zorro")t.fast=n*(t.pro?1.45:1);else if(t.kind==="pulpo")for(let s of[...e,null])this.fx.push({type:"ink",team:1-t.team,t:n,x:s?Ze(s.x+(this.rng()-.5)*2,-6.6+1.4,6.6-1.4):(this.rng()-.5)*7,z:s?Ze(s.z,-13+1.6,13-1.6):-Cn(t.team)*7,r:t.pro?2.35:1.9});else this.fx.push({type:t.kind==="elefante"?"wind":"ice",team:1-t.team,t:n*(t.pro?1.4:1),x:0,z:0,r:0});return!0}move(t,e,n){t.hitT+=n,t.rest=Math.max(0,t.rest-n),t.fast=Math.max(0,t.fast-n),t.stun=Math.max(0,t.stun-n),t.slip=Math.max(0,t.slip-n);let s=Cn(t.team),r=e.mx||0,a=e.mz||0,o=en(r,a);o>1&&(r/=o,a/=o),t.ax=e.ax===void 0?r:e.ax,t.az=e.az===void 0?a:e.az,t.slow=this.fx.some(g=>g.type==="ink"&&g.team===t.team&&en(t.x-g.x,t.z-g.z)<g.r)?1:0;let l=this.mut==="ice"||t.slip>0||this.fx.some(g=>g.type==="ice"&&g.team===t.team),c=this.fx.find(g=>g.type==="wind"&&g.team===t.team),h=this.phase==="play"||this.phase==="point";e.power&&!t.prev.power&&this.power(t),t.prev.power=!!e.power;for(let g of["hit","lob"])e[g]&&!t.prev[g]&&t.stun<=0&&(t.want=g,t.wantT=0,t.charge=0),!e[g]&&t.prev[g]&&t.want===g&&(t.wantT=.001),t.prev[g]=!!e[g];if(t.want&&(t.charge+=n,!t.prev[t.want]&&(t.wantT+=n)>.5&&(t.want="",t.charge=0)),this.phase==="serve"){t.id===this.serverId&&(t.x=Ze(t.x+r*3*n,Math.sign(t.x)>0?.7:-6.6+.8,Math.sign(t.x)>0?6.6-.8:-.7));return}let p=t.speed*(t.fast>0?1.75:1)*(t.slow?.42:1)*(t.want&&t.charge>.1?.8:1)*(t.rest>0?.35:1)*(this.phase==="point"?.35:1);(t.stun>0||!h)&&(p=0);let f=this.wave&&this.soaked(t);f&&(p*=.55);let d=r*p,u=a*p;if(t.dive>0)t.dive-=n,d=t.diveD[0],u=t.diveD[1],t.vx=d,t.vz=u;else{let g=(t.slip>0?5:l?this.mut==="ice"?13:5:t.y>0?14:52)*n,_=d-t.vx,b=u-t.vz,M=en(_,b);M<=g?(t.vx=d,t.vz=u):(t.vx+=_/M*g,t.vz+=b/M*g)}c&&(t.vz+=s*30*n*(t.kind==="elefante"?.4:1)),f&&(t.x+=this.wave.d*2.7*n),t.x+=t.vx*n,t.z+=t.vz*n,(t.y>0||t.vy>0)&&(t.vy-=(this.mut==="moon"?10:17)*n,t.y=Math.max(0,t.y+t.vy*n),t.y===0&&(t.vy=0,this.emit("land",{id:t.id}))),t.x=Ze(t.x,-6.6+.45,6.6-.45);let v=Ze(t.z*s,.55,13-.45);v!==t.z*s&&l&&(t.vz*=-.4),t.z=v*s;let m=en(t.vx,t.vz);t.run=m,h&&this.phase==="play"&&this.reachBall(t,n)}reachBall(t){if(!t.want||t.stun>0||t.rest>.2||!this.can(t.team))return;let e=this.ball,n=Cn(t.team),s=this.path&&this.path.pts;if(!s)return;let r=this.t-this.hitAt,a=Math.max(0,Math.round((r-this.pathT)*60)),o=t.z-n*.35;if(t.sup&&t.kind==="rana"){let d=en(e.p[0]-t.x,e.p[2]-t.z);d<(t.pro?9:6.6)&&(this.bounces>0||d<4)&&(this.emit("tongue",{id:t.id,p:e.p.slice()}),this.shoot(t,{d:0}));return}let l=1.75*(t.sz>1?1+(t.sz-1)*.7:.6+t.sz*.4),c=(d,u=t.y)=>{let v=d[1]-u,m=v>l?v-l:v<.35?(.35-v)*.5:0;return en(d[0]-t.x,d[2]-o,m*1.2)};if(t.want==="hit"&&t.y===0&&t.vy===0&&t.dive<=0)for(let d=a+5;d<Math.min(s.length,a+17);d++){let u=s[d].p;if(u[1]<2.05||u[1]>t.jump+1.05||u[2]*n<0||en(u[0]-t.x-t.vx*.15,u[2]-o-t.vz*.15)>t.reach*.8)continue;let v=(d-a)/60,m=Ze(u[1]-1.75,.15,2);if(!(s[d].v[1]>1.5&&u[1]<2.6)){t.vy=Math.min(8.2,m/v+8.5*v),this.emit("jump",{id:t.id});break}}let h=c(e.p),p=s[a+1],f=p?c(p.p,Math.max(0,t.y+t.vy/60)):9;if(h<t.reach&&(f>=h-.004||h<.42)){if(e.p[1]>1.95&&t.y===0&&t.want==="hit"&&t.vy<=0&&e.v[1]>0)return;this.shoot(t,{d:h,dive:t.dive>0});return}if(t.dive<=0&&t.y===0){let d=99,u=0;for(let m=a;m<Math.min(s.length,a+26)&&!(s[m].p[2]*n<0||s[m].n>1);m++){let g=c(s[m].p);g<d&&(d=g,u=m)}let v=(u-a)/60;if(d<90&&v>.05&&v<.3&&u<a+25){let m=s[u].p,g=m[0]-t.x,_=m[2]-o,b=en(g,_),M=t.reach*.85+t.run*v;if(b>M&&b<t.reach+2.5&&m[1]<1.9){let E=Math.min(13,b/Math.max(.12,v));t.dive=Math.max(v,.16)+.04,t.diveD=[g/b*E,_/b*E],this.emit("dive",{id:t.id})}}}}point(t,e){if(this.phase!=="play")return;let n=this.men[this.lastId],s=this.rule.type,r=t===0&&(this.x2>1||e==="boom"||e==="over"||n&&n.team===0&&(this.ball.pow||/smash|kick|super/.test((n.swing||{}).kind)))?2:1;this.fuse=0,this.longest=Math.max(this.longest,this.rally),this.played++,n&&(n.team===t?n.stats.win++:n.stats.fail++),this.men.forEach(c=>{c.mood=c.team===t?1:-1,c.sup=!1,this.give(c,c.team===t?6:16)});let a=!1,o=!1,l=1;this.phase="point",this.won=t,s==="sets"?(this.pts[t]++,this.pts[t]>=4&&(a=!0,this.games[t]++,this.pts=[0,0]),this.phaseT=a?2.8:1.9,o=this.games[t]>=this.need):(this.phaseT=this.many?1.05:1.45,s==="points"?(l=this.x2,this.pts[t]+=l,o=this.pts[t]>=this.rule.to):s==="boss"?(l=t?1:r,this.hp[1-t]=Math.max(0,this.hp[1-t]-l),o=this.hp[1-t]<=0):s==="rally"&&t&&(this.hp[0]--,o=this.hp[0]<=0)),o&&(this.win=t),this.emit("point",{team:t,why:e,id:n?n.id:-1,by:n?n.team:-1,rally:this.rally,game:a,end:o,val:l,p:this.ball.p.slice()}),o&&(this.over=!0,this.phaseT=s==="sets"?3:2.4),this.newGame=s==="sets"?a:this.many||this.played%2===0}touch(t){let e=this.ball,n=this.last,s=e.p[2]>0?0:1;if(t==="net"||t==="cord"){this.redo(),this.emit(t,{p:e.p.slice()});return}if(t==="out"){this.emit("over",{p:e.p.slice()}),this.bounces?this.point(n,"over"):this.point(1-n,"out");return}if(t==="wall"){this.emit("wall",{p:e.p.slice(),v:en(...e.v)}),s!==n&&this.bounces===0&&this.point(1-n,"glass");return}if(this.bounces++,this.emit("bounce",{p:e.p.slice(),v:Math.abs(e.v[1]),n:this.bounces,side:s}),e.pow==="gorila"&&this.bounces===1){e.pow="",this.emit("quake",{p:e.p.slice()});for(let r of this.men)r.team!==n&&r.y<.3&&en(r.x-e.p[0],r.z-e.p[2])<(this.men[this.lastId].pro?6:4.3)&&(r.stun=this.men[this.lastId].pro?.85:.55,r.want="")}if(this.phase==="play")if(this.bounces===1){if(s===n)this.point(1-n,"net");else if(this.gim==="seta"){let r=this.gz.find(a=>en(a.x-e.p[0],a.z-e.p[2])<1);if(r){r.s=0;let a=Math.sqrt(2*Ka*2.7);e.v=[e.v[0]*.5,a,e.v[2]*.5],this.redo(),this.emit("boing",{id:-1,p:[r.x,.5,r.z]})}}}else this.point(n,s===n?"back":"double")}step(t,e){this.t+=t,this.phase==="play"&&this.world(t),this.phaseT+=this.phase==="serve"?t:-t;let n=this.ball;for(let s of this.fx)s.t-=t;if(this.fx.length&&(this.fx=this.fx.filter(s=>s.t>0)),this.men.forEach((s,r)=>this.move(s,e[r]||{},t)),this.phase==="serve"){let s=this.men[this.serverId],r=Cn(s.team);if(n.p=[s.x+.42*r,.95,s.z-.35*r],this.phaseT>.5&&s.want||this.phaseT>(s.bot?2:this.rule.type==="sets"?9:6)){let a=Ze(s.ax||0,-1,1),o=Ze(s.charge/.5,0,1);if(s.prev[s.want]&&s.charge<.5)return;let l=Math.sign(this.boxX)*Ze(3+a*Math.sign(this.boxX)*2.1,.8,5.2);s.want="hit",this.phase="play",this.phaseT=0;let{v:c}=Ll(n.p,l,-r*(5.6+o*1.5),1.08-o*.2-s.power*.015,.18);this.launch(s,c,[.72,.86],"serve","",!1),this.serve=!0}return}if(this.phase==="play"){let s=this.star;if(s)s.t-=t,this.last>=0&&en(n.p[0]-s.x,n.p[1]-s.y,n.p[2]-s.z)<(this.rule.type==="sets"?.82:1.1)+(n.big?.3:0)?(this.star=null,this.starT=this.rule.type==="sets"?7+this.rng()*6:2.5+this.rng()*2.5,this.take(s.k||"star",this.men[this.lastId],[s.x,s.y,s.z])):s.t<=0&&(this.star=null,this.starT=5+this.rng()*5);else if(this.items.length&&this.rally>(this.rule.type==="sets"?1:0)&&(this.starT-=t)<=0){let r=this.items.filter(a=>a!==this.lastItem&&!(a==="bomb"&&this.fuse>0)&&!(a==="x2"&&this.x2>1));this.star={k:this.lastItem=r.length?r[Math.floor(this.rng()*r.length)]:this.items[0],x:(this.rng()-.5)*8.4,y:this.rule.type==="sets"?1.75+this.rng()*.8:1.55+this.rng()*.5,z:0,t:9},this.emit("starOn",{p:[this.star.x,this.star.y,0]})}}if(this.phase==="play"||this.phase==="point"&&!n.held){let s=jd(n,t);s&&this.touch(s),this.phase==="play"&&this.t-this.hitAt>6&&this.point(this.last,"double")}if(this.phase==="point"&&this.phaseT<=0){if(this.over){this.phase="end",Ka=11,this.emit("end",{});return}this.newGame&&this.sv++,this.setup(),this.emit("setup",{})}}};var{clamp:Ls,side:Mu,W:aS,L:Qd}=or,Qa=Math.hypot,to=class{constructor(t,e,n=Math.random){Object.assign(this,{id:t,s:e,rng:n,in:{},seen:-1,plan:null,t:0,wait:0})}think(t,e){let n=t.men[this.id],s=this.in,r=this.s,a=this.rng,o=Mu(n.team),l=t.ball;if(n.bot=!0,n.err=(1-r)*.75,n.wild=(.035+(1-r)*.1)*(t.men.filter(m=>m.team===n.team).length===1&&!n.boss?1+(1-r)*1.1:1),Object.assign(s,{mx:0,mz:0,hit:!1,lob:!1,power:!1}),t.phase==="serve")return t.serverId!==n.id||(this.wait||(this.wait=t.rule.type==="sets"?.9+a()*.7:.55+a()*.4),t.phaseT>this.wait&&(s.hit=t.phaseT<this.wait+.15+r*.4,s.ax=this.sx===void 0?this.sx=a()*2-1:this.sx)),s;if(this.wait=0,this.sx=void 0,t.phase!=="play")return this.plan=null,s;this.seen!==t.hitAt&&(this.seen=t.hitAt,this.react=t.last===n.team?.1:.42-r*.22+a()*.14+(l.hid&&t.last!==n.team?.4:0),this.plan=null,this.t=0,this.off=[(a()-.5)*2*(1-r)*(l.hid?1.9:.85),(a()-.5)*2*(1-r)*(l.hid?1.9:.7)]),this.path!==t.path&&(this.path=t.path,this.plan=null);let c=t.t-t.hitAt,h,p=t.men.filter(m=>m.team===n.team),f=p.find(m=>m!==n);if(c<this.react)h=[n.x+n.vx*.1,n.z];else if(t.last!==n.team){this.t-=e,(!this.plan||this.t<=0)&&(this.t=.12,this.plan=this.choose(t,n,f));let m=this.plan;if(m){let g=m.t-(c-t.pathT);h=[m.x+this.off[0]*Ls(g,0,1),m.z+this.off[1]*Ls(g,0,1)];let _=.2+r*.42;if(g<_&&g>-.25&&(m.mine||n.sup&&n.kind==="rana")){let b=m.lob?"lob":"hit";s[b]=!0,n.want||this.aim(t,n,m)}n.want&&(s[n.want]=!0,s.ax=this.ax,s.az=this.az)}else h=this.post(t,n,f)}else this.plan=null,h=this.post(t,n,f);let d=h[0]-n.x,u=h[1]-n.z,v=Qa(d,u);if(v>.12){let m=Math.min(1,v/.55)*(.8+.2*r);s.mx=d/v*m,s.mz=u/v*m,s.ax===void 0&&(s.ax=0)}if(s.az===void 0&&(s.az=0),t.haz.length&&r>.25&&!n.boss)for(let m of t.haz){if(m.k==="bola"){let M=n.x-m.x,E=n.z-m.z;if(m.team===n.team&&Math.abs(E)<1.2&&M*m.v>0&&Math.abs(M)<4.4&&this.dodge(m,r)){s.mx*=.5,s.mz=E<0?-1:1;break}continue}let g=n.x-m.x,_=n.z-m.z,b=Qa(g,_);if(m.team===n.team&&b<(m.k==="ban"?.95:1.5)&&this.dodge(m,r)){let M=b||1;s.mx=Ls(s.mx*.4+(g||.3)/M,-1,1),s.mz=Ls(s.mz*.4+_/M,-1,1);break}}if(n.energy>=100&&!n.sup){let m=t.last!==n.team&&c>.2;(_u[n.kind]||n.kind==="zorro"?m:t.last===n.team&&c<.3)&&a()<.006+r*.05&&(s.power=!0)}return s}dodge(t,e){let n=this.id;return t.see=t.see||{},t.see[n]===void 0&&(t.see[n]=this.rng()<e*.85),t.see[n]}choose(t,e,n){let s=Mu(e.team),r=t.path.pts,a=t.t-t.hitAt-t.pathT,o=t.ball,l=this.s;if(o.out)return null;let c=u=>{let v=null,m=1e9,g=u.speed*(u.fast>0?1.7:1)*(u.slow?.5:1)*.92;for(let _=Math.max(0,Math.floor(a*60));_<r.length;_+=3){let b=r[_];if(b.p[2]*s<.2||b.n>1||t.serve&&b.n===0)continue;let M=b.p[1],E=u.jump+(l>.3?.8:.3);if(M>E||M<.22)continue;let y=b.t-a,x=b.p[0],S=Ls(b.p[2]*s+.35,.7,Qd-.5)*s,R=Math.max(0,Qa(x-u.x,S-u.z)-u.reach*.55),A=R/g+.04;if(A>y+.06)continue;let L=M>2.05&&b.v[1]<2,H=Math.abs(S)<5,N=y*.55+Math.abs(M-1)*.7;L?N=H?.1-l*.5+y*.3:1.2-l*.5+y*.4:b.n===0&&(N=H?.5+y*.4+Math.abs(M-1.2)*.3:1.5+y),N+=Math.max(0,A-y*.8)*2,N<m&&(m=N,v={x:x-(x>=u.x?.55:-.55),z:S,t:b.t,h:M,smash:L,near:H,late:A>y*.85,n:b.n})}return v&&{...v,cost:m}},h=c(e),p=!!h;if(n){let u=c(n);if(u&&h){let v=r[Math.min(r.length-1,Math.max(0,Math.round(h.t*60)))].p[0],m=(v*e.home>0?-.35:.35)+(n.bot?0:v*n.home>0?.5:-.1);p=h.cost+m<u.cost||h.cost+m===u.cost&&e.id<n.id}else if(!h&&!u){let v=r[r.length-1].p;if(p=Qa(v[0]-e.x,v[2]-e.z)<Qa(v[0]-n.x,v[2]-n.z),p)return{x:v[0],z:Ls(v[2]*s,.7,Qd-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}}else if(!h){let u=r[r.length-1].p;return{x:u[0],z:Ls(u[2]*s,.7,Qd-.5)*s,t:r[r.length-1].t,mine:!0,late:!0,h:.5}}if(!p||!h)return null;let f=t.men.filter(u=>u.team!==e.team),d=f.every(u=>Math.abs(u.z)<5.6);return this.lobFor!==t.hitAt&&(this.lobFor=t.hitAt,this.lob=this.rng()<(h.smash?0:d?.2+l*.35:h.late?.4:.07),this.short=this.rng()<(d?0:l*.13)),{...h,mine:!0,lob:this.lob||this.short}}aim(t,e,n){let s=t.men.filter(c=>c.team!==e.team),r=Mu(e.team),a=this.rng,o=0,l=-9;for(let c of[-1,-.6,-.2,.2,.6,1]){let h=c*aS*.8,p=Math.min(...s.map(f=>Qa(f.x+f.vx*.3-h,(f.z+r*8.5)*.35)))+a()*(1-this.s)*7;p>l&&(l=p,o=c)}this.ax=o,this.az=this.short&&n.lob?-r:0}post(t,e,n){let s=Mu(e.team),r=t.ball,a=t.men.filter(d=>d.team!==e.team),o,l,c=t.last!==e.team,h=a.some(d=>Math.abs(d.z)>7.6),p=t.path&&t.path.land,f=t.last===e.team&&p&&Math.abs(p.p[2])>9.4;if(l=c?Math.abs(e.z)<5.2?3.7:9:f||h?3.5+(1-this.s)*1.6:8.4,this.s<.2&&(l=Math.max(l,6)),n){let d=n.bot?e.home:(Math.sign(n.x-(e.home>0?.8:-.8))||1)*-1;n.bot||(e.home=d),o=d*3+Ls(r.p[0],-4,4)*.28}else o=Ls(r.p[0],-5,5)*.3,l=Math.max(l,c?7.6:5.4);return[o,l*s]}};var $r=[{id:"carbono",f:"r",c:["#15161f","#c6ff1a"],up:"control"},{id:"rayo",f:"l",c:["#10142e","#22d3ff"],up:"reach"},{id:"volcan",f:"d",c:["#160d14","#ff4a1f"],up:"power"},{id:"calavera",f:"r",c:["#f2f3f8","#14121a"],up:"control",wins:3},{id:"galaxia",f:"l",c:["#1c0f4a","#ff4fd8"],up:"reach",wins:6},{id:"oro",f:"d",c:["#ffc22e","#17141f"],up:"power",wins:10}],cr=i=>$r.find(t=>t.id===i)||$r[0],sp={gorila:"volcan",rana:"carbono",zorro:"volcan",elefante:"oro",pulpo:"galaxia",lobo:"rayo",camaleon:"galaxia",toro:"calavera"},rp={r:[.182,.365,.125,.1,.56],l:[.176,.41,.1,.095,.58],d:[.176,.47,.075,.135,.585]},ap=(i,t)=>{let[e,n,s,r,a]=rp[t];i.moveTo(-.024,.13),i.bezierCurveTo(-.06,.2,-e,n-.13,-e,n),i.bezierCurveTo(-e,n+s,-r,a,0,a),i.bezierCurveTo(r,a,e,n+s,e,n),i.bezierCurveTo(e,n-.13,.06,.2,.024,.13),i.closePath()},xg=i=>{let t=rp[i][1]+(i==="d"?-.03:.005),e=[];for(let[n,s]of[[0,1],[.052,6],[.102,11]])for(let r=0;r<s;r++){let a=r/s*6.283+n*9;e.push([Math.cos(a)*n,t+Math.sin(a)*n])}return e},lr=.2,op=.11,Su=.5,tp={},ep={},np={};function vg(i,t){let[e,n]=t.c,s=rp[t.f][1],r=(l,c,h=0,p=s)=>{i.fillStyle=c,i.beginPath(),i.arc(h,p,l,0,7),i.fill()},a=(l,c)=>{i.fillStyle=c,i.beginPath(),l.forEach(([h,p],f)=>i[f?"lineTo":"moveTo"](h,p)),i.closePath(),i.fill()};i.fillStyle=e,i.fillRect(-lr,op-.02,lr*2,Su+.04);let o=(l,c,h)=>{i.strokeStyle=c,i.lineWidth=h,i.lineJoin="miter",i.beginPath(),l.forEach(([p,f],d)=>i[d?"lineTo":"moveTo"](p,f)),i.stroke()};if(t.id==="carbono"){for(let l=-20;l<30;l++)o([[-.2,l*.026],[.2,l*.026+.2]],l%2?"#1e202c":"#262936",.011);a([[-.2,s-.1],[.2,s+.06],[.2,s+.13],[-.2,s-.03]],n),a([[-.2,s+0],[.2,s+.16],[.2,s+.18],[-.2,s+.02]],"#ffffff")}if(t.id==="rayo"){for(let l of[-.11,.11])o([[l+.03,s+.24],[l-.035,s+.03],[l+.03,s+.045],[l-.03,s-.24]],"#22d3ff55",.02);a([[.06,s+.17],[-.1,s-.025],[-.015,s-.012],[-.06,s-.18],[.105,s+.04],[.015,s+.028]],n),a([[.03,s+.1],[-.055,s-.003],[.005,s+.006],[-.03,s-.1],[.06,s+.027],[0,s+.018]],"#e9fcff")}if(t.id==="volcan"&&(a([[-.2,.1],[.2,.1],[.2,s-.02],[.15,s+.09],[.1,s-.03],[.045,s+.13],[-.01,s-.01],[-.075,s+.1],[-.12,s-.03],[-.2,s+.07]],"#d81f2a"),a([[-.2,.1],[.2,.1],[.2,s-.09],[.13,s],[.08,s-.09],[.03,s+.04],[-.03,s-.08],[-.09,s+.01],[-.13,s-.1],[-.2,s-.04]],n),a([[-.2,.1],[.2,.1],[.2,s-.16],[.11,s-.08],[.05,s-.16],[0,s-.05],[-.06,s-.16],[-.12,s-.09],[-.2,s-.16]],"#ffd21f")),t.id==="calavera"){r(.108,n,0,s+.025),i.fillStyle=n,i.fillRect(-.06,s-.125,.12,.08);for(let l of[1,-1])a([[l*.016,s+.03],[l*.078,s+.052],[l*.074,s-.012],[l*.03,s-.022]],e);a([[0,s-.02],[.016,s-.05],[-.016,s-.05]],e);for(let l of[-.03,0,.03])o([[l,s-.128],[l,s-.078]],e,.008)}if(t.id==="galaxia"){let l=i.createRadialGradient(-.05,s+.05,0,0,s,.24);l.addColorStop(0,"#ff4fd8"),l.addColorStop(.45,"#5a22d8"),l.addColorStop(1,"#120a33"),i.fillStyle=l,i.fillRect(-lr,0,lr*2,1);for(let c=0;c<60;c++){let h=c*2.399,p=.022*Math.sqrt(c);r(c%6?.0028:.007,"#ffffff",Math.cos(h)*p,s+Math.sin(h)*p)}o([[-.2,s-.13],[.2,s+.05]],"#2ff0ff",.012),o([[-.2,s-.16],[.2,s+.02]],"#ff4fd8",.008)}t.id==="oro"&&(a([[-.2,.2],[.2,.42],[.2,.52],[-.2,.3]],"#ffe89a"),a([[-.1,s-.075],[.1,s-.075],[.13,s+.075],[.055,s+.01],[0,s+.115],[-.055,s+.01],[-.13,s+.075]],n)),i.lineWidth=.036,i.strokeStyle=t.id==="oro"?"#17141f":n,i.beginPath(),ap(i,t.f),i.stroke()}function oS(i){if(tp[i.id])return tp[i.id];let t=document.createElement("canvas"),e=640;t.width=lr*2*e,t.height=Su*e;let n=t.getContext("2d");n.setTransform(e,0,0,-e,lr*e,(op+Su)*e),vg(n,i);let s=new gn(t);return s.colorSpace=tn,s.anisotropy=4,tp[i.id]=s}function lS(i){if(ep[i])return ep[i];let t=new As;ap(t,i);let e=new Ks;e.moveTo(0,.165),e.lineTo(-.036,.225),e.lineTo(.036,.225),e.closePath(),t.holes.push(e);for(let[a,o]of xg(i)){let l=new Ks;l.absarc(a,o,.0115,0,6.283,!0),t.holes.push(l)}let n=new js(t,{depth:.036,bevelEnabled:!0,bevelSize:.009,bevelThickness:.009,bevelSegments:2,curveSegments:9});n.translate(0,0,-.018);let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,(s.getX(a)+lr)/(lr*2),(s.getY(a)-op)/Su);return ep[i]=n}var bu=null,ip=null;function yg(i){let t=cr(i),e=new Te;bu||(bu=new di(.023,.15,4,10),bu.translate(0,.045,0),ip=new Ye(.031,.031,.02,12),ip.translate(0,-.045,0));let n=new Bt(lS(t.f),new He({map:oS(t),roughness:.3,metalness:0})),s=new Bt(bu,new He({color:"#23253a",roughness:.85})),r=new Bt(ip,s.material);return n.castShadow=!0,e.add(n,s,r),e.scale.setScalar(1.22),e.userData.shared=!0,e}function lp(i){if(np[i])return np[i];let t=cr(i),e=document.createElement("canvas"),n=150;e.width=80,e.height=112;let s=e.getContext("2d");s.setTransform(n,0,0,-n,40,92),s.lineCap="round",s.strokeStyle="#1a1b4b",s.lineWidth=.075,s.beginPath(),s.moveTo(0,-.05),s.lineTo(0,.16),s.stroke(),s.strokeStyle="#ffffff",s.lineWidth=.042,s.stroke(),s.lineWidth=.034,s.strokeStyle="#1a1b4b",s.beginPath(),ap(s,t.f),s.stroke(),s.save(),s.clip(),vg(s,t),s.restore(),s.fillStyle="rgba(26,27,75,.55)";for(let[r,a]of xg(t.f))s.beginPath(),s.arc(r,a,.008,0,7),s.fill();return np[i]=e.toDataURL()}var $i=Math.hypot,wu=(i,t,e)=>i<t?t:i>e?e:i,_g=i=>{let t=new bt(i);return[t.r,t.g,t.b]},Eu=class{constructor(){this.prims=[],this.paints=[],this.bones=[],this.map={},this.extra=[]}bone(t,e,n){return this.map[t]=this.bones.length,this.bones.push({name:t,parent:e?this.map[e]:-1,pos:n}),this}_p(t,e,n,s,r){let a=n==="T";return this.prims.push({...t,b:this.map[e],c:a?[1,1,1]:_g(n),t:a?1:0,k:s===void 0?.05:s,tag:r||e}),this}ell(t,e,n,s,r,a,o){let l=null;if(o){let u=new ae().makeRotationFromEuler(new Ln(...o)).elements;l=[u[0],u[1],u[2],u[4],u[5],u[6],u[8],u[9],u[10]]}let c=typeof s=="number"?[s,s,s]:s,h=Math.max(...c),p=c.map(u=>1/u),f=c.map(u=>1/u/u),d=Math.min(...c);return this._p({c0:n,rad:h,d(u,v,m){let g=u-n[0],_=v-n[1],b=m-n[2];if(l){let y=g*l[0]+_*l[1]+b*l[2],x=g*l[3]+_*l[4]+b*l[5],S=g*l[6]+_*l[7]+b*l[8];g=y,_=x,b=S}if(d===h)return $i(g,_,b)-h;let M=$i(g*p[0],_*p[1],b*p[2]),E=$i(g*f[0],_*f[1],b*f[2]);return E<1e-6?-d:M*(M-1)/E}},t,e,r,a)}cap(t,e,n,s,r,a,o,l){let c=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],h=c[0]**2+c[1]**2+c[2]**2||1e-9;return this._p({d(p,f,d){let u=p-n[0],v=f-n[1],m=d-n[2],g=wu((u*c[0]+v*c[1]+m*c[2])/h,0,1);return $i(u-c[0]*g,v-c[1]*g,m-c[2]*g)-(r+(a-r)*g)}},t,e,o,l)}rbox(t,e,n,s,r,a,o,l){let c=null;if(l){let h=new ae().makeRotationFromEuler(new Ln(...l)).elements;c=[h[0],h[1],h[2],h[4],h[5],h[6],h[8],h[9],h[10]]}return this._p({d(h,p,f){let d=h-n[0],u=p-n[1],v=f-n[2];if(c){let m=d*c[0]+u*c[1]+v*c[2],g=d*c[3]+u*c[4]+v*c[5],_=d*c[6]+u*c[7]+v*c[8];d=m,u=g,v=_}return d=Math.abs(d)-s[0]+r,u=Math.abs(u)-s[1]+r,v=Math.abs(v)-s[2]+r,$i(Math.max(d,0),Math.max(u,0),Math.max(v,0))+Math.min(Math.max(d,u,v),0)-r}},t,e,a,o)}tor(t,e,n,s,r,a,o,l){let c=null;if(l){let f=new ae().makeRotationFromEuler(new Ln(...l)).elements;c=[f[0],f[1],f[2],f[4],f[5],f[6],f[8],f[9],f[10]]}let[h,p]=s;return this._p({d(f,d,u){let v=f-n[0],m=d-n[1],g=u-n[2];if(c){let M=v*c[0]+m*c[1]+g*c[2],E=v*c[3]+m*c[4]+g*c[5],y=v*c[6]+m*c[7]+g*c[8];v=M,m=E,g=y}let _=$i(v/h,g/p)||1e-6,b=$i(v/h/h,g/p/p)||1e-6;return $i(_*(_-1)/b,m)-r}},t,e,a,o)}cut(){return this.prims[this.prims.length-1].cut=1,this}chain(t,e,n,s,r){for(let a=0;a<n.length-1;a++)this.cap(Array.isArray(t)?t[Math.min(a,t.length-1)]:t,e,n[a],n[a+1],n[a][3],n[a+1][3],a?Math.min(.02,s||.02):s,r);return this}paint(t,e){let n=t==="T";return this.paints.push({c:n?[1,1,1]:_g(t),t:n?1:0,f:e}),this}dist(t,e,n){let s=1e9;for(let r of this.prims){let a=r.d(t,e,n),o=r.k;if(r.cut){s=Math.max(s,-a);continue}if(s>1e8){s=a;continue}if(o<=0){a<s&&(s=a);continue}let l=Math.max(o-Math.abs(s-a),0)/o;s=Math.min(s,a)-l*l*o*.25}return s}grad(t,e,n,s=.006){let r=[this.dist(t+s,e,n)-this.dist(t-s,e,n),this.dist(t,e+s,n)-this.dist(t,e-s,n),this.dist(t,e,n+s)-this.dist(t,e,n-s)],a=$i(...r)||1;return[r[0]/a,r[1]/a,r[2]/a]}hit(t,e,n=1.5){let s=$i(...e),r=e.map(o=>o/s),a=n;for(let o=0;o<90;o++){let l=this.dist(t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a);if(l<.001||(a-=l*.8,a<0))break}return[t[0]+r[0]*a,t[1]+r[1]*a,t[2]+r[2]*a]}mesh(t=.02){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let X=-1.4;X<=1.4;X+=.1)for(let J=-.2;J<=2.7;J+=.1)for(let tt=-1.4;tt<=1.4;tt+=.1)if(this.dist(X,J,tt)<.13){let xt=[X,J,tt];for(let q=0;q<3;q++)e[q]=Math.min(e[q],xt[q]-.13),n[q]=Math.max(n[q],xt[q]+.13)}let s=5,r=[0,1,2].map(X=>Math.ceil((n[X]-e[X])/t/s)*s+1),[a,o,l]=r,c=new Float32Array(a*o*l).fill(1),h=(X,J,tt)=>X+a*(J+o*tt),p=t*s*.9;for(let X=0;X<l-1;X+=s)for(let J=0;J<o-1;J+=s)for(let tt=0;tt<a-1;tt+=s){let xt=this.dist(e[0]+(tt+s/2)*t,e[1]+(J+s/2)*t,e[2]+(X+s/2)*t);if(Math.abs(xt)>p*1.35){if(xt<0)for(let q=X;q<=X+s;q++)for(let pt=J;pt<=J+s;pt++)for(let yt=tt;yt<=tt+s;yt++)c[h(yt,pt,q)]===1&&(c[h(yt,pt,q)]=-1);continue}for(let q=X;q<=X+s;q++)for(let pt=J;pt<=J+s;pt++)for(let yt=tt;yt<=tt+s;yt++){let st=h(yt,pt,q);Math.abs(c[st])===1&&(c[st]=this.dist(e[0]+yt*t,e[1]+pt*t,e[2]+q*t))}}let f=new Int32Array(a*o*l).fill(-1),d=[],u=[],v=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],m=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],g=new Array(8);for(let X=0;X<l-1;X++)for(let J=0;J<o-1;J++)for(let tt=0;tt<a-1;tt++){let xt=0,q=h(tt,J,X);g[0]=c[q],g[1]=c[q+1],g[2]=c[q+a],g[3]=c[q+a+1],g[4]=c[q+a*o],g[5]=c[q+a*o+1],g[6]=c[q+a*o+a],g[7]=c[q+a*o+a+1];for(let wt=0;wt<8;wt++)g[wt]<0&&(xt|=1<<wt);if(xt===0||xt===255)continue;let pt=0,yt=0,st=0,lt=0;for(let[wt,Qt]of m)if(g[wt]<0!=g[Qt]<0){let Rt=g[wt]/(g[wt]-g[Qt]);pt+=v[wt][0]+(v[Qt][0]-v[wt][0])*Rt,yt+=v[wt][1]+(v[Qt][1]-v[wt][1])*Rt,st+=v[wt][2]+(v[Qt][2]-v[wt][2])*Rt,lt++}f[q]=d.length/3,d.push(e[0]+(tt+pt/lt)*t,e[1]+(J+yt/lt)*t,e[2]+(X+st/lt)*t)}let _=(X,J,tt,xt,q)=>{X<0||J<0||tt<0||xt<0||(q?u.push(X,J,tt,X,tt,xt):u.push(X,tt,J,X,xt,tt))};for(let X=1;X<l-1;X++)for(let J=1;J<o-1;J++)for(let tt=1;tt<a-1;tt++){let xt=h(tt,J,X),q=c[xt]<0;q!==c[xt+1]<0&&_(f[h(tt,J-1,X-1)],f[h(tt,J,X-1)],f[xt],f[h(tt,J-1,X)],q),q!==c[xt+a]<0&&_(f[h(tt-1,J,X-1)],f[h(tt-1,J,X)],f[xt],f[h(tt,J,X-1)],q),q!==c[xt+a*o]<0&&_(f[h(tt-1,J-1,X)],f[h(tt,J-1,X)],f[xt],f[h(tt-1,J,X)],q)}let b=d.length/3,M=[],E=this.prims,y=new Float64Array(this.bones.length);for(let X=0;X<b;X++){let J=d[X*3],tt=d[X*3+1],xt=d[X*3+2],q=this.grad(J,tt,xt),pt=wu(this.dist(J,tt,xt),-t,t);J-=q[0]*pt,tt-=q[1]*pt,xt-=q[2]*pt,q=this.grad(J,tt,xt);let yt=1e9,st=E.map(Rt=>{let It=Rt.cut?9:Rt.d(J,tt,xt);return It<yt&&(yt=It),It});y.fill(0),st.forEach((Rt,It)=>{let oe=Rt-yt;oe<.16&&(y[E[It].b]+=Math.exp(-oe/.022))});let lt=0;for(let Rt of[.03,.08,.16])lt+=wu((Rt-this.dist(J+q[0]*Rt,tt+q[1]*Rt,xt+q[2]*Rt))/Rt,0,1);let wt=[...y.keys()].sort((Rt,It)=>y[It]-y[Rt]).slice(0,4),Qt=wt.reduce((Rt,It)=>Rt+y[It],0);M.push({p:[J,tt,xt],n:q,ao:1-lt/3*.75,b:wt,w:wt.map(Rt=>y[Rt]/Qt),c:this.colorAt(J,tt,xt,q)})}let x=[],S=[],R=[],A=[],L=[],H=[],N=new Map,W=0,G=(X,J)=>{let tt=X.k||(X.k=new Map);if(tt.has(J))return tt.get(J);let xt=this.pal[J];return x.push(...X.p),S.push(...X.n),R.push(xt[0]*X.ao,xt[1]*X.ao,xt[2]*X.ao,xt[3]),A.push(...X.b),L.push(...X.w),tt.set(J,W),W++},nt=(X,J,tt)=>{let xt=X.p.map((st,lt)=>st+(J.p[lt]-st)*tt),q=X.n.map((st,lt)=>st+(J.n[lt]-st)*tt),pt=$i(...q)||1,yt=tt<.5?X:J;return{p:xt,n:q.map(st=>st/pt),ao:X.ao+(J.ao-X.ao)*tt,b:yt.b,w:yt.w}},Y=(X,J,tt,xt)=>{let q=new Map;X.b.forEach((st,lt)=>q.set(st,X.w[lt]*(1-tt))),J.b.forEach((st,lt)=>q.set(st,(q.get(st)||0)+J.w[lt]*tt));let pt=[...q].sort((st,lt)=>lt[1]-st[1]).slice(0,4),yt=pt.reduce((st,lt)=>st+lt[1],0);for(;pt.length<4;)pt.push([0,0]);return xt.b=pt.map(st=>st[0]),xt.w=pt.map(st=>st[1]/yt),xt},ot=(X,J)=>{let tt=X<J?X*1e6+J:J*1e6+X;if(N.has(tt))return N.get(tt);let xt=M[Math.min(X,J)],q=M[Math.max(X,J)],pt=0,yt=1;for(let wt=0;wt<7;wt++){let Qt=(pt+yt)/2,Rt=nt(xt,q,Qt);this.colorAt(...Rt.p,Rt.n)===xt.c?pt=Qt:yt=Qt}let st=wu((pt+yt)/2,.02,.98),lt=Y(xt,q,st,nt(xt,q,st));return N.set(tt,lt),lt};for(let X=0;X<u.length;X+=3){let J=[u[X],u[X+1],u[X+2]],tt=J.map(It=>M[It].c);if(tt[0]===tt[1]&&tt[1]===tt[2]){H.push(...J.map(It=>G(M[It],tt[0])));continue}let xt=[0,1,2].map(It=>tt[It]!==tt[(It+1)%3]?ot(J[It],J[(It+1)%3]):null),q=xt.indexOf(null);if(q<0){let It=M[J[0]],oe=Y(It,M[J[1]],.5,nt(nt(It,M[J[1]],.5),M[J[2]],.333));for(let ht=0;ht<3;ht++){let Et=G(M[J[ht]],tt[ht]),St=G(xt[ht],tt[ht]),Nt=G(xt[(ht+2)%3],tt[ht]),_t=G(oe,tt[ht]);H.push(Et,St,_t,Et,_t,Nt)}continue}let pt=q,yt=(q+1)%3,st=(q+2)%3,lt=xt[yt],wt=xt[st],Qt=tt[pt],Rt=tt[st];H.push(G(M[J[pt]],Qt),G(M[J[yt]],Qt),G(lt,Qt),G(M[J[pt]],Qt),G(lt,Qt),G(wt,Qt),G(wt,Rt),G(lt,Rt),G(M[J[st]],Rt))}let Z=new ve;return Z.setAttribute("position",new Yt(x,3)),Z.setAttribute("normal",new Yt(S,3)),Z.setAttribute("color",new Yt(R,4)),Z.setAttribute("skinIndex",new qs(A,4)),Z.setAttribute("skinWeight",new Yt(L,4)),Z.setIndex(H),Z}colorAt(t,e,n,s){if(!this.pal){this.pal=[];let l=new Map;for(let c of[...this.prims,...this.paints]){let h=c.c.join()+c.t;l.has(h)||(l.set(h,this.pal.length),this.pal.push([...c.c,c.t])),c.i=l.get(h)}}let r=null,a=1e9;for(let l of this.prims){if(l.cut)continue;let c=l.d(t,e,n);c<a&&(a=c,r=l)}let o=r.i;for(let l of this.paints)l.f(t,e,n,r.tag,s)<0&&(o=l.i);return o}},cp={sombra:["#04050b","#14172b","#35e0ff",.1],toxico:["#04110a","#0f6b2f","#c6ff1a",.12],lava:["#120306","#c4161c","#ffc62e",.2],hielo:["#0a1c4d","#3d8bff","#f2fbff",.08],neon:["#13063a","#c01ee0","#4df3ff",.18],oro:["#8a4a00","#f7b41a","#fff4bd",.16]};function Mg(i,t={},e=""){let n=cp[e],s=new He({vertexColors:!0,roughness:.62,metalness:0,...t}),r={tc:{value:new bt(i)},rim:{value:.55},fl:{value:new Me(1,1,1,0)},s0:{value:new bt(n?n[0]:0)},s1:{value:new bt(n?n[1]:0)},s2:{value:new bt(n?n[2]:0)},sk:{value:n?1:0},se:{value:n?n[3]:0}};return s.userData.u=r,e==="oro"&&(s.roughness=.3,s.metalness=.35),s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 tc,s0,s1,s2; uniform float rim,sk,se; uniform vec4 fl; float gk=0.;`).replace("#include <color_fragment>","vec3 bc=vColor.rgb; if(sk>.5){ float g=sqrt(clamp(dot(bc,vec3(.34,.5,.16)),0.,1.)); vec3 r=mix(mix(s0,s1,smoothstep(0.,.5,g)),s2,smoothstep(.5,.92,g)); gk=smoothstep(.55,.9,g)*(1.-vColor.a); bc=mix(r,bc,vColor.a); } diffuseColor.rgb*=mix(bc,vColor.rgb*tc,vColor.a);").replace("#include <opaque_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6); outgoingLight+=diffuseColor.rgb*gk*se*4.+fr*rim*(diffuseColor.rgb*.8+.12)*(.45+.55*normal.y); outgoingLight=mix(outgoingLight,fl.rgb,fl.a*(.35+.65*fr));
#include <opaque_fragment>`)},s}var $n=i=>{i(1,"L"),i(-1,"R")},pr="#171826",Nn="#f4f5fa";function hr(i,t){let{hip:e,hx:n,leg:s,legR:r,foot:a,sh:o,arm:l,armR:c,hand:h,chest:p,neck:f,col:d}=t;i.bone("hips",null,[0,e,0]).bone("chest","hips",[0,p,0]).bone("head","chest",[0,f,t.nz||0]),$n((u,v)=>{let m=[u*o[0],o[1],o[2]||0],g=[u*.5,-.866,0],_=m.map((W,G)=>W+g[G]*l[0]),b=_.map((W,G)=>W+g[G]*l[1]),M=(W,G,nt)=>W.map((Y,ot)=>Y+g[ot]*nt*G);i.bone("ua"+v,"chest",m).bone("fa"+v,"ua"+v,_).bone("ha"+v,"fa"+v,b),i.cap("ua"+v,d.arm,m,_,c[0],c[1],t.ak||.05,"arm").cap("fa"+v,d.fore||d.arm,_,b,c[1],c[2],.025,"fore"),t.long&&i.cap("fa"+v,d.arm,_,M(b,-.02,1),c[1]*1.02,c[2]*1.42,.02,"arm").cap("fa"+v,d.cuff||pr,M(b,-.035,1),M(b,.012,1),c[2]*1.2,c[2]*1.16,.006,"cuff"),t.band&&i.cap("fa"+v,t.band,M(_,l[1]*.5,1),M(_,l[1]*.86,1),c[2]*1.22,c[2]*1.2,.006,"band");{let W=b.map((Y,ot)=>Y+g[ot]*h*.5),G=[-u*.866,-.5,0],nt=(Y,ot,Z)=>[W[0]+g[0]*h*Y+G[0]*h*ot,W[1]+g[1]*h*Y+G[1]*h*ot,W[2]+h*Z];i.ell("ha"+v,d.hand,W,[h*.9,h*.9,h*.98],.025,"hand");for(let Y of[-1,0,1])i.cap("ha"+v,d.fing||d.hand,nt(.62,-.42,Y*.6),nt(.62,.42,Y*.6),h*.33,h*.31,.012,"fing");i.cap("ha"+v,d.fing||d.hand,nt(-.1,.62,.55),nt(.42,.78,.3),h*.32,h*.27,.015,"fing")}let E=[u*n,e,0],y=[u*n,e-s[0],.012],x=[u*n,e-s[0]-s[1],0];i.bone("th"+v,"hips",E).bone("sh"+v,"th"+v,y).bone("ft"+v,"sh"+v,x),i.cap("th"+v,d.leg,E,y,r[0],r[1],.045,"leg");let S=t.shorts?.1:1;i.cap("sh"+v,t.shorts?d.shin:d.leg,y,x,r[1]*(t.shorts?.8:1),r[2],.025,t.shorts?"shin":"leg"),S<1?i.cap("sh"+v,d.leg,[y[0],y[1]+.06,y[2]],[y[0],y[1]-S*.5,y[2]],r[1]*1.02,r[1]*1.2,.01,"leg"):i.tor("sh"+v,d.leg,[x[0],x[1]+.07,x[2]],[r[2]*.95,r[2]],.024,.012,"leg").tor("sh"+v,d.leg,[x[0],x[1]+.125,x[2]+.004],[r[2]*1.02,r[2]*1.02],.02,.012,"leg",[.18,0,u*.12]),t.cargo&&i.rbox("th"+v,d.leg,[E[0]+u*r[0]*.92,e-s[0]*.72,0],[.024,.075,.06],.014,.006,"bolsa",[0,0,u*-.05]).rbox("th"+v,d.leg,[E[0]+u*r[0]*.98,e-s[0]*.55,0],[.026,.022,.064],.012,.004,"bolsa",[0,0,u*-.05]);let R=x[0]+u*.012,[A,L,H]=a,N=H*.36;i.rbox("ft"+v,d.sole||Nn,[R,L*.36,N],[A*1.12,L*.4,H*1.1],L*.34,.004,"sole").ell("ft"+v,d.foot,[R,L*.82,N+H*.12],[A,L*.74,H*.92],.012,"foot").cap("ft"+v,d.foot,[x[0],L*.9,0],[x[0],x[1]+.06,-.012],A*.86,r[2]*1.12,.03,"foot").rbox("ft"+v,d.sole||Nn,[R,L*1.5,N*.75],[A*.46,L*.34,H*.36],.02,.01,"lace",[.45,0,0])}),i.o=t,i.paint(t.toe||pr,(u,v,m,g)=>g==="foot"?Math.min(a[2]*.98-m,Math.abs(m-a[2]*.02+(v-.1)*.8)-.018):1,.004)}var ur=(i,t,e,n,s,r={})=>i.extra.push({t:"eyes",x:t,y:e,z:n,r:s,...r}),bg=(i,t,e,n="#14121a")=>i.extra.push({t:"gloss",c:t,r:e,col:n}),fr=(i,t,e,n,s,r=.02,a="hair",o="head")=>i.cap(o,t,e,n,s,.006,r,a);function Sg(i,t,e,n,s,r={}){let a=r.col||"T",o=(t+e)/2;i.ell("chest",a,[0,o+.07,0],[n,(e-t)*.58,s],.05,"torso").rbox("chest",a,[0,t+.09,.003],[n*.86,.1,s*.9],.08,.05,"torso").tor("hips",r.hem||pr,[0,t-.012,.004],[n*.74,s*.8],.03,.012,"hem"),r.nopocket||i.rbox("chest",a,[0,t+.1,s*.8],[n*.56,.062,.04],.026,.004,"pocket",[-.06,0,0]),i.tor("chest",a,[0,e+.012,-.03],[n*.56,s*.78],.052,.015,"hood",[.34,0,0]).ell("chest",a,[0,e-.02,-s*1],[n*.62,.1,.085],.04,"hood"),$n(l=>i.extra.push({t:"cord",a:[l*.052,e-.02],b:[l*.066,e-.2]}))}var Tu=(i,t,e,n=.012)=>i.paint(t,(s,r,a,o)=>o==="leg"?Math.abs((Math.abs(s)-e)*.62-a*.78)-n+(Math.abs(s)<e?1:0):1),cS=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"];function dr(i,t,e,n,s=Nn,r=["torso"]){let a=n*.58,o=n*.125,l=n*.24,c=t.length,h=d=>(d-(c-1)/2)*(a+l),p=(d,u,v,m,g,_)=>Math.max(Math.abs(d-v)-g,Math.abs(u-m)-_),f={a:[0,n/2-o/2,a/2,o/1.6],g:[0,0,a/2,o/1.6],d:[0,-n/2+o/2,a/2,o/1.6],f:[-a/2+o/2,n/4,o/1.6,n/4],b:[a/2-o/2,n/4,o/1.6,n/4],e:[-a/2+o/2,-n/4,o/1.6,n/4],c:[a/2-o/2,-n/4,o/1.6,n/4]};i.paint(s,(d,u,v,m,g)=>{if(v>-.03||!r.includes(m)||g&&g[2]>-.15)return 1;let _=u-e,b=-d-_*.16,M=1;for(let E=0;E<c;E++)for(let y of cS[+t[E]])M=Math.min(M,p(b-h(E),_,...f[y]));return M})}var wg=(i,t,e,n,s,r)=>(Math.hypot((Math.abs(i)-e)/s,(t-n)/r)-1)*s,Ol=(i,t,e,n,s)=>i.ell("hips",s,[0,t+.015,0],[e,.125,n],.04,"short"),hS={zorro(i){let t="#f2641a",e="#fff0dc",n="#2b1712",s="#1d1f33";hr(i,{hip:.84,hx:.098,leg:[.38,.37],legR:[.094,.072,.056],foot:[.076,.07,.15],sh:[.19,1.33,-.005],arm:[.27,.25],armR:[.068,.058,.044],hand:.066,chest:1,neck:1.43,nz:.015,long:!0,col:{arm:"T",hand:n,fing:t,leg:s,foot:Nn,cuff:pr,sole:Nn},toe:t}),Ol(i,.84,.165,.125,s),Sg(i,.93,1.36,.195,.135),i.cap("head",e,[0,1.36,.01],[0,1.47,.03],.075,.08,.03,"neck"),i.ell("head",t,[0,1.6,.02],[.158,.152,.165],.03,"head").cap("head",t,[0,1.6,.1],[0,1.555,.275],.098,.046,.04,"head").cap("head",e,[0,1.525,.1],[0,1.522,.262],.07,.036,.02,"jaw"),$n(r=>{i.rbox("head",t,[r*.07,1.655,.14],[.06,.017,.04],.015,.025,"brow",[.35,r*.25,r*.28]),fr(i,e,[r*.1,1.555,.05],[r*.235,1.47,-.03],.062,.03,"cheek"),fr(i,e,[r*.1,1.52,.04],[r*.18,1.4,0],.05,.03,"cheek")}),$n((r,a)=>{i.bone("ear"+a,"head",[r*.095,1.71,-.01]).cap("ear"+a,t,[r*.092,1.69,-.01],[r*.168,1.95,-.045],.067,.01,.02,"ear")}),i.paint(n,(r,a,o,l)=>l==="ear"?1.87-a:1).paint(n,(r,a,o,l,c)=>l==="ear"&&c[2]>.5&&a<1.86&&a>1.73?Math.abs(Math.abs(r)-.1-(a-1.7)*.3)-.024:1);for(let[r,a,o]of[[[0,1.73,.06],[.12,1.85,.13],.05],[[-.04,1.73,.05],[.03,1.89,.1],.052],[[.05,1.72,.07],[.17,1.77,.16],.044],[[-.05,1.72,-.02],[-.04,1.87,-.05],.05],[[0,1.7,-.09],[0,1.79,-.2],.055]])fr(i,"#ff8a2b",r,a,o,.018);i.paint(e,(r,a,o,l)=>l==="head"&&o>.1?a-1.548-Math.abs(r)*.55:1),ur(i,.073,1.61,.14,.042,{iris:"#22e08a",lid:"#c44a0e",tone:.46,tilt:.3}),bg(i,[0,1.575,.318],[.026,.02,.02]),i.extra.push({t:"mouth",y:1.512,w:.058,skew:.009,fang:1},{t:"ring",on:"earL",c:[.158,1.8,-.012],r:.026,a:[0,.5,0]}),i.bone("tail1","hips",[0,.86,-.1]).bone("tail2","tail1",[0,.8,-.36]).bone("tail3","tail2",[0,.95,-.6]),i.chain(["tail1","tail2"],t,[[0,.86,-.09,.04],[0,.78,-.32,.1],[0,.92,-.56,.13]],.03,"tail").cap("tail3",e,[0,.92,-.56],[0,1.24,-.68],.124,.008,.03,"tail"),Tu(i,"T",.1,.013),dr(i,"7",1.11,.19)},lobo(i){let t="#5f6f92",e="#e9eefb",n="#2e3752",s="#20222f";hr(i,{hip:.85,hx:.105,leg:[.385,.37],legR:[.1,.078,.066],foot:[.084,.08,.155],sh:[.225,1.35,-.005],arm:[.28,.26],armR:[.076,.064,.054],hand:.073,chest:1,neck:1.46,nz:.015,long:!0,cargo:!0,col:{arm:s,hand:n,fing:t,leg:"#2b3148",foot:s,cuff:"T",sole:"#ffffff"},toe:"#5fd8ff"}),Ol(i,.85,.18,.135,"#2b3148");for(let r=0;r<5;r++)i.rbox("chest","T",[0,.972+r*.087,.003],[[.2,.212,.222,.226,.19][r],.052,[.142,.152,.158,.154,.13][r]],.05,.006,"vest");i.paint(pr,(r,a,o,l)=>l==="vest"&&o>0?Math.abs(r)-.011:1),i.tor("chest","T",[0,1.4,0],[.125,.115],.05,.012,"vest",[.16,0,0]),i.tor("hips",s,[0,.92,0],[.17,.115],.026,.01,"hem"),i.ell("head",t,[0,1.62,.015],[.168,.158,.172],.03,"head").cap("head",t,[0,1.63,.1],[0,1.578,.3],.104,.052,.035,"head").cap("head",e,[0,1.54,.09],[0,1.538,.285],.08,.043,.02,"jaw"),$n(r=>{i.rbox("head",n,[r*.074,1.682,.145],[.066,.02,.042],.017,.02,"brow",[.35,r*.25,r*.34]),fr(i,e,[r*.11,1.6,.03],[r*.27,1.55,-.05],.068,.03,"cheek"),fr(i,t,[r*.1,1.55,0],[r*.24,1.44,-.05],.062,.03,"cheek"),fr(i,e,[r*.07,1.5,.04],[r*.13,1.38,.06],.055,.03,"cheek")}),$n((r,a)=>{i.bone("ear"+a,"head",[r*.1,1.73,-.01]).cap("ear"+a,t,[r*.096,1.72,-.01],[r*.155,1.94,-.05],.066,.01,.02,"ear")}),i.paint(n,(r,a,o,l,c)=>l==="ear"&&c[2]>.5&&a<1.87&&a>1.76?Math.abs(Math.abs(r)-.102-(a-1.73)*.27)-.025:1);for(let[r,a,o]of[[[0,1.74,.05],[0,1.86,.06],.055],[[.03,1.74,-.01],[.05,1.88,-.06],.055],[[-.03,1.74,-.02],[-.05,1.87,-.09],.055],[[0,1.7,-.1],[0,1.8,-.24],.068],[[0,1.62,-.13],[0,1.65,-.3],.075],[[0,1.52,-.11],[0,1.47,-.27],.07]])fr(i,n,r,a,o,.02);i.paint(e,(r,a,o,l)=>l==="head"&&o>.08?a-1.572-Math.abs(r)*.62:1).paint(e,(r,a,o,l)=>l==="head"&&o>.02?Math.hypot((r+.078)*1+(a-1.62)*.3,0)-.008+(a>1.73||a<1.545?1:0):1),ur(i,.076,1.628,.145,.041,{iris:"#5fe6ff",lid:n,tone:.5,tilt:.36}),bg(i,[0,1.602,.35],[.03,.023,.021]),i.extra.push({t:"mouth",y:1.528,w:.068,skew:-.02,fang:1}),dr(i,"13",1.15,.17,Nn,["vest"]),i.bone("tail1","hips",[0,.88,-.12]).bone("tail2","tail1",[0,.78,-.32]).bone("tail3","tail2",[0,.7,-.52]),i.chain(["tail1","tail2"],t,[[0,.88,-.1,.05],[0,.76,-.3,.095],[0,.7,-.5,.1]],.03,"tail").cap("tail3",e,[0,.7,-.5],[0,.82,-.78],.096,.008,.03,"tail")},gorila(i){let t="#33394f",e="#8c93a8",n="#1d2133",s="#16182a";hr(i,{hip:.74,hx:.15,leg:[.32,.33],legR:[.13,.1,.078],foot:[.1,.08,.17],sh:[.37,1.36,-.01],arm:[.35,.34],armR:[.132,.118,.1],hand:.108,chest:.92,neck:1.46,nz:.06,shorts:!0,band:"T",ak:.09,col:{arm:t,hand:e,leg:s,shin:t,foot:"T",sole:Nn},toe:s}),i.ell("hips",s,[0,.79,0],[.24,.15,.18],.05,"short").ell("chest","T",[0,1.02,.01],[.265,.2,.195],.07,"torso").ell("chest","T",[0,1.25,.015],[.345,.185,.215],.08,"torso").ell("chest",t,[0,1.4,-.05],[.27,.13,.15],.07,"neck"),$n(r=>i.ell("chest","T",[r*.13,1.29,.13],[.145,.1,.1],.05,"torso")),i.paint(t,(r,a,o,l)=>l==="torso"?Math.min(wg(r,a,.37,1.35,.2,.23),1.365-a+Math.abs(r)*.25):1),i.ell("head",t,[0,1.6,.03],[.165,.175,.175],.04,"head").ell("head",n,[0,1.735,-.02],[.125,.085,.15],.03,"crest").rbox("head",n,[0,1.79,0],[.115,.035,.125],.03,.02,"crest",[-.12,0,0]).ell("head",e,[0,1.525,.15],[.14,.095,.1],.03,"muz").ell("head",e,[0,1.62,.165],[.12,.05,.05],.03,"muz").rbox("head",t,[0,1.676,.165],[.135,.028,.052],.025,.025,"brow",[.25,0,0]).ell("head",t,[0,1.45,.13],[.115,.055,.085],.03,"chin"),$n(r=>i.ell("head",e,[r*.17,1.6,.02],[.03,.05,.036],.01,"ear")),ur(i,.062,1.625,.2,.035,{iris:"#ffb01f",lid:n,tone:.5,tilt:.3}),i.extra.push({t:"nostril",y:1.565,x:.03,r:.013},{t:"mouth",y:1.5,w:.088,skew:.016,fang:1},{t:"ring",on:"head",c:[.178,1.55,.025],r:.022,a:[0,.4,0]},{t:"chain",y:1.36,w:.125,drop:.15}),Tu(i,"T",.16,.02),dr(i,"99",1.13,.22)},toro(i){let t="#4a2a22",e="#d9b08c",n="#24130f",s="#1b1c2c",r="#efe3cb";hr(i,{hip:.82,hx:.135,leg:[.36,.36],legR:[.125,.095,.07],foot:[.096,.078,.165],sh:[.315,1.39,-.01],arm:[.31,.29],armR:[.108,.09,.074],hand:.09,chest:1,neck:1.5,nz:.05,shorts:!0,band:pr,ak:.08,col:{arm:t,hand:t,fing:n,leg:"T",shin:t,foot:s,sole:"#ff3b2f"},toe:Nn}),i.ell("hips","T",[0,.86,0],[.2,.14,.16],.05,"short").ell("chest","T",[0,1.07,.01],[.225,.2,.165],.06,"torso").ell("chest","T",[0,1.29,.01],[.295,.17,.19],.07,"torso").ell("chest",t,[0,1.43,-.05],[.23,.12,.14],.06,"neck").cap("head",t,[0,1.42,0],[0,1.55,.04],.13,.12,.05,"neck"),i.paint(t,(a,o,l,c)=>c==="torso"?Math.min(wg(a,o,.33,1.38,.19,.23),1.36-o+Math.abs(a)*.55):1).paint(Nn,(a,o,l,c)=>c==="torso"?Math.abs(o-1)-.02:1),Tu(i,Nn,.14,.02),dr(i,"66",1.19,.2),i.ell("head",t,[0,1.65,.04],[.155,.165,.165],.04,"head").cap("head",t,[0,1.64,.12],[0,1.56,.24],.115,.085,.05,"head").ell("head",e,[0,1.545,.265],[.102,.072,.075],.025,"muz").ell("head",e,[0,1.49,.2],[.075,.045,.085],.02,"jaw").rbox("head",t,[0,1.71,.17],[.12,.026,.05],.022,.025,"brow",[.3,0,0]),$n((a,o)=>{i.chain("head",r,[[a*.11,1.75,0,.055],[a*.235,1.775,.02,.048],[a*.325,1.84,.07,.034],[a*.35,1.945,.13,.008]],.015,"horn"),i.bone("ear"+o,"head",[a*.15,1.68,-.02]).cap("ear"+o,t,[a*.14,1.675,-.02],[a*.285,1.625,-.05],.05,.012,.015,"ear")}),i.paint(n,(a,o,l,c)=>c==="horn"?1.86-o:1);for(let[a,o,l]of[[[0,1.8,.08],[.05,1.75,.225],.05],[[-.04,1.8,.07],[-.05,1.77,.215],.046],[[.04,1.8,.05],[.11,1.81,.17],.045],[[0,1.81,-.01],[0,1.89,.06],.055],[[0,1.78,-.08],[0,1.83,-.18],.06],[[0,1.68,-.12],[0,1.67,-.25],.065]])fr(i,n,a,o,l,.02);ur(i,.079,1.655,.175,.037,{iris:"#ff4a2a",lid:n,tone:.52,tilt:.36}),i.extra.push({t:"nostril",y:1.56,x:.046,r:.016},{t:"mouth",y:1.488,w:.06,skew:.016},{t:"ring",on:"head",c:[0,1.505,.338],r:.034,a:[.25,0,0],w:.0085}),i.bone("tail1","hips",[0,.9,-.14]).bone("tail2","tail1",[0,.72,-.28]).chain(["tail1","tail2"],t,[[0,.9,-.13,.022],[0,.74,-.27,.017],[0,.56,-.3,.015]],.02,"tail").cap("tail2",n,[0,.57,-.3],[0,.42,-.33],.04,.01,.01,"tail")},rana(i){let t="#15182a",e="#b6ff1a",n="#0d0f1c",s="#262a44";hr(i,{hip:.84,hx:.11,leg:[.38,.37],legR:[.09,.062,.046],foot:[.08,.06,.165],sh:[.2,1.3,-.005],arm:[.28,.27],armR:[.06,.05,.042],hand:.07,chest:.98,neck:1.41,nz:.015,shorts:!0,band:Nn,col:{arm:t,hand:t,fing:e,leg:s,shin:t,foot:e,sole:Nn},toe:pr}),Ol(i,.85,.16,.125,s),Sg(i,.95,1.33,.19,.13,{hem:s}),i.cap("head",t,[0,1.36,0],[0,1.45,.02],.07,.08,.03,"neck"),i.ell("head",t,[0,1.555,.03],[.2,.115,.175],.03,"head").ell("head",e,[0,1.5,.055],[.185,.065,.16],.02,"jaw").ell("head",t,[0,1.58,.13],[.13,.07,.1],.04,"head"),$n(r=>{i.ell("head",t,[r*.115,1.665,.05],[.078,.072,.078],.03,"socket"),i.rbox("head",e,[r*.118,1.722,.085],[.062,.014,.042],.013,.012,"brow",[.25,r*.2,r*.3])}),ur(i,.118,1.668,.074,.066,{iris:"#ff3b2f",lid:n,slit:!0,sep:!0,tone:.42,tilt:.32}),i.extra.push({t:"nostril",y:1.6,x:.03,r:.009},{t:"mouth",y:1.528,w:.15,skew:.02}),i.paint(e,(r,a,o,l)=>l==="head"||l==="socket"?Math.min(Math.abs(Math.sin(r*17+o*9+1)*.04+o+.06)-.02,Math.hypot(r,a-1.66,o-.02)-.035,Math.hypot(Math.abs(r)-.16,o+.02)-.02)+(o>.14?1:0):l==="arm"?Math.abs(Math.sin(a*34))*.06-.022:l==="shin"?Math.abs(Math.sin(a*26+1))*.06-.02:l==="fore"?Math.abs(Math.sin(a*30))*.06-.02:1,.006),Tu(i,"T",.112,.014),dr(i,"04",1.09,.16)},camaleon(i){let t="#0fae8c",e="#c4f7a8",n="#0a6b62",s="#ff2f9a",r="#15161f";hr(i,{hip:.85,hx:.1,leg:[.385,.37],legR:[.088,.062,.05],foot:[.08,.092,.15],sh:[.185,1.33,-.005],arm:[.27,.25],armR:[.064,.055,.042],hand:.064,chest:1,neck:1.44,nz:.01,long:!0,col:{arm:"T",hand:r,fing:t,leg:"#2a1f3f",foot:r,cuff:r,sole:s},toe:Nn}),Ol(i,.85,.165,.125,"#2a1f3f"),i.ell("chest","T",[0,1.21,0],[.195,.19,.135],.05,"torso").ell("chest",r,[0,1.02,0],[.148,.13,.108],.03,"belly").tor("chest",r,[0,1.36,-.01],[.105,.095],.036,.015,"neck",[.3,0,0]),$n(o=>{for(let l=0;l<3;l++)i.cap("chest","#e6e9f5",[o*(.125+l*.036),1.4-l*.013,0],[o*(.142+l*.042),1.455-l*.016,0],.015,.003,.002,"stud")}),i.tor("hips","#e6e9f5",[0,.915,0],[.145,.108],.016,.004,"belt"),i.paint(r,(o,l,c,h)=>h==="torso"&&c>0?Math.abs(o)-.022-Math.max(0,l-1.18)*.42:1),dr(i,"77",1.21,.17),i.cap("head",t,[0,1.38,0],[0,1.48,.02],.066,.075,.03,"neck").ell("head",t,[0,1.59,.02],[.145,.135,.165],.03,"head").cap("head",t,[0,1.58,.1],[0,1.552,.235],.092,.052,.035,"head").ell("head",e,[0,1.5,.1],[.105,.045,.14],.02,"jaw").cap("head",n,[0,1.66,0],[0,1.77,-.2],.08,.06,.05,"crest");for(let[o,l,c,h,p]of[[1.7,.1,1.81,.15,.034],[1.73,.05,1.89,.075,.038],[1.755,-.01,1.95,-.01,.042],[1.78,-.07,1.97,-.11,.042],[1.79,-.13,1.94,-.21,.04],[1.77,-.19,1.86,-.3,.036]])i.cap("head",s,[0,o,l],[0,c,h],p,.008,.014,"hair");$n(o=>{i.ell("head",t,[o*.128,1.625,.085],[.074,.074,.07],.025,"socket")}),ur(i,.157,1.63,.11,.05,{iris:"#ffd21f",lid:n,sep:!0,out:.6,tone:.5,tilt:.25}),i.extra.push({t:"mouth",y:1.518,w:.088,skew:.024},{t:"nostril",y:1.575,x:.024,r:.008},{t:"ring",on:"head",c:[-.03,1.5,.238],r:.015,a:[0,.4,0],w:.005}),i.bone("tail1","hips",[0,.86,-.1]).bone("tail2","tail1",[0,.76,-.34]).bone("tail3","tail2",[0,.84,-.58]);let a=[[0,.86,-.08,.064],[0,.76,-.26,.054],[0,.73,-.44,.046]];for(let o=0;o<9;o++){let l=-1.2+o*.75,c=.19*(1-o*.085);a.push([0,.93+Math.sin(l)*c,-.54-Math.cos(l)*c*.9,.042-o*.0028])}i.chain(["tail1","tail2","tail3"],t,a,.03,"tail"),i.paint(n,(o,l,c,h)=>h==="tail"?Math.sin(c*42)*.02+.008:h==="head"?Math.sin((l*1.2-c)*40)*.02+.013+(c>.06?1:0):1,.01).paint(s,(o,l,c,h)=>h==="head"&&c>.06?Math.abs(Math.abs(o)-.066-(1.6-l)*.5)-.011+(l>1.59?1:0):1)},pulpo(i){let t="#7a35d8",e="#4a1a96",n="#ff5fd0",s="#17142b";hr(i,{hip:.85,hx:.1,leg:[.385,.37],legR:[.09,.062,.048],foot:[.078,.088,.148],sh:[.185,1.33,-.005],arm:[.27,.25],armR:[.072,.064,.042],hand:.064,chest:1,neck:1.44,nz:.01,long:!0,col:{arm:"T",hand:s,fing:t,leg:s,foot:Nn,cuff:s,sole:n},toe:n}),Ol(i,.85,.165,.125,s),i.ell("chest","T",[0,1.23,0],[.205,.18,.15],.05,"torso").tor("chest",s,[0,1.1,0],[.15,.108],.032,.014,"hem").ell("chest",t,[0,1,0],[.138,.13,.104],.02,"belly").tor("chest",s,[0,1.385,-.005],[.092,.085],.034,.012,"collar",[.2,0,0]),i.paint(Nn,(a,o,l,c)=>c==="torso"&&l>0?Math.abs(a)-.008:1).paint(s,(a,o,l,c)=>c==="torso"&&l>0?Math.abs(o-1.24)-.02+(Math.abs(a)<.06?1:0):1),dr(i,"8",1.24,.17),i.cap("head",t,[0,1.38,0],[0,1.48,.02],.062,.07,.03,"neck").ell("head",t,[0,1.6,.03],[.15,.155,.155],.03,"head").ell("head",t,[0,1.71,-.06],[.155,.13,.165],.06,"head").ell("head",t,[0,1.51,.06],[.098,.065,.1],.035,"head"),$n(a=>i.rbox("head",e,[a*.072,1.69,.155],[.056,.013,.03],.012,.014,"brow",[.3,a*.25,a*.32])),[[.12,1.7,.02,.21,1.53,.06,.235,1.33,.04],[-.12,1.7,.02,-.21,1.53,.06,-.235,1.33,.04],[.115,1.72,-.1,.23,1.55,-.12,.25,1.3,-.15],[-.115,1.72,-.1,-.23,1.55,-.12,-.25,1.3,-.15],[.05,1.72,-.17,.09,1.52,-.23,.1,1.24,-.24],[-.05,1.72,-.17,-.09,1.52,-.23,-.1,1.24,-.24]].forEach((a,o)=>{let l="te"+o,c=a.slice(0,3),h=a.slice(3,6),p=a.slice(6),f=Math.sign(c[0]);i.bone(l+"a","head",c).bone(l+"b",l+"a",h).chain([l+"a",l+"b",l+"b"],t,[[...c,.066],[...h,.056],[...p,.038],[p[0]+f*.045,p[1]-.085,p[2]+.03,.018]],.035,"tent").tor(l+"b","#ffc93a",[h[0]*.45+p[0]*.55,h[1]*.45+p[1]*.55,h[2]*.45+p[2]*.55],[.044,.044],.01,.003,"aro",[0,0,f*-.12])}),i.paint(n,(a,o,l,c,h)=>c==="tent"?o-1.33:1,.01).paint(e,(a,o,l,c)=>c==="head"?Math.min(Math.hypot(a-.07,o-1.81,l+.02)-.03,Math.hypot(a+.06,o-1.79,l-.02)-.024,Math.hypot(a+.01,o-1.84,l+.09)-.034):1).paint(s,(a,o,l,c)=>c==="head"&&l>.08?Math.max(Math.abs(o-1.632-(Math.abs(a)-.07)*.42)-.016,.108-Math.abs(a),Math.abs(a)-.15):1),ur(i,.069,1.63,.15,.046,{iris:"#ffd21f",lid:e,tone:.42,tilt:.32,slit:!0}),i.extra.push({t:"mouth",y:1.525,w:.052,skew:.018},{t:"nostril",y:1.575,x:.013,r:.006})},elefante(i){let t="#66708a",e="#454d66",n="#c98f9d",s="#1a1c2a",r="#f3ead6";hr(i,{hip:.78,hx:.17,leg:[.34,.34],legR:[.155,.13,.11],foot:[.12,.1,.185],sh:[.37,1.4,-.01],arm:[.33,.31],armR:[.135,.12,.1],hand:.112,chest:.98,neck:1.54,nz:.04,ak:.09,band:"#ffc93a",col:{arm:t,hand:t,leg:"#2c2f45",foot:s,sole:"#5a5f78"},toe:"T"}),i.ell("hips","#2c2f45",[0,.84,0],[.28,.17,.22],.05,"short").ell("chest",Nn,[0,1.1,.03],[.29,.25,.235],.06,"tee").ell("chest","T",[0,1.14,-.01],[.335,.25,.24],.05,"torso").ell("chest","T",[0,1.33,-.01],[.36,.16,.22],.06,"torso").tor("chest",s,[0,1.46,-.02],[.18,.15],.042,.02,"collar",[.3,0,0]),i.tor("hips",s,[0,.93,0],[.255,.2],.034,.012,"hem"),i.paint(Nn,(a,o,l,c)=>c==="torso"&&l>0?Math.abs(a)-.1-Math.max(0,1.42-o)*.06:1).paint(s,(a,o,l,c)=>c==="torso"&&l>0?Math.abs(Math.abs(a)-.115-Math.max(0,1.42-o)*.06)-.015:1),dr(i,"00",1.2,.25),i.ell("head",t,[0,1.74,.03],[.2,.195,.195],.05,"head").ell("head",t,[0,1.66,.13],[.145,.13,.13],.05,"head").rbox("head",e,[0,1.795,.195],[.15,.026,.045],.023,.03,"brow",[.3,0,0]);for(let[a,o,l,c]of[[1.9,.12,1.98,.17],[1.92,.05,2.03,.07],[1.93,-.02,2.05,-.04],[1.91,-.09,2.02,-.15],[1.86,-.14,1.94,-.24]])i.cap("head",s,[0,a,o],[0,l,c],.045,.012,.014,"hair");i.bone("tr1","head",[0,1.66,.24]).bone("tr2","tr1",[0,1.4,.37]),i.chain(["tr1","tr1","tr2","tr2"],t,[[0,1.7,.19,.085],[0,1.55,.32,.07],[0,1.37,.37,.058],[0,1.23,.42,.05],[0,1.2,.5,.046]],.05,"trunk"),$n((a,o)=>{i.bone("ear"+o,"head",[a*.18,1.77,-.01]).ell("ear"+o,t,[a*.35,1.71,-.04],[.18,.225,.042],.04,"ear",[0,a*-.4,a*-.2]).ell("ear"+o,t,[a*.5,1.6,.02],.045,0,"ear").cut(),i.chain("head",r,[[a*.095,1.6,.2,.036],[a*.135,1.49,.32,.032],[a*.135,1.5,.47,.024],[a*.115,1.58,.57,.007]],.012,"tusk"),i.tor("head","#ffc93a",[a*.1365,1.492,.37],[.034,.034],.011,.002,"aro",[1.5,0,0])}),i.paint(n,(a,o,l,c,h)=>c==="ear"&&h[2]>.5?Math.hypot((Math.abs(a)-.36)/.12,(o-1.7)/.16)*.12-.12:1,.012).paint(e,(a,o,l,c)=>c==="trunk"?Math.sin((o*.9-l*.6)*75)*.02+.012:1,.012),ur(i,.092,1.745,.2,.038,{iris:"#ffb01f",lid:e,tone:.52,tilt:.34}),i.extra.push({t:"ring",on:"earL",c:[.41,1.535,.06],r:.03,a:[0,.3,0]}),i.bone("tail1","hips",[0,.9,-.2]).chain("tail1",e,[[0,.9,-.19,.026],[0,.72,-.32,.018],[0,.6,-.34,.028]],.02,"tail")}},hp={};function uS(i){let t=i.iris+(i.slit?"s":"")+(i.big?"b":"");if(hp[t])return hp[t];let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,512,256);let s=128,r=128,a=i.big?50:42,o=n.createRadialGradient(s,r+10,4,s,r,a);o.addColorStop(0,i.iris),o.addColorStop(.75,i.iris),o.addColorStop(1,"#00000088"),n.fillStyle=i.iris,n.beginPath(),n.arc(s,r,a,0,7),n.fill(),n.fillStyle=o,n.fill(),n.lineWidth=5,n.strokeStyle="#1a1420",n.stroke(),n.fillStyle="#120d16",n.beginPath(),i.slit?n.ellipse(s,r,a*.7,a*.34,0,0,7):n.arc(s,r,a*.6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(s+a*.34,r-a*.4,a*.3,0,7),n.fill(),n.beginPath(),n.arc(s-a*.34,r+a*.4,a*.13,0,7),n.fill();let l=new gn(e);return l.colorSpace=tn,l.anisotropy=4,hp[t]=l}var up={},Bl=null;async function Eg(i){try{let t=await fetch(i);if(!t.ok)return;let{head:e,gz:n}=await t.json(),s=atob(n),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);Bl={head:e,b:await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}}catch{Bl=null}}function fS(i){let t=Bl.head[i],e=t.n,n=new ve,s=(r,a,o,l,c=Float32Array,h=e)=>{let p=new r(Bl.b,a,h*o),f=new r(1),d=new c(h*o);for(let u=0;u<o;u++){f[0]=0;for(let v=0;v<h;v++)f[0]+=p[u*h+v],d[v*o+u]=l?l(f[0]):f[0]}return new qe(d,o)};return n.setAttribute("position",s(Int16Array,t.p,3,r=>r/8e3)),n.setAttribute("normal",s(Int8Array,t.m,3,r=>r/120)),n.setAttribute("color",s(Uint8Array,t.c,4,r=>(r/255)**2)),n.setAttribute("skinIndex",s(Uint8Array,t.b,4,null,Uint16Array)),n.setAttribute("skinWeight",s(Uint8Array,t.w,4,r=>r/255)),n.setIndex(s(Int32Array,t.i,1,null,Uint32Array,t.t)),n}function dS(i,t){let e=i+t;if(up[e])return up[e];let n=new Eu;return hS[i](n),up[e]={C:n,geo:Bl?fS(i):n.mesh(t)}}function Tg(i,t,e=.024,n="carbono",s=""){let{C:r,geo:a}=dS(i,e),o=r.bones.map(y=>{let x=new ka;return x.name=y.name,x}),l=new Te,c={};r.bones.forEach((y,x)=>{let S=y.parent<0?[0,0,0]:r.bones[y.parent].pos;o[x].position.set(y.pos[0]-S[0],y.pos[1]-S[1],y.pos[2]-S[2]),y.parent<0?l.add(o[x]):o[y.parent].add(o[x]),c[y.name]=o[x]});let h=Mg(t,{},s),p=new jo(a,h);p.castShadow=!0,p.receiveShadow=!0,p.frustumCulled=!1,l.add(p),l.updateMatrixWorld(!0),p.bind(new Qo(o));let f=y=>r.bones[r.map[y]].pos,d=f("head"),u=(y,x=d)=>[y[0]-x[0],y[1]-x[1],y[2]-x[2]],v={eyes:[],lids:[],mouths:{}},m=new He({color:"#ffc93a",metalness:.55,roughness:.25,emissive:"#a86a00",emissiveIntensity:.3}),g=(y,x)=>new He({color:y,roughness:.35,...x}),_=c.head;for(let y of r.extra){if(y.t==="eyes"&&$n(x=>{let S=new Te,R=y.sep?[x*y.x,y.y,y.z]:r.hit([x*y.x,y.y,0],[0,0,1]);y.sep||(R[2]-=y.r*.3),S.position.set(...u(R)),y.out&&(S.rotation.y=x*y.out);let A=new Bt(new ze(y.r,28,20),new fl({map:uS(y),roughness:.12,clearcoat:1,clearcoatRoughness:.05})),L=new Bt(new ze(y.r*1.1,28,14,0,6.2832,0,1.5708),g(y.lid,{roughness:.6}));y.sep||S.scale.set(1,1.18,1);let H=new Te;H.add(L),S.add(A,H),_.add(S),v.eyes.push(A),v.lids.push({g:H,s:x,tone:y.tone||0,tilt:y.tilt||0})}),y.t==="gloss"){let x=new Bt(new ze(1,20,14),g(y.col,{roughness:.2}));x.scale.set(...y.r),x.position.set(...u(y.c)),_.add(x)}if(y.t==="nostril"&&$n(x=>{let S=r.hit([x*y.x,y.y,0],[0,0,1]),R=new Bt(new ze(1,12,8),g("#1d1620"));R.scale.set(y.r,y.r*.8,y.r*.5),R.position.set(...u(S)),_.add(R)}),y.t==="blush"){let x=r.hit([y.x,y.y,0],[0,0,1]),S=r.grad(...x),R=new Bt(new Js(y.r,20),new Be({color:y.col,transparent:!0,opacity:.5,depthWrite:!1}));R.position.set(...u(x.map((A,L)=>A+S[L]*.006))),R.lookAt(...R.position.toArray().map((A,L)=>A+S[L])),_.add(R)}if(y.t==="cord"){let x=f("chest"),S=H=>{let N=r.hit([H[0],H[1],0],[0,0,1],.6),W=r.grad(...N);return new U(...u(N.map((G,nt)=>G+W[nt]*.006),x))},R=[0,.33,.66,1].map(H=>S([y.a[0]+(y.b[0]-y.a[0])*H,y.a[1]+(y.b[1]-y.a[1])*H])),A=new Bt(new Vi(new wi(R),10,.0085,6),g(Nn,{roughness:.8})),L=new Bt(new di(.0115,.03,3,8),g(pr));L.position.copy(R[3]),A.castShadow=!0,c.chest.add(A,L)}if(y.t==="ring"){let x=y.on,S=r.bones[r.map[x]].pos,R=new Bt(new sn(y.r,y.w||.0065,8,22),m);R.position.set(...u(y.c,S)),R.rotation.set(...y.a),R.castShadow=!0,c[x].add(R)}if(y.t==="chain"){let S=f("chest"),R=new sn(.021,.0085,6,12);for(let A=0;A<19;A++){let L=A/18*2-1,H=[L*y.w,y.y-(1-L*L)*y.drop,0],N=r.hit(H,[0,0,1],.6),W=r.grad(...N),G=new Bt(R,m);G.position.set(...u(N.map((nt,Y)=>nt+W[Y]*.01),S)),G.rotation.set(A%2?1.2:.15,0,Math.atan2(L*y.drop*2,y.w)),G.castShadow=!0,c.chest.add(G)}}if(y.t==="hair")for(let x=0;x<y.n;x++){let S=(x-(y.n-1)/2)*.5,R=new Bt(new Dn(.022,.13,8),g(y.col,{roughness:.7}));R.position.set(...u([y.at[0]+S*.07,y.at[1]+.02,y.at[2]])),R.rotation.set(-.35,0,-S),R.castShadow=!0,_.add(R)}if(y.t==="mouth"){let x=(R,A)=>{let L=[];for(let W=0;W<=14;W++){let G=W/14*2-1,nt=r.hit([G*A,y.y+(G*G-.5)*R+(R>0?G*(y.skew||0):0),0],[0,0,1]);L.push(new U(...u(nt)))}let H=new Vi(new wi(L),28,.0068,6);return new Bt(H,g("#2a1520",{roughness:.6}))},S=()=>{let R=y.w*.82,A=Math.min(.075,y.w*.7),L=[],H=[],N=12,W=5;for(let Y=0;Y<=W;Y++)for(let ot=0;ot<=N;ot++){let Z=ot/N*2-1,X=-Y/W*A*Math.sqrt(Math.max(0,1-Z*Z)),J=r.hit([Z*R,y.y+.012+X,0],[0,0,1]),tt=u(J);L.push(tt[0],tt[1],tt[2]+.007)}for(let Y=0;Y<W;Y++)for(let ot=0;ot<N;ot++){let Z=Y*(N+1)+ot;H.push(Z,Z+N+1,Z+1,Z+1,Z+N+1,Z+N+2)}let G=new ve;G.setAttribute("position",new Yt(L,3));let nt=[];for(let Y=0;Y<=W;Y++)for(let ot=0;ot<=N;ot++)nt.push(...Y<2?[.95,.95,.92]:Y>W*.7?[.8,.16,.24]:[.1,.02,.05]);return G.setAttribute("color",new Yt(nt,3)),G.setIndex(H),G.computeVertexNormals(),new Bt(G,new He({vertexColors:!0,side:Ue,roughness:.6}))};v.mouths={smile:x(y.w*.22,y.w),sad:x(y.w*-.4,y.w*.8),open:S()};for(let R of Object.values(v.mouths))_.add(R)}}let b=[],M=(y,x)=>{let S=yg(n),R=new U(0,0,1),A=new U(x*.5,-.866,0).cross(R).normalize(),L=r.o.hand*.5;return S.quaternion.setFromRotationMatrix(new ae().makeBasis(new U().crossVectors(R,A),R,A)),S.position.set(x*.5*L,-.866*L,r.o.hand*.5),c[y].add(S),b.push(S),S};M("haR",-1),i==="pulpo"&&M("haL",1);let E={hip:f("hips"),th:f("thL"),sh:f("shL"),ft:f("ftL"),ua:f("uaL"),fa:f("faL"),ha:f("haL")};return{root:l,mesh:p,mat:h,B:c,face:v,palas:b,kind:i,spec:E,C:r,hand:r.o.hand}}var Cu=1.34,rn=(i,t,e)=>new U(i,t,e),si=Rl.clamp,fp=Rl.lerp,Re=(i,t,e,n,s,r={})=>({uR:rn(...i).normalize(),fR:rn(...t).normalize(),pd:rn(...e).normalize(),uL:rn(...n).normalize(),fL:rn(...s).normalize(),tw:0,ln:0,rl:0,hy:0,hp:0,nw:0,...r}),Ae={ready:Re([-.45,-.78,.3],[.25,.05,.95],[.25,.8,.5],[.45,-.78,.3],[-.3,.1,.95],{ln:.16,hy:-.05}),idle:Re([-.38,-.9,.12],[-.1,-.45,.85],[.1,.5,.85],[.38,-.9,.05],[.1,-.75,.5],{ln:.02}),run:Re([-.5,-.8,.15],[-.05,.1,.95],[-.2,.85,.35],[.4,-.85,.1],[-.1,.2,.95],{ln:.3,hy:-.04}),fh0:Re([-.8,-.2,-.5],[-.45,.4,-.75],[-.2,.95,-.15],[.25,-.15,.95],[-.3,.2,.92],{tw:-.75,ln:.12,hy:-.08}),fh1:Re([-.65,-.4,.65],[-.62,-.05,.78],[-.9,.25,.3],[.6,-.6,.3],[.3,.1,.9],{tw:.12,ln:.16,hy:-.06}),fh2:Re([.25,.1,.95],[.75,.55,.15],[.35,.8,-.5],[.75,-.55,-.2],[.5,-.2,.6],{tw:.8,ln:.1}),bh0:Re([.35,-.35,.85],[.85,.05,.2],[.5,.85,-.1],[.45,-.5,.75],[-.35,.1,.9],{tw:.85,ln:.12,hy:-.08}),bh1:Re([-.05,-.35,.92],[.25,-.02,.95],[.9,.3,.25],[.6,-.6,.1],[.4,-.1,.8],{tw:.05,ln:.16,hy:-.06}),bh2:Re([-.75,.15,.6],[-.6,.55,.5],[-.55,.8,-.1],[.7,-.6,-.3],[.4,-.5,.4],{tw:-.7,ln:.08}),sm0:Re([-.6,.6,-.5],[.05,.45,-.9],[.15,-.65,-.7],[.2,.85,.5],[0,.97,.2],{tw:-.55,ln:-.24,hp:-.25}),sm1:Re([-.3,.92,.2],[-.25,.95,.12],[.15,.97,.22],[.5,.1,.7],[-.1,-.2,.9],{tw:.1,ln:.05,hp:-.1}),sm2:Re([.2,-.15,.95],[.35,-.7,.6],[.4,-.85,.35],[.6,-.6,-.2],[.2,-.3,.7],{tw:.6,ln:.55}),lb2:Re([-.25,.75,.6],[.05,.95,.2],[.1,.92,-.25],[.6,-.5,.2],[.3,.2,.9],{tw:.3,ln:-.1}),dv:Re([-.15,.95,.2],[-.05,.98,.15],[.05,.98,.2],[.5,.75,.1],[.3,.9,.2],{hp:-.5}),up:Re([-.5,.82,.05],[-.12,.98,.1],[-.2,.97,.1],[.5,.82,.05],[.12,.98,.1],{ln:-.1,hp:-.2}),sad:Re([-.16,-.97,.12],[-.02,-.93,.35],[0,-.45,.9],[.16,-.97,.12],[.02,-.93,.35],{ln:.42,hp:.5,hy:-.05}),dz:Re([-.6,-.75,0],[-.3,-.85,.3],[-.3,-.6,.7],[.6,-.75,0],[.3,-.85,.3],{hp:.25,hy:-.06}),cast:Re([-.9,.15,.3],[-.35,.9,.3],[-.2,.95,.2],[.9,.15,.3],[.35,.9,.3],{ln:-.18,hp:-.2,hy:-.05}),pound:Re([-.55,-.45,.55],[.8,.35,.5],[.4,.85,.3],[.55,-.45,.55],[-.8,.35,.5],{ln:-.15,hp:-.15})};for(let i of["fh0","fh1","fh2","bh0","bh1","bh2","sm1","sm2","lb2","dv"])Ae[i].nw=1;Ae.show=Re([-.62,-.78,.12],[-.86,.42,.3],[.1,1,-.06],[.45,-.86,.1],[-.42,-.55,.72],{ln:.02});Ae.hombro=Re([-.42,-.84,.34],[.06,.82,.57],[-.22,.62,-.75],[.66,-.72,-.2],[-.72,-.5,.48],{ln:-.05,tw:.12,rl:-.05,hp:-.1,nw:1});Ae.cruz=Re([-.3,-.9,.32],[.82,.12,.56],[.9,.42,.2],[.32,-.9,.3],[-.86,.06,.5],{ln:-.06,hp:-.12,nw:1});Ae.reta=Re([-.42,-.84,.34],[.06,.82,.57],[-.22,.62,-.75],[.3,-.14,.94],[.02,.06,1],{ln:.06,tw:-.16,hp:.06,nw:1});Object.assign(Ae,{b1:Re([-.75,-.6,.25],[-.85,-.45,.3],[-.3,.5,.8],[-.05,-.85,.55],[-.75,-.5,.45],{rl:.1}),b2:Re([.05,-.85,.55],[.75,-.5,.45],[.3,.5,.8],[.75,-.6,.25],[.85,-.45,.3],{rl:-.1}),b3:Re([-.95,-.05,.2],[.1,-.7,.7],[.2,.5,.8],[.95,-.05,.2],[-.1,-.7,.7],{ln:.12,hp:-.15}),b4:Re([-.8,.4,.1],[-.5,-.75,.35],[-.2,.6,.8],[.8,.4,.1],[.5,-.75,.35],{ln:.22,hp:.15,hy:-.05}),b5:Re([-.62,.78,.1],[-.55,.83,.05],[-.5,.8,.2],[.55,-.8,.1],[-.35,-.55,.75],{tw:-.3,rl:-.12}),b6:Re([.3,-.6,.75],[.75,-.6,.3],[.6,-.5,.6],[.7,-.65,-.1],[-.2,-.5,.85],{tw:.35,rl:.1,hy:-.07}),b7:Re([-1,0,.05],[-.05,1,.05],[0,1,.1],[1,0,.05],[.05,-1,.05],{nw:0}),b8:Re([-1,0,.05],[-.05,-1,.05],[0,-1,.1],[1,0,.05],[.05,1,.05],{nw:0}),b9:Re([-.4,-.5,.8],[-.05,.1,1],[0,.6,.8],[.4,-.5,.8],[.05,.1,1],{}),b10:Re([-1,.35,.05],[-.95,.2,.1],[-.6,.7,.3],[1,-.35,.05],[.95,-.2,.1],{rl:.16}),b11:Re([-1,-.35,.05],[-.95,-.2,.1],[-.6,.4,.5],[1,.35,.05],[.95,.2,.1],{rl:-.16}),b12:Re([-.98,.1,.1],[-.98,.15,.1],[-.5,.8,.3],[.98,.1,.1],[.98,.15,.1],{ln:-.05})});var zl=Math.PI*2,Au=(i,t=1)=>Math.abs(Math.sin(i*Math.PI))*.22*t,pS={salto:null,vaiven:{p:["b1","b2"],k:15,m:i=>({x:Math.cos(i*zl)*-.13,y:Au(i*2,.25)})},aleteo:{p:["b3","b4"],k:20,m:i=>({y:Au(i*2,.7),ry:Math.floor(i/4)%2?.5*Math.sin(i*Math.PI):0,x:Math.sin(i*Math.PI/2)*.18})},disco:{p:["b5","b6"],k:13,m:i=>({x:Math.sin(i*zl)*.12,y:Au(i*2,.2),ry:i%8>6?(i%8-6)*Math.PI:0})},robot:{p:["b7","b9","b8","b9"],k:42,m:i=>({ry:[0,.55,0,-.55][Math.floor(i*2)%4],y:0})},ondas:{p:["b10","b11"],k:9,m:i=>({x:Math.sin(i*Math.PI)*.22,rz:Math.sin(i*Math.PI)*.09,y:0})},peonza:{p:["b12","b12","b12","up"],k:12,m:i=>({ry:i*zl*.9,y:i%2>1.5?Math.sin((i%2-1.5)*zl)*.5:0})},estrella:{p:["b5","b6","b10","b11","b3","b4","b12","up"],k:16,m:i=>({x:Math.sin(i*Math.PI)*.2,y:Au(i*2,.8),ry:i%4>3?(i%4-3)*zl:0})}},Rg=["uR","fR","pd","uL","fL"],mS=["tw","ln","rl","hy","hp","nw"],gS=i=>{let t={...i};for(let e of Rg)t[e]=i[e].clone();return t},xS=(i,t,e)=>{for(let n of Rg)i[n].lerp(t[n],e).normalize();for(let n of mS)i[n]=fp(i[n],t[n],e)},mr=new Bn,eo=new Bn,no=new Bn,kl=new ae,Ag=rn(0,0,0),Hl=rn(0,0,0),Gl=rn(0,0,0),gr=rn(0,0,0),vS=new Ln,Ru=class{constructor(t){this.A=t;let e=t.spec,n=(s,r)=>rn(s[0]-r[0],s[1]-r[1],s[2]-r[2]);this.cur=gS(Ae.idle),this.ph=0,this.t=Math.random()*9,this.bl=2,this.lag=rn(0,0,0),this.yaw=0,this.sq=0,this.sqv=0,this.look=[0,0],this.mouth="",this.l1=n(e.sh,e.th).length(),this.l2=n(e.ft,e.sh).length(),this.th=n(e.th,e.hip),this.ft=rn(...e.ft),this.dU=rn(.5,-.866,0),this.leg=this.l1+this.l2,this.has=t.C.o.noLeg!==!0,this.hipY=e.hip[1],this.a1=n(e.fa,e.ua).length(),this.a2=n(e.ha,e.fa).length()+t.C.o.hand*.5+.475,this.pd=rn(0,0,1),this.pL=rn(0,0,1),this.rw=0}reach(t,e,n){let s=this.A.B,r=t==="L"?1:-1,a=s.chest;a.updateWorldMatrix(!0,!1);let o=rn(...e).applyMatrix4(kl.copy(a.matrixWorld).invert()).sub(s["ua"+t].position),l=this.a1,c=this.a2,h=si(o.length(),Math.abs(l-c)+.05,l+c-.01),p=o.normalize(),f=Math.acos(si((l*l+h*h-c*c)/(2*l*h),-1,1)),d=rn(r*.9,-.7,-.25);d.addScaledVector(p,-d.dot(p)).normalize();let u=p.clone().multiplyScalar(Math.cos(f)).addScaledVector(d,Math.sin(f)),v=p.multiplyScalar(h).addScaledVector(u,-l).normalize(),m=t==="L"?this.uL:this.uR,g=t==="L"?this.fL:this.fR,_=t==="L"?this.pL:this.pd;m.lerp(u,n).normalize(),g.lerp(v,n).normalize(),_.lerp(v,n).normalize()}setMouth(t){if(this.mouth!==t){this.mouth=t;for(let[e,n]of Object.entries(this.A.face.mouths))n.visible=e===t}}arm(t,e,n,s,r=0){let a=this.A.B,o=t==="L"?1:-1,l=Ag.set(o*.5,-.866,0);if(mr.setFromUnitVectors(l,e),a["ua"+t].quaternion.copy(mr),eo.setFromUnitVectors(l,n),a["fa"+t].quaternion.copy(mr).invert().multiply(eo),!s){a["ha"+t].quaternion.identity();return}let c=Hl.copy(s),h=Gl.copy(n).addScaledVector(s,-n.dot(s));if(h.lengthSq()<1e-4&&h.set(0,.01,1),h.normalize(),r>.01&&(gr.set(-s.x*s.z,-s.y*s.z,1-s.z*s.z),gr.lengthSq()>.02)){let d=rn(0,0,0).crossVectors(s,gr.normalize());d.dot(h)<-.05&&d.negate(),h.lerp(d,r).normalize()}let p=gr.crossVectors(h,c);kl.makeBasis(p,h,c),no.setFromRotationMatrix(kl),Hl.set(0,0,1),Gl.copy(l),gr.crossVectors(Gl,Hl),kl.makeBasis(gr,Gl,Hl);let f=this.q3||(this.q3=new Bn);f.setFromRotationMatrix(kl).invert(),no.multiply(f),a["ha"+t].quaternion.copy(eo).invert().multiply(no)}update(t,e){let n=this.A,s=n.B,r=this.cur,a=n.spec;this.t+=t;let o=this.t,l=Math.hypot(e.vx,e.vz),c=Math.cos(e.yaw),h=Math.sin(e.yaw),p=e.vx*c-e.vz*h,f=e.vx*h+e.vz*c,d=e.y>.02,u=l>1.4?Ae.run:e.phase==="idle"?Ae.idle:Ae.ready,v=11,m="smile",g=e.swing,_=g&&g.fh;if(e.want){let st=e.ball?(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h:-1;u=e.ball&&e.ball[1]>2.1&&e.want==="hit"||d&&e.want==="hit"?Ae.sm0:st<=.1?Ae.fh0:Ae.bh0,v=16}if(g&&e.hitT<.5){let st=e.hitT,lt=g.kind,wt=/smash|kick/.test(lt)||lt==="super"&&g.y>1.9,Qt=lt==="lob"||lt==="drop";st<.05?(u=lt==="dive"?Ae.dv:wt?Ae.sm1:_?Ae.fh1:Ae.bh1,v=60):st<.4&&(u=lt==="dive"?Ae.dv:wt?Ae.sm2:Qt?Ae.lb2:_?Ae.fh2:Ae.bh2,v=20),st<.45&&(m="open")}if(e.dive>0&&(u=Ae.dv,v=24,m="open"),e.cast>0&&(u=Ae.cast,v=20,m="open"),e.stun>0&&(u=e.slip>0?Ae.up:Ae.dz,m=e.slip>0?"open":"sad"),e.mood>0){m="open";let st=n.kind;u=st==="gorila"||st==="toro"?Ae.pound:Ae.up,v=14}else e.mood<0&&(u=Ae.sad,v=5,m="sad");let b=e.dance&&pS[e.dance],M=null;if(b){let st=e.beat||0;M=b.m(st),u=Ae[b.p[Math.floor(st*2)%b.p.length]],v=b.k,m="open"}e.pose&&(u=Ae[e.pose]||u),e.mouth&&(m=e.mouth),xS(r,u,1-Math.exp(-v*t)),this.setMouth(m),this.sqv+=(-this.sq*260-this.sqv*15)*t,this.sq+=this.sqv*t,this.air&&!d&&(this.sqv-=2.6),!this.air&&d&&(this.sqv+=2),g&&e.hitT<t*1.5&&(this.sqv+=1),this.air=d;let E=si(this.sq+(d?.05:0),-.22,.22);n.root.scale.set(1-E*.5,1+E,1-E*.5).multiplyScalar(e.scale||Cu);let y=e.mood>0&&!b?Math.abs(Math.sin(o*7.5))*.32:0,x=Math.atan2(Math.sin(e.yaw-this.yaw),Math.cos(e.yaw-this.yaw));this.yaw+=x*Math.min(1,t*14);let S=this.lie=fp(this.lie||0,e.dive>0||e.slip>.12||g&&g.kind==="dive"&&e.hitT<.38?1:0,1-Math.exp(-16*t));n.root.position.set(e.x,e.y+y+S*.16,e.z),n.root.rotation.set(0,this.yaw+(M?M.ry||0:e.mood>0&&(n.kind==="zorro"||n.kind==="camaleon")?Math.sin(o*3.7)*.9:0),0),M&&(n.root.position.y+=M.y||0);let R=si(l/5.5,0,1.25),A=.62+l*.13;this.ph+=l*t/A*Math.PI*2*.72;let L=d?0:Math.abs(Math.sin(this.ph))*.05*R+Math.sin(o*2.3)*.008*(1-R);this.lag.x+=(p-this.lag.x)*Math.min(1,t*6),this.lag.z+=(f-this.lag.z)*Math.min(1,t*6);let H=r.hy*this.hipY*2,N=r.ln*.5+si(this.lag.z*.035,-.22,.28),W=si(-this.lag.x*.04,-.3,.3);s.hips.position.y=this.hipY+H+L-R*.03,s.hips.rotation.set(N*.45+S*1.15,r.tw*.28,W*.7+(e.stun>0?Math.sin(o*9)*.12:0)),s.chest.rotation.set(N*.75+Math.sin(o*2.3)*.012,r.tw*.72+Math.sin(this.ph)*-.13*R,W*.4+r.rl),s.hips.position.x=M&&M.x||0,M&&(s.hips.rotation.z+=-(M.x||0)*.9+(M.rz||0),s.chest.rotation.z+=(M.x||0)*.7+(M.rz||0)),e.mood>0&&u===Ae.pound&&(s.chest.rotation.z+=Math.sin(o*15)*.08);let G=this.uL||(this.uL=rn(0,0,0)),nt=this.fL||(this.fL=rn(0,0,0)),Y=this.uR||(this.uR=rn(0,0,0)),ot=this.fR||(this.fR=rn(0,0,0));if(G.copy(r.uL),nt.copy(r.fL),Y.copy(r.uR),ot.copy(r.fR),u===Ae.run){let st=Math.sin(this.ph)*.6*R;G.z+=st,nt.y+=st*.4,Y.z-=st*.5}if(u===Ae.pound){let st=Math.sin(o*15)*.28;nt.z+=st,ot.z-=st}u===Ae.up&&(G.x+=Math.sin(o*11)*.16,Y.x+=Math.sin(o*11)*.16),e.stun>0&&(G.z+=Math.sin(o*6)*.3,Y.z-=Math.sin(o*6)*.3),this.pd.copy(r.pd),this.pL.set(-r.pd.x,r.pd.y,r.pd.z);let Z=0,X=null;if(g&&g.p&&e.hitT<.16)X=g.p,Z=si((.16-e.hitT)/.1,0,1);else if(e.want&&e.ball&&!e.pose){let st=Math.hypot(e.ball[0]-e.x,e.ball[1]-e.y-1.2,e.ball[2]-e.z);X=e.ball,Z=si((2.5-st)/1.3,0,1),Z*=Z}if(Z>.01){let st=n.palas[1]&&(X[0]-e.x)*c-(X[2]-e.z)*h>0;this.reach(st?"L":"R",X,Z)}this.arm("R",Y.normalize(),ot.normalize(),this.pd,Math.max(r.nw,Z)),n.palas[1]?this.arm("L",G.normalize(),nt.normalize(),this.pL,Math.max(r.nw,Z)):this.arm("L",G.normalize(),nt.normalize());let J=0,tt=0;if(e.ball){let st=(e.ball[0]-e.x)*c-(e.ball[2]-e.z)*h,lt=(e.ball[0]-e.x)*h+(e.ball[2]-e.z)*c,wt=e.ball[1]-1.5;J=si(Math.atan2(st,Math.max(.3,lt)),-1,1),tt=si(-Math.atan2(wt,Math.hypot(st,lt)+.4),-.85,.5)}e.gaze&&(J=e.gaze[0],tt=e.gaze[1]);let xt=this.look;xt[0]+=(J-xt[0])*Math.min(1,t*9),xt[1]+=(tt-xt[1])*Math.min(1,t*9);let q=e.mood<0?1:0;s.head.rotation.set(xt[1]*.6*(1-q)+r.hp*.6-N*.9-S*.75,xt[0]*.6*(1-q)-r.tw*.75,(e.stun>0?Math.sin(o*8)*.22:0)-W*.5+(e.mood>0?Math.sin(o*7.5)*.1:0)),this.bl-=t,this.bl<0&&(this.bl=1.6+Math.random()*3.2);let pt=this.bl<.12?1:0,yt=e.want?.3:0;for(let st of n.face.eyes)st.rotation.set(si(xt[1]*.4,-.3,.3),si(xt[0]*.45,-.4,.4),0);for(let st of n.face.lids){let lt=-.98+st.tone*1.5+yt*.55+q*.5+(e.stun>0?.7:0);st.g.rotation.set(pt?.95:lt,0,st.s*(yt*-.6-st.tilt*(1-q)+q*.55)*-1)}if(this.has){let st=Ag.set(p,0,f);l>.2?st.divideScalar(l):st.set(0,0,0);let lt=Math.min(this.leg*.85,A*.32)*Math.min(1,l/2),wt=st.x,Qt=st.z;for(let[Rt,It,oe]of[["L",1,0],["R",-1,Math.PI]]){let ht=this.ph+oe,Et=Math.cos(ht),St=Math.max(0,Math.sin(ht)),Nt=Hl.copy(this.th);Nt.x*=It,Nt.applyEuler(s.hips.rotation).add(s.hips.position);let _t=Gl.set(this.ft.x*It*(1+(1-R)*.28),this.ft.y,0);_t.x+=wt*lt*Et,_t.z+=Qt*lt*Et,_t.y+=St*(.07+.11*R)*Math.min(1,l/1.5)*this.leg*2.4,(d||y>.05)&&(_t.y-=.02,_t.z-=It*.1+.06,_t.y+=.08),S>.02&&_t.lerp(gr.set(this.ft.x*It*1.3,.18,-this.leg*1.05),S);let Jt=_t.sub(Nt),zt=si(Jt.length(),.04,this.leg*.999),ie=this.l1,pe=this.l2;Jt.normalize();let be=si((ie*ie+zt*zt-pe*pe)/(2*ie*zt),-1,1),B=Math.acos(be),Ke=gr.set(It*.22,0,1).addScaledVector(Jt,-(It*.22*Jt.x+Jt.z)).normalize(),fe=rn(0,0,0).copy(Jt).multiplyScalar(Math.cos(B)).addScaledVector(Ke,Math.sin(B)),Ie=fe.clone().multiplyScalar(ie),Tt=Jt.clone().multiplyScalar(zt).sub(Ie).normalize(),De=no.setFromEuler(s.hips.rotation).invert();fe.applyQuaternion(De),Tt.applyQuaternion(De);let Ht=this.dn||(this.dn=rn(0,-1,0));mr.setFromUnitVectors(Ht,fe),s["th"+Rt].quaternion.copy(mr),eo.setFromUnitVectors(Ht,Tt),s["sh"+Rt].quaternion.copy(mr).invert().multiply(eo);let kt=Qt*Et*-.25*R+(St>0?St*.5*R:0)+(d?.5:0)+S*1.1;mr.setFromEuler(s.hips.rotation).multiply(eo).invert(),no.setFromEuler(vS.set(kt,It*.22,0)),s["ft"+Rt].quaternion.copy(mr).multiply(no)}}for(let st=0;st<6&&s["te"+st+"a"];st++){let lt=(st+.5)/6*Math.PI*2,wt=Math.sin(this.ph*1.2+st*2.1)*.5*Math.min(1,R+.02)+Math.sin(o*2.4+st)*.07+(d?-.25:0)+y*.8;s["te"+st+"a"].rotation.set(-Math.cos(lt)*wt*.5+this.lag.z*.035,0,Math.sin(lt)*wt*.5-this.lag.x*.035),s["te"+st+"b"].rotation.set(-Math.cos(lt)*wt,0,Math.sin(lt)*wt)}if(s.tail1){let st=Math.sin(o*(e.mood>0?14:3)+(l>1?this.ph:0))*(e.mood>0?.4:.16);s.tail1.rotation.set(-this.lag.z*.02+L,st-this.lag.x*.03,0),s.tail2&&s.tail2.rotation.set(0,st*.8-this.lag.x*.03,0),s.tail3&&s.tail3.rotation.set(0,st*.6,0)}if(s.earL){let st=n.kind==="elefante",lt=st?Math.sin(o*(e.mood>0||e.cast>0?13:2.2))*(e.mood>0||e.cast>0?.45:.1)+R*.3:q*.5+R*-.25;st?(s.earL.rotation.y=lt,s.earR.rotation.y=-lt):(s.earL.rotation.set(R*-.35,0,-lt),s.earR.rotation.set(R*-.35,0,lt))}if(s.tr1){let st=Math.sin(o*2.6)*.1,lt=e.cast>0||e.wind>0?-1.15:e.mood>0?-1.3+Math.sin(o*12)*.15:q*.25;this.tk=fp(this.tk||0,lt,Math.min(1,t*9)),s.tr1.rotation.set(this.tk+R*.1,st-this.lag.x*.04,0),s.tr2.rotation.set(this.tk*.35,st*1.4,0)}}};function Un(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],f=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in p.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in p.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.morphAttributes[u]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,p=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let u=0;u<d.count;++u)p.push(d.getX(u)+h);h+=i[f].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Cg(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<p;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let u=Cg(d);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function Cg(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?Xn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new qe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let f=0,d=h.count;f<d;f++)for(let u=0;u<e;u++){let v=h.getComponent(f,u);o.setComponent(f+p,u,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var yS=new Float64Array(1),xT=new Int32Array(yS.buffer);var cn=["#19c8ff","#ff2f6d"],Pu=U,ne=Math.PI,Yr=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},_i=(i,t,e)=>{i=i.index?i.toNonIndexed():i;for(let o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&i.deleteAttribute(o);let n=i.attributes.position.count,s=new Float32Array(n*3),r=new bt(t),a=i.attributes.position;for(let o=0;o<n;o++)e&&r.set(e(a.getX(o),a.getY(o),a.getZ(o))||t),s.set([r.r,r.g,r.b],o*3);return i.setAttribute("color",new qe(s,3)),i},ke=(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1)=>i.applyMatrix4(new ae().compose(new Pu(t,e,n),new Bn().setFromEuler(new Ln(s,r,a)),typeof o=="number"?new Pu(o,o,o):new Pu(...o))),Ge=(i,t,e,n,...s)=>_i(ke(new fi(t,e,n),...s),i),yi=(i,t,e,n,s,...r)=>_i(ke(new Ye(t,e,n,s),...r),i),ri=(i,t,...e)=>_i(ke(new ze(t,18,12),...e),i),Iu=(i,t,e,n,...s)=>_i(ke(new Dn(t,e,n),...s),i),dp=()=>{let[i,t]=Yr(32,32),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#fff"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new gn(i)},_S=i=>()=>(i=i*16807%2147483647)/2147483647,Pg=(i,t,e,n,s=0,r=1)=>i.map(a=>ke(a,t,e,n,0,s,0,r)),MS=i=>{let t=[],e=.5+i()*.9,n=0;for(let s=0;s<9;s++){let r=s/9;t.push(yi(s%2?"#b98345":"#a37038",.2-r*.07,.24-r*.07,.62,9,e*r*r,n+.3,0,0,0,-e*r*.32)),n+=.58}for(let s=0;s<9;s++){let r=s/9*ne*2+i(),a=new pn(.95,3,2,8),o=a.attributes.position;a.rotateX(-ne/2),a.translate(0,0,1.5);for(let l=0;l<o.count;l++){let c=o.getZ(l),h=c/3;o.setX(l,o.getX(l)*Math.sin(ne*Math.min(1,h*.9+.12))),o.setY(l,Math.sin(h*2.1)*.75-h*h*1.7-Math.abs(o.getX(l))*.5)}a.computeVertexNormals(),t.push(_i(ke(a,e,n+.05,0,0,r,0),s%2?"#1f7f4c":"#2f9a55"))}for(let s=0;s<3;s++)t.push(ri("#7a4a22",.17,e+Math.sin(s*2.1)*.2,n-.12,Math.cos(s*2.1)*.2));return t},pp=(i,t=["#2f9e44","#43b856","#1f8a3a"])=>{let e=2.4+i()*2.6,n=[yi("#8a5a34",.24,.42,e,9,0,e/2,0)];for(let s=0;s<6;s++)n.push(ri(t[s%3],1+i()*.7,(i()-.5)*2.4,e+i()*1.6,(i()-.5)*2.4,0,0,0,[1,.82,1]));return n},bS=(i,t)=>{let e=.8+i()*.8,n=[yi("#7a5236",.16,.24,1,8,0,.5,0)];for(let s=0;s<4;s++)n.push(Iu(s%2?"#1a6f63":"#1f8272",1.45-s*.3,1.35,11,0,1.35+s*.78,0)),t&&n.push(Iu("#ffffff",1.08-s*.24,.72,11,0,1.72+s*.78,0));return n.map(s=>ke(s,0,0,0,0,0,0,e))},SS=(i,t="#ffffff")=>{let e=[],n=5+Math.floor(i()*4);for(let s=0;s<n;s++)e.push(ri(t,1.6+i()*1.6,(s-n/2)*1.9,i()*.9,(i()-.5)*2,0,0,0,[1.15,.72,1]));return e},wS=i=>[yi("#ffffff",.05,.05,2.5,8,0,1.25,0),_i(ke(new Dn(1.5,.75,16,1,!0),0,2.5,0),i,(t,e,n)=>Math.floor((Math.atan2(n,t)+ne)/(ne/4)+.01)%2?i:"#ffffff"),Ge(i,.8,.16,1.9,1.3,.3,0),Ge("#ffffff",.8,.16,.7,1.3,.6,-.85,-.7)],Ig=(i,t)=>[_i(ke(new Br(1,1),0,.3,0,i()*3,i()*3,0,[1+i()*.6,.7+i()*.5,1]),t)],ES=(i,t,e)=>{let n=16+i()*16,s=12+i()*9;return[_i(ke(new Dn(s,n,9,5),0,n/2-1,0,0,i()*3,0),t,(r,a)=>a>n*.52?e:t)]},TS=(i,t)=>[yi("#fff1dc",.28,.4,1.3,12,0,.65,0),_i(ke(new ze(1.1,20,10,0,ne*2,0,ne/2),0,1.15,0,0,0,0,[1,.85,1]),i),...[0,1,2,3,4].map(e=>ri("#ffffff",.17,Math.sin(e*1.3)*.75,1.72-e%2*.25,Math.cos(e*1.3)*.75,0,0,0,[1,.5,1]))].map(e=>ke(e,0,0,0,0,0,0,t)),AS=i=>{let t=1.6+i()*3.4,e=[];for(let n=0;n<4;n++)e.push(Iu(["#dff4ff","#a9dcff","#7cc3ff"][n%3],.34+i()*.4,t*(.5+i()*.5),5,(i()-.5)*1.5,t*.3,(i()-.5)*1.2,(i()-.5)*.5,i()*3,(i()-.5)*.6));return e},Vl=(i,t,e=512,n=192,s=150)=>{let[r,a]=Yr(e,n);a.textAlign="center",a.textBaseline="middle",a.font=`italic 400 ${s}px "Anton", "Arial Black", sans-serif`,a.lineJoin="round",a.shadowColor=t;for(let[l,c,h]of[[34,10,.8],[16,7,1]])a.shadowBlur=l,a.globalAlpha=h,a.lineWidth=c,a.strokeStyle=t,a.strokeText(i,e/2,n/2+4);a.shadowBlur=5,a.globalAlpha=1,a.lineWidth=3,a.strokeStyle="#ffffff",a.strokeText(i,e/2,n/2+4);let o=new gn(r);return o.colorSpace=tn,o.anisotropy=4,o},Wl={azotea:{sky:["#060718","#1c1450","#8a2f8f"],sun:"#fff1e6",sunI:3.1,hemi:["#c3ccff","#7a66c8",1.25],court:"#27348c",court2:"#22307e",apron:"#1f2238",edge:"#19c8ff",stand:["#2b2d4d","#363a63"],ground:"#1c1d31",dir:[8,17,9],night:!0,seed:71,tr:-2},playa:{sky:["#2b2473","#e2527c","#ffc27a"],sun:"#ffd2a0",sunI:3,hemi:["#ffc9d6","#ff9f6a",1.45],court:"#1f55d8",court2:"#1a49bf",apron:"#20708f",edge:"#ffe2b8",stand:["#d9583a","#f3e3d0"],ground:"#eec08a",dir:[-11,12,8],cloud:["#ff9f93","#a03a6c"],seed:11,tr:0},selva:{sky:["#03121c","#0b3f4a","#2f9a80"],sun:"#c9ffe9",sunI:2.1,hemi:["#7fe0d0","#2f8f6a",1.35],court:"#14795f",court2:"#116a53",apron:"#39404a",edge:"#b6ff1a",stand:["#5d6660","#4a534e"],ground:"#123a30",dir:[8,17,8],night:!0,cloud:["#1f5a5c","#0c3a40"],seed:23,tr:-3},nieve:{sky:["#183a9c","#5f9cf0","#ffd9d2"],sun:"#fff0ea",sunI:2.6,hemi:["#dfeaff","#a9c6ff",1.6],court:"#1c3fa8",court2:"#183692",apron:"#6fa3d8",edge:"#ffffff",stand:["#c9dcf2","#7f9fcb"],ground:"#eaf3ff",dir:[-9,14,9],cloud:["#ffffff","#9fb6d8"],seed:37,tr:2},feria:{sky:["#0c0a2b","#3a1a72","#d8427f"],sun:"#ffd9f4",sunI:2.2,hemi:["#a99cff","#ff7fbf",1.35],court:"#6a22b8",court2:"#5d1ca4",apron:"#2a1a4a",edge:"#ffd23c",stand:["#43278f","#c4326f"],ground:"#241547",dir:[7,17,9],night:!0,cloud:["#6a3fb8","#2a1a60"],seed:51,tr:-5}};function Lg(i,t){let e=Wl[i],n=new Te,s=_S(e.seed),{W:r,L:a}=or,o=[],l=(D,F,$={})=>{let at=new Bt(D,F);return at.castShadow=!!$.cast,at.receiveShadow=$.recv!==!1,n.add(at),at},c=new mi({vertexColors:!0,side:Ue}),h=new Bt(new ze(230,32,20),new Le({side:En,depthWrite:!1,fog:!1,uniforms:{a:{value:new bt(e.sky[0])},b:{value:new bt(e.sky[1])},c:{value:new bt(e.sky[2])},n:{value:e.night?1:0},t:{value:0}},vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b,c; uniform float n,t; float h(vec2 q){ return fract(sin(dot(q,vec2(41.3,289.1)))*45758.5); } void main(){ float y=max(p.y,0.); vec3 k=mix(c,b,smoothstep(0.,.22,y)); k=mix(k,a,smoothstep(.16,.75,y)); if(n>.5){ vec2 g=vec2(atan(p.z,p.x)*60.,p.y*90.); vec2 f=floor(g); float s=step(.965,h(f)); k+=s*smoothstep(.45,.0,length(fract(g)-.5))*smoothstep(.08,.4,y)*(.6+.4*sin(t*2.+h(f+3.)*40.)); } gl_FragColor=vec4(k,1.); }"}));h.renderOrder=-10,n.add(h),o.push((D,F)=>{h.material.uniforms.t.value=F});let p=new Zo(e.sky[2],55,210),f=t.hi?64:40,[d,u]=Yr((r*2+1)*f,(a*2+1)*f);u.scale(f,f),u.translate(r+.5,a+.5),u.fillStyle=e.court,u.fillRect(-r-1,-a-1,r*2+2,a*2+2),u.fillStyle=e.court2;for(let D=0;D<13;D++)D%2&&u.fillRect(-r,-a+D*2,r*2,2);for(let D=0;D<(t.hi?26e3:9e3);D++)u.fillStyle=s()<.5?"rgba(255,255,255,.07)":"rgba(0,10,60,.07)",u.fillRect((s()-.5)*r*2.1,(s()-.5)*a*2.05,.035,.035);u.save(),u.globalAlpha=.13,u.fillStyle="#fff",u.font='400 3.1px "Anton", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText("PALAZOO",0,4.9),u.rotate(ne),u.fillText("PALAZOO",0,4.9),u.restore(),u.strokeStyle="#fff",u.lineWidth=.11,u.strokeRect(-r+.06,-a+.06,r*2-.12,a*2-.12),u.beginPath();for(let D of[1,-1])u.moveTo(-r,D*8.6),u.lineTo(r,D*8.6);u.moveTo(0,-8.6-.2),u.lineTo(0,8.6+.2),u.stroke();let v=new gn(d);v.colorSpace=tn,v.anisotropy=8;let m=l(new pn(r*2+1,a*2+1),new He({map:v,roughness:.78}));m.rotation.x=-ne/2,m.position.y=0,l(Un([Ge(e.apron,r*2+8.4,.5,a*2+9,0,-.262,0),Ge(e.edge,r*2+8.9,.34,a*2+9.5,0,-.42,0)]),c);let[g,_]=Yr(64,64);_.strokeStyle="#1a2036",_.lineWidth=7,_.strokeRect(0,0,64,64);let b=new gn(g);b.wrapS=b.wrapT=Xs,b.repeat.set(r*2/.16,.95/.16),b.anisotropy=4;let M=l(new pn(r*2,.95-.06),new Be({map:b,transparent:!0,side:Ue,opacity:.8}),{recv:!1});M.position.y=.95/2-.03,l(Un([Ge("#ffffff",r*2,.11,.05,0,.95-.04,0),Ge("#ffffff",.09,.95,.04,0,.95/2,0),yi("#20263d",.08,.08,.95+.14,12,r-.05,.95/2+.05,0),yi("#20263d",.08,.08,.95+.14,12,-r+.05,.95/2+.05,0)]),c,{cast:!0});let E=4.6,y=2.9,x=[0,1,2].map(()=>new Me(0,-9,0,9)),S=0,R=new Le({transparent:!0,depthWrite:!1,side:Ue,uniforms:{h:{value:x},tc:{value:new bt(e.sky[1])}},vertexShader:"varying vec3 w; varying vec2 u; varying vec3 n; void main(){ u=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; varying vec2 u; varying vec3 n; uniform vec4 h[3]; uniform vec3 tc; void main(){ vec3 v=normalize(cameraPosition-w); float f=pow(1.-abs(dot(v,n)),2.5); float s=smoothstep(.985,1.,sin((w.x+w.y*.7+w.z)*.55+.8))*.0+smoothstep(.78,.8,sin((w.x+w.z)*1.1+w.y*1.6))*.05; float e=1.-smoothstep(0.,.035,min(min(u.x,1.-u.x)*2.1,min(u.y,1.-u.y)*2.9)); float a=.07+f*.3+s+e*.5; vec3 c=mix(tc,vec3(1.),.55+e*.45);
      for(int i=0;i<3;i++){ float d=distance(w,h[i].xyz),t=h[i].w; float k=smoothstep(.34,0.,abs(d-t*7.))*max(0.,1.-t*1.7)+max(0.,1.-d*2.4)*max(0.,1.-t*5.); a+=k*.75; c=mix(c,vec3(1.),clamp(k,0.,1.)); } gl_FragColor=vec4(c,clamp(a,0.,.92)); }`}),A=(D,F,$,at,ut,P)=>ke(new pn(D,F),$,at,ut,0,P),L=[],H=[],N=[],W=[],G=[],nt=[],Y=e.night?"#e7dcff":"#24304f";for(let D of[1,-1]){let $=r*2/5;for(let at=0;at<5;at++)(D>0?H:L).push(A($-.03,y,-r+$*(at+.5),y/2,D*a,0));for(let at of[1,-1])for(let ut=0;ut<2;ut++)L.push(A(E/2-.03,y,at*r,y/2,D*(a-E/4-ut*E/2),ne/2))}let ot=D=>D>a-.1?W:N,Z=(D,F,$=3.5)=>ot(F).push(Ge(Y,.1,$,.1,D,$/2,F)),X=(D,F,$,at,ut)=>ot(ut).push(Ge(Y,D,.08,F,$,at,ut));for(let D of[1,-1]){for(let F of[1,-1])Z(F*r,D*a),Z(F*r,D*(a-E/2)),Z(F*r,D*(a-E)),Z(F*r,D*(a-E)*.5);Z(D*r,0);for(let F=1;F<5;F++)Z(-r+F*r*2/5,D*a);X(r*2,.1,0,3.5,D*a),X(r*2,.06,0,y,D*a),X(.1,a*2,D*r,3.5,0);for(let F of[1,-1])X(.06,E,D*r,y,F*(a-E/2))}l(Un(N),new mi({vertexColors:!0}),{cast:!0,recv:!1});let J=new mi({vertexColors:!0,transparent:!0,opacity:1}),tt=l(Un(W),J,{recv:!1});tt.renderOrder=7;let xt=l(Un(L),R,{recv:!1});xt.renderOrder=6;let q=l(Un(H),R,{recv:!1});q.renderOrder=6;let[pt,yt]=Yr(64,64);yt.strokeStyle=e.night?"#cfc0ff":"#33406a",yt.lineWidth=5,yt.strokeRect(0,0,64,64);let st=new gn(pt);st.wrapS=st.wrapT=Xs,st.anisotropy=8;let lt=(D,F,$,at,ut,P)=>{let K=A(D,F,$,at,ut,P),it=K.attributes.uv;for(let ft=0;ft<it.count;ft++)it.setXY(ft,it.getX(ft)*D/.13,it.getY(ft)*F/.13);(ut>a-.1?nt:G).push(K)};for(let D of[1,-1]){lt((a-E)*2,3.5,D*r,3.5/2,0,ne/2),lt(r*2,3.5-y,0,(3.5+y)/2,D*a,0);for(let F of[1,-1])lt(E,3.5-y,F*r,(3.5+y)/2,D*(a-E/2),ne/2)}let wt=l(Un(G),new Be({map:st,transparent:!0,opacity:.55,side:Ue,depthWrite:!1}),{recv:!1});wt.renderOrder=5;let Qt=l(Un(nt),wt.material.clone(),{recv:!1});Qt.renderOrder=7;let[Rt,It]=Yr(2048,96),oe=new gn(Rt);oe.wrapS=Xs,oe.colorSpace=tn;let ht=(D,F="#1c1f4a",$=["#ffffff",cn[0],cn[1],"#5fe3ff"])=>{It.fillStyle=F,It.fillRect(0,0,2048,96),It.font='400 66px "Anton", sans-serif',It.textBaseline="middle";let at=2048/Math.max(1,Math.round(2048/(It.measureText(D).width+80)));for(let ut=0,P=0;P<2047;P+=at,ut++)It.fillStyle=$[ut%$.length],It.fillText(D,P+24,52),It.beginPath(),It.arc(P+at-22,48,11,0,7),It.fill();oe.needsUpdate=!0};ht("PALAZOO");let Et=new Be({map:oe,color:new bt(1.12,1.12,1.12)}),St=(D,F,$,at)=>{let ut=ke(new pn(D,.95),F,.5,$,-.14,0,0),P=ut.attributes.uv;ke(ut,0,0,0,0,0,0);for(let it=0;it<P.count;it++)P.setX(it,P.getX(it)*D/17);let K=new Bt(ut,Et);ut.translate(-F,0,-$),K.position.set(F,0,$),K.rotation.y=at,n.add(K)};St(r*2+6,0,-a-3.6,0),St(a*2+7,-r-3.4,0,ne/2),St(a*2+7,r+3.4,0,-ne/2),o.push(D=>{oe.offset.x=(oe.offset.x+D*.025)%1});let Nt=[],_t=[],Jt=t.hi?6:5,zt=(D,F,$,at)=>{let ut=new ae().makeRotationY(at).setPosition(F,0,$);for(let P=0;P<Jt;P++){let K=1.1+P*.82,it=-(P*1.25+.62);Nt.push(Ge(e.stand[P%2],D,K,1.25,0,K/2-.3,it).applyMatrix4(ut));for(let ft=0;ft<D/.92-1;ft++)if(s()<.9){let dt=new Pu(-D/2+.75+ft*.92+(s()-.5)*.12,K-.32,it+.1).applyMatrix4(ut);_t.push([dt.x,dt.y,dt.z,at])}}Nt.push(Ge(e.edge,D+.5,.3,.4,0,1.1+Jt*.82-.1,-(Jt*1.25+.2)).applyMatrix4(ut))};zt(r*2+5.4,0,-a-4.4,0),zt(a*2+3,-r-4.3,-.5,ne/2),zt(a*2+3,r+4.3,-.5,-ne/2),l(Un(Nt),new mi({vertexColors:!0}));let ie=(D,F)=>{D=_i(D,"#fff");let $=D.attributes.position.count,at=new Float32Array($).fill(F);return D.setAttribute("kind",new qe(at,1)),D},pe=(D,...F)=>ke(D<.08?new ze(D,5,4):D<.2?new ze(D,7,5):new ze(D,10,7),...F),be=[[[pe(.19,0,1.2,-.045,0,0,0,[1,1.1,1]),0],[ke(new Dn(.1,.2,6),0,1.36,-.12,-.9),0]],[[ke(new ze(.175,9,5,0,ne*2,0,ne/2),0,1.22,0),0],[ke(new Ye(.13,.13,.03,9),0,1.235,.15),0]],[[ke(new Dn(.075,.24,5),.11,1.4,0,0,0,-.25),1],[ke(new Dn(.075,.24,5),-.11,1.4,0,0,0,.25),1]]],B={t:{value:0},hy:{value:.15}},Ke=new mi;Ke.onBeforeCompile=D=>{Object.assign(D.uniforms,{cT:B.t,cH:B.hy}),D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute float kind; attribute vec3 seed; attribute vec3 shirt; varying vec3 vk; uniform float cT,cH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=seed.x*6.283,ju=abs(sin(cT*(3.4+seed.x*2.4+cH*4.)+ph))*(.05+cH*.5)*step(.3-cH*.7,seed.y); transformed.y+=ju; if(kind>2.5) transformed.y-=(1.-clamp(cH*1.5+seed.z*.3,0.,1.))*.5; vk=kind<.5?shirt*DIM:kind>3.5?(seed.z<.45?mix(shirt,vec3(1.),.25)*2.6:vec3(.02)):kind>1.5&&kind<2.5?vec3(.02,.02,.04):instanceColor*DIM;`.replaceAll("DIM",e.night?".5":".85")),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vk;`).replace("#include <color_fragment>","diffuseColor.rgb=vk;")};let fe=[],Ie=["#c9793f","#6f7a99","#d9dbe6","#8a6244","#c9a23f","#4f9a6a","#8a6fc0","#4a342a","#2f3348"],Tt=Math.min(_t.length,t.crowd);for(let D=_t.length-1;D>0;D--){let F=Math.floor(s()*(D+1));[_t[D],_t[F]]=[_t[F],_t[D]]}let De=new dn,Ht=new bt;be.forEach((D,F)=>{let $=_t.slice(0,Tt).filter((it,ft)=>ft%3===F),at=Un([ie(ke(new di(.17,.46,2,8),0,.5,0,0,0,0,[1.15,1,.85]),0),ie(ke(new di(.115,.36,2,7),0,.87,0,0,0,Math.PI/2),0),ie(pe(.165,0,1.19,.01,0,0,0,[.95,1.08,1]),1),...D.map(([it,ft])=>ie(it,ft)),ie(ke(new fi(.2,.035,.04),0,1.21,.15),2),ie(ke(new di(.055,.42,1,5),.29,1,.04,0,0,-.3),3),ie(ke(new di(.055,.42,1,5),-.29,1,.04,0,0,.3),3),ie(ke(new di(.028,.3,1,5),.41,1.42,.06,0,0,-.3),4)]),ut=new $s(at,Ke,$.length),P=new Float32Array($.length*3),K=new Float32Array($.length*3);$.forEach((it,ft)=>{De.position.set(it[0],it[1],it[2]),De.rotation.y=it[3]+(s()-.5)*.3,De.scale.setScalar(.86+s()*.28),De.updateMatrix(),ut.setMatrixAt(ft,De.matrix),ut.setColorAt(ft,Ht.set(Ie[Math.floor(s()*Ie.length)])),Ht.set(s()<.42?cn[it[2]>0?0:1]:["#23253f","#3a3f5e","#23253f","#d4d7e6","#6a3fe0","#8a94b8"][Math.floor(s()*6)]),K.set([Ht.r,Ht.g,Ht.b],ft*3),P.set([s(),s(),s()],ft*3)}),at.setAttribute("seed",new ws(P,3)),at.setAttribute("shirt",new ws(K,3)),ut.frustumCulled=!1,n.add(ut),fe.push({m:ut,n:$.length})}),o.push((D,F)=>{B.t.value=F,B.hy.value+=(.12-B.hy.value)*Math.min(1,D*.7)});let kt=[],C=(D,F,$,at,ut=-ne,P=0)=>{for(let K=0;K<D;K++){let it=ut+(K+s()*.7)/D*(P-ut),ft=$+s()*(at-$);kt.push(...Pg(F(s),Math.cos(it)*ft,0,Math.sin(it)*ft,s()*6,.9+s()*.5))}},w=(D,F,$,at,ut,P,K)=>{let it=new Bt(Un(D),c);return it.position.set(F,$,at),it.scale.setScalar(ut),n.add(it),o.push((ft,dt)=>{it.position.y=$+Math.sin(dt*P+F)*K,it.position.x=F+Math.sin(dt*P*.4+at)*K*2}),it},j=new mi({vertexColors:!0,emissive:e.cloud?e.cloud[1]:"#000000",emissiveIntensity:.45,fog:!1});for(let D=0;e.cloud&&D<9;D++){let F=new Bt(Un(SS(s,e.cloud[0])),j),$=-ne*(.04+.92*(D+s()*.5)/9),at=105+s()*55;F.position.set(Math.cos($)*at,17+s()*30,Math.sin($)*at),F.scale.setScalar(1.3+s()*1.7),n.add(F),o.push(ut=>{F.position.x+=ut*.5,F.position.x>170&&(F.position.x=-170)})}let vt=(D,F,$)=>{let at=l(new Js(D,64),new mi({color:F}));return at.rotation.x=-ne/2,at.position.y=$,at};if(i==="azotea"){kt.push(Ge(e.ground,58,2,74,0,-1.6,-4),...[-1,1].map(Ft=>Ge("#34365a",.8,1.5,74,Ft*28.8,.1,-4)),Ge("#34365a",58,1.5,.8,0,.1,-40.6));let D=96,F=new fi(1,1,1),$=new Le({uniforms:{f:{value:new bt(e.sky[2])},t:{value:0}},vertexShader:"varying vec3 w,n; varying float s; void main(){ vec4 p=instanceMatrix*vec4(position,1.); w=p.xyz; s=instanceMatrix[3].x*.37+instanceMatrix[3].z*.71; n=normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*p; }",fragmentShader:"varying vec3 w,n; varying float s; uniform vec3 f; uniform float t; float h(vec2 q){ return fract(sin(dot(q,vec2(41.3,289.1)))*45758.5); } void main(){ float d=length(w.xz); vec3 c=vec3(.018,.016,.055)+vec3(.02,.015,.05)*max(0.,n.x+n.z*.6); if(abs(n.y)<.5){ vec2 q=vec2((abs(n.x)>.5?w.z:w.x)/1.2+s,w.y/1.62); vec2 i=floor(q),k=fract(q); float a=h(i+floor(s)),b=h(i*1.7+4.); float on=step(.64,a)*step(.12,h(vec2(floor(s*3.),i.y))); float m=smoothstep(.12,.17,k.x)*smoothstep(.88,.83,k.x)*smoothstep(.2,.26,k.y)*smoothstep(.8,.74,k.y); vec3 l=b<.5?vec3(1.,.68,.34):b<.74?vec3(.45,.75,1.):b<.88?vec3(1.,.35,.7):vec3(.75,1.,.9); c+=l*on*m*(.22+.8*h(i+9.)*h(i+3.)); } c=mix(c,f*.62,smoothstep(45.,190.,d)*.62+smoothstep(6.,-42.,w.y)*.6); gl_FragColor=vec4(c,1.); }"}),at=new $s(F,$,D),ut=new dn;for(let Ft=0;Ft<D;Ft++){let te=Ft<72?-ne*1.08+(Ft+s()*.8)/72*ne*1.16:s()*ne,Se=Ft%3===0?62+s()*16:Ft%3===1?88+s()*24:122+s()*45,Zn=9+s()*10,On=34+s()*(Ft%3===0?22:62)+Ft%3*9;ut.position.set(Math.cos(te)*Se,On/2-44,Math.sin(te)*Se),ut.scale.set(Zn,On,9+s()*9),ut.rotation.y=0,ut.updateMatrix(),at.setMatrixAt(Ft,ut.matrix)}at.frustumCulled=!1,n.add(at);let P=(Ft,te,Se,Zn,On,Di,ci,ca,Ni=1.7)=>{let xs=new Bt(new pn(te,Se),new Be({map:Ft,transparent:!0,depthWrite:!1,fog:!1,side:Ue,color:new bt(Ni,Ni,Ni)}));return xs.position.set(Zn,On,Di),xs.rotation.y=ci,xs.renderOrder=1,n.add(xs),ca&&kt.push(...[-1,1].map(Eo=>Ge("#23253f",.3,On+1,.3,Zn+Math.cos(ci)*Eo*te*.36,On/2-.5,Di-Math.sin(ci)*Eo*te*.36-.3))),xs},K=P(Vl("PALAZOO","#ff2f9a",1024,256,210),13.6,3.4,0,9.1,-33,0,1,1.9),it=P(Vl("P\xC1DEL","#19e0ff",640,256,200),7.4,2.95,-18.5,8.7,-28,.5,1),ft=P(Vl("24H","#c6ff1a",420,256,200),4.9,2.98,18.5,8.7,-28,-.5,1);P(Vl("ZOO","#ffb01f",420,256,200),15,9,-46,17,-58,.5,0,1.3),P(Vl("\xA1VA!","#19e0ff",420,256,200),15,9,47,21,-60,-.5,0,1.3),o.push((Ft,te)=>{let Se=(Zn,On,Di)=>Zn.material.color.setScalar(Di*(Math.sin(te*On)>.985||Math.sin(te*On*7.3)>.999?.45:1));Se(K,.9,1.9),Se(it,.63,1.7),Se(ft,.47,1.7)});for(let[Ft,te]of[[-24,-14],[24.5,-20],[-23,4]])kt.push(yi("#4a3a5e",1.9,1.9,3.2,16,Ft,4.2,te),Iu("#3a2d4c",2.2,1.3,16,Ft,6.4,te),...[0,1,2,3].map(Se=>Ge("#2c2e4a",.2,3.4,.2,Ft+(Se%2?1.2:-1.2),1,te+(Se>1?1.2:-1.2))));for(let Ft=0;Ft<9;Ft++){let te=Ft%2?1:-1,Se=-34+Ft*5.2;kt.push(Ge("#565b80",2.6,1.8,2,te*25.6,.5,Se),yi("#2b2d49",.75,.75,.12,16,te*25.6,1.45,Se),Ge("#7d83ad",2.7,.1,2.1,te*25.6,1.36,Se))}for(let[Ft,te,Se]of[[-14,-38,9],[12,-38.5,11],[27,-6,8]])kt.push(yi("#6a6f96",.07,.12,Se,6,Ft,Se/2,te),Ge("#6a6f96",1.8,.08,.08,Ft,Se*.8,te),Ge("#6a6f96",1.2,.08,.08,Ft,Se*.9,te));let dt=[[-14,9.1,-38],[12,11.1,-38.5],[27,8.1,-6]].map(Ft=>{let te=new Bt(new ze(.2,8,6),new Be({color:"#ff2020"}));return te.position.set(...Ft),n.add(te),te});o.push((Ft,te)=>dt.forEach((Se,Zn)=>Se.material.color.setRGB(Math.sin(te*2.4+Zn)>0?3:.3,.05,.05)));let Mt=new Le({transparent:!0,depthWrite:!1,side:Ue,blending:xi,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; void main(){ float a=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x); gl_FragColor=vec4(.45,.6,1.,a*a*.16*(1.-u.y)); }"});for(let[Ft,te,Se]of[[-34,-70,0],[38,-76,2]]){let Zn=new pn(16,90,1,1);Zn.translate(0,45,0);let On=Zn.attributes.position;for(let ci=0;ci<4;ci++)On.getY(ci)<1&&On.setX(ci,On.getX(ci)*.12);let Di=new Bt(Zn,Mt);Di.position.set(Ft,-4,te),Di.renderOrder=-1,n.add(Di),o.push((ci,ca)=>{Di.rotation.z=Math.sin(ca*.35+Se)*.55})}let[$t,mt]=Yr(512,96);mt.fillStyle="#120f2c",mt.fillRect(0,0,512,96),mt.font='italic 400 70px "Anton", sans-serif',mt.fillStyle="#c6ff1a",mt.textBaseline="middle",mt.fillText("PALAZOO  LIGA",20,52);let ce=new gn($t);ce.colorSpace=tn;let Gt=new Te;Gt.add(new Bt(Un([ri("#3a3468",1,0,0,0,0,0,0,[9,2.6,2.6]),Ge("#292550",3,1,1.4,0,-2.8,0),Ge("#ff2f9a",2.2,3.4,.2,-7.6,1.4,0),Ge("#ff2f9a",2.2,.2,3.4,-7.6,0,0)]),c));let Lt=new Bt(new pn(8,1.5),new Be({map:ce,fog:!1,color:new bt(1.5,1.5,1.5)}));Lt.position.z=2.62,Gt.add(Lt),n.add(Gt),o.push((Ft,te)=>{Gt.position.set((te*1.6+40)%130-65,26+Math.sin(te*.4),-66)})}else if(i==="playa"){vt(46,e.ground,-.58);let D=l(new pn(500,500,1,1),new Le({uniforms:{t:{value:0},f:{value:new bt(e.sky[2])}},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec3 w; uniform float t; uniform vec3 f; void main(){ float d=length(w.xz); vec3 c=mix(vec3(.05,.42,.5),vec3(.1,.08,.34),smoothstep(45.,120.,d)); float sg=smoothstep(.22,.0,abs(atan(w.x,-w.z)+.15))*smoothstep(50.,190.,d); c=mix(c,vec3(1.25,.55,.3),sg*(.45+.4*sin(w.z*1.7+sin(w.x*.6+t)*2.))); float a=sin(w.x*.55+sin(w.z*.4+t*.7)*1.7+t)*sin(w.z*.62+sin(w.x*.33-t*.5)*1.9); c+=smoothstep(.82,.97,a)*.28*(1.-smoothstep(60.,150.,d)); float s=sin(atan(w.z,w.x)*9.)*1.1+sin(t*.8)*.9; c=mix(c,vec3(1.),smoothstep(1.3,.0,abs(d-47.-s))*.85); c=mix(c,f,smoothstep(90.,230.,d)*.8); gl_FragColor=vec4(c,1.); }"}),{recv:!1});D.rotation.x=-ne/2,D.position.y=-.8,o.push((F,$)=>{D.material.uniforms.t.value=$}),C(24,MS,25,40,-ne*1.12,ne*.12),C(16,F=>wS(["#ff4f6d","#ffb300","#2fb7ff","#7a5cff"][Math.floor(F()*4)]),26,41,-ne*1.1,ne*.1),C(12,F=>Ig(F,"#c9b08a"),40,47);for(let[F,$,at]of[[-2.1,125,9],[-.9,140,12],[-1.55,160,8]])kt.push(...Pg([ri("#7a4a5e",1.5,0,-.7,0),ri("#4a2f58",1.15,0,.05,0,0,0,0,[1,.75,1]),ri("#5a3862",.7,.7,.1,.2)],Math.cos(F)*$,0,Math.sin(F)*$,0,at));{let F=new Bt(new Js(17,48),new Be({color:new bt("#ffb45a").multiplyScalar(1.5),fog:!1}));F.position.set(-26,11,-170),n.add(F)}}else if(i==="selva"){vt(230,e.ground,-.6),C(46,D=>pp(D,["#12503f","#186650","#0d3c33"]),26,58,-ne*1.15,ne*.15),C(16,D=>pp(D,["#0b3a33","#0f4a3e","#082c29"]).map(F=>ke(F,0,0,0,0,0,0,2.3)),62,85,-ne,0),C(14,D=>Ig(D,"#3c4a4a"),24,44);{let D=[],F=kt.length;C(26,it=>TS(["#19e0c8","#ff3fae","#7a5cff","#b6ff1a"][Math.floor(it()*4)],.8+it()*1.7),21,38,-ne*1.1,ne*.1),D.push(...kt.splice(F)),n.add(new Bt(Un(D),new mi({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:0}))),n.children[n.children.length-1].material.onBeforeCompile=it=>{it.fragmentShader=it.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=vColor.rgb*vColor.rgb*.95;
#include <opaque_fragment>`)};let $=150,at=new Float32Array($*3),ut=[];for(let it=0;it<$;it++)ut.push([(s()-.5)*64,.8+s()*9,-8-s()*42,s()*6]);let P=new ve;P.setAttribute("position",new qe(at,3));let K=new Es(P,new Zs({color:new bt("#d6ff5a").multiplyScalar(2.2),map:dp(),size:.3,transparent:!0,depthWrite:!1}));K.frustumCulled=!1,n.add(K),o.push((it,ft)=>{ut.forEach((dt,Mt)=>{at[Mt*3]=dt[0]+Math.sin(ft*.5+dt[3])*2,at[Mt*3+1]=dt[1]+Math.sin(ft*.8+dt[3]*3)*.8,at[Mt*3+2]=dt[2]+Math.cos(ft*.4+dt[3])*2}),P.attributes.position.needsUpdate=!0})}for(let D=0;D<6;D++)kt.push(Ge(D%2?"#4f5f5a":"#44524e",25-D*3.7,3,17-D*2.6,0,1.2+D*3,-58));kt.push(Ge("#0e2a26",3,13,.6,0,6,-49.2),...[-1,1].flatMap(D=>[Ge("#4a5853",2.4,7,2.4,D*13,3,-45),ri("#55645e",1.9,D*13,7.6,-45),ri("#ffd23c",.4,D*13-.7,7.9,-43.3),ri("#ffd23c",.4,D*13+.7,7.9,-43.3)]));for(let D=0;D<12;D++)kt.push(ri(D%2?"#12503f":"#1a6a50",1.2+s(),(s()-.5)*26,2+s()*13,-50+s()*3,0,0,0,[1.3,.6,1]))}else if(i==="nieve"){vt(230,e.ground,-.6),C(40,ut=>bS(ut,!0),25,60,-ne*1.15,ne*.15),C(13,ut=>ES(ut,"#7f9fe0","#ffffff"),95,130,-ne*1.05,ne*.05),C(26,AS,22,40,-ne*1.05,ne*.05);let D=420,F=new Float32Array(D*3);for(let ut=0;ut<D;ut++)F.set([(s()-.5)*50,s()*22,(s()-.5)*56-4],ut*3);let $=new ve;$.setAttribute("position",new qe(F,3));let at=new Es($,new Zs({color:"#ffffff",map:dp(),size:.2,transparent:!0,depthWrite:!1}));at.frustumCulled=!1,n.add(at),o.push((ut,P)=>{for(let K=0;K<D;K++){let it=F[K*3+1]-ut*(1+K%5*.25);it<0&&(it+=22),F[K*3+1]=it,F[K*3]+=Math.sin(P+K)*ut*.4}$.attributes.position.needsUpdate=!0})}else{vt(230,e.ground,-.6),C(30,dt=>pp(dt,["#2d1a63","#3a2280","#22134e"]),30,60,-ne*1.1,ne*.1),C(14,dt=>{let Mt=["#ff5fa8","#ffb300","#38d6ff","#7cf07a"][Math.floor(dt()*4)];return[yi("#ffffff",2,2,2.4,16,0,.9,0),_i(ke(new Dn(2.7,2.1,16,1,!0),0,3.1,0),Mt,($t,mt,ce)=>Math.floor((Math.atan2(ce,$t)+ne)/(ne/8)+.01)%2?Mt:"#ffffff"),ri("#ffd23c",.22,0,4.2,0)]},25,42,-ne*1.05,ne*.05);let D=new Te,F=[],$=15,at=[_i(new sn($,.3,8,60),"#ff5fa8"),_i(new sn($*.55,.2,8,48),"#38d6ff")];for(let dt=0;dt<12;dt++){let Mt=dt/12*ne*2;at.push(Ge("#ffd6f0",.22,$,.22,Math.cos(Mt)*$/2,Math.sin(Mt)*$/2,0,0,0,Mt-ne/2)),F.push([Math.cos(Mt)*$,Math.sin(Mt)*$])}D.add(new Bt(Un(at),new mi({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:.25})));let ut=F.map(([dt,Mt],$t)=>{let mt=new Bt(Un([ri(["#ffb300","#ff3b7d","#38d6ff","#7cf07a"][$t%4],1.25,0,-1.1,0,0,0,0,[1,.9,1]),yi("#ffffff",1.3,1.3,.2,16,0,-.5,0)]),c);return mt.position.set(dt,Mt,0),D.add(mt),mt});D.position.set(13,16.5,-62),n.add(D),kt.push(Ge("#ffd6f0",.7,19,.7,8.4,8,-62,0,0,-.5),Ge("#ffd6f0",.7,19,.7,17.6,8,-62,0,0,.5)),o.push((dt,Mt)=>{D.rotation.z=Mt*.12;for(let $t of ut)$t.rotation.z=-D.rotation.z});let P=260,K=[],it=[];for(let dt=0;dt<P;dt++){let Mt=-ne*1.1+dt/P*ne*1.2,$t=dt%13/13;K.push(Math.cos(Mt)*25,8.4-Math.sin($t*ne)*1.4,Math.sin(Mt)*27),Ht.set(["#ffd23c","#ff5fa8","#38d6ff","#7cf07a"][dt%4]).multiplyScalar(2.2),it.push(Ht.r,Ht.g,Ht.b)}let ft=new ve;ft.setAttribute("position",new Yt(K,3)),ft.setAttribute("color",new Yt(it,3)),n.add(new Es(ft,new Zs({map:dp(),size:.75,vertexColors:!0,transparent:!0,depthWrite:!1})));for(let dt=0;dt<21;dt++){let Mt=-ne*1.1+dt/20*ne*1.2;kt.push(yi("#3b2478",.1,.14,9,8,Math.cos(Mt)*25,4,Math.sin(Mt)*27))}}l(Un(kt),c);let ct=new nr(e.sun,e.sunI);ct.position.set(...e.dir);let At=ct.shadow.camera;if(t.shadow&&(ct.castShadow=!0,ct.shadow.mapSize.set(t.shadow,t.shadow),Object.assign(At,{left:-14,right:14,top:17,bottom:-17,near:1,far:48}),ct.shadow.bias=-5e-4,ct.shadow.normalBias=.025,ct.shadow.radius=2.5),n.add(ct,ct.target,new zr(...e.hemi)),e.night){let D=new nr("#7fb0ff",1.1);D.position.set(-9,9,8),n.add(D)}return{g:n,fog:p,T:e,name:i,cheer(D){B.hy.value=Math.max(B.hy.value,D)},led:ht,glassHit(D){x[S].set(D[0],D[1],D[2],0),S=(S+1)%3},near(D){q.visible=tt.visible=Qt.visible=D>0,J.opacity=D,J.depthWrite=D>.9,Qt.material.opacity=D*.55},crowd:fe,sun:ct,tick(D,F){for(let $ of x)$.w=Math.min(9,$.w+D);for(let $ of o)$(D,F)},dispose(){n.traverse(D=>{if(D.geometry&&D.geometry.dispose(),D.material){for(let F of["map"])D.material[F]&&D.material[F].dispose();D.material.dispose()}D.isInstancedMesh&&D.dispose()}),ct.shadow.map&&ct.shadow.map.dispose()}}}var io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},RS=new kr(-1,1,1,-1,0,1),mp=class extends ve{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},CS=new mp,so=class{constructor(t){this._mesh=new Bt(CS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,RS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ro=class extends Yi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qr.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new so(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xl=class extends Yi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lu=class extends Yi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Du=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ro(io),this.copyPass.material.blending=Rs,this.timer=new xl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Xl!==void 0&&(a instanceof Xl?n=!0:a instanceof Lu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nu=class extends Yi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Dg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ao=class i extends Yi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,a,{type:Tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new ln(r,a,{type:Tn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new ln(r,a,{type:Tn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Dg;this.highPassUniforms=qr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new gt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qr.clone(io.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,premultipliedAlpha:!0,blending:xi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new Be,this._fsQuad=new so(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Le({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};ao.BlurDirectionX=new gt(1,0);ao.BlurDirectionY=new gt(0,1);var gp=[{px:2,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.6,shadow:2048,bloom:!0,msaa:4,crowd:1},{px:1.3,shadow:1024,bloom:!0,msaa:2,crowd:.7},{px:1.05,shadow:1024,bloom:!1,msaa:0,crowd:.5},{px:.75,shadow:0,bloom:!1,msaa:0,crowd:.3}],PS={uniforms:{tDiffuse:{value:null},sp:{value:0},asp:{value:1},fl:{value:0},fc:{value:new bt("#ffffff")},vg:{value:.2}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse; uniform float sp,asp,fl,vg; uniform vec3 fc;
    vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float n=1.-.0576/(p+.24-.76); c*=n/p; return mix(c,vec3(n),1.-1./(.15*(p-n)+1.)); }
    void main(){ vec2 d=u-.5; float r=length(d*vec2(min(1.,asp),min(1.,1./asp))*1.5); vec3 c;
      if(sp>.01){ c=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5),k=sp*.09*smoothstep(.15,.8,r); for(int i=0;i<7;i++) c+=texture2D(tDiffuse,u-d*k*(float(i)+n)/7.).rgb; c/=7.; } else c=texture2D(tDiffuse,u).rgb;
      c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,1.08)); c*=1.-vg*smoothstep(.45,1.15,r); c=mix(c,fc,fl);
      c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(sin(dot(gl_FragCoord.xy,vec2(63.72,10.87)))*43758.5)-.5)/255.; gl_FragColor=vec4(c,1.); }`},Uu=class{constructor(t,e){let n=this.R=new gu({canvas:t,antialias:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Hr,n.toneMapping=Ei,n.outputColorSpace=Ur,n.info.autoReset=!1,this.scene=new Fr,this.cam=new In(40,1,.2,420),this.q=e,this.court=null,this.points=[],this.size()}get lv(){return gp[this.q]}size(){let{R:t,cam:e,lv:n}=this,s=this.force?1:Math.min(n.px,devicePixelRatio||1),r=this.W=this.force?this.force[0]:innerWidth,a=this.H=this.force?this.force[1]:innerHeight;if(t.setPixelRatio(s),t.setSize(r,a,!1),e.aspect=r/a,e.updateProjectionMatrix(),this.comp){for(let h of this.comp.passes)h.dispose&&h.dispose();this.comp.dispose()}let o=Math.max(2,Math.floor(r*s)),l=Math.max(2,Math.floor(a*s)),c=this.comp=new Du(t,new ln(o,l,{type:Tn,samples:n.msaa}));c.setPixelRatio(1),c.setSize(o,l),c.addPass(new Nu(this.scene,e)),n.bloom&&c.addPass(new ao(new gt(o/2,l/2),.26,.5,1.3)),this.fin=new ro(PS),this.fin.uniforms.asp.value=r/a,c.addPass(this.fin),this.fit();for(let h of this.points)h.u.h.value=l*.75}fit(){let t=this.court,e=this.lv;if(!t)return;for(let s of t.crowd)s.m.count=Math.floor(s.n*e.crowd);let n=t.sun;n.castShadow=e.shadow>0,e.shadow&&n.shadow.mapSize.x!==e.shadow&&(n.shadow.mapSize.set(e.shadow,e.shadow),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null))}setCourt(t){this.court&&(this.scene.remove(this.court.g),this.court.dispose()),this.court=t,this.scene.add(t.g),this.scene.fog=t.fog,this.fit()}render(t){this.R.info.reset(),this.comp.render(t)}};var IS=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new gn(i)})(),ql=class{constructor(t,e,n){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0}));let s=this.g=new ve;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.sz=new Float32Array(e),s.setAttribute("position",new qe(this.pos,3)),s.setAttribute("c",new qe(this.col,4)),s.setAttribute("s",new qe(this.sz,1)),this.u={m:{value:IS},h:{value:600}};let r=new Es(s,new Le({uniforms:this.u,transparent:!0,depthWrite:!1,blending:n,toneMapped:!1,vertexShader:"attribute vec4 c; attribute float s; varying vec4 v; uniform float h; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(260.,s*h/-p.z); }",fragmentShader:"uniform sampler2D m; varying vec4 v; void main(){ float a=texture2D(m,gl_PointCoord).a*v.a; if(a<.004) discard; gl_FragColor=vec4(v.rgb,a); }"}));r.frustumCulled=!1,r.renderOrder=6,t.add(r)}add(t,e,n,s,r,a,o={}){let l=this.p[this.i];this.i=(this.i+1)%this.n,Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:e[0],vy:e[1],vz:e[2],t:n,l:n,s,c0:r,c1:a,g:o.g||0,drag:o.drag||0,grow:o.grow||0,a:o.a===void 0?1:o.a})}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e];if(n.t<=0){this.sz[e]=0,this.col[e*4+3]=0;continue}n.t-=t;let s=Math.exp(-n.drag*t);n.vx*=s,n.vy=n.vy*s-n.g*t,n.vz*=s,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.05&&(n.y=.05,n.vy*=-.4);let r=Math.max(0,n.t/n.l),a=1-r;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.sz[e]=n.s*(1+n.grow*a);for(let o=0;o<3;o++)this.col[e*4+o]=n.c0[o]*r+n.c1[o]*a;this.col[e*4+3]=n.a*Math.min(1,r*1.6)}for(let e of["position","c","s"])this.g.attributes[e].needsUpdate=!0}},Fu=class{constructor(t,e,n=34){this.n=n,this.pts=[],this.pos=new Float32Array(n*6),this.al=new Float32Array(n*2);let s=this.g=new ve,r=[];for(let a=0;a<n-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}s.setAttribute("position",new qe(this.pos,3)),s.setAttribute("a",new qe(this.al,1)),s.setIndex(r),this.m=new Bt(s,new Le({uniforms:{c:{value:new bt(e).multiplyScalar(1.7)}},transparent:!0,depthWrite:!1,side:Ue,blending:xi,vertexShader:"attribute float a; varying float v; void main(){ v=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(c,v*v*.8); }",toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m)}clear(){this.pts.length=0}tick(t,e,n,s=.13){this.pts.unshift({p:t,s:e,a:n?1:0,w:s}),this.pts.length>this.n&&this.pts.pop();for(let r=0;r<this.n;r++){let a=this.pts[Math.min(r,this.pts.length-1)],o=1-r/this.n;for(let l=0;l<3;l++)this.pos[r*6+l]=a.p[l]+a.s[l]*a.w*o,this.pos[r*6+3+l]=a.p[l]-a.s[l]*a.w*o;this.al[r*2]=this.al[r*2+1]=r<this.pts.length?a.a*o:0}this.g.attributes.position.needsUpdate=this.g.attributes.a.needsUpdate=!0}},Ou=class{constructor(t,e=420){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({t:0})),this.o=new dn,this.m=new $s(new pn(.2,.32),new He({side:Ue,roughness:.35,metalness:.3}),e),this.c=new bt;for(let n=0;n<e;n++)this.m.setColorAt(n,this.c.set("#fff"));this.m.frustumCulled=!1,this.m.count=e,t.add(this.m),this.tick(0)}clear(){for(let t of this.p)t.t=0}burst(t,e,n,s=15){for(let r=0;r<n;r++){let a=Math.random()*6.283,o=Math.random(),l=this.p[this.i];Object.assign(l,{x:t[0],y:t[1],z:t[2],vx:Math.cos(a)*o*s,vy:5+Math.random()*s,vz:Math.sin(a)*o*s,t:3+Math.random()*2,a:Math.random()*6,b:Math.random()*6,w:4+Math.random()*9}),this.m.setColorAt(this.i,this.c.set(e[r%e.length])),this.i=(this.i+1)%this.n}this.m.instanceColor.needsUpdate=!0}tick(t){for(let e=0;e<this.n;e++){let n=this.p[e],s=this.o;if(n.t>0){n.t-=t;let r=Math.exp(-1.7*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-7*t,n.x+=n.vx*t,n.y=Math.max(.04,n.y+n.vy*t),n.z+=n.vz*t,n.y>.05&&(n.a+=n.w*t,n.b+=n.w*.6*t),s.position.set(n.x,n.y,n.z),s.rotation.set(n.a,n.b,0),s.scale.setScalar(Math.min(1,n.t))}else s.position.set(0,-20,0),s.scale.setScalar(0);s.updateMatrix(),this.m.setMatrixAt(e,s.matrix)}this.m.instanceMatrix.needsUpdate=!0}},Bu=class{constructor(t){this.t=0,this.u={k:{value:0},c:{value:new bt}};let e=new Le({uniforms:this.u,transparent:!0,depthWrite:!1,blending:xi,side:Ue,toneMapped:!1,vertexShader:"varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; uniform float k; uniform vec3 c; void main(){ float f=pow(1.-abs(dot(n,v)),2.4); gl_FragColor=vec4(c*1.3,f*.7*(1.-k)*(1.-k)); }"});this.s=new Bt(new ze(1,40,28),e),this.r=new Bt(new sn(1,.02,8,90),new Be({transparent:!0,blending:xi,depthWrite:!1,toneMapped:!1})),this.r.rotation.x=Math.PI/2,this.l=new gl("#fff",0,60,1.6),t.add(this.s,this.r,this.l),this.tick(0)}fire(t,e,n){this.t=1,this.big=n,this.u.c.value.set(e),this.r.material.color.set(e).multiplyScalar(1.6),this.l.color.set(e);for(let s of[this.s,this.r,this.l])s.position.set(...t)}tick(t){this.t=Math.max(0,this.t-t*1.15);let e=1-this.t,n=1-Math.pow(1-e,3),s=this.t>0;this.s.visible=this.r.visible=s,this.u.k.value=e,this.s.scale.setScalar(.5+n*(this.big?11:6)),this.r.scale.setScalar(.5+n*(this.big?20:11)),this.r.material.opacity=1-e,this.l.intensity=s?this.t*this.t*(this.big?420:200):0}};var mn=(i,t=1)=>{let e=new bt(i);return[e.r*t,e.g*t,e.b*t]},ge=(i=1)=>(Math.random()-.5)*2*i,xr=[1.25,1.25,1.25],oo={gorila:"#ff6a1f",rana:"#b6ff1a",zorro:"#ffb01f",elefante:"#a9e6ff",pulpo:"#a04bff",lobo:"#7fe3ff",camaleon:"#19e0a0",toro:"#ff3b2f",fuego:"#ff6a1f"},zu={star:"#ffd21f",bomb:"#ff4326",big:"#3ddc72",small:"#b05cff",ban:"#ffe14d",x2:"#22c4ff",coco:"#c07a3a"},LS=["#ff2f6d","#19c8ff","#ffd02e","#c6ff1a","#ff8a1f"],Ng={azotea:["#5b2be0","#0d0b1e"],playa:["#7a4522","#2c1509"],selva:["#7a4522","#2c1509"],nieve:["#ffffff","#cfe6ff"],feria:["#ff2f7e","#1a0a1e"]},DS=new bt,xp=(i,t,e)=>n=>Math.sin(n*e)>0?i:t,ku={acido:()=>"#c6ff1a",hielo:()=>"#9ff0ff",lava:xp("#ff3a00","#ffb01f",22),glitch:xp("#19e8ff","#ff2f9a",40),arcoiris:i=>"#"+DS.setHSL(i*.9%1,1,.55).getHexString(),vacio:xp("#ffffff","#7a2bff",30)},ls=(i,t,e={})=>{let n=new Bt(new pn(2,2),new Le({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 q; varying vec3 w; void main(){ q=position.xy; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec2 q; varying vec3 w; "+i,...e}));return n.rotation.x=-Math.PI/2,n.renderOrder=2,n},NS=()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(8,14,50,.62)"),e.addColorStop(.6,"rgba(8,14,50,.4)"),e.addColorStop(1,"rgba(8,14,50,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new gn(i)},US=()=>{let i=new As;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.45:1;i[t?"lineTo":"moveTo"](Math.cos(e)*n,Math.sin(e)*n)}return new js(i,{depth:.3,bevelSize:.1,bevelThickness:.1,bevelSegments:2})},yn=(i,t={})=>new He({color:i,roughness:.5,...t}),vr=new ze(1,22,16),Ve=(i,t,e,n=[0,0,0],s=[0,0,0],r=1)=>{let a=new Bt(t,e);return a.position.set(...n),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=!0,i.add(a),a},FS=()=>{let t=new wi([[-.62,.32,0],[-.42,-.08,0],[0,-.26,0],[.42,-.08,0],[.62,.32,0]].map(s=>new U(...s))),e=new Vi(t,16,.2,9),n=e.attributes.position;for(let s=0;s<=16;s++){let r=t.getPointAt(s/16),a=Math.pow(Math.sin(Math.PI*(.06+s/16*.88)),.55);for(let o=0;o<=9;o++){let l=s*10+o;n.setXYZ(l,r.x+(n.getX(l)-r.x)*a,r.y+(n.getY(l)-r.y)*a,r.z+(n.getZ(l)-r.z)*a)}}return e.computeVertexNormals(),e},Ug=()=>{let i=new As;return[[0,1],[.85,.1],[.38,.1],[.38,-.9],[-.38,-.9],[-.38,.1],[-.85,.1]].forEach((t,e)=>i[e?"lineTo":"moveTo"](...t)),new js(i,{depth:.3,bevelSize:.08,bevelThickness:.08,bevelSegments:2}).translate(0,0,-.15)},OS=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.font='84px "Anton",sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=18,n.lineJoin="round",n.strokeStyle="#1a1b4b",n.strokeText(i,64,70),n.fillStyle=t,n.fillText(i,64,70);let s=new gn(e);return s.colorSpace=tn,s},Hu=class{constructor(t){let e=this.sc=t.scene;this.t=0,this.glow=new ql(e,900,xi),this.dust=new ql(e,700,Cs),this.conf=new Ou(e,420),this.shock=new Bu(e),this.shock.l.removeFromParent(),t.points.push(this.glow,this.dust),this.blob=new Be({map:NS(),transparent:!0,depthWrite:!1});let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d");s.fillStyle="#d4f22a",s.fillRect(0,0,512,256);for(let m=0;m<5e3;m++)s.fillStyle=Math.random()<.5?"rgba(255,255,190,.25)":"rgba(120,150,0,.16)",s.fillRect(Math.random()*512,Math.random()*256,3,2);s.strokeStyle="#ffffff",s.lineWidth=11,s.beginPath();for(let m=0;m<=512;m+=4)s.lineTo(m,128+Math.sin(m/512*Math.PI*4)*62);s.stroke();let r=new gn(n);r.colorSpace=tn,this.ball=new Bt(new ze(.19,28,20),new He({map:r,roughness:.8,emissive:"#c8ff00",emissiveIntensity:.32,transparent:!0})),this.ball.castShadow=!0,e.add(this.ball),this.bs=new Bt(new pn(1,1),this.blob),this.bs.rotation.x=-Math.PI/2,this.bs.renderOrder=3,e.add(this.bs),this.trail=new Fu(e,"#ffffff",26),this.trail.m.material.blending=Cs,this.trail.m.material.fragmentShader="uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4(mix(c,vec3(1.3),v*v*.7),v*.85); }";let a="uniform vec3 c; uniform float k,a,st,t; float R(float r,float d,float w){ return smoothstep(w,w*.4,abs(d-r)); } void main(){ float d=length(q),n=atan(q.y,q.x); float s=.3,v=R(s,d,.045)+smoothstep(s,s-.03,d)*.32; v+=R(s+k*.66,d,.03)*step(.02,k); if(st>.5){ float m=abs(mod(n+t*1.4,1.2566)-.6283); float e=.2*cos(1.0472)/cos(1.0472-m*1.35); v=max(v,smoothstep(e+.02,e-.01,d)*1.1);} gl_FragColor=vec4(mix(c,vec3(1.2),R(s,d,.02)*.6),min(1.,v)*a); }";this.u={c:{value:new bt(cn[0])},k:{value:0},a:{value:0},st:{value:0},t:{value:0}},this.spot=ls(a,this.u),this.spot.position.y=.024,this.spot.scale.setScalar(2.5),e.add(this.spot),this.lu={c:{value:new bt("#ffffff")},a:{value:0}},this.land=ls("uniform vec3 c; uniform float a; void main(){ float d=length(q); float v=smoothstep(.16,.06,abs(d-.7))+smoothstep(.22,.12,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.lu),this.land.position.y=.02,this.land.scale.setScalar(.42),e.add(this.land),this.au={c:{value:new bt("#ffffff")},a:{value:0},t:{value:0}},this.aim=ls("uniform vec3 c; uniform float a,t; void main(){ float d=length(q),n=atan(q.y,q.x)+t*2.; float v=smoothstep(.1,.05,abs(d-.8))*step(.35,abs(sin(n*2.)))+smoothstep(.14,.08,d); gl_FragColor=vec4(c,min(1.,v)*a); }",this.au),this.aim.position.y=.022,this.aim.scale.setScalar(.8),e.add(this.aim);let o="float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); } float no(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } ";this.inks=[0,1,2,3,4,5].map(m=>{let g={a:{value:0},s:{value:m*7.3},t:{value:0}},_=ls("uniform float a,s,t; "+o+"void main(){ float n=atan(q.y,q.x),d=length(q),e=(.72+.16*sin(n*5.+s)+.08*sin(n*9.-s*2.)+.03*sin(t*3.+n*4.))*a; float v=smoothstep(e+.02,e-.02,d); float g=smoothstep(.5,.9,no(q*4.+s+t*.2))*smoothstep(e,e-.2,d); gl_FragColor=vec4(mix(vec3(.035,.012,.11),vec3(.32,.14,.62),g*.6+smoothstep(e-.16,e,d)*.35),v*.93); }",g);return _.position.y=.026+m*.001,_.visible=!1,e.add(_),{m:_,u:g}}),this.iu={a:{value:0},t:{value:0}},this.ice=ls("uniform float a,t; "+o+"void main(){ float r=no(w.xz*1.3)*.55+no(w.xz*4.)*.3; float cr=smoothstep(.035,.0,abs(no(w.xz*.9+3.)-.5))+smoothstep(.02,.0,abs(no(w.xz*2.1)-.5))*.5; vec3 v=normalize(cameraPosition-w); float gl=pow(1.-v.y,2.); float sp=step(.986,h(floor(w.xz*9.)))*(.5+.5*sin(t*4.+w.x*30.)); vec3 c=mix(vec3(.42,.8,1.),vec3(.92,.98,1.),r+cr*.5+gl*.4)+sp; float e=smoothstep(1.25-a*1.35,1.2-a*1.35,1.-max(abs(q.x),abs(q.y)))*0.+smoothstep(a*1.5,a*1.5-.15,length(q)); gl_FragColor=vec4(c,.72*e*min(1.,a*3.)); }",this.iu),this.ice.scale.set(6.6,13/2,1),this.ice.position.y=.018,e.add(this.ice);let l=new He({color:"#ff4f7f",roughness:.35});this.tong=new Bt(new Ye(.05,.09,1,12),l),this.tip=new Bt(new ze(.15,16,12),l),this.tong.visible=this.tip.visible=!1,this.tt=0,e.add(this.tong,this.tip),this.sg=US(),this.sm=new He({color:"#ffd21f",emissive:"#ffae00",emissiveIntensity:.5,roughness:.4}),this.star=new Bt(this.sg,this.sm.clone()),this.star.material.emissiveIntensity=.75,this.star.scale.setScalar(.42),this.sg.computeBoundingBox(),this.star.castShadow=!0,this.star.k=0,e.add(this.star),this.sr=ls("uniform float t; void main(){ float d=length(q),n=atan(q.y,q.x); float r=smoothstep(.06,.02,abs(d-.62-.05*sin(n*10.+t*3.))); gl_FragColor=vec4(1.4,1.1,.25,(r+smoothstep(.62,0.,d)*.35)*.8); }",{t:{value:0}},{side:Ue}),this.sr.rotation.x=0,e.add(this.sr),this.toys(e),this.gims(e),this.arrow=new Bt(new Dn(.17,.27,4),new Be({color:"#ffe14d",toneMapped:!1})),this.arrow.rotation.x=Math.PI,e.add(this.arrow);let c=new Bt(new Dn(.23,.37,4),new Be({color:"#1a1b4b",side:En}));c.position.y=-.012,this.arrow.add(c);let h=[[0,0],[.42,0],[.42,.1],[.16,.18],[.1,.42],[.16,.55],[.42,.74],[.52,1.1],[.54,1.36],[.48,1.36],[.44,1.1],[.3,.8],[0,.72]].map(m=>new gt(...m)),p=new He({color:"#ffbf1f",metalness:.35,roughness:.22,emissive:"#c96f00",emissiveIntensity:.35}),f=this.cup=new Te;f.add(new Bt(new ul(h,40),p));for(let m of[1,-1]){let g=new Bt(new sn(.24,.05,10,24,Math.PI*1.15),p);g.position.set(m*.5,1.06,0),g.rotation.z=m>0?-Math.PI*.6:Math.PI*.45,f.add(g)}let d=new Bt(this.sg,new He({color:"#ffffff",roughness:.3}));d.scale.setScalar(.15),d.position.set(0,1.02,.46),f.add(d);let u=new Bt(new Ye(.46,.5,.22,32),new He({color:"#1a1b4b",roughness:.4}));u.position.y=-.1,f.add(u),f.traverse(m=>{m.castShadow=!0}),f.visible=!1,e.add(f);let v=m=>{let g=m.clone();return g.material=m.material.clone(),e.add(g),g};this.p=[{spot:this.spot,u:this.u,aim:this.aim,au:this.au,arrow:this.arrow,c:"#ffd02e"}];{let m=v(this.spot),g=v(this.aim),_=this.arrow.clone();_.material=new Be({color:"#5fe3ff",toneMapped:!1}),e.add(_),this.p.push({spot:m,u:m.material.uniforms,aim:g,au:g.material.uniforms,arrow:_,c:"#5fe3ff"})}this.hide()}toys(t){let e=this.bg=FS(),n=yn("#ffd92e",{emissive:"#7a5a00",emissiveIntensity:.25}),s=(u,v)=>{Ve(u,vr,yn("#23233f",{roughness:.25}),[0,0,0],[0,0,0],v),Ve(u,new Ye(.3*v,.34*v,.28*v,14),yn("#6b7296"),[0,v*.98,0]),Ve(u,new Ye(.07*v,.07*v,.5*v,8),yn("#e8c48a"),[.08*v,v*1.3,0],[0,0,-.35])};this.kinds={};let r=(u,v)=>{let m=new Te;v(m),m.visible=!1,this.kinds[u]=m,t.add(m)};r("bomb",u=>s(u,.36)),r("big",u=>Ve(u,Ug(),yn("#35d06a",{emissive:"#0c7a34",emissiveIntensity:.5}),[0,0,0],[0,0,0],.42)),r("small",u=>Ve(u,Ug(),yn("#a95cff",{emissive:"#4b10a0",emissiveIntensity:.5}),[0,0,0],[0,0,Math.PI],.42)),r("ban",u=>Ve(u,e,n,[0,0,0],[0,0,.3],.72)),r("coco",u=>{Ve(u,vr,yn("#7a4522",{roughness:.9}),[0,0,0],[0,0,0],.36);for(let[v,m]of[[-.1,.08],[.1,.08],[0,-.08]])Ve(u,vr,yn("#2a1408"),[v,m,.32],[0,0,0],.06)});let a=new Ko(new Ba({map:OS("x2","#5fe3ff"),toneMapped:!1}));a.scale.setScalar(1.25),a.visible=!1,this.kinds.x2=a,t.add(a),this.bub=new Bt(new ze(1,28,20),new Le({transparent:!0,depthWrite:!1,uniforms:{c:{value:new bt("#fff")},a:{value:1}},vertexShader:"varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; uniform vec3 c; uniform float a; void main(){ float f=1.-abs(dot(n,v)); vec3 h=normalize(v+vec3(-.4,.7,.3)); float s=smoothstep(.93,.97,dot(n,h)); gl_FragColor=vec4(mix(c*1.15,vec3(1.35),s+pow(f,4.)*.4),a*(.16+pow(f,2.)*.75+s*.8)); }"})),this.bub.visible=!1,this.bub.renderOrder=4,t.add(this.bub),this.bm=new Te,s(this.bm,.27),this.bmm=this.bm.children[0].material,this.bm.visible=!1,t.add(this.bm);let o=(u,v)=>Array.from({length:u},()=>{let m=v();return m.visible=!1,t.add(m),m});this.bans=o(16,()=>{let u=new Te;return Ve(u,e,n,[0,.16,0],[0,0,0],.46),u.rotation.y=Math.random()*6,u}),this.dm=yn("#7a4522",{roughness:.85}),this.dn=yn("#4c2810"),this.drops=o(14,()=>{let u=new Te;Ve(u,vr,this.dm,[0,0,0],[0,0,0],.42);for(let[v,m]of[[-.13,.1],[.13,.1],[0,-.1]])Ve(u,vr,this.dn,[v,m,.37],[0,0,0],.07);return u}),this.warn=o(14,()=>ls("uniform float k; void main(){ float d=length(q); float v=smoothstep(.09,.04,abs(d-.9))+smoothstep(k,k-.05,d)*.55; gl_FragColor=vec4(1.2,.13,.2,min(1.,v)*.9); }",{k:{value:0}}));for(let u of this.warn)u.position.y=.028,u.scale.setScalar(1.2);let l=new Ye(.42,.42,.11,26),c=yn("#ffc21f",{metalness:.3,roughness:.25,emissive:"#c07a00",emissiveIntensity:.5});this.money=o(8,()=>{let u=new Te;Ve(u,l,c,[0,0,0],[Math.PI/2,0,0]);for(let v of[1,-1])Ve(u,this.sg,c,[0,0,v*.03],[0,v>0?0:Math.PI,0],.24);return u});let h=yn("#14152a",{roughness:.4}),p=new Ye(.62,.62,.1,36),f=[.56,.36].map(u=>new sn(u,.05,10,40)),d=new Ye(.15,.15,.16,24);this.loons=o(8,()=>{let u=new Te,v=new Be({color:"#fff"});u.m=v,Ve(u,p,h,[0,0,0],[Math.PI/2,0,0]);for(let m of f)Ve(u,m,v,[0,0,.05]).castShadow=!1;return Ve(u,d,v,[0,0,0],[Math.PI/2,0,0]).castShadow=!1,u})}gims(t){let e=[[-1.15,0],[-.75,.3],[-.42,.8],[-.12,1.22],[.28,1.42],[.66,1.36],[.86,1.12],[.8,.94],[.6,1.02],[.38,.96],[.26,.7],[.32,.36],[.6,.1],[1,0]],n=46,s=[],r=[],a=e.length,o=[0],l=[];for(let b=1;b<a;b++)o.push(o[b-1]+Math.hypot(e[b][0]-e[b-1][0],e[b][1]-e[b-1][1]));for(let b=0;b<=n;b++)e.forEach(([M,E],y)=>{s.push(M,E,(b/n-.5)*2*(13-.1)),l.push(o[y])});for(let b=0;b<n;b++)for(let M=0;M<a-1;M++){let E=b*a+M,y=E+a;r.push(E,y,E+1,y,y+1,E+1)}let c=new ve;c.setAttribute("position",new Yt(s,3)),c.setAttribute("arc",new Yt(l,1)),c.setIndex(r),c.computeVertexNormals(),this.wu={t:{value:0},h:{value:0}},this.wv=new Bt(c,new Le({transparent:!0,side:Ue,uniforms:this.wu,vertexShader:"uniform float t,h; attribute float arc; varying float a; varying vec3 p; varying vec3 n; varying vec3 v; void main(){ a=arc; p=position; float k=h*(.86+.14*sin(position.z*1.3+t*4.)+.06*sin(position.z*3.1-t*6.)); vec3 q=vec3(position.x+sin(position.z*.7+t*2.)*.14,position.y*k,position.z); vec4 w=modelMatrix*vec4(q,1.); v=cameraPosition-w.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float t,h; varying float a; varying vec3 p,n,v; void main(){ vec3 V=normalize(v),N=normalize(n); float y=clamp(p.y/1.42,0.,1.); vec3 c=mix(vec3(.0,.2,.55),vec3(.02,.62,.88),smoothstep(0.,.95,y)); float st=smoothstep(.4,.5,abs(fract(a*1.9-t*1.1+.12*sin(p.z*2.3+t*2.))-.5)); c+=vec3(.1,.28,.3)*st*.6; c+=vec3(.5,.7,.75)*pow(max(0.,dot(reflect(-V,N),normalize(vec3(.3,.8,.5)))),18.); float e=.13*abs(sin(p.z*2.1+t*2.2))+.07*abs(sin(p.z*4.7-t*3.)); float f=smoothstep(2.12-e,2.17-e,a)*(1.-smoothstep(2.98+e*.6,3.04+e*.6,a)); f=max(f,smoothstep(4.62-e,4.67-e,a)); c=mix(c,vec3(1.1,1.15,1.18),f); gl_FragColor=vec4(c,mix(.9,1.,f)*min(1.,h*2.5)); }"})),this.wv.visible=!1,this.wv.renderOrder=3,t.add(this.wv),this.wa={k:{value:0},t:{value:0}},this.wet=ls("uniform float k,t; void main(){ float a=smoothstep(1.,.2,abs(q.x)); float s=step(.5,fract(q.y*13.+0.))*0.; float ar=smoothstep(.12,.06,abs(fract(q.x*2.5-t*1.6+abs(fract(q.y*6.)-.5)*.8)-.5)); gl_FragColor=vec4(.75,.95,1.15,(ar*.75+.25+s)*a*k); }",this.wa),this.wet.scale.set(1.5,13,1),this.wet.position.y=.03,this.wet.visible=!1,t.add(this.wet);let h=new ze(1,28,14,0,Math.PI*2,0,Math.PI*.5),p=yn("#1d1a3f",{roughness:.3}),f=yn("#2f2a5c",{roughness:.7}),d=new Be({color:new bt("#ff3fae").multiplyScalar(1.7)}),u=new Be({color:new bt("#c6ff1a").multiplyScalar(1.5)});this.shr=Array.from({length:4},()=>{let b=new Te,M=new Te;Ve(b,new Ye(.3,.4,.34,18),f,[0,.17,0]),Ve(M,h,p,[0,0,0],[0,0,0],[.95,.52,.95]),Ve(M,new Ye(.95,.5,.1,28),u,[0,-.05,0]);for(let[E,y,x]of[[0,0,.2],[.2,.95,.15],[1.5,.9,.17],[2.8,.95,.14],[4,.9,.17],[5.2,.95,.15]])Ve(M,vr,d,[Math.cos(E)*Math.sin(y)*.95,Math.cos(y)*.52,Math.sin(E)*Math.sin(y)*.95],[0,0,0],[x,x*.42,x]).rotation.set(Math.sin(E)*y*.7,0,-Math.cos(E)*y*.7);return M.position.y=.34,b.add(M),b.c=M,b.visible=!1,t.add(b),b});let v=new Br(1,4),m=v.attributes.position;for(let b=0;b<m.count;b++){let M=m.getX(b),E=m.getY(b),y=m.getZ(b),x=1+.05*Math.sin(M*5+E*3)+.045*Math.sin(y*6-M*4)+.03*Math.sin(E*11);m.setXYZ(b,M*x,E*x,y*x)}v.computeVertexNormals();let g=yn("#f4f9ff",{roughness:.95,emissive:"#7fb4ff",emissiveIntensity:.16}),_=yn("#b98a5a");this.snow=Array.from({length:5},()=>{let b=new Te,M=new Te;Ve(M,v,g,[0,0,0],[0,0,0],.85);for(let[y,x,S]of[[.3,.75,.3],[-.5,-.5,.5],[.1,-.3,-.8],[.7,.1,-.4],[-.75,.3,-.2]])Ve(M,vr,_,[y,x,S],[0,0,0],.09);b.add(M),b.b=M;let E=ls("uniform float k,t; void main(){ float e=smoothstep(1.,.86,abs(q.y)); float ar=smoothstep(.2,.1,abs(fract(q.x*5.-t*2.4-abs(q.y)*.55)-.5)); float b=smoothstep(.06,.0,abs(abs(q.y)-.93)); gl_FragColor=vec4(1.2,.16,.24,(ar*e*.6+b*.8)*k); }",{k:{value:0},t:{value:0}});return E.position.y=.027,E.scale.set(6.6,.8,1),b.l=E,t.add(E),b.visible=E.visible=!1,t.add(b),b}),this.pors=["#19e0ff","#ff2f9a"].map(b=>{let M=new Te,E=new Be({color:new bt(b).multiplyScalar(1.9)});Ve(M,new sn(.86,.075,12,48),E).castShadow=!1,Ve(M,new sn(.98,.045,8,40),yn("#1b1d38",{roughness:.4}));let y={t:{value:0},k:{value:0},c:{value:new bt(b)}},x=ls("uniform float t,k; uniform vec3 c; void main(){ float d=length(q),n=atan(q.y,q.x); if(d>1.) discard; float s=.5+.5*sin(n*3.+d*9.-t*7.); vec3 v=mix(vec3(.02,.01,.06),c*1.3,s*smoothstep(.05,1.,d)+k); v+=vec3(1.)*smoothstep(.2,.0,d)*(.35+k); gl_FragColor=vec4(v,.82); }",y,{side:Ue});return x.rotation.x=0,x.scale.setScalar(.85),M.add(x),M.u=y,M.m=E,M.c0=E.color.clone(),M.visible=!1,t.add(M),M}),this.pins=[0,1].map(b=>{let M=new Te,E=["#ff2f7e","#1fb6ff"][b],y=yn(E,{roughness:.3,emissive:E,emissiveIntensity:.35}),x=yn("#fff4c4",{emissive:"#ffd21f",emissiveIntensity:1.4});Ve(M,new Ye(.58,.58,.34,36),yn("#ffffff",{roughness:.3}),[0,0,0],[Math.PI/2,0,0]),Ve(M,new Ye(.47,.47,.42,36),y,[0,0,0],[Math.PI/2,0,0]);for(let S of[1,-1])Ve(M,this.sg,x,[0,0,S*.2],[0,S>0?0:Math.PI,0],.24);for(let S=0;S<10;S++){let R=S/10*Math.PI*2;Ve(M,vr,x,[Math.cos(R)*.53,Math.sin(R)*.53,.17],[0,0,0],.055).castShadow=!1}return M.m=y,M.bl=x,M.visible=!1,t.add(M),M})}drawGim(t,e){let n=t.wave,s=n?Math.min(1,(6.6+.6-Math.abs(n.x))/1.3):0,r=n&&n.t>1.1;if(this.wv.visible=!!r,this.wet.visible=!!n,n&&(this.wv.position.set(n.x,0,0),this.wv.scale.set(n.d*1.15,1.25,1),this.wu.t.value=this.wa.t.value=this.t,this.wu.h.value=Math.max(.02,s),this.wet.scale.x=1.5*n.d,this.wet.position.x=r?n.x+n.d*1.7:-n.d*(6.6-1.3),this.wa.k.value=r?s*.8:Math.min(1,n.t*2)*(.65+Math.sin(this.t*14)*.3),r&&e>0))for(let o=0;o<3;o++)Math.random()<e*60&&this.dust.add([n.x+n.d*.5+ge(.2),1.2*s,ge(13)],[n.d*(3+Math.random()*3),1+Math.random()*2,ge(.6)],.5,.24,[1.1,1.15,1.2],[.8,1,1.1],{g:8,drag:1});this.shr.forEach((o,l)=>{let c=t.gz[l],h=c&&c.k==="seta";if(o.visible=!!h,!h)return;o.position.set(c.x,0,c.z);let p=c.s<1?Math.exp(-c.s*5)*Math.cos(c.s*24)*.55:0;o.c.scale.set(1+p*.4,1-p,1+p*.4),o.c.position.y=.34-p*.16});let a=0;for(let o of t.haz)if(o.k==="bola"&&a<5){let l=this.snow[a++],c=o.w>0;l.visible=!c,l.l.visible=!0,l.l.material.uniforms.k.value=c?.5+Math.sin(this.t*16)*.3:Math.max(0,.55-Math.abs(o.x)*.02),l.l.material.uniforms.t.value=this.t,l.l.scale.x=6.6*Math.sign(o.v),l.l.position.z=o.z,l.position.set(o.x,.82,o.z),l.b.rotation.z=-o.x/.85,!c&&e>0&&Math.random()<e*40&&this.puff([o.x-Math.sign(o.v)*.5,.05,o.z+ge(.4)],1,{v:1,s:.4,a:.8})}for(;a<5;a++)this.snow[a].visible=this.snow[a].l.visible=!1;this.pors.forEach((o,l)=>{let c=t.gz[l],h=c&&c.k==="por";if(o.visible=!!h,!h)return;let p=c.s<1?Math.exp(-c.s*5):0;o.position.set(c.x,c.y,0),o.scale.setScalar(1+p*.35*Math.cos(c.s*20)),o.rotation.y=Math.sin(this.t*.9+l*2)*.25,o.u.t.value=this.t*(l?-1:1),o.u.k.value=p,o.m.color.copy(o.c0).multiplyScalar(1+p*1.5)}),this.pins.forEach((o,l)=>{let c=t.gz[l],h=c&&c.k==="pin";if(o.visible=!!h,!h)return;let p=c.s<1?Math.exp(-c.s*6):0;o.position.set(c.x,c.y,0),o.scale.setScalar(1+p*.5*Math.cos(c.s*22)),o.rotation.y=Math.sin(this.t*1.4+l*2)*.35,o.m.emissiveIntensity=.35+p*2.2,o.bl.emissiveIntensity=1+Math.max(0,Math.sin(this.t*8+l*2))*.8+p*3})}drawToys(t,e,n){let s=t.star,r=s?s.k||"star":this.lk;s&&(this.lk=r);let a=this.star;for(let h in this.kinds){let p=this.kinds[h];p.visible=h===r&&a.k>.03,p.visible&&(p.position.copy(a.position),p.rotation.y=h==="big"||h==="small"||h==="coco"?Math.sin(this.t*2.4)*.7:this.t*2,p.scale.setScalar((h==="x2"?1.2:1)*a.k*(s&&s.t<2.2?.85+Math.sin(this.t*22)*.15:1)))}r&&r!=="star"&&(a.visible=this.sr.visible=!1);let o=r&&r!=="star"&&a.k>.03;this.bub.visible=!!o,o&&(this.bub.position.copy(a.position),this.bub.scale.setScalar(.8*a.k),this.bub.material.uniforms.c.value.set(zu[r]),s&&Math.random()<e*9&&this.glow.add([s.x+ge(.6),s.y+ge(.6),ge(.3)],[0,.6,0],.5,.22,xr,mn(zu[r],1.5)));let l=0,c=0;for(let h of t.haz)if(h.k==="ban"){if(l<16){let p=this.bans[l++];p.visible=!0,p.position.set(h.x,0,h.z),p.scale.setScalar(Math.min(1,(30-h.t)*6))}}else if(h.k==="coco"&&c<14){let p=this.drops[c],f=this.warn[c++],d=Math.max(0,h.t/h.t0);p.visible=f.visible=!0,p.position.set(h.x,.3+d*d*15,h.z),p.rotation.x=d*9,p.rotation.z=d*5,f.position.x=h.x,f.position.z=h.z,f.material.uniforms.k.value=.86*(1-d)}for(;l<16;l++)this.bans[l].visible=!1;for(;c<14;c++)this.drops[c].visible=this.warn[c].visible=!1;if(this.dp!==n){this.dp=n;let h=Ng[n]||Ng.playa;this.dm.color.set(h[0]),this.dn.color.set(h[1])}this.money.forEach((h,p)=>{let f=t.coins[p];if(h.visible=!!f,f){let d=Math.min(1,f.t*4);h.position.set(f.x,.62+Math.sin(this.t*3+p)*.08,f.z),h.rotation.y=this.t*3+p,h.scale.setScalar(d)}}),this.loons.forEach((h,p)=>{let f=t.tgts[p];h.visible=!!f,f&&(h.position.set(f.x,f.y+Math.sin(this.t*2+f.s)*.08,f.z),h.rotation.z=Math.sin(this.t*1.6+f.s)*.1,h.scale.setScalar(Math.min(1,f.t*4)*1.12),h.m.color.set(LS[f.c]).multiplyScalar(1.6))}),t.mut==="moon"&&Math.random()<e*14&&this.glow.add([ge(6.6),.1,ge(13)],[0,1.6,0],2.4,.2,xr,mn("#9fd8ff",1.2))}drawBomb(t,e,n){let s=e.fuse>0&&!t.out;if(this.bm.visible=s,!s)return;this.ball.visible=!1;let r=e.fuse/7,a=Math.max(0,Math.sin(this.t*(8+(1-Math.min(1,r))*34)));this.bm.position.copy(this.ball.position),this.bm.rotation.z-=t.v[0]*n*.5,this.bm.rotation.x+=t.v[2]*n*.5,this.bm.scale.setScalar(1.5+a*.35),Math.random()<n*40&&this.glow.add([t.p[0],t.p[1],t.p[2]],[0,0,0],.12,2.2,mn("#ff5a2a",.5+a*.6),mn("#ff2a1a",.3)),this.bmm.emissive.set("#ff1a1a"),this.bmm.emissiveIntensity=a*(1.2-Math.min(1,r)*.6),Math.random()<n*70&&this.glow.add([t.p[0]+ge(.08),t.p[1]+.5,t.p[2]],[ge(1.5),1.5,ge(1.5)],.28,.3,mn("#ffffff",1.6),mn("#ff9d1f",1.7),{g:5})}boom(t){this.shock.fire(t,"#ff6a1f",!1);for(let e=0;e<46;e++){let n=Math.random()*6.28,s=ge(1.2),r=5+Math.random()*9;this.glow.add(t,[Math.cos(n)*Math.cos(s)*r,Math.abs(Math.sin(s))*r,Math.sin(n)*Math.cos(s)*r],.4+Math.random()*.5,.9,mn("#ffe14d",1.8),mn("#ff3a00",1.4),{drag:3,grow:-.4})}this.puff(t,26,{v:7,up:5,s:1,a:.8,c:[.35,.33,.42]})}pop(t,e){for(let n=0;n<16;n++){let s=Math.random()*6.28,r=ge(1.5),a=3+Math.random()*4;this.dust.add(t,[Math.cos(s)*Math.cos(r)*a,Math.sin(r)*a,Math.sin(s)*Math.cos(r)*a],.35+Math.random()*.3,.3,mn(e,1.1),mn(e),{drag:3,g:7})}}noToys(){this.bub.visible=this.bm.visible=this.wv.visible=this.wet.visible=!1;for(let t of[...this.shr,...this.snow,...this.snow.map(e=>e.l),...this.pins,...this.pors,...Object.values(this.kinds),...this.bans,...this.drops,...this.warn,...this.money,...this.loons])t.visible=!1}hide(){this.noToys();for(let t of this.p)t.spot.visible=t.aim.visible=t.arrow.visible=!1;this.ball.visible=this.bs.visible=this.spot.visible=this.land.visible=this.aim.visible=this.arrow.visible=this.ice.visible=this.cup.visible=this.star.visible=this.sr.visible=!1,this.trail.clear(),this.trail.m.visible=!1;for(let t of this.inks)t.m.visible=!1}puff(t,e,n={}){for(let s=0;s<e;s++){let r=Math.random()*6.28,a=(n.v||2)*(.4+Math.random()*.8);this.dust.add([t[0]+Math.cos(r)*.1,t[1]+.08,t[2]+Math.sin(r)*.1],[Math.cos(r)*a,.5+Math.random()*(n.up||1),Math.sin(r)*a],.3+Math.random()*.3,n.s||.4,n.c||[1,1,1],n.c||[1,1,1],{drag:4,grow:1.3,a:n.a||.55})}}stars(t,e,n,s=6){let r=mn(n,1.5);for(let a=0;a<e;a++){let o=Math.random()*6.28,l=ge(1.2),c=s*(.3+Math.random());this.glow.add(t,[Math.cos(o)*Math.cos(l)*c,Math.sin(l)*c+1.5,Math.sin(o)*Math.cos(l)*c],.25+Math.random()*.35,.28,xr,r,{drag:3,g:6}),this.dust.add(t,[Math.cos(o)*c*.8,Math.sin(l)*c*.8+2,Math.sin(o)*c*.8],.3+Math.random()*.3,.2,r,r,{drag:3,g:8})}}tongue(t,e){this.tt=.22,this.ta=t,this.tb=e}drawBall(t,e,n={}){let s=this.ball,r=t.hid&&!n.over,a=t.big?2.7:n.fat?2.3:1,o=Math.hypot(...t.v);this.k=this.k===void 0?1:this.k+(a-this.k)*Math.min(1,e*14),s.visible=!t.out||t.p[1]>-.9,s.position.set(t.p[0],t.p[1]+(this.k-1)*.19,t.p[2]);let l=Math.min(.28,o*.011);s.scale.setScalar(this.k*1.12),s.rotation.x+=t.v[2]*e*2.2,s.rotation.z-=t.v[0]*e*2.2,s.material.opacity+=((r?n.mine?.34:.07:1)-s.material.opacity)*Math.min(1,e*12),s.castShadow=!r;let c=(.62+Math.min(1.1,t.p[1]*.13))*this.k;this.bs.visible=!t.out&&!r,this.bs.position.set(t.p[0],.03,t.p[2]),this.bs.scale.setScalar(c),this.trail.m.visible=!r;let h=n.cam,p=[h.x-t.p[0],h.y-t.p[1],h.z-t.p[2]],f=t.v,d=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]],u=Math.hypot(...d)||1,v=t.pow==="gorila"||t.pow==="rana"||t.pow==="fuego",m=!v&&(n.heat||0)>.45,g=!v&&n.trail&&ku[n.trail]?ku[n.trail](this.t):"";e>0&&this.trail.tick(s.position.toArray(),d.map(_=>_/u),o>5&&!t.held&&!t.out,(.1+Math.min(.1,o*.004))*this.k),this.trail.m.material.uniforms.c.value.set(v?oo[t.pow]:g||(m?n.heat>.9?"#ff3a1f":"#ff9d1f":t.team>=0?cn[t.team]:"#ffffff")),g&&e>0&&o>5&&!r&&Math.random()<e*60&&this.glow.add([t.p[0]+ge(.1),t.p[1]+ge(.1),t.p[2]+ge(.1)],[ge(.6),ge(.6),ge(.6)],.45,.3,xr,mn(g,1.6),{grow:-.5}),e>0&&(t.pow==="gorila"||t.pow==="fuego"||m)&&Math.random()<e*(m?45*n.heat:90)&&this.glow.add([t.p[0]+ge(.12),t.p[1]+ge(.12),t.p[2]+ge(.12)],[ge(),1.5,ge()],.4,.7,mn("#ffd21f",1.8),mn("#ff3a00",1.2),{grow:-.6}),e>0&&r&&n.mine&&Math.random()<e*24&&this.glow.add([t.p[0]+ge(.2),t.p[1]+ge(.2),t.p[2]+ge(.2)],[0,.5,0],.5,.16,xr,mn("#19e0a0",1.5))}drawStar(t,e){let n=this.star;n.k+=((t?1:0)-n.k)*Math.min(1,e*9),n.visible=this.sr.visible=n.k>.03,t&&n.position.set(t.x,t.y+Math.sin(this.t*3)*.09,t.z),n.rotation.y=this.t*2.6;let s=t&&t.t<2.2?.8+Math.sin(this.t*22)*.2:1;n.scale.setScalar(.44*n.k*s),this.sr.position.copy(n.position),this.sr.scale.setScalar(1.25*n.k),this.sr.material.uniforms.t.value=this.t,t&&Math.random()<e*12&&this.glow.add([t.x+ge(.5),t.y+ge(.5),ge(.2)],[0,.5,0],.5,.22,xr,mn("#ffd21f",1.6))}field(t,e,n,s){let r=0;for(let l of t)if(l.type==="ink"&&r<6){let c=this.inks[r++];c.m.visible=!0,c.m.position.x=l.x,c.m.position.z=l.z,c.m.scale.setScalar(l.r*1.35),c.u.a.value=Math.min(1,(5.5-l.t)*5,l.t*1.6),c.u.t.value=this.t}for(;r<6;r++)this.inks[r].m.visible=!1;let a=s==="ice"?{team:2,t:2.5}:t.find(l=>l.type==="ice");this.ice.visible=!!a,a&&(this.ice.position.z=a.team===2?0:Cn(a.team)*13/2,this.ice.scale.y=a.team===2?13:13/2,this.iu.a.value=a.team===2?1:Math.min(1,(4.5-a.t)*2.2,a.t*1.5),this.iu.t.value=this.t,Math.random()<n*26&&this.glow.add([ge(6.6),.1,this.ice.position.z+ge(13/2)],[0,.6,0],.8,.22,xr,mn("#7fe3ff",1.3)));let o=t.find(l=>l.type==="wind");if(o){let l=Cn(o.team);for(let c=0;c<3;c++)Math.random()<n*60&&this.dust.add([ge(6.6),.2+Math.random()*2.6,l*(Math.random()*6-1)],[ge(1.5),ge(.5),l*(17+Math.random()*8)],.5,.5,[1.1,1.15,1.2],[1,1,1],{a:.5,grow:.8});Math.random()<n*14&&this.dust.add([ge(6.6),.3+Math.random()*2,0],[ge(3),1,l*16],.8,.28,mn("#4fc45a"),mn("#2f9e44"))}for(let l of e)if(l.fast>0&&Math.random()<n*50&&this.glow.add([l.x+ge(.3),.2+Math.random()*1.5,l.z+ge(.3)],[-l.vx*.2,.6,-l.vz*.2],.35,.42,mn("#ffffff",1.5),mn("#ffc800",1.7)),l.sup&&Math.random()<n*34){let c=Math.random()*6.28;this.glow.add([l.x+Math.cos(c)*.65,.1,l.z+Math.sin(c)*.65],[0,2.6,0],.6,.32,xr,mn(oo[l.kind],1.7))}}tick(t){this.t+=t;for(let n of this.p)n.u.t.value=n.au.t.value=this.t;this.glow.tick(t),this.dust.tick(t),this.conf.tick(t),this.shock.tick(t),this.tt=Math.max(0,this.tt-t);let e=this.tt>0;if(this.tong.visible=this.tip.visible=e,e){let n=Math.min(1,this.tt/.16),s=new U(...this.ta),r=new U(...this.tb).lerp(s,1-n),a=r.clone().sub(s),o=a.length()||.01;this.tong.position.copy(s).addScaledVector(a,.5),this.tong.scale.set(1,o,1),this.tong.quaternion.setFromUnitVectors(new U(0,1,0),a.divideScalar(o)),this.tip.position.copy(r)}}};var yr=[{place:"azotea",prize:"toro",lv:[{t:"points",to:3,sk:.02,foes:["rana","gorila"],items:["big","ban","star"]},{t:"target",to:6,time:70,sk:.2,foes:["toro","gorila"]},{t:"points",to:4,sk:.1,foes:["lobo","rana"],items:["big","small","star","ban"]},{t:"points",to:4,sk:.14,foes:["gorila","camaleon"],mut:"bomb"},{t:"points",to:3,sk:.18,foes:["pulpo","rana"],mut:"giant",items:["star"]},{t:"boss",hp:5,sk:.2,foes:["toro"]}]},{place:"playa",prize:"pulpo",lv:[{t:"points",to:4,sk:.2,foes:["camaleon","gorila"],mut:"coco",items:["star","big"]},{t:"coins",to:12,time:45,sk:.24,foes:["rana","lobo"]},{t:"points",to:4,sk:.22,foes:["zorro","toro"],mut:"mini",items:["star","small","x2"]},{t:"rally",to:12,sk:.34,foes:["pulpo","elefante"]},{t:"points",to:4,sk:.26,foes:["gorila","lobo"],mut:"fat",items:["star","ban"]},{t:"boss",hp:5,sk:.28,foes:["pulpo"]}]},{place:"selva",prize:"camaleon",lv:[{t:"coins",to:15,time:45,sk:.3,foes:["toro","pulpo"]},{t:"points",to:4,sk:.24,foes:["zorro","rana"],mut:"turbo",items:["star","x2"]},{t:"rally",to:15,sk:.42,foes:["gorila","lobo"]},{t:"points",to:4,sk:.28,foes:["elefante","toro"],mut:"giant",items:["star","coco"]},{t:"points",to:4,sk:.3,foes:["rana","pulpo"],mut:"ban"},{t:"boss",hp:5,sk:.34,foes:["camaleon"]}]},{place:"nieve",prize:"lobo",lv:[{t:"points",to:4,sk:.34,foes:["zorro","toro"],mut:"ice",items:["star","big"]},{t:"target",to:8,time:70,sk:.45,foes:["rana","gorila"],move:1},{t:"points",to:4,sk:.4,foes:["camaleon","pulpo"],mut:"mini",items:["star","big","x2"]},{t:"points",to:4,sk:.42,foes:["gorila","elefante"],mut:"fat",items:["star","bomb","ban"]},{t:"points",to:4,sk:.44,foes:["zorro","rana"],mut:"bomb",items:["star","small"]},{t:"boss",hp:6,sk:.5,foes:["lobo"]}]},{place:"feria",prize:"elefante",lv:[{t:"points",to:4,sk:.48,foes:["rana","camaleon"],mut:"moon",items:["star","x2"]},{t:"coins",to:22,time:55,sk:.5,foes:["gorila","pulpo"],mut:"coco"},{t:"rally",to:24,sk:.6,foes:["zorro","lobo"]},{t:"points",to:6,sk:.56,foes:["zorro","gorila"],wheel:1,items:1},{t:"points",to:4,sk:.5,foes:["rana","toro"],solo:1,items:["star","big","small","coco"]},{t:"boss",hp:7,sk:.64,foes:["elefante"]}]}],Ds=6,lo=yr.length*Ds,vp=i=>({...yr[Math.floor(i/Ds)].lv[i%Ds],world:Math.floor(i/Ds),n:i%Ds,i,place:yr[Math.floor(i/Ds)].place});function Fg(i,t,e,n){let s=[t,...i.solo?[]:[e]],r=i.foes.map(a=>{let o=i.t!=="boss"&&s.includes(a)&&n.find(l=>!s.includes(l)&&!i.foes.includes(l))||a;return s.push(o),o});return{cast:[t,...i.solo?[]:[e],...r],home:i.solo?1:2,rule:{type:i.t,to:i.to,time:i.time,hp:i.hp,wheel:i.wheel,move:i.move},mut:i.mut||"",items:i.items||[],gim:i.t==="boss"||i.i<2?"":Fl[i.place]||""}}var Og=(i,t)=>({cast:i,rule:{type:"points",to:7,wheel:1},items:1,gim:Fl[t]||""}),Bg=(i,t,e=Math.random)=>({cast:i,rule:{type:"points",to:5},mut:e()<.45?ar[Math.floor(e()*ar.length)]:"",items:["star","star","x2","big","bomb"],gim:Fl[t]||""});var ai=[{id:"barrio",at:0,coins:0},{id:"bronce",at:100,coins:60,trail:"acido"},{id:"plata",at:250,coins:100,trail:"hielo"},{id:"oro",at:450,coins:150,trail:"lava"},{id:"platino",at:700,coins:200,trail:"glitch"},{id:"diamante",at:1e3,coins:300,trail:"arcoiris"},{id:"leyenda",at:1400,coins:500,trail:"vacio"}],Ns=i=>{let t=0;return ai.forEach((e,n)=>{i>=e.at&&(t=n)}),t},zg=i=>Math.min(.98,.08+.86*Math.min(1,i/1400)**.8+Math.max(0,i-1400)/2e4);function yp(i,t,{mine:e=0,theirs:n=0,run:s=0}={}){let r=Ns(i),a=t?24+Math.min(8,Math.max(0,e-n)*2)+Math.min(10,Math.max(0,s-1)*3):-(6+r*3),o=Math.max(ai[r].at,i+a);return{cup:o,d:o-i,up:Ns(o)>r?Ns(o):0}}var co=[0,60,150,270,420,600,810,1050,1320,1620],kg=i=>{let t=1;return co.forEach((e,n)=>{i>=e&&(t=n+1)}),t};var _p=i=>[3,6,10].find(t=>t>i)||0,Hg=(i,t={})=>Math.min(95,12+(i?22:0)+(t.hits|0)+(t.winners|0)*4+(t.perfect|0)+(t.smash|0)*2);var Gg={panda:"toro",pinguino:"lobo"},kS={fiesta:"gorro",flor:"banda",chef:"cascos",mago:"aureola"},HS={coco:"carbono",sandia:"calavera"};function Vg(i){if(!i||typeof i!="object"||Array.isArray(i))return{};if(i.v>=2)return i;let t=Array.isArray(i.st)?i.st:[],e=s=>kS[s]||s,n={...i,v:2,who:Gg[i.who]||i.who,mate:Gg[i.mate]||i.mate,st:t.some(s=>s>0)?[0,0,0,0,0,0,...t]:[],open:i.open>0?(i.open|0)+1:0,hats:Array.isArray(i.hats)?[...new Set(i.hats.map(e))]:[],hat:e(i.hat),pala:HS[i.pala]||i.pala,place:"azotea"};for(let s of Object.keys(n))n[s]===void 0&&delete n[s];return n}var Yl=[{id:"gorra",cost:40},{id:"gorro",cost:60},{id:"banda",cost:90},{id:"cascos",cost:130},{id:"gafas",cost:180},{id:"vikingo",cost:240},{id:"aureola",cost:320},{id:"corona",cost:450}],Wg={},Xg={},ni=(i,t={})=>Xg[i+JSON.stringify(t)]||(Xg[i+JSON.stringify(t)]=new He({color:i,roughness:.55,...t})),ei=(i,t)=>Wg[i]||(Wg[i]=t()),nn=(i,t,e,n=[0,0,0],s=[0,0,0],r=1)=>{let a=new Bt(t,e);return a.position.set(...n),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=!0,i.add(a),a},Mp=()=>ni("#ffc21f",{metalness:.3,roughness:.25,emissive:"#b86a00",emissiveIntensity:.35}),$l=()=>ei("b",()=>new ze(1,18,14)),qg={gorra(i){let t=ni("#16172a"),e=ni("#c6ff1a");nn(i,ei("dome",()=>new ze(1.04,26,14,0,6.2832,0,1.5708)),t,[0,-.05,0],[0,0,0],[1,.84,1]),nn(i,ei("visor",()=>new Ye(1,1,.09,26,1,!1,-1.2,2.4)),e,[0,-.04,-.45],[.12,Math.PI,0],[.94,1,1.05]),nn(i,$l(),e,[0,.82,0],[0,0,0],[.13,.07,.13]),nn(i,ei("strap",()=>new sn(.5,.06,8,20,Math.PI)),e,[0,.02,.93],[-.1,0,0],[1,.8,1])},gorro(i){let t=ni("#ff2f6d",{roughness:.95});nn(i,ei("dome",()=>new ze(1.04,26,14,0,6.2832,0,1.5708)),t,[0,.1,-.05],[-.18,0,0],[1,1.06,1.02]),nn(i,ei("fold",()=>new sn(1,.2,12,36)),t,[0,.08,0],[Math.PI/2,0,0],[1,1,1.35]),nn(i,ei("tag",()=>new fi(.42,.26,.06)),ni("#14152a"),[0,.1,1.2])},banda(i){let t=ni("#e8203a",{roughness:.8});nn(i,ei("band",()=>new Ye(1.05,1.05,.34,36,1,!0)),ni("#e8203a",{roughness:.8,side:Ue}),[0,-.02,0],[.06,0,0]);for(let e of[1,-1])nn(i,ei("knot",()=>new Dn(.2,1.15,5)),t,[e*.22,-.42,-1.22],[.45,0,e*.32],[1,1,.35]);nn(i,$l(),t,[0,0,-1.08],[0,0,0],[.22,.2,.16]);for(let e of[-.5,0,.5])nn(i,$l(),ni("#ffffff"),[e*.9,0-Math.abs(e)*.02,Math.sqrt(1.1-e*e*.81)],[0,0,0],[.07,.1,.03])},aureola(i){nn(i,ei("halo",()=>new sn(.95,.085,12,44)),new Be({color:new bt("#ffe45a").multiplyScalar(1.7)}),[0,1.15,-.1],[Math.PI/2-.22,0,0]).castShadow=!1},vikingo(i){nn(i,ei("dome",()=>new ze(1.04,26,14,0,6.2832,0,1.5708)),ni("#9aa6bd",{metalness:.35,roughness:.35}),[0,-.06,0],[0,0,0],[1,.95,1]),nn(i,ei("rim",()=>new sn(1.02,.13,10,32)),Mp(),[0,-.02,0],[Math.PI/2,0,0]),nn(i,ei("crest",()=>new sn(1.02,.1,8,24,Math.PI)),Mp(),[0,-.06,0],[0,Math.PI/2,0]);for(let t of[1,-1])nn(i,ei("horn"+t,()=>{let n=new wi([[.9,.2,0],[1.45,.3,0],[1.7,.85,0],[1.55,1.35,0]].map(a=>new U(a[0]*t,a[1],a[2]))),s=new Vi(n,14,.26,10),r=s.attributes.position;for(let a=0;a<=14;a++){let o=n.getPointAt(a/14),l=1-a/14*.93;for(let c=0;c<=10;c++){let h=a*11+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),s}),ni("#fff3d6"))},corona(i){nn(i,ei("crown",()=>{let t=new Ye(.98,.86,.85,40,6,!0),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getY(n),r=Math.atan2(e.getZ(n),e.getX(n));s>-.1&&e.setY(n,s+(s+.1)*(Math.abs((r/6.283*5+5)%1-.5)*2.6-.75))}return t.computeVertexNormals(),t}),ni("#ffc21f",{metalness:.3,roughness:.25,emissive:"#b86a00",emissiveIntensity:.35,side:Ue}),[0,.35,0]);for(let t=0;t<5;t++){let e=(t+.5)/5*6.283,n=t/5*6.283;nn(i,$l(),ni(["#ff3b7d","#22a7ff","#23c98a"][t%3],{roughness:.15}),[Math.cos(e)*.95,.16,Math.sin(e)*.95],[0,0,0],.15),nn(i,$l(),Mp(),[Math.cos(n)*1.04,1.2,Math.sin(n)*1.04],[0,0,0],.14)}}},GS={gorila:[1.735,0,.152,-.04,1.6,.185,.24],rana:[1.655,-.035,.118,-.12,1.575,.195,.11],zorro:[1.7,-.015,.147,-.1,1.62,.162,.15],elefante:[1.855,.02,.172,-.04,1.76,.215,.2],pulpo:[1.765,-.055,.158,-.12,1.63,.185,.24],lobo:[1.72,-.01,.155,-.1,1.64,.174,.165],camaleon:[1.69,-.01,.128,-.12,1.6,.152,.16],toro:[1.765,.02,.142,-.04,1.67,.165,.17]};function $g(i,t){if(!Yl.find(d=>d.id===t))return null;let n=new Te,s=i.C.bones[i.C.map.head].pos,r=i.kind,[a,o,l,c,h,p,f]=GS[r];return n.userData.hat=1,t==="gafas"?Yg(n,i,s):t==="cascos"?(Zg(n,p,f),n.position.set(0,h-s[1],o-.01-s[2])):(qg[t](n),n.scale.setScalar(l*(t==="corona"?.92:1.1)),n.position.set(0,a-s[1],o-s[2]),n.rotation.x=c,t==="corona"&&(n.rotation.z=-.16)),i.B.head.add(n),n}var VS=(i,t)=>(i.root.updateMatrixWorld(!0),Math.max(...i.face.eyes.map(e=>new ti().setFromObject(e.parent).max.z))-t[2]);function Yg(i,t,e){let n=t?t.C.extra.find(_=>_.t==="eyes"):{x:.5,y:.5,r:.42,z:0},s=n.x+n.r*1.42,r=t?VS(t,e)+n.r*.1+(n.x+n.r*.62)**2/s*.36:.4,a=t?n.y-e[1]:.5,o=n.r*1.75,l=24,c=[],h=[],p=[],f=new bt("#ff2f9a"),d=new bt("#ffb01f"),u=new bt("#19e0ff"),v=new bt;for(let _=0;_<=l;_++){let b=_/l*2-1,M=b*s,E=r-b*b*s*.36;for(let y=0;y<2;y++){let x=y?1:-1,S=x<0?1-Math.max(0,1-Math.abs(b)*2.6)*.55-Math.abs(b)**3*.35:1-Math.abs(b)**4*.25;c.push(M,a+x*o*.5*S+n.r*.1,E+(y?0:-n.r*.12)),v.copy(y?u:f).lerp(d,.35+.35*Math.sin(b*4)),h.push(v.r,v.g,v.b)}if(_<l){let y=_*2;p.push(y,y+2,y+1,y+1,y+2,y+3)}}let m=new ve;m.setAttribute("position",new Yt(c,3)),m.setAttribute("color",new Yt(h,3)),m.setIndex(p),m.computeVertexNormals(),nn(i,m,new He({vertexColors:!0,side:Ue,roughness:.08,metalness:.35,emissive:"#3a0a4a",emissiveIntensity:.6}));let g=[];for(let _=0;_<=l;_++)g.push(new U(c[_*6+3],c[_*6+4],c[_*6+5]));nn(i,new Vi(new wi(g),30,n.r*.16,6),ni("#101122",{roughness:.3}));for(let _ of[1,-1])nn(i,new fi(n.r*.16,n.r*.3,s*.8),ni("#101122",{roughness:.3}),[_*s,a+o*.32,r-s*.36-s*.38])}function Zg(i,t,e){let n=ni("#14152a",{roughness:.35}),s=new Be({color:new bt("#c6ff1a").multiplyScalar(1.5)}),r=t*.13;nn(i,new sn(1,r/t,10,40,Math.PI),n,[0,0,0],[0,0,0],[t*1.06,e*1.12,t]);for(let a of[1,-1])nn(i,new Ye(t*.42,t*.46,t*.3,24),n,[a*t*1.08,-t*.06,0],[0,0,Math.PI/2]),nn(i,new sn(t*.3,t*.05,8,24),s,[a*t*1.25,-t*.06,0],[0,Math.PI/2,0]).castShadow=!1}function Jg(i){let t=new Te;return i==="gafas"?Yg(t):i==="cascos"?Zg(t,.8,.95):qg[i](t),t}var _r=i=>document.getElementById(i),xn={},oi={x:0,y:0},ho={},bp={hit:["KeyJ","Space","Mouse","KeyZ","Enter"],lob:["KeyK","Mouse2","KeyX"],power:["KeyL","ShiftLeft","ShiftRight","KeyC"]},Kg={},WS=[{mv:["KeyA","KeyD","KeyW","KeyS"],hit:["KeyF","Space"],lob:["KeyG"],power:["KeyH","KeyR"]},{mv:["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"],hit:["KeyJ","Comma","Numpad1","Enter"],lob:["KeyK","Period","Numpad2"],power:["KeyL","Slash","Numpad3","ShiftRight"]}],Zl=()=>[...navigator.getGamepads&&navigator.getGamepads()||[]].filter(i=>i&&i.connected&&i.buttons.length>9),Zr=()=>{for(let i in xn)xn[i]=!1;for(let i in ho)ho[i]=!1;oi.x=oi.y=0,_r("base").classList.remove("on");for(let i of document.querySelectorAll("#btns .on"))i.classList.remove("on")};function jg(i,t){addEventListener("keydown",c=>{if(c.code==="Escape"||c.code==="KeyP"){!c.repeat&&t.esc()&&c.preventDefault();return}if(t.live()&&/^(Arrow|Space|Key[WASDFGHRJKLZXC]|Shift|Enter|Comma|Period|Slash|Numpad[123])/.test(c.code)){if(c.preventDefault(),c.repeat||t.any())return;xn[c.code]=!0}}),addEventListener("keyup",c=>{xn[c.code]=!1}),addEventListener("blur",Zr),i.addEventListener("contextmenu",c=>c.preventDefault()),i.addEventListener("pointerdown",c=>{!t.live()||t.any()||c.pointerType!=="mouse"||(xn[c.button===2?"Mouse2":"Mouse"]=!0)}),addEventListener("pointerup",c=>{c.pointerType==="mouse"&&(xn.Mouse=!1,xn.Mouse2=!1)});let e=_r("zone"),n=null,s=0,r=0,a=46,o=c=>{let h=c.clientX-s,p=c.clientY-r,f=Math.hypot(h,p);f>a*1.5&&(s+=h*(1-a*1.5/f),r+=p*(1-a*1.5/f),h=c.clientX-s,p=c.clientY-r,l());let d=Math.max(1,Math.hypot(h,p)/a);oi.x=h/d/a,oi.y=p/d/a,_r("knob").style.transform=`translate(${oi.x*a}px,${oi.y*a}px)`},l=()=>{let c=e.getBoundingClientRect();_r("base").style.left=s-c.left+"px",_r("base").style.top=r-c.top+"px"};e.addEventListener("pointerdown",c=>{if(c.preventDefault(),!(!t.live()||t.any()||n!==null)){n=c.pointerId;try{e.setPointerCapture(n)}catch{}s=c.clientX,r=c.clientY,l(),_r("base").classList.add("on"),o(c)}}),e.addEventListener("pointermove",c=>{c.pointerId===n&&o(c)});for(let c of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(c,h=>{h.pointerId===n&&(n=null,oi.x=oi.y=0,_r("base").classList.remove("on"))});for(let[c,h]of[["bH","hit"],["bL","lob"],["bP","power"]]){let p=_r(c),f=d=>{ho[h]=d,p.classList.toggle("on",d)};p.addEventListener("pointerdown",d=>{if(d.preventDefault(),!(!t.live()||t.any())){try{p.setPointerCapture(d.pointerId)}catch{}f(!0)}});for(let d of["pointerup","pointercancel","lostpointercapture"])p.addEventListener(d,()=>f(!1));p.addEventListener("contextmenu",d=>d.preventDefault())}}function Qg(i={}){let t=0,e=0;if((xn.KeyA||xn.ArrowLeft)&&t--,(xn.KeyD||xn.ArrowRight)&&t++,(xn.KeyW||xn.ArrowUp)&&e--,(xn.KeyS||xn.ArrowDown)&&e++,oi.x||oi.y){let a=Math.hypot(oi.x,oi.y),o=a<.16?0:1;t=oi.x*o,e=oi.y*o}let n={};for(let a in bp)n[a]=!!ho[a]||bp[a].some(o=>xn[o]);let s=Zl()[0];if(s){let a=t1(s,0);(a.mx||a.mz)&&(t=a.mx,e=a.mz);for(let o in bp)n[o]=n[o]||a[o];i.start=a.start}let r=Math.hypot(t,e);return r>1&&(t/=r,e/=r),Object.assign(i,{mx:t,mz:e},n)}function t1(i,t){let e=a=>!!(i.buttons[a]&&i.buttons[a].pressed),n=i.axes[0]||0,s=i.axes[1]||0,r={mx:0,mz:0};return Math.hypot(n,s)>.22&&(r.mx=n,r.mz=s),e(14)&&(r.mx=-1),e(15)&&(r.mx=1),e(12)&&(r.mz=-1),e(13)&&(r.mz=1),r.hit=e(0)||e(7),r.lob=e(1),r.power=e(2)||e(3),r.start=e(9)&&!Kg[t],Kg[t]=e(9),r}function Sp(i){let t=WS[i],e={},n=Zl(),s=n.length>1?n[i]:i?n[0]:null,r=(xn[t.mv[1]]?1:0)-(xn[t.mv[0]]?1:0),a=(xn[t.mv[3]]?1:0)-(xn[t.mv[2]]?1:0);for(let l of["hit","lob","power"])e[l]=t[l].some(c=>xn[c]);if(s){let l=t1(s,i);(l.mx||l.mz)&&(r=l.mx,a=l.mz);for(let c of["hit","lob","power"])e[c]=e[c]||l[c];e.start=l.start}let o=Math.hypot(r,a);return o>1&&(r/=o,a/=o),e.mx=r,e.mz=a,e}var Mr={win:4,perfect:20,item:10,smash:8,pow:6,fire:3,long:20,three:3,loco:1,hits:100,winners:12,place:12},XS=30,qS=50,$S=Object.keys(Mr),e1=(i=new Date,t=0)=>{let e=new Date(i.getFullYear(),i.getMonth(),i.getDate()+t,12);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`};function Gu(i){let t=2166136261;for(let s of i)t=Math.imul(t^s.charCodeAt(0),16777619)>>>0;let e=$S.slice(),n=[];for(;n.length<3;)t=Math.imul(t,1664525)+1013904223>>>0,n.push(e.splice(Math.floor(t/2**32*e.length),1)[0]);return n}function Vu(i,t=new Date){let e=e1(t);if(i&&i.d===e&&Array.isArray(i.n)&&i.n.length===3)return i;let n=i&&i.last||"";return{d:e,n:[0,0,0],last:n,run:n===e1(t,-1)?i.run|0:0}}function n1(i,t){let e=Gu(i.d),n=[],s=i.n.every((o,l)=>o>=Mr[e[l]]),r=0;e.forEach((o,l)=>{let c=Mr[o],h=i.n[l],p=t[o]|0,f=Math.min(c,o==="long"?Math.max(h,p):h+p);f!==h&&(i.n[l]=f,f>=c&&(r+=XS),n.push({id:o,n:f,goal:c,done:f>=c}))});let a=!s&&i.n.every((o,l)=>o>=Mr[e[l]]);return a&&(i.run=(i.run|0)+1,i.last=i.d,r+=qS+10*Math.min(5,i.run-1)),{coins:r,moved:n,all:a}}var jt=null,Jr=null,hs=null,Xu=null,cs={},Kr={mute:!1,music:!0,rush:1};function Kl(){if(!jt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;jt=new i,Jr=jt.createDynamicsCompressor();let t=cs.master=jt.createGain();t.gain.value=Kr.mute?0:.9,Jr.connect(t).connect(jt.destination),hs=jt.createGain(),hs.gain.value=0,hs.connect(Jr),Xu=jt.createBuffer(1,jt.sampleRate*2,jt.sampleRate);let e=Xu.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=(s,r)=>{let a=jt.createBufferSource(),o=jt.createBiquadFilter(),l=jt.createGain();return a.buffer=Xu,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=r,l.gain.value=0,a.connect(o).connect(l).connect(Jr),a.start(),l};cs.c1=n(560,.6),cs.c2=n(1350,1.1),cs.wind=n(420,.5),setInterval(KS,90)}jt.state==="suspended"&&jt.resume().catch(()=>{})}function i1(i){Kr.mute=i,jt&&cs.master.gain.setTargetAtTime(i?0:.9,jt.currentTime,.02)}function s1(i){jt&&(i?jt.suspend():jt.resume()).catch(()=>{})}function r1(i,t){if(!jt)return;let e=jt.currentTime;cs.c1.gain.setTargetAtTime(.012+i*.14,e,.14),cs.c2.gain.setTargetAtTime(.003+i*.07,e,.1),cs.wind.gain.setTargetAtTime(t?.3:0,e,.1)}function re(i,t,e="square",n=.08,s=0,r=0,a){if(!jt)return;let o=jt.createOscillator(),l=jt.createGain(),c=(a?0:jt.currentTime)+r;o.type=e,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l).connect(a||Jr),o.start(c),o.stop(c+t)}function ye(i,t,e=900,n="bandpass",s=0,r=0,a){if(!jt)return;let o=jt.createBufferSource(),l=jt.createBiquadFilter(),c=jt.createGain(),h=(a?0:jt.currentTime)+r;o.buffer=Xu,o.loop=!0,l.type=n,l.frequency.setValueAtTime(e,h),s&&l.frequency.exponentialRampToValueAtTime(s,h+i),c.gain.setValueAtTime(t,h),c.gain.exponentialRampToValueAtTime(1e-4,h+i),o.connect(l).connect(c).connect(a||Jr),o.start(h,Math.random()),o.stop(h+i)}function qu(i,t){re(420-i*140,.09,"triangle",.34*t,150),re(980-i*220,.045,"square",.06*t,420),ye(.05,.3*t,1900),i>.6&&(re(110,.22,"sine",.4*t,45),ye(.18,.2*t,700,"bandpass",200))}function a1(i){for(let[t,e]of[[1870,.06],[2790,.035],[640,.1]])re(t,.22,"sine",e*i);ye(.05,.16*i,1200)}var Zi=(i,t=.11,e="",n=.16)=>{jt&&i.forEach((s,r)=>{s&&(o1(s/2,jt.currentTime+r*t,n*.42,Jr),re(s,t*1.6,"square",n*.16,0,r*t))})},Wu=i=>440*2**((i-69)/12),YS={menu:{bpm:138,ch:[[57,60,64],[53,57,60],[48,55,64],[55,59,62]],mel:"7 . . 9 . . 7 . | 5 . . 4 . . . . | 2 . . 4 . . 7 . | 6 . . . 4 . . . ",kick:"x..x..x.....x...",hat:1},play:{bpm:150,ch:[[57,60,64],[57,60,64],[53,57,60],[55,59,62]],mel:"7 . 7 . 9 . 7 . | 4 . 5 . 4 . 2 . | 0 . 2 . 4 . 5 4 | 6 . 4 . 2 . 1 . | 7 . 7 . 9 . 11 . | 9 . 7 . 5 . 4 . | 5 . 5 7 . 5 4 . | 6 . . 6 4 . . . ",kick:"x..x..x.x.x...x.",hat:2}},ZS=[0,2,3,5,7,8,10],br=null,Jl=0,uo=0,fo=0;function Ri(i,t=0){br===i&&fo===t||(br=i,fo=t,Jl=0,jt&&(uo=jt.currentTime+.1,hs.gain.setTargetAtTime(i?1:0,jt.currentTime,.1)))}function wp(i){jt&&br&&hs.gain.setTargetAtTime(i,jt.currentTime,.12)}function JS(i,t,e,n){let s=jt.createOscillator(),r=jt.createOscillator(),a=jt.createGain(),o=jt.createGain();s.type="sine",r.type="sawtooth";for(let[l,c]of[[s,1],[r,2]])l.frequency.setValueAtTime(i*c*1.9,e),l.frequency.exponentialRampToValueAtTime(i*c,e+.045),n&&l.frequency.exponentialRampToValueAtTime(n*c,e+t*.9);a.gain.setValueAtTime(.12,e),a.gain.setValueAtTime(.11,e+t*.45),a.gain.exponentialRampToValueAtTime(1e-4,e+t),o.gain.value=.5,s.connect(a),r.connect(o).connect(a),a.connect(hs);for(let l of[s,r])l.start(e),l.stop(e+t)}function o1(i,t,e,n=hs){for(let[s,r]of[[0,1],[.2,.34]]){let a=jt.createOscillator(),o=jt.createOscillator(),l=jt.createBiquadFilter(),c=jt.createGain(),h=t+s;a.type="sawtooth",o.type="square",a.frequency.value=i,o.frequency.value=i*1.006,l.type="lowpass",l.Q.value=6,l.frequency.setValueAtTime(2600,h),l.frequency.exponentialRampToValueAtTime(420,h+.2),c.gain.setValueAtTime(e*r,h),c.gain.exponentialRampToValueAtTime(1e-4,h+.27),a.connect(l),o.connect(l),l.connect(c).connect(n),a.start(h),o.start(h),a.stop(h+.3),o.stop(h+.3)}}function KS(){if(!jt||!br||jt.state!=="running")return;let i=YS[br],t=15/i.bpm/(br==="play"?Kr.rush:1);uo<jt.currentTime&&(uo=jt.currentTime+.05),hs.gain.value<.01&&hs.gain.setTargetAtTime(1,jt.currentTime,.1);let e=i.m||(i.m=i.mel.replace(/\|/g," ").trim().split(/\s+/).map(n=>n==="."?null:+n));for(;uo<jt.currentTime+.28;){let n=Jl%16,s=Math.floor(Jl/16),r=i.ch[s%i.ch.length],a=uo,o=hs,l=Math.floor(s/8)%3,c=s%8===7;if(i.kick[n]==="x"&&!(c&&n>9)&&(re(150,.13,"sine",.16,42,a,o),ye(.02,.09,2200,"bandpass",0,a,o),re(420,.035,"triangle",.1,120,a,o),(n===0||n===6||n===10)&&JS(Wu(r[0]-24+fo),n?t*4.2:t*5.6,a,n===10?Wu(r[0]-24+fo+(s%2?-5:7)):0)),n===8&&(ye(.16,.3,1500,"bandpass",900,a,o),ye(.06,.2,3200,"highpass",0,a+.012,o)),br==="play"&&n===15&&s%2&&ye(.07,.07,1700,"bandpass",0,a,o),(n%2===0||i.hat>1&&n%4===3)&&ye(.028,n%4?.06:.1,8500,"highpass",0,a,o),s%2&&(n===13||n===14))for(let h of[0,.333,.666])ye(.02,.07,9e3,"highpass",0,a+t*h,o);if(n===4&&s%4===3&&ye(.2,.03,7e3,"highpass",5e3,a,o),n%2===0){let h=e[Jl/2%e.length];h!==null&&!(l===2&&br==="play"&&s%2)&&o1(Wu(57+fo+ZS[h%7]+12*Math.floor(h/7)+(l===1?12:0)),a,l===1?.07:.1)}if(n===0)for(let h of r)re(Wu(h+fo),t*14,"triangle",.05,0,a,o);c&&n>9&&ye(.05,.04+(n-9)*.012,1200+(n-9)*260,"bandpass",0,a,o),uo+=t,Jl++}}function l1(){if(!jt||!jt.createMediaStreamDestination)return null;let i=jt.createMediaStreamDestination();return cs.master.connect(i),{track:i.stream.getAudioTracks()[0],end(){cs.master.disconnect(i)}}}var jl={es:{tag:"P\xE1del sin reglas. Elige a tu bestia y sube a Leyenda.",cup:"Aventura",quick:"Modo Locura",how:"Controles",son:"Sonido",soff:"Sin sonido",other:"Catal\xE0",back:"Atr\xE1s",load:"Preparando la pista",play:"Jugar",you:"T\xFA",mate:"Pareja",foes:"Rivales",cont:"Seguir",quit:"Salir",pause:"Pausa",again:"Otra vez",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Toxi",zorro:"Zas",elefante:"Mazo",pulpo:"Tinta",lobo:"Frost",camaleon:"Ne\xF3n",toro:"Bravo"},pow:{gorila:["Terremoto","Su bota sacude el suelo y aturde a los rivales."],rana:["Lenguazo","Atrapa la bola desde lejos con la lengua y la devuelve."],zorro:["Rel\xE1mpago","Corre casi el doble y sus golpes apenas botan."],elefante:["Vendaval","Sopla y empuja a los rivales contra el cristal."],pulpo:["Pintada","Llena su campo de charcos que los frenan."],lobo:["Aullido helado","Congela su suelo y resbalan."],camaleon:["Bola invisible","La siguiente bola casi no se ve."],toro:["Embestida","La siguiente bola es gigante y cuesta devolverla."]},bio:{gorila:"Manda en el barrio. No corre: llega.",rana:"Colores de peligro. Avisa una vez.",zorro:"R\xE1pido, listo y un poco chulo.",elefante:"Nadie le mueve del sitio.",pulpo:"Firma con espray todo lo que gana.",lobo:"Fr\xEDo hasta en punto de oro.",camaleon:"No la ves venir. Literalmente.",toro:"Le ense\xF1as la red y embiste."},liga:"Liga",ligaT:"Gana partidos a 5 puntos, suma trofeos y sube de divisi\xF3n.",div:{barrio:"Barrio",bronce:"Bronce",plata:"Plata",oro:"Oro",platino:"Platino",diamante:"Diamante",leyenda:"Leyenda"},cups:i=>i===1?"1 trofeo":`${i} trofeos`,toDiv:(i,t)=>`Te faltan ${i} para ${t}`,topDiv:"Est\xE1s en lo m\xE1s alto. A ver hasta d\xF3nde llegas.",up:i=>`\xA1Subes a ${i}!`,streak:i=>`${i} victorias seguidas`,trail:"Estela",trails:{acido:"\xC1cido",hielo:"Hielo",lava:"Lava",glitch:"Glitch",arcoiris:"Arco\xEDris",vacio:"Vac\xEDo"},noTrail:"Sin estela",trailT:"Las estelas de la bola se ganan subiendo en la Liga",newTrail:i=>`Estela nueva: ${i}`,lvl:i=>`Nivel ${i}`,lvUp:(i,t)=>`${i} sube a nivel ${t}`,perk:{3:"poder mejorado",6:"el poder se carga antes",10:"aspecto de oro"},perkN:(i,t)=>`Nivel ${i}: ${t}`,maxLv:"Nivel m\xE1ximo",skins:{"":"Original",sombra:"Sombra",toxico:"T\xF3xico",lava:"Lava",hielo:"Hielo",neon:"Ne\xF3n",oro:"Oro"},skinT:"Color",goldT:"El oro se gana con cada bestia al llegar a nivel 10",clip:"Mejor jugada",clipMake:"Hacer v\xEDdeo",clipFail:"No se ha podido guardar. Prueba otra vez.",clipOk:"V\xEDdeo guardado",xp:i=>`+${i} de experiencia`,clipSave:"Guardar v\xEDdeo",clipShare:"Compartir",clipRec:"Grabando",clipNo:"Aqu\xED no se puede guardar el v\xEDdeo",st:["Velocidad","Fuerza","Alcance","Control"],palas:{carbono:"Carbono",rayo:"Voltio",volcan:"Infierno",calavera:"Calavera",galaxia:"Galaxia",oro:"Corona"},shape:{r:"redonda, m\xE1s control",l:"l\xE1grima, m\xE1s alcance",d:"diamante, m\xE1s fuerza"},lockP:i=>i===1?"te falta una victoria":`te faltan ${i} victorias`,newP:i=>`Pala nueva: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE1cil","Normal","Dif\xEDcil","Leyenda"],place:{azotea:"Azotea",playa:"Playa",selva:"Selva",nieve:"Nieve",feria:"Feria"},locked:"Supera el nivel anterior",lockC:i=>`Vence al jefe de ${i}`,hit:"Golpe",lob:"Globo",power:"Poder",win:"\xA1Victoria!",lose:"Derrota",unlock:i=>`Nuevo personaje: ${i}`,cols:["","Puntos","Remates","Poderes"],best:"Peloteo m\xE1s largo",change:"Cambiar",ready:"Listo",map:"Mapa",tabs:["Bestia","Pala","Estilo","Baile","Partido"],modes:["Locura","Cl\xE1sico"],level:i=>`Nivel ${i}`,nextLv:"Siguiente nivel",type:{points:"Partido corto",target:"Dianas",coins:"Monedas",rally:"Resistencia",solo:"T\xFA contra dos",wheel:"Ruleta loca",boss:"Jefe"},goal:{points:i=>`Llega antes a ${i} puntos.`,target:(i,t)=>`Rompe ${i} dianas con la bola en ${t} segundos.`,coins:(i,t)=>`Recoge ${i} monedas en ${t} segundos sin perder la bola.`,rally:i=>`Devolved ${i} bolas. Cada vez van m\xE1s r\xE1pido y ten\xE9is tres vidas.`,boss:i=>`Qu\xEDtale ${i} corazones. Un remate o un poder le quita dos.`,wheel:"Las reglas cambian cada dos puntos.",loco:"Las reglas cambian cada dos puntos. Gana quien llega a 7.",sets:"P\xE1del normal, a dos juegos."},mut:{ice:["Todo hielo","El suelo resbala"],moon:["Poca gravedad","La bola flota"],turbo:["Turbo","La bola va volando"],giant:["Gigantes","Todos enormes"],mini:["Minis","Todos en miniatura"],bomb:["Bola bomba","Que no explote en tu campo"],fat:["Bola gorda","M\xE1s grande que t\xFA"],coco:["Lluvia loca","Ap\xE1rtate de los c\xEDrculos rojos"],ban:["Pl\xE1tanos","No los pises"]},item:{bomb:"\xA1Bomba!",big:"\xA1Gigantes!",small:"\xA1Encogidos!",ban:"\xA1Pl\xE1tanos!",x2:"\xA1Vale doble!",coco:"\xA1Lluvia!"},fire:"\xA1Bola de fuego!",combo:i=>`\xA1Perfecto! x${i}`,wheel:"Cambio de reglas",bossWin:"\xA1Jefe vencido!",hats:{gorra:"Gorra",gorro:"Gorro",banda:"Banda",cascos:"Cascos",gafas:"Gafas",vikingo:"Vikingo",aureola:"Aureola",corona:"Corona"},noHat:"Sin nada",buy:i=>`Comprar por ${i}`,poor:i=>`Te faltan ${i} monedas`,coins:"Monedas",gain:i=>`+${i} monedas`,best3:"Tres estrellas: gana sin apenas fallar",star:"\xA1Estrella!",day:"Retos de hoy",dayT:"Acaba los tres para ganar un premio extra. Ma\xF1ana hay otros.",dayAll:"Los tres retos de hoy, \xA1hechos!",run:i=>i===1?"Primer d\xEDa seguido. Vuelve ma\xF1ana para seguir la racha.":`${i} d\xEDas seguidos. \xA1Que no pare la racha!`,reto:{win:i=>`Gana ${i} partidos`,perfect:i=>`Da ${i} golpes perfectos`,item:i=>`Coge ${i} cajas o estrellas`,smash:i=>`Haz ${i} remates`,pow:i=>`Usa el poder ${i} veces`,fire:i=>`Lanza ${i} bolas de fuego`,long:i=>`Aguanta un peloteo de ${i}`,three:i=>`Saca tres estrellas ${i} veces`,loco:()=>"Gana un partido en Locura",hits:i=>`Da ${i} golpes`,winners:i=>`Gana ${i} puntos t\xFA`,place:i=>`Choca ${i} veces con lo raro de la pista`},dance:{salto:"Saltos",vaiven:"Balanceo",aleteo:"Rebote",disco:"Disco",robot:"Robot",ondas:"Olas",peonza:"Giro",estrella:"Leyenda"},danceT:"Lo bailas cada vez que ganas un punto",duo:["1 jugador","2 jugadores"],pn:["Jugador 1","Jugador 2"],p2:"Jugador 2",vsm:["Juntos","Uno contra otro"],winner:i=>`\xA1Gana ${i}!`,pad:"Mando",duoK:["Moverse: W A S D. Golpe F, globo G, poder H","Moverse: flechas. Golpe J, globo K, poder L"],gim:{portal:["Portales","La bola entra por un aro y sale por el otro, a tope"],ola:["\xA1Vienen olas!","Te arrastran si te pillan"],seta:["Setas trampol\xEDn","La bola y t\xFA sal\xEDs disparados"],bola:["Bolas de nieve","Ap\xE1rtate de las flechas rojas"],pin:["Topes de pinball","Desv\xEDan la bola y te dan poder"]},golden:"Punto de oro",serve:"Saca",skip:"Toca para saltar la repetici\xF3n",replay:"Repetici\xF3n",why:{time:"\xA1Se acab\xF3 el tiempo!",goal:"\xA1Conseguido!",boom:"\xA1Bum!",over:"\xA1Por encima!",back:"\xA1Se la trae!",double:"\xA1Punto!",net:"A la red",out:"Fuera",glass:"Directa al cristal"},smash:"\xA1Remate!",perfect:"\xA1Perfecto!",game:"Juego",match:"\xA1Partido!",yours:"\xA1Tuya!",long:i=>`Peloteo de ${i} golpes`,tip:{move:["Ve al c\xEDrculo del suelo","Ve al c\xEDrculo del suelo"],hit:["Pulsa Golpe antes de que llegue: cuanto antes, m\xE1s fuerte","Pulsa J antes de que llegue: cuanto antes, m\xE1s fuerte"],aim:["Apunta con la palanca al golpear","Apunta con las flechas al golpear"],pow:["Poder lleno: p\xFAlsalo","Poder lleno: pulsa L"],serve:["Pulsa Golpe para sacar","Pulsa J para sacar"],star:["\xA1La estrella llena tu poder!","\xA1La estrella llena tu poder!"],box:["Pasa la bola por la burbuja para abrirla","Pasa la bola por la burbuja para abrirla"]},keys:[["Flechas o W A S D","Moverte y apuntar"],["J, espacio o clic","Golpe. Mant\xE9n para cargar; si va alta, remata"],["K o clic derecho","Globo. Hacia la red, dejada"],["L o may\xFAsculas","Poder, cuando est\xE9 lleno"],["Mando","A golpe, B globo, X poder"]],keysT:[["Pulgar izquierdo","Moverte y apuntar"],["Golpe","Mant\xE9n para cargar; si va alta, remata"],["Globo","Por encima; hacia la red, dejada"],["Poder","Cuando est\xE9 lleno"]],rules:"La bola tiene que botar en el campo rival antes de tocar su cristal. Si bota dos veces, punto. Gana quien se lleva dos juegos."},en:{tag:"Padel without rules. Pick your beast, climb to Legend.",cup:"Adventure",quick:"Crazy Mode",how:"Controls",son:"Sound on",soff:"Sound off",other:"Espa\xF1ol",back:"Back",load:"Setting up the court",play:"Play",you:"You",mate:"Partner",foes:"Rivals",cont:"Resume",quit:"Quit",pause:"Paused",again:"Play again",menu:"Menu",names:{gorila:"Bruno",rana:"Toxi",zorro:"Zas",elefante:"Mazo",pulpo:"Tinta",lobo:"Frost",camaleon:"Ne\xF3n",toro:"Bravo"},pow:{gorila:["Earthquake","The bounce shakes the floor and stuns rivals."],rana:["Tongue snap","Grabs far balls with the tongue and returns them."],zorro:["Lightning","Runs almost twice as fast, and shots barely bounce."],elefante:["Gale","Blows rivals back against the glass."],pulpo:["Paint bomb","Fills their court with puddles that slow them."],lobo:["Frozen howl","Freezes their floor so they slide."],camaleon:["Invisible ball","The next ball is almost impossible to see."],toro:["Stampede","The next ball is giant and hard to return."]},bio:{gorila:"Runs the block. Never in a rush.",rana:"Danger colours. One warning only.",zorro:"Fast, sharp and a bit cocky.",elefante:"Nobody moves him.",pulpo:"Tags every court they win.",lobo:"Ice cold on golden point.",camaleon:"You won\u2019t see it coming. Literally.",toro:"Shows up and charges."},liga:"League",ligaT:"Win matches to 5 points, collect trophies and move up.",div:{barrio:"Street",bronce:"Bronze",plata:"Silver",oro:"Gold",platino:"Platinum",diamante:"Diamond",leyenda:"Legend"},cups:i=>i===1?"1 trophy":`${i} trophies`,toDiv:(i,t)=>`${i} more to ${t}`,topDiv:"You are at the very top. See how far you go.",up:i=>`Promoted to ${i}!`,streak:i=>`${i} wins in a row`,trail:"Trail",trails:{acido:"Acid",hielo:"Ice",lava:"Lava",glitch:"Glitch",arcoiris:"Rainbow",vacio:"Void"},noTrail:"No trail",trailT:"Ball trails are won by moving up the League",newTrail:i=>`New trail: ${i}`,lvl:i=>`Level ${i}`,lvUp:(i,t)=>`${i} is now level ${t}`,perk:{3:"better power",6:"power charges faster",10:"golden look"},perkN:(i,t)=>`Level ${i}: ${t}`,maxLv:"Top level",skins:{"":"Original",sombra:"Shadow",toxico:"Toxic",lava:"Lava",hielo:"Ice",neon:"Neon",oro:"Gold"},skinT:"Colour",goldT:"Gold is won with each beast at level 10",clip:"Best play",clipMake:"Make video",clipFail:"It could not be saved. Try again.",clipOk:"Video saved",xp:i=>`+${i} experience`,clipSave:"Save video",clipShare:"Share",clipRec:"Recording",clipNo:"The video cannot be saved here",st:["Speed","Power","Reach","Control"],palas:{carbono:"Carbon",rayo:"Volt",volcan:"Inferno",calavera:"Skull",galaxia:"Galaxy",oro:"Crown"},shape:{r:"round, more control",l:"teardrop, more reach",d:"diamond, more power"},lockP:i=>i===1?"one more win to go":`${i} more wins to go`,newP:i=>`New racket: ${i}`,size:["1 v 1","2 v 2"],lev:["Easy","Normal","Hard","Legend"],place:{azotea:"Rooftop",playa:"Beach",selva:"Jungle",nieve:"Snow",feria:"Funfair"},locked:"Beat the previous level",lockC:i=>`Beat the ${i} boss`,hit:"Hit",lob:"Lob",power:"Power",win:"Victory!",lose:"Defeat",unlock:i=>`New character: ${i}`,cols:["","Points","Smashes","Powers"],best:"Longest rally",change:"Change",ready:"Done",map:"Map",tabs:["Beast","Racket","Style","Dance","Match"],modes:["Crazy","Classic"],level:i=>`Level ${i}`,nextLv:"Next level",type:{points:"Short match",target:"Targets",coins:"Coins",rally:"Endurance",solo:"You against two",wheel:"Crazy wheel",boss:"Boss"},goal:{points:i=>`First to ${i} points wins.`,target:(i,t)=>`Smash ${i} targets with the ball in ${t} seconds.`,coins:(i,t)=>`Collect ${i} coins in ${t} seconds and keep the ball going.`,rally:i=>`Return ${i} balls. They get faster and you have three lives.`,boss:i=>`Take ${i} hearts. A smash or a power takes two.`,wheel:"The rules change every two points.",loco:"The rules change every two points. First to 7 wins.",sets:"Regular padel, two games to win."},mut:{ice:["All ice","The floor is slippery"],moon:["Low gravity","The ball floats"],turbo:["Turbo","The ball flies"],giant:["Giants","Everyone is huge"],mini:["Minis","Everyone is tiny"],bomb:["Bomb ball","Keep it off your side"],fat:["Fat ball","Bigger than you"],coco:["Crazy rain","Stay out of the red circles"],ban:["Bananas","Do not step on them"]},item:{bomb:"Bomb!",big:"Giants!",small:"Shrunk!",ban:"Bananas!",x2:"Double point!",coco:"Rain!"},fire:"Fireball!",combo:i=>`Perfect! x${i}`,wheel:"New rules",bossWin:"Boss beaten!",hats:{gorra:"Cap",gorro:"Beanie",banda:"Bandana",cascos:"Headphones",gafas:"Shades",vikingo:"Viking",aureola:"Halo",corona:"Crown"},noHat:"Nothing",buy:i=>`Buy for ${i}`,poor:i=>`You need ${i} more coins`,coins:"Coins",gain:i=>`+${i} coins`,best3:"Three stars: win with hardly a miss",star:"Star!",day:"Today\u2019s goals",dayT:"Finish all three for an extra prize. New ones tomorrow.",dayAll:"All three goals done today!",run:i=>i===1?"Day one of your streak. Come back tomorrow.":`${i} days in a row. Keep the streak going!`,reto:{win:i=>`Win ${i} matches`,perfect:i=>`Hit ${i} perfect shots`,item:i=>`Grab ${i} boxes or stars`,smash:i=>`Hit ${i} smashes`,pow:i=>`Use your power ${i} times`,fire:i=>`Launch ${i} fireballs`,long:i=>`Keep a rally going for ${i}`,three:i=>`Get three stars ${i} times`,loco:()=>"Win a Crazy match",hits:i=>`Hit the ball ${i} times`,winners:i=>`Win ${i} points yourself`,place:i=>`Bump into court surprises ${i} times`},dance:{salto:"Jumps",vaiven:"Sway",aleteo:"Bounce",disco:"Disco",robot:"Robot",ondas:"Waves",peonza:"Spin",estrella:"Legend"},danceT:"You dance it every time you win a point",duo:["1 player","2 players"],pn:["Player 1","Player 2"],p2:"Player 2",vsm:["Together","Against each other"],winner:i=>`${i} wins!`,pad:"Gamepad",duoK:["Move: W A S D. Hit F, lob G, power H","Move: arrows. Hit J, lob K, power L"],gim:{portal:["Portals","The ball goes in one ring and fires out of the other"],ola:["Waves incoming!","They drag you along"],seta:["Bouncy mushrooms","They launch you and the ball"],bola:["Snowballs","Stay off the red arrows"],pin:["Pinball bumpers","They bend the ball and charge your power"]},golden:"Golden point",serve:"Serving",skip:"Tap to skip the replay",replay:"Replay",why:{time:"Out of time!",goal:"Done!",boom:"Boom!",over:"Over the glass!",back:"Back over the net!",double:"Point!",net:"Into the net",out:"Out",glass:"Straight to the glass"},smash:"Smash!",perfect:"Perfect!",game:"Game",match:"Match!",yours:"Yours!",long:i=>`${i}-hit rally`,tip:{move:["Go to the circle on the floor","Go to the circle on the floor"],hit:["Press Hit before it arrives: earlier is stronger","Press J before it arrives: earlier is stronger"],aim:["Aim with the stick as you hit","Aim with the arrows as you hit"],pow:["Power full: press it","Power full: press L"],serve:["Press Hit to serve","Press J to serve"],star:["The star fills your power!","The star fills your power!"],box:["Send the ball through the bubble to open it","Send the ball through the bubble to open it"]},keys:[["Arrows or W A S D","Move and aim"],["J, space or click","Hit. Hold to charge; high balls become smashes"],["K or right click","Lob. Towards the net, drop shot"],["L or shift","Power, once full"],["Gamepad","A hit, B lob, X power"]],keysT:[["Left thumb","Move and aim"],["Hit","Hold to charge; high balls become smashes"],["Lob","Over them; towards the net, drop shot"],["Power","Once full"]],rules:"The ball must bounce on the rival court before touching their glass. Two bounces and the point is over. Win two games to take the match."},ca:{tag:"P\xE0del sense regles. Tria la teva b\xE8stia i puja a Llegenda.",cup:"Aventura",quick:"Mode Bogeria",how:"Controls",son:"So",soff:"Sense so",other:"English",back:"Enrere",load:"Preparant la pista",play:"Jugar",you:"Tu",mate:"Parella",foes:"Rivals",cont:"Continuar",quit:"Sortir",pause:"Pausa",again:"Una altra",menu:"Men\xFA",names:{gorila:"Bruno",rana:"Toxi",zorro:"Zas",elefante:"Mazo",pulpo:"Tinta",lobo:"Frost",camaleon:"Ne\xF3n",toro:"Bravo"},pow:{gorila:["Terratr\xE8mol","El seu bot sacseja el terra i atordeix els rivals."],rana:["Llengotada","Atrapa la bola de lluny amb la llengua i la torna."],zorro:["Llampec","Corre gaireb\xE9 el doble i els seus cops gaireb\xE9 no boten."],elefante:["Ventada","Bufa i empeny els rivals contra el vidre."],pulpo:["Pintada","Omple el seu camp de bassals que els frenen."],lobo:["Udol gla\xE7at","Els congela el terra i rellisquen."],camaleon:["Bola invisible","La bola seg\xFCent gaireb\xE9 no es veu."],toro:["Envestida","La bola seg\xFCent \xE9s gegant i costa de tornar."]},bio:{gorila:"Mana al barri. No corre: arriba.",rana:"Colors de perill. Avisa un cop.",zorro:"R\xE0pid, llest i una mica fatxenda.",elefante:"Ning\xFA el mou del lloc.",pulpo:"Signa amb esprai tot el que guanya.",lobo:"Fred fins i tot en punt d\u2019or.",camaleon:"No la veus venir. Literalment.",toro:"Li ensenyes la xarxa i envesteix."},liga:"Lliga",ligaT:"Guanya partits a 5 punts, suma trofeus i puja de divisi\xF3.",div:{barrio:"Barri",bronce:"Bronze",plata:"Plata",oro:"Or",platino:"Plat\xED",diamante:"Diamant",leyenda:"Llegenda"},cups:i=>i===1?"1 trofeu":`${i} trofeus`,toDiv:(i,t)=>`Te\u2019n falten ${i} per a ${t}`,topDiv:"Ets al capdamunt. A veure fins on arribes.",up:i=>`Puges a ${i}!`,streak:i=>`${i} vict\xF2ries seguides`,trail:"Estela",trails:{acido:"\xC0cid",hielo:"Gel",lava:"Lava",glitch:"Glitch",arcoiris:"Arc iris",vacio:"Buit"},noTrail:"Sense estela",trailT:"Les esteles de la bola es guanyen pujant a la Lliga",newTrail:i=>`Estela nova: ${i}`,lvl:i=>`Nivell ${i}`,lvUp:(i,t)=>`${i} puja a nivell ${t}`,perk:{3:"poder millorat",6:"el poder es carrega abans",10:"aspecte d\u2019or"},perkN:(i,t)=>`Nivell ${i}: ${t}`,maxLv:"Nivell m\xE0xim",skins:{"":"Original",sombra:"Ombra",toxico:"T\xF2xic",lava:"Lava",hielo:"Gel",neon:"Ne\xF3",oro:"Or"},skinT:"Color",goldT:"L\u2019or es guanya amb cada b\xE8stia en arribar a nivell 10",clip:"Millor jugada",clipMake:"Fer v\xEDdeo",clipFail:"No s\u2019ha pogut desar. Torna-ho a provar.",clipOk:"V\xEDdeo desat",xp:i=>`+${i} d\u2019experi\xE8ncia`,clipSave:"Desar v\xEDdeo",clipShare:"Compartir",clipRec:"Gravant",clipNo:"Aqu\xED no es pot desar el v\xEDdeo",st:["Velocitat","For\xE7a","Abast","Control"],palas:{carbono:"Carboni",rayo:"Volt",volcan:"Infern",calavera:"Calavera",galaxia:"Gal\xE0xia",oro:"Corona"},shape:{r:"rodona, m\xE9s control",l:"ll\xE0grima, m\xE9s abast",d:"diamant, m\xE9s for\xE7a"},lockP:i=>i===1?"et falta una vict\xF2ria":`et falten ${i} vict\xF2ries`,newP:i=>`Pala nova: ${i}`,size:["1 contra 1","2 contra 2"],lev:["F\xE0cil","Normal","Dif\xEDcil","Llegenda"],place:{azotea:"Terrat",playa:"Platja",selva:"Selva",nieve:"Neu",feria:"Fira"},locked:"Supera el nivell anterior",lockC:i=>`Ven\xE7 el cap de ${i}`,hit:"Cop",lob:"Globus",power:"Poder",win:"Vict\xF2ria!",lose:"Derrota",unlock:i=>`Personatge nou: ${i}`,cols:["","Punts","Rematades","Poders"],best:"Piloteig m\xE9s llarg",change:"Canviar",ready:"Fet",map:"Mapa",tabs:["B\xE8stia","Pala","Estil","Ball","Partit"],modes:["Bogeria","Cl\xE0ssic"],level:i=>`Nivell ${i}`,nextLv:"Nivell seg\xFCent",type:{points:"Partit curt",target:"Dianes",coins:"Monedes",rally:"Resist\xE8ncia",solo:"Tu contra dos",wheel:"Ruleta boja",boss:"Cap"},goal:{points:i=>`Arriba abans a ${i} punts.`,target:(i,t)=>`Trenca ${i} dianes amb la bola en ${t} segons.`,coins:(i,t)=>`Recull ${i} monedes en ${t} segons sense perdre la bola.`,rally:i=>`Torneu ${i} boles. Cada cop van m\xE9s r\xE0pid i teniu tres vides.`,boss:i=>`Treu-li ${i} cors. Una rematada o un poder en treu dos.`,wheel:"Les regles canvien cada dos punts.",loco:"Les regles canvien cada dos punts. Guanya qui arriba a 7.",sets:"P\xE0del normal, a dos jocs."},mut:{ice:["Tot gel","El terra rellisca"],moon:["Poca gravetat","La bola flota"],turbo:["Turbo","La bola va volant"],giant:["Gegants","Tothom enorme"],mini:["Minis","Tothom petit\xF3"],bomb:["Bola bomba","Que no exploti al teu camp"],fat:["Bola grassa","M\xE9s gran que tu"],coco:["Pluja boja","Aparta\u2019t dels cercles vermells"],ban:["Pl\xE0tans","No els trepitgis"]},item:{bomb:"Bomba!",big:"Gegants!",small:"Encongits!",ban:"Pl\xE0tans!",x2:"Val doble!",coco:"Pluja!"},fire:"Bola de foc!",combo:i=>`Perfecte! x${i}`,wheel:"Canvi de regles",bossWin:"Cap ven\xE7ut!",hats:{gorra:"Gorra",gorro:"Gorro",banda:"Banda",cascos:"Cascos",gafas:"Ulleres",vikingo:"V\xEDking",aureola:"Aur\xE8ola",corona:"Corona"},noHat:"Sense res",buy:i=>`Comprar per ${i}`,poor:i=>`Et falten ${i} monedes`,coins:"Monedes",gain:i=>`+${i} monedes`,best3:"Tres estrelles: guanya gaireb\xE9 sense fallar",star:"Estrella!",day:"Reptes d\u2019avui",dayT:"Acaba els tres per guanyar un premi extra. Dem\xE0 n\u2019hi ha d\u2019altres.",dayAll:"Els tres reptes d\u2019avui, fets!",run:i=>i===1?"Primer dia seguit. Torna dem\xE0 per seguir la ratxa.":`${i} dies seguits. Que no pari la ratxa!`,reto:{win:i=>`Guanya ${i} partits`,perfect:i=>`Fes ${i} cops perfectes`,item:i=>`Agafa ${i} caixes o estrelles`,smash:i=>`Fes ${i} rematades`,pow:i=>`Fes servir el poder ${i} cops`,fire:i=>`Llan\xE7a ${i} boles de foc`,long:i=>`Aguanta un peloteig de ${i}`,three:i=>`Treu tres estrelles ${i} cops`,loco:()=>"Guanya un partit en Bogeria",hits:i=>`Fes ${i} cops`,winners:i=>`Guanya ${i} punts tu`,place:i=>`Xoca ${i} cops amb les sorpreses de la pista`},dance:{salto:"Salts",vaiven:"Balanceig",aleteo:"Rebot",disco:"Disco",robot:"Robot",ondas:"Ones",peonza:"Gir",estrella:"Llegenda"},danceT:"El balles cada cop que guanyes un punt",duo:["1 jugador","2 jugadors"],pn:["Jugador 1","Jugador 2"],p2:"Jugador 2",vsm:["Junts","L\u2019un contra l\u2019altre"],winner:i=>`Guanya ${i}!`,pad:"Comandament",duoK:["Moure\u2019s: W A S D. Cop F, globus G, poder H","Moure\u2019s: fletxes. Cop J, globus K, poder L"],gim:{portal:["Portals","La bola entra per un aro i surt per l\u2019altre, a tope"],ola:["V\xE9nen onades!","T\u2019arrosseguen si t\u2019enxampen"],seta:["Bolets trampol\xED","La bola i tu sortiu disparats"],bola:["Boles de neu","Aparta\u2019t de les fletxes vermelles"],pin:["Topalls de pinball","Desvien la bola i et donen poder"]},golden:"Punt d'or",serve:"Treu",skip:"Toca per saltar la repetici\xF3",replay:"Repetici\xF3",why:{time:"S\u2019ha acabat el temps!",goal:"Aconseguit!",boom:"Bum!",over:"Per sobre!",back:"Se la torna a endur!",double:"Punt!",net:"A la xarxa",out:"Fora",glass:"Directa al vidre"},smash:"Rematada!",perfect:"Perfecte!",game:"Joc",match:"Partit!",yours:"Teva!",long:i=>`Piloteig de ${i} cops`,tip:{move:["Ves al cercle del terra","Ves al cercle del terra"],hit:["Prem Cop abans que arribi: com m\xE9s aviat, m\xE9s fort","Prem J abans que arribi: com m\xE9s aviat, m\xE9s fort"],aim:["Apunta amb la palanca en colpejar","Apunta amb les fletxes en colpejar"],pow:["Poder ple: prem-lo","Poder ple: prem L"],serve:["Prem Cop per treure","Prem J per treure"],star:["L\u2019estrella omple el teu poder!","L\u2019estrella omple el teu poder!"],box:["Passa la bola per la bombolla per obrir-la","Passa la bola per la bombolla per obrir-la"]},keys:[["Fletxes o W A S D","Moure\u2019t i apuntar"],["J, espai o clic","Cop. Mant\xE9n per carregar; si va alta, remata"],["K o clic dret","Globus. Cap a la xarxa, deixada"],["L o maj\xFAscules","Poder, quan estigui ple"],["Comandament","A cop, B globus, X poder"]],keysT:[["Polze esquerre","Moure\u2019t i apuntar"],["Cop","Mant\xE9n per carregar; si va alta, remata"],["Globus","Per sobre; cap a la xarxa, deixada"],["Poder","Quan estigui ple"]],rules:"La bola ha de botar al camp rival abans de tocar el seu vidre. Si bota dues vegades, punt. Guanya qui s\u2019emporta dos jocs."}};var k=i=>document.getElementById(i),{clamp:Je,side:ac}=or,Mo=matchMedia("(prefers-reduced-motion: reduce)").matches,Ji=matchMedia("(pointer: coarse)").matches,ec=Dl.map(i=>i.id),ea=yr.map(i=>i.place),Hp=["zorro","gorila","rana"],So=yr.map(i=>i.prize),Rp=[...Hp,...So],jS=[.08,.36,.64,.95],Ku={salto:0,vaiven:50,aleteo:80,disco:120,robot:170,ondas:220,peonza:280,estrella:400},Ql={"":0,sombra:120,toxico:160,hielo:200,lava:260,neon:320,oro:0},I={lang:/^ca/.test(navigator.language||"")?"ca":/^(es|gl|eu)/.test(navigator.language||"")?"es":"en",mute:!1,q:Ji?1:0,who:"zorro",mate:"gorila",size:1,lev:0,place:"azotea",open:0,game:0,st:[],coins:0,hats:[],hat:"",dances:[],dance:"salto",day:null,duo:0,vs:0,tips:{},games:0,wins:0,pala:"carbono",v:2,cup:0,run:0,xp:{},skin:"",skins:[],trail:"",trails:[]};try{Object.assign(I,Vg(JSON.parse(localStorage.getItem("palazoo")||"{}")))}catch{}for(let[i,t]of[["q",4],["size",1],["lev",3],["game",1],["duo",1],["vs",1],["open",yr.length],["coins",1e6],["cup",1e6],["run",1e4]])I[i]=Je(I[i]|0,0,t);jl[I.lang]||(I.lang="es");ea.includes(I.place)||(I.place="azotea");(!I.tips||typeof I.tips!="object")&&(I.tips={});I.wins|=0;I.st=(Array.isArray(I.st)?I.st:[]).slice(0,lo).map(i=>Je(i|0,0,3));I.hats=(Array.isArray(I.hats)?I.hats:[]).filter(i=>Yl.some(t=>t.id===i));I.hats.includes(I.hat)||(I.hat="");I.dances=(Array.isArray(I.dances)?I.dances:[]).filter(i=>i in Ku);I.dances.includes("salto")||I.dances.unshift("salto");I.dances.includes(I.dance)||(I.dance="salto");I.day=Vu(I.day);var ju=i=>I.wins>=(i.wins||0);ju(cr(I.pala))||(I.pala="carbono");I.pala=cr(I.pala).id;(!I.xp||typeof I.xp!="object")&&(I.xp={});for(let i of ec)I.xp[i]=Math.max(0,I.xp[i]|0);I.skins=(Array.isArray(I.skins)?I.skins:[]).filter(i=>Ql[i]>0);I.skin!=="oro"&&!I.skins.includes(I.skin)&&(I.skin="");I.trails=ai.slice(1,Ns(I.cup)+1).map(i=>i.trail);I.trails.includes(I.trail)||(I.trail="");var zn=()=>{try{localStorage.setItem("palazoo",JSON.stringify(I))}catch{}},Os=i=>Hp.includes(i)||So.indexOf(i)>-1&&So.indexOf(i)<I.open,ra=i=>kg(I.xp[i]|0),x1=i=>I.skin==="oro"?ra(i)>=10?"oro":"":I.skin,ff=(i,t=0)=>[i,t,I.pala,I.hat,x1(i)],v1=()=>!Ji||Zl().length>0,aa=()=>!!I.duo&&v1();Os(I.who)||(I.who="zorro");(!Os(I.mate)||I.mate===I.who)&&(I.mate=Hp.find(i=>i!==I.who));var Cp=/[?&]q=(\d)/.exec(location.search);Cp&&(I.q=Math.min(4,+Cp[1]));var O=jl[I.lang],Xt=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},oa=i=>ec.indexOf(i)/7*100+"%",df=i=>{let t=Xt("i","face");return t.style.setProperty("--x",oa(i)),t},de,Dt,ue="load",bn="adv",z=null,rc=[],Pp=[],We=[0],gs=!1,nc=0,Pe={},xo=null,Us=null,Li=null,Er=null,un=null,hn=[],Mn=0,Qu=0,bo=0,Ip=.3,_n=0,ic=0,Fe=0,Ii=!1,tf=0,Pi=[],Zt=null,Tr=null,ef=9,Bs=[],cf=[],c1=0;var kn=null,wo=0,Yn=null;var na=[],vo=null,tc=null,Lp=0,Dp="",Ep=0,ps=0,QS=0,nf=0,Sn=0,fs=0,Sr=null,ds=0,Np={},Fn=null,h1=0,u1=0,Up=class{constructor(t,e,n=sp[t],s="",r=""){this.pala=n,this.hat=s,this.skin=r,this.sz=1,this.kind=t,this.team=e,this.A=Tg(t,cn[e],void 0,n,r),this.P=new Ru(this.A),s&&$g(this.A,s),de.scene.add(this.A.root),this.blob=new Bt(new pn(1.5,1.5),Dt.blob),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=1,de.scene.add(this.blob),this.st=new Te;for(let a=0;a<3;a++){let o=new Bt(Dt.sg,Dt.sm);o.scale.setScalar(.09),o.position.set(Math.cos(a*2.09)*.42,0,Math.sin(a*2.09)*.42),this.st.add(o)}this.st.visible=!1,de.scene.add(this.st),this.yaw=e?0:Math.PI,this.dust=0,this.fl=0}draw(t,e){this.P.update(t,e);let n=this.A.mat.userData.u;this.blob.position.set(e.x,.027,e.z),this.blob.scale.setScalar(this.sz),this.blob.visible=!de.lv.shadow,this.st.visible=e.stun>0,e.stun>0&&(this.st.position.set(e.x,e.y+this.top+.15,e.z),this.st.rotation.y=Mn*6),this.fl=Math.max(0,this.fl-t*3.2);let s=e.sup?.32+Math.sin(Mn*14)*.16:e.fast>0?.4:0,r=e.want?Je((e.ch||0)/.55,0,1):0;n.fl.value.w=Math.max(this.fl,s,r>=1?.3+Math.sin(Mn*26)*.12:r*.16),r>0&&!e.sup&&!(e.fast>0)?n.fl.value.set(1.1,.92,.35,n.fl.value.w):!e.sup&&!(e.fast>0)&&n.fl.value.set(1,1,1,n.fl.value.w),(e.sup||e.fast>0)&&n.fl.value.set(...new bt(oo[this.kind]).toArray(),n.fl.value.w)}get top(){let t=this.A.mesh.geometry;return t.boundingBox||t.computeBoundingBox(),(t.boundingBox.max.y+(this.hat&&!/gafas|cascos|banda/.test(this.hat)?.16:0))*Cu*this.sz}kill(){de.scene.remove(this.A.root,this.blob,this.st),this.A.root.traverse(t=>{t.isSkinnedMesh?(t.skeleton.dispose(),t.material.dispose()):t.isMesh&&(t.parent.userData.shared||t.geometry.dispose(),t.material.dispose())}),this.blob.geometry.dispose()}};function la(i){let t=hn;hn=i.map(([e,n,s=sp[e],r="",a=""])=>{let o=t.findIndex(c=>c&&c.kind===e&&c.team===n&&c.pala===s&&c.hat===r&&c.skin===a);if(o<0)return new Up(e,n,s,r,a);let l=t[o];return t[o]=null,l.sz=1,l});for(let e of t)e&&e.kill()}function y1(i){de.court&&de.court.name===i||de.setCourt(Lg(i,{hi:!Ji,shadow:de.lv.shadow||1024,crowd:Ji?420:800}))}function Fp(i){let t=k("wipe");t.classList.remove("open"),setTimeout(()=>{i(),de.render(0),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("open")))},Mo?20:430)}var zs=i=>{ue=i,document.body.dataset.mode=i},ms=()=>{Kl(),re(620,.07,"triangle",.13,880)},_1=i=>`<svg class="st${i?" y":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z"/></svg>`,f1='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff3b5c" d="M12 21C5 15.500 2 12 2 7.800A5.300 5.300 0 0 1 12 5.500a5.300 5.300 0 0 1 10 2.300C22 12 19 15.500 12 21z"/></svg>',t2='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="9" fill="#fff"/><path d="M12 8v5l3.500 2M9.500 1.800h5" stroke="#c6ff1a" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M12 8.300V13l3 1.800" stroke="#0d0e19" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>',Tp={};function e2(i){if(Tp[i])return Tp[i];let t=120,e=de.R,n=new Fr,s=Jg(i),r=new In(28,1,.1,30),a=new ln(t,t,{samples:4}),o=new Uint8Array(t*t*4),l=e.getClearAlpha(),c=e.getClearColor(new bt).clone();n.add(s,new zr("#ffffff","#b9c6ee",2.4));let h=new nr("#fff6e0",2.4);h.position.set(3,5,6),n.add(h);let p=new ti().setFromObject(s),f=p.getCenter(new U),d=p.getSize(new U);r.position.set(f.x,f.y+1.4,f.z+Math.max(d.x,d.y*1.1)*2.35),r.lookAt(f),e.setRenderTarget(a),e.setClearColor(0,0),e.clear(),e.render(n,r),e.readRenderTargetPixels(a,0,0,t,t,o),e.setRenderTarget(null),e.setClearColor(c,l),a.dispose();let u=Xt("canvas");u.width=u.height=t;let v=u.getContext("2d"),m=v.createImageData(t,t);for(let g=0;g<t*t;g++){let _=((t-1-Math.floor(g/t))*t+g%t)*4,b=o[_+3]||1;for(let M=0;M<3;M++)m.data[g*4+M]=255*Math.min(1,o[_+M]/b)**(1/2.2);m.data[g*4+3]=o[_+3]}return v.putImageData(m,0,0),Tp[i]=u.toDataURL()}var M1=i=>i===0||I.st[i-1]>0||I.st[i]>0,b1=()=>{for(let i=0;i<lo;i++)if(!I.st[i])return i;return lo-1},n2=()=>I.st.reduce((i,t)=>i+(t||0),0);function Op(i){let t=i.mut&&O.mut[i.mut],e=i.t==="boss"?`${O.type.boss}: ${O.names[i.foes[0]]}`:i.wheel?O.type.wheel:i.solo?O.type.solo:i.t==="points"&&t?t[0]:O.type[i.t],n=O.goal[i.t](i.t==="boss"?i.hp:i.to,i.time);return{t:e,g:n+(i.wheel?" "+O.goal.wheel:t?` ${t[1]}.`:"")}}function po(i,t,e,n){k(i).replaceChildren(...t.map(([s,r])=>{let a=Xt("button","",r);return a.setAttribute("aria-pressed",s===e),a.onclick=()=>{ms(),n(s),zn(),Ci()},a}))}function ia(){O=jl[I.lang],document.documentElement.lang=I.lang,k("tag").textContent=O.tag,k("hCup").textContent=O.cup,k("mBack").textContent=O.back,k("mP").textContent=O.play,k("hQuick").textContent=O.quick,k("hLiga").querySelector("b").textContent=O.liga,k("lBack").textContent=O.back,k("lP").textContent=O.play,k("lG").textContent=O.ligaT,k("gB").textContent=O.back,k("gS").textContent=O.clipSave,k("gX").textContent=O.clipShare,k("gT").textContent=k("eV").textContent=O.clip,k("hHow").textContent=k("oT").textContent=O.how,k("hSnd").textContent=k("dS").textContent=I.mute?O.soff:O.son,k("hLang").textContent=O.other,k("pBack").textContent=O.back,k("dT").textContent=O.pause,k("dC").textContent=O.cont,k("oC").textContent=O.back,k("dQ").textContent=O.quit,k("oR").textContent=O.rules,k("bPause").setAttribute("aria-label",O.pause),k("rep").textContent=O.replay,k("skip").textContent=O.skip;for(let[t,e]of[["bH",O.hit],["bL",O.lob],["bP",O.power]])k(t).querySelector("b").textContent=e;let i=(Ji?O.keysT:O.keys).flatMap(([t,e])=>[Xt("dt","",t),Xt("dd","",e)]);k("k1").replaceChildren(...i),k("k2").replaceChildren(...i.map(t=>t.cloneNode(!0)))}function Ci(){let i=I.who,t=Ul(i);k("faces").replaceChildren(...Rp.map(d=>{let u=Xt("button",Os(d)?"":"lk");return u.style.setProperty("--x",oa(d)),u.setAttribute("aria-label",O.names[d]+(Os(d)?"":". "+O.lockC(O.place[ea[So.indexOf(d)]]))),u.setAttribute("aria-pressed",d===(vo||i)),u.onclick=()=>{ms(),vo=d,Os(d)&&(I.who=d,I.mate===d&&(I.mate=Rp.find(v=>v!==d&&Os(v))),zn()),Ci(),hn[0]&&(hn[0].P.sqv+=3,hn[0].joy=1.1)},u}));let e=vo||i,n=Ul(e),s=Os(e);k("wN").textContent=O.names[e],k("wP").textContent=O.pow[e][0],k("wB").textContent=O.bio[e];{let d=I.xp[e],u=ra(e),v=co[u-1],m=co[u],g=_p(u);k("wL").hidden=!s,k("wL").querySelector("b").textContent=O.lvl(u),k("wL").querySelector("i").style.width=(m?Math.max(4,(d-v)/(m-v)*100):100)+"%",k("wL").querySelector("span:last-child").textContent=g?O.perkN(g,O.perk[g]):O.maxLv}k("wD").textContent=s?O.pow[e][1]:O.lockC(O.place[ea[So.indexOf(e)]]),k("stats").replaceChildren(...O.st.map((d,u)=>{let v=Xt("div"),m=Xt("dd"),g=["","power","reach","control"][u]===cr(I.pala).up?1:0;for(let _=0;_<6;_++)m.append(Xt("i",_<n.st[u]?"y":_<n.st[u]+g?"y p":""));return m.setAttribute("aria-label",n.st[u]+g+"/6"),v.append(Xt("dt","",d),m),v}));let r=bn!=="quick",a=O.tabs.slice(0,r?4:5);if(fs>=a.length&&(fs=0),po("tabs",a.map((d,u)=>[u,d]),fs,d=>{fs=d,vo=tc=Sr=xo=Us=null}),["tA","tP","tH","tB","tG"].forEach((d,u)=>{k(d).hidden=u!==fs}),k("pCo").textContent=I.coins,fs===3){let d=xo||I.dance,u=I.dances.includes(d),v=Ku[d];k("danB").replaceChildren(...Object.keys(Ku).map(g=>{let _=I.dances.includes(g),b=Xt("button",_?"":"no");return b.append(Xt("span","",O.dance[g])),_||b.append(Xt("span","coin",Ku[g])),b.setAttribute("aria-pressed",g===d),b.onclick=()=>{ms(),xo=_?null:g,_&&(I.dance=g,zn()),Ci()},b})),k("danT").querySelector("span").textContent=u?O.danceT:O.dance[d];let m=k("danT").querySelector("button");if(m.hidden=u,!u){let g=I.coins>=v;m.disabled=!g,m.textContent=g?O.buy(v):O.poor(v-I.coins),m.onclick=()=>{I.coins<v||(I.coins-=v,I.dances.push(d),I.dance=d,xo=null,zn(),Zi([784,988,1175,1568],.08),Ci())}}}k("sVs").hidden=!aa(),po("sVs",O.vsm.map((d,u)=>[u,d]),I.vs,d=>{I.vs=d}),po("sGame",O.modes.map((d,u)=>[u,d]),I.game,d=>{I.game=d}),k("gameT").textContent=I.game?O.goal.sets:O.goal.loco,po("sSize",O.size.map((d,u)=>[u,d]),I.size,d=>{I.size=d}),po("sLev",O.lev.map((d,u)=>[u,d]),I.lev,d=>{I.lev=d}),po("sPlace",ea.map(d=>[d,O.place[d]]),I.place,d=>{I.place=d});let o=Sr===null?I.hat:Sr,l=Yl.find(d=>d.id===o),c=!l||I.hats.includes(o);if(fs===2){k("hatsB").replaceChildren(...Yl.map(u=>{let v=Xt("button",I.hats.includes(u.id)?"":"no"),m=Xt("img"),g=I.hats.includes(u.id);return m.src=e2(u.id),m.alt="",v.append(m,Xt("span",g?"":"coin",g?O.hats[u.id]:u.cost)),v.setAttribute("aria-label",O.hats[u.id]+(g?"":`, ${u.cost}`)),v.setAttribute("aria-pressed",u.id===o),v.onclick=()=>{ms(),g?(I.hat=I.hat===u.id&&Sr===null?"":u.id,Sr=null,zn()):Sr=u.id,Ci(),hn[0]&&(hn[0].P.sqv+=3,hn[0].joy=1.1)},v})),k("hatT").querySelector("span").textContent=l?O.hats[o]:O.noHat;let d=k("hatT").querySelector("button");if(d.hidden=c,!c){let u=I.coins>=l.cost;d.disabled=!u,d.textContent=u?O.buy(l.cost):O.poor(l.cost-I.coins),d.onclick=()=>{I.coins<l.cost||(I.coins-=l.cost,I.hats.push(o),I.hat=o,Sr=null,zn(),Zi([784,988,1175,1568],.08),Ci(),hn[0]&&(hn[0].joy=1.6))}}}if(fs===2){let d=Us===null?I.skin:Us,u=_=>!_||I.skins.includes(_)||_==="oro"&&ra(e)>=10;k("tinT").querySelector("span").textContent=`${O.skinT}: ${O.skins[d]}`,k("tinB").replaceChildren(...Object.keys(Ql).map(_=>{let b=Xt("button",u(_)?"":"no"),M=cp[_];return b.style.setProperty("--g",M?`linear-gradient(135deg,${M[0]},${M[1]} 48%,${M[2]})`:"linear-gradient(135deg,#f2641a,#3a3d5e 50%,#19c8ff)"),b.setAttribute("aria-label",O.skins[_]+(u(_)||_==="oro"?"":`, ${Ql[_]}`)),b.setAttribute("aria-pressed",_===d),u(_)||b.append(Xt("span",_==="oro"?"lv":"coin",_==="oro"?"10":Ql[_])),b.onclick=()=>{ms(),u(_)?(I.skin=_,Us=null,zn()):Us=_,Ci(),hn[0]&&(hn[0].P.sqv+=2)},b}));let v=k("tinT").querySelector("button"),m=!u(d)&&d!=="oro",g=Ql[d];v.hidden=!m,d==="oro"&&!u(d)&&(k("tinT").querySelector("span").textContent=O.goldT),m&&(v.disabled=I.coins<g,v.textContent=I.coins>=g?O.buy(g):O.poor(g-I.coins),v.onclick=()=>{I.coins<g||(I.coins-=g,I.skins.push(d),I.skin=d,Us=null,zn(),Zi([784,988,1175,1568],.08),Ci())}),k("estT").textContent=I.trail?`${O.trail}: ${O.trails[I.trail]}`:`${O.trail}: ${O.noTrail}`,k("estB").replaceChildren(...["",...Object.keys(ku)].map(_=>{let b=Xt("button",!_||I.trails.includes(_)?"":"no");return b.dataset.t=_||"nada",b.setAttribute("aria-label",_?O.trails[_]:O.noTrail),b.setAttribute("aria-pressed",_===I.trail),b.onclick=()=>{ms(),!_||I.trails.includes(_)?(I.trail=_,zn(),Ci()):k("estT").textContent=`${O.trails[_]}: ${O.liga} ${O.div[ai.find(M=>M.trail===_).id]}`},b}))}let h=aa(),p=r||I.size===1||h;k("sSize").hidden=h&&!I.vs,k("sLev").hidden=h&&!!I.vs&&I.size===0,k("mate").hidden=!p,k("mate").querySelector(".face").style.setProperty("--x",oa(I.mate)),k("mate").querySelector("span").textContent=`${h?O.p2:O.mate}: ${O.names[I.mate]}`,k("pGo").textContent=r?O.ready:O.play,k("pGo").disabled=!s,k("pGo").style.opacity=s?1:.45,ue==="pick"&&la([[e,0,tc||I.pala,o,Us===null?x1(e):Us]]);let f=cr(tc||I.pala);k("palas").replaceChildren(...$r.map(d=>{let u=Xt("button",ju(d)?"":"lk"),v=Xt("img");return v.src=lp(d.id),v.alt="",u.append(v),u.setAttribute("aria-label",O.palas[d.id]+", "+O.shape[d.f]),u.setAttribute("aria-pressed",d===f),u.onclick=()=>{ms(),tc=d.id,ju(d)&&(I.pala=d.id,zn()),Ci()},u})),k("palaT").textContent=ju(f)?`${O.palas[f.id]}: ${O.shape[f.f]}`:`${O.palas[f.id]}: ${O.lockP(f.wins-I.wins)}`}function Gp(){I.day=Vu(I.day);let i=Gu(I.day.d),t=i.filter((e,n)=>I.day.n[n]>=Mr[e]).length;k("hDay").textContent=`${O.day} ${t}/3`,k("hDay").classList.toggle("ok",t===3)}var S1=i=>{let t=Xt("div",i.done?"dr ok":"dr"),e=Xt("b"),n=Xt("i");return n.style.width=Math.max(i.n?6:0,i.n/i.goal*100)+"%",e.append(n),t.append(Xt("span","",O.reto[i.id](i.goal)),Xt("em","",i.done?"\u2713":`${i.n}/${i.goal}`),e),t};function i2(){Gp(),k("yT").textContent=O.day,k("yL").replaceChildren(...Gu(I.day.d).map((i,t)=>S1({id:i,n:I.day.n[t],goal:Mr[i],done:I.day.n[t]>=Mr[i]}))),k("yR").textContent=I.day.run?O.run(I.day.run):O.dayT,k("yC").textContent=O.back,k("dDay").hidden=!1,k("yC").focus()}function sf(){let i=k("hDuo");i.hidden=!v1(),i.textContent=O.duo[aa()?1:0],i.setAttribute("aria-pressed",aa())}function wr(){zs("home"),Gp(),sf(),z=null,Zt=null,Ii=!1,Yn=null,Dt.hide(),Zr(),ia(),k("hud").classList.remove("re"),k("ink").classList.remove("on");let i=["lobo","zorro","gorila","rana"];i.includes(I.who)||(i[1]=I.who),la(i.map((t,e)=>t===I.who?ff(t,e%2):[t,e%2]));{let t=Ns(I.cup),e=k("hLiga").querySelector("span");e.textContent=`${O.div[ai[t].id]} ${I.cup}`,k("hLiga").dataset.d=t}kn=null,de.court.near(0),de.court.led("PALAZOO"),Ri("menu")}function rf(i){bn=i,vo=tc=Sr=xo=Us=null,fs=i==="quick"&&(I.games||aa())?4:0,zs("pick"),Dt.hide(),Ci(),kn=null,Ri("menu")}function yo(i){bn="adv",z=null,Zt=null,Ii=!1,Yn=null,Fn=null,Dt.hide(),Zr(),ia(),k("hud").classList.remove("re"),k("ink").classList.remove("on"),i||(Sn=b1()),zs("map"),Ri("menu"),w1(!0)}var s2={azotea:"linear-gradient(120deg,#1c1450,#8a2f8f)",playa:"linear-gradient(120deg,#2b2473,#e2527c 60%,#ffb45a)",selva:"linear-gradient(120deg,#062029,#14795f)",nieve:"linear-gradient(120deg,#183a9c,#6fb0ff)",feria:"linear-gradient(120deg,#3a1a72,#d8427f)"};function w1(i){let t=b1();k("mCo").textContent=I.coins,k("mS").textContent=`${n2()}/${lo*3}`,k("worlds").replaceChildren(...yr.map((s,r)=>{let a=Xt("div","w"),o=Xt("div"),l=Xt("h3","",O.place[s.place]);return a.style.setProperty("--g",s2[s.place]),s.lv.forEach((c,h)=>{let p=r*Ds+h,f=Xt("button",(I.st[p]?"ok":"")+(p===t&&!I.st[p]?" nx":"")),d=Xt("small");f.disabled=!M1(p),c.t==="boss"?f.append(df(c.foes[0])):f.append(Xt("span","",p+1)),d.innerHTML=[1,2,3].map(u=>_1(I.st[p]>=u)).join(""),f.append(d),f.setAttribute("aria-label",`${O.level(p+1)}. ${Op(c).t}`),f.setAttribute("aria-pressed",p===Sn),f.onclick=()=>{ms(),Sn=p,w1()},o.append(f)}),a.append(l,o),a}));let e=vp(Sn),n=Op(e);if(k("mT").textContent=`${Sn+1}. ${n.t}`,k("mG").textContent=n.g,k("mC").querySelector(".face").style.setProperty("--x",oa(I.who)),k("mC").querySelector("span").textContent=O.change,i){let s=k("worlds").querySelector("[aria-pressed=true]");s&&s.scrollIntoView({block:"center"})}}var af='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v2h3v3a4 4 0 0 1-4 4 5 5 0 0 1-4 3v3h3v3H8v-3h3v-3a5 5 0 0 1-4-3 4 4 0 0 1-4-4V5h3zm0 4H5v1a2 2 0 0 0 1.200 1.800zm12 0v2.800A2 2 0 0 0 19 8V7z"/></svg>',of=0;function _o(){bn="liga",z=null,Zt=null,Ii=!1,Yn=null,Fn=null,Dt.hide(),Zr(),ia(),k("hud").classList.remove("re"),k("ink").classList.remove("on"),zs("liga"),Ri("menu");let i=Ns(I.cup),t=ai[i],e=ai[i+1];k("lCo").textContent=I.coins,k("lD").dataset.d=i,k("lD").querySelector("h2").textContent=O.div[t.id],k("lD").querySelector(".em").innerHTML=af;{let s=k("lD").querySelector(".cp");s.innerHTML=af,s.append(String(I.cup)),of&&s.append(Xt("em","",String(of))),of=0}k("lB").style.width=e?Math.max(3,(I.cup-t.at)/(e.at-t.at)*100)+"%":"100%",k("lN").textContent=e?O.toDiv(e.at-I.cup,O.div[e.id]):O.topDiv,k("lR").hidden=I.run<2,k("lR").textContent=O.streak(I.run),k("lL").replaceChildren(...ai.slice(1).map((s,r)=>{let a=Xt("div",r+1<=i?"ok":r===i?"nx":""),o=Xt("i");a.dataset.d=r+1,o.dataset.t=s.trail;let l=Xt("b","",O.div[s.id]),c=Xt("span","cp");return c.innerHTML=af,c.append(String(s.at)),a.append(l,c,o,Xt("small","",`${O.trail}: ${O.trails[s.trail]}`),Xt("em","coin",s.coins)),a})),k("lC").querySelector(".face").style.setProperty("--x",oa(I.who)),k("lC").querySelector("span").textContent=O.change,la([ff(I.who)]),kn=null,de.court.near(0);let n=k("lL").children[Math.max(0,i-1)];n&&n.scrollIntoView({block:"nearest",inline:"center"})}function Qr(){let i=bn==="adv",t=bn==="liga",e=i?vp(Sn):null,n=!i&&!t&&I.game===0,s=i?e.place:t?ea[Math.floor(Math.random()*ea.length)]:I.place,r=aa(),a=r&&!i&&!t&&!!I.vs,o=i?Math.min(.95,e.sk*.8**Math.min(5,Math.max(0,(Np[Sn]|0)-1))*(1+.1*nc)+.04*nc):t?zg(I.cup):a?.5:jS[I.lev],l;if(i)l=Fg(r?{...e,solo:0}:e,I.who,I.mate,ec);else{let d=t||I.size===1||r&&!a?2:1,u=ec.filter(m=>m!==I.who&&m!==I.mate).sort(()=>Math.random()-.5),v=a?d===2?[I.who,u[0],I.mate,u[1]]:[I.who,I.mate]:[I.who,...d===2?[I.mate]:[],...ec.filter(m=>m!==I.who&&m!==I.mate).sort(()=>Math.random()-.5).slice(0,d)];l=t?Bg(v,s):n?Og(v,s):{cast:v}}let c=l.cast,h=l.home||c.length/2,p=c.slice(h),f=h===1&&p.length===1;ds=0,Pe={},Fn=null,gs=a,We=r?[0,a?h:1]:[0],document.body.classList.toggle("two",r),k("cnt").className="",k("cnt").textContent="",Zr(),document.activeElement&&document.activeElement.blur(),Fp(()=>{if(y1(s),Dt.hide(),z=new Nl({...l,mod:a?"":cr(I.pala).up,pro:a?0:ra(I.who)>=6?2:ra(I.who)>=3?1:0}),Li=Er=null,a&&(z.men[h].vip=1),z.men.forEach(u=>{u.team&&(u.speed*=.84+.16*Math.min(1,o*1.4))}),!a)for(let u of We){let v=z.men[u],m=1-Math.min(1,o*1.25);v.speed*=1+m*(h===1?.2:.08),v.reach+=m*(h===1?.3:.12),f&&(z.men[1].speed*=1-m*.16)}rc=z.men.map(u=>We.includes(u.id)?null:new to(u.id,u.team||a?o:Math.min(1,Math.max(i?.42:0,o+.16)))),Pp=We.map(u=>new to(u,.72)),la(E1()),na=z.men.map(()=>0),z.sk=a?.5:o,zs("vs"),wo=0;let d=(u,v)=>k(u).replaceChildren(...v.map(m=>{let g=Xt("div");return g.append(df(m),Xt("span","",O.names[m])),g}));d("vA",c.slice(0,h)),d("vB",p),k("vB").classList.toggle("bs",z.rule.type==="boss");{let u=i?Op(e):t?{t:`${O.liga}: ${O.div[ai[Ns(I.cup)].id]}`,g:O.goal.points(5)+(z.mut?` ${O.mut[z.mut][0]}: ${O.mut[z.mut][1].toLowerCase()}.`:"")}:{t:n?O.quick:O.modes[1],g:n?O.goal.loco:O.goal.sets};k("vR").textContent=i?`${O.place[s]}. ${O.level(Sn+1)}`:O.place[s]+(a||t?"":`. ${O.lev[I.lev]}`),k("vT").textContent=u.t,k("vG").textContent=u.g,k("vK").hidden=!r,r&&k("vK").replaceChildren(...[0,1].map(v=>{let m=Xt("div"),g=Zl().length;return m.style.setProperty("--c",["#c6ff1a","#5fe3ff"][v]),m.append(Xt("b","",O.pn[v]),Xt("span","",g>1||g&&v?O.pad:O.duoK[v])),m}))}Qu=0,bo=0,Pi=[],Zt=null,Tr=null,ef=9,Bs=[],cf=[],kn=null,Yn=null,Fe=0,Dp="",r2(),Ri("play",Wl[s].tr),de.court.near(.3),k("say").className="",k("tip").hidden=!0})}var E1=()=>z.men.map(i=>i.id?[i.kind,i.team,void 0,i.boss?"corona":""]:ff(i.kind));function r2(){let i=z.rule.type,t=z.many,e=[0,1].map(s=>{let r=Xt("div");if(r.style.setProperty("--c",cn[s]),t&&s){let a=Xt("span","ck");a.innerHTML=t2,r.append(a)}else for(let a of z.men.filter(o=>o.team===s)){let o=Xt("span","en");o.append(df(a.kind)),o.id="en"+a.id,r.append(o)}return i==="sets"&&r.append(Xt("b","","0")),r.append(Xt("u",i==="sets"||i==="points"?"":"w","")),(i==="sets"||i==="points")&&r.append(Xt("span","sv")),r}),n=Xt("div","","");n.id="mut",n.hidden=!0,k("sc").replaceChildren(...e,n),k("bP").querySelector("b").textContent=O.power,ta.k=""}var d1=i=>i>4?f1+" "+i:f1.repeat(Math.max(0,i))||"0";function ta(){let i=z.rule.type,t=z.men[z.serverId].team,e=Math.ceil(z.clock),n=[z.games,z.pts,t,z.phase==="serve",z.hp,z.count,e,z.mut,z.x2].join();if(n!==ta.k){ta.k=n,[0,1].forEach(a=>{let o=k("sc").children[a],l=o.querySelector("u"),c=o.querySelector(".sv");i==="sets"&&(o.querySelector("b").textContent=z.games[a]),c&&(c.className=t===a?"sv s":"sv"),i==="sets"||i==="points"?l.textContent=z.label(a):i==="boss"?l.innerHTML=d1(z.hp[a]):a?i==="rally"?l.innerHTML=d1(z.hp[0]):(l.textContent=e,o.classList.toggle("low",e<=10)):l.textContent=`${Math.min(z.count,z.goal)}/${z.goal}`});let s=[z.mut&&O.mut[z.mut][0],z.x2>1&&"x2"].filter(Boolean).join(" + "),r=k("mut");r.textContent=s,r.hidden=!s||!!Fn}z.many&&e!==u1&&(u1=e,e<=10&&e>0&&re(e<=3?1175:880,.07,"square",.06));for(let s of z.men){let r=k("en"+s.id),a=Math.round(s.energy);r&&r.v!==a&&(r.v=a,r.style.setProperty("--e",a),r.classList.toggle("full",a>=100),s.id||(k("bP").style.setProperty("--e",a),k("bP").classList.toggle("full",a>=100)))}}function Fs(i,t="",e=1.2,n="#fff"){let s=k("say");k("sB").textContent=i,k("sS").textContent=t,k("sS").hidden=!t,s.style.setProperty("--c",n),s.className="",s.offsetWidth,s.className="on",tf=e}var $u=new U;function jr(i,t,e){if($u.set(...t).project(de.cam),$u.z>1)return;let n=Xt("span","fly",i),s=Je(($u.x*.5+.5)*de.W,80,de.W-80),r=(.5-$u.y*.5)*de.H;n.style.color=e,n.style.transform=`translate(calc(${s}px - 50%),${r}px)`,k("flys").append(n),setTimeout(()=>n.remove(),1e3)}function Bp(i){let t=k("cut");t.className="",t.offsetWidth,t.style.setProperty("--c",cn[i.team]),t.querySelector(".face").style.setProperty("--x",oa(i.kind)),t.querySelector("span").textContent=`\xA1${O.pow[i.kind][0]}!`.replace("\xA1",I.lang==="es"?"\xA1":""),t.className=i.id?"on min":"on",clearTimeout(Bp.t),Bp.t=setTimeout(()=>{t.className=""},i.id?1250:950)}function T1(){let i=gs,t=i||z.win===0,e=bn==="adv",n=z.rule.type,s=n==="boss",r=e&&t&&s,a=Math.floor(Sn/Ds),o=e?z.stars:0,l=[],c=ds+(t?15:5);I.games++,e&&(Np[Sn]=t?0:(Np[Sn]|0)+1,nc=t?o===3?Math.min(5,nc+1):Math.max(0,nc-1):0),t&&(Pe.win=1,o===3&&(Pe.three=1),!e&&I.game===0&&(Pe.loco=1));let h=bn==="liga",p=I.who,f=null,d=ra(p),u=i?0:Hg(t,Pe);if(h&&(I.run=t?I.run+1:0,f=yp(I.cup,t,{mine:z.pts[0],theirs:z.pts[1],run:I.run}),I.cup=f.cup,f.up)){let x=ai[f.up];c+=x.coins,l.push(O.newTrail(O.trails[x.trail])),I.trails.includes(x.trail)||I.trails.push(x.trail),I.trail=x.trail}I.xp[p]+=u;let v=ra(p);v>d&&(c+=15,l.push(O.lvUp(O.names[p],v)+([3,6,10].includes(v)?`: ${O.perk[v]}`:"")),v===10&&(I.skin="oro")),Pe.long=z.longest,I.day=Vu(I.day);let m=n1(I.day,Pe);if(c+=m.coins,m.all&&l.push(O.dayAll),e&&t){let x=I.st[Sn]||0;c+=Math.max(0,o-x)*15;for(let S=0;S<=Sn;S++)I.st[S]=I.st[S]||0;I.st[Sn]=Math.max(x,o),s&&(c+=x?0:60,a>=I.open&&(I.open=a+1,l.push(O.unlock(O.names[So[a]]))))}if(t){I.wins++;let x=$r.find(S=>S.wins===I.wins);x&&(l.push(O.newP(O.palas[x.id])),I.pala=x.id)}I.coins+=c,e&&t&&!l.length&&o<3&&l.push(O.best3),zn(),Yn={win:t,last:r,t:0},zs("end"),k("eT").textContent=i?O.winner(O.pn[z.win]):f&&f.up?O.up(O.div[ai[f.up].id]):r?O.bossWin:t?O.win:O.lose,k("eT").classList.toggle("lg",k("eT").textContent.length>12),k("eT").style.color=t?"#c6ff1a":"#fff",k("eS").textContent=n==="sets"?`${z.games[0]} \u2013 ${z.games[1]}`:n==="points"?`${z.pts[0]} \u2013 ${z.pts[1]}`:s?"":`${Math.min(z.count,z.goal)}/${z.goal}`,k("eS").hidden=s,k("eK").hidden=!e||!t,k("eK").innerHTML=[1,2,3].map(x=>_1(o>=x)).join(""),[...k("eK").children].forEach((x,S)=>{x.style.animationDelay=.35+S*.28+"s",S<o&&re(784*[1,1.26,1.5][S],.25,"triangle",.16,0,.4+S*.28)}),k("eM2").textContent=O.gain(c),k("eI").textContent=l.join(". "),k("eI").hidden=!l.length;let g=k("eB");if(g.hidden=e||h,g.replaceChildren(),Vp(),k("eV").hidden=!Li,k("eR").hidden=!h,h){let x=k("eR"),S=Ns(I.cup),R=ai[S],A=ai[S+1],L=x.querySelector(".n");x.dataset.d=S,x.querySelector(".em").innerHTML=af,x.querySelector("span").textContent=A?O.toDiv(A.at-I.cup,O.div[A.id]):O.cups(I.cup),x.querySelector(".bar i").style.width=A?Math.max(4,(I.cup-R.at)/(A.at-R.at)*100)+"%":"100%",L.textContent=(f.d>=0?"+":"")+f.d,L.classList.toggle("m",f.d<0)}{let x=k("eX"),S=I.xp[p],R=co[v-1],A=co[v],L=_p(v);x.hidden=i,x.querySelector(".face").style.setProperty("--x",oa(p)),x.querySelector("span").textContent=L?O.perkN(L,O.perk[L]):O.maxLv,x.querySelector(".bar i").style.width=(A?Math.max(4,(S-R)/(A-R)*100):100)+"%",x.querySelector(".n").textContent=O.lvl(v)}let _=Xt("tr");O.cols.forEach(x=>_.append(Xt("th","",x))),g.append(_);for(let x of z.men){let S=Xt("tr"),R=Xt("td");S.style.setProperty("--c",cn[x.team]),R.append(df(x.kind),Xt("span","",We.includes(x.id)?We.length>1?O.pn[We.indexOf(x.id)]:O.you:O.names[x.kind])),S.append(R,...[x.stats.win,x.stats.smash,x.stats.pow].map(A=>Xt("td","",A))),g.append(S)}k("eL").textContent=`${O.best}: ${z.longest}`,k("eL").hidden=e||h;let b=m.moved.sort((x,S)=>S.done-x.done||S.n/S.goal-x.n/x.goal).slice(0,2);k("eD").hidden=!b.length,k("eD").replaceChildren(...b.map(S1));{let x=$r.find(R=>R.wins>I.wins),S=x?Math.max(0,...$r.filter(R=>(R.wins||0)<=I.wins).map(R=>R.wins||0)):0;k("eP").hidden=!x||b.length>0||h||l.length>0,x&&(k("eP").querySelector("img").src=lp(x.id),k("eP").querySelector("span").textContent=`${O.palas[x.id]}: ${O.lockP(x.wins-I.wins)}`,k("eP").querySelector("i").style.width=Math.max(6,(I.wins-S)/(x.wins-S)*100)+"%")}k("eM").textContent=e?O.map:h?O.liga:O.menu;let M=e&&t&&Sn<lo-1;k("eG").textContent=M?O.nextLv:O.again,k("eG").onclick=()=>{ms(),M&&Sn++,Qr()};let E=i?z.win:t?0:1,y=z.men.filter(x=>x.team===E).map(x=>x.id?[x.kind,E,void 0,x.boss?"corona":""]:ff(x.kind,E));Yn.list=y,la(y),Dt.hide(),Dt.cup.visible=r,de.court.near(0),Ri(null),Kr.rush=1,Fn=null,Yn.dance=t&&I.dance!=="salto"?I.dance:"",Zi(t?[523,659,784,1047,0,784,1047]:[440,415,392,330],t?.13:.22),t&&Dt.conf.burst([0,4,3],[...cn,"#ffffff","#7a5cff"],260,13),setTimeout(()=>{ue==="end"&&Ri("menu")},2600),f&&f.up&&setTimeout(()=>{ue==="end"&&(Zi([659,784,988,1319,0,1319],.1),Dt.conf.burst([0,4,3],[...cn,"#ffffff","#c6ff1a"],260,13))},1100),kn=null,Fe=t?2:.5,k("ink").classList.remove("on"),k("say").className="",k("tip").hidden=!0}function a2(){let i=z.events.some(t=>t.type==="mut");for(let t of z.events){let e=t.id>=0?z.men[t.id]:null,n=e&&hn[e.id],s=t.p,r=We.includes(t.id);if(t.type==="hit"){let a=/smash|kick/.test(t.kind),o=e.team?.75:1;if(qu(Je(t.v/26,0,1),o),a?(ye(.25,.25,500,"bandpass",120),Fe=Math.max(Fe,.8),ps=1,Mo||(bo=.1,Ip=.12,_n=Math.max(_n,.32)),Dt.stars(s,16,cn[e.team],7),jr(O.smash,[e.x,2.5+e.y,e.z],cn[e.team])):Dt.stars(s,t.perfect?10:4,cn[e.team],4),t.kind==="dive"&&Dt.puff([e.x,0,e.z],9,{v:3}),t.perfect&&r&&(ds++,Pe.perfect=(Pe.perfect|0)+1),r&&(Pe.hits=(Pe.hits|0)+1,a&&(Pe.smash=(Pe.smash|0)+1)),t.perfect&&r&&!a&&t.pow!=="fuego"&&(jr(e.combo>1?O.combo(e.combo):O.perfect,[e.x,2.5,e.z],"#c6ff1a"),re(1320,.12,"triangle",.12),re(1760,.18,"triangle",.1,0,.06)),t.pow&&(n.fl=1,Dt.shock.fire(s,oo[t.pow],!1),ye(.4,.3,300,"lowpass",80)),e.team===0&&e.id&&(I.tips.m=1),r&&(t.kind==="serve"?I.tips.serve=1:I.tips.hit=(I.tips.hit|0)+1),z.rally>=5){let l=k("cnt");l.textContent=z.rally,l.style.color=z.rally>=16?"#ff4f86":z.rally>=10?"#c6ff1a":"#fff",l.className="",l.offsetWidth,l.className="on",re(440*2**(Math.min(z.rally,24)/12),.07,"sine",.045)}if((z.rally===12||z.rally===20)&&(Fe=Math.max(Fe,1.1)),r&&(nf=0,navigator.vibrate&&Ji))try{navigator.vibrate(a?30:t.perfect?18:8)}catch{}}else if(t.type==="power")Bp(e),na[e.id]=.8,Mo||(bo=r?We.length>1?.3:.85:.22,Ip=r?.05:.25),r&&(I.tips.pow=1,Pe.pow=(Pe.pow|0)+1),Fe=Math.max(Fe,1),re(180,.5,"sawtooth",.09,880),re(270,.5,"square",.04,1320),Dt.shock.fire([e.x,1,e.z],oo[e.kind],!1),e.kind==="elefante"&&(ye(2.6,.4,500,"bandpass",900),re(330,.5,"sawtooth",.1,620,.2)),e.kind==="lobo"&&(re(330,1.1,"sawtooth",.07,740,.05),re(332,1.2,"triangle",.16,700,.05)),e.kind==="pulpo"&&(ye(.4,.4,260,"lowpass",90,.2),e.team&&!gs&&(k("ink").classList.add("on"),setTimeout(()=>k("ink").classList.remove("on"),1500)));else if(t.type==="mut")i&&ue==="play"&&(Fn={t:.85,n:0,i:0},k("mut").hidden=!0,Fs(O.mut[t.k][0],O.wheel,9));else if(t.type==="fire")jr(O.fire,[e.x,2.7,e.z],"#ff8a1f"),Dt.shock.fire([e.x,1.2,e.z],"#ff6a1f",!1),ye(.5,.35,700,"bandpass",150),re(220,.4,"sawtooth",.1,900),Fe=Math.max(Fe,1.2),ps=1,ds+=2,Pe.fire=(Pe.fire|0)+1;else if(t.type==="item"){let a=zu[t.k];Dt.stars(s,26,a,8),Zi(t.k==="bomb"?[392,330,392,330]:t.k==="small"?[784,659,523,392]:[523,659,784,1047],.06,"triangle",.15),jr(O.item[t.k],[s[0],s[1]+.4,0],cn[t.team]),Fe=Math.max(Fe,1),r&&(ds++,Pe.item=(Pe.item|0)+1,I.tips.box=1),t.k==="big"&&re(120,.6,"sawtooth",.12,320),t.k==="small"&&re(900,.5,"sine",.14,260)}else if(t.type==="warp"){Dt.trail.clear();for(let[a,o]of[[s,t.i?"#ff2f9a":"#19e0ff"],[t.p2,t.i?"#19e0ff":"#ff2f9a"]])Dt.stars(a,20,o,7),Dt.shock.fire(a,o,!1);re(300,.28,"sawtooth",.1,1500),re(1500,.3,"square",.05,420,.05),ye(.3,.2,2400,"bandpass",500),Fe=Math.max(Fe,.9),ps=Math.max(ps,.5),r&&(ds++,Pe.place=(Pe.place|0)+1)}else if(t.type==="wave")ye(3.2,.32,260,"lowpass",1500,.3),ye(2.6,.1,2600,"bandpass",900,1);else if(t.type==="splash")ye(.3,.22,1500,"bandpass",500),Dt.puff([e.x,.4,e.z],10,{v:3,up:3,s:.4,c:[.75,1.05,1.2],a:.8}),r&&(Pe.place=(Pe.place|0)+1);else if(t.type==="roll")ye(1.6,.2,110,"lowpass",190,.7),re(70,.35,"sine",.2,90),re(988,.09,"square",.05),re(988,.09,"square",.05,0,.16);else if(t.type==="crash"){if(ye(.35,.4,900,"lowpass",160),re(180,.3,"sine",.3,60),Dt.puff(s,26,{v:5,up:4,s:.6,a:.95}),_n=Math.max(_n,.3),r&&(Pe.place=(Pe.place|0)+1,navigator.vibrate&&Ji))try{navigator.vibrate(50)}catch{}}else if(t.type==="boing")re(170,.32,"sine",.32,620),re(260,.22,"triangle",.12,900,.03),Dt.stars(s,8,"#ff5f6f",3.5),n?n.P.sqv+=4:Fe=Math.max(Fe,.5),(r||z.last>=0&&We.includes(z.lastId))&&(Pe.place=(Pe.place|0)+1);else if(t.type==="ping")[1047,1568,2093].forEach((a,o)=>re(a,.28,"triangle",.16,0,o*.05)),re(2637,.5,"sine",.07,0,.1),Dt.stars(s,22,"#ffd21f",8),Dt.shock.fire(s,"#ffd21f",!1),Fe=Math.max(Fe,.9),ps=Math.max(ps,.6),r&&(ds++,Pe.place=(Pe.place|0)+1);else if(t.type==="back")ye(.1,.08,900);else if(t.type==="atk")n.fl=1,n.P.sqv+=3,na[e.id]=.6,_n=Math.max(_n,.5),re(95,.7,"sawtooth",.22,50),ye(.5,.25,200,"lowpass",70);else if(t.type==="boom"){if(Dt.boom(s),_n=Math.max(_n,1.2),ic=Math.max(ic,.5),re(80,.9,"sine",.8,26),ye(.9,.7,400,"lowpass",50),Fe=1.6,navigator.vibrate&&Ji)try{navigator.vibrate(90)}catch{}}else if(t.type==="coco")re(140,.16,"sine",.3,55),ye(.1,.2,400),Dt.puff(s,10,{v:3.4,s:.5}),_n=Math.max(_n,.22);else if(t.type==="bonk"){if(re(260,.2,"square",.1,120),Dt.stars([e.x,2,e.z],8,"#ffd21f",4),r&&navigator.vibrate&&Ji)try{navigator.vibrate(40)}catch{}}else if(t.type==="slip")re(1100,.35,"sine",.16,300),ye(.2,.12,700),Dt.puff([e.x,0,e.z],8,{v:3});else if(t.type==="coin")re(988,.08,"square",.06),re(1319,.22,"square",.06,0,.07),Dt.stars(s,10,"#ffd21f",4),jr(`${z.count}/${z.goal}`,s,"#c6ff1a"),ds++;else if(t.type==="popped")ye(.08,.5,1500,"bandpass",500),re(520,.1,"square",.08,1200),Dt.pop(s,["#ff2f6d","#19c8ff","#ffd02e","#c6ff1a","#ff8a1f"][t.c]),jr(`${z.count}/${z.goal}`,s,"#fff"),Fe=Math.max(Fe,.8);else if(t.type==="starOn")[1175,1568,1976].forEach((a,o)=>re(a,.16,"sine",.06,0,o*.06)),(z.star&&z.star.k!=="star"?!I.tips.box:!I.tips.star)&&(Lp=4);else if(t.type==="star")r&&(ds++,Pe.item=(Pe.item|0)+1),Dt.stars(s,26,"#ffd21f",8),Zi([1047,1319,1568,2093],.06,"triangle",.15),jr(O.star,[s[0],s[1]+.4,0],cn[t.team]),Fe=Math.max(Fe,.9),r&&(I.tips.star=1);else if(t.type==="ready")r&&(Zi([784,988,1319],.07),n.fl=.55);else if(t.type==="tongue")Dt.tongue([e.x,e.y+1.6,e.z-.35*ac(e.team)],s),re(300,.2,"sine",.25,1500),ye(.12,.2,1400);else if(t.type==="quake")_n=Math.max(_n,1),Dt.shock.fire([s[0],.1,s[2]],"#ff6a1f",!1),Dt.puff(s,26,{v:6,up:3,s:.7,a:.8}),Dt.stars(s,14,"#ff6a1f",7),re(70,.7,"sine",.7,28),ye(.7,.5,160,"lowpass",50),Fe=1.3;else if(t.type==="jump")ye(.12,.07,700,"bandpass",1500);else if(t.type==="land")Dt.puff([e.x,0,e.z],6,{v:2});else if(t.type==="dive")ye(.25,.14,500,"bandpass",220),Dt.puff([e.x,0,e.z],6);else if(t.type==="bounce"){let a=Je(t.v/9,.15,1);re(190,.09,"sine",.3*a,80),ye(.035,.13*a,850),Dt.puff(s,4,{v:1.2,s:.28}),z.ball.big&&(_n=Math.max(_n,.35),re(80,.3,"sine",.5,40),Dt.puff(s,12,{v:4,s:.6}))}else if(t.type==="wall")a1(Je(t.v/16,.2,1)),de.court.glassHit(s),Dt.stars(s,4,"#ffffff",2.5);else if(t.type==="net")ye(.16,.2,380),Dt.puff(s,4,{v:1});else if(t.type==="cord")re(240,.14,"triangle",.2,160),ye(.08,.15,700);else if(t.type==="over")ye(.5,.15,900,"bandpass",300);else if(t.type==="point"){k("cnt").className="";let a=gs||t.team===0,o=cn[t.team],l=z.rule.type==="boss",c=t.id<0?O.why[t.why]:t.end?l&&a?O.bossWin:O.match:t.game?O.game:t.why==="double"&&t.team===0&&t.by===0&&!gs?O.yours:O.why[t.why];if(l&&a){let f=hn[z.men.findIndex(d=>d.boss)];f.fl=1.4,f.P.sqv-=3,_n=Math.max(_n,.6)}a&&We.includes(t.id)&&z.men[t.id].team===t.team&&(ds+=2,Pe.winners=(Pe.winners|0)+1),Fs(c,l&&!t.end?`${a?O.names[z.men.find(f=>f.boss).kind]:O.you} -${t.val}`:t.val>1&&!t.end?O.item.x2:t.rally>=12?O.long(t.rally):"",z.many?.9:1.5,o),Fe=Math.max(Fe,a?1.6:.8,t.rally/12),de.court.led(a?"\xA1PALAZO!":"PALAZOO",o,[a?"#0d0e19":"#ffffff"]),Zi(a?t.game?[523,659,784,1047]:[659,784,1047]:[392,330],.09,"triangle",.14),a&&Dt.conf.burst([0,3.4,-1],[...cn,"#ffffff"],t.game?160:60,9);let h=z.men[z.lastId];if(h&&h.team===t.team&&(t.why==="over"||t.why==="back"||/smash|kick|super|dive/.test((h.swing||{}).kind)||t.rally>=14)&&(t.end||z.rule.type==="sets"&&ef>=2)&&!Mo&&Pi.length>60?(Tr={at:Pi.length-1,team:t.team,id:h.id,hit:Math.round((z.t-z.hitAt)*60),wait:.75},ef=0):ef++,h&&t.team===0&&h.team===0&&Pi.length>50){let f=Math.min(30,t.rally)+(/smash|kick/.test((h.swing||{}).kind)?10:0)+(t.why==="over"||t.why==="back"?14:t.why==="double"?4:0)+(z.ball.pow?8:0)+(/super|dive/.test((h.swing||{}).kind)?7:0)+(We.includes(h.id)?10:0)+(t.end?3:0);(!Li||f>=Li.sc)&&(Er={sc:f,at:Pi.length-1,hit:Math.round((z.t-z.hitAt)*60),id:h.id,team:0,wait:.7,txt:/smash|kick/.test((h.swing||{}).kind)&&t.why!=="over"?O.smash:O.why[t.why]})}}else if(t.type==="setup"){Vp(),Pi=[],de.court.led("PALAZOO"),Bs=[],cf=[];let a=z.men[z.serverId],o=`${O.serve}: ${We.includes(a.id)?We.length>1?O.pn[We.indexOf(a.id)]:O.you:O.names[a.kind]}`,l=z.rule.type;i||!/sets|points/.test(l)||(l==="points"?z.played&&Fs(`${z.pts[0]} \u2013 ${z.pts[1]}`,o,.9):z.golden?Fs(O.golden,o,1.4,"#c6ff1a"):z.pts[0]+z.pts[1]?Fs(`${z.label(0)} \u2013 ${z.label(1)}`,o,1):Fs(`${O.game} ${z.games[0]} \u2013 ${z.games[1]}`,o,1.2))}else t.type==="end"&&T1()}z.events.length=0}function o2(i,t){let e=z.men[We[t]],n=ac(e.team),s=z.men.find(f=>f.team===e.team&&f!==e),r=s&&We.includes(s.id);r&&(e.home=e.x>s.x||e.x===s.x&&e.id<s.id?1:-1);let a=Bs[t];if(z.path!==cf[t]&&(cf[t]=z.path,a=null),z.phase==="play"&&z.last===1-e.team&&z.path){let f=z.t-z.hitAt-z.pathT;if(f>.1&&(!a||f>a.t+.05||!a.mine&&f>(a.next||0))){a=Pp[t].choose(z,e,s);let d=Bs[1-t];!a&&r&&t&&!(d&&d.mine)&&(a=Pp[t].choose(z,e,null)),a=a||{mine:!1,t:f+.2,next:f+.15}}}else a=null;if(Bs[t]=a,i.ax=i.mx,i.az=i.mz,z.size===1&&z.sk<.7&&z.phase==="play"&&z.last===e.team&&!i.mx&&!i.mz){let f=-e.x,d=7.4*n-e.z,u=Math.hypot(f,d);return u>.5&&(i.mx=f/u*.75,i.mz=d/u*.75),i}if(!a||!a.mine||e.stun>0)return i;let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l),h=Math.hypot(i.mx,i.mz),p=z.sk<.4?.62:z.sk<.7?.45:.3;if(h>.3&&c>.15)(o*i.mx+l*i.mz)/c/h>.35&&(i.mx+=(o/c*h-i.mx)*p,i.mz+=(l/c*h-i.mz)*p);else if(h<=.3&&c>.12&&c<(z.sk<.4?3:1.4)){let f=Math.min(1,c/.5)*(z.sk<.4?.85:.6);i.mx=o/c*f,i.mz=l/c*f}if(e.want&&c<1.3&&c>.1){let f=Math.min(1,c/.4);i.mx=o/c*f,i.mz=l/c*f}return i}function l2(i){let t=z.phase==="play"&&!i,e=z.t-z.hitAt-z.pathT;Dt.p.forEach((s,r)=>{if(r>=We.length){s.spot.visible=s.aim.visible=s.arrow.visible=!1;return}let a=z.men[We[r]],o=Bs[r],l=ac(a.team),c=s.u,h=t&&o&&o.mine;c.a.value+=((h?1:0)-c.a.value)*.3,s.spot.visible=c.a.value>.02,h&&(s.spot.position.x=o.x,s.spot.position.z=o.z,c.k.value=Je((o.t-e)/1.1,0,1),c.st.value=o.smash?1:0,c.c.value.set(o.smash?"#ff2f6d":s.c));let p=!i&&a.want&&(z.phase==="play"||z.phase==="serve"&&z.serverId===a.id);if(s.aim.visible=!!p,p){let f=Je(a.charge/.55,0,1),d=z.phase==="serve",u=Math.sign(z.boxX);s.aim.position.x=d?u*Je(3+a.ax*u*2.1,.8,5.2):(a.ax||0)*6.6*.85,s.aim.position.z=-l*(d?5.6+f*1.5:a.want==="lob"?a.az*l<-.45?2.3:10.6:9.2+f*1.6),s.au.a.value=.9,s.au.c.value.set(f>=1?"#c6ff1a":"#ffffff"),s.aim.scale.setScalar(.95-f*.3)}s.arrow.visible=!i&&z.phase!=="end",s.arrow.position.set(a.x,a.y+hn[a.id].top+.42+Math.sin(Mn*5)*.07,a.z)});let n=t&&z.path&&z.path.land&&z.bounces===0&&!z.ball.hid&&z.path.land.t>e;Dt.land.visible=!!n,n&&(Dt.land.position.x=z.path.land.p[0],Dt.land.position.z=z.path.land.p[2],Dt.lu.a.value=.85,Dt.lu.c.value.set(z.last?"#ff2f6d":"#ffffff"))}function c2(i){if(We.length>1){k("tip").hidden=!0;return}let t=z.men[0],e=I.tips,n=Bs[0],s="";z.phase==="serve"&&z.serverId===0&&!e.serve&&z.phaseT>.4?s="serve":z.phase==="play"&&n&&n.mine&&(e.hit|0)<6?s=Math.hypot(n.x-t.x,n.z-t.z)>1.2?"move":"hit":z.phase==="play"&&t.energy>=100&&!e.pow?s="pow":z.star&&Lp>0?(Lp-=i,s=z.star.k==="star"?"star":"box"):z.phase==="play"&&(e.hit|0)>=6&&(e.hit|0)<10&&n&&n.mine&&(s="aim"),Ep-=i,s!==Dp&&(s||Ep<0)&&(Dp=s,Ep=.9,k("tip").hidden=!s,s&&(k("tip").textContent=O.tip[s][Ji?0:1]))}var p1=()=>({q:{p:z.ball.p.slice(),v:z.ball.v.slice(),big:z.ball.big,hid:z.ball.hid,pow:z.ball.pow,team:z.ball.team,held:z.ball.held,out:z.ball.out},m:z.men.map((i,t)=>({x:i.x,y:i.y,z:i.z,vx:i.vx,vz:i.vz,want:i.want,ch:i.charge,hitT:i.hitT,swing:i.swing,dive:i.dive,stun:i.stun,mood:z.phase==="point"?i.mood:0,sup:i.sup,fast:i.fast,cast:na[t],sz:i.sz,slip:i.slip})),haz:z.haz.length?z.haz.map(i=>({...i})):[],coins:z.coins.map(i=>({...i})),tgts:z.tgts.map(i=>({...i})),gz:z.gz.map(i=>({...i})),wave:z.wave&&{d:z.wave.d,x:z.wave.x,t:z.wave.t},fuse:z.fuse,heat:z.phase==="play"?z.heat:0,mut:z.mut,fx:z.fx.length?z.fx.map(i=>({...i})):[],star:z.star&&{...z.star}}),h2=(i,t,e)=>{let n=(r,a)=>r+(a-r)*e,s=Math.hypot(i.q.p[0]-t.q.p[0],i.q.p[2]-t.q.p[2])<2;return{...i,q:{...i.q,p:s?i.q.p.map((r,a)=>n(r,t.q.p[a])):i.q.p},m:i.m.map((r,a)=>{let o=t.m[a];return{...r,x:n(r.x,o.x),y:n(r.y,o.y),z:n(r.z,o.z),hitT:o.hitT>r.hitT?n(r.hitT,o.hitT):r.hitT}})}};function u2(){let i=Tr;Tr=null;let t=Pi.slice(),e=Math.max(0,i.at-i.hit);Zt={fr:t,t:Math.max(0,e-62),hit:e,end:Math.min(t.length-1,i.at+34),id:i.id,team:i.team,ang:Math.random()<.5?1:-1},k("hud").classList.add("re"),k("rep").hidden=k("skip").hidden=!1,k("say").className="",Dt.trail.clear(),Ri(null),ye(.4,.2,1200,"bandpass",300),kn=null}function A1(){Zt&&(Zt=null,k("hud").classList.remove("re"),k("rep").hidden=k("skip").hidden=!0,Dt.trail.clear(),kn=null,Ri("play",Wl[de.court.name].tr))}function Vp(){let i=Er;if(Er=null,!i)return;let t=Math.max(0,i.at-i.hit),e=Math.max(0,t-115),n=Math.min(Pi.length-1,i.at+40);t-e<20||n-t<10||(Li={...i,fr:Pi.slice(e,n+1),hit:t-e,ang:Math.random()<.5?1:-1})}function f2(i,t){!i||!t||(t.m.some((e,n)=>e.hitT<i.m[n].hitT-.05)&&qu(.6,.9),i.q.v[1]<-1&&t.q.v[1]>.5&&t.q.p[1]<.8&&(re(190,.09,"sine",.2,80),ye(.035,.08,850)))}var hf=()=>{Zt={...Li,t:0,end:Li.fr.length-2,loop:1,team:0},Dt.trail.clear(),Dt.conf.clear(),kn=null},li=null,uf=null,zp=!!(window.claude&&window.claude.use),m1=()=>typeof MediaRecorder=="function"&&!!HTMLCanvasElement.prototype.captureStream;zp&&window.claude.use("downloads").then(i=>{uf=i,ue==="clip"&&sa()}).catch(()=>{});function sa(i=""){let t=!zp||!!uf;k("gM").hidden=!!li||!m1()||!t,k("gM").disabled=!!un,k("gM").textContent=un?O.clipRec:O.clipMake,k("gB").hidden=!!un,k("gR").hidden=!li;let e=!1;try{e=!!(li&&!zp&&navigator.canShare&&navigator.canShare({files:[li]}))}catch{}k("gX").hidden=!e,k("gP").textContent=i||(m1()&&t?"":O.clipNo),k("gP").hidden=!k("gP").textContent}function R1(){Li&&(zs("clip"),li=null,la(E1()),Dt.hide(),Dt.cup.visible=!1,hf(),Ri("play",Wl[de.court.name].tr),sa())}function C1(){un||(Zt=null,zs("end"),la(Yn.list),Dt.hide(),Dt.cup.visible=Yn.last,kn=null,Ri("menu"))}function P1(){if(un||!Li)return;let i=Xt("canvas");i.width=720,i.height=1280;let t=i.getContext("2d"),e=i.captureStream(30),n=l1();n&&e.addTrack(n.track);let s=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(o=>MediaRecorder.isTypeSupported(o)),r;try{r=new MediaRecorder(e,{mimeType:s,videoBitsPerSecond:7e6})}catch{n&&n.end(),sa(O.clipFail);return}let a=[];un={x:t,cv:i,mr:r,out:0},r.ondataavailable=o=>{o.data&&o.data.size&&a.push(o.data)},r.onstop=()=>{n&&n.end(),e.getTracks().forEach(c=>c.stop()),un=null,de.force=null,de.size(),document.body.classList.remove("film"),kn=null;let o=/mp4/.test(r.mimeType||s)?"mp4":"webm",l=new Blob(a,{type:"video/"+o});li=l.size>2e3?new File([l],`palazoo.${o}`,{type:"video/"+o}):null,ue==="clip"&&(hf(),sa(li?"":O.clipFail))},de.force=[720,1280],de.size(),document.body.classList.add("film"),hf(),I1(),r.start(250),sa()}function I1(){let{x:i,out:t}=un,e=720,n=1280,s=Zt?Zt.t-Zt.hit:0;t?(un.last||(un.last=Xt("canvas"),un.last.width=e,un.last.height=n,un.last.getContext("2d").drawImage(un.cv,0,0)),i.drawImage(un.last,0,0)):i.drawImage(de.R.domElement,0,0,e,n);let r=(o,l,c,h,p=-.12)=>{i.save(),i.translate(e/2,l),i.transform(1,0,p,1,0,0),i.font=`400 ${c}px "Anton", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";let f=i.measureText(o).width,d=Math.min(1,640/f);if(i.scale(d,d),i.lineWidth=c*.16,i.strokeStyle="#0d0e19",i.strokeText(o,0,0),Array.isArray(h)){let u=o.slice(0,4),v=i.measureText(u).width;i.textAlign="left",i.fillStyle=h[0],i.fillText(u,-f/2,0),i.fillStyle=h[1],i.fillText(o.slice(4),-f/2+v,0)}else i.fillStyle=h,i.fillText(o,0,0);i.restore()},a=["#ffffff","#c6ff1a"];if(t){let o=Math.min(1,t/.18);i.fillStyle=`rgba(13,14,25,${.62*o})`,i.fillRect(0,0,e,n),r("PALAZOO",560,190*(1.5-.5*o),a),r(O.names[z.men[Li.id].kind].toUpperCase(),730,76,"#19c8ff")}else r("PALAZOO",96,74,a),s>0&&r(Li.txt.toUpperCase(),270,128*(1+.7*Math.max(0,1-s/5)),"#c6ff1a")}async function d2(){if(li)try{if(uf)await uf.save({filename:li.name,data:li});else{let i=URL.createObjectURL(li),t=Xt("a");t.href=i,t.download=li.name,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e4)}sa(O.clipOk)}catch(i){sa(i&&i.code==="declined"?"":O.clipFail)}}async function p2(){try{await navigator.share({files:[li],title:"Palazoo"})}catch{}}var mo=new U,go=new U,us={p:new U,t:new U,f:40};function m2(i,t){let{cam:e,W:n,H:s}=de,r=n/s,a=Je((1.2-r)/.7,0,1),o=40,l=0,c=0,h=5,p=(u,v,m,g)=>{let _={x:0,y:0,w:n,h:s};if(ue==="pick"||ue==="liga"){let y=k(ue==="pick"?"card":"lK").getBoundingClientRect();_=y.width<n-4?{x:0,y:0,w:n-y.width,h:s}:{x:0,y:0,w:n,h:s-y.height}}if(ue==="home"&&(_=r>1?{x:n*.4,y:0,w:n*.6,h:s}:{x:0,y:s*.2,w:n,h:s*.47}),ue==="end"){let y=k("eC").getBoundingClientRect();_=r>1?{x:0,y:s*.1,w:y.left,h:s*.9}:{x:0,y:s*.08,w:n,h:y.top-s*.08}}o=30;let b=Math.tan(o*Math.PI/360),M=Math.max(v/(2*b)*(s/_.h),m/(2*b)*(s/_.w));l=n/2-(_.x+_.w/2),c=s/2-(_.y+_.h/2);let E=Math.sin(Mn*.25)*.16;mo.set(Math.sin(E)*M,g-.42,u+Math.cos(E)*M),go.set(0,g,u)};if(ue==="home")p(3.5,3.7,6.5,1.25);else if(ue==="pick"||ue==="liga")p(3.5,3,2.7,1.24);else if(ue==="end")p(3.5,3.7,Yn.last?5.2:4,1.25);else if(ue==="vs"){let u=Math.min(1,wo/2.6),v=u*u*(3-2*u);mo.set(Math.sin(1.1-v*1.1)*15,5+v*5,Math.cos(1.1-v*1.1)*21),go.set(0,1,0),o=42,h=60}else if(Zt){let u=t.m[Zt.id],v=t.q.p,m=Zt.ang,g=ac(Zt.team),_=Zt.t<Zt.hit+7;if(_!==Zt.pre&&(Zt.pre=_,kn=null),_){let b=1-Je((Zt.t-Zt.hit+60)/60,0,1);mo.set(Je(u.x+m*(1.7+b),-5.8,5.8),1.15+Je(v[1]*.1,0,.5),u.z-g*(4.1+b*1.6-a*.4)),go.set(u.x-m*.25,1.55+u.y*.6+Je(v[1]-2,0,3)*.16,u.z),o=40+a*11,h=kn?7:99}else{mo.set(Je(u.x+m*(4.6-a*2.9),-5.9,5.9),1.5+Je(v[1]*.16,0,1.2),u.z+g*(Math.abs(u.z)>9?-3.4:3.6));let b=Je(1-Math.hypot(v[0]-u.x,v[2]-u.z)/9,.15,.5);go.set(u.x*(1-b)+v[0]*b,1.1+u.y*.45+Je(v[1]-1,0,4)*.3,u.z*(1-b)+v[2]*b),o=54+a*9,h=kn?3.5:99}}else{let u=gs?0:We.reduce((M,E)=>M+t.m[E].x,0)/We.length,v=t.m[0],m=t.q.p,g=Je(u*.3+m[0]*.1,-2.6,2.6)*(1+a*.7);ps=Math.max(0,ps-i*2.2);let _=Je(Math.max(v.z,!gs&&t.m.length>2?t.m[1].z-(We.length>1?0:.6):gs&&t.m.length>2?t.m[1].z-.6:0)+10.6,We.length>1?18.8:17.2,21.8),b=Je((m[1]-3.2)*.16,0,.7);o=40+a*13-ps*1.8+(z.mut==="giant"?4:0),QS+=i,mo.set(g,6.7+(_-17.2)*.2+a*8.7+(gs?2.2:0),_+a*3.2+a*(21.8-_)*.7),go.set(g*.82,.35-a*.5+b*(1-a),_-23.2+a*1.6),c=-s*.012+a*s*(.11+Je((740-s)/100,0,1)*.012),h=6}kn||(kn=1,h=1e4);let f=1-Math.exp(-h*i);us.p.lerp(mo,f),us.t.lerp(go,f),us.f+=(o-us.f)*f,_n=Math.max(0,_n-i*2.4);let d=Mo?0:_n*_n*.3;e.position.set(us.p.x+Math.sin(Mn*61)*d,us.p.y+Math.sin(Mn*73)*d,us.p.z),e.up.set(0,1,0),e.lookAt(us.t),Math.abs(e.fov-us.f)>.01&&(e.fov=us.f),e.setViewOffset(n,s,l,c,n,s)}var kp=112/60,g1={zorro:"hombro",lobo:"cruz",gorila:"show",toro:"hombro",rana:"show",camaleon:"hombro",pulpo:"hombro",elefante:"show"},Yu={x:0,y:0,z:3.5,vx:0,vz:0,yaw:0,want:"",hitT:9,swing:null,dive:0,stun:0,mood:0,cast:0,ball:null,phase:"idle",scale:1.34};function g2(i,t){let e=i.q.p,n=z.phase==="point";hn.forEach((s,r)=>{let a=i.m[r],o=s.team?0:Math.PI,l=a.mood&&n&&!Zt&&z.phaseT<1.75,c=o,h=(e[2]-a.z)*(s.team?1:-1),p=(e[0]-a.x)*(s.team?1:-1);i.q.held||(c+=Je(Math.atan2(p,Math.max(.8,h)),-.75,.75)*.7),l&&s.team===0&&(c=Math.PI*2),a.dive>0&&(c=Math.atan2(a.vx,a.vz));let f=Math.atan2(Math.sin(c-s.yaw),Math.cos(c-s.yaw));s.yaw+=f*Math.min(1,t*10);let d=a.swing;d&&(d.fh=d.side*ac(s.team)>0);let u=i.fx.some(m=>m.type==="wind"&&m.team!==s.team)&&s.kind==="elefante"?1:0;s.sz+=(a.sz-s.sz)*Math.min(1,t*8),s.draw(t,{...a,scale:Cu*s.sz,mood:l||Zt?a.mood:0,dance:l&&a.mood>0&&We.includes(r)&&I.dance!=="salto"?I.dance:"",beat:Mn*kp,yaw:s.yaw,ball:e,phase:z.phase==="serve"?"ready":"play",wind:u});let v=Math.hypot(a.vx,a.vz);s.dust-=v*t,s.dust<0&&v>4&&a.y<.05&&(s.dust=1.5,Dt.puff([a.x,0,a.z],1,{v:.6,s:.34,a:.4}))})}var lf=performance.now(),Zu=0,Ap=0,Ju=0,L1=!1,D1=!1;function Wp(i){L1||requestAnimationFrame(Wp);let t=Je((i-lf)/1e3||0,0,.05),e=(i-lf)/1e3;if(lf=i,Xp(t),!Cp&&!un&&!document.hidden&&!Ii&&e<.4&&(Zu+=e,Ap++,Zu>2.5)){let n=Zu/Ap*1e3;Zu=Ap=0,Ju=n>25?Ju+1:0,Ju>=2&&I.q<gp.length-1&&(Ju=0,I.q++,de.q=I.q,zn(),de.size())}}function Xp(i){Mn+=i;let t=null,e=Ii?0:i;if(ue==="vs"&&(wo+=i,wo>(bn==="adv"&&!I.st[Sn]?3.2:2.6)&&(zs("play"),kn=1,ia(),ta(),z.mut?Fs(O.mut[z.mut][0],O.mut[z.mut][1],1.5,"#c6ff1a"):z.gim&&(I.tips["g"+z.gim]|0)<2&&(I.tips["g"+z.gim]=(I.tips["g"+z.gim]|0)+1,Fs(O.gim[z.gim][0],O.gim[z.gim][1],2,"#c6ff1a")))),(ue==="play"||ue==="vs"||ue==="clip")&&z){if(ue==="clip"||ue==="play"&&!Ii){if(Zt){let s=Math.floor(Zt.t);Zt.t+=i*60*(Math.abs(Zt.t-Zt.hit)<16?.3:.8),e=i*.5;let r=Math.floor(Zt.t);r!==s&&f2(Zt.fr[s],Zt.fr[r]),r>=Zt.end&&!Zt.loop?A1():r>=Zt.end&&un?(un.out+=i,e=0,t=Zt.fr[Zt.end],Zt.t=Zt.end,un.out>1.15&&un.mr.state==="recording"&&un.mr.stop()):r>=Zt.end?(hf(),t=Zt.fr[0]):(!Zt.did&&r>=Zt.hit&&(Zt.did=1,qu(.9,.8),Dt.stars(Zt.fr[r].q.p,14,cn[Zt.team],6),Zt.loop&&Dt.conf.burst([0,3.4,0],[...cn,"#ffffff","#c6ff1a"],70,9)),t=h2(Zt.fr[r],Zt.fr[r+1]||Zt.fr[r],Zt.t-r))}if(!Zt&&ue==="play"){let s=i;bo>0&&(bo-=i,s*=Ip),e=s,Qu+=s;let r=1/120,a=We.length>1?[Sp(0),Sp(1)]:[Qg()];a.some(l=>l.start)&&sc(!0);let o=!1;for(a.forEach(o2);Qu>=r&&ue==="play";){Qu-=r,c1++,o=!0;for(let l=0;l<na.length;l++)na[l]=Math.max(0,na[l]-r);z.step(r,z.men.map((l,c)=>rc[c]?rc[c].think(z,r):a[We.indexOf(c)])),c1%2===0&&(z.phase==="play"||z.phase==="point")&&(Pi.push(p1()),Pi.length>420&&(Pi.shift(),Tr&&Tr.at--,Er&&Er.at--)),z.events.length&&a2()}{let l=z.men[0];l.want&&l.charge>.55&&!nf&&(nf=1,re(1175,.09,"sine",.07,1568)),l.want||(nf=0)}ue==="play"&&(ta(),c2(s),Er&&(Er.wait-=i)<0&&Vp(),Tr&&(Tr.wait-=i)<0&&u2())}}ue!=="end"&&(t||(t=p1()),Zt&&Zt.loop&&(t={...t,star:null}),g2(t,e),Dt.drawBall(t.q,e,{cam:de.cam.position,mine:t.q.team===0,trail:t.q.team===0&&!gs?I.trail:"",over:z.phase==="point",fat:t.mut==="fat",heat:t.heat}),Dt.drawStar(t.star,e),Dt.drawToys(t,e,de.court.name),Dt.drawGim(t,e),Dt.drawBomb(t.q,t,e),Dt.field(t.fx,t.m.map((s,r)=>({...s,kind:z.men[r].kind})),e,t.mut),l2(!!Zt||ue!=="play"))}if(ue==="play"&&!Ii&&!Zt&&z&&(Kr.rush=1+z.heat*.3,z.fuse>0&&z.phase==="play"&&(h1-=i)<0&&(h1=Je(z.fuse/8,.09,.55),re(z.fuse<2?1400:1e3,.035,"square",.07)),Fn&&(Fn.t-=i,(Fn.n-=i)<0&&Fn.t>0&&(Fn.n=.075,Fn.i=(Fn.i+1)%ar.length,k("sB").textContent=O.mut[ar[Fn.i]][0],re(500+Fn.i*60,.04,"square",.06)),Fn.t<=0&&(Fn=null,ta.k="",ta(),Fs(O.mut[z.mut][0],O.mut[z.mut][1],1.5,"#c6ff1a"),Zi([659,784,1047],.07,"triangle",.16)))),ue==="map")return;if(tf>0&&(tf-=i,tf<=0&&(k("say").className="")),ue==="home"){let s=hn.length;hn.forEach((r,a)=>{let o=(a-(s-1)/2)*1.55,l=Mn+a*1.7,c=l%7;r.draw(i,{...Yu,x:o,z:3.5-Math.abs(a-1.5)*.5,yaw:-o*.1,mood:c<1.1?1:0,gaze:[Math.sin(l*.7)*.35,Math.sin(l*.5)*.12-.05],pose:c<1.1?"":c>4&&c<4.6?"fh0":c>=4.6&&c<4.9?"fh2":c>5.2?"reta":g1[r.kind]})})}else if((ue==="pick"||ue==="liga")&&hn[0]){let s=hn[0],r=ue==="pick"&&fs===3?xo||I.dance:"";s.joy=Math.max(0,(s.joy||0)-i),r?s.draw(i,{...Yu,yaw:0,mood:1,dance:r==="salto"?"":r,beat:Mn*kp}):s.draw(i,{...Yu,yaw:Math.sin(Mn*.6)*.55,mood:s.joy>0?1:0,gaze:[Math.sin(Mn*.9)*-.3,-.05],pose:s.joy>0?"":Mn%10<5?g1[s.kind]:Mn%10<5.6?"fh0":Mn%10<6?"fh2":"reta"})}else if(ue==="end"){Yn.t+=i;let s=hn.length;hn.forEach((r,a)=>{let o=s>1?(a?1:-1)*(Yn.last?1.55:.95):Yn.last?-1.2:0;r.draw(i,{...Yu,x:o,yaw:0,mood:1,dance:Yn.dance,beat:Mn*kp})}),Yn.last&&(Dt.cup.position.set(s>1?0:1,.35+Math.sin(Mn*2)*.06,3.6),Dt.cup.rotation.y=Mn*1.1,Dt.cup.scale.setScalar(1.15),Math.random()<i*26&&Dt.glow.add([Dt.cup.position.x+(Math.random()-.5)*1.4,.4+Math.random()*1.8,3.9],[0,.4,0],.6,.3,[1.5,1.4,1],[1.6,1,.2])),Yn.win&&Math.random()<i*1.6&&Dt.conf.burst([(Math.random()-.5)*8,5,1],[...cn,"#ffffff","#7a5cff"],30,7)}if(Ii){de.render(0);return}m2(i,t),Fe=Math.max(0,Fe-i*.7),Fe>.15&&de.court.cheer(Math.min(1,Fe*.75)),r1(/play|end|clip/.test(ue)?.15+Math.min(1,Fe*.6):.06,0),de.court.tick(i,Mn),Dt.tick(Zt?i*.5:ue==="play"?e:i),ic=Math.max(0,ic-i*3);let n=de.fin.uniforms;n.fl.value=ic*.5,n.sp.value=Mo?0:bo>.15?.4:ps*.35,D1||de.render(i),un&&I1()}function sc(i){ue!=="play"||Ii===i||(Ii=i,k("dPause").hidden=!i,Zr(),wp(i?.25:1),i?k("dC").focus():document.activeElement&&document.activeElement.blur())}var N1=()=>{bn==="adv"?yo(!0):bn==="liga"?_o():wr()};function x2(){return k("dDay").hidden?k("dHow").hidden?ue==="play"?(sc(!Ii),!0):ue==="pick"?(N1(),!0):ue==="map"||ue==="liga"?(wr(),!0):ue==="clip"?(C1(),!0):!1:(k("dHow").hidden=!0,!0):(k("dDay").hidden=!0,!0)}(async()=>{ia(),k("ld").textContent=O.load;let i=k("bar").firstChild,t=n=>{i.style.width=n+"%"},e=()=>new Promise(n=>setTimeout(n,16));k("logo").replaceChildren(...[..."PALAZOO"].map(n=>Xt("b","",n))),document.body.classList.toggle("touch",Ji);try{await Promise.race([Promise.all([Eg("animales.json"),document.fonts?Promise.all([document.fonts.load('40px "Anton"'),document.fonts.load("600 16px Barlow")]).catch(()=>{}):0]),new Promise(s=>setTimeout(s,2e4))]),t(45),await e(),de=new Uu(k("c"),I.q),Dt=new Hu(de),de.size(),Kr.mute=I.mute,t(60),await e(),y1(ea[0]),t(80),await e(),jg(k("c"),{live:()=>ue==="play"&&!Ii,any:()=>(Kl(),Zt?(A1(),!0):!1),esc:x2}),wr(),t(100),addEventListener("resize",()=>{de.size(),kn=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&sc(!0),s1(document.hidden)});let n=(s,r)=>{k(s).onclick=()=>{ms(),r()}};n("hCup",()=>{I.st[0]?yo():(bn="adv",Sn=0,Qr())}),n("mBack",wr),n("mP",()=>{M1(Sn)&&Qr()}),n("mC",()=>rf("adv")),n("hQuick",()=>rf("quick")),n("pBack",N1),n("pGo",()=>{Os(vo||I.who)&&(bn==="adv"?yo(!0):bn==="liga"?_o():Qr())}),n("hLiga",_o),n("lBack",wr),n("lP",Qr),n("lC",()=>rf("liga")),n("eV",R1),n("gB",C1),n("gM",P1),n("gS",d2),n("gX",p2),n("hDay",i2),n("yC",()=>{k("dDay").hidden=!0}),n("hDuo",()=>{I.duo=aa()?0:1,zn(),sf()}),addEventListener("gamepadconnected",()=>{ue==="home"&&sf()}),n("hHow",()=>{k("dHow").hidden=!1,k("oC").focus()}),n("oC",()=>{k("dHow").hidden=!0});for(let s of["hSnd","dS"])n(s,()=>{I.mute=!I.mute,i1(I.mute),zn(),ia()});n("hLang",()=>{let s=Object.keys(jl);I.lang=s[(s.indexOf(I.lang)+1)%s.length],zn(),ia(),Gp(),sf()}),n("bPause",()=>sc(!0)),n("dC",()=>sc(!1)),n("dQ",()=>{if(k("dPause").hidden=!0,wp(1),bn==="liga"){let s=yp(I.cup,!1);I.cup=s.cup,I.run=0,of=s.d,zn()}Fp(bn==="adv"?()=>yo(!0):bn==="liga"?_o:wr)}),n("eM",()=>Fp(bn==="adv"?()=>yo():bn==="liga"?_o:wr)),n("mate",()=>{let s=Rp.filter(r=>Os(r)&&r!==I.who);I.mate=s[(s.indexOf(I.mate)+1)%s.length],zn(),Ci()}),k("vs").onclick=()=>{wo>.3&&(wo=9)},k("hud").addEventListener("pointerdown",()=>Kl()),addEventListener("pointerdown",Kl,{once:!0}),Xp(.016),await e(),k("load").hidden=!0,requestAnimationFrame(Wp)}catch(n){k("ld").textContent=I.lang==="es"?"Este navegador no puede mostrar gr\xE1ficos 3D.":"This browser cannot show 3D graphics.",console.error(n)}})();window.PZ={level(i){bn="adv",Sn=i,Qr()},toMap:yo,toPick:rf,toLiga:_o,toClip:R1,record:P1,home:wr,get best(){return Li},get film(){return un},get vid(){return li},get spin(){return Fn},get M(){return z},get mode(){return ue},get replay(){return Zt},get plan(){return Bs[0]},get plans(){return Bs},get hum(){return We},get stage(){return de},get views(){return hn},tin:ho,save:I,step:Xp,start:Qr,finish:T1,get bots(){return rc},auto(i){rc[0]=new to(0,i)},get mg(){return Dt},hold(i){L1=i,i||(lf=performance.now(),requestAnimationFrame(Wp))},set nodraw(i){D1=i}};})();
