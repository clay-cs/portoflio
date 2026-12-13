(()=>{var Mc=0,il=1,Sc=2;var sl=1,bc=2,vn=3,Rn=0,Ft=1,Qt=2,hn=0,ai=1,er=2,rl=3,al=4,Ec=5,Xn=100,Tc=101,wc=102,Ac=103,Rc=104,Cc=200,Pc=201,Ic=202,Lc=203,Fr=204,Or=205,Dc=206,Uc=207,Nc=208,Fc=209,Oc=210,Bc=211,zc=212,Hc=213,kc=214,ua=0,da=1,fa=2,oi=3,pa=4,ma=5,ga=6,_a=7,ol=0,Vc=1,Gc=2,Ln=0,xa=1,va=2,ya=3,ji=4,Ma=5,Sa=6,ba=7;var ll=300,di=301,fi=302,Ea=303,Ta=304,tr=306,Bi=1e3,Wn=1001,Br=1002,zt=1003,Wc=1004;var nr=1005;var an=1006,wa=1007;var Jn=1008;var un=1009,cl=1010,hl=1011,es=1012,Aa=1013,$n=1014,dn=1015,Ht=1016,Ra=1017,Ca=1018,ts=1020,ul=35902,dl=35899,fl=1021,pl=1022,jt=1023,zi=1026,ns=1027,Pa=1028,Ia=1029,ml=1030,La=1031;var Da=1033,ir=33776,sr=33777,rr=33778,ar=33779,Ua=35840,Na=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,Ha=37496,ka=37808,Va=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Za=37815,Ja=37816,$a=37817,Ka=37818,Qa=37819,ja=37820,eo=37821,to=36492,no=36494,io=36495,so=36283,ro=36284,ao=36285,oo=36286;var Cs=2300,zr=2301,Ur=2302,Yo=2400,Zo=2401,Jo=2402;var Xc=3200,qc=3201;var gl=0,Yc=1,Dn="",xt="srgb",li="srgb-linear",Ps="linear",Ze="srgb";var ri=7680;var $o=519,Zc=512,Jc=513,$c=514,_l=515,Kc=516,Qc=517,jc=518,eh=519,Ko=35044;var xl="300 es",rn=2e3,Is=2001;var Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=1234567,Ts=Math.PI/180,Hi=180/Math.PI;function is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function vl(i,e){return(i%e+e)%e}function Hh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function kh(i,e,t){return i!==e?(t-i)/(e-i):0}function ws(i,e,t){return(1-t)*i+t*e}function Vh(i,e,t,n){return ws(i,e,1-Math.exp(-t*n))}function Gh(i,e=1){return e-Math.abs(vl(i,e*2)-e)}function Wh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yh(i,e){return i+Math.random()*(e-i)}function Zh(i){return i*(.5-Math.random())}function Jh(i){i!==void 0&&(Yl=i);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $h(i){return i*Ts}function Kh(i){return i*Hi}function Qh(i){return(i&i-1)===0&&i!==0}function jh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tu(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var en={DEG2RAD:Ts,RAD2DEG:Hi,generateUUID:is,clamp:He,euclideanModulo:vl,mapLinear:Hh,inverseLerp:kh,lerp:ws,damp:Vh,pingpong:Gh,smoothstep:Wh,smootherstep:Xh,randInt:qh,randFloat:Yh,randFloatSpread:Zh,seededRandom:Jh,degToRad:$h,radToDeg:Kh,isPowerOfTwo:Qh,ceilPowerOfTwo:jh,floorPowerOfTwo:eu,setQuaternionFromProperEuler:tu,normalize:Ut,denormalize:Fi},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*x,I=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let R=Math.sqrt(T),A=Math.atan2(R,f*I);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let M=o*I;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+x*M,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mo=new L,Zl=new on,Fe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],I=s[1],T=s[4],M=s[7],R=s[2],A=s[5],P=s[8];return r[0]=a*x+o*I+l*R,r[3]=a*m+o*T+l*A,r[6]=a*f+o*M+l*P,r[1]=c*x+h*I+u*R,r[4]=c*m+h*T+u*A,r[7]=c*f+h*M+u*P,r[2]=d*x+p*I+g*R,r[5]=d*m+p*T+g*A,r[8]=d*f+p*M+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new Fe;function yl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function th(){let i=ki("canvas");return i.style.display="block",i}var Jl={};function Vi(i){i in Jl||(Jl[i]=!0,console.warn(i))}function nh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $l=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nu(){let i={enabled:!0,workingColorSpace:li,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[li]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:$l,fromXYZ:Kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:$l,fromXYZ:Kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var We=nu();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Si,Hr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Si===void 0&&(Si=ki("canvas")),Si.width=e.width,Si.height=e.height;let s=Si.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ki("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(An(t[n]/255)*255):t[n]=An(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iu=0,Gi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bo(s[a].image)):r.push(bo(s[a]))}else r=bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var su=0,Eo=new L,Rt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=an,a=Jn,o=jt,l=un,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=is(),this.name="",this.source=new Gi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=ll;Rt.DEFAULT_ANISOTROPY=1;var je=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(p+1)/2,R=(f+1)/2,A=(h+d)/4,P=(u+x)/4,N=(g+m)/4;return T>M&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=P/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=N/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=N/r),this.set(n,s,r,t),this}let I=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(I)<.001&&(I=1),this.x=(m-g)/I,this.y=(u-x)/I,this.z=(d-h)/I,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Rt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vt=class extends kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ls=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),fr.subVectors(this.max,xs),bi.subVectors(e.a,xs),Ei.subVectors(e.b,xs),Ti.subVectors(e.c,xs),On.subVectors(Ei,bi),Bn.subVectors(Ti,Ei),ti.subVectors(bi,Ti);let t=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-ti.z,ti.y,On.z,0,-On.x,Bn.z,0,-Bn.x,ti.z,0,-ti.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-ti.y,ti.x,0];return!To(t,bi,Ei,Ti,fr)||(t=[1,0,0,0,1,0,0,0,1],!To(t,bi,Ei,Ti,fr))?!1:(pr.crossVectors(On,Bn),t=[pr.x,pr.y,pr.z],To(t,bi,Ei,Ti,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sn=[new L,new L,new L,new L,new L,new L,new L,new L],tn=new L,dr=new xn,bi=new L,Ei=new L,Ti=new L,On=new L,Bn=new L,ti=new L,xs=new L,fr=new L,pr=new L,ni=new L;function To(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ni.fromArray(i,r);let o=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=e.dot(ni),c=t.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ru=new xn,vs=new L,wo=new L,Pn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ru.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(wo)),this.expandByPoint(vs.copy(e.center).sub(wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bn=new L,Ao=new L,mr=new L,zn=new L,Ro=new L,gr=new L,Co=new L,Wi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ao.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(Ao);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mr),o=zn.dot(this.direction),l=-zn.dot(mr),c=zn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ao).addScaledVector(mr,d),p}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,s,r){Ro.subVectors(t,e),gr.subVectors(n,e),Co.crossVectors(Ro,gr);let a=this.direction.dot(Co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,e);let l=o*this.direction.dot(gr.crossVectors(zn,gr));if(l<0)return null;let c=o*this.direction.dot(Ro.cross(zn));if(c<0||l+c>a)return null;let h=-o*zn.dot(Co);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(au,e,ou)}lookAt(e,t,n){let s=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Hn.crossVectors(n,Gt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Hn.crossVectors(n,Gt)),Hn.normalize(),_r.crossVectors(Gt,Hn),s[0]=Hn.x,s[4]=_r.x,s[8]=Gt.x,s[1]=Hn.y,s[5]=_r.y,s[9]=Gt.y,s[2]=Hn.z,s[6]=_r.z,s[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],I=n[3],T=n[7],M=n[11],R=n[15],A=s[0],P=s[4],N=s[8],E=s[12],S=s[1],D=s[5],B=s[9],k=s[13],W=s[2],Y=s[6],X=s[10],se=s[14],V=s[3],le=s[7],ue=s[11],we=s[15];return r[0]=a*A+o*S+l*W+c*V,r[4]=a*P+o*D+l*Y+c*le,r[8]=a*N+o*B+l*X+c*ue,r[12]=a*E+o*k+l*se+c*we,r[1]=h*A+u*S+d*W+p*V,r[5]=h*P+u*D+d*Y+p*le,r[9]=h*N+u*B+d*X+p*ue,r[13]=h*E+u*k+d*se+p*we,r[2]=g*A+x*S+m*W+f*V,r[6]=g*P+x*D+m*Y+f*le,r[10]=g*N+x*B+m*X+f*ue,r[14]=g*E+x*k+m*se+f*we,r[3]=I*A+T*S+M*W+R*V,r[7]=I*P+T*D+M*Y+R*le,r[11]=I*N+T*B+M*X+R*ue,r[15]=I*E+T*k+M*se+R*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+x*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],I=u*m*c-x*d*c+x*l*p-o*m*p-u*l*f+o*d*f,T=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,M=h*x*c-g*u*c+g*o*p-a*x*p-h*o*f+a*u*f,R=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=t*I+n*T+s*M+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=I*P,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*P,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*f+n*l*f)*P,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*P,e[4]=T*P,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*P,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*P,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*P,e[8]=M*P,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*P,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*f+t*o*f)*P,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*P,e[12]=R*P,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*P,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*P,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,I=l*c,T=l*h,M=l*u,R=n.x,A=n.y,P=n.z;return s[0]=(1-(x+f))*R,s[1]=(p+M)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+f))*A,s[6]=(m+I)*A,s[7]=0,s[8]=(g+T)*P,s[9]=(m-I)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=wi.set(s[0],s[1],s[2]).length(),a=wi.set(s[4],s[5],s[6]).length(),o=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],nn.copy(this);let c=1/r,h=1/a,u=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===rn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Is)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===rn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Is)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wi=new L,nn=new $e,au=new L(0,0,0),ou=new L(1,1,1),Hn=new L,_r=new L,Gt=new L,Ql=new $e,jl=new on,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Xi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lu=0,ec=new L,Ai=new on,En=new $e,xr=new L,ys=new L,cu=new L,hu=new on,tc=new L(1,0,0),nc=new L(0,1,0),ic=new L(0,0,1),sc={type:"added"},uu={type:"removed"},Ri={type:"childadded",child:null},Po={type:"childremoved",child:null},Nt=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ln,n=new on,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Fe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(tc,e)}rotateY(e){return this.rotateOnAxis(nc,e)}rotateZ(e){return this.rotateOnAxis(ic,e)}translateOnAxis(e,t){return ec.copy(e).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tc,e)}translateY(e){return this.translateOnAxis(nc,e)}translateZ(e){return this.translateOnAxis(ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ys,xr,this.up):En.lookAt(xr,ys,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(En),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uu),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,hu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new L,Tn=new L,Io=new L,wn=new L,Ci=new L,Pi=new L,rc=new L,Lo=new L,Do=new L,Uo=new L,No=new je,Fo=new je,Oo=new je,Gn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),sn.subVectors(e,t),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){sn.subVectors(s,t),Tn.subVectors(n,t),Io.subVectors(e,t);let a=sn.dot(sn),o=sn.dot(Tn),l=sn.dot(Io),c=Tn.dot(Tn),h=Tn.dot(Io),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return No.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),No.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Fo,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(e,t,n,s){return sn.subVectors(n,t),Tn.subVectors(e,t),sn.cross(Tn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),sn.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ci.subVectors(s,n),Pi.subVectors(r,n),Lo.subVectors(e,n);let l=Ci.dot(Lo),c=Pi.dot(Lo);if(l<=0&&c<=0)return t.copy(n);Do.subVectors(e,s);let h=Ci.dot(Do),u=Pi.dot(Do);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ci,a);Uo.subVectors(e,r);let p=Ci.dot(Uo),g=Pi.dot(Uo);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Pi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return rc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(rc,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=vl(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bo(a,r,e+1/3),this.g=Bo(a,r,e),this.b=Bo(a,r,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return We.workingToColorSpace(wt.copy(this),e),Math.round(He(wt.r*255,0,255))*65536+Math.round(He(wt.g*255,0,255))*256+Math.round(He(wt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(wt.copy(this),t);let n=wt.r,s=wt.g,r=wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=xt){We.workingToColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,s=wt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(vr);let n=ws(kn.h,vr.h,t),s=ws(kn.s,vr.s,t),r=ws(kn.l,vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Ae;Ae.NAMES=ih;var du=0,In=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=is(),this.name="",this.type="Material",this.blending=ai,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fr,this.blendDst=Or,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ai&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fr&&(n.blendSrc=this.blendSrc),this.blendDst!==Or&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$o&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},St=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new L,yr=new me,fu=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ko&&(e.usage=this.usage),e}};var Ds=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},pu=0,Jt=new $e,zo=new Nt,Ii=new L,Wt=new xn,Ms=new xn,_t=new L,bt=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yl(e)?Us:Ds)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Wt.min,Ms.min),Wt.expandByPoint(_t),_t.addVectors(Wt.max,Ms.max),Wt.expandByPoint(_t)):(Wt.expandByPoint(Ms.min),Wt.expandByPoint(Ms.max))}Wt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_t.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(e,c),_t.add(Ii)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new L,l[N]=new L;let c=new L,h=new L,u=new L,d=new me,p=new me,g=new me,x=new L,m=new L;function f(N,E,S){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[N].add(x),o[E].add(x),o[S].add(x),l[N].add(m),l[E].add(m),l[S].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let N=0,E=I.length;N<E;++N){let S=I[N],D=S.start,B=S.count;for(let k=D,W=D+B;k<W;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let T=new L,M=new L,R=new L,A=new L;function P(N){R.fromBufferAttribute(s,N),A.copy(R);let E=o[N];T.copy(E),T.sub(R.multiplyScalar(R.dot(E))).normalize(),M.crossVectors(A,E);let D=M.dot(l[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,D)}for(let N=0,E=I.length;N<E;++N){let S=I[N],D=S.start,B=S.count;for(let k=D,W=D+B;k<W;k+=3)P(e.getX(k+0)),P(e.getX(k+1)),P(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ac=new $e,ii=new Wi,Mr=new Pn,oc=new L,Sr=new L,br=new L,Er=new L,Ho=new L,Tr=new L,lc=new L,wr=new L,Je=class extends Nt{constructor(e=new bt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ho.fromBufferAttribute(u,e),a?Tr.addScaledVector(Ho,h):Tr.addScaledVector(Ho.sub(t),h))}t.add(Tr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),ii.copy(e.ray).recast(e.near),!(Mr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Mr,oc)===null||ii.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(r).invert(),ii.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],I=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=I,R=T;M<R;M+=3){let A=o.getX(M),P=o.getX(M+1),N=o.getX(M+2);s=Ar(this,f,e,n,c,h,u,A,P,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let I=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Ar(this,a,e,n,c,h,u,I,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],I=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=I,R=T;M<R;M+=3){let A=M,P=M+1,N=M+2;s=Ar(this,f,e,n,c,h,u,A,P,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let I=m,T=m+1,M=m+2;s=Ar(this,a,e,n,c,h,u,I,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mu(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Rn,o),l===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sr),i.getVertexPosition(l,br),i.getVertexPosition(c,Er);let h=mu(i,e,t,n,Sr,br,Er,lc);if(h){let u=new L;Gn.getBarycoord(lc,Sr,br,Er,u),s&&(h.uv=Gn.getInterpolatedAttribute(s,o,l,c,u,new me)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,o,l,c,u,new me)),a&&(h.normal=Gn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Gn.getNormal(Sr,br,Er,d.normal),h.face=d,h.barycoord=u}return h}var cn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function g(x,m,f,I,T,M,R,A,P,N,E){let S=M/P,D=R/N,B=M/2,k=R/2,W=A/2,Y=P+1,X=N+1,se=0,V=0,le=new L;for(let ue=0;ue<X;ue++){let we=ue*D-k;for(let Be=0;Be<Y;Be++){let Ke=Be*S-B;le[x]=Ke*I,le[m]=we*T,le[f]=W,c.push(le.x,le.y,le.z),le[x]=0,le[m]=0,le[f]=A>0?1:-1,h.push(le.x,le.y,le.z),u.push(Be/P),u.push(1-ue/N),se+=1}}for(let ue=0;ue<N;ue++)for(let we=0;we<P;we++){let Be=d+we+Y*ue,Ke=d+we+Y*(ue+1),et=d+(we+1)+Y*(ue+1),qe=d+(we+1)+Y*ue;l.push(Be,Ke,qe),l.push(Ke,et,qe),V+=6}o.addGroup(p,V,E),p+=V,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ct(i){let e={};for(let t=0;t<i.length;t++){let n=pi(i[t]);for(let s in n)e[s]=n[s]}return e}function gu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var Un={clone:pi,merge:Ct},_u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_u,this.fragmentShader=xu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pi(e.uniforms),this.uniformsGroups=gu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ns=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new L,cc=new me,hc=new me,Mt=class extends Ns{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,cc,hc),t.subVectors(hc,cc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Di=1,Gr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mt(Li,Di,e,t);s.layers=this.layers,this.add(s);let r=new Mt(Li,Di,e,t);r.layers=this.layers,this.add(r);let a=new Mt(Li,Di,e,t);a.layers=this.layers,this.add(a);let o=new Mt(Li,Di,e,t);o.layers=this.layers,this.add(o);let l=new Mt(Li,Di,e,t);l.layers=this.layers,this.add(l);let c=new Mt(Li,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fs=class extends Rt{constructor(e=[],t=di,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:hn});r.uniforms.tEquirect.value=t;let a=new Je(s,r),o=t.minFilter;return t.minFilter===Jn&&(t.minFilter=an),new Gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},_n=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vu={type:"move"},qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Os=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xr=class extends Rt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=zt,h=zt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ui=new $e,uc=new $e,Rr=[],dc=new xn,yu=new $e,Ss=new Je,bs=new Pn,zs=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),dc.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),bs.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),uc.multiplyMatrices(n,Ui),Ss.matrixWorld=uc,Ss.raycast(e,Rr);for(let a=0,o=Rr.length;a<o;a++){let l=Rr[a];l.instanceId=r,l.object=this,t.push(l)}Rr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,Pa,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ko=new L,Mu=new L,Su=new Fe,gn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ko.subVectors(n,t).cross(Mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Su.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},si=new Pn,bu=new me(.5,.5),Cr=new L,Zi=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],I=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,f-g,R-I).normalize(),s[1].setComponents(c+a,p+h,f+g,R+I).normalize(),s[2].setComponents(c+o,p+u,f+x,R+T).normalize(),s[3].setComponents(c-o,p-u,f-x,R-T).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,p-d,f-m,R-M).normalize();else if(s[4].setComponents(c-l,p-d,f-m,R-M).normalize(),t===rn)s[5].setComponents(c+l,p+d,f+m,R+M).normalize();else if(t===Is)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);let t=bu.distanceTo(e.center);return si.radius=.7071067811865476+t,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ji=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fc=new $e,Qo=new Wi,Pr=new Pn,Ir=new L,$i=class extends Nt{constructor(e=new bt,t=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;fc.copy(s).invert(),Qo.copy(e.ray).applyMatrix4(fc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);Ir.fromBufferAttribute(u,m),pc(Ir,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Ir.fromBufferAttribute(u,g),pc(Ir,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pc(i,e,t,n,s,r,a){let o=Qo.distanceSqToPoint(i);if(o<t){let l=new L;Qo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ci=class extends Rt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hs=class extends Rt{constructor(e,t,n=$n,s,r,a,o=zt,l=zt,c,h=zi,u=1){if(h!==zi&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ks=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vs=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;I(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(p,2));function I(){let M=new L,R=new L,A=0,P=(t-e)/n;for(let N=0;N<=r;N++){let E=[],S=N/r,D=S*(t-e)+e;for(let B=0;B<=s;B++){let k=B/s,W=k*l+o,Y=Math.sin(W),X=Math.cos(W);R.x=D*Y,R.y=-S*n+m,R.z=D*X,u.push(R.x,R.y,R.z),M.set(Y,P,X).normalize(),d.push(M.x,M.y,M.z),p.push(k,1-S),E.push(g++)}x.push(E)}for(let N=0;N<s;N++)for(let E=0;E<r;E++){let S=x[E][N],D=x[E+1][N],B=x[E+1][N+1],k=x[E][N+1];(e>0||E!==0)&&(h.push(S,D,k),A+=3),(t>0||E!==r-1)&&(h.push(D,B,k),A+=3)}c.addGroup(f,A,0),f+=A}function T(M){let R=g,A=new me,P=new L,N=0,E=M===!0?e:t,S=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let D=g;for(let B=0;B<=s;B++){let W=B/s*l+o,Y=Math.cos(W),X=Math.sin(W);P.x=E*X,P.y=m*S,P.z=E*Y,u.push(P.x,P.y,P.z),d.push(0,S,0),A.x=Y*.5+.5,A.y=X*.5*S+.5,p.push(A.x,A.y),g++}for(let B=0;B<s;B++){let k=R+B,W=D+B;M===!0?h.push(W,W+1,k):h.push(W+1,W,k),N+=3}c.addGroup(f,N,M===!0?1:2),f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $t=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new $e;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(He(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(He(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gs=class extends $t{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qr=class extends Gs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Lr=new L,Vo=new Sl,Go=new Sl,Wo=new Sl,qn=class extends $t{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lr.subVectors(s[0],s[1]).add(s[0]),c=Lr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Go.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Wo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Go.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vo.calc(l),Go.calc(l),Wo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Eu(i,e){let t=1-i;return t*t*e}function Tu(i,e){return 2*(1-i)*i*e}function wu(i,e){return i*i*e}function As(i,e,t,n){return Eu(i,e)+Tu(i,t)+wu(i,n)}function Au(i,e){let t=1-i;return t*t*t*e}function Ru(i,e){let t=1-i;return 3*t*t*i*e}function Cu(i,e){return 3*(1-i)*i*i*e}function Pu(i,e){return i*i*i*e}function Rs(i,e,t,n,s){return Au(i,e)+Ru(i,t)+Cu(i,n)+Pu(i,s)}var Yr=class extends $t{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends $t{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y),Rs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jr=class extends $t{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends $t{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends $t{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(As(e,s.x,r.x,a.x),As(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends $t{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(As(e,s.x,r.x,a.x),As(e,s.y,r.y,a.y),As(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends $t{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(mc(o,l.x,c.x,h.x,u.x),mc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:qr,CatmullRomCurve3:qn,CubicBezierCurve:Yr,CubicBezierCurve3:Zr,EllipseCurve:Gs,LineCurve:Jr,LineCurve3:$r,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Ws,SplineCurve:Qr});var Kt=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let I=f*d-a;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-I,0),x.push(0,0,1),m.push(T/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let I=0;I<o;I++){let T=I+c*f,M=I+c*(f+1),R=I+1+c*(f+1),A=I+1+c*f;p.push(T,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let I=[],T=f/n,M=0;f===0&&a===0?M=.5/t:f===n&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+T*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+M,1-T),I.push(c++)}h.push(I)}for(let f=0;f<n;f++)for(let I=0;I<t;I++){let T=h[f][I+1],M=h[f][I],R=h[f+1][I],A=h[f+1][I+1];(f!==0||a>0)&&p.push(T,M,A),(f!==n-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class i extends bt{constructor(e=new Ws(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new me,h=new L,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(p,2));function x(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),I(),f()}function m(T){h=e.getPointAt(T/t,h);let M=a.normals[T],R=a.binormals[T];for(let A=0;A<=s;A++){let P=A/s*Math.PI*2,N=Math.sin(P),E=-Math.cos(P);l.x=E*M.x+N*R.x,l.y=E*M.y+N*R.y,l.z=E*M.z+N*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let R=(s+1)*(T-1)+(M-1),A=(s+1)*T+(M-1),P=(s+1)*T+M,N=(s+1)*(T-1)+M;g.push(R,A,N),g.push(A,P,N)}}function I(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Iu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var qs=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Et=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jr=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zo:r=e,o=2*t-n;break;case Jo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zo:a=e,l=2*n-t;break;case Jo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,I=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+I*a[c+R]+T*a[l+R]+M*a[u+R];return r}},na=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ia=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case zr:t=this.InterpolantFactoryMethodLinear;break;case Ur:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return Ur}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Lu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ur,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xt.prototype.ValueTypeName="";Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=zr;var Yn=class extends Xt{constructor(e,t,n){super(e,t,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Cs;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="number";var aa=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ys=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Xt{constructor(e,t,n){super(e,t,n)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Cs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="vector";var Nr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},la=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sh=new la,Ki=class{constructor(e){this.manager=e!==void 0?e:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni=new WeakMap,ca=class extends Ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Nr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ni.get(a);u===void 0&&(u=[],Ni.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ki("img");function l(){h(),t&&t(this);let u=Ni.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ni.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Nr.remove(`image:${e}`);let d=Ni.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Ni.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nr.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Zs=class extends Ki{constructor(e){super(e)}load(e,t,n,s){let r=new Rt,a=new ca(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$s=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xo=new $e,gc=new L,_c=new L,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(gc),_c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_c),t.updateMatrixWorld(),Xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var xc=new $e,Es=new L,qo=new L,el=class extends jo{constructor(){super(new Mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Es.setFromMatrixPosition(e.matrixWorld),n.position.copy(Es),qo.copy(n.position),qo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qo),n.updateMatrixWorld(),s.makeTranslation(-Es.x,-Es.y,-Es.z),xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,n.coordinateSystem,n.reversedDepth)}},Ks=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new el}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qi=class extends Ns{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ha=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Qs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var bl="\\[\\]\\.:\\/",Du=new RegExp("["+bl+"]","g"),El="[^"+bl+"]",Uu="[^"+bl.replace("\\.","")+"]",Nu=/((?:WC+[\/:])*)/.source.replace("WC",El),Fu=/(WCOD+)?/.source.replace("WCOD",Uu),Ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),Bu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),zu=new RegExp("^"+Nu+Fu+Ou+Bu+"$"),Hu=["material","materials","bones","map"],tl=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Du,"")}static parseTrackName(e){let t=zu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=tl;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cg=new Float32Array(1);var vc=new $e,js=class{constructor(e,t,n=0,s=1/0){this.ray=new Wi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vc),this}intersectObject(e,t=!0,n=[]){return nl(e,this,n,t),n.sort(yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nl(e[s],this,n,t);return n.sort(yc),n}};function yc(i,e){return i.distance-e.distance}function nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nl(r[a],e,t,!0)}}function Tl(i,e,t,n){let s=ku(n);switch(t){case fl:return i*e;case Pa:return i*e/s.components*s.byteLength;case Ia:return i*e/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case pl:return i*e*3/s.components*s.byteLength;case jt:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Ua:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case to:case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ku(i){switch(i){case un:case cl:return{byteLength:1,components:1};case es:case hl:case Ht:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case $n:case Aa:case dn:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gu(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qu=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,md=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Fd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jd=`#if defined( USE_POINTS_UV )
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
#endif`,ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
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
#endif`,of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ff=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Cf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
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
}`,Kf=`#if DEPTH_PACKING == 3200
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
}`,Qf=`#define DISTANCE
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
}`,jf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#define LAMBERT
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
}`,op=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lp=`#define MATCAP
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
}`,cp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,up=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dp=`#define PHONG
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
}`,fp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Mp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Wu,alphahash_pars_fragment:Xu,alphamap_fragment:qu,alphamap_pars_fragment:Yu,alphatest_fragment:Zu,alphatest_pars_fragment:Ju,aomap_fragment:$u,aomap_pars_fragment:Ku,batching_pars_vertex:Qu,batching_vertex:ju,begin_vertex:ed,beginnormal_vertex:td,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:ad,clipping_planes_pars_vertex:od,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:dd,common:fd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:_d,emissivemap_fragment:xd,emissivemap_pars_fragment:vd,colorspace_fragment:yd,colorspace_pars_fragment:Md,envmap_fragment:Sd,envmap_common_pars_fragment:bd,envmap_pars_fragment:Ed,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Fd,envmap_vertex:wd,fog_vertex:Ad,fog_pars_vertex:Rd,fog_fragment:Cd,fog_pars_fragment:Pd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Ld,lights_lambert_fragment:Dd,lights_lambert_pars_fragment:Ud,lights_pars_begin:Nd,lights_toon_fragment:Od,lights_toon_pars_fragment:Bd,lights_phong_fragment:zd,lights_phong_pars_fragment:Hd,lights_physical_fragment:kd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Gd,lights_fragment_maps:Wd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Jd,map_fragment:$d,map_pars_fragment:Kd,map_particle_fragment:Qd,map_particle_pars_fragment:jd,metalnessmap_fragment:ef,metalnessmap_pars_fragment:tf,morphinstance_vertex:nf,morphcolor_vertex:sf,morphnormal_vertex:rf,morphtarget_pars_vertex:af,morphtarget_vertex:of,normal_fragment_begin:lf,normal_fragment_maps:cf,normal_pars_fragment:hf,normal_pars_vertex:uf,normal_vertex:df,normalmap_pars_fragment:ff,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:_f,opaque_fragment:xf,packing:vf,premultiplied_alpha_fragment:yf,project_vertex:Mf,dithering_fragment:Sf,dithering_pars_fragment:bf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:Tf,shadowmap_pars_fragment:wf,shadowmap_pars_vertex:Af,shadowmap_vertex:Rf,shadowmask_pars_fragment:Cf,skinbase_vertex:Pf,skinning_pars_vertex:If,skinning_vertex:Lf,skinnormal_vertex:Df,specularmap_fragment:Uf,specularmap_pars_fragment:Nf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Of,transmission_fragment:Bf,transmission_pars_fragment:zf,uv_pars_fragment:Hf,uv_pars_vertex:kf,uv_vertex:Vf,worldpos_vertex:Gf,background_vert:Wf,background_frag:Xf,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:Zf,cube_frag:Jf,depth_vert:$f,depth_frag:Kf,distanceRGBA_vert:Qf,distanceRGBA_frag:jf,equirect_vert:ep,equirect_frag:tp,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:sp,meshbasic_frag:rp,meshlambert_vert:ap,meshlambert_frag:op,meshmatcap_vert:lp,meshmatcap_frag:cp,meshnormal_vert:hp,meshnormal_frag:up,meshphong_vert:dp,meshphong_frag:fp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:xp,points_frag:vp,shadow_vert:yp,shadow_frag:Mp,sprite_vert:Sp,sprite_frag:bp},ce={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},yn={basic:{uniforms:Ct([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ct([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ct([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ct([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ct([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ct([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ct([ce.points,ce.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ct([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ct([ce.common,ce.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ct([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ct([ce.sprite,ce.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ct([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ct([ce.lights,ce.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};yn.physical={uniforms:Ct([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var lo={r:0,b:0,g:0},mi=new ln,Ep=new $e;function Tp(i,e,t,n,s,r,a){let o=new Ae(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function x(T){let M=!1,R=g(T);R===null?f(o,l):R&&R.isColor&&(f(R,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){let R=g(M);R&&(R.isCubeTexture||R.mapping===tr)?(h===void 0&&(h=new Je(new cn(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:pi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(M.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(mi)),h.material.toneMapped=We.getTransfer(R.colorSpace)!==Ze,(u!==R||d!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Je(new Kt(2,2),new dt({name:"BackgroundMaterial",uniforms:pi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=We.getTransfer(R.colorSpace)!==Ze,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,M){T.getRGB(lo,Ml(i)),n.buffers.color.setClear(lo.r,lo.g,lo.b,M,a)}function I(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(o,l)},render:x,addToRenderList:m,dispose:I}}function wp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,D,B,k,W){let Y=!1,X=u(k,B,D);r!==X&&(r=X,c(r.object)),Y=p(S,k,B,W),Y&&g(S,k,B,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(S,D,B,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,B){let k=B.wireframe===!0,W=n[S.id];W===void 0&&(W={},n[S.id]=W);let Y=W[D.id];Y===void 0&&(Y={},W[D.id]=Y);let X=Y[k];return X===void 0&&(X=d(l()),Y[k]=X),X}function d(S){let D=[],B=[],k=[];for(let W=0;W<t;W++)D[W]=0,B[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,D,B,k){let W=r.attributes,Y=D.attributes,X=0,se=B.getAttributes();for(let V in se)if(se[V].location>=0){let ue=W[V],we=Y[V];if(we===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),ue===void 0||ue.attribute!==we||we&&ue.data!==we.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(S,D,B,k){let W={},Y=D.attributes,X=0,se=B.getAttributes();for(let V in se)if(se[V].location>=0){let ue=Y[V];ue===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));let we={};we.attribute=ue,ue&&ue.data&&(we.data=ue.data),W[V]=we,X++}r.attributes=W,r.attributesNum=X,r.index=k}function x(){let S=r.newAttributes;for(let D=0,B=S.length;D<B;D++)S[D]=0}function m(S){f(S,0)}function f(S,D){let B=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;B[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),W[S]!==D&&(i.vertexAttribDivisor(S,D),W[S]=D)}function I(){let S=r.newAttributes,D=r.enabledAttributes;for(let B=0,k=D.length;B<k;B++)D[B]!==S[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function T(S,D,B,k,W,Y,X){X===!0?i.vertexAttribIPointer(S,D,B,W,Y):i.vertexAttribPointer(S,D,B,k,W,Y)}function M(S,D,B,k){x();let W=k.attributes,Y=B.getAttributes(),X=D.defaultAttributeValues;for(let se in Y){let V=Y[se];if(V.location>=0){let le=W[se];if(le===void 0&&(se==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),se==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){let ue=le.normalized,we=le.itemSize,Be=e.get(le);if(Be===void 0)continue;let Ke=Be.buffer,et=Be.type,qe=Be.bytesPerElement,Z=et===i.INT||et===i.UNSIGNED_INT||le.gpuType===Aa;if(le.isInterleavedBufferAttribute){let Q=le.data,ve=Q.stride,Pe=le.offset;if(Q.isInstancedInterleavedBuffer){for(let be=0;be<V.locationSize;be++)f(V.location+be,Q.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<V.locationSize;be++)m(V.location+be);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let be=0;be<V.locationSize;be++)T(V.location+be,we/V.locationSize,et,ue,ve*qe,(Pe+we/V.locationSize*be)*qe,Z)}else{if(le.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)f(V.location+Q,le.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let Q=0;Q<V.locationSize;Q++)T(V.location+Q,we/V.locationSize,et,ue,we*qe,we/V.locationSize*Q*qe,Z)}}else if(X!==void 0){let ue=X[se];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(V.location,ue);break;case 3:i.vertexAttrib3fv(V.location,ue);break;case 4:i.vertexAttrib4fv(V.location,ue);break;default:i.vertexAttrib1fv(V.location,ue)}}}}I()}function R(){N();for(let S in n){let D=n[S];for(let B in D){let k=D[B];for(let W in k)h(k[W].object),delete k[W];delete D[B]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let B in D){let k=D[B];for(let W in k)h(k[W].object),delete k[W];delete D[B]}delete n[S.id]}function P(S){for(let D in n){let B=n[D];if(B[S.id]===void 0)continue;let k=B[S.id];for(let W in k)h(k[W].object),delete k[W];delete B[S.id]}}function N(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:I}}function Ap(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Rp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==jt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==dn&&!N)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:I,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:R,maxSamples:A}}function Cp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let I=r?0:n,T=I*4,M=f.clippingState||null;l.value=M,M=h(g,d,T,p);for(let R=0;R!==T;++R)M[R]=t[R];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,I=d.matrixWorldInverse;o.getNormalMatrix(I),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,M=p;T!==x;++T,M+=4)a.copy(u[T]).applyMatrix4(I,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Pp(i){let e=new WeakMap;function t(a,o){return o===Ea?a.mapping=di:o===Ta&&(a.mapping=fi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ea||o===Ta)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Wr(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var rs=4,rh=[.125,.215,.35,.446,.526,.582],xi=20,wl=new Qi,ah=new Ae,Al=null,Rl=0,Cl=0,Pl=!1,_i=(1+Math.sqrt(5))/2,ss=1/_i,oh=[new L(-_i,ss,0),new L(_i,ss,0),new L(-ss,0,_i),new L(ss,0,_i),new L(0,_i,-ss),new L(0,_i,ss),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ip=new L,os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ip}=r;Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===di||e.mapping===fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Ht,format:jt,colorSpace:li,depthBuffer:!1},s=lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lp(r)),this._blurMaterial=Dp(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,n,s,r){let l=new Mt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ah),u.toneMapping=Ln,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new St({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),m=new Je(new cn,x),f=!1,I=e.background;I?I.isColor&&(x.color.copy(I),e.background=null,f=!0):(x.color.copy(ah),f=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let R=this._cubeSize;co(s,M*R,T>2?R:0,R,R),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=I}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===di||e.mapping===fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;co(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=oh[(s-r-1)%oh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let f=[],I=0;for(let P=0;P<xi;++P){let N=P/x,E=Math.exp(-N*N/2);f.push(E),P===0?I+=E:P<m&&(I+=2*E)}for(let P=0;P<f.length;P++)f[P]=f[P]/I;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let M=this._sizeLods[s],R=3*M*(s>T-rs?s-T+rs:0),A=4*(this._cubeSize-M);co(t,R,A,3*M,2*M),l.setRenderTarget(t),l.render(u,wl)}};function Lp(i){let e=[],t=[],n=[],s=i,r=i-rs+1+rh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-rs?l=rh[a-i+rs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,I=new Float32Array(x*g*p),T=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,N=A>2?0:-1,E=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];I.set(E,x*g*A),T.set(d,m*g*A);let S=[A,A,A,A,A,A];M.set(S,f*g*A)}let R=new bt;R.setAttribute("position",new At(I,x)),R.setAttribute("uv",new At(T,m)),R.setAttribute("faceIndex",new At(M,f)),e.push(R),s>rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lh(i,e,t){let n=new vt(i,e,t);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dp(i,e,t){let n=new Float32Array(xi),s=new L(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function ch(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function hh(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function Hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Up(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ea||l===Ta,h=l===di||l===fi;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new os(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new os(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Np(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fp(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let I=p.array;x=p.version;for(let T=0,M=I.length;T<M;T+=3){let R=I[T+0],A=I[T+1],P=I[T+2];d.push(R,A,A,P,P,R)}}else if(g!==void 0){let I=g.array;x=g.version;for(let T=0,M=I.length/3-1;T<M;T+=3){let R=T+0,A=T+1,P=T+2;d.push(R,A,A,P,P,R)}}else return;let m=new(yl(d)?Us:Ds)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Op(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let I=0;I<g;I++)f+=p[I]*x[I];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zp(i,e,t){let n=new WeakMap,s=new je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=o.attributes.position.count*T,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*R*4*u),P=new Ls(A,M,R,u);P.type=dn,P.needsUpdate=!0;let N=T*4;for(let S=0;S<u;S++){let D=m[S],B=f[S],k=I[S],W=M*R*4*S;for(let Y=0;Y<D.count;Y++){let X=Y*N;p===!0&&(s.fromBufferAttribute(D,Y),A[W+X+0]=s.x,A[W+X+1]=s.y,A[W+X+2]=s.z,A[W+X+3]=0),g===!0&&(s.fromBufferAttribute(B,Y),A[W+X+4]=s.x,A[W+X+5]=s.y,A[W+X+6]=s.z,A[W+X+7]=0),x===!0&&(s.fromBufferAttribute(k,Y),A[W+X+8]=s.x,A[W+X+9]=s.y,A[W+X+10]=s.z,A[W+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new me(M,R)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hp(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ch=new Rt,uh=new Hs(1,1),Ph=new Ls,Ih=new Vr,Lh=new Fs,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=fh[e];t===void 0&&(t=new Int32Array(e),fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2fv(this.addr,e),gt(t,e)}}function Gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;i.uniform3fv(this.addr,e),gt(t,e)}}function Wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4fv(this.addr,e),gt(t,e)}}function Xp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),gt(t,n)}}function qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),gt(t,n)}}function Yp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),gt(t,n)}}function Zp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2iv(this.addr,e),gt(t,e)}}function $p(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3iv(this.addr,e),gt(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4iv(this.addr,e),gt(t,e)}}function Qp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2uiv(this.addr,e),gt(t,e)}}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3uiv(this.addr,e),gt(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4uiv(this.addr,e),gt(t,e)}}function nm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uh.compareFunction=_l,r=uh):r=Ch,t.setTexture2D(e||r,s)}function im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ih,s)}function sm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Lh,s)}function rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ph,s)}function am(i){switch(i){case 5126:return kp;case 35664:return Vp;case 35665:return Gp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return $p;case 35669:case 35673:return Kp;case 5125:return Qp;case 36294:return jp;case 36295:return em;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function om(i,e){i.uniform1fv(this.addr,e)}function lm(i,e){let t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function cm(i,e){let t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function hm(i,e){let t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function um(i,e){let t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dm(i,e){let t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fm(i,e){let t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pm(i,e){i.uniform1iv(this.addr,e)}function mm(i,e){i.uniform2iv(this.addr,e)}function gm(i,e){i.uniform3iv(this.addr,e)}function _m(i,e){i.uniform4iv(this.addr,e)}function xm(i,e){i.uniform1uiv(this.addr,e)}function vm(i,e){i.uniform2uiv(this.addr,e)}function ym(i,e){i.uniform3uiv(this.addr,e)}function Mm(i,e){i.uniform4uiv(this.addr,e)}function Sm(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ch,r[a])}function bm(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ih,r[a])}function Em(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Lh,r[a])}function Tm(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ph,r[a])}function wm(i){switch(i){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return vm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}var Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=am(t.type)}},Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wm(t.type)}},Ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function _h(i,e){i.seq.push(e),i.map[e.id]=e}function Am(i,e,t){let n=i.name,s=n.length;for(Il.lastIndex=0;;){let r=Il.exec(n),a=Il.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_h(t,c===void 0?new Ll(o,i,e):new Dl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ul(o),_h(t,u)),t=u}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Am(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function xh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rm=37297,Cm=0;function Pm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vh=new Fe;function Im(i){We._getMatrix(vh,We.workingColorSpace,i);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case Ps:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pm(i.getShaderSource(e),o)}else return r}function Lm(i,e){let t=Im(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dm(i,e){let t;switch(e){case xa:t="Linear";break;case va:t="Reinhard";break;case ya:t="Cineon";break;case ji:t="ACESFilmic";break;case Sa:t="AgX";break;case ba:t="Neutral";break;case Ma:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new L;function Um(){We.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Fm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Om(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function Mh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(Bm,Hm)}var zm=new Map;function Hm(i,e){let t=Oe[e];if(t===void 0){let n=zm.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nl(t)}var km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(km,Vm)}function Vm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Wm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case di:case fi:e="ENVMAP_TYPE_CUBE";break;case tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xm(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fi&&(e="ENVMAP_MODE_REFRACTION"),e}function qm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ol:e="ENVMAP_BLENDING_MULTIPLY";break;case Vc:e="ENVMAP_BLENDING_MIX";break;case Gc:e="ENVMAP_BLENDING_ADD";break}return e}function Ym(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gm(t),c=Wm(t),h=Xm(t),u=qm(t),d=Ym(t),p=Nm(t),g=Fm(r),x=s.createProgram(),m,f,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),f.length>0&&(f+=`
`)):(m=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),f=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Ln?Dm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Lm("linearToOutputTexel",t.outputColorSpace),Um(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=Nl(a),a=Mh(a,t),a=Sh(a,t),o=Nl(o),o=Mh(o,t),o=Sh(o,t),a=bh(a),o=bh(o),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=I+m+a,M=I+f+o,R=xh(s,s.VERTEX_SHADER,T),A=xh(s,s.FRAGMENT_SHADER,M);s.attachShader(x,R),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(D){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(A)||"",Y=B.trim(),X=k.trim(),se=W.trim(),V=!0,le=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{let ue=yh(s,R,"vertex"),we=yh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+ue+`
`+we)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||se==="")&&(le=!1);le&&(D.diagnostics={runnable:V,programLog:Y,vertexShader:{log:X,prefix:m},fragmentShader:{log:se,prefix:f}})}s.deleteShader(R),s.deleteShader(A),N=new as(s,x),E=Om(s,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Rm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var Jm=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=Jm++,this.code=e,this.usedTimes=0}};function $m(i,e,t,n,s,r,a){let o=new Xi,l=new Fl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,D,B,k){let W=B.fog,Y=k.geometry,X=E.isMeshStandardMaterial?B.environment:null,se=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),V=se&&se.mapping===tr?se.image.height:null,le=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,we=ue!==void 0?ue.length:0,Be=0;Y.morphAttributes.position!==void 0&&(Be=1),Y.morphAttributes.normal!==void 0&&(Be=2),Y.morphAttributes.color!==void 0&&(Be=3);let Ke,et,qe,Z;if(le){let Xe=yn[le];Ke=Xe.vertexShader,et=Xe.fragmentShader}else Ke=E.vertexShader,et=E.fragmentShader,l.update(E),qe=l.getVertexShaderID(E),Z=l.getFragmentShaderID(E);let Q=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Pe=k.isInstancedMesh===!0,be=k.isBatchedMesh===!0,ke=!!E.map,pt=!!E.matcap,C=!!se,tt=!!E.aoMap,Ue=!!E.lightMap,Ie=!!E.bumpMap,xe=!!E.normalMap,nt=!!E.displacementMap,pe=!!E.emissiveMap,De=!!E.metalnessMap,ot=!!E.roughnessMap,lt=E.anisotropy>0,w=E.clearcoat>0,_=E.dispersion>0,z=E.iridescence>0,q=E.sheen>0,K=E.transmission>0,G=lt&&!!E.anisotropyMap,Te=w&&!!E.clearcoatMap,re=w&&!!E.clearcoatNormalMap,ye=w&&!!E.clearcoatRoughnessMap,Se=z&&!!E.iridescenceMap,ne=z&&!!E.iridescenceThicknessMap,he=q&&!!E.sheenColorMap,Ce=q&&!!E.sheenRoughnessMap,Ee=!!E.specularMap,oe=!!E.specularColorMap,Le=!!E.specularIntensityMap,U=K&&!!E.transmissionMap,te=K&&!!E.thicknessMap,ie=!!E.gradientMap,de=!!E.alphaMap,ee=E.alphaTest>0,J=!!E.alphaHash,Me=!!E.extensions,Ne=Ln;E.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let Qe={shaderID:le,shaderType:E.type,shaderName:E.name,vertexShader:Ke,fragmentShader:et,defines:E.defines,customVertexShaderID:qe,customFragmentShaderID:Z,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:be,batchingColor:be&&k._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&k.instanceColor!==null,instancingMorph:Pe&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:li,alphaToCoverage:!!E.alphaToCoverage,map:ke,matcap:pt,envMap:C,envMapMode:C&&se.mapping,envMapCubeUVHeight:V,aoMap:tt,lightMap:Ue,bumpMap:Ie,normalMap:xe,displacementMap:d&&nt,emissiveMap:pe,normalMapObjectSpace:xe&&E.normalMapType===Yc,normalMapTangentSpace:xe&&E.normalMapType===gl,metalnessMap:De,roughnessMap:ot,anisotropy:lt,anisotropyMap:G,clearcoat:w,clearcoatMap:Te,clearcoatNormalMap:re,clearcoatRoughnessMap:ye,dispersion:_,iridescence:z,iridescenceMap:Se,iridescenceThicknessMap:ne,sheen:q,sheenColorMap:he,sheenRoughnessMap:Ce,specularMap:Ee,specularColorMap:oe,specularIntensityMap:Le,transmission:K,transmissionMap:U,thicknessMap:te,gradientMap:ie,opaque:E.transparent===!1&&E.blending===ai&&E.alphaToCoverage===!1,alphaMap:de,alphaTest:ee,alphaHash:J,combine:E.combine,mapUv:ke&&x(E.map.channel),aoMapUv:tt&&x(E.aoMap.channel),lightMapUv:Ue&&x(E.lightMap.channel),bumpMapUv:Ie&&x(E.bumpMap.channel),normalMapUv:xe&&x(E.normalMap.channel),displacementMapUv:nt&&x(E.displacementMap.channel),emissiveMapUv:pe&&x(E.emissiveMap.channel),metalnessMapUv:De&&x(E.metalnessMap.channel),roughnessMapUv:ot&&x(E.roughnessMap.channel),anisotropyMapUv:G&&x(E.anisotropyMap.channel),clearcoatMapUv:Te&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:he&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(E.sheenRoughnessMap.channel),specularMapUv:Ee&&x(E.specularMap.channel),specularColorMapUv:oe&&x(E.specularColorMap.channel),specularIntensityMapUv:Le&&x(E.specularIntensityMap.channel),transmissionMapUv:U&&x(E.transmissionMap.channel),thicknessMapUv:te&&x(E.thicknessMap.channel),alphaMapUv:de&&x(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(xe||lt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(ke||de),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ke&&E.map.isVideoTexture===!0&&We.getTransfer(E.map.colorSpace)===Ze,decodeVideoTextureEmissive:pe&&E.emissiveMap.isVideoTexture===!0&&We.getTransfer(E.emissiveMap.colorSpace)===Ze,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Qt,flipSided:E.side===Ft,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Me&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&E.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(I(S,E),T(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function I(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function T(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){let S=g[E.type],D;if(S){let B=yn[S];D=Un.clone(B.uniforms)}else D=E.uniforms;return D}function R(E,S){let D;for(let B=0,k=h.length;B<k;B++){let W=h[B];if(W.cacheKey===S){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Zm(i,S,E,r),h.push(D)),D}function A(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function P(E){l.remove(E)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:R,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:N}}function Km(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Qm),n.length>1&&n.sort(d||Th),s.length>1&&s.sort(d||Th)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function jm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wh,i.set(n,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ae};break;case"SpotLight":t={position:new L,direction:new L,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ng=0;function ig(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sg(i){let e=new eg,t=tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new $e,a=new $e;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,I=0,T=0,M=0,R=0,A=0,P=0;c.sort(ig);for(let E=0,S=c.length;E<S;E++){let D=c[E],B=D.color,k=D.intensity,W=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],k);P++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let se=D.shadow,V=t.get(D);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=D.shadow.matrix,I++}n.directional[p]=X,p++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(B).multiplyScalar(k),X.distance=W,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;let se=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,se.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=se.matrix,D.castShadow){let V=t.get(D);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=Y,M++}x++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(B).multiplyScalar(k),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=X,m++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let se=D.shadow,V=t.get(D);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,V.shadowCameraNear=se.camera.near,V.shadowCameraFar=se.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=X,g++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(k),X.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==f||N.numDirectionalShadows!==I||N.numPointShadows!==T||N.numSpotShadows!==M||N.numSpotMaps!==R||N.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,N.directionalLength=p,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=f,N.numDirectionalShadows=I,N.numPointShadows=T,N.numSpotShadows=M,N.numSpotMaps=R,N.numLightProbes=P,n.version=ng++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,I=c.length;f<I;f++){let T=c[f];if(T.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(T.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Ah(i){let e=new sg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function rg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ah(i),e.set(s,[o])):r>=a.length?(o=new Ah(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function lg(i,e,t){let n=new Zi,s=new me,r=new me,a=new je,o=new jr({depthPacking:qc}),l=new ea,c={},h=t.maxTextureSize,u={[Rn]:Ft,[Ft]:Rn,[Qt]:Qt},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:ag,fragmentShader:og}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let f=this.type;this.render=function(A,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(hn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=f!==vn&&this.type===vn,W=f===vn&&this.type!==vn;for(let Y=0,X=A.length;Y<X;Y++){let se=A[Y],V=se.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let le=V.getFrameExtents();if(s.multiply(le),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,V.mapSize.y=r.y)),V.map===null||k===!0||W===!0){let we=this.type!==vn?{minFilter:zt,magFilter:zt}:{};V.map!==null&&V.map.dispose(),V.map=new vt(s.x,s.y,we),V.map.texture.name=se.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ue=V.getViewportCount();for(let we=0;we<ue;we++){let Be=V.getViewport(we);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),B.viewport(a),V.updateMatrices(se,we),n=V.getFrustum(),M(P,N,V.camera,se,this.type)}V.isPointLightShadow!==!0&&this.type===vn&&I(V,N),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,D)};function I(A,P){let N=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vt(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,N,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,N,p,x,null)}function T(A,P,N,E){let S=null,D=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=N.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let B=S.uuid,k=P.uuid,W=c[B];W===void 0&&(W={},c[B]=W);let Y=W[k];Y===void 0&&(Y=S.clone(),W[k]=Y,P.addEventListener("dispose",R)),S=Y}if(S.visible=P.visible,S.wireframe=P.wireframe,E===vn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=i.properties.get(S);B.light=N}return S}function M(A,P,N,E,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let k=e.update(A),W=A.material;if(Array.isArray(W)){let Y=k.groups;for(let X=0,se=Y.length;X<se;X++){let V=Y[X],le=W[V.materialIndex];if(le&&le.visible){let ue=T(A,le,E,S);A.onBeforeShadow(i,A,P,N,k,ue,V),i.renderBufferDirect(N,null,k,ue,A,V),A.onAfterShadow(i,A,P,N,k,ue,V)}}}else if(W.visible){let Y=T(A,W,E,S);A.onBeforeShadow(i,A,P,N,k,Y,null),i.renderBufferDirect(N,null,k,Y,A,null),A.onAfterShadow(i,A,P,N,k,Y,null)}}let B=A.children;for(let k=0,W=B.length;k<W;k++)M(B[k],P,N,E,S)}function R(A){A.target.removeEventListener("dispose",R);for(let N in c){let E=c[N],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var cg={[ua]:da,[fa]:ga,[pa]:_a,[oi]:ma,[da]:ua,[ga]:fa,[_a]:pa,[ma]:oi};function hg(i,e){function t(){let U=!1,te=new je,ie=null,de=new je(0,0,0,0);return{setMask:function(ee){ie!==ee&&!U&&(i.colorMask(ee,ee,ee,ee),ie=ee)},setLocked:function(ee){U=ee},setClear:function(ee,J,Me,Ne,Qe){Qe===!0&&(ee*=Ne,J*=Ne,Me*=Ne),te.set(ee,J,Me,Ne),de.equals(te)===!1&&(i.clearColor(ee,J,Me,Ne),de.copy(te))},reset:function(){U=!1,ie=null,de.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,ie=null,de=null,ee=null;return{setReversed:function(J){if(te!==J){let Me=e.get("EXT_clip_control");J?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),te=J;let Ne=ee;ee=null,this.setClear(Ne)}},getReversed:function(){return te},setTest:function(J){J?Q(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(J){ie!==J&&!U&&(i.depthMask(J),ie=J)},setFunc:function(J){if(te&&(J=cg[J]),de!==J){switch(J){case ua:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case oi:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=J}},setLocked:function(J){U=J},setClear:function(J){ee!==J&&(te&&(J=1-J),i.clearDepth(J),ee=J)},reset:function(){U=!1,ie=null,de=null,ee=null,te=!1}}}function s(){let U=!1,te=null,ie=null,de=null,ee=null,J=null,Me=null,Ne=null,Qe=null;return{setTest:function(Xe){U||(Xe?Q(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Xe){te!==Xe&&!U&&(i.stencilMask(Xe),te=Xe)},setFunc:function(Xe,Pt,It){(ie!==Xe||de!==Pt||ee!==It)&&(i.stencilFunc(Xe,Pt,It),ie=Xe,de=Pt,ee=It)},setOp:function(Xe,Pt,It){(J!==Xe||Me!==Pt||Ne!==It)&&(i.stencilOp(Xe,Pt,It),J=Xe,Me=Pt,Ne=It)},setLocked:function(Xe){U=Xe},setClear:function(Xe){Qe!==Xe&&(i.clearStencil(Xe),Qe=Xe)},reset:function(){U=!1,te=null,ie=null,de=null,ee=null,J=null,Me=null,Ne=null,Qe=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,I=null,T=null,M=null,R=null,A=null,P=new Ae(0,0,0),N=0,E=!1,S=null,D=null,B=null,k=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=se>=1):V.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=se>=2);let le=null,ue={},we=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Ke=new je().fromArray(we),et=new je().fromArray(Be);function qe(U,te,ie,de){let ee=new Uint8Array(4),J=i.createTexture();i.bindTexture(U,J),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<ie;Me++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(te+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return J}let Z={};Z[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(oi),Ie(!1),xe(il),Q(i.CULL_FACE),tt(hn);function Q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ve(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Pe(U,te){return u[U]!==te?(i.bindFramebuffer(U,te),u[U]=te,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function be(U,te){let ie=p,de=!1;if(U){ie=d.get(te),ie===void 0&&(ie=[],d.set(te,ie));let ee=U.textures;if(ie.length!==ee.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Me=ee.length;J<Me;J++)ie[J]=i.COLOR_ATTACHMENT0+J;ie.length=ee.length,de=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,de=!0);de&&i.drawBuffers(ie)}function ke(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let pt={[Xn]:i.FUNC_ADD,[Tc]:i.FUNC_SUBTRACT,[wc]:i.FUNC_REVERSE_SUBTRACT};pt[Ac]=i.MIN,pt[Rc]=i.MAX;let C={[Cc]:i.ZERO,[Pc]:i.ONE,[Ic]:i.SRC_COLOR,[Fr]:i.SRC_ALPHA,[Oc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Dc]:i.DST_ALPHA,[Lc]:i.ONE_MINUS_SRC_COLOR,[Or]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[Bc]:i.CONSTANT_COLOR,[zc]:i.ONE_MINUS_CONSTANT_COLOR,[Hc]:i.CONSTANT_ALPHA,[kc]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(U,te,ie,de,ee,J,Me,Ne,Qe,Xe){if(U===hn){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),U!==Ec){if(U!==m||Xe!==E){if((f!==Xn||M!==Xn)&&(i.blendEquation(i.FUNC_ADD),f=Xn,M=Xn),Xe)switch(U){case ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}I=null,T=null,R=null,A=null,P.set(0,0,0),N=0,m=U,E=Xe}return}ee=ee||te,J=J||ie,Me=Me||de,(te!==f||ee!==M)&&(i.blendEquationSeparate(pt[te],pt[ee]),f=te,M=ee),(ie!==I||de!==T||J!==R||Me!==A)&&(i.blendFuncSeparate(C[ie],C[de],C[J],C[Me]),I=ie,T=de,R=J,A=Me),(Ne.equals(P)===!1||Qe!==N)&&(i.blendColor(Ne.r,Ne.g,Ne.b,Qe),P.copy(Ne),N=Qe),m=U,E=!1}function Ue(U,te){U.side===Qt?ve(i.CULL_FACE):Q(i.CULL_FACE);let ie=U.side===Ft;te&&(ie=!ie),Ie(ie),U.blending===ai&&U.transparent===!1?tt(hn):tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let de=U.stencilWrite;o.setTest(de),de&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function xe(U){U!==Mc?(Q(i.CULL_FACE),U!==D&&(U===il?i.cullFace(i.BACK):U===Sc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),D=U}function nt(U){U!==B&&(X&&i.lineWidth(U),B=U)}function pe(U,te,ie){U?(Q(i.POLYGON_OFFSET_FILL),(k!==te||W!==ie)&&(i.polygonOffset(te,ie),k=te,W=ie)):ve(i.POLYGON_OFFSET_FILL)}function De(U){U?Q(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+Y-1),le!==U&&(i.activeTexture(U),le=U)}function lt(U,te,ie){ie===void 0&&(le===null?ie=i.TEXTURE0+Y-1:ie=le);let de=ue[ie];de===void 0&&(de={type:void 0,texture:void 0},ue[ie]=de),(de.type!==U||de.texture!==te)&&(le!==ie&&(i.activeTexture(ie),le=ie),i.bindTexture(U,te||Z[U]),de.type=U,de.texture=te)}function w(){let U=ue[le];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(U){Ke.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ke.copy(U))}function Ce(U){et.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),et.copy(U))}function Ee(U,te){let ie=c.get(te);ie===void 0&&(ie=new WeakMap,c.set(te,ie));let de=ie.get(U);de===void 0&&(de=i.getUniformBlockIndex(te,U.name),ie.set(U,de))}function oe(U,te){let de=c.get(te).get(U);l.get(te)!==de&&(i.uniformBlockBinding(te,de,U.__bindingPointIndex),l.set(te,de))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,ue={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,I=null,T=null,M=null,R=null,A=null,P=new Ae(0,0,0),N=0,E=!1,S=null,D=null,B=null,k=null,W=null,Ke.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ve,bindFramebuffer:Pe,drawBuffers:be,useProgram:ke,setBlending:tt,setMaterial:Ue,setFlipSided:Ie,setCullFace:xe,setLineWidth:nt,setPolygonOffset:pe,setScissorTest:De,activeTexture:ot,bindTexture:lt,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Se,texImage3D:ne,updateUBOMapping:Ee,uniformBlockBinding:oe,texStorage2D:re,texStorage3D:ye,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:G,compressedTexSubImage3D:Te,scissor:he,viewport:Ce,reset:Le}}function ug(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):ki("canvas")}function x(w,_,z){let q=1,K=lt(w);if((K.width>z||K.height>z)&&(q=z/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let G=Math.floor(q*K.width),Te=Math.floor(q*K.height);u===void 0&&(u=g(G,Te));let re=_?g(G,Te):u;return re.width=G,re.height=Te,re.getContext("2d").drawImage(w,0,0,G,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+Te+")."),re}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function I(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,_,z,q,K=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let G=_;if(_===i.RED&&(z===i.FLOAT&&(G=i.R32F),z===i.HALF_FLOAT&&(G=i.R16F),z===i.UNSIGNED_BYTE&&(G=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(G=i.R8UI),z===i.UNSIGNED_SHORT&&(G=i.R16UI),z===i.UNSIGNED_INT&&(G=i.R32UI),z===i.BYTE&&(G=i.R8I),z===i.SHORT&&(G=i.R16I),z===i.INT&&(G=i.R32I)),_===i.RG&&(z===i.FLOAT&&(G=i.RG32F),z===i.HALF_FLOAT&&(G=i.RG16F),z===i.UNSIGNED_BYTE&&(G=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(G=i.RG8UI),z===i.UNSIGNED_SHORT&&(G=i.RG16UI),z===i.UNSIGNED_INT&&(G=i.RG32UI),z===i.BYTE&&(G=i.RG8I),z===i.SHORT&&(G=i.RG16I),z===i.INT&&(G=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(G=i.RGB8UI),z===i.UNSIGNED_SHORT&&(G=i.RGB16UI),z===i.UNSIGNED_INT&&(G=i.RGB32UI),z===i.BYTE&&(G=i.RGB8I),z===i.SHORT&&(G=i.RGB16I),z===i.INT&&(G=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),z===i.UNSIGNED_INT&&(G=i.RGBA32UI),z===i.BYTE&&(G=i.RGBA8I),z===i.SHORT&&(G=i.RGBA16I),z===i.INT&&(G=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),_===i.RGBA){let Te=K?Ps:We.getTransfer(q);z===i.FLOAT&&(G=i.RGBA32F),z===i.HALF_FLOAT&&(G=i.RGBA16F),z===i.UNSIGNED_BYTE&&(G=Te===Ze?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function M(w,_){let z;return w?_===null||_===$n||_===ts?z=i.DEPTH24_STENCIL8:_===dn?z=i.DEPTH32F_STENCIL8:_===es&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$n||_===ts?z=i.DEPTH_COMPONENT24:_===dn?z=i.DEPTH_COMPONENT32F:_===es&&(z=i.DEPTH_COMPONENT16),z}function R(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==an?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){let _=w.target;_.removeEventListener("dispose",A),N(_),_.isVideoTexture&&h.delete(_)}function P(w){let _=w.target;_.removeEventListener("dispose",P),S(_)}function N(w){let _=n.get(w);if(_.__webglInit===void 0)return;let z=w.source,q=d.get(z);if(q){let K=q[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(w),Object.keys(q).length===0&&d.delete(z)}n.remove(w)}function E(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let z=w.source,q=d.get(z);delete q[_.__cacheKey],a.memory.textures--}function S(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let K=0;K<_.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[q][K]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=w.textures;for(let q=0,K=z.length;q<K;q++){let G=n.get(z[q]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(z[q])}n.remove(w)}let D=0;function B(){D=0}function k(){let w=D;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function W(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function Y(w,_){let z=n.get(w);if(w.isVideoTexture&&De(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,w,_);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function X(w,_){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Z(z,w,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function se(w,_){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Z(z,w,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function V(w,_){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let le={[Bi]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},ue={[zt]:i.NEAREST,[Wc]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},we={[Zc]:i.NEVER,[eh]:i.ALWAYS,[Jc]:i.LESS,[_l]:i.LEQUAL,[$c]:i.EQUAL,[jc]:i.GEQUAL,[Kc]:i.GREATER,[Qc]:i.NOTEQUAL};function Be(w,_){if(_.type===dn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===an||_.magFilter===wa||_.magFilter===nr||_.magFilter===Jn||_.minFilter===an||_.minFilter===wa||_.minFilter===nr||_.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,le[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,le[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,le[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ue[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ue[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,we[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==nr&&_.minFilter!==Jn||_.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ke(w,_){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));let q=_.source,K=d.get(q);K===void 0&&(K={},d.set(q,K));let G=W(_);if(G!==w.__cacheKey){K[G]===void 0&&(K[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[G].usedTimes++;let Te=K[w.__cacheKey];Te!==void 0&&(K[w.__cacheKey].usedTimes--,Te.usedTimes===0&&E(_)),w.__cacheKey=G,w.__webglTexture=K[G].texture}return z}function et(w,_,z){return Math.floor(Math.floor(w/z)/_)}function qe(w,_,z,q){let G=w.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,q,_.data);else{G.sort((ne,he)=>ne.start-he.start);let Te=0;for(let ne=1;ne<G.length;ne++){let he=G[Te],Ce=G[ne],Ee=he.start+he.count,oe=et(Ce.start,_.width,4),Le=et(he.start,_.width,4);Ce.start<=Ee+1&&oe===Le&&et(Ce.start+Ce.count-1,_.width,4)===oe?he.count=Math.max(he.count,Ce.start+Ce.count-he.start):(++Te,G[Te]=Ce)}G.length=Te+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ne=0,he=G.length;ne<he;ne++){let Ce=G[ne],Ee=Math.floor(Ce.start/4),oe=Math.ceil(Ce.count/4),Le=Ee%_.width,U=Math.floor(Ee/_.width),te=oe,ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Le,U,te,ie,z,q,_.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Z(w,_,z){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);let K=Ke(w,_),G=_.source;t.bindTexture(q,w.__webglTexture,i.TEXTURE0+z);let Te=n.get(G);if(G.version!==Te.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let re=We.getPrimaries(We.workingColorSpace),ye=_.colorSpace===Dn?null:We.getPrimaries(_.colorSpace),Se=_.colorSpace===Dn||re===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ne=x(_.image,!1,s.maxTextureSize);ne=ot(_,ne);let he=r.convert(_.format,_.colorSpace),Ce=r.convert(_.type),Ee=T(_.internalFormat,he,Ce,_.colorSpace,_.isVideoTexture);Be(q,_);let oe,Le=_.mipmaps,U=_.isVideoTexture!==!0,te=Te.__version===void 0||K===!0,ie=G.dataReady,de=R(_,ne);if(_.isDepthTexture)Ee=M(_.format===ns,_.type),te&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ee,ne.width,ne.height,0,he,Ce,null));else if(_.isDataTexture)if(Le.length>0){U&&te&&t.texStorage2D(i.TEXTURE_2D,de,Ee,Le[0].width,Le[0].height);for(let ee=0,J=Le.length;ee<J;ee++)oe=Le[ee],U?ie&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,he,Ce,oe.data):t.texImage2D(i.TEXTURE_2D,ee,Ee,oe.width,oe.height,0,he,Ce,oe.data);_.generateMipmaps=!1}else U?(te&&t.texStorage2D(i.TEXTURE_2D,de,Ee,ne.width,ne.height),ie&&qe(_,ne,he,Ce)):t.texImage2D(i.TEXTURE_2D,0,Ee,ne.width,ne.height,0,he,Ce,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){U&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ee,Le[0].width,Le[0].height,ne.depth);for(let ee=0,J=Le.length;ee<J;ee++)if(oe=Le[ee],_.format!==jt)if(he!==null)if(U){if(ie)if(_.layerUpdates.size>0){let Me=Tl(oe.width,oe.height,_.format,_.type);for(let Ne of _.layerUpdates){let Qe=oe.data.subarray(Ne*Me/oe.data.BYTES_PER_ELEMENT,(Ne+1)*Me/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ne,oe.width,oe.height,1,he,Qe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,ne.depth,he,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Ee,oe.width,oe.height,ne.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,ne.depth,he,Ce,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Ee,oe.width,oe.height,ne.depth,0,he,Ce,oe.data)}else{U&&te&&t.texStorage2D(i.TEXTURE_2D,de,Ee,Le[0].width,Le[0].height);for(let ee=0,J=Le.length;ee<J;ee++)oe=Le[ee],_.format!==jt?he!==null?U?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,he,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Ee,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ie&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,he,Ce,oe.data):t.texImage2D(i.TEXTURE_2D,ee,Ee,oe.width,oe.height,0,he,Ce,oe.data)}else if(_.isDataArrayTexture)if(U){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ee,ne.width,ne.height,ne.depth),ie)if(_.layerUpdates.size>0){let ee=Tl(ne.width,ne.height,_.format,_.type);for(let J of _.layerUpdates){let Me=ne.data.subarray(J*ee/ne.data.BYTES_PER_ELEMENT,(J+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,he,Ce,Me)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,he,Ce,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,he,Ce,ne.data);else if(_.isData3DTexture)U?(te&&t.texStorage3D(i.TEXTURE_3D,de,Ee,ne.width,ne.height,ne.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,he,Ce,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,he,Ce,ne.data);else if(_.isFramebufferTexture){if(te)if(U)t.texStorage2D(i.TEXTURE_2D,de,Ee,ne.width,ne.height);else{let ee=ne.width,J=ne.height;for(let Me=0;Me<de;Me++)t.texImage2D(i.TEXTURE_2D,Me,Ee,ee,J,0,he,Ce,null),ee>>=1,J>>=1}}else if(Le.length>0){if(U&&te){let ee=lt(Le[0]);t.texStorage2D(i.TEXTURE_2D,de,Ee,ee.width,ee.height)}for(let ee=0,J=Le.length;ee<J;ee++)oe=Le[ee],U?ie&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,he,Ce,oe):t.texImage2D(i.TEXTURE_2D,ee,Ee,he,Ce,oe);_.generateMipmaps=!1}else if(U){if(te){let ee=lt(ne);t.texStorage2D(i.TEXTURE_2D,de,Ee,ee.width,ee.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ce,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ee,he,Ce,ne);m(_)&&f(q),Te.__version=G.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Q(w,_,z){if(_.image.length!==6)return;let q=Ke(w,_),K=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let G=n.get(K);if(K.version!==G.__version||q===!0){t.activeTexture(i.TEXTURE0+z);let Te=We.getPrimaries(We.workingColorSpace),re=_.colorSpace===Dn?null:We.getPrimaries(_.colorSpace),ye=_.colorSpace===Dn||Te===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,he=[];for(let J=0;J<6;J++)!Se&&!ne?he[J]=x(_.image[J],!0,s.maxCubemapSize):he[J]=ne?_.image[J].image:_.image[J],he[J]=ot(_,he[J]);let Ce=he[0],Ee=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),Le=T(_.internalFormat,Ee,oe,_.colorSpace),U=_.isVideoTexture!==!0,te=G.__version===void 0||q===!0,ie=K.dataReady,de=R(_,Ce);Be(i.TEXTURE_CUBE_MAP,_);let ee;if(Se){U&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Le,Ce.width,Ce.height);for(let J=0;J<6;J++){ee=he[J].mipmaps;for(let Me=0;Me<ee.length;Me++){let Ne=ee[Me];_.format!==jt?Ee!==null?U?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,0,0,Ne.width,Ne.height,Ee,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,Le,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,0,0,Ne.width,Ne.height,Ee,oe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,Le,Ne.width,Ne.height,0,Ee,oe,Ne.data)}}}else{if(ee=_.mipmaps,U&&te){ee.length>0&&de++;let J=lt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Le,J.width,J.height)}for(let J=0;J<6;J++)if(ne){U?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,he[J].width,he[J].height,Ee,oe,he[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Le,he[J].width,he[J].height,0,Ee,oe,he[J].data);for(let Me=0;Me<ee.length;Me++){let Qe=ee[Me].image[J].image;U?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,0,0,Qe.width,Qe.height,Ee,oe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,Le,Qe.width,Qe.height,0,Ee,oe,Qe.data)}}else{U?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ee,oe,he[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Le,Ee,oe,he[J]);for(let Me=0;Me<ee.length;Me++){let Ne=ee[Me];U?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,0,0,Ee,oe,Ne.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,Le,Ee,oe,Ne.image[J])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),G.__version=K.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ve(w,_,z,q,K,G){let Te=r.convert(z.format,z.colorSpace),re=r.convert(z.type),ye=T(z.internalFormat,Te,re,z.colorSpace),Se=n.get(_),ne=n.get(z);if(ne.__renderTarget=_,!Se.__hasExternalTextures){let he=Math.max(1,_.width>>G),Ce=Math.max(1,_.height>>G);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,G,ye,he,Ce,_.depth,0,Te,re,null):t.texImage2D(K,G,ye,he,Ce,0,Te,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,ne.__webglTexture,0,nt(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,ne.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(w,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let q=_.depthTexture,K=q&&q.isDepthTexture?q.type:null,G=M(_.stencilBuffer,K),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=nt(_);pe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,G,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,G,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,G,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,w)}else{let q=_.textures;for(let K=0;K<q.length;K++){let G=q[K],Te=r.convert(G.format,G.colorSpace),re=r.convert(G.type),ye=T(G.internalFormat,Te,re,G.colorSpace),Se=nt(_);z&&pe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ye,_.width,_.height):pe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ye,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ye,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let K=q.__webglTexture,G=nt(_);if(_.depthTexture.format===zi)pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===ns)pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ke(w){let _=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=q}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=w.texture.mipmaps;q&&q.length>0?be(_.__webglFramebuffer[0],w):be(_.__webglFramebuffer,w)}else if(z){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),Pe(_.__webglDepthbuffer[q],w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}else{let q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Pe(_.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(w,_,z){let q=n.get(w);_!==void 0&&ve(q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ke(w)}function C(w){let _=w.texture,z=n.get(w),q=n.get(_);w.addEventListener("dispose",P);let K=w.textures,G=w.isWebGLCubeRenderTarget===!0,Te=K.length>1;if(Te||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,a.memory.textures++),G){z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[re]=[];for(let ye=0;ye<_.mipmaps.length;ye++)z.__webglFramebuffer[re][ye]=i.createFramebuffer()}else z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let re=0;re<_.mipmaps.length;re++)z.__webglFramebuffer[re]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let re=0,ye=K.length;re<ye;re++){let Se=n.get(K[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&pe(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){let ye=K[re];z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[re]);let Se=r.convert(ye.format,ye.colorSpace),ne=r.convert(ye.type),he=T(ye.internalFormat,Se,ne,ye.colorSpace,w.isXRRenderTarget===!0),Ce=nt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,he,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Be(i.TEXTURE_CUBE_MAP,_);for(let re=0;re<6;re++)if(_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)ve(z.__webglFramebuffer[re][ye],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye);else ve(z.__webglFramebuffer[re],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,ye=K.length;re<ye;re++){let Se=K[re],ne=n.get(Se),he=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ne.__webglTexture),Be(he,Se),ve(z.__webglFramebuffer,w,Se,i.COLOR_ATTACHMENT0+re,he,0),m(Se)&&f(he)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(re=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,q.__webglTexture),Be(re,_),_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)ve(z.__webglFramebuffer[ye],w,_,i.COLOR_ATTACHMENT0,re,ye);else ve(z.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,re,0);m(_)&&f(re),t.unbindTexture()}w.depthBuffer&&ke(w)}function tt(w){let _=w.textures;for(let z=0,q=_.length;z<q;z++){let K=_[z];if(m(K)){let G=I(w),Te=n.get(K).__webglTexture;t.bindTexture(G,Te),f(G),t.unbindTexture()}}}let Ue=[],Ie=[];function xe(w){if(w.samples>0){if(pe(w)===!1){let _=w.textures,z=w.width,q=w.height,K=i.COLOR_BUFFER_BIT,G=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(w),re=_.length>1;if(re)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ye=w.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let ne=n.get(_[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,z,q,0,0,z,q,K,i.NEAREST),l===!0&&(Ue.length=0,Ie.length=0,Ue.push(i.COLOR_ATTACHMENT0+Se),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ue.push(G),Ie.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let ne=n.get(_[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function nt(w){return Math.min(s.maxSamples,w.samples)}function pe(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function De(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function ot(w,_){let z=w.colorSpace,q=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==li&&z!==Dn&&(We.getTransfer(z)===Ze?(q!==jt||K!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function lt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=se,this.setTextureCube=V,this.rebindTextures=pt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=pe}function dg(i,e){function t(n,s=Dn){let r,a=We.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Ht)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===jt)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===Ia)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===za)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===no||n===io)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===to)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pg=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:fg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Cn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Bl,f={},I=t.getContextAttributes(),T=null,M=null,R=[],A=[],P=new me,N=null,E=new Mt;E.viewport=new je;let S=new Mt;S.viewport=new je;let D=[E,S],B=new ha,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=R[Z];return Q===void 0&&(Q=new qi,R[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=R[Z];return Q===void 0&&(Q=new qi,R[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=R[Z];return Q===void 0&&(Q=new qi,R[Z]=Q),Q.getHandSpace()};function Y(Z){let Q=A.indexOf(Z.inputSource);if(Q===-1)return;let ve=R[Q];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",se);for(let Z=0;Z<R.length;Z++){let Q=A[Z];Q!==null&&(A[Z]=null,R[Z].disconnect(Q))}k=null,W=null,m.reset();for(let Z in f)delete f[Z];e.setRenderTarget(T),p=null,d=null,u=null,s=null,M=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",se),I.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Pe=null,be=null;I.depth&&(be=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=I.stencil?ns:zi,Pe=I.stencil?ts:$n);let ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new vt(d.textureWidth,d.textureHeight,{format:jt,type:un,depthTexture:new Hs(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new vt(p.framebufferWidth,p.framebufferHeight,{format:jt,type:un,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(Z){for(let Q=0;Q<Z.removed.length;Q++){let ve=Z.removed[Q],Pe=A.indexOf(ve);Pe>=0&&(A[Pe]=null,R[Pe].disconnect(ve))}for(let Q=0;Q<Z.added.length;Q++){let ve=Z.added[Q],Pe=A.indexOf(ve);if(Pe===-1){for(let ke=0;ke<R.length;ke++)if(ke>=A.length){A.push(ve),Pe=ke;break}else if(A[ke]===null){A[ke]=ve,Pe=ke;break}if(Pe===-1)break}let be=R[Pe];be&&be.connect(ve)}}let V=new L,le=new L;function ue(Z,Q,ve){V.setFromMatrixPosition(Q.matrixWorld),le.setFromMatrixPosition(ve.matrixWorld);let Pe=V.distanceTo(le),be=Q.projectionMatrix.elements,ke=ve.projectionMatrix.elements,pt=be[14]/(be[10]-1),C=be[14]/(be[10]+1),tt=(be[9]+1)/be[5],Ue=(be[9]-1)/be[5],Ie=(be[8]-1)/be[0],xe=(ke[8]+1)/ke[0],nt=pt*Ie,pe=pt*xe,De=Pe/(-Ie+xe),ot=De*-Ie;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ot),Z.translateZ(De),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),be[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let lt=pt+De,w=C+De,_=nt-ot,z=pe+(Pe-ot),q=tt*C/w*lt,K=Ue*C/w*lt;Z.projectionMatrix.makePerspective(_,z,q,K,lt,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function we(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,ve=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),B.near=S.near=E.near=Q,B.far=S.far=E.far=ve,(k!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),k=B.near,W=B.far),B.layers.mask=Z.layers.mask|6,E.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;let Pe=Z.parent,be=B.cameras;we(B,Pe);for(let ke=0;ke<be.length;ke++)we(be[ke],Pe);be.length===2?ue(B,E,S):B.projectionMatrix.copy(E.projectionMatrix),Be(Z,B,Pe)};function Be(Z,Q,ve){ve===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Hi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return f[Z]};let Ke=null;function et(Z,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Pe=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,Pe=!0);for(let C=0;C<ve.length;C++){let tt=ve[C],Ue=null;if(p!==null)Ue=p.getViewport(tt);else{let xe=u.getViewSubImage(d,tt);Ue=xe.viewport,C===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let Ie=D[C];Ie===void 0&&(Ie=new Mt,Ie.layers.enable(C),Ie.viewport=new je,D[C]=Ie),Ie.matrix.fromArray(tt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(tt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),C===0&&(B.matrix.copy(Ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pe===!0&&B.cameras.push(Ie)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let C=u.getDepthInformation(ve[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<ve.length;C++){let tt=ve[C].camera;if(tt){let Ue=f[tt];Ue||(Ue=new ks,f[tt]=Ue);let Ie=u.getCameraImage(tt);Ue.sourceTexture=Ie}}}}for(let ve=0;ve<R.length;ve++){let Pe=A[ve],be=R[ve];Pe!==null&&be!==void 0&&be.update(Pe,Q,c||a)}Ke&&Ke(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let qe=new Rh;qe.setAnimationLoop(et),this.setAnimationLoop=function(Z){Ke=Z},this.dispose=function(){}}},gi=new ln,mg=new $e;function gg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ml(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,I,T,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,I,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ft&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ft&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let I=e.get(f),T=I.envMap,M=I.envMapRotation;T&&(m.envMap.value=T,gi.copy(M),gi.x*=-1,gi.y*=-1,gi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(gi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,I,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*I,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,I){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=I.texture,m.transmissionSamplerSize.value.set(I.width,I.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let I=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(I.matrixWorld),m.nearDistance.value=I.shadow.camera.near,m.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _g(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,T){let M=T.program;n.uniformBlockBinding(I,M)}function c(I,T){let M=s[I.id];M===void 0&&(g(I),M=h(I),s[I.id]=M,I.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(I,R);let A=e.render.frame;r[I.id]!==A&&(d(I),r[I.id]=A)}function h(I){let T=u();I.__bindingPointIndex=T;let M=i.createBuffer(),R=I.__size,A=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,M),M}function u(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(I){let T=s[I.id],M=I.uniforms,R=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,P=M.length;A<P;A++){let N=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,S=N.length;E<S;E++){let D=N[E];if(p(D,A,E,R)===!0){let B=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],W=0;for(let Y=0;Y<k.length;Y++){let X=k[Y],se=x(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,B+W,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,W),W+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(I,T,M,R){let A=I.value,P=T+"_"+M;if(R[P]===void 0)return typeof A=="number"||typeof A=="boolean"?R[P]=A:R[P]=A.clone(),!0;{let N=R[P];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return R[P]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(I){let T=I.uniforms,M=0,R=16;for(let P=0,N=T.length;P<N;P++){let E=Array.isArray(T[P])?T[P]:[T[P]];for(let S=0,D=E.length;S<D;S++){let B=E[S],k=Array.isArray(B.value)?B.value:[B.value];for(let W=0,Y=k.length;W<Y;W++){let X=k[W],se=x(X),V=M%R,le=V%se.boundary,ue=V+le;M+=le,ue!==0&&R-ue<se.storage&&(M+=R-ue),B.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=se.storage}}}let A=M%R;return A>0&&(M+=R-A),I.__size=M,I.__cache={},this}function x(I){let T={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(T.boundary=4,T.storage=4):I.isVector2?(T.boundary=8,T.storage=8):I.isVector3||I.isColor?(T.boundary=16,T.storage=12):I.isVector4?(T.boundary=16,T.storage=16):I.isMatrix3?(T.boundary=48,T.storage=48):I.isMatrix4?(T.boundary=64,T.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),T}function m(I){let T=I.target;T.removeEventListener("dispose",m);let M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var uo=class{constructor(e={}){let{canvas:t=th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,I=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=xt;let A=0,P=0,N=null,E=-1,S=null,D=new je,B=new je,k=null,W=new Ae(0),Y=0,X=t.width,se=t.height,V=1,le=null,ue=null,we=new je(0,0,X,se),Be=new je(0,0,X,se),Ke=!1,et=new Zi,qe=!1,Z=!1,Q=new $e,ve=new L,Pe=new je,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function pt(){return N===null?V:1}let C=n;function tt(y,F){return t.getContext(y,F)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ee,!1),C===null){let F="webgl2";if(C=tt(F,y),C===null)throw tt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ue,Ie,xe,nt,pe,De,ot,lt,w,_,z,q,K,G,Te,re,ye,Se,ne,he,Ce,Ee,oe,Le;function U(){Ue=new Np(C),Ue.init(),Ee=new dg(C,Ue),Ie=new Rp(C,Ue,e,Ee),xe=new hg(C,Ue),Ie.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),nt=new Bp(C),pe=new Km,De=new ug(C,Ue,xe,pe,Ie,Ee,nt),ot=new Pp(M),lt=new Up(M),w=new Gu(C),oe=new wp(C,w),_=new Fp(C,w,nt,oe),z=new Hp(C,_,w,nt),ne=new zp(C,Ie,De),re=new Cp(pe),q=new $m(M,ot,lt,Ue,Ie,oe,re),K=new gg(M,pe),G=new jm,Te=new rg(Ue),Se=new Tp(M,ot,lt,xe,z,p,l),ye=new lg(M,z,Ie),Le=new _g(C,nt,Ie,xe),he=new Ap(C,Ue,nt),Ce=new Op(C,Ue,nt),nt.programs=q.programs,M.capabilities=Ie,M.extensions=Ue,M.properties=pe,M.renderLists=G,M.shadowMap=ye,M.state=xe,M.info=nt}U();let te=new zl(M,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=Ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(X,se,!1))},this.getSize=function(y){return y.set(X,se)},this.setSize=function(y,F,H=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=y,se=F,t.width=Math.floor(y*V),t.height=Math.floor(F*V),H===!0&&(t.style.width=y+"px",t.style.height=F+"px"),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(X*V,se*V).floor()},this.setDrawingBufferSize=function(y,F,H){X=y,se=F,V=H,t.width=Math.floor(y*H),t.height=Math.floor(F*H),this.setViewport(0,0,y,F)},this.getCurrentViewport=function(y){return y.copy(D)},this.getViewport=function(y){return y.copy(we)},this.setViewport=function(y,F,H,v){y.isVector4?we.set(y.x,y.y,y.z,y.w):we.set(y,F,H,v),xe.viewport(D.copy(we).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Be)},this.setScissor=function(y,F,H,v){y.isVector4?Be.set(y.x,y.y,y.z,y.w):Be.set(y,F,H,v),xe.scissor(B.copy(Be).multiplyScalar(V).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(y){xe.setScissorTest(Ke=y)},this.setOpaqueSort=function(y){le=y},this.setTransparentSort=function(y){ue=y},this.getClearColor=function(y){return y.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,H=!0){let v=0;if(y){let b=!1;if(N!==null){let O=N.texture.format;b=O===Da||O===La||O===Ia}if(b){let O=N.texture.type,$=O===un||O===$n||O===es||O===ts||O===Ra||O===Ca,ae=Se.getClearColor(),j=Se.getClearAlpha(),fe=ae.r,_e=ae.g,ge=ae.b;$?(g[0]=fe,g[1]=_e,g[2]=ge,g[3]=j,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=fe,x[1]=_e,x[2]=ge,x[3]=j,C.clearBufferiv(C.COLOR,0,x))}else v|=C.COLOR_BUFFER_BIT}F&&(v|=C.DEPTH_BUFFER_BIT),H&&(v|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Se.dispose(),G.dispose(),Te.dispose(),pe.dispose(),ot.dispose(),lt.dispose(),z.dispose(),oe.dispose(),Le.dispose(),q.dispose(),te.dispose(),te.removeEventListener("sessionstart",It),te.removeEventListener("sessionend",ds),Mn.stop()};function ie(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let y=nt.autoReset,F=ye.enabled,H=ye.autoUpdate,v=ye.needsUpdate,b=ye.type;U(),nt.autoReset=y,ye.enabled=F,ye.autoUpdate=H,ye.needsUpdate=v,ye.type=b}function ee(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function J(y){let F=y.target;F.removeEventListener("dispose",J),Me(F)}function Me(y){Ne(y),pe.remove(y)}function Ne(y){let F=pe.get(y).programs;F!==void 0&&(F.forEach(function(H){q.releaseProgram(H)}),y.isShaderMaterial&&q.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,H,v,b,O){F===null&&(F=be);let $=b.isMesh&&b.matrixWorld.determinant()<0,ae=mn(y,F,H,v,b);xe.setMaterial(v,$);let j=H.index,fe=1;if(v.wireframe===!0){if(j=_.getWireframeAttribute(H),j===void 0)return;fe=2}let _e=H.drawRange,ge=H.attributes.position,ze=_e.start*fe,Ge=(_e.start+_e.count)*fe;O!==null&&(ze=Math.max(ze,O.start*fe),Ge=Math.min(Ge,(O.start+O.count)*fe)),j!==null?(ze=Math.max(ze,0),Ge=Math.min(Ge,j.count)):ge!=null&&(ze=Math.max(ze,0),Ge=Math.min(Ge,ge.count));let ut=Ge-ze;if(ut<0||ut===1/0)return;oe.setup(b,v,ae,H,j);let st,it=he;if(j!==null&&(st=w.get(j),it=Ce,it.setIndex(st)),b.isMesh)v.wireframe===!0?(xe.setLineWidth(v.wireframeLinewidth*pt()),it.setMode(C.LINES)):it.setMode(C.TRIANGLES);else if(b.isLine){let Re=v.linewidth;Re===void 0&&(Re=1),xe.setLineWidth(Re*pt()),b.isLineSegments?it.setMode(C.LINES):b.isLineLoop?it.setMode(C.LINE_LOOP):it.setMode(C.LINE_STRIP)}else b.isPoints?it.setMode(C.POINTS):b.isSprite&&it.setMode(C.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)Vi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))it.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{let Re=b._multiDrawStarts,ct=b._multiDrawCounts,Ye=b._multiDrawCount,kt=j?w.get(j).bytesPerElement:1,Mi=pe.get(v).currentProgram.getUniforms();for(let Vt=0;Vt<Ye;Vt++)Mi.setValue(C,"_gl_DrawID",Vt),it.render(Re[Vt]/kt,ct[Vt])}else if(b.isInstancedMesh)it.renderInstances(ze,ut,b.count);else if(H.isInstancedBufferGeometry){let Re=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ct=Math.min(H.instanceCount,Re);it.renderInstances(ze,ut,ct)}else it.render(ze,ut)};function Qe(y,F,H){y.transparent===!0&&y.side===Qt&&y.forceSinglePass===!1?(y.side=Ft,y.needsUpdate=!0,Fn(y,F,H),y.side=Rn,y.needsUpdate=!0,Fn(y,F,H),y.side=Qt):Fn(y,F,H)}this.compile=function(y,F,H=null){H===null&&(H=y),f=Te.get(H),f.init(F),T.push(f),H.traverseVisible(function(b){b.isLight&&b.layers.test(F.layers)&&(f.pushLight(b),b.castShadow&&f.pushShadow(b))}),y!==H&&y.traverseVisible(function(b){b.isLight&&b.layers.test(F.layers)&&(f.pushLight(b),b.castShadow&&f.pushShadow(b))}),f.setupLights();let v=new Set;return y.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let O=b.material;if(O)if(Array.isArray(O))for(let $=0;$<O.length;$++){let ae=O[$];Qe(ae,H,b),v.add(ae)}else Qe(O,H,b),v.add(O)}),f=T.pop(),v},this.compileAsync=function(y,F,H=null){let v=this.compile(y,F,H);return new Promise(b=>{function O(){if(v.forEach(function($){pe.get($).currentProgram.isReady()&&v.delete($)}),v.size===0){b(y);return}setTimeout(O,10)}Ue.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let Xe=null;function Pt(y){Xe&&Xe(y)}function It(){Mn.stop()}function ds(){Mn.start()}let Mn=new Rh;Mn.setAnimationLoop(Pt),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(y){Xe=y,te.setAnimationLoop(y),y===null?Mn.stop():Mn.start()},te.addEventListener("sessionstart",It),te.addEventListener("sessionend",ds),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(F),F=te.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,F,N),f=Te.get(y,T.length),f.init(F),T.push(f),Q.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),et.setFromProjectionMatrix(Q,rn,F.reversedDepth),Z=this.localClippingEnabled,qe=re.init(this.clippingPlanes,Z),m=G.get(y,I.length),m.init(),I.push(m),te.enabled===!0&&te.isPresenting===!0){let O=M.xr.getDepthSensingMesh();O!==null&&fn(O,F,-1/0,M.sortObjects)}fn(y,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(le,ue),ke=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ke&&Se.addToRenderList(m,y),this.info.render.frame++,qe===!0&&re.beginShadows();let H=f.state.shadowsArray;ye.render(H,y,F),qe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let v=m.opaque,b=m.transmissive;if(f.setupLights(),F.isArrayCamera){let O=F.cameras;if(b.length>0)for(let $=0,ae=O.length;$<ae;$++){let j=O[$];pn(v,b,y,j)}ke&&Se.render(y);for(let $=0,ae=O.length;$<ae;$++){let j=O[$];fs(m,y,j,j.viewport)}}else b.length>0&&pn(v,b,y,F),ke&&Se.render(y),fs(m,y,F);N!==null&&P===0&&(De.updateMultisampleRenderTarget(N),De.updateRenderTargetMipmap(N)),y.isScene===!0&&y.onAfterRender(M,y,F),oe.resetDefaultState(),E=-1,S=null,T.pop(),T.length>0?(f=T[T.length-1],qe===!0&&re.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,I.pop(),I.length>0?m=I[I.length-1]:m=null};function fn(y,F,H,v){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||et.intersectsSprite(y)){v&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Q);let $=z.update(y),ae=y.material;ae.visible&&m.push(y,$,ae,H,Pe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||et.intersectsObject(y))){let $=z.update(y),ae=y.material;if(v&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Pe.copy($.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(Q)),Array.isArray(ae)){let j=$.groups;for(let fe=0,_e=j.length;fe<_e;fe++){let ge=j[fe],ze=ae[ge.materialIndex];ze&&ze.visible&&m.push(y,$,ze,H,Pe.z,ge)}}else ae.visible&&m.push(y,$,ae,H,Pe.z,null)}}let O=y.children;for(let $=0,ae=O.length;$<ae;$++)fn(O[$],F,H,v)}function fs(y,F,H,v){let b=y.opaque,O=y.transmissive,$=y.transparent;f.setupLightsView(H),qe===!0&&re.setGlobalState(M.clippingPlanes,H),v&&xe.viewport(D.copy(v)),b.length>0&&Lt(b,F,H),O.length>0&&Lt(O,F,H),$.length>0&&Lt($,F,H),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function pn(y,F,H,v){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[v.id]===void 0&&(f.state.transmissionRenderTarget[v.id]=new vt(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Ht:un,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let O=f.state.transmissionRenderTarget[v.id],$=v.viewport||D;O.setSize($.z*M.transmissionResolutionScale,$.w*M.transmissionResolutionScale);let ae=M.getRenderTarget(),j=M.getActiveCubeFace(),fe=M.getActiveMipmapLevel();M.setRenderTarget(O),M.getClearColor(W),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),ke&&Se.render(H);let _e=M.toneMapping;M.toneMapping=Ln;let ge=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),f.setupLightsView(v),qe===!0&&re.setGlobalState(M.clippingPlanes,v),Lt(y,H,v),De.updateMultisampleRenderTarget(O),De.updateRenderTargetMipmap(O),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ge=0,ut=F.length;Ge<ut;Ge++){let st=F[Ge],it=st.object,Re=st.geometry,ct=st.material,Ye=st.group;if(ct.side===Qt&&it.layers.test(v.layers)){let kt=ct.side;ct.side=Ft,ct.needsUpdate=!0,Nn(it,H,v,Re,ct,Ye),ct.side=kt,ct.needsUpdate=!0,ze=!0}}ze===!0&&(De.updateMultisampleRenderTarget(O),De.updateRenderTargetMipmap(O))}M.setRenderTarget(ae,j,fe),M.setClearColor(W,Y),ge!==void 0&&(v.viewport=ge),M.toneMapping=_e}function Lt(y,F,H){let v=F.isScene===!0?F.overrideMaterial:null;for(let b=0,O=y.length;b<O;b++){let $=y[b],ae=$.object,j=$.geometry,fe=$.group,_e=$.material;_e.allowOverride===!0&&v!==null&&(_e=v),ae.layers.test(H.layers)&&Nn(ae,F,H,j,_e,fe)}}function Nn(y,F,H,v,b,O){y.onBeforeRender(M,F,H,v,b,O),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),b.onBeforeRender(M,F,H,v,y,O),b.transparent===!0&&b.side===Qt&&b.forceSinglePass===!1?(b.side=Ft,b.needsUpdate=!0,M.renderBufferDirect(H,F,v,b,y,O),b.side=Rn,b.needsUpdate=!0,M.renderBufferDirect(H,F,v,b,y,O),b.side=Qt):M.renderBufferDirect(H,F,v,b,y,O),y.onAfterRender(M,F,H,v,b,O)}function Fn(y,F,H){F.isScene!==!0&&(F=be);let v=pe.get(y),b=f.state.lights,O=f.state.shadowsArray,$=b.state.version,ae=q.getParameters(y,b.state,O,F,H),j=q.getProgramCacheKey(ae),fe=v.programs;v.environment=y.isMeshStandardMaterial?F.environment:null,v.fog=F.fog,v.envMap=(y.isMeshStandardMaterial?lt:ot).get(y.envMap||v.environment),v.envMapRotation=v.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,fe===void 0&&(y.addEventListener("dispose",J),fe=new Map,v.programs=fe);let _e=fe.get(j);if(_e!==void 0){if(v.currentProgram===_e&&v.lightsStateVersion===$)return ps(y,ae),_e}else ae.uniforms=q.getUniforms(y),y.onBeforeCompile(ae,M),_e=q.acquireProgram(ae,j),fe.set(j,_e),v.uniforms=ae.uniforms;let ge=v.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ge.clippingPlanes=re.uniform),ps(y,ae),v.needsLights=ms(y),v.lightsStateVersion=$,v.needsLights&&(ge.ambientLightColor.value=b.state.ambient,ge.lightProbe.value=b.state.probe,ge.directionalLights.value=b.state.directional,ge.directionalLightShadows.value=b.state.directionalShadow,ge.spotLights.value=b.state.spot,ge.spotLightShadows.value=b.state.spotShadow,ge.rectAreaLights.value=b.state.rectArea,ge.ltc_1.value=b.state.rectAreaLTC1,ge.ltc_2.value=b.state.rectAreaLTC2,ge.pointLights.value=b.state.point,ge.pointLightShadows.value=b.state.pointShadow,ge.hemisphereLights.value=b.state.hemi,ge.directionalShadowMap.value=b.state.directionalShadowMap,ge.directionalShadowMatrix.value=b.state.directionalShadowMatrix,ge.spotShadowMap.value=b.state.spotShadowMap,ge.spotLightMatrix.value=b.state.spotLightMatrix,ge.spotLightMap.value=b.state.spotLightMap,ge.pointShadowMap.value=b.state.pointShadowMap,ge.pointShadowMatrix.value=b.state.pointShadowMatrix),v.currentProgram=_e,v.uniformsList=null,_e}function yi(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=as.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function ps(y,F){let H=pe.get(y);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function mn(y,F,H,v,b){F.isScene!==!0&&(F=be),De.resetTextureUnits();let O=F.fog,$=v.isMeshStandardMaterial?F.environment:null,ae=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:li,j=(v.isMeshStandardMaterial?lt:ot).get(v.envMap||$),fe=v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,_e=!!H.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),ge=!!H.morphAttributes.position,ze=!!H.morphAttributes.normal,Ge=!!H.morphAttributes.color,ut=Ln;v.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ut=M.toneMapping);let st=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=st!==void 0?st.length:0,Re=pe.get(v),ct=f.state.lights;if(qe===!0&&(Z===!0||y!==S)){let Dt=y===S&&v.id===E;re.setState(v,y,Dt)}let Ye=!1;v.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ct.state.version||Re.outputColorSpace!==ae||b.isBatchedMesh&&Re.batching===!1||!b.isBatchedMesh&&Re.batching===!0||b.isBatchedMesh&&Re.batchingColor===!0&&b.colorTexture===null||b.isBatchedMesh&&Re.batchingColor===!1&&b.colorTexture!==null||b.isInstancedMesh&&Re.instancing===!1||!b.isInstancedMesh&&Re.instancing===!0||b.isSkinnedMesh&&Re.skinning===!1||!b.isSkinnedMesh&&Re.skinning===!0||b.isInstancedMesh&&Re.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&Re.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&Re.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&Re.instancingMorph===!1&&b.morphTexture!==null||Re.envMap!==j||v.fog===!0&&Re.fog!==O||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==re.numPlanes||Re.numIntersection!==re.numIntersection)||Re.vertexAlphas!==fe||Re.vertexTangents!==_e||Re.morphTargets!==ge||Re.morphNormals!==ze||Re.morphColors!==Ge||Re.toneMapping!==ut||Re.morphTargetsCount!==it)&&(Ye=!0):(Ye=!0,Re.__version=v.version);let kt=Re.currentProgram;Ye===!0&&(kt=Fn(v,F,b));let Mi=!1,Vt=!1,_s=!1,ht=kt.getUniforms(),Yt=Re.uniforms;if(xe.useProgram(kt.program)&&(Mi=!0,Vt=!0,_s=!0),v.id!==E&&(E=v.id,Vt=!0),Mi||S!==y){xe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ht.setValue(C,"projectionMatrix",y.projectionMatrix),ht.setValue(C,"viewMatrix",y.matrixWorldInverse);let Bt=ht.map.cameraPosition;Bt!==void 0&&Bt.setValue(C,ve.setFromMatrixPosition(y.matrixWorld)),Ie.logarithmicDepthBuffer&&ht.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&ht.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,Vt=!0,_s=!0)}if(b.isSkinnedMesh){ht.setOptional(C,b,"bindMatrix"),ht.setOptional(C,b,"bindMatrixInverse");let Dt=b.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(C,"boneTexture",Dt.boneTexture,De))}b.isBatchedMesh&&(ht.setOptional(C,b,"batchingTexture"),ht.setValue(C,"batchingTexture",b._matricesTexture,De),ht.setOptional(C,b,"batchingIdTexture"),ht.setValue(C,"batchingIdTexture",b._indirectTexture,De),ht.setOptional(C,b,"batchingColorTexture"),b._colorsTexture!==null&&ht.setValue(C,"batchingColorTexture",b._colorsTexture,De));let Zt=H.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ne.update(b,H,kt),(Vt||Re.receiveShadow!==b.receiveShadow)&&(Re.receiveShadow=b.receiveShadow,ht.setValue(C,"receiveShadow",b.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(Yt.envMap.value=j,Yt.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&F.environment!==null&&(Yt.envMapIntensity.value=F.environmentIntensity),Vt&&(ht.setValue(C,"toneMappingExposure",M.toneMappingExposure),Re.needsLights&&Ot(Yt,_s),O&&v.fog===!0&&K.refreshFogUniforms(Yt,O),K.refreshMaterialUniforms(Yt,v,V,se,f.state.transmissionRenderTarget[y.id]),as.upload(C,yi(Re),Yt,De)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(as.upload(C,yi(Re),Yt,De),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&ht.setValue(C,"center",b.center),ht.setValue(C,"modelViewMatrix",b.modelViewMatrix),ht.setValue(C,"normalMatrix",b.normalMatrix),ht.setValue(C,"modelMatrix",b.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){let Dt=v.uniformsGroups;for(let Bt=0,yo=Dt.length;Bt<yo;Bt++){let ei=Dt[Bt];Le.update(ei,kt),Le.bind(ei,kt)}}return kt}function Ot(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function ms(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,F,H){let v=pe.get(y);v.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,v.__autoAllocateDepthBuffer===!1&&(v.__useRenderToTexture=!1),pe.get(y.texture).__webglTexture=F,pe.get(y.depthTexture).__webglTexture=v.__autoAllocateDepthBuffer?void 0:H,v.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let H=pe.get(y);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let jn=C.createFramebuffer();this.setRenderTarget=function(y,F=0,H=0){N=y,A=F,P=H;let v=!0,b=null,O=!1,$=!1;if(y){let j=pe.get(y);if(j.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),v=!1;else if(j.__webglFramebuffer===void 0)De.setupRenderTarget(y);else if(j.__hasExternalTextures)De.rebindTextures(y,pe.get(y.texture).__webglTexture,pe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ge=y.depthTexture;if(j.__boundDepthTexture!==ge){if(ge!==null&&pe.has(ge)&&(y.width!==ge.image.width||y.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(y)}}let fe=y.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&($=!0);let _e=pe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(_e[F])?b=_e[F][H]:b=_e[F],O=!0):y.samples>0&&De.useMultisampledRTT(y)===!1?b=pe.get(y).__webglMultisampledFramebuffer:Array.isArray(_e)?b=_e[H]:b=_e,D.copy(y.viewport),B.copy(y.scissor),k=y.scissorTest}else D.copy(we).multiplyScalar(V).floor(),B.copy(Be).multiplyScalar(V).floor(),k=Ke;if(H!==0&&(b=jn),xe.bindFramebuffer(C.FRAMEBUFFER,b)&&v&&xe.drawBuffers(y,b),xe.viewport(D),xe.scissor(B),xe.setScissorTest(k),O){let j=pe.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,j.__webglTexture,H)}else if($){let j=F;for(let fe=0;fe<y.textures.length;fe++){let _e=pe.get(y.textures[fe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+fe,_e.__webglTexture,H,j)}}else if(y!==null&&H!==0){let j=pe.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,j.__webglTexture,H)}E=-1},this.readRenderTargetPixels=function(y,F,H,v,b,O,$,ae=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j=pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&$!==void 0&&(j=j[$]),j){xe.bindFramebuffer(C.FRAMEBUFFER,j);try{let fe=y.textures[ae],_e=fe.format,ge=fe.type;if(!Ie.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-v&&H>=0&&H<=y.height-b&&(y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ae),C.readPixels(F,H,v,b,Ee.convert(_e),Ee.convert(ge),O))}finally{let fe=N!==null?pe.get(N).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(y,F,H,v,b,O,$,ae=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j=pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&$!==void 0&&(j=j[$]),j)if(F>=0&&F<=y.width-v&&H>=0&&H<=y.height-b){xe.bindFramebuffer(C.FRAMEBUFFER,j);let fe=y.textures[ae],_e=fe.format,ge=fe.type;if(!Ie.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.bufferData(C.PIXEL_PACK_BUFFER,O.byteLength,C.STREAM_READ),y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ae),C.readPixels(F,H,v,b,Ee.convert(_e),Ee.convert(ge),0);let Ge=N!==null?pe.get(N).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,Ge);let ut=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await nh(C,ut,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,O),C.deleteBuffer(ze),C.deleteSync(ut),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,H=0){let v=Math.pow(2,-H),b=Math.floor(y.image.width*v),O=Math.floor(y.image.height*v),$=F!==null?F.x:0,ae=F!==null?F.y:0;De.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,$,ae,b,O),xe.unbindTexture()};let vo=C.createFramebuffer(),gs=C.createFramebuffer();this.copyTextureToTexture=function(y,F,H=null,v=null,b=0,O=null){O===null&&(b!==0?(Vi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),O=b,b=0):O=0);let $,ae,j,fe,_e,ge,ze,Ge,ut,st=y.isCompressedTexture?y.mipmaps[O]:y.image;if(H!==null)$=H.max.x-H.min.x,ae=H.max.y-H.min.y,j=H.isBox3?H.max.z-H.min.z:1,fe=H.min.x,_e=H.min.y,ge=H.isBox3?H.min.z:0;else{let Zt=Math.pow(2,-b);$=Math.floor(st.width*Zt),ae=Math.floor(st.height*Zt),y.isDataArrayTexture?j=st.depth:y.isData3DTexture?j=Math.floor(st.depth*Zt):j=1,fe=0,_e=0,ge=0}v!==null?(ze=v.x,Ge=v.y,ut=v.z):(ze=0,Ge=0,ut=0);let it=Ee.convert(F.format),Re=Ee.convert(F.type),ct;F.isData3DTexture?(De.setTexture3D(F,0),ct=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(De.setTexture2DArray(F,0),ct=C.TEXTURE_2D_ARRAY):(De.setTexture2D(F,0),ct=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let Ye=C.getParameter(C.UNPACK_ROW_LENGTH),kt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Mi=C.getParameter(C.UNPACK_SKIP_PIXELS),Vt=C.getParameter(C.UNPACK_SKIP_ROWS),_s=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,st.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,st.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,_e),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ge);let ht=y.isDataArrayTexture||y.isData3DTexture,Yt=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let Zt=pe.get(y),Dt=pe.get(F),Bt=pe.get(Zt.__renderTarget),yo=pe.get(Dt.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Bt.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,yo.__webglFramebuffer);for(let ei=0;ei<j;ei++)ht&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(y).__webglTexture,b,ge+ei),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(F).__webglTexture,O,ut+ei)),C.blitFramebuffer(fe,_e,$,ae,ze,Ge,$,ae,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(b!==0||y.isRenderTargetTexture||pe.has(y)){let Zt=pe.get(y),Dt=pe.get(F);xe.bindFramebuffer(C.READ_FRAMEBUFFER,vo),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,gs);for(let Bt=0;Bt<j;Bt++)ht?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Zt.__webglTexture,b,ge+Bt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Zt.__webglTexture,b),Yt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.__webglTexture,O,ut+Bt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Dt.__webglTexture,O),b!==0?C.blitFramebuffer(fe,_e,$,ae,ze,Ge,$,ae,C.COLOR_BUFFER_BIT,C.NEAREST):Yt?C.copyTexSubImage3D(ct,O,ze,Ge,ut+Bt,fe,_e,$,ae):C.copyTexSubImage2D(ct,O,ze,Ge,fe,_e,$,ae);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Yt?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(ct,O,ze,Ge,ut,$,ae,j,it,Re,st.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(ct,O,ze,Ge,ut,$,ae,j,it,st.data):C.texSubImage3D(ct,O,ze,Ge,ut,$,ae,j,it,Re,st):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,O,ze,Ge,$,ae,it,Re,st.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,O,ze,Ge,st.width,st.height,it,st.data):C.texSubImage2D(C.TEXTURE_2D,O,ze,Ge,$,ae,it,Re,st);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ye),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,kt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Mi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Vt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,_s),O===0&&F.generateMipmaps&&C.generateMipmap(ct),xe.unbindTexture()},this.initRenderTarget=function(y){pe.get(y).__webglFramebuffer===void 0&&De.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?De.setTextureCube(y,0):y.isData3DTexture?De.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?De.setTexture2DArray(y,0):De.setTexture2D(y,0),xe.unbindTexture()},this.resetState=function(){A=0,P=0,N=null,xe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var cs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vg=new Qi(-1,1,1,-1,0,1),kl=class extends bt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},yg=new kl,Kn=class{constructor(e){this._mesh=new Je(yg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var po=class extends qt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Un.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Kn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lr=class extends qt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mo=class extends qt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var go=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ht}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new po(cs),this.copyPass.material.blending=hn,this.clock=new Qs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lr!==void 0&&(a instanceof lr?n=!0:a instanceof mo&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _o=class extends qt{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ae}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Dh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var hs=class i extends qt{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vt(r,a,{type:Ht}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new vt(r,a,{type:Ht});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new vt(r,a,{type:Ht});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Dh;this.highPassUniforms=Un.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Un.clone(cs.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:cs.vertexShader,fragmentShader:cs.fragmentShader,blending:er,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new St,this._fsQuad=new Kn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};hs.BlurDirectionX=new me(1,0);hs.BlurDirectionY=new me(0,1);var cr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var xo=class extends qt{constructor(){super(),this.uniforms=Un.clone(cr.uniforms),this.material=new qs({name:cr.name,uniforms:this.uniforms,vertexShader:cr.vertexShader,fragmentShader:cr.fragmentShader}),this._fsQuad=new Kn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===Ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ji?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ma&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Uh="data:image/webp;base64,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";var Sg=395531,Vl=new Ae(1.5,.12,.08),Gl=new Ae(.5,1.35,.2),us=-61,Nh=1.55,yt={w:.8,h:2.25,d:1.1},Wl=7,Ve=()=>(Wl=Wl*16807%2147483647,Wl/2147483647);function Xl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ci(n);return s.colorSpace=xt,s.anisotropy=8,s}function Fh(){let n=()=>{let T=document.createElement("canvas");return T.width=512,T.height=1440,[T,T.getContext("2d")]},[s,r]=n(),[a,o]=n(),[l,c]=n();r.fillStyle="#07090a",r.fillRect(0,0,512,1440),o.fillStyle="#000",o.fillRect(0,0,512,1440),c.fillStyle="#000",c.fillRect(0,0,512,1440);let h=(T,M,R,A,P,N)=>{r.fillStyle=P,r.fillRect(T,M,R,A),o.fillStyle=`rgb(${N},${N},${N})`,o.fillRect(T,M,R,A)},u=(T,M,R,A=4)=>{r.fillStyle=R,r.fillRect(T,M,A,A),c.fillStyle=R,c.fillRect(T,M,A,A)},d=34,p=478,g=p-d;for(let T of[8,484]){h(T,0,20,1440,"#34393c",70);for(let M=6;M<1440;M+=11)h(T+7,M,6,6,"#050607",0)}let x=["#23282b","#2c3235","#191d1f","#3b4144","#15181a"],m=10;for(;m<1374;){let T=Ve(),M=x[Math.floor(Ve()*x.length)],R=1;if(T<.24){R=2,h(d,m,g,63,M,120);let P=12,N=(g-44)/P;for(let E=0;E<P;E++)for(let S=0;S<2;S++){let D=d+22+E*N,B=m+4+S*29;h(D,B,N-3,26,"#0d0f10",150),h(D+3,B+4,N-15,18,"#2a2f31",190);for(let k=0;k<4;k++)h(D+5,B+6+k*4,N-19,2,"#090a0b",40);u(D+N-9,B+5,Ve()<.93?"#2fd873":"#ffae34",3)}}else if(T<.5){h(d,m,g,30,M,130),h(d+4,m+5,10,20,"#5a6266",230),h(p-14,m+5,10,20,"#5a6266",230);for(let A=d+26;A<p-150;A+=6)for(let P=m+6;P<m+33-8;P+=6)h(A+P/6%2*3,P,3,3,"#040505",10);h(p-138,m+7,62,16,"#0c0e0f",160),h(p-68,m+10,26,8,"#8d979b",135),u(p-32,m+8,"#3aa0ff"),u(p-32,m+18,"#2fd873")}else if(T<.66){h(d,m,g,30,"#1b2023",130);for(let P=0;P<24;P++)for(let N=0;N<2;N++){let E=d+18+P*15+Math.floor(P/6)*5;h(E,m+4+N*13,12,9,"#030404",20),Ve()<.72&&u(E+1,m+3+N*13,Ve()<.8?"#3df07e":"#ffb13d",3)}let A=["#2b5f9e","#8f9699","#b58a1d","#2b5f9e"][Math.floor(Ve()*4)];for(let P=0;P<15;P++){let N=d+22+Math.floor(Ve()*24)*15.5,E=Ve()<.5?d-4:p+4;for(let[S,D,B]of[[r,"#050606",6],[r,A,4],[o,"#eee",4]])S.strokeStyle=D,S.lineWidth=B,S.beginPath(),S.moveTo(N,m+14),S.bezierCurveTo(N,m+60+Ve()*20,E,m+34,E,m+74),S.stroke()}m+=33,h(d,m,g,4,"#22272a",90)}else if(T<.8){R=4;let A=129;h(d,m,g,A,M,130);for(let P=m+12;P<m+A-12;P+=8)for(let N=d+28;N<p-130;N+=9)h(N+P/8%2*4,P,5,5,"#040505",8);h(p-116,m+12,92,A-24,"#101314",170),h(p-106,m+24,72,24,"#0b2a33",150),c.fillStyle="#123f4c",c.fillRect(p-106,m+24,72,24),c.fillStyle="#7fd6ee",c.fillRect(p-100,m+30,44,3),c.fillRect(p-100,m+38,30,3),u(p-100,m+62,"#2fd873",5),u(p-86,m+62,"#3aa0ff",5)}else R=1+Math.floor(Ve()*2),h(d,m,g,33*R-3,"#101315",110),h(d+10,m+10,5,5,"#4a5154",60),h(p-15,m+10,5,5,"#4a5154",60);m+=33*R}let f=r.createLinearGradient(0,0,0,1440);f.addColorStop(0,"#000c"),f.addColorStop(.07,"#0000"),f.addColorStop(.75,"#0000"),f.addColorStop(1,"#000b"),r.fillStyle=f,r.fillRect(0,0,512,1440);let I=(T,M)=>{let R=new ci(T);return M&&(R.colorSpace=xt),R.anisotropy=8,R};return{map:I(s,!0),bump:I(a,!1),emissive:I(l,!0)}}function bg(){let t=document.createElement("canvas"),n=document.createElement("canvas");t.width=t.height=n.width=n.height=1024;let s=t.getContext("2d"),r=n.getContext("2d");r.fillStyle="#555",r.fillRect(0,0,1024,1024);for(let a=0;a<4;a++)for(let o=0;o<4;o++){let l=74+Ve()*12;s.fillStyle=`rgb(${l},${l+4},${l+6})`,s.fillRect(a*256,o*256,256,256);for(let c=0;c<900;c++){let h=Ve();s.fillStyle=h<.5?"#0000001f":"#ffffff14",s.fillRect(a*256+Ve()*256,o*256+Ve()*256,1+Ve()*3,1+Ve()*2)}if((a*4+o)%5===2)for(let c=24;c<238;c+=13)for(let h=24;h<238;h+=13)s.fillStyle="#0a0c0d",s.beginPath(),s.arc(a*256+c,o*256+h,3.6,0,7),s.fill();s.strokeStyle="#14181a",s.lineWidth=5,s.strokeRect(a*256,o*256,256,256),s.strokeStyle="#8d979b55",s.lineWidth=1.5,s.strokeRect(a*256+4,o*256+4,248,248)}for(let a=0;a<60;a++){let o=Ve()*1024,l=Ve()*1024,c=Ve()*7,h=20+Ve()*90,u=Ve()<.5?"#8a8a8a30":"#22222240";for(let d of[s,r])d.strokeStyle=u,d.lineWidth=1+Ve()*5,d.beginPath(),d.moveTo(o,l),d.lineTo(o+Math.cos(c)*h,l+Math.sin(c)*h),d.stroke()}return[t,n].map((a,o)=>{let l=new ci(a);return o||(l.colorSpace=xt),l.wrapS=l.wrapT=Bi,l.repeat.set(24/2.4,84/2.4),l.anisotropy=16,l})}var Eg=i=>Xl(512,128,e=>{e.fillStyle="#d9dee0",e.fillRect(0,0,512,128),e.fillStyle="#14181a",e.fillRect(8,8,112,112),e.fillStyle="#d9dee0",e.font='600 64px "Chakra Petch", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("A",64,68),e.fillStyle="#14181a",e.textAlign="left",e.font='600 72px "Chakra Petch", sans-serif',e.fillText(i,142,68)});function Oh(i,{reduced:e,onOwned:t}){let n=new uo({canvas:i,antialias:!1,powerPreference:"high-performance"});n.toneMapping=ji,n.toneMappingExposure=1.15;let s=new Yi;s.background=new Ae(Sg),s.fog=new Os(659475,.026);let r=new Mt(52,1,.1,160),a=new Yi,o=(v,b,O,$,ae,j,fe)=>{let _e=new Je(new cn(v,b,O),new St({color:new Ae(fe,fe*1.04,fe*1.08),side:Qt}));_e.position.set($,ae,j),a.add(_e)};o(20,10,20,0,0,0,.035);for(let v of[-3,0,3])o(.35,.1,15,v,4.5,0,9);o(18,.1,18,0,-4.5,0,.12);let l=new os(n);s.environment=l.fromScene(a,.03).texture,s.environmentIntensity=.75,l.dispose(),s.add(new $s(14674672,2106922,.35));let c=(v,b,O,$,ae,j)=>{let fe=new Ks(v,b,O,1.7);return fe.position.set($,ae,j),s.add(fe),fe};for(let v of[11,2,-7,-17,-27,-37,-47,-56])c(15397879,17,15,0,3.5,v);let h=[];for(let v=-16;v<72;v++)if(!((v+18)%18>15))for(let b of[-1,1])for(let O of[0,1])h.push({s:b,x:b*(Nh+yt.d/2+O*3.1),z:-.6-v*yt.w,own:0,forced:!1,jit:Ve()*.05,door:Ve()<.3,v:Math.floor(Ve()*6)});let u=new $e,d=new on,p=new L(1,1,1),g=new L(0,1,0),x=(v,b,O)=>new L(v,b,O),m=new Et({color:1382683,roughness:.42,metalness:.75}),f=new Et({color:9147544,roughness:.38,metalness:.9}),I=[],T=(v,b,O,$,ae=!1)=>{let j=new zs(v,b,O.length);return O.forEach((fe,_e)=>{$(fe),j.setMatrixAt(_e,u)}),j.frustumCulled=!1,ae&&(j.scale.y=-1),s.add(j),j},M=(v,b,O,$)=>[!1,!0].map(ae=>T(v,b,O,$,ae)),R=new cn(1,1,1),A=v=>u.compose(x(v[0],v[1],v[2]),d.identity(),x(v[3],v[4],v[5])),P=v=>v.x-v.s*yt.d/2,N=[];for(let v of h){let b=P(v),O=v.x+v.s*.04;N.push([O,yt.h/2,v.z,yt.d-.08,yt.h-.02,yt.w-.02]);for(let $ of[-1,1])N.push([b+v.s*.04,yt.h/2,v.z+$*(yt.w/2-.028),.1,yt.h,.05]);N.push([b+v.s*.04,yt.h-.06,v.z,.1,.12,yt.w-.01],[b+v.s*.04,.06,v.z,.1,.12,yt.w-.01])}M(R,m,N,A);let E=new Kt(.7,2.02),S=v=>d.setFromAxisAngle(g,-v.s*Math.PI/2);for(let v=0;v<6;v++){let b=h.filter(j=>j.v===v),O=Fh(),$=new Et({map:O.map,bumpMap:O.bump,bumpScale:2.2,emissiveMap:O.emissive,emissive:16777215,emissiveIntensity:1.5,roughness:.46,metalness:.55}),[ae]=M(E,$,b,j=>u.compose(x(P(j)+j.s*.066-j.s*.068,1.13,j.z),S(j),p));ae.userData.list=b,I.push(ae)}let D=h.filter(v=>v.door),B=new Et({color:329738,roughness:.22,metalness:.6,transparent:!0,opacity:.62});T(E,B,D,v=>u.compose(x(P(v)-v.s*.016,1.13,v.z),S(v),x(1.04,1.02,1))),T(R,f,D,v=>u.compose(x(P(v)-v.s*.035,1.15,v.z+.31),d.identity(),x(.025,.24,.025)));let k=v=>P(v)-v.s*.012,W=M(new cn(.014,.022,.46),new St({color:16777215}),h,v=>u.makeTranslation(k(v),yt.h-.06,v.z)),Y=new Ae,X=v=>{Y.copy(Vl).lerp(Gl,h[v].own);for(let b of W)b.setColorAt(v,Y)};h.forEach((v,b)=>X(b));let se=[],V=[];for(let v of h)if(Math.abs(v.x)<3)for(let b=0;b<12;b++)se.push(P(v)-v.s*.02,.25+Ve()*1.75,v.z-.28+Ve()*.56),V.push(Ve());let le=new bt;le.setAttribute("position",new at(se,3)),le.setAttribute("phase",new at(V,1));let ue=new dt({uniforms:{t:{value:0},px:{value:1}},vertexShader:`attribute float phase; uniform float t, px; varying vec3 c; varying float a;
      void main(){ vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(px*9./-p.z,.8,5.*px); a=step(.35,fract(phase*7.+t*(.4+phase*2.)))*exp(p.z*.05)*.9;
      c=phase<.14?vec3(1.,.6,.18):phase<.72?vec3(.25,1.,.45):vec3(.3,.62,1.); }`,fragmentShader:"varying vec3 c; varying float a; void main(){ if(a<.02)discard; gl_FragColor=vec4(c*1.2,a); }",transparent:!0,depthWrite:!1});s.add(new $i(le,ue));let[we,Be]=bg(),Ke=new Et({map:we,roughnessMap:Be,roughness:.85,metalness:.15,transparent:!0});Ke.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
      float graze = pow(1. - abs(dot(normalize(vViewPosition), normal)), 3.);
      diffuseColor.a = mix(.95, .58, graze);
      #include <opaque_fragment>`)};let et=new Je(new Kt(24,84),Ke);et.rotation.x=-Math.PI/2,et.position.z=-25,s.add(et);let qe=Xl(64,64,v=>{let b=v.createLinearGradient(0,0,64,0);b.addColorStop(0,"#000"),b.addColorStop(.25,"#000a"),b.addColorStop(1,"#0000"),v.fillStyle=b,v.fillRect(0,0,64,64)});for(let v of[-1,1]){let b=new Je(new Kt(.75,70.4),new St({map:qe,transparent:!0,opacity:.8,depthWrite:!1}));b.rotation.set(-Math.PI/2,0,v>0?Math.PI:0),b.position.set(v*(Nh-.37),.004,-22.4),b.renderOrder=2,s.add(b)}let Z=new Et({color:4870742,roughness:.92,metalness:0}),Q=new Et({color:1777699,roughness:.85,metalness:.2}),ve=[[-9,2.3,-25,.2,4.6,84],[9,2.3,-25,.2,4.6,84],[0,2.3,us-1.6,18,4.6,.2]];M(R,Z,ve,A),T(R,Q,[[0,4.7,-25,18,.2,84]],A);let Pe=[];for(let v=14;v>us;v-=2.4)Pe.push([0,4.57,v,18,.06,.05]);for(let v=-8.4;v<9;v+=2.4)Pe.push([v,4.57,-25,.05,.06,84]);M(R,m,Pe,A);let be=(v,b,O,$,ae)=>{let j=new Je(new Vs(v,v,76,20),new Et({color:$,roughness:ae,metalness:.5}));j.rotation.x=Math.PI/2,j.position.set(b,O,-24),s.add(j)};be(.3,-3.3,4.15,10134439,.4),be(.3,3.3,4.15,10134439,.4),be(.05,.95,4.25,9183e3,.5),be(.035,-.95,4.3,8226442,.4);let ke=[],pt=[];for(let v=13.8;v>us+3;v-=2.4)for(let b of[-.62,.62])ke.push([b,3.93,v,.09,.02,1.7]),pt.push([b,3.975,v,.15,.07,1.78],[b,4.3,v-.6,.012,.6,.012],[b,4.3,v+.6,.012,.6,.012]);M(R,new St({color:new Ae(1.9,2.05,2.15)}),ke,A),M(R,Q,pt,A);let C=[],tt=72,Ue=-22.5;for(let v of[-1,1]){for(let b of[-.24,.24])C.push([v*2.15+b,2.82,Ue,.025,.1,tt]);for(let b=13;b>-58;b-=.4)C.push([v*2.15,2.78,b,.48,.02,.035]);for(let b=12;b>-58;b-=4.8)for(let O of[-.26,.26])C.push([v*2.15+O,3.7,b,.014,1.8,.014])}M(R,f,C,A);let Ie=new Et({color:14129682,roughness:.5,metalness:0}),xe=[];for(let v of[-1,1]){xe.push([v*1.66,2.72,Ue,.16,.015,tt]);for(let b of[-.08,.08])xe.push([v*1.66+b,2.77,Ue,.012,.11,tt])}for(let v=12.4;v>-57;v-=4.8)for(let b of[-1,1])xe.push([b*1.66,2.5,v,.12,.45,.1]);M(R,Ie,xe,A);let nt=[2115439,2115439,7305082,1513754,7305082].map(v=>new Et({color:v,roughness:.65}));for(let v of[-1,1])for(let b=0;b<11;b++){let O=[];for(let $=13.5;$>-58.5;$-=2)O.push(x(v*2.15-.2+b%6*.075+(Ve()-.5)*.035,2.81+Math.floor(b/6)*.034+Ve()*.012,$));s.add(new Je(new hi(new qn(O),110,.017,6),nt[b%5]))}for(let v of h)if(Math.abs(v.x)<3&&Ve()<.55)for(let b=0;b<3;b++){let O=v.z-.2+b*.07+Ve()*.04,$=v.s*(1.95+b*.05),ae=new qn([x($,2.82,O-.25),x($,2.86,O-.08),x($-v.s*.03,2.6,O+Ve()*.06),x($,yt.h,O)]);s.add(new Je(new hi(ae,12,.013,5),nt[(b+v.v)%5]))}let pe=new Et({color:855824,roughness:.6,metalness:0,envMapIntensity:.6}),De=new _n,ot=(v,b,O,$,ae,j,fe)=>{let _e=new Je(R,fe);return _e.scale.set(v,b,O),_e.position.set($,ae,j),De.add(_e),_e},lt=new St({color:Vl.clone()}),w=Fh(),_=new Et({map:w.map,bumpMap:w.bump,bumpScale:2,emissiveMap:w.emissive,emissive:16777215,emissiveIntensity:1.6,roughness:.45,metalness:.55});for(let v=-2;v<=2;v++){ot(.98,2.4,1.1,v,1.2,0,m);let b=new Je(new Kt(.8,2.15),_);b.position.set(v,1.2,.556),De.add(b),ot(.02,2.15,.02,v+.45,1.2,.565,lt)}for(let v=-2.7;v<=2.71;v+=1.35)ot(.05,3,.05,v,1.5,1.35,f);for(let v of[.05,1.05,3])ot(5.45,.04,.04,0,v,1.35,f);let z=(v,b)=>Xl(1024,320,O=>{O.fillStyle="#080c0e",O.fillRect(0,0,1024,320),O.fillStyle=b,O.fillRect(40,40,16,240),O.font='600 150px "Chakra Petch", sans-serif',O.fillText("DC01",90,178),O.font='500 44px "IBM Plex Mono", monospace',O.fillStyle="#cfd9dc",O.fillText("lab.local",92,262),O.fillStyle=b,O.fillText(v,560,262)}),q=[z("not owned","#ff5238"),z("Domain Admin","#b9ff4a")],K=new Je(new Kt(3.2,1),new St({map:q[0],color:new Ae(1.1,1.1,1.1)}));K.position.set(0,3.55,.2),ot(3.3,1.1,.08,0,3.55,.14,pe),De.add(K),De.position.z=us+1,s.add(De);for(let v of[De]){let b=v.clone();b.scale.y=-1,s.add(b)}let G=(v,b)=>h.filter(O=>O.s===v&&Math.abs(O.x)<3).reduce((O,$)=>Math.abs($.z-b)<Math.abs(O.z-b)?$:O),Te=[["WEB01",G(-1,-5)],["FS01",G(1,-14)],["SQL01",G(-1,-23)],["ADM-WS",G(1,-33)],["CA01",G(-1,-44)]],re=[x(-1.45,yt.h-.03,9.4),x(-1.45,2.87,9.4),x(-1.45,2.87,2)],ye=-1;for(let[,v]of Te){let b=v.s*1.45;v.s!==ye&&(re.push(x(ye*1.45,2.87,v.z+3),x(b,2.87,v.z+3)),ye=v.s),re.push(x(b,2.87,v.z+.1),x(b,yt.h-.03,v.z+.1),x(b,yt.h-.03,v.z-.1),x(b,2.87,v.z-.1))}re.push(x(-1.45,2.87,-54),x(0,2.87,-56),x(0,2.45,us+1.6));let Se=new qn(re,!1,"catmullrom",.06);Se.arcLengthDivisions=1500;let ne=1100,he=(v,b)=>{let O=new Je(new hi(Se,ne,v,6),new St({color:b}));return O.frustumCulled=!1,s.add(O),O};he(.006,new Ae(.5,.07,.05));let Ce=he(.011,Gl.clone()),Ee=new Je(new Xs(.028,12,10),new St({color:new Ae(2,2.4,1.7)}));s.add(Ee);for(let[v,b]of Te){let O=new Je(new cn(.52,.13,.012),[pe,pe,pe,pe,new Et({map:Eg(v),roughness:.6}),pe]);O.position.set(b.s*1.27,2.36,b.z+.4),s.add(O)}let oe=2.7,Le=oe*1406/1988,U=-53,te=new Zs().load(Uh,()=>{mn=!0});te.colorSpace=xt,te.anisotropy=16;let ie=new _n,de=(v,b,O,$,ae,j,fe)=>{let _e=new Je(R,fe);_e.scale.set(v,b,O),_e.position.set($,ae,j),ie.add(_e)},ee=new Je(new Kt(oe,Le),new St({map:te,color:new Ae(1.12,1.12,1.12)}));ee.position.z=.045,ie.add(ee),de(oe+.05,Le+.05,.07,0,0,0,pe);for(let v of[-1,1])de(.045,Le+.14,.11,v*(oe/2+.045),0,0,f),de(oe+.135,.045,.11,0,v*(Le/2+.045),0,f),de(.022,3.4,.022,v*.95,Le/2+1.75,0,f),de(.12,.07,.13,v*.95,Le/2+.09,0,pe);ie.position.z=U,s.add(ie);let J=ie.clone();J.scale.y=-1,s.add(J);let Me=c(10116351,0,8,0,1.6,U+1.3),Ne=new Float32Array(1500).map((v,b)=>b%3===0?(Ve()-.5)*8:b%3===1?Ve()*4:12-Ve()*70),Qe=new bt;Qe.setAttribute("position",new At(Ne,3));let Xe=new $i(Qe,new Ji({color:10470586,size:.008,transparent:!0,opacity:.35,depthWrite:!1}));Xe.material.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize = min(gl_PointSize, 3.0);
#include <logdepthbuf_vertex>`)},s.add(Xe);let Pt=[[0,x(.1,1.5,10.35),x(0,1.05,0)],[1,x(-.95,1.4,.4),x(1.5,1.2,-3.2)],[2,x(.15,1.5,-6.2),x(0,1.5,-26)],[3,x(-.75,1.5,-12.6),x(1.5,1.32,-15.6)],[4,x(-.3,3.35,-22),x(.1,1.1,-33)],[5,x(-.3,1.55,U+3.4),x(0,1.72,U)],[6,x(1.1,1.15,-55),x(0,2.35,us)]],It=x(0,0,0),ds=x(0,0,0),Mn=v=>{let b=1;for(;b<Pt.length-1&&v>Pt[b][0];)b++;let[O,$,ae]=Pt[b-1],[j,fe,_e]=Pt[b],ge=en.smoothstep(v,O,j);ds.lerpVectors($,fe,ge),It.lerpVectors(ae,_e,ge)},fn=new go(n,new vt(4,4,{type:Ht,samples:4}));fn.addPass(new _o(s,r));let fs=new hs(new me(4,4),.28,.5,.9);fn.addPass(fs),fn.addPass(new xo);let pn=0,Lt=0,Nn=0,Fn=0,yi=!1,ps=-1,mn=!0,Ot={x:0,y:0,sx:0,sy:0},ms=1,jn=0,vo=0,gs=()=>{let v=i.clientWidth,b=i.clientHeight,O=Math.min(devicePixelRatio||1,v<820?1.5:1.6)*ms;n.setPixelRatio(O),n.setSize(v,b,!1),fn.setPixelRatio(O),fn.setSize(v,b),fs.resolution.set(v/2,b/2),ue.uniforms.px.value=O,r.aspect=v/b,r.fov=v<b?64:52,v>820?r.setViewOffset(v,b,-v*.19,0,v,b):r.setViewOffset(v,b,0,b*.2,v,b),r.updateProjectionMatrix();let $=b/(2*Math.tan(en.degToRad(r.fov/2)));Pt.find(ae=>ae[0]===5)[1].z=U+Math.max((oe+.14)*$/((v>820?.52:.92)*v),Le*$/((v>820?.74:.4)*b)),mn=!0},y=v=>{Lt=e?pn:en.damp(Lt,pn,4.5,v),Math.abs(Lt-pn)<4e-4&&(Lt=pn),Ot.sx=en.damp(Ot.sx,Ot.x,4,v),Ot.sy=en.damp(Ot.sy,Ot.y,4,v),Mn(Lt),r.position.copy(ds).add(x(Ot.sx*.16,-Ot.sy*.08+Math.sin(Nn*.5)*.012,0)),r.lookAt(It.x+Ot.sx*.5,It.y-Ot.sy*.25,It.z);let b=en.clamp(.03+Lt*.2,0,1),O=Math.floor(b*ne);Ce.geometry.setDrawRange(0,O*36),Se.getPointAt(e?b:Nn*.07%1*b,Ee.position);let $=0,ae=!1;if(h.forEach((ge,ze)=>{let Ge=ge.forced||b-ge.jit>(13.5-ge.z)/74?1:0;$+=Ge,ge.own!==Ge&&(ge.own=e||yi?Ge:en.damp(ge.own,Ge,6,v),Math.abs(ge.own-Ge)<.01&&(ge.own=Ge),X(ze),ae=!0)}),ae)for(let ge of W)ge.instanceColor.needsUpdate=!0;$!==ps&&t(ps=$,h.length);let j=en.smoothstep(b,.93,1);lt.color.copy(Vl).lerp(Gl,j);let fe=en.smoothstep(Lt,4.25,4.85)*(1-en.smoothstep(Lt,5.15,5.6));ie.position.y=1.72+(1-fe)*3.9,J.position.y=-ie.position.y,ie.visible=J.visible=fe>.001,Me.intensity=fe*7;let _e=q[j>.5?1:0];K.material.map!==_e&&(K.material.map=_e),ue.uniforms.t.value=Nn,Xe.position.y=Math.sin(Nn*.12)*.25},F=v=>{if(requestAnimationFrame(F),document.hidden){Fn=v;return}let b=Math.min((v-Fn)/1e3,.1);Fn=v;let O=e||yi;O||(Nn+=b),!(O&&!mn&&Lt===pn)&&(!O&&++vo>20&&(jn=b>.03?jn+1:Math.max(0,jn-2),jn>40&&ms>.55&&(ms-=.15,jn=0,gs())),y(b),fn.render(),mn=!1)};gs(),addEventListener("resize",gs),document.fonts?.ready.then(()=>{mn=!0}),requestAnimationFrame(F);let H=new js;return{setBeat(v){pn=v,mn=!0},jump(){Lt=pn},setPointer(v,b){Ot.x=v,Ot.y=b},setPaused(v){yi=v,mn=!0},overCert(v,b){return ie.visible?(H.setFromCamera(new me(v,b),r),H.intersectObject(ee,!1).length>0):!1},hit(v,b){if(this.overCert(v,b))return"cert";H.setFromCamera(new me(v,b),r);let O=H.intersectObjects(I,!1)[0];O&&(O.object.userData.list[O.instanceId].forced=!0,mn=!0)}}}var vi=i=>document.querySelector(i),Tg=window.PROFILE||{};for(let i of document.querySelectorAll("[data-list]")){let e=Tg[i.dataset.list]||[];e.length&&i.replaceChildren(...e.map(t=>{let n=document.createElement("article"),s=(r,a,o)=>{if(!a)return;let l=document.createElement(r);l.textContent=a,o&&(l.className=o),n.append(l)};return s("h3",t.title),s("p",[t.place,t.dates].filter(Boolean).join(", "),"at"),s("p",t.text),n}))}var ur=vi("#viewer"),wg=vi("#open-cert");wg.addEventListener("click",()=>ur.showModal());ur.addEventListener("click",i=>{i.target.tagName!=="IMG"&&ur.close()});var Bh=[...document.querySelectorAll("main > section")],Ag=[...document.querySelectorAll("nav a")];function Rg(){let i=scrollY+innerHeight/2,e=Bh.map(t=>t.offsetTop+t.offsetHeight/2);if(i<=e[0])return 0;for(let t=1;t<e.length;t++)if(i<e[t])return t-1+(i-e[t-1])/(e[t]-e[t-1]);return e.length-1}var zh=matchMedia("(prefers-reduced-motion: reduce)"),Qn=null;try{Qn=Oh(vi("#scene"),{reduced:zh.matches,onOwned:(i,e)=>{vi("#owned").textContent=i<e?`${i} of ${e} hosts owned. Click a red rack.`:`All ${e} hosts owned.`}})}catch(i){console.warn("3D scene unavailable:",i),vi("#stage").classList.add("still"),document.body.classList.add("flat"),vi(".hud").hidden=!0}function ql(){let i=Rg();Qn?.setBeat(i);let e=Bh[Math.round(i)].id;document.body.dataset.at=e;for(let t of Ag)if(t.hash==="#"+e){t.setAttribute("aria-current","location");let n=t.parentElement;n.scrollLeft=t.offsetLeft-n.offsetLeft-(n.clientWidth-t.offsetWidth)/2}else t.removeAttribute("aria-current")}addEventListener("scroll",ql,{passive:!0});addEventListener("resize",ql);ql();Qn?.jump();addEventListener("pointermove",i=>{if(i.pointerType==="touch")return;let e=i.clientX/innerWidth*2-1,t=i.clientY/innerHeight*2-1;Qn?.setPointer(e,t),document.body.classList.toggle("pointing",document.body.dataset.at==="certificate"&&!!Qn?.overCert(e,-t))},{passive:!0});addEventListener("click",i=>{!Qn||ur.open||i.target.closest("a,button,dialog,p,h1,h2,h3,li,dl")||Qn.hit(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2)==="cert"&&ur.showModal()});var hr=vi("#pause");zh.matches&&(hr.hidden=!0);hr.addEventListener("click",()=>{let i=hr.getAttribute("aria-pressed")!=="true";hr.setAttribute("aria-pressed",i),hr.textContent=i?"Play":"Pause",Qn?.setPaused(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
