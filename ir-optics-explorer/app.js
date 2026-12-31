
var _l=0,Pa=1,$l=2;var fi=1,kr=2,Oi=3,jn=0,qt=1,$t=2,Pn=0,Vi=1,ba=2,Da=3,wa=4,ec=5;var hi=100,tc=101,nc=102,ic=103,sc=104,rc=200,oc=201,ac=202,lc=203,Ma=204,Ea=205,cc=206,fc=207,hc=208,uc=209,dc=210,pc=211,gc=212,mc=213,Ac=214,or=0,ar=1,lr=2,Ri=3,cr=4,fr=5,hr=6,ur=7,Ha=0,vc=1,xc=2,fn=0,Ba=1,Ta=2,Ca=3,Sa=4,Ra=5,Ua=6,Ia=7;var Fa=300,Yn=301,ui=302,Wr=303,Gr=304,bs=306,dr=1e3,An=1001,pr=1002,Mt=1003,yc=1004;var Ds=1005;var Ht=1006,jr=1007;var Zn=1008;var Gt=1009,qa=1010,La=1011,zi=1012,Yr=1013,hn=1014,un=1015,dn=1016,Zr=1017,Jr=1018,Xi=1020,Na=35902,Qa=35899,Oa=1021,Va=1022,en=1023,vn=1026,Jn=1027,za=1028,Kr=1029,Kn=1030,_r=1031;var $r=1033,ws=33776,Ms=33777,Es=33778,Hs=33779,eo=35840,to=35841,no=35842,io=35843,so=36196,ro=37492,oo=37496,ao=37488,lo=37489,Bs=37490,co=37491,fo=37808,ho=37809,uo=37810,po=37811,go=37812,mo=37813,Ao=37814,vo=37815,xo=37816,yo=37817,Po=37818,bo=37819,Do=37820,wo=37821,Mo=36492,Eo=36494,Ho=36495,Bo=36283,To=36284,Ts=36285,Co=36286;var ns=2300,gr=2301,sr=2302,da=2303,pa=2400,ga=2401,ma=2402;var Pc=3200;var Xa=0,bc=1,Sn="",Xt="srgb",is="srgb-linear",ss="linear",it="srgb";var rr=7680;var Dc=519,wc=512,Mc=513,Ec=514,So=515,Hc=516,Bc=517,Ro=518,Tc=519,Cc=35044;var ka="300 es",ln=2e3,rs=2001;function Q0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sc(){let i=os("canvas");return i.style.display="block",i}var Bl={},Ui=null;function Wa(...i){let e="THREE."+i.shift();Ui?Ui("log",e,...i):console.log(e,...i)}function Rc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Rc(i);let e="THREE."+i.shift();if(Ui)Ui("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Le(...i){i=Rc(i);let e="THREE."+i.shift();if(Ui)Ui("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){let e=i.join(" ");e in Bl||(Bl[e]=!0,qe(...i))}function Uc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ic={[or]:ar,[lr]:hr,[cr]:ur,[Ri]:fr,[ar]:or,[hr]:lr,[ur]:cr,[fr]:Ri},xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,mr=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function V0(i,e){return(i%e+e)%e}function Xo(i,e,t){return(1-t)*i+t*e}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ue=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[o+0],p=r[o+1],A=r[o+2],P=r[o+3];if(d!==P||l!==h||c!==p||f!==A){let g=l*h+c*p+f*A+d*P;g<0&&(h=-h,p=-p,A=-A,P=-P,g=-g);let u=1-a;if(g<.9995){let E=Math.acos(g),B=Math.sin(E);u=Math.sin(u*E)/B,a=Math.sin(a*E)/B,l=l*u+h*a,c=c*u+p*a,f=f*u+A*a,d=d*u+P*a}else{l=l*u+h*a,c=c*u+p*a,f=f*u+A*a,d=d*u+P*a;let E=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=E,c*=E,f*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[o],h=r[o+1],p=r[o+2],A=r[o+3];return e[t]=a*A+f*d+l*p-c*h,e[t+1]=l*A+f*h+c*d-a*p,e[t+2]=c*A+f*p+a*h-l*d,e[t+3]=f*A-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),d=a(r/2),h=l(n/2),p=l(s/2),A=l(r/2);switch(o){case"XYZ":this._x=h*f*d+c*p*A,this._y=c*p*d-h*f*A,this._z=c*f*A+h*p*d,this._w=c*f*d-h*p*A;break;case"YXZ":this._x=h*f*d+c*p*A,this._y=c*p*d-h*f*A,this._z=c*f*A-h*p*d,this._w=c*f*d+h*p*A;break;case"ZXY":this._x=h*f*d-c*p*A,this._y=c*p*d+h*f*A,this._z=c*f*A+h*p*d,this._w=c*f*d-h*p*A;break;case"ZYX":this._x=h*f*d-c*p*A,this._y=c*p*d+h*f*A,this._z=c*f*A-h*p*d,this._w=c*f*d+h*p*A;break;case"YZX":this._x=h*f*d+c*p*A,this._y=c*p*d+h*f*A,this._z=c*f*A-h*p*d,this._w=c*f*d-h*p*A;break;case"XZY":this._x=h*f*d-c*p*A,this._y=c*p*d-h*f*A,this._z=c*f*A+h*p*d,this._w=c*f*d+h*p*A;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=n+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*f,this.y=n+l*f+a*c-r*d,this.z=s+l*d+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ko.copy(this).projectOnVector(e),this.sub(ko)}reflect(e){return this.sub(ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new N,Tl=new yn,ze=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],p=n[5],A=n[8],P=s[0],g=s[3],u=s[6],E=s[1],B=s[4],y=s[7],D=s[2],b=s[5],H=s[8];return r[0]=o*P+a*E+l*D,r[3]=o*g+a*B+l*b,r[6]=o*u+a*y+l*H,r[1]=c*P+f*E+d*D,r[4]=c*g+f*B+d*b,r[7]=c*u+f*y+d*H,r[2]=h*P+p*E+A*D,r[5]=h*g+p*B+A*b,r[8]=h*u+p*y+A*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=f*o-a*c,h=a*l-f*r,p=c*r-o*l,A=t*d+n*h+s*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=d*P,e[1]=(s*c-f*n)*P,e[2]=(a*n-s*o)*P,e[3]=h*P,e[4]=(f*t-s*l)*P,e[5]=(s*r-a*t)*P,e[6]=p*P,e[7]=(n*l-c*t)*P,e[8]=(o*t-n*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new ze,Cl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?ss:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ri("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ri("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:e,whitePoint:n,transfer:ss,toXYZ:Cl,fromXYZ:Sl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Cl,fromXYZ:Sl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var Ze=z0();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vi,Ar=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vi===void 0&&(vi=os("canvas")),vi.width=e.width,vi.height=e.height;let s=vi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cn(t[n]/255)*255):t[n]=Cn(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,Ii=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Go(s[o].image)):r.push(Go(s[o]))}else r=Go(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ar.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var k0=0,jo=new N,Qt=class i extends xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Ht,o=Zn,a=en,l=Gt,c=i.DEFAULT_ANISOTROPY,f=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Cs(),this.name="",this.source=new Ii(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dr:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dr:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Fa;Qt.DEFAULT_ANISOTROPY=1;var pt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],A=l[9],P=l[2],g=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-P)<.01&&Math.abs(A-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+P)<.1&&Math.abs(A+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(c+1)/2,y=(p+1)/2,D=(u+1)/2,b=(f+h)/4,H=(d+P)/4,v=(A+g)/4;return B>y&&B>D?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=b/n,r=H/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=v/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=H/r,s=v/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-A)*(g-A)+(d-P)*(d-P)+(h-f)*(h-f));return Math.abs(E)<.001&&(E=1),this.x=(g-A)/E,this.y=(d-P)/E,this.z=(h-f)/E,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vr=class extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Qt(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ii(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},as=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,f,d,h,p,A,P,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,d,h,p,A,P,g)}set(e,t,n,s,r,o,a,l,c,f,d,h,p,A,P,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=d,u[14]=h,u[3]=p,u[7]=A,u[11]=P,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xi.setFromMatrixColumn(e,0).length(),r=1/xi.setFromMatrixColumn(e,1).length(),o=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*f,p=o*d,A=a*f,P=a*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+A*c,t[5]=h-P*c,t[9]=-a*l,t[2]=P-h*c,t[6]=A+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*f,p=l*d,A=c*f,P=c*d;t[0]=h+P*a,t[4]=A*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=p*a-A,t[6]=P+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*f,p=l*d,A=c*f,P=c*d;t[0]=h-P*a,t[4]=-o*d,t[8]=A+p*a,t[1]=p+A*a,t[5]=o*f,t[9]=P-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*f,p=o*d,A=a*f,P=a*d;t[0]=l*f,t[4]=A*c-p,t[8]=h*c+P,t[1]=l*d,t[5]=P*c+h,t[9]=p*c-A,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,A=a*l,P=a*c;t[0]=l*f,t[4]=P-h*d,t[8]=A*d+p,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*d+A,t[10]=h-P*d}else if(e.order==="XZY"){let h=o*l,p=o*c,A=a*l,P=a*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+P,t[5]=o*f,t[9]=p*d-A,t[2]=A*d-p,t[6]=a*f,t[10]=P*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,G0)}lookAt(e,t,n){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Fn.crossVectors(n,Vt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Fn.crossVectors(n,Vt)),Fn.normalize(),Qs.crossVectors(Vt,Fn),s[0]=Fn.x,s[4]=Qs.x,s[8]=Vt.x,s[1]=Fn.y,s[5]=Qs.y,s[9]=Vt.y,s[2]=Fn.z,s[6]=Qs.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],p=n[13],A=n[2],P=n[6],g=n[10],u=n[14],E=n[3],B=n[7],y=n[11],D=n[15],b=s[0],H=s[4],v=s[8],M=s[12],S=s[1],L=s[5],V=s[9],G=s[13],R=s[2],q=s[6],z=s[10],O=s[14],te=s[3],Y=s[7],J=s[11],ne=s[15];return r[0]=o*b+a*S+l*R+c*te,r[4]=o*H+a*L+l*q+c*Y,r[8]=o*v+a*V+l*z+c*J,r[12]=o*M+a*G+l*O+c*ne,r[1]=f*b+d*S+h*R+p*te,r[5]=f*H+d*L+h*q+p*Y,r[9]=f*v+d*V+h*z+p*J,r[13]=f*M+d*G+h*O+p*ne,r[2]=A*b+P*S+g*R+u*te,r[6]=A*H+P*L+g*q+u*Y,r[10]=A*v+P*V+g*z+u*J,r[14]=A*M+P*G+g*O+u*ne,r[3]=E*b+B*S+y*R+D*te,r[7]=E*H+B*L+y*q+D*Y,r[11]=E*v+B*V+y*z+D*J,r[15]=E*M+B*G+y*O+D*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],p=e[14],A=e[3],P=e[7],g=e[11],u=e[15],E=l*p-c*h,B=a*p-c*d,y=a*h-l*d,D=o*p-c*f,b=o*h-l*f,H=o*d-a*f;return t*(P*E-g*B+u*y)-n*(A*E-g*D+u*b)+s*(A*B-P*D+u*H)-r*(A*y-P*b+g*H)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],p=e[11],A=e[12],P=e[13],g=e[14],u=e[15],E=t*a-n*o,B=t*l-s*o,y=t*c-r*o,D=n*l-s*a,b=n*c-r*a,H=s*c-r*l,v=f*P-d*A,M=f*g-h*A,S=f*u-p*A,L=d*g-h*P,V=d*u-p*P,G=h*u-p*g,R=E*G-B*V+y*L+D*S-b*M+H*v;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/R;return e[0]=(a*G-l*V+c*L)*q,e[1]=(s*V-n*G-r*L)*q,e[2]=(P*H-g*b+u*D)*q,e[3]=(h*b-d*H-p*D)*q,e[4]=(l*S-o*G-c*M)*q,e[5]=(t*G-s*S+r*M)*q,e[6]=(g*y-A*H-u*B)*q,e[7]=(f*H-h*y+p*B)*q,e[8]=(o*V-a*S+c*v)*q,e[9]=(n*S-t*V-r*v)*q,e[10]=(A*b-P*y+u*E)*q,e[11]=(d*y-f*b-p*E)*q,e[12]=(a*M-o*L-l*v)*q,e[13]=(t*L-n*M+s*v)*q,e[14]=(P*B-A*D-g*E)*q,e[15]=(f*D-d*B+h*E)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,d=a+a,h=r*c,p=r*f,A=r*d,P=o*f,g=o*d,u=a*d,E=l*c,B=l*f,y=l*d,D=n.x,b=n.y,H=n.z;return s[0]=(1-(P+u))*D,s[1]=(p+y)*D,s[2]=(A-B)*D,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(h+u))*b,s[6]=(g+E)*b,s[7]=0,s[8]=(A+B)*H,s[9]=(g-E)*H,s[10]=(1-(h+P))*H,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xi.set(s[0],s[1],s[2]).length(),a=xi.set(s[4],s[5],s[6]).length(),l=xi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),sn.copy(this);let c=1/o,f=1/a,d=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=f,sn.elements[5]*=f,sn.elements[6]*=f,sn.elements[8]*=d,sn.elements[9]*=d,sn.elements[10]*=d,t.setFromRotationMatrix(sn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ln,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),A,P;if(l)A=r/(o-r),P=o*r/(o-r);else if(a===ln)A=-(o+r)/(o-r),P=-2*o*r/(o-r);else if(a===rs)A=-o/(o-r),P=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=P,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ln,l=!1){let c=this.elements,f=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),A,P;if(l)A=1/(o-r),P=o/(o-r);else if(a===ln)A=-2/(o-r),P=-(o+r)/(o-r);else if(a===rs)A=-1/(o-r),P=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=A,c[14]=P,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xi=new N,sn=new dt,W0=new N(0,0,0),G0=new N(1,1,1),Fn=new N,Qs=new N,Vt=new N,Rl=new dt,Ul=new yn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Fi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j0=0,Il=new N,yi=new yn,Mn=new dt,Os=new N,Ji=new N,Y0=new N,Z0=new yn,Fl=new N(1,0,0),ql=new N(0,1,0),Ll=new N(0,0,1),Nl={type:"added"},J0={type:"removed"},Pi={type:"childadded",child:null},Yo={type:"childremoved",child:null},_t=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Vn,n=new yn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(Ll,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(Ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Os.copy(e):Os.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Ji,Os,this.up):Mn.lookAt(Os,Ji,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(Mn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),A=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),A.length>0&&(n.nodes=A)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_t.DEFAULT_UP=new N(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let P of e.hand.values()){let g=t.getJointPose(P,n),u=this._getHandJoint(c,P);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,A=.005;c.inputState.pinching&&h>p+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=V0(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zo(o,r,e+1/3),this.g=Zo(o,r,e),this.b=Zo(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Ze.workingToColorSpace(Ct.copy(this),e),Math.round(Ye(Ct.r*255,0,255))*65536+Math.round(Ye(Ct.g*255,0,255))*256+Math.round(Ye(Ct.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ct.copy(this),t);let n=Ct.r,s=Ct.g,r=Ct.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Xt){Ze.workingToColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,s=Ct.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Vs);let n=Xo(qn.h,Vs.h,t),s=Xo(qn.s,Vs.s,t),r=Xo(qn.l,Vs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new _e;_e.NAMES=Fc;var oi=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rn=new N,En=new N,Jo=new N,Hn=new N,bi=new N,Di=new N,Ql=new N,Ko=new N,_o=new N,$o=new N,ea=new pt,ta=new pt,na=new pt,On=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),rn.subVectors(e,t),s.cross(rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){rn.subVectors(s,t),En.subVectors(n,t),Jo.subVectors(e,t);let o=rn.dot(rn),a=rn.dot(En),l=rn.dot(Jo),c=En.dot(En),f=En.dot(Jo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-a*f)*h,A=(o*f-a*l)*h;return r.set(1-p-A,A,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ea,r.x),o.addScaledVector(ta,r.y),o.addScaledVector(na,r.z),o}static isFrontFacing(e,t,n,s){return rn.subVectors(n,t),En.subVectors(e,t),rn.cross(En).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),rn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;bi.subVectors(s,n),Di.subVectors(r,n),Ko.subVectors(e,n);let l=bi.dot(Ko),c=Di.dot(Ko);if(l<=0&&c<=0)return t.copy(n);_o.subVectors(e,s);let f=bi.dot(_o),d=Di.dot(_o);if(f>=0&&d<=f)return t.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(bi,o);$o.subVectors(e,r);let p=bi.dot($o),A=Di.dot($o);if(A>=0&&p<=A)return t.copy(r);let P=p*c-l*A;if(P<=0&&c>=0&&A<=0)return a=c/(c-A),t.copy(n).addScaledVector(Di,a);let g=f*A-p*d;if(g<=0&&d-f>=0&&p-A>=0)return Ql.subVectors(r,s),a=(d-f)/(d-f+(p-A)),t.copy(s).addScaledVector(Ql,a);let u=1/(g+P+h);return o=P*u,a=h*u,t.copy(n).addScaledVector(bi,o).addScaledVector(Di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),Xs.subVectors(this.max,Ki),wi.subVectors(e.a,Ki),Mi.subVectors(e.b,Ki),Ei.subVectors(e.c,Ki),Ln.subVectors(Mi,wi),Nn.subVectors(Ei,Mi),ti.subVectors(wi,Ei);let t=[0,-Ln.z,Ln.y,0,-Nn.z,Nn.y,0,-ti.z,ti.y,Ln.z,0,-Ln.x,Nn.z,0,-Nn.x,ti.z,0,-ti.x,-Ln.y,Ln.x,0,-Nn.y,Nn.x,0,-ti.y,ti.x,0];return!ia(t,wi,Mi,Ei,Xs)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,wi,Mi,Ei,Xs))?!1:(ks.crossVectors(Ln,Nn),t=[ks.x,ks.y,ks.z],ia(t,wi,Mi,Ei,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new N,new N,new N,new N,new N,new N,new N,new N],on=new N,zs=new cn,wi=new N,Mi=new N,Ei=new N,Ln=new N,Nn=new N,ti=new N,Ki=new N,Xs=new N,ks=new N,ni=new N;function ia(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ni.fromArray(i,r);let a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=e.dot(ni),c=t.dot(ni),f=n.dot(ni);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var xt=new N,Ws=new Ue,_0=0,St=class extends xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ls=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cs=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},$0=new cn,_i=new N,sa=new N,Li=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_i.subVectors(e,this.center);let t=_i.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_i,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_i.copy(e.center).add(sa)),this.expandByPoint(_i.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ef=0,Jt=new dt,ra=new _t,Hi=new N,zt=new cn,$i=new cn,wt=new N,Rt=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q0(e)?cs:ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return ra.lookAt(e),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$i.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(zt.min,$i.min),zt.expandByPoint(wt),wt.addVectors(zt.max,$i.max),zt.expandByPoint(wt)):(zt.expandByPoint($i.min),zt.expandByPoint($i.max))}zt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)wt.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(e,c),wt.add(Hi)),s=Math.max(s,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new N,l[v]=new N;let c=new N,f=new N,d=new N,h=new Ue,p=new Ue,A=new Ue,P=new N,g=new N;function u(v,M,S){c.fromBufferAttribute(n,v),f.fromBufferAttribute(n,M),d.fromBufferAttribute(n,S),h.fromBufferAttribute(r,v),p.fromBufferAttribute(r,M),A.fromBufferAttribute(r,S),f.sub(c),d.sub(c),p.sub(h),A.sub(h);let L=1/(p.x*A.y-A.x*p.y);isFinite(L)&&(P.copy(f).multiplyScalar(A.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-A.x).multiplyScalar(L),a[v].add(P),a[M].add(P),a[S].add(P),l[v].add(g),l[M].add(g),l[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let v=0,M=E.length;v<M;++v){let S=E[v],L=S.start,V=S.count;for(let G=L,R=L+V;G<R;G+=3)u(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let B=new N,y=new N,D=new N,b=new N;function H(v){D.fromBufferAttribute(s,v),b.copy(D);let M=a[v];B.copy(M),B.sub(D.multiplyScalar(D.dot(M))).normalize(),y.crossVectors(b,M);let L=y.dot(l[v])<0?-1:1;o.setXYZW(v,B.x,B.y,B.z,L)}for(let v=0,M=E.length;v<M;++v){let S=E[v],L=S.start,V=S.count;for(let G=L,R=L+V;G<R;G+=3)H(e.getX(G+0)),H(e.getX(G+1)),H(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,f=new N,d=new N;if(e)for(let h=0,p=e.count;h<p;h+=3){let A=e.getX(h+0),P=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,P),o.fromBufferAttribute(t,g),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,A),l.fromBufferAttribute(n,P),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(P,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f),p=0,A=0;for(let P=0,g=l.length;P<g;P++){a.isInterleavedBufferAttribute?p=l[P]*a.data.stride+a.offset:p=l[P]*f;for(let u=0;u<f;u++)h[A++]=c[p++]}return new St(h,f,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=e(h,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oa=new N,tf=new N,nf=new ze,an=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oa.subVectors(n,t).cross(tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nf.getNormalMatrix(e),s=this.coplanarPoint(oa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sf=0,ai=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Vi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Ea,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new an().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Tn=new N,aa=new N,Gs=new N,js=new N,fs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){aa.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),js.copy(this.origin).sub(aa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Gs),a=js.dot(this.direction),l=-js.dot(Gs),c=js.lengthSq(),f=Math.abs(1-o*o),d,h,p,A;if(f>0)if(d=o*l-a,h=o*a-l,A=r*f,d>=0)if(h>=-A)if(h<=A){let P=1/f;d*=P,h*=P,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-A?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=A?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(aa).addScaledVector(Gs,h),p}intersectSphere(e,t){if(e.radius<0)return null;Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=e.x-o.x,h=e.y-o.y,p=e.z-o.z,A=t.x-o.x,P=t.y-o.y,g=t.z-o.z,u=n.x-o.x,E=n.y-o.y,B=n.z-o.z,y=Math.abs(l),D=Math.abs(c),b=Math.abs(f),H,v,M,S,L,V,G,R,q,z,O,te;if(y>=D&&y>=b?(M=l,V=d,q=A,te=u,l>=0?(H=c,v=f,S=h,L=p,G=P,R=g,z=E,O=B):(H=f,v=c,S=p,L=h,G=g,R=P,z=B,O=E)):D>=b?(M=c,V=h,q=P,te=E,c>=0?(H=f,v=l,S=p,L=d,G=g,R=A,z=B,O=u):(H=l,v=f,S=d,L=p,G=A,R=g,z=u,O=B)):(M=f,V=p,q=g,te=B,f>=0?(H=l,v=c,S=d,L=h,G=A,R=P,z=u,O=E):(H=c,v=l,S=h,L=d,G=P,R=A,z=E,O=u)),M===0)return null;let Y=H/M,J=v/M,ne=1/M,me=S-Y*V,xe=L-J*V,Ne=G-Y*q,Ie=R-J*q,Ve=z-Y*te,j=O-J*te,$=Ve*Ie-j*Ne,U=me*j-xe*Ve,ee=Ne*xe-Ie*me;if(s){if($<0||U<0||ee<0)return null}else if(($<0||U<0||ee<0)&&($>0||U>0||ee>0))return null;let se=$+U+ee;if(se===0)return null;let Te=ne*($*V+U*q+ee*te);return(se>0?Te<0:Te>0)?null:this.at(Te/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ol=new dt,ii=new fs,Ys=new Li,Vl=new N,Zs=new N,Js=new N,Ks=new N,la=new N,_s=new N,zl=new N,$s=new N,Et=class extends _t{constructor(e=new Rt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],d=r[l];f!==0&&(la.fromBufferAttribute(d,e),o?_s.addScaledVector(la,f):_s.addScaledVector(la.sub(t),f))}t.add(_s)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),ii.copy(e.ray).recast(e.near),!(Ys.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Ys,Vl)===null||ii.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Ol.copy(r).invert(),ii.copy(e.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,P=h.length;A<P;A++){let g=h[A],u=o[g.materialIndex],E=Math.max(g.start,p.start),B=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=E,D=B;y<D;y+=3){let b=a.getX(y),H=a.getX(y+1),v=a.getX(y+2);s=er(this,u,e,n,c,f,d,b,H,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let A=Math.max(0,p.start),P=Math.min(a.count,p.start+p.count);for(let g=A,u=P;g<u;g+=3){let E=a.getX(g),B=a.getX(g+1),y=a.getX(g+2);s=er(this,o,e,n,c,f,d,E,B,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let A=0,P=h.length;A<P;A++){let g=h[A],u=o[g.materialIndex],E=Math.max(g.start,p.start),B=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=E,D=B;y<D;y+=3){let b=y,H=y+1,v=y+2;s=er(this,u,e,n,c,f,d,b,H,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let A=Math.max(0,p.start),P=Math.min(l.count,p.start+p.count);for(let g=A,u=P;g<u;g+=3){let E=g,B=g+1,y=g+2;s=er(this,o,e,n,c,f,d,E,B,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function rf(i,e,t,n,s,r,o,a){let l;if(e.side===qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===jn,a),l===null)return null;$s.copy(a),$s.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($s);return c<t.near||c>t.far?null:{distance:c,point:$s.clone(),object:i}}function er(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Zs),i.getVertexPosition(l,Js),i.getVertexPosition(c,Ks);let f=rf(i,e,t,n,Zs,Js,Ks,zl);if(f){let d=new N;On.getBarycoord(zl,Zs,Js,Ks,d),s&&(f.uv=On.getInterpolatedAttribute(s,a,l,c,d,new Ue)),r&&(f.uv1=On.getInterpolatedAttribute(r,a,l,c,d,new Ue)),o&&(f.normal=On.getInterpolatedAttribute(o,a,l,c,d,new N),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new N,materialIndex:0};On.getNormal(Zs,Js,Ks,h.normal),f.face=h,f.barycoord=d}return f}var yr=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Mt,f=Mt,d,h){super(null,o,a,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=new Li,of=new Ue(.5,.5),tr=new N,hs=class{constructor(e=new an,t=new an,n=new an,s=new an,r=new an,o=new an){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],p=r[7],A=r[8],P=r[9],g=r[10],u=r[11],E=r[12],B=r[13],y=r[14],D=r[15];if(s[0].setComponents(c-o,p-f,u-A,D-E).normalize(),s[1].setComponents(c+o,p+f,u+A,D+E).normalize(),s[2].setComponents(c+a,p+d,u+P,D+B).normalize(),s[3].setComponents(c-a,p-d,u-P,D-B).normalize(),n)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,p-h,u-g,D-y).normalize();else if(s[4].setComponents(c-l,p-h,u-g,D-y).normalize(),t===ln)s[5].setComponents(c+l,p+h,u+g,D+y).normalize();else if(t===rs)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);let t=of.distanceTo(e.center);return si.radius=.7071067811865476+t,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tr.x=s.normal.x>0?e.max.x:e.min.x,tr.y=s.normal.y>0?e.max.y:e.min.y,tr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends Qt{constructor(e=[],t=Yn,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Xn=class extends Qt{constructor(e,t,n=hn,s,r,o,a=Mt,l=Mt,c,f=vn,d=1){if(f!==vn&&f!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ii(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends Xn{constructor(e,t=hn,n=Yn,s,r,o=Mt,a=Mt,l,c=vn){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ds=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ni=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],d=[],h=0,p=0;A("z","y","x",-1,-1,n,t,e,o,r,0),A("z","y","x",1,-1,n,t,-e,o,r,1),A("x","z","y",1,1,e,n,t,s,o,2),A("x","z","y",1,-1,e,n,-t,s,o,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(d,2));function A(P,g,u,E,B,y,D,b,H,v,M){let S=y/H,L=D/v,V=y/2,G=D/2,R=b/2,q=H+1,z=v+1,O=0,te=0,Y=new N;for(let J=0;J<z;J++){let ne=J*L-G;for(let me=0;me<q;me++){let xe=me*S-V;Y[P]=xe*E,Y[g]=ne*B,Y[u]=R,c.push(Y.x,Y.y,Y.z),Y[P]=0,Y[g]=0,Y[u]=b>0?1:-1,f.push(Y.x,Y.y,Y.z),d.push(me/H),d.push(1-J/v),O+=1}}for(let J=0;J<v;J++)for(let ne=0;ne<H;ne++){let me=h+ne+q*J,xe=h+ne+q*(J+1),Ne=h+(ne+1)+q*(J+1),Ie=h+(ne+1)+q*J;l.push(me,xe,Ie),l.push(xe,Ne,Ie),te+=6}a.addGroup(p,te,M),p+=te,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],h=n[s+1]-f,p=(o-f)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ue:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new dt;for(let p=0;p<=e;p++){let A=p/e;s[p]=this.getTangentAt(A,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let A=Math.acos(Ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,A))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ye(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let A=1;A<=e;A++)r[A].applyMatrix4(l.makeRotationAxis(s[A],p*A)),o[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ps=class extends kt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*f-p*d+this.aX,c=h*d+p*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},br=class extends ps{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ga(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,p=(a-o)/f-(l-o)/(f+d)+(l-a)/d;h*=f,p*=f,s(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xl=new N,kl=new N,ca=new Ga,fa=new Ga,ha=new Ga,Dr=class extends kt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(kl.subVectors(s[0],s[1]).add(s[0]),c=kl);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,A=Math.pow(c.distanceToSquared(d),p),P=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(f),p);P<1e-4&&(P=1),A<1e-4&&(A=P),g<1e-4&&(g=P),ca.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,A,P,g),fa.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,A,P,g),ha.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,A,P,g)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),fa.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),ha.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(ca.calc(l),fa.calc(l),ha.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function af(i,e){let t=1-i;return t*t*e}function lf(i,e){return 2*(1-i)*i*e}function cf(i,e){return i*i*e}function es(i,e,t,n){return af(i,e)+lf(i,t)+cf(i,n)}function ff(i,e){let t=1-i;return t*t*t*e}function hf(i,e){let t=1-i;return 3*t*t*i*e}function uf(i,e){return 3*(1-i)*i*i*e}function df(i,e){return i*i*i*e}function ts(i,e,t,n,s){return ff(i,e)+hf(i,t)+uf(i,n)+df(i,s)}var wr=class extends kt{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ts(e,s.x,r.x,o.x,a.x),ts(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mr=class extends kt{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ts(e,s.x,r.x,o.x,a.x),ts(e,s.y,r.y,o.y,a.y),ts(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends kt{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qi=class extends kt{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends kt{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(es(e,s.x,r.x,o.x),es(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gs=class extends kt{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(es(e,s.x,r.x,o.x),es(e,s.y,r.y,o.y),es(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Wl(a,l.x,c.x,f.x,d.x),Wl(a,l.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:br,CatmullRomCurve3:Dr,CubicBezierCurve:wr,CubicBezierCurve3:Mr,EllipseCurve:ps,LineCurve:Er,LineCurve3:Qi,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:gs,SplineCurve:Br}),ms=class extends kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Aa[s.type]().fromJSON(s))}return this}};var li=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,d=e/a,h=t/l,p=[],A=[],P=[],g=[];for(let u=0;u<f;u++){let E=u*h-o;for(let B=0;B<c;B++){let y=B*d-r;A.push(y,-E,0),P.push(0,0,1),g.push(B/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<a;E++){let B=E+c*u,y=E+c*(u+1),D=E+1+c*(u+1),b=E+1+c*u;p.push(B,y,b),p.push(y,D,b)}this.setIndex(p),this.setAttribute("position",new At(A,3)),this.setAttribute("normal",new At(P,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var As=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],d=new N,h=new N,p=[],A=[],P=[],g=[];for(let u=0;u<=n;u++){let E=[],B=u/n,y=o+B*a,D=e*Math.cos(y),b=Math.sqrt(e*e-D*D),H=0;u===0&&o===0?H=.5/t:u===n&&l===Math.PI&&(H=-.5/t);for(let v=0;v<=t;v++){let M=v/t,S=s+M*r;d.x=-b*Math.cos(S),d.y=D,d.z=b*Math.sin(S),A.push(d.x,d.y,d.z),h.copy(d).normalize(),P.push(h.x,h.y,h.z),g.push(M+H,1-B),E.push(c++)}f.push(E)}for(let u=0;u<n;u++)for(let E=0;E<t;E++){let B=f[u][E+1],y=f[u][E],D=f[u+1][E],b=f[u+1][E+1];(u!==0||o>0)&&p.push(B,y,b),(u!==n-1||l<Math.PI)&&p.push(y,D,b)}this.setIndex(p),this.setAttribute("position",new At(A,3)),this.setAttribute("normal",new At(P,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vs=class i extends Rt{constructor(e=new gs(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new Ue,f=new N,d=[],h=[],p=[],A=[];P(),this.setIndex(A),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2));function P(){for(let B=0;B<t;B++)g(B);g(r===!1?t:0),E(),u()}function g(B){f=e.getPointAt(B/t,f);let y=o.normals[B],D=o.binormals[B];for(let b=0;b<=s;b++){let H=b/s*Math.PI*2,v=Math.sin(H),M=-Math.cos(H);l.x=M*y.x+v*D.x,l.y=M*y.y+v*D.y,l.z=M*y.z+v*D.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,d.push(a.x,a.y,a.z)}}function u(){for(let B=1;B<=t;B++)for(let y=1;y<=s;y++){let D=(s+1)*(B-1)+(y-1),b=(s+1)*B+(y-1),H=(s+1)*B+y,v=(s+1)*(B-1)+y;A.push(D,b,v),A.push(b,H,v)}}function E(){for(let B=0;B<=t;B++)for(let y=0;y<=s;y++)c.x=B/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gl(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gl(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=di(i[t]);for(let s in n)e[s]=n[s]}return e}function Gl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ja(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var qc={clone:di,merge:Ut},gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=di(e.uniforms),this.uniformsGroups=pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tr=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Cr=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sr=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rr=class extends kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pa,endingEnd:pa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ga:r=e,a=2*t-n;break;case ma:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ga:o=e,l=2*n-t;break;case ma:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,A=(n-t)/(s-t),P=A*A,g=P*A,u=-h*g+2*h*P-h*A,E=(1+h)*g+(-1.5-2*h)*P+(-.5+h)*A+1,B=(-1-p)*g+(1.5+p)*P+.5*A,y=p*g-p*P;for(let D=0;D!==a;++D)r[D]=u*o[f+D]+E*o[c+D]+B*o[l+D]+y*o[d+D];return r}},Ur=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),d=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*f;return r}},Ir=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fr=class extends kn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,d=this.outTangents;if(!f||!d){let A=(n-t)/(s-t),P=1-A;for(let g=0;g!==a;++g)r[g]=o[c+g]*P+o[l+g]*A;return r}let h=a*2,p=e-1;for(let A=0;A!==a;++A){let P=o[c+A],g=o[l+A],u=p*h+A*2,E=d[u],B=d[u+1],y=e*h+A*2,D=f[y],b=f[y+1],H=vf(n,t,E,D,s);r[A]=Lc(H,P,B,b,g)}return r}};function Lc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Af(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Lc(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Af(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bi(t,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bi(e.times,Array),values:Bi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ua(e.settings)&&(n.settings={inTangents:Bi(e.settings.inTangents,Array),outTangents:Bi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ir(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case sr:t=this.InterpolantFactoryMethodSmooth;break;case da:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return sr;case this.InterpolantFactoryMethodBezier:return da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ua(this.settings)&&(jl(this.settings.inTangents,e),jl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Le("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Le("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&O0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Le("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,p=d+n;for(let A=0;A!==n;++A){let P=t[d+A];if(P!==t[h+A]||P!==t[p+A]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=gr;var Wn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=ns;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};qr.prototype.ValueTypeName="color";var Lr=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Lr.prototype.ValueTypeName="number";var Nr=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},xs=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nr(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=ns;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="vector";var Or=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],A=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nc=new Or,Vr=class{constructor(e){this.manager=e!==void 0?e:Nc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=new N,ir=new yn,mn=new N,ys=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nr,ir,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nr,ir,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qn=new N,Yl=new Ue,Zl=new Ue,Nt=class extends ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Yl,Zl),t.subVectors(Zl,Yl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ci=class extends ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ti=-90,Ci=1,zr=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(Ti,Ci,e,t);s.layers=this.layers,this.add(s);let r=new Nt(Ti,Ci,e,t);r.layers=this.layers,this.add(r);let o=new Nt(Ti,Ci,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Ti,Ci,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Ti,Ci,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Ti,Ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let P=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=P,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,h,p),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Xr=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ya="\\[\\]\\.:\\/",xf=new RegExp("["+Ya+"]","g"),Za="[^"+Ya+"]",yf="[^"+Ya.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",Za),bf=/(WCOD+)?/.source.replace("WCOD",yf),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Za),wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Za),Mf=new RegExp("^"+Pf+bf+Df+wf+"$"),Ef=["material","materials","bones","map"],va=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Mf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ef.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=va;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cg=new Float32Array(1);var Jl=new dt,Ps=class{constructor(e,t,n=0,s=1/0){this.ray=new fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Le("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(e,t=!0,n=[]){return xa(e,this,n,t),n.sort(Kl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xa(e[s],this,n,t);return n.sort(Kl),n}};function Kl(i,e){return i.distance-e.distance}function xa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xa(r[o],e,t,!0)}}var ya=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ja(i,e,t,n){let s=Hf(n);switch(t){case Oa:return i*e;case za:return i*e/s.components*s.byteLength;case Kr:return i*e/s.components*s.byteLength;case Kn:return i*e*2/s.components*s.byteLength;case _r:return i*e*2/s.components*s.byteLength;case Va:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case $r:return i*e*4/s.components*s.byteLength;case ws:case Ms:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Es:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:case io:return Math.max(i,16)*Math.max(e,8)/4;case eo:case no:return Math.max(i,8)*Math.max(e,8)/2;case so:case ro:case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case Bs:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mo:case Eo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ts:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(i){switch(i){case Gt:case qa:return{byteLength:1,components:1};case zi:case La:case dn:return{byteLength:2,components:1};case Zr:case Jr:return{byteLength:2,components:4};case hn:case Yr:case un:return{byteLength:4,components:1};case Na:case Qa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function o0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tf(i){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,f);else{d.sort((p,A)=>p.start-A.start);let h=0;for(let p=1;p<d.length;p++){let A=d[h],P=d[p];P.start<=A.start+A.count+1?A.count=Math.max(A.count,P.start+P.count-A.start):(++h,d[h]=P)}d.length=h+1;for(let p=0,A=d.length;p<A;p++){let P=d[p];i.bufferSubData(c,P.start*f.BYTES_PER_ELEMENT,f,P.start,P.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,eh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,th=`vec3 transformedNormal = objectNormal;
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
#endif`,nh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ih=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ah=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lh=`#ifdef USE_ENVMAP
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
#endif`,ch=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fh=`#ifdef USE_ENVMAP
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
#endif`,hh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uh=`#ifdef USE_ENVMAP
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
#endif`,dh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ph=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ah=`#ifdef USE_GRADIENTMAP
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
}`,vh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ph=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,bh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Bh=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Th=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ch=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Sh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rh=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Uh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ih=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Oh=`#if defined( USE_POINTS_UV )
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
#endif`,Vh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gh=`#ifdef USE_MORPHTARGETS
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
#endif`,jh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_h=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$h=`#ifdef USE_NORMALMAP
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
#endif`,eu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,su=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ru=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ou=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,au=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,du=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gu=`float getShadowMask() {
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
}`,mu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Au=`#ifdef USE_SKINNING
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
#endif`,vu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xu=`#ifdef USE_SKINNING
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
#endif`,yu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Du=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wu=`#ifdef USE_TRANSMISSION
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
#endif`,Mu=`#ifdef USE_TRANSMISSION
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
#endif`,Eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Su=`uniform sampler2D t2D;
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
}`,Ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qu=`#include <common>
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
}`,Lu=`#if DEPTH_PACKING == 3200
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
}`,Nu=`#define DISTANCE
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
}`,Qu=`#define DISTANCE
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zu=`uniform float scale;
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
}`,Xu=`uniform vec3 diffuse;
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
}`,ku=`#include <common>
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
}`,Wu=`uniform vec3 diffuse;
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
}`,Gu=`#define LAMBERT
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
}`,ju=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Yu=`#define MATCAP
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
}`,Zu=`#define MATCAP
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
}`,Ju=`#define NORMAL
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
}`,Ku=`#define NORMAL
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
}`,_u=`#define PHONG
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
}`,$u=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,ed=`#define STANDARD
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
}`,td=`#define STANDARD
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
}`,nd=`#define TOON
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
}`,id=`#define TOON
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
}`,sd=`uniform float size;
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
}`,rd=`uniform vec3 diffuse;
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
}`,od=`#include <common>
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
}`,ad=`uniform vec3 color;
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
}`,ld=`uniform float rotation;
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
}`,cd=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Cf,alphahash_pars_fragment:Sf,alphamap_fragment:Rf,alphamap_pars_fragment:Uf,alphatest_fragment:If,alphatest_pars_fragment:Ff,aomap_fragment:qf,aomap_pars_fragment:Lf,batching_pars_vertex:Nf,batching_vertex:Qf,begin_vertex:Of,beginnormal_vertex:Vf,bsdfs:zf,iridescence_fragment:Xf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Yf,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:Kf,color_vertex:_f,common:$f,cube_uv_reflection_fragment:eh,defaultnormal_vertex:th,displacementmap_pars_vertex:nh,displacementmap_vertex:ih,emissivemap_fragment:sh,emissivemap_pars_fragment:rh,colorspace_fragment:oh,colorspace_pars_fragment:ah,envmap_fragment:lh,envmap_common_pars_fragment:ch,envmap_pars_fragment:fh,envmap_pars_vertex:hh,envmap_physical_pars_fragment:bh,envmap_vertex:uh,fog_vertex:dh,fog_pars_vertex:ph,fog_fragment:gh,fog_pars_fragment:mh,gradientmap_pars_fragment:Ah,lightmap_pars_fragment:vh,lights_lambert_fragment:xh,lights_lambert_pars_fragment:yh,lights_pars_begin:Ph,lights_toon_fragment:Dh,lights_toon_pars_fragment:wh,lights_phong_fragment:Mh,lights_phong_pars_fragment:Eh,lights_physical_fragment:Hh,lights_physical_pars_fragment:Bh,lights_fragment_begin:Th,lights_fragment_maps:Ch,lights_fragment_end:Sh,lightprobes_pars_fragment:Rh,logdepthbuf_fragment:Uh,logdepthbuf_pars_fragment:Ih,logdepthbuf_pars_vertex:Fh,logdepthbuf_vertex:qh,map_fragment:Lh,map_pars_fragment:Nh,map_particle_fragment:Qh,map_particle_pars_fragment:Oh,metalnessmap_fragment:Vh,metalnessmap_pars_fragment:zh,morphinstance_vertex:Xh,morphcolor_vertex:kh,morphnormal_vertex:Wh,morphtarget_pars_vertex:Gh,morphtarget_vertex:jh,normal_fragment_begin:Yh,normal_fragment_maps:Zh,normal_pars_fragment:Jh,normal_pars_vertex:Kh,normal_vertex:_h,normalmap_pars_fragment:$h,clearcoat_normal_fragment_begin:eu,clearcoat_normal_fragment_maps:tu,clearcoat_pars_fragment:nu,iridescence_pars_fragment:iu,opaque_fragment:su,packing:ru,premultiplied_alpha_fragment:ou,project_vertex:au,dithering_fragment:lu,dithering_pars_fragment:cu,roughnessmap_fragment:fu,roughnessmap_pars_fragment:hu,shadowmap_pars_fragment:uu,shadowmap_pars_vertex:du,shadowmap_vertex:pu,shadowmask_pars_fragment:gu,skinbase_vertex:mu,skinning_pars_vertex:Au,skinning_vertex:vu,skinnormal_vertex:xu,specularmap_fragment:yu,specularmap_pars_fragment:Pu,tonemapping_fragment:bu,tonemapping_pars_fragment:Du,transmission_fragment:wu,transmission_pars_fragment:Mu,uv_pars_fragment:Eu,uv_pars_vertex:Hu,uv_vertex:Bu,worldpos_vertex:Tu,background_vert:Cu,background_frag:Su,backgroundCube_vert:Ru,backgroundCube_frag:Uu,cube_vert:Iu,cube_frag:Fu,depth_vert:qu,depth_frag:Lu,distance_vert:Nu,distance_frag:Qu,equirect_vert:Ou,equirect_frag:Vu,linedashed_vert:zu,linedashed_frag:Xu,meshbasic_vert:ku,meshbasic_frag:Wu,meshlambert_vert:Gu,meshlambert_frag:ju,meshmatcap_vert:Yu,meshmatcap_frag:Zu,meshnormal_vert:Ju,meshnormal_frag:Ku,meshphong_vert:_u,meshphong_frag:$u,meshphysical_vert:ed,meshphysical_frag:td,meshtoon_vert:nd,meshtoon_frag:id,points_vert:sd,points_frag:rd,shadow_vert:od,shadow_frag:ad,sprite_vert:ld,sprite_frag:cd},de={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Dn={basic:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ut([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ut([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new _e(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ut([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ut([de.points,de.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ut([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ut([de.common,de.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ut([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ut([de.sprite,de.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Ut([de.common,de.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Ut([de.lights,de.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Dn.physical={uniforms:Ut([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Uo={r:0,b:0,g:0},fd=new dt,a0=new ze;a0.set(-1,0,0,0,1,0,0,0,1);function hd(i,e,t,n,s,r){let o=new _e(0),a=s===!0?0:1,l,c,f=null,d=0,h=null;function p(E){let B=E.isScene===!0?E.background:null;if(B&&B.isTexture){let y=E.backgroundBlurriness>0;B=e.get(B,y)}return B}function A(E){let B=!1,y=p(E);y===null?g(o,a):y&&y.isColor&&(g(y,1),B=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||B)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(E,B){let y=p(B);y&&(y.isCubeTexture||y.mapping===bs)?(c===void 0&&(c=new Et(new Ni(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:di(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,b,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fd.makeRotationFromEuler(B.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=Ze.getTransfer(y.colorSpace)!==it,(f!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Et(new li(2,2),new Ft({name:"BackgroundMaterial",uniforms:di(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,B){E.getRGB(Uo,ja(i)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,B,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,B=1){o.set(E),a=B,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,g(o,a)},render:A,addToRenderList:P,dispose:u}}function ud(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,V,G,R,q){let z=!1,O=d(L,R,G,V);r!==O&&(r=O,c(r.object)),z=p(L,R,G,q),z&&A(L,R,G,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(L,V,G,R),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function d(L,V,G,R){let q=R.wireframe===!0,z=n[V.id];z===void 0&&(z={},n[V.id]=z);let O=L.isInstancedMesh===!0?L.id:0,te=z[O];te===void 0&&(te={},z[O]=te);let Y=te[G.id];Y===void 0&&(Y={},te[G.id]=Y);let J=Y[q];return J===void 0&&(J=h(l()),Y[q]=J),J}function h(L){let V=[],G=[],R=[];for(let q=0;q<t;q++)V[q]=0,G[q]=0,R[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:G,attributeDivisors:R,object:L,attributes:{},index:null}}function p(L,V,G,R){let q=r.attributes,z=V.attributes,O=0,te=G.getAttributes();for(let Y in te)if(te[Y].location>=0){let ne=q[Y],me=z[Y];if(me===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(me=L.instanceColor)),ne===void 0||ne.attribute!==me||me&&ne.data!==me.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function A(L,V,G,R){let q={},z=V.attributes,O=0,te=G.getAttributes();for(let Y in te)if(te[Y].location>=0){let ne=z[Y];ne===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor));let me={};me.attribute=ne,ne&&ne.data&&(me.data=ne.data),q[Y]=me,O++}r.attributes=q,r.attributesNum=O,r.index=R}function P(){let L=r.newAttributes;for(let V=0,G=L.length;V<G;V++)L[V]=0}function g(L){u(L,0)}function u(L,V){let G=r.newAttributes,R=r.enabledAttributes,q=r.attributeDivisors;G[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),q[L]!==V&&(i.vertexAttribDivisor(L,V),q[L]=V)}function E(){let L=r.newAttributes,V=r.enabledAttributes;for(let G=0,R=V.length;G<R;G++)V[G]!==L[G]&&(i.disableVertexAttribArray(G),V[G]=0)}function B(L,V,G,R,q,z,O){O===!0?i.vertexAttribIPointer(L,V,G,q,z):i.vertexAttribPointer(L,V,G,R,q,z)}function y(L,V,G,R){P();let q=R.attributes,z=G.getAttributes(),O=V.defaultAttributeValues;for(let te in z){let Y=z[te];if(Y.location>=0){let J=q[te];if(J===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ne=J.normalized,me=J.itemSize,xe=e.get(J);if(xe===void 0)continue;let Ne=xe.buffer,Ie=xe.type,Ve=xe.bytesPerElement,j=Ie===i.INT||Ie===i.UNSIGNED_INT||J.gpuType===Yr;if(J.isInterleavedBufferAttribute){let $=J.data,U=$.stride,ee=J.offset;if($.isInstancedInterleavedBuffer){for(let se=0;se<Y.locationSize;se++)u(Y.location+se,$.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let se=0;se<Y.locationSize;se++)g(Y.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let se=0;se<Y.locationSize;se++)B(Y.location+se,me/Y.locationSize,Ie,ne,U*Ve,(ee+me/Y.locationSize*se)*Ve,j)}else{if(J.isInstancedBufferAttribute){for(let $=0;$<Y.locationSize;$++)u(Y.location+$,J.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $=0;$<Y.locationSize;$++)g(Y.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let $=0;$<Y.locationSize;$++)B(Y.location+$,me/Y.locationSize,Ie,ne,me*Ve,me/Y.locationSize*$*Ve,j)}}else if(O!==void 0){let ne=O[te];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(Y.location,ne);break;case 3:i.vertexAttrib3fv(Y.location,ne);break;case 4:i.vertexAttrib4fv(Y.location,ne);break;default:i.vertexAttrib1fv(Y.location,ne)}}}}E()}function D(){M();for(let L in n){let V=n[L];for(let G in V){let R=V[G];for(let q in R){let z=R[q];for(let O in z)f(z[O].object),delete z[O];delete R[q]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let V=n[L.id];for(let G in V){let R=V[G];for(let q in R){let z=R[q];for(let O in z)f(z[O].object),delete z[O];delete R[q]}}delete n[L.id]}function H(L){for(let V in n){let G=n[V];for(let R in G){let q=G[R];if(q[L.id]===void 0)continue;let z=q[L.id];for(let O in z)f(z[O].object),delete z[O];delete q[L.id]}}}function v(L){for(let V in n){let G=n[V],R=L.isInstancedMesh===!0?L.id:0,q=G[R];if(q!==void 0){for(let z in q){let O=q[z];for(let te in O)f(O[te].object),delete O[te];delete q[z]}delete G[R],Object.keys(G).length===0&&delete n[V]}}}function M(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:H,initAttributes:P,enableAttribute:g,disableUnusedAttributes:E}}function dd(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pd(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let H=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(H){return!(H!==en&&n.convert(H)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(H){let v=H===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(H!==Gt&&H!==un&&!v&&n.convert(H)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(H){if(H==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(qe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:A,maxTextureSize:P,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:E,maxVaryings:B,maxFragmentUniforms:y,maxSamples:D,samples:b}}function gd(i){let e=this,t=null,n=0,s=!1,r=!1,o=new an,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,p){let A=d.clippingPlanes,P=d.clipIntersection,g=d.clipShadows,u=i.get(d);if(!s||A===null||A.length===0||r&&!g)r?f(null):c();else{let E=r?0:n,B=E*4,y=u.clippingState||null;l.value=y,y=f(A,h,B,p);for(let D=0;D!==B;++D)y[D]=t[D];u.clippingState=y,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,p,A){let P=d!==null?d.length:0,g=null;if(P!==0){if(g=l.value,A!==!0||g===null){let u=p+P*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<u)&&(g=new Float32Array(u));for(let B=0,y=p;B!==P;++B,y+=4)o.copy(d[B]).applyMatrix4(E,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,g}}var Wi=4,md=6,Ad=20,vd=256,Ss=new ci,Qc=new _e,Ka=null,_a=0,$a=0,el=!1,xd=new N,pi=new N,Fo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=xd}=r;Ka=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ka,_a,$a),this._renderer.xr.enabled=el,e.scissorTest=!1,ki(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yn||e.mapping===ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ka=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:dn,format:en,colorSpace:is,depthBuffer:!1},s=Oc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=yd(r)),this._blurMaterial=bd(r,e,t),this._ggxMaterial=Pd(r,e,t)}return s}_compileMaterial(e){let t=new Et(new Rt,e);this._renderer.compile(t,Ss)}_sceneToCubeUV(e,t,n,s,r){let l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Qc),d.toneMapping=fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Et(new Ni,new zn({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));let P=this._backgroundBox,g=P.material,u=!1,E=e.background;E?E.isColor&&(g.color.copy(E),e.background=null,u=!0):(g.color.copy(Qc),u=!0);for(let B=0;B<6;B++){let y=B%3;y===0?(l.up.set(0,c[B],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[B],r.y,r.z)):y===1?(l.up.set(0,0,c[B]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[B],r.z)):(l.up.set(0,c[B],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[B]));let D=this._cubeSize;ki(s,y*D,B>2?D:0,D,D),d.setRenderTarget(s),u&&d.render(P,l),d.render(e,l)}d.toneMapping=p,d.autoClear=h,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Yn||e.mapping===ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ki(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ss)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-f*f),h=c*1.25,p=d*h,{_lodMax:A}=this,P=this._sizeLods[n],g=3*P*(n>A-Wi?n-A+Wi:0),u=4*(this._cubeSize-P);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=A-t,ki(r,g,u,3*P,2*P),s.setRenderTarget(r),s.render(a,Ss),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=A-n,ki(e,g,u,3*P,2*P),s.setRenderTarget(e),s.render(a,Ss)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-Wi?s-this._lodMax+Wi:0),h=4*(this._cubeSize-f);ki(t,d,h,3*f,2*f),o.setRenderTarget(t),o.render(l,Ss)}};function yd(i){let e=[],t=[],n=i,s=i-Wi+1+md;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,p=3,A=new Float32Array(p*h*d),P=new Float32Array(p*h*d);for(let u=0;u<d;u++){let E=u%3*2/3-1,B=u>2?0:-1,y=[E,B,0,E+2/3,B,0,E+2/3,B+1,0,E,B,0,E+2/3,B+1,0,E,B+1,0];A.set(y,p*h*u);for(let D=0;D<h;D++){let b=f[D*2]*2-1,H=f[D*2+1]*2-1;u===0?pi.set(1,H,b):u===1?pi.set(-b,1,-H):u===2?pi.set(-b,H,1):u===3?pi.set(-1,H,-b):u===4?pi.set(-b,-1,H):pi.set(b,H,-1),pi.toArray(P,(u*h+D)*p)}}let g=new Rt;g.setAttribute("position",new St(A,p)),g.setAttribute("outputDirection",new St(P,p)),t.push(new Et(g,null)),n>Wi&&n--}return{lodMeshes:t,sizeLods:e}}function Oc(i,e,t){let n=new Ot(i,e,t);return n.texture.mapping=bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ki(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Pd(i,e,t){return new Ft({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vd,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:No(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function bd(i,e,t){return new Ft({name:"SphericalGaussianBlur",defines:{SAMPLES:Ad,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:No(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Vc(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function zc(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function No(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var qo=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new us(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Pn});r.uniforms.tEquirect.value=t;let o=new Et(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Ht),new zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function Dd(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Wr||p===Gr)if(e.has(h)){let A=e.get(h).texture;return a(A,h.mapping)}else{let A=h.image;if(A&&A.height>0){let P=new qo(A.height);return P.fromEquirectangularTexture(i,h),e.set(h,P),h.addEventListener("dispose",c),a(P.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let p=h.mapping,A=p===Wr||p===Gr,P=p===Yn||p===ui;if(A||P){let g=t.get(h),u=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new Fo(i)),g=A?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let E=h.image;return A&&E&&E.height>0||P&&E&&l(E)?(n===null&&(n=new Fo(i)),g=A?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function a(h,p){return p===Wr?h.mapping=Yn:p===Gr&&(h.mapping=ui),h}function l(h){let p=0,A=6;for(let P=0;P<A;P++)h[P]!==void 0&&p++;return p===A}function c(h){let p=h.target;p.removeEventListener("dispose",c);let A=e.get(p);A!==void 0&&(e.delete(p),A.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let A=t.get(p);A!==void 0&&(t.delete(p),A.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function wd(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function Md(i,e,t,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let A in h.attributes)e.remove(h.attributes[A]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,A=d.attributes.position,P=0;if(A===void 0)return;if(p!==null){let E=p.array;P=p.version;for(let B=0,y=E.length;B<y;B+=3){let D=E[B+0],b=E[B+1],H=E[B+2];h.push(D,b,b,H,H,D)}}else{let E=A.array;P=A.version;for(let B=0,y=E.length/3-1;B<y;B+=3){let D=B+0,b=B+1,H=B+2;h.push(D,b,b,H,H,D)}}let g=new(A.count>=65535?cs:ls)(h,1);g.version=P;let u=r.get(d);u&&e.remove(u),r.set(d,g)}function f(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function Ed(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*o,p),t.update(h,n,p))}function f(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let P=0;for(let g=0;g<p;g++)P+=h[g];t.update(P,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Hd(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Le("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bd(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==d){let M=function(){H.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,P=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],B=0;p===!0&&(B=1),A===!0&&(B=2),P===!0&&(B=3);let y=a.attributes.position.count*B,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*D*4*d),H=new as(b,y,D,d);H.type=un,H.needsUpdate=!0;let v=B*4;for(let S=0;S<d;S++){let L=g[S],V=u[S],G=E[S],R=y*D*4*S;for(let q=0;q<L.count;q++){let z=q*v;p===!0&&(s.fromBufferAttribute(L,q),b[R+z+0]=s.x,b[R+z+1]=s.y,b[R+z+2]=s.z,b[R+z+3]=0),A===!0&&(s.fromBufferAttribute(V,q),b[R+z+4]=s.x,b[R+z+5]=s.y,b[R+z+6]=s.z,b[R+z+7]=0),P===!0&&(s.fromBufferAttribute(G,q),b[R+z+8]=s.x,b[R+z+9]=s.y,b[R+z+10]=s.z,b[R+z+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:H,size:new Ue(y,D)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let P=0;P<c.length;P++)p+=c[P];let A=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Td(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var Cd={[Ba]:"LINEAR_TONE_MAPPING",[Ta]:"REINHARD_TONE_MAPPING",[Ca]:"CINEON_TONE_MAPPING",[Sa]:"ACES_FILMIC_TONE_MAPPING",[Ua]:"AGX_TONE_MAPPING",[Ia]:"NEUTRAL_TONE_MAPPING",[Ra]:"CUSTOM_TONE_MAPPING"};function Sd(i,e,t,n,s,r){let o=new Ot(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Rt;c.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new At([0,2,0,0,2,0],2));let f=new Tr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Et(c,f),h=new ci(-1,1,1,-1,0,1),p=null,A=null,P=!1,g,u=null,E=[],B=!1;this.setSize=function(y,D){o.setSize(y,D),a!==null&&a.setSize(y,D),l!==null&&l.setSize(y,D);for(let b=0;b<E.length;b++){let H=E[b];H.setSize&&H.setSize(y,D)}},this.setEffects=function(y){E=y,B=E.length>0&&E[0].isRenderPass===!0;let D=o.width,b=o.height;E.length>0&&a===null&&(a=new Ot(D,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(D,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));for(let H=0;H<E.length;H++){let v=E[H];v.setSize&&v.setSize(D,b)}},this.begin=function(y,D){if(P||y.toneMapping===fn&&E.length===0)return!1;if(u=D,D!==null){let b=D.width,H=D.height;(o.width!==b||o.height!==H)&&this.setSize(b,H)}return B===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=fn,!0},this.hasRenderPass=function(){return B},this.end=function(y,D){y.toneMapping=g,P=!0;let b=o,H=a;for(let v=0;v<E.length;v++){let M=E[v];M.enabled!==!1&&(M.render(y,H,b,D),M.needsSwap!==!1&&(b=H,H=H===a?l:a))}if(p!==y.outputColorSpace||A!==y.toneMapping){p=y.outputColorSpace,A=y.toneMapping,f.defines={},Ze.getTransfer(p)===it&&(f.defines.SRGB_TRANSFER="");let v=Cd[A];v&&(f.defines[v]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,y.setRenderTarget(u),y.render(d,h),u=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var l0=new Qt,il=new Xn(1,1),c0=new as,f0=new xr,h0=new us,Xc=[],kc=[],Wc=new Float32Array(16),Gc=new Float32Array(9),jc=new Float32Array(4);function ji(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xc[s];if(r===void 0&&(r=new Float32Array(s),Xc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=kc[e];t===void 0&&(t=new Int32Array(e),kc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ud(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Id(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Fd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function qd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(bt(t,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Dt(t,n)}}function Ld(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(bt(t,n))return;Gc.set(n),i.uniformMatrix3fv(this.addr,!1,Gc),Dt(t,n)}}function Nd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(bt(t,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),Dt(t,n)}}function Qd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Od(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Vd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function zd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Xd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Wd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Gd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function jd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(il.compareFunction=t.isReversedDepthBuffer()?Ro:So,r=il):r=l0,t.setTexture2D(e||r,s)}function Yd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||f0,s)}function Zd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||h0,s)}function Jd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||c0,s)}function Kd(i){switch(i){case 5126:return Rd;case 35664:return Ud;case 35665:return Id;case 35666:return Fd;case 35674:return qd;case 35675:return Ld;case 35676:return Nd;case 5124:case 35670:return Qd;case 35667:case 35671:return Od;case 35668:case 35672:return Vd;case 35669:case 35673:return zd;case 5125:return Xd;case 36294:return kd;case 36295:return Wd;case 36296:return Gd;case 35678:case 36198:case 36298:case 36306:case 35682:return jd;case 35679:case 36299:case 36307:return Yd;case 35680:case 36300:case 36308:case 36293:return Zd;case 36289:case 36303:case 36311:case 36292:return Jd}}function _d(i,e){i.uniform1fv(this.addr,e)}function $d(i,e){let t=ji(e,this.size,2);i.uniform2fv(this.addr,t)}function ep(i,e){let t=ji(e,this.size,3);i.uniform3fv(this.addr,t)}function tp(i,e){let t=ji(e,this.size,4);i.uniform4fv(this.addr,t)}function np(i,e){let t=ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ip(i,e){let t=ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sp(i,e){let t=ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rp(i,e){i.uniform1iv(this.addr,e)}function op(i,e){i.uniform2iv(this.addr,e)}function ap(i,e){i.uniform3iv(this.addr,e)}function lp(i,e){i.uniform4iv(this.addr,e)}function cp(i,e){i.uniform1uiv(this.addr,e)}function fp(i,e){i.uniform2uiv(this.addr,e)}function hp(i,e){i.uniform3uiv(this.addr,e)}function up(i,e){i.uniform4uiv(this.addr,e)}function dp(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=il:o=l0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function pp(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||f0,r[o])}function gp(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||h0,r[o])}function mp(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||c0,r[o])}function Ap(i){switch(i){case 5126:return _d;case 35664:return $d;case 35665:return ep;case 35666:return tp;case 35674:return np;case 35675:return ip;case 35676:return sp;case 5124:case 35670:return rp;case 35667:case 35671:return op;case 35668:case 35672:return ap;case 35669:case 35673:return lp;case 5125:return cp;case 36294:return fp;case 36295:return hp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return pp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return mp}}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kd(t.type)}},rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ap(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Yc(i,e){i.seq.push(e),i.map[e.id]=e}function vp(i,e,t){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),o=tl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yc(t,c===void 0?new sl(a,i,e):new rl(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new ol(a),Yc(t,d)),t=d}}}var Gi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);vp(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Zc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xp=37297,yp=0;function Pp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jc=new ze;function bp(i){Ze._getMatrix(Jc,Ze.workingColorSpace,i);let e=`mat3( ${Jc.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case ss:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Pp(i.getShaderSource(e),a)}else return r}function Dp(i,e){let t=bp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var wp={[Ba]:"Linear",[Ta]:"Reinhard",[Ca]:"Cineon",[Sa]:"ACESFilmic",[Ua]:"AgX",[Ia]:"Neutral",[Ra]:"Custom"};function Mp(i,e){let t=wp[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Io=new N;function Ep(){Ze.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Bp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Us(i){return i!==""}function _c(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $c(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(Cp,Rp)}var Sp=new Map;function Rp(i,e){let t=We[e];if(t===void 0){let n=Sp.get(e);if(n!==void 0)t=We[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return al(t)}var Up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(i){return i.replace(Up,Ip)}function Ip(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Fp={[fi]:"SHADOWMAP_TYPE_PCF",[Oi]:"SHADOWMAP_TYPE_VSM"};function qp(i){return Fp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lp={[Yn]:"ENVMAP_TYPE_CUBE",[ui]:"ENVMAP_TYPE_CUBE",[bs]:"ENVMAP_TYPE_CUBE_UV"};function Np(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Lp[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Qp={[ui]:"ENVMAP_MODE_REFRACTION"};function Op(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vp={[Ha]:"ENVMAP_BLENDING_MULTIPLY",[vc]:"ENVMAP_BLENDING_MIX",[xc]:"ENVMAP_BLENDING_ADD"};function zp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vp[i.combine]||"ENVMAP_BLENDING_NONE"}function Xp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kp(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=qp(t),c=Np(t),f=Op(t),d=zp(t),h=Xp(t),p=Hp(t),A=Bp(r),P=s.createProgram(),g,u,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Us).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Us).join(`
`),u.length>0&&(u+=`
`)):(g=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),u=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fn?"#define TONE_MAPPING":"",t.toneMapping!==fn?We.tonemapping_pars_fragment:"",t.toneMapping!==fn?Mp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Dp("linearToOutputTexel",t.outputColorSpace),Ep(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),o=al(o),o=_c(o,t),o=$c(o,t),a=al(a),a=_c(a,t),a=$c(a,t),o=e0(o),a=e0(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let B=E+g+o,y=E+u+a,D=Zc(s,s.VERTEX_SHADER,B),b=Zc(s,s.FRAGMENT_SHADER,y);s.attachShader(P,D),s.attachShader(P,b),t.index0AttributeName!==void 0?s.bindAttribLocation(P,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(P,0,"position"),s.linkProgram(P);function H(L){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(P)||"",G=s.getShaderInfoLog(D)||"",R=s.getShaderInfoLog(b)||"",q=V.trim(),z=G.trim(),O=R.trim(),te=!0,Y=!0;if(s.getProgramParameter(P,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,P,D,b);else{let J=Kc(s,D,"vertex"),ne=Kc(s,b,"fragment");Le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(P,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+J+`
`+ne)}else q!==""?qe("WebGLProgram: Program Info Log:",q):(z===""||O==="")&&(Y=!1);Y&&(L.diagnostics={runnable:te,programLog:q,vertexShader:{log:z,prefix:g},fragmentShader:{log:O,prefix:u}})}s.deleteShader(D),s.deleteShader(b),v=new Gi(s,P),M=Tp(s,P)}let v;this.getUniforms=function(){return v===void 0&&H(this),v};let M;this.getAttributes=function(){return M===void 0&&H(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(P,xp)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yp++,this.cacheKey=e,this.usedTimes=1,this.program=P,this.vertexShader=D,this.fragmentShader=b,this}var Wp=0,ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cl(e),t.set(e,n)),n}},cl=class{constructor(e){this.id=Wp++,this.code=e,this.usedTimes=0}};function Gp(i){return i===Kn||i===Bs||i===Ts}function jp(i,e,t,n,s,r){let o=new Fi,a=new ll,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(v){return l.add(v),v===0?"uv":`uv${v}`}function P(v,M,S,L,V,G){let R=L.fog,q=V.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,te=e.get(v.envMap||z,O),Y=te&&te.mapping===bs?te.image.height:null,J=p[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&qe("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,me=ne!==void 0?ne.length:0,xe=0;q.morphAttributes.position!==void 0&&(xe=1),q.morphAttributes.normal!==void 0&&(xe=2),q.morphAttributes.color!==void 0&&(xe=3);let Ne,Ie,Ve,j;if(J){let lt=Dn[J];Ne=lt.vertexShader,Ie=lt.fragmentShader}else{Ne=v.vertexShader,Ie=v.fragmentShader;let lt=a.getVertexShaderStage(v),tt=a.getFragmentShaderStage(v);a.update(v,lt,tt),Ve=lt.id,j=tt.id}let $=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),ee=V.isInstancedMesh===!0,se=V.isBatchedMesh===!0,Te=!!v.map,Je=!!v.matcap,Re=!!te,Qe=!!v.aoMap,Ge=!!v.lightMap,Oe=!!v.bumpMap&&v.wireframe===!1,Xe=!!v.normalMap,$e=!!v.displacementMap,Pt=!!v.emissiveMap,ot=!!v.metalnessMap,ft=!!v.roughnessMap,T=v.anisotropy>0,gt=v.clearcoat>0,et=v.dispersion>0,w=v.retroreflectivity>0,m=v.iridescence>0,Q=v.sheen>0,F=v.transmission>0,W=T&&!!v.anisotropyMap,oe=gt&&!!v.clearcoatMap,ae=gt&&!!v.clearcoatNormalMap,K=gt&&!!v.clearcoatRoughnessMap,_=m&&!!v.iridescenceMap,le=m&&!!v.iridescenceThicknessMap,be=Q&&!!v.sheenColorMap,he=Q&&!!v.sheenRoughnessMap,ce=!!v.specularMap,He=!!v.specularColorMap,Me=!!v.specularIntensityMap,Fe=F&&!!v.transmissionMap,I=F&&!!v.thicknessMap,fe=!!v.gradientMap,ie=!!v.alphaMap,ue=v.alphaTest>0,Ae=!!v.alphaHash,re=!!v.extensions,Ce=fn;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Ee={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:Ie,defines:v.defines,customVertexShaderID:Ve,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:se,batchingColor:se&&V._colorsTexture!==null,instancing:ee,instancingColor:ee&&V.instanceColor!==null,instancingMorph:ee&&V.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:Je,envMap:Re,envMapMode:Re&&te.mapping,envMapCubeUVHeight:Y,aoMap:Qe,lightMap:Ge,bumpMap:Oe,normalMap:Xe,displacementMap:$e,emissiveMap:Pt,normalMapObjectSpace:Xe&&v.normalMapType===bc,normalMapTangentSpace:Xe&&v.normalMapType===Xa,packedNormalMap:Xe&&v.normalMapType===Xa&&Gp(v.normalMap.format),metalnessMap:ot,roughnessMap:ft,anisotropy:T,anisotropyMap:W,clearcoat:gt,clearcoatMap:oe,clearcoatNormalMap:ae,clearcoatRoughnessMap:K,dispersion:et,retroreflection:w,iridescence:m,iridescenceMap:_,iridescenceThicknessMap:le,sheen:Q,sheenColorMap:be,sheenRoughnessMap:he,specularMap:ce,specularColorMap:He,specularIntensityMap:Me,transmission:F,transmissionMap:Fe,thicknessMap:I,gradientMap:fe,opaque:v.transparent===!1&&v.blending===Vi&&v.alphaToCoverage===!1,alphaMap:ie,alphaTest:ue,alphaHash:Ae,combine:v.combine,mapUv:Te&&A(v.map.channel),aoMapUv:Qe&&A(v.aoMap.channel),lightMapUv:Ge&&A(v.lightMap.channel),bumpMapUv:Oe&&A(v.bumpMap.channel),normalMapUv:Xe&&A(v.normalMap.channel),displacementMapUv:$e&&A(v.displacementMap.channel),emissiveMapUv:Pt&&A(v.emissiveMap.channel),metalnessMapUv:ot&&A(v.metalnessMap.channel),roughnessMapUv:ft&&A(v.roughnessMap.channel),anisotropyMapUv:W&&A(v.anisotropyMap.channel),clearcoatMapUv:oe&&A(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&A(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&A(v.clearcoatRoughnessMap.channel),iridescenceMapUv:_&&A(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&A(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&A(v.sheenColorMap.channel),sheenRoughnessMapUv:he&&A(v.sheenRoughnessMap.channel),specularMapUv:ce&&A(v.specularMap.channel),specularColorMapUv:He&&A(v.specularColorMap.channel),specularIntensityMapUv:Me&&A(v.specularIntensityMap.channel),transmissionMapUv:Fe&&A(v.transmissionMap.channel),thicknessMapUv:I&&A(v.thicknessMap.channel),alphaMapUv:ie&&A(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Xe||T),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(Te||ie),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:U,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===it,decodeVideoTextureEmissive:Pt&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===it,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$t,flipSided:v.side===qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let S in v.defines)M.push(S),M.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(u(M,v),E(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function u(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function E(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function B(v){let M=p[v.type],S;if(M){let L=Dn[M];S=qc.clone(L.uniforms)}else S=v.uniforms;return S}function y(v,M){let S=f.get(M);return S!==void 0?++S.usedTimes:(S=new kp(i,M,v,s),c.push(S),f.set(M,S)),S}function D(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function H(){a.dispose()}return{getParameters:P,getProgramCacheKey:g,getUniforms:B,acquireProgram:y,releaseProgram:D,releaseShaderCache:b,programs:c,dispose:H}}function Yp(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function n0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function i0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,A,P,g,u){let E=i[e];return E===void 0?(E={id:h.id,object:h,geometry:p,material:A,materialVariant:o(h),groupOrder:P,renderOrder:h.renderOrder,z:g,group:u},i[e]=E):(E.id=h.id,E.object=h,E.geometry=p,E.material=A,E.materialVariant=o(h),E.groupOrder=P,E.renderOrder=h.renderOrder,E.z=g,E.group=u),e++,E}function l(h,p,A,P,g,u,E){E.reversedDepth===!0&&(g=-g);let B=a(h,p,A,P,g,u);A.transmission>0?n.push(B):A.transparent===!0?s.push(B):t.push(B)}function c(h,p,A,P,g,u){let E=a(h,p,A,P,g,u);A.transmission>0?n.unshift(E):A.transparent===!0?s.unshift(E):t.unshift(E)}function f(h,p){t.length>1&&t.sort(h||Zp),n.length>1&&n.sort(p||n0),s.length>1&&s.sort(p||n0)}function d(){for(let h=e,p=i.length;h<p;h++){let A=i[h];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Jp(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new i0,i.set(n,[o])):s>=r.length?(o=new i0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new _e};break;case"SpotLight":t={position:new N,direction:new N,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function _p(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $p=0;function eg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tg(i){let e=new Kp,t=_p(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new dt,o=new dt;function a(c){let f=0,d=0,h=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let p=0,A=0,P=0,g=0,u=0,E=0,B=0,y=0,D=0,b=0,H=0,v=0,M=0,S=0;c.sort(eg);for(let V=0,G=c.length;V<G;V++){let R=c[V],q=R.color,z=R.intensity,O=R.distance,te=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Kn?te=R.shadow.map.texture:te=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=q.r*z,d+=q.g*z,h+=q.b*z;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(R.sh.coefficients[Y],z);S++}else if(R.isSunLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[A]=ne,n.sunShadowMap[A]=te;let me=J.getViewportCount();for(let xe=0;xe<me;xe++)n.sunShadowMatrix[P+xe]=J.getMatrix(xe),n.sunShadowCascade[P+xe]=J._cascadeData[xe];P+=me,A++}n.sun[p]=Y,p++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=te,n.directionalShadowMatrix[g]=R.shadow.matrix,D++}n.directional[g]=Y,g++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(q).multiplyScalar(z),Y.distance=O,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[E]=Y;let J=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,J.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[E]=J.matrix,R.castShadow){let ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.spotShadow[E]=ne,n.spotShadowMap[E]=te,H++}E++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy(q).multiplyScalar(z),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[B]=Y,B++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let J=R.shadow,ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,n.pointShadow[u]=ne,n.pointShadowMap[u]=te,n.pointShadowMatrix[u]=R.shadow.matrix,b++}n.point[u]=Y,u++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(z),Y.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[y]=Y,y++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let L=n.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==u||L.spotLength!==E||L.rectAreaLength!==B||L.hemiLength!==y||L.numSunShadows!==A||L.numDirectionalShadows!==D||L.numPointShadows!==b||L.numSpotShadows!==H||L.numSpotMaps!==v||L.numLightProbes!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=B,n.point.length=u,n.hemi.length=y,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=P,n.sunShadowCascade.length=P,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=H,n.spotShadowMap.length=H,n.spotLightMatrix.length=H+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,L.sunLength=p,L.directionalLength=g,L.pointLength=u,L.spotLength=E,L.rectAreaLength=B,L.hemiLength=y,L.numSunShadows=A,L.numDirectionalShadows=D,L.numPointShadows=b,L.numSpotShadows=H,L.numSpotMaps=v,L.numLightProbes=S,n.version=$p++)}function l(c,f){let d=0,h=0,p=0,A=0,P=0,g=0,u=f.matrixWorldInverse;for(let E=0,B=c.length;E<B;E++){let y=c[E];if(y.isSunLight){let D=n.sun[d];D.direction.setFromMatrixPosition(y.matrixWorld),D.direction.transformDirection(u),d++}else if(y.isDirectionalLight){let D=n.directional[h];D.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(u),h++}else if(y.isSpotLight){let D=n.spot[A];D.position.setFromMatrixPosition(y.matrixWorld),D.position.applyMatrix4(u),D.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(u),A++}else if(y.isRectAreaLight){let D=n.rectArea[P];D.position.setFromMatrixPosition(y.matrixWorld),D.position.applyMatrix4(u),o.identity(),r.copy(y.matrixWorld),r.premultiply(u),o.extractRotation(r),D.halfWidth.set(y.width*.5,0,0),D.halfHeight.set(0,y.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),P++}else if(y.isPointLight){let D=n.point[p];D.position.setFromMatrixPosition(y.matrixWorld),D.position.applyMatrix4(u),p++}else if(y.isHemisphereLight){let D=n.hemi[g];D.direction.setFromMatrixPosition(y.matrixWorld),D.direction.transformDirection(u),g++}}}return{setup:a,setupView:l,state:n}}function s0(i){let e=new tg(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function o(h){t.push(h)}function a(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function f(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function ng(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new s0(i),e.set(s,[a])):r>=o.length?(a=new s0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rg=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],og=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],r0=new dt,Rs=new N,nl=new N;function ag(i,e,t){let n=new hs,s=new Ue,r=new Ue,o=new pt,a=new Cr,l=new Sr,c={},f=t.maxTextureSize,d={[jn]:qt,[qt]:jn,[$t]:$t},h=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:ig,fragmentShader:sg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let A=new Rt;A.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new Et(A,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fi;let u=this.type;this.render=function(b,H,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===kr&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fi);let M=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Pn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let G=u!==this.type;G&&H.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(q=>q.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,q=b.length;R<q;R++){let z=b[R],O=z.shadow;if(O===void 0){qe("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let te=O.getFrameExtents();s.multiply(te),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/te.x),s.x=r.x*te.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/te.y),s.y=r.y*te.y,O.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=Y,O.map===null||G===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Oi){if(z.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ot(s.x,s.y,{format:Kn,type:dn,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Xn(s.x,s.y,un),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=vn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Mt,O.map.depthTexture.magFilter=Mt}else z.isPointLight?(O.map=new qo(s.x),O.map.depthTexture=new Pr(s.x,hn)):(O.map=new Ot(s.x,s.y),O.map.depthTexture=new Xn(s.x,s.y,hn)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=vn,this.type===fi?(O.map.depthTexture.compareFunction=Y?Ro:So,O.map.depthTexture.minFilter=Ht,O.map.depthTexture.magFilter=Ht):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Mt,O.map.depthTexture.magFilter=Mt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,v);for(let ne=0;ne<J;ne++){let me=O.getCamera(ne);if(z.isPointLight){let xe=O.camera,Ne=O.matrix,Ie=z.distance||xe.far;Ie!==xe.far&&(xe.far=Ie,xe.updateProjectionMatrix()),Rs.setFromMatrixPosition(z.matrixWorld),xe.position.copy(Rs),nl.copy(xe.position),nl.add(rg[ne]),xe.up.copy(og[ne]),xe.lookAt(nl),xe.updateMatrixWorld(),Ne.makeTranslation(-Rs.x,-Rs.y,-Rs.z),r0.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),O._frustum.setFromProjectionMatrix(r0,xe.coordinateSystem,xe.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(O.map),i.clear());let xe=O.getViewport(ne);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),V.viewport(o)}n=O.getFrustum(ne),y(H,v,me,z,this.type)}O.isPointLightShadow!==!0&&this.type===Oi&&E(O,v),O.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(M,S,L)};function E(b,H){let v=e.update(P);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ot(s.x,s.y,{format:Kn,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(H,null,v,h,P,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(H,null,v,p,P,null)}function B(b,H,v,M){let S=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=v.isPointLight===!0?l:a,i.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){let V=S.uuid,G=H.uuid,R=c[V];R===void 0&&(R={},c[V]=R);let q=R[G];q===void 0&&(q=S.clone(),R[G]=q,H.addEventListener("dispose",D)),S=q}if(S.visible=H.visible,S.wireframe=H.wireframe,M===Oi?S.side=H.shadowSide!==null?H.shadowSide:H.side:S.side=H.shadowSide!==null?H.shadowSide:d[H.side],S.alphaMap=H.alphaMap,S.alphaTest=H.alphaToCoverage===!0?.5:H.alphaTest,S.map=H.map,S.clipShadows=H.clipShadows,S.clippingPlanes=H.clippingPlanes,S.clipIntersection=H.clipIntersection,S.displacementMap=H.displacementMap,S.displacementScale=H.displacementScale,S.displacementBias=H.displacementBias,S.wireframeLinewidth=H.wireframeLinewidth,S.linewidth=H.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=i.properties.get(S);V.light=v}return S}function y(b,H,v,M,S){if(b.visible===!1)return;if(b.layers.test(H.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Oi)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let G=e.update(b),R=b.material;if(Array.isArray(R)){let q=G.groups;for(let z=0,O=q.length;z<O;z++){let te=q[z],Y=R[te.materialIndex];if(Y&&Y.visible){let J=B(b,Y,M,S);b.onBeforeShadow(i,b,H,v,G,J,te),i.renderBufferDirect(v,null,G,J,b,te),b.onAfterShadow(i,b,H,v,G,J,te)}}}else if(R.visible){let q=B(b,R,M,S);b.onBeforeShadow(i,b,H,v,G,q,null),i.renderBufferDirect(v,null,G,q,b,null),b.onAfterShadow(i,b,H,v,G,q,null)}}let V=b.children;for(let G=0,R=V.length;G<R;G++)y(V[G],H,v,M,S)}function D(b){b.target.removeEventListener("dispose",D);for(let v in c){let M=c[v],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function lg(i,e){function t(){let I=!1,fe=new pt,ie=null,ue=new pt(0,0,0,0);return{setMask:function(Ae){ie!==Ae&&!I&&(i.colorMask(Ae,Ae,Ae,Ae),ie=Ae)},setLocked:function(Ae){I=Ae},setClear:function(Ae,re,Ce,Ee,lt){lt===!0&&(Ae*=Ee,re*=Ee,Ce*=Ee),fe.set(Ae,re,Ce,Ee),ue.equals(fe)===!1&&(i.clearColor(Ae,re,Ce,Ee),ue.copy(fe))},reset:function(){I=!1,ie=null,ue.set(-1,0,0,0)}}}function n(){let I=!1,fe=!1,ie=null,ue=null,Ae=null;return{setReversed:function(re){if(fe!==re){let Ce=e.get("EXT_clip_control");re?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),fe=re;let Ee=Ae;Ae=null,this.setClear(Ee)}},getReversed:function(){return fe},setTest:function(re){re?$(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(re){ie!==re&&!I&&(i.depthMask(re),ie=re)},setFunc:function(re){if(fe&&(re=Ic[re]),ue!==re){switch(re){case or:i.depthFunc(i.NEVER);break;case ar:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case cr:i.depthFunc(i.EQUAL);break;case fr:i.depthFunc(i.GEQUAL);break;case hr:i.depthFunc(i.GREATER);break;case ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=re}},setLocked:function(re){I=re},setClear:function(re){Ae!==re&&(Ae=re,fe&&(re=1-re),i.clearDepth(re))},reset:function(){I=!1,ie=null,ue=null,Ae=null,fe=!1}}}function s(){let I=!1,fe=null,ie=null,ue=null,Ae=null,re=null,Ce=null,Ee=null,lt=null;return{setTest:function(tt){I||(tt?$(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(tt){fe!==tt&&!I&&(i.stencilMask(tt),fe=tt)},setFunc:function(tt,nn,pn){(ie!==tt||ue!==nn||Ae!==pn)&&(i.stencilFunc(tt,nn,pn),ie=tt,ue=nn,Ae=pn)},setOp:function(tt,nn,pn){(re!==tt||Ce!==nn||Ee!==pn)&&(i.stencilOp(tt,nn,pn),re=tt,Ce=nn,Ee=pn)},setLocked:function(tt){I=tt},setClear:function(tt){lt!==tt&&(i.clearStencil(tt),lt=tt)},reset:function(){I=!1,fe=null,ie=null,ue=null,Ae=null,re=null,Ce=null,Ee=null,lt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,f={},d={},h={},p=new WeakMap,A=[],P=null,g=!1,u=null,E=null,B=null,y=null,D=null,b=null,H=null,v=new _e(0,0,0),M=0,S=!1,L=null,V=null,G=null,R=null,q=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,te=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=te>=2);let J=null,ne={},me=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),Ne=new pt().fromArray(me),Ie=new pt().fromArray(xe);function Ve(I,fe,ie,ue){let Ae=new Uint8Array(4),re=i.createTexture();i.bindTexture(I,re),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ie;Ce++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(fe+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return re}let j={};j[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Ri),Oe(!1),Xe(Pa),$(i.CULL_FACE),Qe(Pn);function $(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function U(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function ee(I,fe){return h[I]!==fe?(i.bindFramebuffer(I,fe),h[I]=fe,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=fe),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function se(I,fe){let ie=A,ue=!1;if(I){ie=p.get(fe),ie===void 0&&(ie=[],p.set(fe,ie));let Ae=I.textures;if(ie.length!==Ae.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ce=Ae.length;re<Ce;re++)ie[re]=i.COLOR_ATTACHMENT0+re;ie.length=Ae.length,ue=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ie)}function Te(I){return P!==I?(i.useProgram(I),P=I,!0):!1}let Je={[hi]:i.FUNC_ADD,[tc]:i.FUNC_SUBTRACT,[nc]:i.FUNC_REVERSE_SUBTRACT};Je[ic]=i.MIN,Je[sc]=i.MAX;let Re={[rc]:i.ZERO,[oc]:i.ONE,[ac]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[dc]:i.SRC_ALPHA_SATURATE,[hc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[lc]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[uc]:i.ONE_MINUS_DST_COLOR,[fc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[gc]:i.ONE_MINUS_CONSTANT_COLOR,[mc]:i.CONSTANT_ALPHA,[Ac]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(I,fe,ie,ue,Ae,re,Ce,Ee,lt,tt){if(I===Pn){g===!0&&(U(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),I!==ec){if(I!==u||tt!==S){if((E!==hi||D!==hi)&&(i.blendEquation(i.FUNC_ADD),E=hi,D=hi),tt)switch(I){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFunc(i.ONE,i.ONE);break;case Da:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Le("WebGLState: Invalid blending: ",I);break}else switch(I){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Da:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wa:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",I);break}B=null,y=null,b=null,H=null,v.set(0,0,0),M=0,u=I,S=tt}return}Ae=Ae||fe,re=re||ie,Ce=Ce||ue,(fe!==E||Ae!==D)&&(i.blendEquationSeparate(Je[fe],Je[Ae]),E=fe,D=Ae),(ie!==B||ue!==y||re!==b||Ce!==H)&&(i.blendFuncSeparate(Re[ie],Re[ue],Re[re],Re[Ce]),B=ie,y=ue,b=re,H=Ce),(Ee.equals(v)===!1||lt!==M)&&(i.blendColor(Ee.r,Ee.g,Ee.b,lt),v.copy(Ee),M=lt),u=I,S=!1}function Ge(I,fe){I.side===$t?U(i.CULL_FACE):$(i.CULL_FACE);let ie=I.side===qt;fe&&(ie=!ie),Oe(ie),I.blending===Vi&&I.transparent===!1?Qe(Pn):Qe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ue=I.stencilWrite;a.setTest(ue),ue&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Pt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Xe(I){I!==_l?($(i.CULL_FACE),I!==V&&(I===Pa?i.cullFace(i.BACK):I===$l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),V=I}function $e(I){I!==G&&(O&&i.lineWidth(I),G=I)}function Pt(I,fe,ie){I?($(i.POLYGON_OFFSET_FILL),(R!==fe||q!==ie)&&(R=fe,q=ie,o.getReversed()&&(fe=-fe),i.polygonOffset(fe,ie))):U(i.POLYGON_OFFSET_FILL)}function ot(I){I?$(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function ft(I){I===void 0&&(I=i.TEXTURE0+z-1),J!==I&&(i.activeTexture(I),J=I)}function T(I,fe,ie){ie===void 0&&(J===null?ie=i.TEXTURE0+z-1:ie=J);let ue=ne[ie];ue===void 0&&(ue={type:void 0,texture:void 0},ne[ie]=ue),(ue.type!==I||ue.texture!==fe)&&(J!==ie&&(i.activeTexture(ie),J=ie),i.bindTexture(I,fe||j[I]),ue.type=I,ue.texture=fe)}function gt(){let I=ne[J];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function m(){try{i.texSubImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function Q(){try{i.texSubImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function oe(){try{i.texStorage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function ae(){try{i.texStorage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function K(){try{i.texImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function _(){try{i.texImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function le(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function be(I,fe){d[I]!==fe&&(i.pixelStorei(I,fe),d[I]=fe)}function he(I){Ne.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ne.copy(I))}function ce(I){Ie.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ie.copy(I))}function He(I,fe){let ie=c.get(fe);ie===void 0&&(ie=new WeakMap,c.set(fe,ie));let ue=ie.get(I);ue===void 0&&(ue=i.getUniformBlockIndex(fe,I.name),ie.set(I,ue))}function Me(I,fe){let ue=c.get(fe).get(I);l.get(fe)!==ue&&(i.uniformBlockBinding(fe,ue,I.__bindingPointIndex),l.set(fe,ue))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},J=null,ne={},h={},p=new WeakMap,A=[],P=null,g=!1,u=null,E=null,B=null,y=null,D=null,b=null,H=null,v=new _e(0,0,0),M=0,S=!1,L=null,V=null,G=null,R=null,q=null,Ne.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:U,bindFramebuffer:ee,drawBuffers:se,useProgram:Te,setBlending:Qe,setMaterial:Ge,setFlipSided:Oe,setCullFace:Xe,setLineWidth:$e,setPolygonOffset:Pt,setScissorTest:ot,activeTexture:ft,bindTexture:T,unbindTexture:gt,compressedTexImage2D:et,compressedTexImage3D:w,texImage2D:K,texImage3D:_,pixelStorei:be,getParameter:le,updateUBOMapping:He,uniformBlockBinding:Me,texStorage2D:oe,texStorage3D:ae,texSubImage2D:m,texSubImage3D:Q,compressedTexSubImage2D:F,compressedTexSubImage3D:W,scissor:he,viewport:ce,reset:Fe}}function cg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,f=new WeakMap,d=new Set,h,p=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function P(w,m){return A?new OffscreenCanvas(w,m):os("canvas")}function g(w,m,Q){let F=1,W=et(w);if((W.width>Q||W.height>Q)&&(F=Q/Math.max(W.width,W.height)),F<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let oe=Math.floor(F*W.width),ae=Math.floor(F*W.height);h===void 0&&(h=P(oe,ae));let K=m?P(oe,ae):h;return K.width=oe,K.height=ae,K.getContext("2d").drawImage(w,0,0,oe,ae),qe("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+oe+"x"+ae+")."),K}else return"data"in w&&qe("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),w;return w}function u(w){return w.generateMipmaps}function E(w){i.generateMipmap(w)}function B(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,m,Q,F,W,oe=!1){if(w!==null){if(i[w]!==void 0)return i[w];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ae;F&&(ae=e.get("EXT_texture_norm16"),ae||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=m;if(m===i.RED&&(Q===i.FLOAT&&(K=i.R32F),Q===i.HALF_FLOAT&&(K=i.R16F),Q===i.UNSIGNED_BYTE&&(K=i.R8),Q===i.UNSIGNED_SHORT&&ae&&(K=ae.R16_EXT),Q===i.SHORT&&ae&&(K=ae.R16_SNORM_EXT)),m===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(K=i.R8UI),Q===i.UNSIGNED_SHORT&&(K=i.R16UI),Q===i.UNSIGNED_INT&&(K=i.R32UI),Q===i.BYTE&&(K=i.R8I),Q===i.SHORT&&(K=i.R16I),Q===i.INT&&(K=i.R32I)),m===i.RG&&(Q===i.FLOAT&&(K=i.RG32F),Q===i.HALF_FLOAT&&(K=i.RG16F),Q===i.UNSIGNED_BYTE&&(K=i.RG8),Q===i.UNSIGNED_SHORT&&ae&&(K=ae.RG16_EXT),Q===i.SHORT&&ae&&(K=ae.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(K=i.RG8UI),Q===i.UNSIGNED_SHORT&&(K=i.RG16UI),Q===i.UNSIGNED_INT&&(K=i.RG32UI),Q===i.BYTE&&(K=i.RG8I),Q===i.SHORT&&(K=i.RG16I),Q===i.INT&&(K=i.RG32I)),m===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(K=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(K=i.RGB16UI),Q===i.UNSIGNED_INT&&(K=i.RGB32UI),Q===i.BYTE&&(K=i.RGB8I),Q===i.SHORT&&(K=i.RGB16I),Q===i.INT&&(K=i.RGB32I)),m===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),Q===i.UNSIGNED_INT&&(K=i.RGBA32UI),Q===i.BYTE&&(K=i.RGBA8I),Q===i.SHORT&&(K=i.RGBA16I),Q===i.INT&&(K=i.RGBA32I)),m===i.RGB&&(Q===i.UNSIGNED_SHORT&&ae&&(K=ae.RGB16_EXT),Q===i.SHORT&&ae&&(K=ae.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),m===i.RGBA){let _=oe?ss:Ze.getTransfer(W);Q===i.FLOAT&&(K=i.RGBA32F),Q===i.HALF_FLOAT&&(K=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(K=_===it?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&ae&&(K=ae.RGBA16_EXT),Q===i.SHORT&&ae&&(K=ae.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function D(w,m){let Q;return w?m===null||m===hn||m===Xi?Q=i.DEPTH24_STENCIL8:m===un?Q=i.DEPTH32F_STENCIL8:m===zi&&(Q=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===hn||m===Xi?Q=i.DEPTH_COMPONENT24:m===un?Q=i.DEPTH_COMPONENT32F:m===zi&&(Q=i.DEPTH_COMPONENT16),Q}function b(w,m){return u(w)===!0||w.isFramebufferTexture&&w.minFilter!==Mt&&w.minFilter!==Ht?Math.log2(Math.max(m.width,m.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?m.mipmaps.length:1}function H(w){let m=w.target;m.removeEventListener("dispose",H),M(m),m.isVideoTexture&&f.delete(m),m.isHTMLTexture&&d.delete(m)}function v(w){let m=w.target;m.removeEventListener("dispose",v),L(m)}function M(w){let m=n.get(w);if(m.__webglInit===void 0)return;let Q=w.source,F=p.get(Q);if(F){let W=F[m.__cacheKey];W.usedTimes--,W.usedTimes===0&&S(w),Object.keys(F).length===0&&p.delete(Q)}n.remove(w)}function S(w){let m=n.get(w);i.deleteTexture(m.__webglTexture);let Q=w.source,F=p.get(Q);delete F[m.__cacheKey],o.memory.textures--}function L(w){let m=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(m.__webglFramebuffer[F]))for(let W=0;W<m.__webglFramebuffer[F].length;W++)i.deleteFramebuffer(m.__webglFramebuffer[F][W]);else i.deleteFramebuffer(m.__webglFramebuffer[F]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[F])}else{if(Array.isArray(m.__webglFramebuffer))for(let F=0;F<m.__webglFramebuffer.length;F++)i.deleteFramebuffer(m.__webglFramebuffer[F]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let F=0;F<m.__webglColorRenderbuffer.length;F++)m.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[F]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let Q=w.textures;for(let F=0,W=Q.length;F<W;F++){let oe=n.get(Q[F]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(Q[F])}n.remove(w)}let V=0;function G(){V=0}function R(){return V}function q(w){V=w}function z(){let w=V;return w>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function O(w){let m=[];return m.push(w.wrapS),m.push(w.wrapT),m.push(w.wrapR||0),m.push(w.magFilter),m.push(w.minFilter),m.push(w.anisotropy),m.push(w.internalFormat),m.push(w.format),m.push(w.type),m.push(w.generateMipmaps),m.push(w.premultiplyAlpha),m.push(w.flipY),m.push(w.unpackAlignment),m.push(w.colorSpace),m.join()}function te(w,m){let Q=n.get(w);if(w.isVideoTexture&&T(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&Q.__version!==w.version){let F=w.image;if(F===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{U(Q,w,m);return}}else w.isExternalTexture&&(Q.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+m)}function Y(w,m){let Q=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Q.__version!==w.version){U(Q,w,m);return}else w.isExternalTexture&&(Q.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+m)}function J(w,m){let Q=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Q.__version!==w.version){U(Q,w,m);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+m)}function ne(w,m){let Q=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&Q.__version!==w.version){ee(Q,w,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+m)}let me={[dr]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[pr]:i.MIRRORED_REPEAT},xe={[Mt]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Ne={[wc]:i.NEVER,[Tc]:i.ALWAYS,[Mc]:i.LESS,[So]:i.LEQUAL,[Ec]:i.EQUAL,[Ro]:i.GEQUAL,[Hc]:i.GREATER,[Bc]:i.NOTEQUAL};function Ie(w,m){if(m.type===un&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===Ht||m.magFilter===jr||m.magFilter===Ds||m.magFilter===Zn||m.minFilter===Ht||m.minFilter===jr||m.minFilter===Ds||m.minFilter===Zn)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,me[m.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,me[m.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,me[m.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,xe[m.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,xe[m.minFilter]),m.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ne[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Mt||m.minFilter!==Ds&&m.minFilter!==Zn||m.type===un&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Ve(w,m){let Q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,m.addEventListener("dispose",H));let F=m.source,W=p.get(F);W===void 0&&(W={},p.set(F,W));let oe=O(m);if(oe!==w.__cacheKey){W[oe]===void 0&&(W[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),W[oe].usedTimes++;let ae=W[w.__cacheKey];ae!==void 0&&(W[w.__cacheKey].usedTimes--,ae.usedTimes===0&&S(m)),w.__cacheKey=oe,w.__webglTexture=W[oe].texture}return Q}function j(w,m,Q){return Math.floor(Math.floor(w/Q)/m)}function $(w,m,Q,F){let oe=w.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,Q,F,m.data);else{oe.sort((be,he)=>be.start-he.start);let ae=0;for(let be=1;be<oe.length;be++){let he=oe[ae],ce=oe[be],He=he.start+he.count,Me=j(ce.start,m.width,4),Fe=j(he.start,m.width,4);ce.start<=He+1&&Me===Fe&&j(ce.start+ce.count-1,m.width,4)===Me?he.count=Math.max(he.count,ce.start+ce.count-he.start):(++ae,oe[ae]=ce)}oe.length=ae+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),_=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let be=0,he=oe.length;be<he;be++){let ce=oe[be],He=Math.floor(ce.start/4),Me=Math.ceil(ce.count/4),Fe=He%m.width,I=Math.floor(He/m.width),fe=Me,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Fe,I,fe,ie,Q,F,m.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function U(w,m,Q){let F=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(F=i.TEXTURE_3D);let W=Ve(w,m),oe=m.source;t.bindTexture(F,w.__webglTexture,i.TEXTURE0+Q);let ae=n.get(oe);if(oe.version!==ae.__version||W===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let ie=Ze.getPrimaries(Ze.workingColorSpace),ue=m.colorSpace===Sn?null:Ze.getPrimaries(m.colorSpace),Ae=m.colorSpace===Sn||ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let _=g(m.image,!1,s.maxTextureSize);_=gt(m,_);let le=r.convert(m.format,m.colorSpace),be=r.convert(m.type),he=y(m.internalFormat,le,be,m.normalized,m.colorSpace,m.isVideoTexture);Ie(F,m);let ce,He=m.mipmaps,Me=m.isVideoTexture!==!0,Fe=ae.__version===void 0||W===!0,I=oe.dataReady,fe=b(m,_);if(m.isDepthTexture)he=D(m.format===Jn,m.type),Fe&&(Me?t.texStorage2D(i.TEXTURE_2D,1,he,_.width,_.height):t.texImage2D(i.TEXTURE_2D,0,he,_.width,_.height,0,le,be,null));else if(m.isDataTexture)if(He.length>0){Me&&Fe&&t.texStorage2D(i.TEXTURE_2D,fe,he,He[0].width,He[0].height);for(let ie=0,ue=He.length;ie<ue;ie++)ce=He[ie],Me?I&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce.width,ce.height,le,be,ce.data):t.texImage2D(i.TEXTURE_2D,ie,he,ce.width,ce.height,0,le,be,ce.data);m.generateMipmaps=!1}else Me?(Fe&&t.texStorage2D(i.TEXTURE_2D,fe,he,_.width,_.height),I&&$(m,_,le,be)):t.texImage2D(i.TEXTURE_2D,0,he,_.width,_.height,0,le,be,_.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){Me&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,he,He[0].width,He[0].height,_.depth);for(let ie=0,ue=He.length;ie<ue;ie++)if(ce=He[ie],m.format!==en)if(le!==null)if(Me){if(I)if(m.layerUpdates.size>0){let Ae=Ja(ce.width,ce.height,m.format,m.type);for(let re of m.layerUpdates){let Ce=ce.data.subarray(re*Ae/ce.data.BYTES_PER_ELEMENT,(re+1)*Ae/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,re,ce.width,ce.height,1,le,Ce)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ce.width,ce.height,_.depth,le,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,he,ce.width,ce.height,_.depth,0,ce.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ce.width,ce.height,_.depth,le,be,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,he,ce.width,ce.height,_.depth,0,le,be,ce.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{Me&&Fe&&t.texStorage2D(i.TEXTURE_2D,fe,he,He[0].width,He[0].height);for(let ie=0,ue=He.length;ie<ue;ie++)ce=He[ie],m.format!==en?le!==null?Me?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ce.width,ce.height,le,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,he,ce.width,ce.height,0,ce.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?I&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce.width,ce.height,le,be,ce.data):t.texImage2D(i.TEXTURE_2D,ie,he,ce.width,ce.height,0,le,be,ce.data)}else if(m.isDataArrayTexture)if(Me){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,he,_.width,_.height,_.depth),I)if(m.layerUpdates.size>0){let ie=Ja(_.width,_.height,m.format,m.type);for(let ue of m.layerUpdates){let Ae=_.data.subarray(ue*ie/_.data.BYTES_PER_ELEMENT,(ue+1)*ie/_.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,_.width,_.height,1,le,be,Ae)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_.width,_.height,_.depth,le,be,_.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,_.width,_.height,_.depth,0,le,be,_.data);else if(m.isData3DTexture)Me?(Fe&&t.texStorage3D(i.TEXTURE_3D,fe,he,_.width,_.height,_.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_.width,_.height,_.depth,le,be,_.data)):t.texImage3D(i.TEXTURE_3D,0,he,_.width,_.height,_.depth,0,le,be,_.data);else if(m.isFramebufferTexture){if(Fe)if(Me)t.texStorage2D(i.TEXTURE_2D,fe,he,_.width,_.height);else{let ie=_.width,ue=_.height;for(let Ae=0;Ae<fe;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,he,ie,ue,0,le,be,null),ie>>=1,ue>>=1}}else if(m.isHTMLTexture){if("texElementImage2D"in i){let ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),_.parentNode!==ie){ie.appendChild(_),d.add(m),ie.onpaint=ue=>{let Ae=ue.changedElements;for(let re of d)Ae.includes(re.image)&&(re.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,_);else{let Ae=i.RGBA,re=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,re,Ce,_)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(Me&&Fe){let ie=et(He[0]);t.texStorage2D(i.TEXTURE_2D,fe,he,ie.width,ie.height)}for(let ie=0,ue=He.length;ie<ue;ie++)ce=He[ie],Me?I&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,le,be,ce):t.texImage2D(i.TEXTURE_2D,ie,he,le,be,ce);m.generateMipmaps=!1}else if(Me){if(Fe){let ie=et(_);t.texStorage2D(i.TEXTURE_2D,fe,he,ie.width,ie.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,be,_)}else t.texImage2D(i.TEXTURE_2D,0,he,le,be,_);u(m)&&E(F),ae.__version=oe.version,m.onUpdate&&m.onUpdate(m)}w.__version=m.version}function ee(w,m,Q){if(m.image.length!==6)return;let F=Ve(w,m),W=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+Q);let oe=n.get(W);if(W.version!==oe.__version||F===!0){t.activeTexture(i.TEXTURE0+Q);let ae=Ze.getPrimaries(Ze.workingColorSpace),K=m.colorSpace===Sn?null:Ze.getPrimaries(m.colorSpace),_=m.colorSpace===Sn||ae===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_);let le=m.isCompressedTexture||m.image[0].isCompressedTexture,be=m.image[0]&&m.image[0].isDataTexture,he=[];for(let re=0;re<6;re++)!le&&!be?he[re]=g(m.image[re],!0,s.maxCubemapSize):he[re]=be?m.image[re].image:m.image[re],he[re]=gt(m,he[re]);let ce=he[0],He=r.convert(m.format,m.colorSpace),Me=r.convert(m.type),Fe=y(m.internalFormat,He,Me,m.normalized,m.colorSpace),I=m.isVideoTexture!==!0,fe=oe.__version===void 0||F===!0,ie=W.dataReady,ue=b(m,ce);Ie(i.TEXTURE_CUBE_MAP,m);let Ae;if(le){I&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Fe,ce.width,ce.height);for(let re=0;re<6;re++){Ae=he[re].mipmaps;for(let Ce=0;Ce<Ae.length;Ce++){let Ee=Ae[Ce];m.format!==en?He!==null?I?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,Ee.width,Ee.height,He,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,Fe,Ee.width,Ee.height,0,Ee.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,Ee.width,Ee.height,He,Me,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,Fe,Ee.width,Ee.height,0,He,Me,Ee.data)}}}else{if(Ae=m.mipmaps,I&&fe){Ae.length>0&&ue++;let re=et(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Fe,re.width,re.height)}for(let re=0;re<6;re++)if(be){I?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,he[re].width,he[re].height,He,Me,he[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Fe,he[re].width,he[re].height,0,He,Me,he[re].data);for(let Ce=0;Ce<Ae.length;Ce++){let lt=Ae[Ce].image[re].image;I?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,lt.width,lt.height,He,Me,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,Fe,lt.width,lt.height,0,He,Me,lt.data)}}else{I?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,He,Me,he[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Fe,He,Me,he[re]);for(let Ce=0;Ce<Ae.length;Ce++){let Ee=Ae[Ce];I?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,He,Me,Ee.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,Fe,He,Me,Ee.image[re])}}}u(m)&&E(i.TEXTURE_CUBE_MAP),oe.__version=W.version,m.onUpdate&&m.onUpdate(m)}w.__version=m.version}function se(w,m,Q,F,W,oe){let ae=r.convert(Q.format,Q.colorSpace),K=r.convert(Q.type),_=y(Q.internalFormat,ae,K,Q.normalized,Q.colorSpace),le=n.get(m),be=n.get(Q);if(be.__renderTarget=m,!le.__hasExternalTextures){let he=Math.max(1,m.width>>oe),ce=Math.max(1,m.height>>oe);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,oe,_,he,ce,m.depth,0,ae,K,null):t.texImage2D(W,oe,_,he,ce,0,ae,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ft(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,W,be.__webglTexture,0,ot(m)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,W,be.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(w,m,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,w),m.depthBuffer){let F=m.depthTexture,W=F&&F.isDepthTexture?F.type:null,oe=D(m.stencilBuffer,W),ae=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(m),oe,m.width,m.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(m),oe,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,oe,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,w)}else{let F=m.textures;for(let W=0;W<F.length;W++){let oe=F[W],ae=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),_=y(oe.internalFormat,ae,K,oe.normalized,oe.colorSpace);ft(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(m),_,m.width,m.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(m),_,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,_,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(w,m,Q){let F=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(m.depthTexture);if(W.__renderTarget=m,(!W.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),F){if(W.__webglInit===void 0&&(W.__webglInit=!0,m.depthTexture.addEventListener("dispose",H)),W.__webglTexture===void 0){W.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,m.depthTexture);let le=r.convert(m.depthTexture.format),be=r.convert(m.depthTexture.type),he;m.depthTexture.format===vn?he=i.DEPTH_COMPONENT24:m.depthTexture.format===Jn&&(he=i.DEPTH24_STENCIL8);for(let ce=0;ce<6;ce++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,he,m.width,m.height,0,le,be,null)}}else te(m.depthTexture,0);let oe=W.__webglTexture,ae=ot(m),K=F?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,_=m.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===vn)ft(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_,K,oe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,_,K,oe,0);else if(m.depthTexture.format===Jn)ft(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_,K,oe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,_,K,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(w){let m=n.get(w),Q=w.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==w.depthTexture){let F=w.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),F){let W=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,F.removeEventListener("dispose",W)};F.addEventListener("dispose",W),m.__depthDisposeCallback=W}m.__boundDepthTexture=F}if(w.depthTexture&&!m.__autoAllocateDepthBuffer)if(Q)for(let F=0;F<6;F++)Je(m.__webglFramebuffer[F],w,F);else{let F=w.texture.mipmaps;F&&F.length>0?Je(m.__webglFramebuffer[0],w,0):Je(m.__webglFramebuffer,w,0)}else if(Q){m.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[F]),m.__webglDepthbuffer[F]===void 0)m.__webglDepthbuffer[F]=i.createRenderbuffer(),Te(m.__webglDepthbuffer[F],w,!1);else{let W=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=m.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,oe)}}else{let F=w.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Te(m.__webglDepthbuffer,w,!1);else{let W=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(w,m,Q){let F=n.get(w);m!==void 0&&se(F.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Re(w)}function Ge(w){let m=w.texture,Q=n.get(w),F=n.get(m);w.addEventListener("dispose",v);let W=w.textures,oe=w.isWebGLCubeRenderTarget===!0,ae=W.length>1;if(ae||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=m.version,o.memory.textures++),oe){Q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(m.mipmaps&&m.mipmaps.length>0){Q.__webglFramebuffer[K]=[];for(let _=0;_<m.mipmaps.length;_++)Q.__webglFramebuffer[K][_]=i.createFramebuffer()}else Q.__webglFramebuffer[K]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){Q.__webglFramebuffer=[];for(let K=0;K<m.mipmaps.length;K++)Q.__webglFramebuffer[K]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ae)for(let K=0,_=W.length;K<_;K++){let le=n.get(W[K]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ft(w)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let K=0;K<W.length;K++){let _=W[K];Q.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[K]);let le=r.convert(_.format,_.colorSpace),be=r.convert(_.type),he=y(_.internalFormat,le,be,_.normalized,_.colorSpace,w.isXRRenderTarget===!0),ce=ot(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,he,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,Q.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(Q.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,m);for(let K=0;K<6;K++)if(m.mipmaps&&m.mipmaps.length>0)for(let _=0;_<m.mipmaps.length;_++)se(Q.__webglFramebuffer[K][_],w,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_);else se(Q.__webglFramebuffer[K],w,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);u(m)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let K=0,_=W.length;K<_;K++){let le=W[K],be=n.get(le),he=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,be.__webglTexture),Ie(he,le),se(Q.__webglFramebuffer,w,le,i.COLOR_ATTACHMENT0+K,he,0),u(le)&&E(he)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,F.__webglTexture),Ie(K,m),m.mipmaps&&m.mipmaps.length>0)for(let _=0;_<m.mipmaps.length;_++)se(Q.__webglFramebuffer[_],w,m,i.COLOR_ATTACHMENT0,K,_);else se(Q.__webglFramebuffer,w,m,i.COLOR_ATTACHMENT0,K,0);u(m)&&E(K),t.unbindTexture()}w.depthBuffer&&Re(w)}function Oe(w){let m=w.textures;for(let Q=0,F=m.length;Q<F;Q++){let W=m[Q];if(u(W)){let oe=B(w),ae=n.get(W).__webglTexture;t.bindTexture(oe,ae),E(oe),t.unbindTexture()}}}let Xe=[],$e=[];function Pt(w){if(w.samples>0){if(ft(w)===!1){let m=w.textures,Q=w.width,F=w.height,W=i.COLOR_BUFFER_BIT,oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(w),K=m.length>1;if(K)for(let le=0;le<m.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);let _=w.texture.mipmaps;_&&_.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let le=0;le<m.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[le]);let be=n.get(m[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,Q,F,0,0,Q,F,W,i.NEAREST),l===!0&&(Xe.length=0,$e.length=0,Xe.push(i.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(Xe.push(oe),$e.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<m.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ae.__webglColorRenderbuffer[le]);let be=n.get(m[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let m=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function ot(w){return Math.min(s.maxSamples,w.samples)}function ft(w){let m=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function T(w){let m=o.render.frame;f.get(w)!==m&&(f.set(w,m),w.update())}function gt(w,m){let Q=w.colorSpace,F=w.format,W=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||Q!==is&&Q!==Sn&&(Ze.getTransfer(Q)===it?(F!==en||W!==Gt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",Q)),m}function et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.getTextureUnits=R,this.setTextureUnits=q,this.setTexture2D=te,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=ne,this.rebindTextures=Qe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function fg(i,e){function t(n,s=Sn){let r,o=Ze.getTransfer(s);if(n===Gt)return i.UNSIGNED_BYTE;if(n===Zr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Na)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qa)return i.BYTE;if(n===La)return i.SHORT;if(n===zi)return i.UNSIGNED_SHORT;if(n===Yr)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Oa)return i.ALPHA;if(n===Va)return i.RGB;if(n===en)return i.RGBA;if(n===vn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===za)return i.RED;if(n===Kr)return i.RED_INTEGER;if(n===Kn)return i.RG;if(n===_r)return i.RG_INTEGER;if(n===$r)return i.RGBA_INTEGER;if(n===ws||n===Ms||n===Es||n===Hs)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===to||n===no||n===io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===oo||n===ao||n===lo||n===Bs||n===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bs)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fo||n===ho||n===uo||n===po||n===go||n===mo||n===Ao||n===vo||n===xo||n===yo||n===Po||n===bo||n===Do||n===wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===Eo||n===Ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===To||n===Ts||n===Co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ts)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ds(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:hg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,A=null,P=typeof XRWebGLBinding<"u",g=new fl,u={},E=t.getContextAttributes(),B=null,y=null,D=[],b=[],H=new Ue,v=null,M=null,S=new Nt;S.viewport=new pt;let L=new Nt;L.viewport=new pt;let V=[S,L],G=new Xr,R=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let $=D[j];return $===void 0&&($=new qi,D[j]=$),$.getTargetRaySpace()},this.getControllerGrip=function(j){let $=D[j];return $===void 0&&($=new qi,D[j]=$),$.getGripSpace()},this.getHand=function(j){let $=D[j];return $===void 0&&($=new qi,D[j]=$),$.getHandSpace()};function z(j){let $=b.indexOf(j.inputSource);if($===-1)return;let U=D[$];U!==void 0&&(U.update(j.inputSource,j.frame,c||o),U.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",te);for(let j=0;j<D.length;j++){let $=b[j];$!==null&&(b[j]=null,D[j].disconnect($))}R=null,q=null,g.reset();for(let j in u)delete u[j];if(e.setRenderTarget(B),p=null,h=null,d=null,s=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(H.width,H.height,!1),M!==null){let j=M.camera;j.fov=M.fov,j.zoom=M.zoom,j.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&P&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(B=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(H),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,ee=null,se=null;E.depth&&(se=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=E.stencil?Jn:vn,ee=E.stencil?Xi:hn);let Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ot(h.textureWidth,h.textureHeight,{format:en,type:Gt,depthTexture:new Xn(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let U={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,U),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ot(p.framebufferWidth,p.framebufferHeight,{format:en,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(j){for(let $=0;$<j.removed.length;$++){let U=j.removed[$],ee=b.indexOf(U);ee>=0&&(b[ee]=null,D[ee].disconnect(U))}for(let $=0;$<j.added.length;$++){let U=j.added[$],ee=b.indexOf(U);if(ee===-1){for(let Te=0;Te<D.length;Te++)if(Te>=b.length){b.push(U),ee=Te;break}else if(b[Te]===null){b[Te]=U,ee=Te;break}if(ee===-1)break}let se=D[ee];se&&se.connect(U)}}let Y=new N,J=new N;function ne(j,$,U){Y.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(U.matrixWorld);let ee=Y.distanceTo(J),se=$.projectionMatrix.elements,Te=U.projectionMatrix.elements,Je=se[14]/(se[10]-1),Re=se[14]/(se[10]+1),Qe=(se[9]+1)/se[5],Ge=(se[9]-1)/se[5],Oe=(se[8]-1)/se[0],Xe=(Te[8]+1)/Te[0],$e=Je*Oe,Pt=Je*Xe,ot=ee/(-Oe+Xe),ft=ot*-Oe;if($.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ft),j.translateZ(ot),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),se[10]===-1)j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let T=Je+ot,gt=Re+ot,et=$e-ft,w=Pt+(ee-ft),m=Qe*Re/gt*T,Q=Ge*Re/gt*T;j.projectionMatrix.makePerspective(et,w,m,Q,T,gt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function me(j,$){$===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices($.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let $=j.near,U=j.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(U=g.depthFar)),G.near=L.near=S.near=$,G.far=L.far=S.far=U,(R!==G.near||q!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),R=G.near,q=G.far),G.layers.mask=j.layers.mask|6,S.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;let ee=j.parent,se=G.cameras;me(G,ee);for(let Te=0;Te<se.length;Te++)me(se[Te],ee);se.length===2?ne(G,S,L):G.projectionMatrix.copy(S.projectionMatrix),M===null&&j.isPerspectiveCamera&&(M={camera:j,fov:j.fov,zoom:j.zoom}),xe(j,G,ee)};function xe(j,$,U){U===null?j.matrix.copy($.matrixWorld):(j.matrix.copy(U.matrixWorld),j.matrix.invert(),j.matrix.multiply($.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=mr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(j){return u[j]};let Ne=null;function Ie(j,$){if(f=$.getViewerPose(c||o),A=$,f!==null){let U=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ee=!1;U.length!==G.cameras.length&&(G.cameras.length=0,ee=!0);for(let Re=0;Re<U.length;Re++){let Qe=U[Re],Ge=null;if(p!==null)Ge=p.getViewport(Qe);else{let Xe=d.getViewSubImage(h,Qe);Ge=Xe.viewport,Re===0&&(e.setRenderTargetTextures(y,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(y))}let Oe=V[Re];Oe===void 0&&(Oe=new Nt,Oe.layers.enable(Re),Oe.viewport=new pt,V[Re]=Oe),Oe.matrix.fromArray(Qe.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Qe.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Re===0&&(G.matrix.copy(Oe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ee===!0&&G.cameras.push(Oe)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){d=n.getBinding();let Re=d.getDepthInformation(U[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,s.renderState)}if(se&&se.includes("camera-access")&&P){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<U.length;Re++){let Qe=U[Re].camera;if(Qe){let Ge=u[Qe];Ge||(Ge=new ds,u[Qe]=Ge);let Oe=d.getCameraImage(Qe);Ge.sourceTexture=Oe}}}}for(let U=0;U<D.length;U++){let ee=b[U],se=D[U];ee!==null&&se!==void 0&&se.update(ee,$,c||o)}Ne&&Ne(j,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),A=null}let Ve=new o0;Ve.setAnimationLoop(Ie),this.setAnimationLoop=function(j){Ne=j},this.dispose=function(){}}},dg=new dt,u0=new ze;u0.set(-1,0,0,0,1,0,0,0,1);function pg(i,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,ja(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,E,B,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(g,u):u.isMeshLambertMaterial?(r(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(g,u),d(g,u)):u.isMeshPhongMaterial?(r(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(g,u),h(g,u),u.isMeshPhysicalMaterial&&p(g,u,y)):u.isMeshMatcapMaterial?(r(g,u),A(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),P(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,E,B):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===qt&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===qt&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let E=e.get(u),B=E.envMap,y=E.envMapRotation;B&&(g.envMap.value=B,g.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(y)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(u0),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,E,B){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*E,g.scale.value=B*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function h(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,E){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===qt&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function A(g,u){u.matcap&&(g.matcap.value=u.matcap)}function P(g,u){let E=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,D){let b=D.program;n.uniformBlockBinding(y,b)}function c(y,D){let b=s[y.id];b===void 0&&(g(y),b=f(y),s[y.id]=b,y.addEventListener("dispose",E));let H=D.program;n.updateUBOMapping(y,H);let v=e.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function f(y){let D=d();y.__bindingPointIndex=D;let b=i.createBuffer(),H=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,H,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,D,b),b}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Le("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let D=s[y.id],b=y.uniforms,H=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let v=0,M=b.length;v<M;v++){let S=b[v];if(Array.isArray(S))for(let L=0,V=S.length;L<V;L++)p(S[L],v,L,H);else p(S,v,0,H)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,D,b,H){if(P(y,D,b,H)===!0){let v=y.__offset,M=y.value;if(Array.isArray(M)){let S=0;for(let L=0;L<M.length;L++){let V=M[L],G=u(V);A(V,y.__data,S),typeof V!="number"&&typeof V!="boolean"&&!V.isMatrix3&&!ArrayBuffer.isView(V)&&(S+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else A(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function A(y,D,b){typeof y=="number"||typeof y=="boolean"?D[0]=y:y.isMatrix3?(D[0]=y.elements[0],D[1]=y.elements[1],D[2]=y.elements[2],D[3]=0,D[4]=y.elements[3],D[5]=y.elements[4],D[6]=y.elements[5],D[7]=0,D[8]=y.elements[6],D[9]=y.elements[7],D[10]=y.elements[8],D[11]=0):ArrayBuffer.isView(y)?D.set(new y.constructor(y.buffer,y.byteOffset,D.length)):y.toArray(D,b)}function P(y,D,b,H){let v=y.value,M=D+"_"+b;if(H[M]===void 0)return typeof v=="number"||typeof v=="boolean"?H[M]=v:ArrayBuffer.isView(v)?H[M]=v.slice():H[M]=v.clone(),!0;{let S=H[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return H[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(y){let D=y.uniforms,b=0,H=16;for(let M=0,S=D.length;M<S;M++){let L=Array.isArray(D[M])?D[M]:[D[M]];for(let V=0,G=L.length;V<G;V++){let R=L[V],q=Array.isArray(R.value)?R.value:[R.value];for(let z=0,O=q.length;z<O;z++){let te=q[z],Y=u(te),J=b%H,ne=J%Y.boundary,me=J+ne;b+=ne,me!==0&&H-me<Y.storage&&(b+=H-me),R.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=Y.storage}}}let v=b%H;return v>0&&(b+=H-v),y.__size=b,y.__cache={},this}function u(y){let D={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(D.boundary=4,D.storage=4):y.isVector2?(D.boundary=8,D.storage=8):y.isVector3||y.isColor?(D.boundary=16,D.storage=12):y.isVector4?(D.boundary=16,D.storage=16):y.isMatrix3?(D.boundary=48,D.storage=48):y.isMatrix4?(D.boundary=64,D.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(D.boundary=16,D.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),D}function E(y){let D=y.target;D.removeEventListener("dispose",E);let b=o.indexOf(D.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function B(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:B}}var mg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Ag(){return bn===null&&(bn=new yr(mg,16,16,Kn,dn),bn.name="DFG_LUT",bn.minFilter=Ht,bn.magFilter=Ht,bn.wrapS=An,bn.wrapT=An,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Lo=class{constructor(e={}){let{canvas:t=Sc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Gt}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=o;let P=p,g=new Set([$r,_r,Kr]),u=new Set([Gt,hn,zi,Xi,Zr,Jr]),E=new Uint32Array(4),B=new Int32Array(4),y=new N,D=null,b=null,H=[],v=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1,V=null,G=null,R=null,q=null;this._outputColorSpace=Xt;let z=0,O=0,te=null,Y=-1,J=null,ne=new pt,me=new pt,xe=null,Ne=new _e(0),Ie=0,Ve=t.width,j=t.height,$=1,U=null,ee=null,se=new pt(0,0,Ve,j),Te=new pt(0,0,Ve,j),Je=!1,Re=new hs,Qe=!1,Ge=!1,Oe=new dt,Xe=new N,$e=new pt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function ft(){return te===null?$:1}let T=n;function gt(x,C){return t.getContext(x,C)}let et,w,m,Q,F,W,oe,ae,K,_,le,be,he,ce,He,Me,Fe,I,fe,ie,ue,Ae,re;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",nn,!1),T===null){let C="webgl2";if(T=gt(C,x),T===null)throw gt(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(x){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",nn,!1),Le("WebGLRenderer: "+x.message),x}function Ce(){et=new wd(T),et.init(),ue=new fg(T,et),w=new pd(T,et,e,ue),m=new lg(T,et),w.reversedDepthBuffer&&h&&m.buffers.depth.setReversed(!0),G=T.createFramebuffer(),R=T.createFramebuffer(),q=T.createFramebuffer(),Q=new Hd(T),F=new Yp,W=new cg(T,et,m,F,w,ue,Q),oe=new Dd(S),ae=new Tf(T),Ae=new ud(T,ae),K=new Md(T,ae,Q,Ae),_=new Td(T,K,ae,Ae,Q),I=new Bd(T,w,W),He=new gd(F),le=new jp(S,oe,et,w,Ae,He),be=new pg(S,F),he=new Jp,ce=new ng(et),Fe=new hd(S,oe,m,_,A,l),Me=new ag(S,_,w),re=new gg(T,Q,w,m),fe=new dd(T,et,Q),ie=new Ed(T,et,Q),Q.programs=le.programs,S.capabilities=w,S.extensions=et,S.properties=F,S.renderLists=he,S.shadowMap=Me,S.state=m,S.info=Q}P!==Gt&&(M=new Sd(P,t.width,t.height,a,s,r));let Ee=new hl(S,T);this.xr=Ee,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let x=et.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=et.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(x){x!==void 0&&($=x,this.setSize(Ve,j,!1))},this.getSize=function(x){return x.set(Ve,j)},this.setSize=function(x,C,Z=!0){if(Ee.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=x,j=C,t.width=Math.floor(x*$),t.height=Math.floor(C*$),Z===!0&&(t.style.width=x+"px",t.style.height=C+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,x,C)},this.getDrawingBufferSize=function(x){return x.set(Ve*$,j*$).floor()},this.setDrawingBufferSize=function(x,C,Z){Ve=x,j=C,$=Z,t.width=Math.floor(x*Z),t.height=Math.floor(C*Z),this.setViewport(0,0,x,C)},this.setEffects=function(x){if(P===Gt){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let C=0;C<x.length;C++)if(x[C].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ne)},this.getViewport=function(x){return x.copy(se)},this.setViewport=function(x,C,Z,X){x.isVector4?se.set(x.x,x.y,x.z,x.w):se.set(x,C,Z,X),m.viewport(ne.copy(se).multiplyScalar($).round())},this.getScissor=function(x){return x.copy(Te)},this.setScissor=function(x,C,Z,X){x.isVector4?Te.set(x.x,x.y,x.z,x.w):Te.set(x,C,Z,X),m.scissor(me.copy(Te).multiplyScalar($).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(x){m.setScissorTest(Je=x)},this.setOpaqueSort=function(x){U=x},this.setTransparentSort=function(x){ee=x},this.getClearColor=function(x){return x.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(x=!0,C=!0,Z=!0){let X=0;if(x){let k=!1;if(te!==null){let ge=te.texture.format;k=g.has(ge)}if(k){let ge=te.texture.type,ye=u.has(ge),pe=Fe.getClearColor(),De=Fe.getClearAlpha(),Be=pe.r,ke=pe.g,je=pe.b;ye?(E[0]=Be,E[1]=ke,E[2]=je,E[3]=De,T.clearBufferuiv(T.COLOR,0,E)):(B[0]=Be,B[1]=ke,B[2]=je,B[3]=De,T.clearBufferiv(T.COLOR,0,B))}else X|=T.COLOR_BUFFER_BIT}C&&(X|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&T.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),V=x},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",nn,!1),Fe.dispose(),he.dispose(),ce.dispose(),F.dispose(),oe.dispose(),_.dispose(),Ae.dispose(),re.dispose(),le.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",xl),Ee.removeEventListener("sessionend",yl),ei.stop()};function lt(x){x.preventDefault(),Wa("WebGLRenderer: Context Lost."),L=!0}function tt(){Wa("WebGLRenderer: Context Restored."),L=!1;let x=Q.autoReset,C=Me.enabled,Z=Me.autoUpdate,X=Me.needsUpdate,k=Me.type;Ce(),Q.autoReset=x,Me.enabled=C,Me.autoUpdate=Z,Me.needsUpdate=X,Me.type=k}function nn(x){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function pn(x){let C=x.target;C.removeEventListener("dispose",pn),R0(C)}function R0(x){U0(x),F.remove(x)}function U0(x){let C=F.get(x).programs;C!==void 0&&(C.forEach(function(Z){le.releaseProgram(Z)}),x.isShaderMaterial&&le.releaseShaderCache(x))}this.renderBufferDirect=function(x,C,Z,X,k,ge){C===null&&(C=Pt);let ye=k.isMesh&&k.matrixWorld.determinantAffine()<0,pe=q0(x,C,Z,X,k);m.setMaterial(X,ye);let De=Z.index,Be=1;if(X.wireframe===!0){if(De=K.getWireframeAttribute(Z),De===void 0)return;Be=2}let ke=Z.drawRange,je=Z.attributes.position,we=ke.start*Be,nt=(ke.start+ke.count)*Be;ge!==null&&(we=Math.max(we,ge.start*Be),nt=Math.min(nt,(ge.start+ge.count)*Be)),De!==null?(we=Math.max(we,0),nt=Math.min(nt,De.count)):je!=null&&(we=Math.max(we,0),nt=Math.min(nt,je.count));let vt=nt-we;if(vt<0||vt===1/0)return;Ae.setup(k,X,pe,Z,De);let ht,at=fe;if(De!==null&&(ht=ae.get(De),at=ie,at.setIndex(ht)),k.isMesh)X.wireframe===!0?(m.setLineWidth(X.wireframeLinewidth*ft()),at.setMode(T.LINES)):at.setMode(T.TRIANGLES);else if(k.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),m.setLineWidth(Bt*ft()),k.isLineSegments?at.setMode(T.LINES):k.isLineLoop?at.setMode(T.LINE_LOOP):at.setMode(T.LINE_STRIP)}else k.isPoints?at.setMode(T.POINTS):k.isSprite&&at.setMode(T.TRIANGLES);if(k.isBatchedMesh)if(et.get("WEBGL_multi_draw"))at.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Bt=k._multiDrawStarts,ve=k._multiDrawCounts,It=k._multiDrawCount,Ke=De?ae.get(De).bytesPerElement:1,Zt=F.get(X).currentProgram.getUniforms();for(let gn=0;gn<It;gn++)Zt.setValue(T,"_gl_DrawID",gn),at.render(Bt[gn]/Ke,ve[gn])}else if(k.isInstancedMesh)at.renderInstances(we,vt,k.count);else if(Z.isInstancedBufferGeometry){let Bt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ve=Math.min(Z.instanceCount,Bt);at.renderInstances(we,vt,ve)}else at.render(we,vt)};function vl(x,C,Z,X){V!==null&&x.isNodeMaterial&&V.setObject(X,x),Qe===!0&&He.setState(x,Z,!1),x.transparent===!0&&x.side===$t&&x.forceSinglePass===!1?(x.side=qt,x.needsUpdate=!0,Ns(x,C,X),x.side=jn,x.needsUpdate=!0,Ns(x,C,X),x.side=$t):Ns(x,C,X)}this.compile=function(x,C,Z=null){Z===null&&(Z=x),V!==null&&V.renderStart(x,C,Z),b=ce.get(Z),b.init(C),v.push(b),Z.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),x!==Z&&x.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Ge=this.localClippingEnabled,Qe=He.init(this.clippingPlanes,Ge),Qe===!0&&He.setGlobalState(this.clippingPlanes,C),V!==null&&Me.render(b.state.shadowsArray,Z,C);let X=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ge=k.material;if(ge)if(Array.isArray(ge))for(let ye=0;ye<ge.length;ye++){let pe=ge[ye];vl(pe,Z,C,k),X.add(pe)}else vl(ge,Z,C,k),X.add(ge)}),b=v.pop(),V!==null&&V.renderEnd(),X},this.compileAsync=function(x,C,Z=null){let X=this.compile(x,C,Z);return new Promise(k=>{function ge(){if(X.forEach(function(ye){let De=F.get(ye).currentProgram;(De===void 0||De.isReady())&&X.delete(ye)}),X.size===0){k(x);return}setTimeout(ge,10)}et.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Oo=null;function I0(x){Oo&&Oo(x)}function xl(){ei.stop()}function yl(){ei.start()}let ei=new o0;ei.setAnimationLoop(I0),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(x){Oo=x,Ee.setAnimationLoop(x),x===null?ei.stop():ei.start()},Ee.addEventListener("sessionstart",xl),Ee.addEventListener("sessionend",yl),this.render=function(x,C){if(C!==void 0&&C.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(x,C);let Z=Ee.enabled===!0&&Ee.isPresenting===!0,X=M!==null&&(te===null||Z)&&M.begin(S,te);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(C),C=Ee.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,C,te),b=ce.get(x,v.length),b.init(C),b.state.textureUnits=W.getTextureUnits(),v.push(b),Oe.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),Re.setFromProjectionMatrix(Oe,ln,C.reversedDepth),Ge=this.localClippingEnabled,Qe=He.init(this.clippingPlanes,Ge),D=he.get(x,H.length),D.init(),H.push(D),Ee.enabled===!0&&Ee.isPresenting===!0){let ye=S.xr.getDepthSensingMesh();ye!==null&&Vo(ye,C,-1/0,S.sortObjects)}Vo(x,C,0,S.sortObjects),D.finish(),V!==null&&V.updateLights(b.state.lightsArray),S.sortObjects===!0&&D.sort(U,ee),ot=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ot&&Fe.addToRenderList(D,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Qe===!0&&He.beginShadows();let k=b.state.shadowsArray;if(Me.render(k,x,C),Qe===!0&&He.endShadows(),(X&&M.hasRenderPass())===!1){let ye=D.opaque,pe=D.transmissive;if(b.setupLights(),C.isArrayCamera){let De=C.cameras;if(pe.length>0)for(let Be=0,ke=De.length;Be<ke;Be++){let je=De[Be];bl(ye,pe,x,je)}ot&&Fe.render(x);for(let Be=0,ke=De.length;Be<ke;Be++){let je=De[Be];Pl(D,x,je,je.viewport)}}else pe.length>0&&bl(ye,pe,x,C),ot&&Fe.render(x),Pl(D,x,C)}te!==null&&O===0&&(W.updateMultisampleRenderTarget(te),W.updateRenderTargetMipmap(te)),X&&M.end(S),x.isScene===!0&&x.onAfterRender(S,x,C),Ae.resetDefaultState(),Y=-1,J=null,v.pop(),v.length>0?(b=v[v.length-1],W.setTextureUnits(b.state.textureUnits),Qe===!0&&He.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,H.pop(),H.length>0?D=H[H.length-1]:D=null,V!==null&&V.renderEnd()};function Vo(x,C,Z,X){if(x.visible===!1)return;if(x.layers.test(C.layers)){if(x.isGroup)Z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(C);else if(x.isLightProbeGrid)b.pushLightProbeGrid(x);else if(x.isLight)b.pushLight(x),x.castShadow&&b.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||x.intersectsFrustum(Re)){X&&$e.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Oe);let ye=_.update(x),pe=x.material;pe.visible&&D.push(x,ye,pe,Z,$e.z,null,C)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||x.intersectsFrustum(Re))){let ye=_.update(x),pe=x.material;if(X&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),$e.copy(x.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),$e.copy(ye.boundingSphere.center)),$e.applyMatrix4(x.matrixWorld).applyMatrix4(Oe)),Array.isArray(pe)){let De=ye.groups;for(let Be=0,ke=De.length;Be<ke;Be++){let je=De[Be],we=pe[je.materialIndex];we&&we.visible&&D.push(x,ye,we,Z,$e.z,je,C)}}else pe.visible&&D.push(x,ye,pe,Z,$e.z,null,C)}}let ge=x.children;for(let ye=0,pe=ge.length;ye<pe;ye++)Vo(ge[ye],C,Z,X)}function Pl(x,C,Z,X){let{opaque:k,transmissive:ge,transparent:ye}=x;b.setupLightsView(Z),Qe===!0&&He.setGlobalState(S.clippingPlanes,Z),X&&m.viewport(ne.copy(X)),k.length>0&&Ls(k,C,Z),ge.length>0&&Ls(ge,C,Z),ye.length>0&&Ls(ye,C,Z),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function bl(x,C,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let we=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Ot(1,1,{generateMipmaps:!0,type:we?dn:Gt,minFilter:Zn,samples:Math.max(4,w.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ge=b.state.transmissionRenderTarget[X.id],ye=X.viewport||ne;ge.setSize(ye.z*S.transmissionResolutionScale,ye.w*S.transmissionResolutionScale);let pe=S.getRenderTarget(),De=S.getActiveCubeFace(),Be=S.getActiveMipmapLevel();S.setRenderTarget(ge),S.getClearColor(Ne),Ie=S.getClearAlpha(),Ie<1&&S.setClearColor(16777215,.5),S.clear(),ot&&Fe.render(Z);let ke=S.toneMapping;S.toneMapping=fn;let je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Qe===!0&&He.setGlobalState(S.clippingPlanes,X),Ls(x,Z,X),W.updateMultisampleRenderTarget(ge),W.updateRenderTargetMipmap(ge),et.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let nt=0,vt=C.length;nt<vt;nt++){let ht=C[nt],{object:at,geometry:Bt,material:ve,group:It}=ht;if(ve.side===$t&&at.layers.test(X.layers)){let Ke=ve.side;ve.side=qt,ve.needsUpdate=!0,Dl(at,Z,X,Bt,ve,It),ve.side=Ke,ve.needsUpdate=!0,we=!0}}we===!0&&(W.updateMultisampleRenderTarget(ge),W.updateRenderTargetMipmap(ge))}S.setRenderTarget(pe,De,Be),S.setClearColor(Ne,Ie),je!==void 0&&(X.viewport=je),S.toneMapping=ke}function Ls(x,C,Z){let X=C.isScene===!0?C.overrideMaterial:null;for(let k=0,ge=x.length;k<ge;k++){let ye=x[k],{object:pe,geometry:De,group:Be}=ye,ke=ye.material;ke.allowOverride===!0&&X!==null&&(ke=X),pe.layers.test(Z.layers)&&Dl(pe,C,Z,De,ke,Be)}}function Dl(x,C,Z,X,k,ge){V!==null&&k.isNodeMaterial&&V.setObject(x,k),x.onBeforeRender(S,C,Z,X,k,ge),x.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(S,C,Z,X,x,ge),k.transparent===!0&&k.side===$t&&k.forceSinglePass===!1?(k.side=qt,k.needsUpdate=!0,S.renderBufferDirect(Z,C,X,k,x,ge),k.side=jn,k.needsUpdate=!0,S.renderBufferDirect(Z,C,X,k,x,ge),k.side=$t):S.renderBufferDirect(Z,C,X,k,x,ge),x.onAfterRender(S,C,Z,X,k,ge)}function Ns(x,C,Z){C.isScene!==!0&&(C=Pt);let X=F.get(x),k=b.state.lights,ge=b.state.shadowsArray,ye=k.state.version,pe=le.getParameters(x,k.state,ge,C,Z,b.state.lightProbeGridArray),De=le.getProgramCacheKey(pe),Be=X.programs;X.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,X.fog=C.fog;let ke=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;X.envMap=oe.get(x.envMap||X.environment,ke),X.envMapRotation=X.environment!==null&&x.envMap===null?C.environmentRotation:x.envMapRotation,Be===void 0&&(x.addEventListener("dispose",pn),Be=new Map,X.programs=Be);let je=Be.get(De);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===ye)return Ml(x,pe),je}else pe.uniforms=le.getUniforms(x),V!==null&&x.isNodeMaterial&&V.build(x,Z,pe),x.onBeforeCompile(pe,S),je=le.acquireProgram(pe,De),Be.set(De,je),X.uniforms=pe.uniforms;let we=X.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=He.uniform),Ml(x,pe),X.needsLights=N0(x),X.lightsStateVersion=ye,X.needsLights&&(we.ambientLightColor.value=k.state.ambient,we.lightProbe.value=k.state.probe,we.sunLights.value=k.state.sun,we.sunLightShadows.value=k.state.sunShadow,we.directionalLights.value=k.state.directional,we.directionalLightShadows.value=k.state.directionalShadow,we.spotLights.value=k.state.spot,we.spotLightShadows.value=k.state.spotShadow,we.rectAreaLights.value=k.state.rectArea,we.ltc_1.value=k.state.rectAreaLTC1,we.ltc_2.value=k.state.rectAreaLTC2,we.pointLights.value=k.state.point,we.pointLightShadows.value=k.state.pointShadow,we.hemisphereLights.value=k.state.hemi,we.sunShadowMatrix.value=k.state.sunShadowMatrix,we.sunShadowCascade.value=k.state.sunShadowCascade,we.directionalShadowMatrix.value=k.state.directionalShadowMatrix,we.spotLightMatrix.value=k.state.spotLightMatrix,we.spotLightMap.value=k.state.spotLightMap,we.pointShadowMatrix.value=k.state.pointShadowMatrix),X.lightProbeGrid=b.state.lightProbeGridArray.length>0,X.currentProgram=je,X.uniformsList=null,je}function wl(x){if(x.uniformsList===null){let C=x.currentProgram.getUniforms();x.uniformsList=Gi.seqWithValue(C.seq,x.uniforms)}return x.uniformsList}function Ml(x,C){let Z=F.get(x);Z.outputColorSpace=C.outputColorSpace,Z.batching=C.batching,Z.batchingColor=C.batchingColor,Z.instancing=C.instancing,Z.instancingColor=C.instancingColor,Z.instancingMorph=C.instancingMorph,Z.skinning=C.skinning,Z.morphTargets=C.morphTargets,Z.morphNormals=C.morphNormals,Z.morphColors=C.morphColors,Z.morphTargetsCount=C.morphTargetsCount,Z.numClippingPlanes=C.numClippingPlanes,Z.numIntersection=C.numClipIntersection,Z.vertexAlphas=C.vertexAlphas,Z.vertexTangents=C.vertexTangents,Z.toneMapping=C.toneMapping}function F0(x,C){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;y.setFromMatrixPosition(C.matrixWorld);for(let Z=0,X=x.length;Z<X;Z++){let k=x[Z];if(k.texture!==null&&k.boundingBox.containsPoint(y))return k}return null}function q0(x,C,Z,X,k){C.isScene!==!0&&(C=Pt),W.resetTextureUnits();let ge=C.fog,ye=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?C.environment:null,pe=te===null?S.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ze.workingColorSpace,De=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Be=oe.get(X.envMap||ye,De),ke=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),we=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,vt=!!Z.morphAttributes.color,ht=fn;X.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ht=S.toneMapping);let at=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Bt=at!==void 0?at.length:0,ve=F.get(X),It=b.state.lights;if(Qe===!0&&(Ge===!0||x!==J)){let ct=x===J&&X.id===Y;He.setState(X,x,ct)}let Ke=!1;X.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==It.state.version||ve.outputColorSpace!==pe||k.isBatchedMesh&&ve.batching===!1||!k.isBatchedMesh&&ve.batching===!0||k.isBatchedMesh&&ve.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&ve.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&ve.instancing===!1||!k.isInstancedMesh&&ve.instancing===!0||k.isSkinnedMesh&&ve.skinning===!1||!k.isSkinnedMesh&&ve.skinning===!0||k.isInstancedMesh&&ve.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ve.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ve.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ve.instancingMorph===!1&&k.morphTexture!==null||ve.envMap!==Be||X.fog===!0&&ve.fog!==ge||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==He.numPlanes||ve.numIntersection!==He.numIntersection)||ve.vertexAlphas!==ke||ve.vertexTangents!==je||ve.morphTargets!==we||ve.morphNormals!==nt||ve.morphColors!==vt||ve.toneMapping!==ht||ve.morphTargetsCount!==Bt||!!ve.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Ke=!0):(Ke=!0,ve.__version=X.version);let Zt=ve.currentProgram;Ke===!0&&(Zt=Ns(X,C,k),V&&X.isNodeMaterial&&V.onUpdateProgram(X,Zt,ve));let gn=!1,Rn=!1,mi=!1,rt=Zt.getUniforms(),mt=ve.uniforms;if(m.useProgram(Zt.program)&&(gn=!0,Rn=!0,mi=!0),X.id!==Y&&(Y=X.id,Rn=!0),ve.needsLights){let ct=F0(b.state.lightProbeGridArray,k);ve.lightProbeGrid!==ct&&(ve.lightProbeGrid=ct,Rn=!0)}if(gn||J!==x){m.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),rt.setValue(T,"projectionMatrix",x.projectionMatrix),rt.setValue(T,"viewMatrix",x.matrixWorldInverse);let In=rt.map.cameraPosition;In!==void 0&&In.setValue(T,Xe.setFromMatrixPosition(x.matrixWorld)),w.logarithmicDepthBuffer&&rt.setValue(T,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&rt.setValue(T,"isOrthographic",x.isOrthographicCamera===!0),J!==x&&(J=x,Rn=!0,mi=!0)}if(ve.needsLights&&(It.state.sunShadowMap.length>0&&rt.setValue(T,"sunShadowMap",It.state.sunShadowMap,W),It.state.directionalShadowMap.length>0&&rt.setValue(T,"directionalShadowMap",It.state.directionalShadowMap,W),It.state.spotShadowMap.length>0&&rt.setValue(T,"spotShadowMap",It.state.spotShadowMap,W),It.state.pointShadowMap.length>0&&rt.setValue(T,"pointShadowMap",It.state.pointShadowMap,W)),k.isSkinnedMesh){rt.setOptional(T,k,"bindMatrix"),rt.setOptional(T,k,"bindMatrixInverse");let ct=k.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),rt.setValue(T,"boneTexture",ct.boneTexture,W))}k.isBatchedMesh&&(rt.setOptional(T,k,"batchingTexture"),rt.setValue(T,"batchingTexture",k._matricesTexture,W),rt.setOptional(T,k,"batchingIdTexture"),rt.setValue(T,"batchingIdTexture",k._indirectTexture,W),rt.setOptional(T,k,"batchingColorTexture"),k._colorsTexture!==null&&rt.setValue(T,"batchingColorTexture",k._colorsTexture,W));let Un=Z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&I.update(k,Z,Zt),(Rn||ve.receiveShadow!==k.receiveShadow)&&(ve.receiveShadow=k.receiveShadow,rt.setValue(T,"receiveShadow",k.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&C.environment!==null&&(mt.envMapIntensity.value=C.environmentIntensity),mt.dfgLUT!==void 0&&(mt.dfgLUT.value=Ag()),Rn){if(rt.setValue(T,"toneMappingExposure",S.toneMappingExposure),ve.needsLights&&L0(mt,mi),ge&&X.fog===!0&&be.refreshFogUniforms(mt,ge),be.refreshMaterialUniforms(mt,X,$,j,b.state.transmissionRenderTarget[x.id]),ve.needsLights&&ve.lightProbeGrid){let ct=ve.lightProbeGrid;mt.probesSH.value=ct.texture,mt.probesMin.value.copy(ct.boundingBox.min),mt.probesMax.value.copy(ct.boundingBox.max),mt.probesResolution.value.copy(ct.resolution)}Gi.upload(T,wl(ve),mt,W)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Gi.upload(T,wl(ve),mt,W),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&rt.setValue(T,"center",k.center),rt.setValue(T,"modelViewMatrix",k.modelViewMatrix),rt.setValue(T,"normalMatrix",k.normalMatrix),rt.setValue(T,"modelMatrix",k.matrixWorld),X.uniformsGroups!==void 0){let ct=X.uniformsGroups;for(let In=0,Ai=ct.length;In<Ai;In++){let Hl=ct[In];re.update(Hl,Zt),re.bind(Hl,Zt)}}return Zt}function L0(x,C){x.ambientLightColor.needsUpdate=C,x.lightProbe.needsUpdate=C,x.sunLights.needsUpdate=C,x.sunLightShadows.needsUpdate=C,x.directionalLights.needsUpdate=C,x.directionalLightShadows.needsUpdate=C,x.pointLights.needsUpdate=C,x.pointLightShadows.needsUpdate=C,x.spotLights.needsUpdate=C,x.spotLightShadows.needsUpdate=C,x.rectAreaLights.needsUpdate=C,x.hemisphereLights.needsUpdate=C}function N0(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(x,C,Z){let X=F.get(x);X.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),F.get(x.texture).__webglTexture=C,F.get(x.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,C){let Z=F.get(x);Z.__webglFramebuffer=C,Z.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(x,C=0,Z=0){te=x,z=C,O=Z;let X=null,k=!1,ge=!1;if(x){let pe=F.get(x);if(pe.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(T.FRAMEBUFFER,pe.__webglFramebuffer),ne.copy(x.viewport),me.copy(x.scissor),xe=x.scissorTest,m.viewport(ne),m.scissor(me),m.setScissorTest(xe),Y=-1;return}else if(pe.__webglFramebuffer===void 0)W.setupRenderTarget(x);else if(pe.__hasExternalTextures)W.rebindTextures(x,F.get(x.texture).__webglTexture,F.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ke=x.depthTexture;if(pe.__boundDepthTexture!==ke){if(ke!==null&&F.has(ke)&&(x.width!==ke.image.width||x.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(x)}}let De=x.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ge=!0);let Be=F.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Be[C])?X=Be[C][Z]:X=Be[C],k=!0):x.samples>0&&W.useMultisampledRTT(x)===!1?X=F.get(x).__webglMultisampledFramebuffer:Array.isArray(Be)?X=Be[Z]:X=Be,ne.copy(x.viewport),me.copy(x.scissor),xe=x.scissorTest}else ne.copy(se).multiplyScalar($).floor(),me.copy(Te).multiplyScalar($).floor(),xe=Je;if(Z!==0&&(X=G),m.bindFramebuffer(T.FRAMEBUFFER,X)&&m.drawBuffers(x,X),m.viewport(ne),m.scissor(me),m.setScissorTest(xe),k){let pe=F.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+C,pe.__webglTexture,Z)}else if(ge){let pe=C;for(let De=0;De<x.textures.length;De++){let Be=F.get(x.textures[De]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+De,Be.__webglTexture,Z,pe)}}else if(x!==null&&Z!==0){let pe=F.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,pe.__webglTexture,Z)}Y=-1};function El(x){let C=F.get(x);return(C.__readFormat!==x.format||C.__readType!==x.type)&&(C.__readFormat=x.format,C.__readType=x.type,C.__formatReadable=w.textureFormatReadable(x.format),C.__typeReadable=w.textureTypeReadable(x.type)),C}this.readRenderTargetPixels=function(x,C,Z,X,k,ge,ye,pe=0){if(!(x&&x.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=F.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ye!==void 0&&(De=De[ye]),De){m.bindFramebuffer(T.FRAMEBUFFER,De);try{let Be=x.textures[pe],ke=Be.format,je=Be.type;x.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe);let we=El(Be);if(we.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=x.width-X&&Z>=0&&Z<=x.height-k&&T.readPixels(C,Z,X,k,ue.convert(ke),ue.convert(je),ge)}finally{let Be=te!==null?F.get(te).__webglFramebuffer:null;m.bindFramebuffer(T.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(x,C,Z,X,k,ge,ye,pe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=F.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ye!==void 0&&(De=De[ye]),De)if(C>=0&&C<=x.width-X&&Z>=0&&Z<=x.height-k){m.bindFramebuffer(T.FRAMEBUFFER,De);let Be=x.textures[pe],ke=Be.format,je=Be.type;x.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe);let we=El(Be);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,nt),T.bufferData(T.PIXEL_PACK_BUFFER,ge.byteLength,T.STREAM_READ),T.readPixels(C,Z,X,k,ue.convert(ke),ue.convert(je),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let vt=te!==null?F.get(te).__webglFramebuffer:null;m.bindFramebuffer(T.FRAMEBUFFER,vt);let ht=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Uc(T,ht,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,nt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ge),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(nt),T.deleteSync(ht),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,C=null,Z=0){let X=Math.pow(2,-Z),k=Math.floor(x.image.width*X),ge=Math.floor(x.image.height*X),ye=C!==null?C.x:0,pe=C!==null?C.y:0;W.setTexture2D(x,0),T.copyTexSubImage2D(T.TEXTURE_2D,Z,0,0,ye,pe,k,ge),m.unbindTexture()},this.copyTextureToTexture=function(x,C,Z=null,X=null,k=0,ge=0){let ye,pe,De,Be,ke,je,we,nt,vt,ht=x.isCompressedTexture?x.mipmaps[ge]:x.image;if(Z!==null)ye=Z.max.x-Z.min.x,pe=Z.max.y-Z.min.y,De=Z.isBox3?Z.max.z-Z.min.z:1,Be=Z.min.x,ke=Z.min.y,je=Z.isBox3?Z.min.z:0;else{let mt=Math.pow(2,-k);ye=Math.floor(ht.width*mt),pe=Math.floor(ht.height*mt),x.isDataArrayTexture?De=ht.depth:x.isData3DTexture?De=Math.floor(ht.depth*mt):De=1,Be=0,ke=0,je=0}X!==null?(we=X.x,nt=X.y,vt=X.z):(we=0,nt=0,vt=0);let at=ue.convert(C.format),Bt=ue.convert(C.type),ve;C.isData3DTexture?(W.setTexture3D(C,0),ve=T.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(W.setTexture2DArray(C,0),ve=T.TEXTURE_2D_ARRAY):(W.setTexture2D(C,0),ve=T.TEXTURE_2D),m.activeTexture(T.TEXTURE0),m.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,C.flipY),m.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),m.pixelStorei(T.UNPACK_ALIGNMENT,C.unpackAlignment);let It=m.getParameter(T.UNPACK_ROW_LENGTH),Ke=m.getParameter(T.UNPACK_IMAGE_HEIGHT),Zt=m.getParameter(T.UNPACK_SKIP_PIXELS),gn=m.getParameter(T.UNPACK_SKIP_ROWS),Rn=m.getParameter(T.UNPACK_SKIP_IMAGES);m.pixelStorei(T.UNPACK_ROW_LENGTH,ht.width),m.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ht.height),m.pixelStorei(T.UNPACK_SKIP_PIXELS,Be),m.pixelStorei(T.UNPACK_SKIP_ROWS,ke),m.pixelStorei(T.UNPACK_SKIP_IMAGES,je);let mi=x.isDataArrayTexture||x.isData3DTexture,rt=C.isDataArrayTexture||C.isData3DTexture;if(x.isDepthTexture){let mt=F.get(x),Un=F.get(C),ct=F.get(mt.__renderTarget),In=F.get(Un.__renderTarget);m.bindFramebuffer(T.READ_FRAMEBUFFER,ct.__webglFramebuffer),m.bindFramebuffer(T.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Ai=0;Ai<De;Ai++)mi&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,F.get(x).__webglTexture,k,je+Ai),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,F.get(C).__webglTexture,ge,vt+Ai)),T.blitFramebuffer(Be,ke,ye,pe,we,nt,ye,pe,T.DEPTH_BUFFER_BIT,T.NEAREST);m.bindFramebuffer(T.READ_FRAMEBUFFER,null),m.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||F.has(x)){let mt=F.get(x),Un=F.get(C);m.bindFramebuffer(T.READ_FRAMEBUFFER,R),m.bindFramebuffer(T.DRAW_FRAMEBUFFER,q);for(let ct=0;ct<De;ct++)mi?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.__webglTexture,k,je+ct):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,mt.__webglTexture,k),rt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Un.__webglTexture,ge,vt+ct):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Un.__webglTexture,ge),k!==0?T.blitFramebuffer(Be,ke,ye,pe,we,nt,ye,pe,T.COLOR_BUFFER_BIT,T.NEAREST):rt?T.copyTexSubImage3D(ve,ge,we,nt,vt+ct,Be,ke,ye,pe):T.copyTexSubImage2D(ve,ge,we,nt,Be,ke,ye,pe);m.bindFramebuffer(T.READ_FRAMEBUFFER,null),m.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else rt?x.isDataTexture||x.isData3DTexture?T.texSubImage3D(ve,ge,we,nt,vt,ye,pe,De,at,Bt,ht.data):C.isCompressedArrayTexture?T.compressedTexSubImage3D(ve,ge,we,nt,vt,ye,pe,De,at,ht.data):T.texSubImage3D(ve,ge,we,nt,vt,ye,pe,De,at,Bt,ht):x.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ge,we,nt,ye,pe,at,Bt,ht.data):x.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ge,we,nt,ht.width,ht.height,at,ht.data):T.texSubImage2D(T.TEXTURE_2D,ge,we,nt,ye,pe,at,Bt,ht);m.pixelStorei(T.UNPACK_ROW_LENGTH,It),m.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ke),m.pixelStorei(T.UNPACK_SKIP_PIXELS,Zt),m.pixelStorei(T.UNPACK_SKIP_ROWS,gn),m.pixelStorei(T.UNPACK_SKIP_IMAGES,Rn),ge===0&&C.generateMipmaps&&T.generateMipmap(ve),m.unbindTexture()},this.initRenderTarget=function(x){F.get(x).__webglFramebuffer===void 0&&W.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?W.setTextureCube(x,0):x.isData3DTexture?W.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?W.setTexture2DArray(x,0):W.setTexture2D(x,0),m.unbindTexture()},this.resetState=function(){z=0,O=0,te=null,m.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var ul=new Rt;ul.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3));ul.setAttribute("uv",new At([0,2,0,0,2,0],2));var vg=new li(1,1);var xg=i=>i.isMeshNormalMaterial||i.isMeshDepthMaterial||i.isMeshDistanceMaterial;function p0(i,e,t){i.shadowMap.type===kr&&(i.shadowMap.type=fi);let n=i.getRenderTarget(),s=t.map(({scene:r,materials:o=[],target:a=null,lights:l=null,override:c=!1})=>{let f=r;if(!f){f=new oi;for(let d of o)f.add(new Et(c||xg(d)?vg:ul,d))}return i.setRenderTarget(a),i.compileAsync(f,e,l)});return i.setRenderTarget(n),Promise.all(s)}var Is=i=>Math.min(1,Math.max(0,i)),Yi=(i,e,t)=>i+(e-i)*t,jt=i=>{let e=Is(i);return e*e*(3-2*e)};var gi={start:[[-1.268,-.618,1.2],[0,-.618,1.2],[0,-1.284,1.2],[.482,-.047,1.2],[0,.324,1.2],[0,1.129,1.2],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[-.63,-4.057,1.2]],end:[[-3.27,-.62,1.2],[-.63,-.62,1.2],[-.63,-2.52,1.2],[-.148,.906,1.2],[-.63,2.13,1.2],[-.63,3.27,1.2],[0,0,1.966],[0,0,-1.58],[0,3.22,.276],[0,-2.68,-1.22],[-2.89,0,0],[2.89,0,0],[-.63,-4.057,1.2]],meshes:[[0,120,564],[2208,120,564],[4416,80,324],[5784,80,324],[7152,202,720],[10410,122,504],[12516,120,564],[14724,80,324],[16092,120,564],[18300,300,1428],[23856,80,324],[25224,120,564],[27432,202,720],[30690,122,504],[32796,80,324],[34164,578,2304],[43974,482,1728],[51768,120,564],[53976,120,564],[56184,80,324],[57552,202,720],[60810,122,504],[62916,80,324],[64284,90,360],[65814,120,564],[68022,120,564],[70230,120,564],[72438,80,324],[73806,1600,5760],[99726,1600,5760],[125646,1600,5760],[151566,802,2880],[164544,2482,14880],[216642,1400,4104],[237450,322,1152],[242652,202,720],[245910,122,504],[248016,120,564],[250224,120,564],[252432,80,324],[253800,80,324],[255168,242,864],[259074,80,324],[260442,482,1728],[268236,482,1728],[276030,482,1728],[283824,482,1728],[291618,2052,12156],[334398,482,1728],[342192,482,1728],[349986,482,1728],[357780,482,1728],[365574,482,1728],[373368,482,1728],[381162,120,564],[383370,1476,8700],[414054,482,1728],[421848,120,564],[424056,120,564],[426264,120,564],[428472,80,324],[429840,202,720],[433098,122,504],[435204,482,1728],[442998,482,1728],[450792,482,1728],[458586,482,1728],[466380,482,1728],[474174,80,324],[475542,980,2904],[490170,482,1728],[497964,120,564],[500172,482,1728],[507966,482,1728],[515760,202,720],[519018,122,504],[521124,120,564],[523332,80,324],[524700,120,564],[526908,80,324],[528276,202,720],[531534,122,504],[533640,80,324],[535008,120,564],[537216,482,1728],[545010,1600,5760],[570930,1600,5760],[596850,1600,5760],[622770,1600,5760],[648690,1600,5760],[674610,1600,5760],[700530,1600,5760],[726450,80,324],[727818,2482,14880],[779916,1600,5760],[805836,1600,5760],[831756,80,324],[833124,482,1728],[840918,120,564],[843126,120,564],[845334,202,720],[848592,122,504],[850698,80,324],[852066,482,1728],[859860,120,564],[862068,482,1728],[869862,3168,6396],[911166,642,2304],[921552,1280,4608],[942288,1280,4608],[963024,400,1188],[969e3,740,2208],[980076,972,2904],[994632,444,1332],[1001292,696,2076],[1011708,868,2604],[1024728,2560,9216],[1066200,642,2304],[1076586,642,2304],[1086972,642,2304],[1097358,642,2304],[1107744,202,720],[1111002,122,504],[1113108,202,720],[1116366,122,504],[1118472,1600,5760],[1144392,1600,5760],[1170312,1600,5760],[1196232,1600,5760],[1222152,1600,5760],[1248072,1600,5760],[1273992,1600,5760],[1299912,2482,14880],[1352010,1600,5760],[1377930,1600,5760],[1403850,482,1728],[1411644,120,564],[1413852,120,564],[1416060,120,564],[1418268,202,720],[1421526,122,504],[1423632,80,324],[1425e3,80,324],[1426368,392,1164],[1432224,1600,5760],[1458144,1600,5760],[1484064,1600,5760],[1509984,1600,5760],[1535904,2482,14880],[1588002,120,564],[1590210,482,1728],[1598004,162,960],[1601382,320,1920],[1608102,130,768],[1610808,8,36]],parts:[[10,"upper","Side | upper",0,0,[1,0,0,-2.04,0,1,0,0,0,0,1,0],0],[10,"lower","Side | lower",1,1,[1,0,0,-2.04,0,1,0,0,0,0,1,0],0],[10,"seam","Diagonal reveal",2,2,[1,0,0,-2.04,0,1,0,0,0,0,1,0],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.22,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.323,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.426,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.529,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.632,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.735,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.838,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,.941,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,1.044,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,1.147,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,1.25,0,0,1,.522],0],[10,"exhaust","Exhaust slot",3,3,[1,0,0,-2.099,0,1,0,1.353,0,0,1,.522],0],[10,"lower","Captive screw",4,4,[-0,0,-1,-2.104,0,1,0,-1.48,1,0,-0,.35],0],[10,"lower","Hex socket",5,5,[-0,0,-1,-2.111,0,1,0,-1.48,1,0,-0,.35],0],[10,"upper","Captive screw",4,4,[-0,0,-1,-2.104,0,1,0,-1.48,1,0,-0,2],0],[10,"upper","Hex socket",5,5,[-0,0,-1,-2.111,0,1,0,-1.48,1,0,-0,2],0],[10,"lower","Captive screw",4,4,[-0,0,-1,-2.104,0,1,0,1.48,1,0,-0,.35],0],[10,"lower","Hex socket",5,5,[-0,0,-1,-2.111,0,1,0,1.48,1,0,-0,.35],0],[10,"upper","Captive screw",4,4,[-0,0,-1,-2.104,0,1,0,1.48,1,0,-0,2],0],[10,"upper","Hex socket",5,5,[-0,0,-1,-2.111,0,1,0,1.48,1,0,-0,2],0],[10,"cheek","Front cheek",6,0,[1,0,0,-1.409,0,1,0,-1.605,0,0,1,1.18],0],[10,"cheek","Vertical reveal",7,2,[1,0,0,-.724,0,1,0,-1.604,0,0,1,1.18],0],[10,"handle","Grip foot",8,6,[1,0,0,-.988,0,1,0,-1.755,0,0,1,.74],0],[10,"handle","Grip foot",8,6,[1,0,0,-.988,0,1,0,-1.755,0,0,1,1.61],0],[10,"handle","Folded pull",9,0,[1,0,0,-.988,0,1,0,0,0,0,1,0],0],[6,"support","Edge of cover",10,3,[1,0,0,-1.039,0,1,0,0,0,0,1,2.135],0],[6,"roof","Roof slope",11,0,[.995862,0,-.090874,-1.046,0,1,0,0,.090874,0,.995862,2.279],0],[6,"roof","Captive screw",12,4,[.995862,0,-.090874,-1.924363,0,1,0,-1.52,.090874,0,.995862,2.246984],0],[6,"roof","Hex socket",13,5,[.995862,0,-.090874,-1.925,0,1,0,-1.52,.090874,0,.995862,2.253954],0],[6,"roof","Captive screw",12,4,[.995862,0,-.090874,-1.924363,0,1,0,1.52,.090874,0,.995862,2.246984],0],[6,"roof","Hex socket",13,5,[.995862,0,-.090874,-1.925,0,1,0,1.52,.090874,0,.995862,2.253954],0],[6,"support","Lid interior rail",14,6,[1,0,0,-1.79,0,1,0,0,0,0,1,2.146],0],[7,"feet","Isolation foot",15,5,[1,0,0,-1.64,0,1,0,-1.22,0,0,1,.071],0],[7,"feet","Support puck",16,6,[1,0,0,-1.64,0,1,0,-1.22,0,0,1,.146],0],[7,"feet","Isolation foot",15,5,[1,0,0,-1.64,0,1,0,1.19,0,0,1,.071],0],[7,"feet","Support puck",16,6,[1,0,0,-1.64,0,1,0,1.19,0,0,1,.146],0],[7,"plinth","Rear plinth",17,1,[1,0,0,-1.214,0,1,0,1.635,0,0,1,.387],0],[7,"rails","Optical rail",18,6,[1,0,0,-.465,0,1,0,0,0,0,1,.376],0],[7,"rails","T-slot",19,3,[1,0,0,-.465,0,1,0,0,0,0,1,.44],0],[7,"board","Captive screw",20,4,[1,0,0,-1.77,0,1,0,-1.21,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,-1.77,0,1,0,-1.21,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,-1.77,0,1,0,-.81,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,-1.77,0,1,0,-.81,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,-1.77,0,1,0,-.41,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,-1.77,0,1,0,-.41,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,-1.77,0,1,0,-.01,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,-1.77,0,1,0,-.01,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,-1.77,0,1,0,.39,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,-1.77,0,1,0,.39,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,-1.77,0,1,0,.79,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,-1.77,0,1,0,.79,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,-1.77,0,1,0,1.19,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,-1.77,0,1,0,1.19,0,0,1,.321],0],[11,"upper","Side | upper",0,0,[1,0,0,2.04,0,1,0,0,0,0,1,0],0],[11,"lower","Side | lower",1,1,[1,0,0,2.04,0,1,0,0,0,0,1,0],0],[11,"seam","Diagonal reveal",2,2,[1,0,0,2.04,0,1,0,0,0,0,1,0],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.22,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.323,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.426,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.529,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.632,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.735,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.838,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,.941,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,1.044,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,1.147,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,1.25,0,0,1,.522],0],[11,"exhaust","Exhaust slot",3,3,[1,0,0,2.099,0,1,0,1.353,0,0,1,.522],0],[11,"lower","Captive screw",4,4,[-0,0,1,2.104,0,1,0,-1.48,-1,0,-0,.35],0],[11,"lower","Hex socket",5,5,[-0,0,1,2.111,0,1,0,-1.48,-1,0,-0,.35],0],[11,"upper","Captive screw",4,4,[-0,0,1,2.104,0,1,0,-1.48,-1,0,-0,2],0],[11,"upper","Hex socket",5,5,[-0,0,1,2.111,0,1,0,-1.48,-1,0,-0,2],0],[11,"lower","Captive screw",4,4,[-0,0,1,2.104,0,1,0,1.48,-1,0,-0,.35],0],[11,"lower","Hex socket",5,5,[-0,0,1,2.111,0,1,0,1.48,-1,0,-0,.35],0],[11,"upper","Captive screw",4,4,[-0,0,1,2.104,0,1,0,1.48,-1,0,-0,2],0],[11,"upper","Hex socket",5,5,[-0,0,1,2.111,0,1,0,1.48,-1,0,-0,2],0],[11,"cheek","Front cheek",6,0,[1,0,0,1.409,0,1,0,-1.605,0,0,1,1.18],0],[11,"cheek","Vertical reveal",7,2,[1,0,0,.724,0,1,0,-1.604,0,0,1,1.18],0],[11,"handle","Grip foot",8,6,[1,0,0,.988,0,1,0,-1.755,0,0,1,.74],0],[11,"handle","Grip foot",8,6,[1,0,0,.988,0,1,0,-1.755,0,0,1,1.61],0],[11,"handle","Folded pull",9,0,[1,0,0,.988,0,1,0,0,0,0,1,0],0],[6,"support","Edge of cover",10,3,[1,0,0,1.039,0,1,0,0,0,0,1,2.135],0],[6,"roof","Roof slope",11,0,[.995862,0,.090874,1.046,0,1,0,0,-.090874,0,.995862,2.279],0],[6,"roof","Captive screw",12,4,[.995862,0,.090874,1.924363,0,1,0,-1.52,-.090874,0,.995862,2.246984],0],[6,"roof","Hex socket",13,5,[.995862,0,.090874,1.925,0,1,0,-1.52,-.090874,0,.995862,2.253954],0],[6,"roof","Captive screw",12,4,[.995862,0,.090874,1.924363,0,1,0,1.52,-.090874,0,.995862,2.246984],0],[6,"roof","Hex socket",13,5,[.995862,0,.090874,1.925,0,1,0,1.52,-.090874,0,.995862,2.253954],0],[6,"support","Lid interior rail",14,6,[1,0,0,1.79,0,1,0,0,0,0,1,2.146],0],[7,"feet","Isolation foot",15,5,[1,0,0,1.64,0,1,0,-1.22,0,0,1,.071],0],[7,"feet","Support puck",16,6,[1,0,0,1.64,0,1,0,-1.22,0,0,1,.146],0],[7,"feet","Isolation foot",15,5,[1,0,0,1.64,0,1,0,1.19,0,0,1,.071],0],[7,"feet","Support puck",16,6,[1,0,0,1.64,0,1,0,1.19,0,0,1,.146],0],[7,"plinth","Rear plinth",17,1,[1,0,0,1.214,0,1,0,1.635,0,0,1,.387],0],[7,"rails","Optical rail",18,6,[1,0,0,.465,0,1,0,0,0,0,1,.376],0],[7,"rails","T-slot",19,3,[1,0,0,.465,0,1,0,0,0,0,1,.44],0],[7,"board","Captive screw",20,4,[1,0,0,1.77,0,1,0,-1.21,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,1.77,0,1,0,-1.21,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,1.77,0,1,0,-.81,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,1.77,0,1,0,-.81,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,1.77,0,1,0,-.41,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,1.77,0,1,0,-.41,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,1.77,0,1,0,-.01,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,1.77,0,1,0,-.01,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,1.77,0,1,0,.39,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,1.77,0,1,0,.39,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,1.77,0,1,0,.79,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,1.77,0,1,0,.79,0,0,1,.321],0],[7,"board","Captive screw",20,4,[1,0,0,1.77,0,1,0,1.19,0,0,1,.314],0],[7,"board","Hex socket",21,5,[1,0,0,1.77,0,1,0,1.19,0,0,1,.321],0],[6,"spine","Spine",22,2,[1,0,0,0,0,1,0,0,0,0,1,2.354],0],[6,"support","Pitched fascia",23,1,[1,0,0,0,0,1,0,-1.578,0,0,1,0],0],[6,"support","Pitched fascia",23,1,[1,0,0,0,0,1,0,1.582,0,0,1,0],0],[7,"base","Lower shell",24,1,[1,0,0,0,0,1,0,0,0,0,1,.216],0],[7,"board","Optical breadboard",25,3,[1,0,0,0,0,1,0,0,0,0,1,.288],0],[9,"panel","Front panel",26,3,[1,0,0,0,0,1,0,-1.578,0,0,1,1.171],0],[9,"inset","Control inset",27,5,[1,0,0,0,0,1,0,-1.628,0,0,1,1.155],0],[9,"window","Optical window",28,6,[1,0,0,0,0,-0,-1,-1.651,0,1,-0,1.2],0],[9,"window","Optical window",29,3,[1,0,0,0,0,-0,-1,-1.674,0,1,-0,1.2],0],[9,"window","Optical window",30,7,[1,0,0,0,0,-0,-1,-1.688,0,1,-0,1.2],0],[9,"window","Optical window",31,5,[1,0,0,0,0,-0,-1,-1.666,0,1,-0,1.2],0],[9,"sapphire","Sapphire window",32,8,[1,0,0,0,0,-0,-1,-1.678,0,1,-0,1.2],0],[9,"inset","Marking",33,1,[1,0,0,0,0,-0,-1,-1.647,0,1,-0,1.842],0],[9,"indicators","Indicator",34,9,[1,0,0,-.114,0,-0,-1,-1.656,0,1,-0,.535],0],[9,"indicators","Indicator",34,6,[1,0,0,0,0,-0,-1,-1.656,0,1,-0,.535],0],[9,"indicators","Indicator",34,6,[1,0,0,.114,0,-0,-1,-1.656,0,1,-0,.535],0],[9,"inset","Captive screw",35,4,[1,0,0,-.54,0,-0,-1,-1.65,0,1,-0,.411],0],[9,"inset","Hex socket",36,5,[1,0,0,-.54,0,-0,-1,-1.657,0,1,-0,.411],0],[9,"inset","Captive screw",35,4,[1,0,0,-.54,0,-0,-1,-1.65,0,1,-0,1.897],0],[9,"inset","Hex socket",36,5,[1,0,0,-.54,0,-0,-1,-1.657,0,1,-0,1.897],0],[9,"inset","Captive screw",35,4,[1,0,0,.54,0,-0,-1,-1.65,0,1,-0,.411],0],[9,"inset","Hex socket",36,5,[1,0,0,.54,0,-0,-1,-1.657,0,1,-0,.411],0],[9,"inset","Captive screw",35,4,[1,0,0,.54,0,-0,-1,-1.65,0,1,-0,1.897],0],[9,"inset","Hex socket",36,5,[1,0,0,.54,0,-0,-1,-1.657,0,1,-0,1.897],0],[8,"cover","Rear housing",37,0,[1,0,0,0,0,1,0,1.58,0,0,1,1.477],0],[8,"terminal","Terminal panel",38,6,[1,0,0,0,0,1,0,1.566,0,0,1,.538],0],[8,"terminal","Gasket",39,3,[1,0,0,0,0,1,0,1.565,0,0,1,.82],0],[8,"intake","Intake",40,3,[1,0,0,1.65,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,1.559,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,1.468,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,1.377,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,1.286,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,1.195,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,1.104,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,1.013,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.922,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.831,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.74,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.649,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.558,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.467,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.376,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.285,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.194,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.103,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,.012,0,1,0,1.632,0,0,1,1.161],0],[8,"intake","Intake",40,3,[1,0,0,-.079,0,1,0,1.632,0,0,1,1.161],0],[8,"ports","I/O",41,5,[1,0,0,-.43,0,-0,1,1.638,0,-1,-0,.68],0],[8,"ports","I/O",41,5,[1,0,0,-.226,0,-0,1,1.638,0,-1,-0,.68],0],[8,"ports","I/O",41,5,[1,0,0,-.022,0,-0,1,1.638,0,-1,-0,.68],0],[8,"ports","I/O",41,5,[1,0,0,.182,0,-0,1,1.638,0,-1,-0,.68],0],[8,"ports","Data",42,5,[1,0,0,-1.49,0,1,0,1.628,0,0,1,.707],0],[8,"ports","Data",42,5,[1,0,0,-1.11,0,1,0,1.628,0,0,1,.707],0],[8,"power","Power connector",43,3,[1,0,0,.511,0,-0,-1,1.678,0,1,-0,.682],0],[8,"power","Power connector",44,4,[1,0,0,.511,0,-0,-1,1.779,0,1,-0,.682],0],[8,"power","Power connector",45,5,[1,0,0,.511,0,-0,-1,1.924,0,1,-0,.682],0],[8,"power","Power connector",46,3,[1,0,0,.511,0,-0,-1,2.075,0,1,-0,.682],0],[8,"power","Power lead",47,5,[1,0,0,0,0,1,0,0,0,0,1,0],0],[6,"probe","Probe | grip",48,3,[1,0,0,-.549,0,-0,-1,.54,0,1,-0,2.479],0],[6,"probe","Probe | grip",49,6,[1,0,0,-.549,0,-0,-1,.14,0,1,-0,2.479],0],[6,"probe","Probe | grip",50,5,[1,0,0,-.549,0,-0,-1,.042,0,1,-0,2.479],0],[6,"probe","Probe | grip",51,6,[1,0,0,-.549,0,-0,-1,.927,0,1,-0,2.479],0],[6,"probe","Probe | grip",52,5,[1,0,0,-.549,0,-0,-1,1.069,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.205,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.249,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.293,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.337,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.381,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.425,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.469,0,1,-0,2.479],0],[6,"probe","Probe | knurling",53,5,[1,0,0,-.549,0,-0,-1,.513,0,1,-0,2.479],0],[6,"probe","Probe | mount",54,6,[1,0,0,-.549,0,1,0,.25,0,0,1,2.377],0],[6,"probe","Probe | mount",54,6,[1,0,0,-.549,0,1,0,.828,0,0,1,2.377],0],[6,"tether","Probe | tether",55,5,[1,0,0,0,0,1,0,0,0,0,1,0],0],[6,"tether","Tether seat",56,3,[1,0,0,.683,0,1,0,1.406,0,0,1,2.37],0],[0,"body","Heat sink",57,6,[1,0,0,0,0,1,0,0,0,0,1,0],0],[0,"face","Emitter face",58,3,[1,0,0,.477,0,1,0,0,0,0,1,0],0],[0,"driver","Driver cap",59,5,[1,0,0,-.49,0,1,0,0,0,0,1,0],0],[0,"fins","Cooling fin",60,10,[1,0,0,-.423,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,-.349,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,-.275,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,-.201,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,-.127,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,-.053,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,.021,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,.095,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,.169,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,.243,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,.317,0,1,0,0,0,0,1,.254],0],[0,"fins","Cooling fin",60,10,[1,0,0,.391,0,1,0,0,0,0,1,.254],0],[0,"face","Captive screw",61,4,[-0,0,1,.522,0,1,0,-.215,-1,0,-0,-.167],0],[0,"face","Hex socket",62,5,[-0,0,1,.529,0,1,0,-.215,-1,0,-0,-.167],0],[0,"face","Captive screw",61,4,[-0,0,1,.522,0,1,0,-.215,-1,0,-0,.167],0],[0,"face","Hex socket",62,5,[-0,0,1,.529,0,1,0,-.215,-1,0,-0,.167],0],[0,"face","Captive screw",61,4,[-0,0,1,.522,0,1,0,.215,-1,0,-0,-.167],0],[0,"face","Hex socket",62,5,[-0,0,1,.529,0,1,0,.215,-1,0,-0,-.167],0],[0,"face","Captive screw",61,4,[-0,0,1,.522,0,1,0,.215,-1,0,-0,.167],0],[0,"face","Hex socket",62,5,[-0,0,1,.529,0,1,0,.215,-1,0,-0,.167],0],[0,"outlet","Laser outlet",63,4,[-0,0,1,.539,0,1,0,0,-1,0,-0,0],0],[0,"outlet","Laser outlet",64,3,[-0,0,1,.604,0,1,0,0,-1,0,-0,0],0],[0,"outlet","Laser outlet",65,11,[-0,0,1,.656,0,1,0,0,-1,0,-0,0],0],[0,"outlet","Laser outlet",66,5,[-0,0,1,.674,0,1,0,0,-1,0,-0,0],0],[0,"outlet","Laser outlet",67,12,[-0,0,1,.69,0,1,0,0,-1,0,-0,0],0],[0,"body","Laser identification",68,3,[1,0,0,0,0,1,0,-.297,0,0,1,0],0],[0,"body","Marking",69,0,[1,0,0,-.058,0,-0,-1,-.312,0,1,-0,.002],0],[0,"body","Emitter ready",70,13,[1,0,0,.231,0,-0,-1,-.312,0,1,-0,0],0],[0,"post","Dovetail foot",71,3,[1,0,0,0,0,1,0,0,0,0,1,-.713],0],[0,"post","Pedestal sleeve",72,4,[1,0,0,0,0,1,0,0,0,0,1,-.4485],0],[0,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.626],0],[0,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.235],0],[0,"post","Captive screw",74,4,[1,0,0,-.2565,0,1,0,0,0,0,1,-.669],0],[0,"post","Hex socket",75,5,[1,0,0,-.2565,0,1,0,0,0,0,1,-.662],0],[0,"post","Captive screw",74,4,[1,0,0,.2565,0,1,0,0,0,0,1,-.669],0],[0,"post","Hex socket",75,5,[1,0,0,.2565,0,1,0,0,0,0,1,-.662],0],[1,"glass","Cube | glass",76,14,[1,0,0,0,0,1,0,0,0,0,1,0],0],[1,"film","Cube | diagonal coating",77,15,[.707107,.707107,0,0,-.707107,.707107,0,0,0,0,1,0],0],[1,"bed","Optic | base",78,3,[1,0,0,0,0,1,0,0,0,0,1,-.307],0],[1,"cleats","Corner cleat",79,6,[1,0,0,-.26,0,1,0,-.26,0,0,1,-.236],0],[1,"cleats","Captive screw",80,4,[1,0,0,-.262,0,1,0,-.262,0,0,1,-.191],0],[1,"cleats","Hex socket",81,5,[1,0,0,-.262,0,1,0,-.262,0,0,1,-.184],0],[1,"glass","Optical edge",82,14,[1,0,0,-.26,0,1,0,-.26,0,0,1,0],0],[1,"cleats","Corner cleat",79,6,[1,0,0,-.26,0,1,0,.26,0,0,1,-.236],0],[1,"cleats","Captive screw",80,4,[1,0,0,-.262,0,1,0,.262,0,0,1,-.191],0],[1,"cleats","Hex socket",81,5,[1,0,0,-.262,0,1,0,.262,0,0,1,-.184],0],[1,"glass","Optical edge",82,14,[1,0,0,-.26,0,1,0,.26,0,0,1,0],0],[1,"cleats","Corner cleat",79,6,[1,0,0,.26,0,1,0,-.26,0,0,1,-.236],0],[1,"cleats","Captive screw",80,4,[1,0,0,.262,0,1,0,-.262,0,0,1,-.191],0],[1,"cleats","Hex socket",81,5,[1,0,0,.262,0,1,0,-.262,0,0,1,-.184],0],[1,"glass","Optical edge",82,14,[1,0,0,.26,0,1,0,-.26,0,0,1,0],0],[1,"cleats","Corner cleat",79,6,[1,0,0,.26,0,1,0,.26,0,0,1,-.236],0],[1,"cleats","Captive screw",80,4,[1,0,0,.262,0,1,0,.262,0,0,1,-.191],0],[1,"cleats","Hex socket",81,5,[1,0,0,.262,0,1,0,.262,0,0,1,-.184],0],[1,"glass","Optical edge",82,14,[1,0,0,.26,0,1,0,.26,0,0,1,0],0],[1,"post","Dovetail foot",83,3,[1,0,0,0,0,1,0,0,0,0,1,-.713],0],[1,"post","Pedestal sleeve",84,4,[1,0,0,0,0,1,0,0,0,0,1,-.505],0],[1,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.626],0],[1,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.348],0],[1,"post","Captive screw",74,4,[1,0,0,-.1475,0,1,0,0,0,0,1,-.669],0],[1,"post","Hex socket",75,5,[1,0,0,-.1475,0,1,0,0,0,0,1,-.662],0],[1,"post","Captive screw",74,4,[1,0,0,.1475,0,1,0,0,0,0,1,-.669],0],[1,"post","Hex socket",75,5,[1,0,0,.1475,0,1,0,0,0,0,1,-.662],0],[2,"barrel","Objective | shell",85,3,[1,0,0,0,0,-0,-1,0,0,1,-0,0],0],[2,"frontRing","Lens | retaining ring",86,5,[1,0,0,0,0,-0,-1,-.187464,0,1,-0,0],0],[2,"frontRing","Lens | retaining ring",87,11,[1,0,0,0,0,-0,-1,-.12412,0,1,-0,0],0],[2,"grip","Lens | retaining ring",88,3,[1,0,0,0,0,-0,-1,-.02996,0,1,-0,0],0],[2,"grip","Lens | retaining ring",89,6,[1,0,0,0,0,-0,-1,.074044,0,1,-0,0],0],[2,"rearRing","Lens | retaining ring",90,5,[1,0,0,0,0,-0,-1,.153224,0,1,-0,0],0],[2,"rearRing","Lens | retaining ring",91,4,[1,0,0,0,0,-0,-1,.20972,0,1,-0,0],0],[2,"grip","Focus grip",92,6,[1,0,0,0,0,1,0,-.031244,0,0,1,.321669],0],[2,"grip","Focus grip",92,5,[.991445,0,.130526,.041986,0,1,0,-.031244,-.130526,0,.991445,.318917],0],[2,"grip","Focus grip",92,5,[.965926,0,.258819,.083254,0,1,0,-.031244,-.258819,0,.965926,.310708],0],[2,"grip","Focus grip",92,5,[.92388,0,.382683,.123097,0,1,0,-.031244,-.382683,0,.92388,.297183],0],[2,"grip","Focus grip",92,5,[.866025,0,.5,.160835,0,1,0,-.031244,-.5,0,.866025,.278574],0],[2,"grip","Focus grip",92,5,[.793353,0,.608761,.19582,0,1,0,-.031244,-.608761,0,.793353,.255197],0],[2,"grip","Focus grip",92,5,[.707107,0,.707107,.227454,0,1,0,-.031244,-.707107,0,.707107,.227454],0],[2,"grip","Focus grip",92,5,[.608761,0,.793353,.255197,0,1,0,-.031244,-.793353,0,.608761,.19582],0],[2,"grip","Focus grip",92,5,[.5,0,.866025,.278574,0,1,0,-.031244,-.866025,0,.5,.160835],0],[2,"grip","Focus grip",92,5,[.382683,0,.92388,.297183,0,1,0,-.031244,-.92388,0,.382683,.123097],0],[2,"grip","Focus grip",92,5,[.258819,0,.965926,.310708,0,1,0,-.031244,-.965926,0,.258819,.083254],0],[2,"grip","Focus grip",92,5,[.130526,0,.991445,.318917,0,1,0,-.031244,-.991445,0,.130526,.041986],0],[2,"grip","Focus grip",92,6,[-0,0,1,.321669,0,1,0,-.031244,-1,0,-0,0],0],[2,"grip","Focus grip",92,5,[-.130526,0,.991445,.318917,0,1,0,-.031244,-.991445,0,-.130526,-.041986],0],[2,"grip","Focus grip",92,5,[-.258819,0,.965926,.310708,0,1,0,-.031244,-.965926,0,-.258819,-.083254],0],[2,"grip","Focus grip",92,5,[-.382683,0,.92388,.297183,0,1,0,-.031244,-.92388,0,-.382683,-.123097],0],[2,"grip","Focus grip",92,5,[-.5,0,.866025,.278574,0,1,0,-.031244,-.866025,0,-.5,-.160835],0],[2,"grip","Focus grip",92,5,[-.608761,0,.793353,.255197,0,1,0,-.031244,-.793353,0,-.608761,-.19582],0],[2,"grip","Focus grip",92,5,[-.707107,0,.707107,.227454,0,1,0,-.031244,-.707107,0,-.707107,-.227454],0],[2,"grip","Focus grip",92,5,[-.793353,0,.608761,.19582,0,1,0,-.031244,-.608761,0,-.793353,-.255197],0],[2,"grip","Focus grip",92,5,[-.866025,0,.5,.160835,0,1,0,-.031244,-.5,0,-.866025,-.278574],0],[2,"grip","Focus grip",92,5,[-.92388,0,.382683,.123097,0,1,0,-.031244,-.382683,0,-.92388,-.297183],0],[2,"grip","Focus grip",92,5,[-.965926,0,.258819,.083254,0,1,0,-.031244,-.258819,0,-.965926,-.310708],0],[2,"grip","Focus grip",92,5,[-.991445,0,.130526,.041986,0,1,0,-.031244,-.130526,0,-.991445,-.318917],0],[2,"grip","Focus grip",92,6,[-1,0,-0,0,0,1,0,-.031244,0,0,-1,-.321669],0],[2,"grip","Focus grip",92,5,[-.991445,0,-.130526,-.041986,0,1,0,-.031244,.130526,0,-.991445,-.318917],0],[2,"grip","Focus grip",92,5,[-.965926,0,-.258819,-.083254,0,1,0,-.031244,.258819,0,-.965926,-.310708],0],[2,"grip","Focus grip",92,5,[-.92388,0,-.382683,-.123097,0,1,0,-.031244,.382683,0,-.92388,-.297183],0],[2,"grip","Focus grip",92,5,[-.866025,0,-.5,-.160835,0,1,0,-.031244,.5,0,-.866025,-.278574],0],[2,"grip","Focus grip",92,5,[-.793353,0,-.608761,-.19582,0,1,0,-.031244,.608761,0,-.793353,-.255197],0],[2,"grip","Focus grip",92,5,[-.707107,0,-.707107,-.227454,0,1,0,-.031244,.707107,0,-.707107,-.227454],0],[2,"grip","Focus grip",92,5,[-.608761,0,-.793353,-.255197,0,1,0,-.031244,.793353,0,-.608761,-.19582],0],[2,"grip","Focus grip",92,5,[-.5,0,-.866025,-.278574,0,1,0,-.031244,.866025,0,-.5,-.160835],0],[2,"grip","Focus grip",92,5,[-.382684,0,-.92388,-.297183,0,1,0,-.031244,.92388,0,-.382684,-.123097],0],[2,"grip","Focus grip",92,5,[-.258819,0,-.965926,-.310708,0,1,0,-.031244,.965926,0,-.258819,-.083254],0],[2,"grip","Focus grip",92,5,[-.130526,0,-.991445,-.318917,0,1,0,-.031244,.991445,0,-.130526,-.041986],0],[2,"grip","Focus grip",92,6,[0,0,-1,-.321669,0,1,0,-.031244,1,0,0,0],0],[2,"grip","Focus grip",92,5,[.130526,0,-.991445,-.318917,0,1,0,-.031244,.991445,0,.130526,.041986],0],[2,"grip","Focus grip",92,5,[.258819,0,-.965926,-.310708,0,1,0,-.031244,.965926,0,.258819,.083254],0],[2,"grip","Focus grip",92,5,[.382684,0,-.923879,-.297183,0,1,0,-.031244,.923879,0,.382684,.123097],0],[2,"grip","Focus grip",92,5,[.5,0,-.866025,-.278574,0,1,0,-.031244,.866025,0,.5,.160835],0],[2,"grip","Focus grip",92,5,[.608762,0,-.793353,-.255197,0,1,0,-.031244,.793353,0,.608762,.19582],0],[2,"grip","Focus grip",92,5,[.707107,0,-.707107,-.227454,0,1,0,-.031244,.707107,0,.707107,.227454],0],[2,"grip","Focus grip",92,5,[.793353,0,-.608761,-.19582,0,1,0,-.031244,.608761,0,.793353,.255197],0],[2,"grip","Focus grip",92,5,[.866025,0,-.5,-.160835,0,1,0,-.031244,.5,0,.866025,.278574],0],[2,"grip","Focus grip",92,5,[.92388,0,-.382683,-.123097,0,1,0,-.031244,.382683,0,.92388,.297183],0],[2,"grip","Focus grip",92,5,[.965926,0,-.258819,-.083254,0,1,0,-.031244,.258819,0,.965926,.310708],0],[2,"grip","Focus grip",92,5,[.991445,0,-.130526,-.041986,0,1,0,-.031244,.130526,0,.991445,.318917],0],[2,"objective","Coated meniscus",93,8,[1,0,0,0,0,-0,-1,-.154508,0,1,-0,0],0],[2,"frontRing","Bezel",94,3,[1,0,0,0,0,-0,-1,-.204584,0,1,-0,0],0],[2,"frontRing","Fine groove",95,6,[1,0,0,0,0,-0,-1,-.220848,0,1,-0,0],0],[2,"rearOptic","Coated meniscus",93,7,[1,0,0,0,0,-0,-1,.154508,0,1,-0,0],0],[2,"rearRing","Bezel",94,3,[1,0,0,0,0,-0,-1,.204584,0,1,-0,0],0],[2,"rearRing","Fine groove",95,6,[1,0,0,0,0,-0,-1,.220848,0,1,-0,0],0],[2,"grip","Index",96,13,[1,0,0,0,0,1,0,.122,0,0,1,.309],0],[2,"post","Dovetail foot",83,3,[1,0,0,0,0,1,0,0,0,0,1,-.713],0],[2,"post","Pedestal sleeve",97,4,[1,0,0,0,0,1,0,0,0,0,1,-.492],0],[2,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.626],0],[2,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.322],0],[2,"post","Captive screw",74,4,[1,0,0,-.1475,0,1,0,0,0,0,1,-.669],0],[2,"post","Hex socket",75,5,[1,0,0,-.1475,0,1,0,0,0,0,1,-.662],0],[2,"post","Captive screw",74,4,[1,0,0,.1475,0,1,0,0,0,0,1,-.669],0],[2,"post","Hex socket",75,5,[1,0,0,.1475,0,1,0,0,0,0,1,-.662],0],[3,"drive","Motor controller",98,3,[1,0,0,.681,0,1,0,.164,0,0,1,0],0],[3,"drive","Motor cover",99,5,[1,0,0,.733,0,1,0,.022,0,0,1,0],0],[3,"drive","Captive screw",100,4,[1,0,0,.91,0,-0,-1,-.01,0,1,-0,-.423],0],[3,"drive","Hex socket",101,5,[1,0,0,.91,0,-0,-1,-.017,0,1,-0,-.423],0],[3,"drive","Captive screw",100,4,[1,0,0,.91,0,-0,-1,-.01,0,1,-0,.423],0],[3,"drive","Hex socket",101,5,[1,0,0,.91,0,-0,-1,-.017,0,1,-0,.423],0],[3,"drive","Drive cooling",102,6,[1,0,0,.878,0,1,0,-.008,0,0,1,-.254],0],[3,"drive","Drive cooling",102,6,[1,0,0,.878,0,1,0,-.008,0,0,1,-.171],0],[3,"drive","Drive cooling",102,6,[1,0,0,.878,0,1,0,-.008,0,0,1,-.088],0],[3,"drive","Drive cooling",102,6,[1,0,0,.878,0,1,0,-.008,0,0,1,-.005],0],[3,"drive","Drive cooling",102,6,[1,0,0,.878,0,1,0,-.008,0,0,1,.078],0],[3,"drive","Drive cooling",102,6,[1,0,0,.878,0,1,0,-.008,0,0,1,.161],0],[3,"drive","Drive cooling",102,6,[1,0,0,.878,0,1,0,-.008,0,0,1,.244],0],[3,"stepper","Stepper housing",103,3,[1,0,0,0,0,-0,-1,.147,0,1,-0,0],0],[3,"post","Dovetail foot",104,3,[1,0,0,.698,0,1,0,.157,0,0,1,-.713],0],[3,"post","Pedestal sleeve",105,4,[1,0,0,.698,0,1,0,.157,0,0,1,-.5715],0],[3,"post","Locking collar",73,3,[1,0,0,.698,0,1,0,.157,0,0,1,-.626],0],[3,"post","Locking collar",73,3,[1,0,0,.698,0,1,0,.157,0,0,1,-.481],0],[3,"post","Captive screw",74,4,[1,0,0,.5115,0,1,0,.157,0,0,1,-.669],0],[3,"post","Hex socket",75,5,[1,0,0,.5115,0,1,0,.157,0,0,1,-.662],0],[3,"post","Captive screw",74,4,[1,0,0,.8845,0,1,0,.157,0,0,1,-.669],0],[3,"post","Hex socket",75,5,[1,0,0,.8845,0,1,0,.157,0,0,1,-.662],0],[3,"disk","Six-position turret",106,3,[1,0,0,0,0,1,0,0,0,0,1,0],1],[3,"filters","Interference filter",107,16,[1,0,0,-.482,0,-0,-1,0,0,1,-0,0],1],[3,"rings","Station ring",108,6,[1,0,0,-.482,0,-0,-1,-.046,0,1,-0,0],1],[3,"rings","Band trim",109,11,[1,0,0,-.482,0,-0,-1,-.079,0,1,-0,0],1],[3,"rings","Station ring",108,6,[1,0,0,-.482,0,-0,-1,.046,0,1,-0,0],1],[3,"rings","Band trim",109,11,[1,0,0,-.482,0,-0,-1,.079,0,1,-0,0],1],[3,"disk","Marking",110,0,[-0,1,-0,-.70372,-0,-0,-1,-.065,-1,-0,0,0],1],[3,"filters","Interference filter",107,17,[1,0,0,-.241,0,-0,-1,0,0,1,-0,.417424],1],[3,"rings","Station ring",108,6,[1,0,0,-.241,0,-0,-1,-.046,0,1,-0,.417424],1],[3,"rings","Band trim",109,4,[1,0,0,-.241,0,-0,-1,-.079,0,1,-0,.417424],1],[3,"rings","Station ring",108,6,[1,0,0,-.241,0,-0,-1,.046,0,1,-0,.417424],1],[3,"rings","Band trim",109,4,[1,0,0,-.241,0,-0,-1,.079,0,1,-0,.417424],1],[3,"disk","Marking",111,0,[.866025,.5,-0,-.35186,0,-0,-1,-.065,-.5,.866025,-0,.609439],1],[3,"filters","Interference filter",107,18,[1,0,0,.241,0,-0,-1,0,0,1,-0,.417424],1],[3,"rings","Station ring",108,6,[1,0,0,.241,0,-0,-1,-.046,0,1,-0,.417424],1],[3,"rings","Band trim",109,4,[1,0,0,.241,0,-0,-1,-.079,0,1,-0,.417424],1],[3,"rings","Station ring",108,6,[1,0,0,.241,0,-0,-1,.046,0,1,-0,.417424],1],[3,"rings","Band trim",109,4,[1,0,0,.241,0,-0,-1,.079,0,1,-0,.417424],1],[3,"disk","Marking",112,0,[.866025,-.5,0,.35186,0,-0,-1,-.065,.5,.866025,-0,.609439],1],[3,"filters","Interference filter",107,19,[1,0,0,.482,0,-0,-1,0,0,1,-0,0],1],[3,"rings","Station ring",108,6,[1,0,0,.482,0,-0,-1,-.046,0,1,-0,0],1],[3,"rings","Band trim",109,4,[1,0,0,.482,0,-0,-1,-.079,0,1,-0,0],1],[3,"rings","Station ring",108,6,[1,0,0,.482,0,-0,-1,.046,0,1,-0,0],1],[3,"rings","Band trim",109,4,[1,0,0,.482,0,-0,-1,.079,0,1,-0,0],1],[3,"disk","Marking",113,0,[-0,-1,0,.70372,0,-0,-1,-.065,1,-0,0,0],1],[3,"filters","Interference filter",107,20,[1,0,0,.241,0,-0,-1,0,0,1,-0,-.417424],1],[3,"rings","Station ring",108,6,[1,0,0,.241,0,-0,-1,-.046,0,1,-0,-.417424],1],[3,"rings","Band trim",109,4,[1,0,0,.241,0,-0,-1,-.079,0,1,-0,-.417424],1],[3,"rings","Station ring",108,6,[1,0,0,.241,0,-0,-1,.046,0,1,-0,-.417424],1],[3,"rings","Band trim",109,4,[1,0,0,.241,0,-0,-1,.079,0,1,-0,-.417424],1],[3,"disk","Marking",114,0,[-.866025,-.5,0,.35186,0,-0,-1,-.065,.5,-.866025,0,-.609439],1],[3,"filters","Interference filter",107,21,[1,0,0,-.241,0,-0,-1,0,0,1,-0,-.417424],1],[3,"rings","Station ring",108,6,[1,0,0,-.241,0,-0,-1,-.046,0,1,-0,-.417424],1],[3,"rings","Band trim",109,4,[1,0,0,-.241,0,-0,-1,-.079,0,1,-0,-.417424],1],[3,"rings","Station ring",108,6,[1,0,0,-.241,0,-0,-1,.046,0,1,-0,-.417424],1],[3,"rings","Band trim",109,4,[1,0,0,-.241,0,-0,-1,.079,0,1,-0,-.417424],1],[3,"disk","Marking",115,0,[-.866025,.5,-0,-.35186,-0,-0,-1,-.065,-.5,-.866025,0,-.609439],1],[3,"disk","Outer race",116,6,[1,0,0,0,0,-0,-1,0,0,1,-0,0],1],[3,"hub","Hub",117,5,[1,0,0,0,0,-0,-1,-.072,0,1,-0,0],1],[3,"hub","Hub",118,6,[1,0,0,0,0,-0,-1,-.106,0,1,-0,0],1],[3,"hub","Hub",119,3,[1,0,0,0,0,-0,-1,-.139,0,1,-0,0],1],[3,"hub","Hub",120,11,[1,0,0,0,0,-0,-1,-.166,0,1,-0,0],1],[3,"hub","Captive screw",121,4,[1,0,0,0,0,-0,-1,-.18,0,1,-0,0],1],[3,"hub","Hex socket",122,5,[1,0,0,0,0,-0,-1,-.187,0,1,-0,0],1],[3,"disk","Captive screw",123,4,[1,0,0,.309171,0,-0,-1,-.066,0,1,-0,.1785],1],[3,"disk","Hex socket",124,5,[1,0,0,.309171,0,-0,-1,-.073,0,1,-0,.1785],1],[3,"disk","Captive screw",123,4,[1,0,0,0,0,-0,-1,-.066,0,1,-0,.357],1],[3,"disk","Hex socket",124,5,[1,0,0,0,0,-0,-1,-.073,0,1,-0,.357],1],[3,"disk","Captive screw",123,4,[1,0,0,-.309171,0,-0,-1,-.066,0,1,-0,.1785],1],[3,"disk","Hex socket",124,5,[1,0,0,-.309171,0,-0,-1,-.073,0,1,-0,.1785],1],[3,"disk","Captive screw",123,4,[1,0,0,-.309171,0,-0,-1,-.066,0,1,-0,-.1785],1],[3,"disk","Hex socket",124,5,[1,0,0,-.309171,0,-0,-1,-.073,0,1,-0,-.1785],1],[3,"disk","Captive screw",123,4,[1,0,0,0,0,-0,-1,-.066,0,1,-0,-.357],1],[3,"disk","Hex socket",124,5,[1,0,0,0,0,-0,-1,-.073,0,1,-0,-.357],1],[3,"disk","Captive screw",123,4,[1,0,0,.309171,0,-0,-1,-.066,0,1,-0,-.1785],1],[3,"disk","Hex socket",124,5,[1,0,0,.309171,0,-0,-1,-.073,0,1,-0,-.1785],1],[4,"barrel","Objective | shell",125,3,[1,0,0,0,0,-0,-1,0,0,1,-0,0],0],[4,"frontRing","Lens | retaining ring",126,5,[1,0,0,0,0,-0,-1,-.169506,0,1,-0,0],0],[4,"frontRing","Lens | retaining ring",127,11,[1,0,0,0,0,-0,-1,-.11223,0,1,-0,0],0],[4,"grip","Lens | retaining ring",128,3,[1,0,0,0,0,-0,-1,-.02709,0,1,-0,0],0],[4,"grip","Lens | retaining ring",129,6,[1,0,0,0,0,-0,-1,.066951,0,1,-0,0],0],[4,"rearRing","Lens | retaining ring",130,5,[1,0,0,0,0,-0,-1,.138546,0,1,-0,0],0],[4,"rearRing","Lens | retaining ring",131,4,[1,0,0,0,0,-0,-1,.18963,0,1,-0,0],0],[4,"grip","Focus grip",92,6,[1,0,0,0,0,1,0,-.028251,0,0,1,.261291],0],[4,"grip","Focus grip",92,5,[.991445,0,.130526,.034105,0,1,0,-.028251,-.130526,0,.991445,.259056],0],[4,"grip","Focus grip",92,5,[.965926,0,.258819,.067627,0,1,0,-.028251,-.258819,0,.965926,.252388],0],[4,"grip","Focus grip",92,5,[.92388,0,.382683,.099992,0,1,0,-.028251,-.382683,0,.92388,.241401],0],[4,"grip","Focus grip",92,5,[.866025,0,.5,.130645,0,1,0,-.028251,-.5,0,.866025,.226285],0],[4,"grip","Focus grip",92,5,[.793353,0,.608761,.159064,0,1,0,-.028251,-.608761,0,.793353,.207296],0],[4,"grip","Focus grip",92,5,[.707107,0,.707107,.184761,0,1,0,-.028251,-.707107,0,.707107,.184761],0],[4,"grip","Focus grip",92,5,[.608761,0,.793353,.207296,0,1,0,-.028251,-.793353,0,.608761,.159064],0],[4,"grip","Focus grip",92,5,[.5,0,.866025,.226285,0,1,0,-.028251,-.866025,0,.5,.130646],0],[4,"grip","Focus grip",92,5,[.382683,0,.92388,.241401,0,1,0,-.028251,-.92388,0,.382683,.099992],0],[4,"grip","Focus grip",92,5,[.258819,0,.965926,.252388,0,1,0,-.028251,-.965926,0,.258819,.067627],0],[4,"grip","Focus grip",92,5,[.130526,0,.991445,.259056,0,1,0,-.028251,-.991445,0,.130526,.034105],0],[4,"grip","Focus grip",92,6,[-0,0,1,.261291,0,1,0,-.028251,-1,0,-0,0],0],[4,"grip","Focus grip",92,5,[-.130526,0,.991445,.259056,0,1,0,-.028251,-.991445,0,-.130526,-.034105],0],[4,"grip","Focus grip",92,5,[-.258819,0,.965926,.252388,0,1,0,-.028251,-.965926,0,-.258819,-.067627],0],[4,"grip","Focus grip",92,5,[-.382683,0,.92388,.241401,0,1,0,-.028251,-.92388,0,-.382683,-.099992],0],[4,"grip","Focus grip",92,5,[-.5,0,.866025,.226285,0,1,0,-.028251,-.866025,0,-.5,-.130646],0],[4,"grip","Focus grip",92,5,[-.608761,0,.793353,.207296,0,1,0,-.028251,-.793353,0,-.608761,-.159064],0],[4,"grip","Focus grip",92,5,[-.707107,0,.707107,.184761,0,1,0,-.028251,-.707107,0,-.707107,-.184761],0],[4,"grip","Focus grip",92,5,[-.793353,0,.608761,.159064,0,1,0,-.028251,-.608761,0,-.793353,-.207296],0],[4,"grip","Focus grip",92,5,[-.866025,0,.5,.130645,0,1,0,-.028251,-.5,0,-.866025,-.226285],0],[4,"grip","Focus grip",92,5,[-.92388,0,.382683,.099992,0,1,0,-.028251,-.382683,0,-.92388,-.241401],0],[4,"grip","Focus grip",92,5,[-.965926,0,.258819,.067627,0,1,0,-.028251,-.258819,0,-.965926,-.252388],0],[4,"grip","Focus grip",92,5,[-.991445,0,.130526,.034105,0,1,0,-.028251,-.130526,0,-.991445,-.259056],0],[4,"grip","Focus grip",92,6,[-1,0,-0,0,0,1,0,-.028251,0,0,-1,-.261291],0],[4,"grip","Focus grip",92,5,[-.991445,0,-.130526,-.034105,0,1,0,-.028251,.130526,0,-.991445,-.259056],0],[4,"grip","Focus grip",92,5,[-.965926,0,-.258819,-.067627,0,1,0,-.028251,.258819,0,-.965926,-.252388],0],[4,"grip","Focus grip",92,5,[-.92388,0,-.382683,-.099992,0,1,0,-.028251,.382683,0,-.92388,-.241401],0],[4,"grip","Focus grip",92,5,[-.866025,0,-.5,-.130645,0,1,0,-.028251,.5,0,-.866025,-.226285],0],[4,"grip","Focus grip",92,5,[-.793353,0,-.608761,-.159064,0,1,0,-.028251,.608761,0,-.793353,-.207296],0],[4,"grip","Focus grip",92,5,[-.707107,0,-.707107,-.184761,0,1,0,-.028251,.707107,0,-.707107,-.184761],0],[4,"grip","Focus grip",92,5,[-.608761,0,-.793353,-.207296,0,1,0,-.028251,.793353,0,-.608761,-.159064],0],[4,"grip","Focus grip",92,5,[-.5,0,-.866025,-.226285,0,1,0,-.028251,.866025,0,-.5,-.130646],0],[4,"grip","Focus grip",92,5,[-.382684,0,-.92388,-.241401,0,1,0,-.028251,.92388,0,-.382684,-.099992],0],[4,"grip","Focus grip",92,5,[-.258819,0,-.965926,-.252388,0,1,0,-.028251,.965926,0,-.258819,-.067627],0],[4,"grip","Focus grip",92,5,[-.130526,0,-.991445,-.259056,0,1,0,-.028251,.991445,0,-.130526,-.034105],0],[4,"grip","Focus grip",92,6,[0,0,-1,-.261291,0,1,0,-.028251,1,0,0,0],0],[4,"grip","Focus grip",92,5,[.130526,0,-.991445,-.259056,0,1,0,-.028251,.991445,0,.130526,.034105],0],[4,"grip","Focus grip",92,5,[.258819,0,-.965926,-.252388,0,1,0,-.028251,.965926,0,.258819,.067627],0],[4,"grip","Focus grip",92,5,[.382684,0,-.923879,-.241401,0,1,0,-.028251,.923879,0,.382684,.099992],0],[4,"grip","Focus grip",92,5,[.5,0,-.866025,-.226285,0,1,0,-.028251,.866025,0,.5,.130646],0],[4,"grip","Focus grip",92,5,[.608762,0,-.793353,-.207296,0,1,0,-.028251,.793353,0,.608762,.159064],0],[4,"grip","Focus grip",92,5,[.707107,0,-.707107,-.184761,0,1,0,-.028251,.707107,0,.707107,.184761],0],[4,"grip","Focus grip",92,5,[.793353,0,-.608761,-.159064,0,1,0,-.028251,.608761,0,.793353,.207296],0],[4,"grip","Focus grip",92,5,[.866025,0,-.5,-.130645,0,1,0,-.028251,.5,0,.866025,.226285],0],[4,"grip","Focus grip",92,5,[.92388,0,-.382683,-.099992,0,1,0,-.028251,.382683,0,.92388,.241401],0],[4,"grip","Focus grip",92,5,[.965926,0,-.258819,-.067627,0,1,0,-.028251,.258819,0,.965926,.252388],0],[4,"grip","Focus grip",92,5,[.991445,0,-.130526,-.034105,0,1,0,-.028251,.130526,0,.991445,.259056],0],[4,"objective","Coated meniscus",132,8,[1,0,0,0,0,-0,-1,-.139707,0,1,-0,0],0],[4,"frontRing","Bezel",133,3,[1,0,0,0,0,-0,-1,-.184986,0,1,-0,0],0],[4,"frontRing","Fine groove",134,6,[1,0,0,0,0,-0,-1,-.199692,0,1,-0,0],0],[4,"rearOptic","Coated meniscus",132,7,[1,0,0,0,0,-0,-1,.139707,0,1,-0,0],0],[4,"rearRing","Bezel",133,3,[1,0,0,0,0,-0,-1,.184986,0,1,-0,0],0],[4,"rearRing","Fine groove",134,6,[1,0,0,0,0,-0,-1,.199692,0,1,-0,0],0],[4,"grip","Index",96,13,[1,0,0,0,0,1,0,.122,0,0,1,.251],0],[4,"post","Dovetail foot",83,3,[1,0,0,0,0,1,0,0,0,0,1,-.713],0],[4,"post","Pedestal sleeve",135,4,[1,0,0,0,0,1,0,0,0,0,1,-.463],0],[4,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.626],0],[4,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.264],0],[4,"post","Captive screw",74,4,[1,0,0,-.1475,0,1,0,0,0,0,1,-.669],0],[4,"post","Hex socket",75,5,[1,0,0,-.1475,0,1,0,0,0,0,1,-.662],0],[4,"post","Captive screw",74,4,[1,0,0,.1475,0,1,0,0,0,0,1,-.669],0],[4,"post","Hex socket",75,5,[1,0,0,.1475,0,1,0,0,0,0,1,-.662],0],[5,"chassis","Sensor | enclosure",136,0,[1,0,0,0,0,1,0,0,0,0,1,0],0],[5,"cold","Sensor | cold plate",137,3,[1,0,0,0,0,1,0,-.371,0,0,1,0],0],[5,"back","Sensor | back",138,6,[1,0,0,0,0,1,0,.374,0,0,1,0],0],[5,"cold","Captive screw",139,4,[1,0,0,-.407,0,-0,-1,-.423,0,1,-0,-.394],0],[5,"cold","Hex socket",140,5,[1,0,0,-.407,0,-0,-1,-.43,0,1,-0,-.394],0],[5,"cold","Captive screw",139,4,[1,0,0,-.407,0,-0,-1,-.423,0,1,-0,.394],0],[5,"cold","Hex socket",140,5,[1,0,0,-.407,0,-0,-1,-.43,0,1,-0,.394],0],[5,"chassis","Body | trim",141,1,[1,0,0,-.536,0,1,0,.049,0,0,1,0],0],[5,"chassis","Cooling",142,3,[1,0,0,-.547,0,1,0,-.132,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,-.547,0,1,0,-.079,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,-.547,0,1,0,-.026,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,-.547,0,1,0,.027,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,-.547,0,1,0,.08,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,-.547,0,1,0,.133,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,-.547,0,1,0,.186,0,0,1,.148],0],[5,"chassis","Marking",143,2,[-0,-0,-1,-.558,-1,0,0,.032,0,1,-0,-.198],0],[5,"cold","Captive screw",139,4,[1,0,0,.407,0,-0,-1,-.423,0,1,-0,-.394],0],[5,"cold","Hex socket",140,5,[1,0,0,.407,0,-0,-1,-.43,0,1,-0,-.394],0],[5,"cold","Captive screw",139,4,[1,0,0,.407,0,-0,-1,-.423,0,1,-0,.394],0],[5,"cold","Hex socket",140,5,[1,0,0,.407,0,-0,-1,-.43,0,1,-0,.394],0],[5,"chassis","Body | trim",141,1,[1,0,0,.536,0,1,0,.049,0,0,1,0],0],[5,"chassis","Cooling",142,3,[1,0,0,.547,0,1,0,-.132,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,.547,0,1,0,-.079,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,.547,0,1,0,-.026,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,.547,0,1,0,.027,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,.547,0,1,0,.08,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,.547,0,1,0,.133,0,0,1,.148],0],[5,"chassis","Cooling",142,3,[1,0,0,.547,0,1,0,.186,0,0,1,.148],0],[5,"chassis","Marking",143,2,[-0,0,1,.558,1,0,0,.032,0,1,-0,-.198],0],[5,"mount","Camera | lens mount",144,5,[1,0,0,0,0,-0,-1,-.436,0,1,-0,0],0],[5,"mount","Camera | lens mount",145,4,[1,0,0,0,0,-0,-1,-.494,0,1,-0,0],0],[5,"mount","Camera | lens mount",146,3,[1,0,0,0,0,-0,-1,-.528,0,1,-0,0],0],[5,"mount","Camera | lens mount",147,11,[1,0,0,0,0,-0,-1,-.552,0,1,-0,0],0],[5,"sensor","Detector glass",148,7,[1,0,0,0,0,-0,-1,-.443,0,1,-0,0],0],[5,"post","Dovetail foot",149,3,[1,0,0,0,0,1,0,0,0,0,1,-.713],0],[5,"post","Pedestal sleeve",150,4,[1,0,0,0,0,1,0,0,0,0,1,-.6035],0],[5,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.626],0],[5,"post","Locking collar",73,3,[1,0,0,0,0,1,0,0,0,0,1,-.545],0],[5,"post","Captive screw",74,4,[1,0,0,-.23,0,1,0,0,0,0,1,-.669],0],[5,"post","Hex socket",75,5,[1,0,0,-.23,0,1,0,0,0,0,1,-.662],0],[5,"post","Captive screw",74,4,[1,0,0,.23,0,1,0,0,0,0,1,-.669],0],[5,"post","Hex socket",75,5,[1,0,0,.23,0,1,0,0,0,0,1,-.662],0],[12,"slide","Specimen slide",151,14,[1,0,0,0,0,-0,-1,0,0,1,-0,0],0],[12,"frame","Slide | frame",152,4,[1,0,0,0,0,-0,-1,0,0,1,-0,0],0],[12,"field","Slide | sample field",153,1,[1,0,0,0,0,-0,-1,.032,0,1,-0,0],0],[12,"field","Fiducial",154,0,[1,0,0,0,0,1,0,.036,0,0,1,.315],0],[12,"field","Fiducial",154,0,[-0,0,1,.315,0,1,0,.036,-1,0,-0,0],0],[12,"field","Fiducial",154,0,[-1,0,-0,0,0,1,0,.036,0,0,-1,-.315],0],[12,"field","Fiducial",154,0,[0,0,-1,-.315,0,1,0,.036,1,0,0,-0],0]],materials:[[.77582,.83077,.9131,.28,.245,1,0],[.47353,.56471,.70838,.39,.28,1,0],[.01033,.05613,.25818,.45,.24,1,0],[.02029,.0331,.05951,.72,.28,1,0],[.43966,.521,.6105,.86,.19,1,0],[.00518,.00857,.01681,.16,.37,1,0],[.23074,.29614,.39157,.83,.255,1,0],[.00274,.14413,.36131,.65,.13,1,.2],[.03434,.04092,.21953,.64,.12,1,.08],[.03955,.86316,1,.2,.19,1,2.2],[.46778,.48515,.50888,.64,.285,1,0],[.66539,.32778,.08022,.83,.22,1,0],[1,.02217,.06125,.38,.12,1,3.2],[1,.14126,.05951,.4,.25,1,.63],[.09084,.72306,.89627,.29,.115,.29,.17],[.01444,.30499,.55834,.51,.16,.56,.29],[.05448,.14703,.59062,.64,.13,1,.23],[.00651,.19807,.28315,.64,.13,1,.23],[.06663,.13287,.39157,.64,.13,1,.23],[.16203,.11193,.4452,.64,.13,1,.23],[.46778,.09759,.22323,.64,.13,1,.23],[.521,.18782,.03689,.64,.13,1,.23]],binary:null};var Se=(i,e,t=0,n=0,s=0)=>({label:i,desc:e,offset:[t,n,s]}),tn=(i,e,t,n,s)=>({label:i,en:e,desc:t,view:n,items:s}),Fs=(i=0,e=0,t=-.37)=>Se("\u652F\u6491\u5EA7","\u5E95\u811A\u628A\u7EC4\u4EF6\u56FA\u5B9A\u5728\u5149\u5B66\u5E73\u53F0\u4E0A\u3002\u7ACB\u67F1\u6258\u4F4F\u4E0A\u65B9\u7684\u90E8\u4EF6\uFF0C\u9501\u7D27\u73AF\u7528\u6765\u4FDD\u6301\u5B89\u88C5\u9AD8\u5EA6\u3002",i,e,t);function g0(i=!1){return{frontRing:Se("\u524D\u538B\u5708","\u4ECE\u955C\u7B52\u524D\u7AEF\u538B\u4F4F\u955C\u7247\u8FB9\u7F18\uFF0C\u7ED9\u4E2D\u592E\u7684\u5149\u675F\u7559\u51FA\u901A\u9053\u3002\u91D1\u8272\u7EC6\u73AF\u6807\u793A\u524D\u7AEF\u3002",0,-.94),objective:Se("\u524D\u7EC4\u955C\u7247",i?"\u63A5\u6536\u8F6E\u76D8\u6240\u9009\u901A\u9053\u7684\u5149\u3002\u955C\u7247\u66F2\u9762\u6539\u53D8\u5149\u675F\u65B9\u5411\uFF0C\u9540\u819C\u5E2E\u52A9\u51CF\u5C11\u8868\u9762\u53CD\u5C04\u3002":"\u9760\u8FD1\u524D\u7A97\u7684\u66F2\u9762\u955C\u7247\u3002\u7167\u660E\u5149\u7531\u8FD9\u4E00\u4FA7\u5C04\u5411\u6837\u54C1\uFF0C\u8FD4\u56DE\u7684\u5149\u4E5F\u4ECE\u8FD9\u91CC\u8FDB\u5165\u955C\u5934\u3002",0,-.55),barrel:Se("\u955C\u7B52","\u4E2D\u7A7A\u7B52\u8EAB\u4E3A\u955C\u7247\u63D0\u4F9B\u540C\u8F74\u7684\u5B89\u88C5\u57FA\u51C6\uFF0C\u4E5F\u80FD\u906E\u6321\u90E8\u5206\u4ECE\u4FA7\u9762\u5C04\u5165\u7684\u6742\u6563\u5149\u3002"),grip:Se("\u8C03\u8282\u73AF","\u5E26\u6709\u9632\u6ED1\u7EB9\u7684\u5916\u73AF\u4FBF\u4E8E\u63E1\u6301\u3002\u5BF9\u9F50\u523B\u7EBF\u53EF\u4EE5\u8FA8\u8BA4\u8C03\u8282\u73AF\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002",0,0,.86),rearOptic:Se("\u540E\u7EC4\u955C\u7247",i?"\u5C06\u7ECF\u8FC7\u524D\u7EC4\u7684\u5149\u9001\u5411\u76F8\u673A\u5165\u53E3\uFF0C\u4E0E\u524D\u7EC4\u4E00\u8D77\u8C03\u6574\u5149\u675F\u7684\u4F1A\u805A\u72B6\u6001\u3002":"\u9760\u8FD1\u5206\u5149\u955C\u7684\u4E00\u7247\u900F\u955C\uFF0C\u4E0E\u524D\u7EC4\u955C\u7247\u914D\u5408\uFF0C\u6539\u53D8\u7167\u660E\u5149\u548C\u56DE\u4F20\u5149\u7684\u4F1A\u805A\u72B6\u6001\u3002",0,.55),rearRing:Se("\u540E\u538B\u5708","\u4ECE\u955C\u7B52\u540E\u4FA7\u56FA\u5B9A\u955C\u7247\uFF0C\u4F7F\u5B83\u6CBF\u5149\u8F74\u4FDD\u6301\u5728\u8BBE\u8BA1\u4F4D\u7F6E\u3002",0,.94),post:Fs()}}function m0(i){let e=i>0?"\u53F3":"\u5DE6";return tn(e+"\u4FA7\u673A\u58F3",i>0?"Right housing":"Left housing","\u4FA7\u58F3\u7531\u4E0A\u4E0B\u4E24\u5757\u9762\u677F\u6CBF\u659C\u7EBF\u62FC\u5408\u3002\u524D\u7AEF\u5411\u5185\u6298\u56DE\uFF0C\u4E0E\u53E6\u4E00\u4FA7\u673A\u58F3\u4E00\u8D77\u56F4\u51FA\u4E2D\u592E\u7684\u6210\u50CF\u7A97\u53E3\u3002",[i*53,20],{upper:Se("\u4E0A\u4FA7\u677F","\u8854\u63A5\u9876\u76D6\u4E0E\u524D\u4FA7\u9762\u677F\uFF0C\u6CBF\u659C\u8FB9\u4E0E\u4E0B\u4FA7\u677F\u914D\u5408\u3002",0,0,.95),seam:Se("\u659C\u5411\u9970\u6761","\u6CBF\u4E24\u5757\u4FA7\u677F\u7684\u62FC\u7F1D\u5E03\u7F6E\uFF0C\u84DD\u8272\u7A84\u6761\u6807\u51FA\u4E0A\u4E0B\u677F\u7684\u5206\u754C\u3002",0,0,.13),lower:Se("\u4E0B\u4FA7\u677F","\u4E0B\u7F18\u8FDE\u63A5\u5E95\u5EA7\uFF0C\u540E\u90E8\u7559\u6709\u4E00\u6392\u901A\u98CE\u69FD\u3002",0,0,-.68),exhaust:Se("\u901A\u98CE\u69FD","\u4E00\u7EC4\u5E76\u6392\u7684\u957F\u5B54\uFF0C\u8868\u793A\u673A\u58F3\u5185\u5916\u4EA4\u6362\u7A7A\u6C14\u7684\u4F4D\u7F6E\u3002",i*.82,.35,-.86),cheek:Se("\u524D\u4FA7\u9762\u677F","\u5728\u673A\u8EAB\u6B63\u9762\u5305\u4F4F\u4FA7\u58F3\u8FB9\u7F18\uFF0C\u5185\u4FA7\u7684\u84DD\u8272\u8FB9\u6761\u9760\u8FD1\u524D\u7A97\u3002",0,-1.18),handle:Se("\u628A\u624B","\u5F2F\u6298\u6746\u4E24\u7AEF\u901A\u8FC7\u652F\u5EA7\u8FDE\u63A5\u9762\u677F\uFF0C\u5728\u628A\u624B\u4E0E\u9762\u677F\u4E4B\u95F4\u7559\u51FA\u63E1\u6301\u7A7A\u95F4\u3002",0,-2.14)})}var Yt=[tn("\u6FC0\u5149\u5668","Laser source","\u63D0\u4F9B\u7167\u660E\u5149\u3002\u5149\u675F\u4ECE\u7EA2\u8272\u51FA\u5149\u53E3\u5C04\u51FA\uFF0C\u6CBF\u6A2A\u5411\u5149\u8F74\u5230\u8FBE\u5206\u5149\u955C\uFF0C\u518D\u8F6C\u5411\u524D\u65B9\u7684\u805A\u5149\u955C\u5934\u3002",[33,23],{outlet:Se("\u51FA\u5149\u53E3","\u591A\u5C42\u540C\u5FC3\u5957\u73AF\u56F4\u4F4F\u4E2D\u592E\u7684\u51FA\u5149\u5B54\u3002\u7EA2\u8272\u7AEF\u9762\u6807\u51FA\u7167\u660E\u5149\u7684\u8D77\u70B9\u3002",.86),face:Se("\u524D\u7AEF\u677F","\u5C06\u51FA\u5149\u53E3\u56FA\u5B9A\u5728\u5149\u6E90\u524D\u7AEF\u3002\u56DB\u89D2\u87BA\u9489\u628A\u7AEF\u677F\u4E0E\u673A\u8EAB\u8FDE\u63A5\u3002",.39),body:Se("\u6563\u70ED\u4E3B\u4F53","\u5305\u8986\u5149\u6E90\uFF0C\u628A\u5185\u90E8\u4EA7\u751F\u7684\u70ED\u91CF\u4F20\u5411\u9876\u90E8\u7684\u6563\u70ED\u7247\u3002\u4FA7\u9762\u7684\u6307\u793A\u706F\u7528\u4E8E\u663E\u793A\u5DE5\u4F5C\u72B6\u6001\u3002"),fins:Se("\u6563\u70ED\u7247","\u591A\u7247\u8584\u677F\u5E76\u6392\u5E03\u7F6E\uFF0C\u589E\u52A0\u4E0E\u7A7A\u6C14\u63A5\u89E6\u7684\u9762\u79EF\uFF0C\u7247\u95F4\u7A7A\u9699\u4FBF\u4E8E\u7A7A\u6C14\u6D41\u52A8\u3002",0,0,.46),driver:Se("\u540E\u7AEF\u76D6","\u5C01\u95ED\u5149\u6E90\u7684\u540E\u7AEF\uFF0C\u4FDD\u62A4\u5185\u90E8\u7684\u9A71\u52A8\u533A\u57DF\u3002\u56FE\u4E2D\u4EC5\u5C55\u793A\u76D6\u677F\u3002",-.47),post:Fs()}),tn("\u5206\u5149\u955C","Beam splitter","\u7ACB\u65B9\u4F53\u5185\u7684\u659C\u9762\u6539\u53D8\u90E8\u5206\u5149\u7684\u4F20\u64AD\u65B9\u5411\u3002\u5728\u8FD9\u4E2A\u793A\u610F\u5149\u8DEF\u4E2D\uFF0C\u7167\u660E\u5149\u8F6C\u5411\u6837\u54C1\uFF0C\u56DE\u4F20\u5149\u7A7F\u8FC7\u5206\u5149\u955C\u5230\u8FBE\u6EE4\u6CE2\u7247\u8F6E\u76D8\u3002",[33,20],{glass:Se("\u5206\u5149\u68F1\u955C","\u900F\u660E\u7684\u7ACB\u65B9\u4F53\u4E3A\u5149\u7EBF\u63D0\u4F9B\u5165\u5C04\u548C\u51FA\u5C04\u8868\u9762\u3002\u8FB9\u7F18\u7EBF\u6807\u51FA\u73BB\u7483\u7684\u5916\u8F6E\u5ED3\u3002",0,0,.38),film:Se("\u5206\u5149\u819C\u9762","\u6CBF\u5BF9\u89D2\u9762\u8BBE\u7F6E\u7684\u8584\u819C\u4F7F\u4E00\u90E8\u5206\u5149\u53CD\u5C04\u3001\u53E6\u4E00\u90E8\u5206\u5149\u900F\u8FC7\u3002\u8FD9\u91CC\u5C06\u819C\u9762\u5355\u72EC\u79FB\u51FA\uFF0C\u65B9\u4FBF\u89C2\u5BDF\u89D2\u5EA6\u3002",.79,.18,.35),cleats:Se("\u5B9A\u4F4D\u89D2\u5757","\u56DB\u89D2\u7684\u9650\u4F4D\u5757\u56F4\u4F4F\u68F1\u955C\u5E95\u9762\uFF0C\u914D\u5408\u87BA\u9489\u9650\u5236\u6A2A\u5411\u79FB\u52A8\u3002",0,0,-.02),bed:Se("\u68F1\u955C\u6258\u677F","\u7ED9\u68F1\u955C\u63D0\u4F9B\u5E73\u6574\u7684\u652F\u627F\u9762\uFF0C\u518D\u5C06\u8F7D\u8377\u4F20\u5230\u4E0B\u65B9\u7684\u652F\u6491\u5EA7\u3002",0,0,-.32),post:Fs(0,0,-.65)}),tn("\u805A\u5149\u955C\u5934","Focusing lens","\u4F4D\u4E8E\u5206\u5149\u955C\u548C\u524D\u7A97\u4E4B\u95F4\u3002\u955C\u7247\u7EC4\u628A\u7167\u660E\u5149\u4F1A\u805A\u5230\u6837\u54C1\u9644\u8FD1\uFF0C\u4E5F\u6536\u96C6\u4ECE\u6837\u54C1\u8FD4\u56DE\u7684\u5149\u3002",[61,17],g0()),tn("\u6EE4\u6CE2\u7247\u8F6E\u76D8","Filter wheel","\u516D\u4E2A\u5B54\u4F4D\u5404\u88C5\u4E00\u7247\u6EE4\u5149\u7247\u3002\u8F6E\u76D8\u6BCF\u6B21\u8F6C\u8FC7\u4E00\u4E2A\u5B54\u4F4D\uFF0C\u5C31\u6709\u53E6\u4E00\u7247\u6EE4\u5149\u7247\u8FDB\u5165\u56DE\u4F20\u5149\u8DEF\u3002\u989C\u8272\u4EC5\u7528\u4E8E\u533A\u5206\u901A\u9053\u3002",[54,16],{hub:Se("\u4E2D\u5FC3\u8F6E\u6BC2","\u8FDE\u63A5\u8F6E\u76D8\u4E0E\u8F6C\u8F74\uFF0C\u628A\u9A71\u52A8\u7AEF\u7684\u8F6C\u52A8\u4F20\u9012\u7ED9\u76D8\u4F53\u3002\u4E2D\u5FC3\u87BA\u9489\u7528\u4E8E\u7D27\u56FA\u3002",0,-3.11),rings:Se("\u6EE4\u7247\u538B\u73AF","\u6BCF\u4E2A\u5B54\u4F4D\u7684\u4E24\u4FA7\u5404\u6709\u4E00\u53EA\u538B\u73AF\uFF0C\u4ECE\u8FB9\u7F18\u5939\u6301\u6EE4\u5149\u7247\u3002",0,-2.32),filters:Se("\u6EE4\u5149\u7247\u7EC4","\u516D\u7247\u6EE4\u5149\u7247\u5404\u81EA\u9009\u62E9\u4E00\u6BB5\u6CE2\u957F\u3002\u8F6C\u5230\u5149\u8F74\u4E0A\u7684\u90A3\u4E00\u7247\u51B3\u5B9A\u5F53\u524D\u901A\u8FC7\u7684\u5149\u8C31\u8303\u56F4\u3002",0,-1.17),disk:Se("\u516D\u5B54\u8F6E\u76D8","\u516D\u4E2A\u5B54\u4F4D\u5747\u5300\u5206\u5E03\uFF0C\u76F8\u90BB\u5B54\u4F4D\u7684\u5706\u5FC3\u89D2\u4E3A 60\xB0\u3002\u76D8\u7F18\u7684\u6570\u5B57\u5E2E\u52A9\u8FA8\u8BC6\u5F53\u524D\u4F4D\u7F6E\u3002"),stepper:Se("\u9A71\u52A8\u8F74\u5EA7","\u4F4D\u4E8E\u8F6E\u76D8\u4E2D\u5FC3\u540E\u65B9\uFF0C\u4E3A\u65CB\u8F6C\u8F74\u63D0\u4F9B\u652F\u627F\u3002\u793A\u610F\u6A21\u578B\u53EA\u663E\u793A\u9A71\u52A8\u5668\u5916\u58F3\u3002",0,.94),drive:Se("\u63A7\u5236\u76D2","\u4F4D\u4E8E\u8F6E\u76D8\u4FA7\u8FB9\uFF0C\u7528\u4E8E\u63A7\u5236\u8F6C\u52A8\u4E0E\u505C\u9760\u3002\u5916\u4FA7\u53EF\u89C1\u4FDD\u62A4\u76D6\u53CA\u6563\u70ED\u7ED3\u6784\u3002",.47,.93),post:Fs(.47,.93,-.4)}),tn("\u6EE4\u6CE2\u955C\u5934","Filter lens","\u4F4D\u4E8E\u8F6E\u76D8\u548C\u7EA2\u5916\u76F8\u673A\u4E4B\u95F4\u3002\u8F6E\u76D8\u9009\u51FA\u6CE2\u6BB5\u540E\uFF0C\u8FD9\u7EC4\u955C\u7247\u5C06\u900F\u8FC7\u7684\u5149\u5F15\u5411\u76F8\u673A\u5165\u53E3\u3002",[61,17],g0(!0)),tn("\u7EA2\u5916\u76F8\u673A","Infrared camera","\u4F4D\u4E8E\u56DE\u4F20\u5149\u8DEF\u672B\u7AEF\u3002\u76F8\u673A\u63A5\u6536\u7ECF\u8FC7\u7B5B\u9009\u7684\u5149\uFF0C\u7531\u5185\u90E8\u63A2\u6D4B\u5668\u5C06\u5149\u4FE1\u53F7\u8F6C\u6362\u4E3A\u7535\u4FE1\u53F7\uFF0C\u5F62\u6210\u56FE\u50CF\u3002",[54,20],{mount:Se("\u955C\u5934\u63A5\u53E3","\u540C\u5FC3\u5957\u73AF\u56F4\u6210\u76F8\u673A\u7684\u5165\u5149\u53E3\uFF0C\u7528\u4E8E\u5B9A\u4F4D\u524D\u65B9\u7684\u5149\u5B66\u7EC4\u4EF6\u3002",0,-1.39),sensor:Se("\u63A2\u6D4B\u7A97","\u8986\u76D6\u5728\u63A2\u6D4B\u533A\u57DF\u524D\u65B9\u7684\u5149\u5B66\u7A97\u53E3\u3002\u8FD9\u91CC\u5C55\u793A\u7684\u662F\u7A97\u53E3\uFF0C\u63A2\u6D4B\u82AF\u7247\u4F4D\u4E8E\u673A\u8EAB\u5185\u90E8\u3002",0,-.86),cold:Se("\u524D\u5B89\u88C5\u677F","\u4E3A\u5165\u5149\u63A5\u53E3\u63D0\u4F9B\u5B89\u88C5\u57FA\u51C6\uFF0C\u5E76\u5C06\u955C\u5934\u4E00\u4FA7\u4E0E\u76F8\u673A\u4E3B\u4F53\u8FDE\u63A5\u8D77\u6765\u3002",0,-.43),chassis:Se("\u76F8\u673A\u673A\u8EAB","\u5BB9\u7EB3\u63A2\u6D4B\u5668\u548C\u8BFB\u51FA\u7535\u8DEF\u3002\u4E24\u4FA7\u5E26\u6709\u901A\u98CE\u7ED3\u6784\uFF0C\u5916\u90E8\u6807\u6709 IR \u5B57\u6837\u3002"),back:Se("\u540E\u76D6\u677F","\u5C01\u95ED\u76F8\u673A\u5C3E\u90E8\uFF0C\u4FDD\u62A4\u673A\u8EAB\u5185\u90E8\u7684\u7535\u5B50\u90E8\u4EF6\u3002",0,.62),post:Fs(0,0,-.42)}),tn("\u9876\u90E8\u76D6\u677F","Top cover","\u4E24\u5757\u5FAE\u503E\u7684\u76D6\u677F\u5728\u4E2D\u90E8\u5408\u62E2\uFF0C\u4FDD\u62A4\u5185\u90E8\u5149\u5B66\u7CFB\u7EDF\u3002\u9876\u90E8\u53E6\u6709\u4E00\u652F\u5E26\u8FDE\u63A5\u7EBF\u7684\u63A2\u5934\u3002",[43,25],{probe:Se("\u5916\u7F6E\u63A2\u5934","\u5706\u67F1\u5F62\u63A2\u5934\u653E\u7F6E\u5728\u4E24\u53EA\u56FA\u5B9A\u5EA7\u4E4B\u95F4\uFF0C\u63E1\u6301\u6BB5\u5E26\u6709\u9632\u6ED1\u7EB9\u3002\u539F\u56FE\u6CA1\u6709\u6807\u660E\u63A2\u5934\u7684\u5177\u4F53\u7528\u9014\u3002",-.62,0,1.96),tether:Se("\u63A2\u5934\u8FDE\u7EBF","\u4ECE\u63A2\u5934\u5C3E\u7AEF\u5F2F\u5411\u76D6\u677F\u4E0A\u7684\u63A5\u53E3\u5EA7\uFF0C\u4E3A\u5916\u7F6E\u63A2\u5934\u7559\u51FA\u6D3B\u52A8\u4F59\u91CF\u3002",.52,.65,1.62),spine:Se("\u4E2D\u810A\u6761","\u4F4D\u4E8E\u4E24\u7247\u659C\u76D6\u677F\u76F8\u4EA4\u7684\u4F4D\u7F6E\uFF0C\u6CBF\u673A\u8EAB\u524D\u540E\u65B9\u5411\u5EF6\u4F38\u3002",0,0,1.05),roof:Se("\u53CC\u659C\u76D6\u677F","\u5DE6\u53F3\u9762\u677F\u6CBF\u4E2D\u7EBF\u62FC\u5408\uFF0C\u56DB\u89D2\u7684\u7D27\u56FA\u4EF6\u5C06\u9762\u677F\u56FA\u5B9A\u5728\u673A\u8EAB\u4E0A\u3002",0,0,.2),support:Se("\u5185\u652F\u6491\u67B6","\u5185\u4FA7\u7684\u652F\u6761\u4E0E\u524D\u540E\u7AEF\u677F\u5171\u540C\u652F\u6491\u76D6\u677F\u8FB9\u7F18\u3002",0,0,-1.12)}),tn("\u4EEA\u5668\u5E95\u5EA7","Optical base","\u5E95\u5EA7\u627F\u6258\u6574\u4E2A\u88C5\u7F6E\u3002\u5185\u90E8\u5E73\u53F0\u548C\u4E24\u6839\u5E73\u884C\u5BFC\u8F68\u4E3A\u5149\u5B66\u7EC4\u4EF6\u63D0\u4F9B\u5171\u540C\u7684\u5B89\u88C5\u57FA\u51C6\u3002",[39,23],{rails:Se("\u5149\u5B66\u5BFC\u8F68","\u4E24\u6839\u5E26\u69FD\u5BFC\u8F68\u6CBF\u673A\u8EAB\u7EB5\u5411\u6392\u5217\uFF0C\u63D0\u4F9B\u8C03\u6574\u5B89\u88C5\u4F4D\u7F6E\u7684\u57FA\u51C6\u3002",0,0,1.1),board:Se("\u5149\u5B66\u5E73\u53F0","\u6DF1\u8272\u5E73\u677F\u63D0\u4F9B\u7EDF\u4E00\u7684\u5B89\u88C5\u9762\uFF0C\u5916\u56F4\u87BA\u9489\u628A\u5E73\u53F0\u56FA\u5B9A\u5728\u5E95\u58F3\u4E0A\u3002",0,0,.28),plinth:Se("\u540E\u652F\u627F\u5757","\u5728\u5E95\u5EA7\u540E\u4FA7\u5F62\u6210\u53F0\u9636\uFF0C\u627F\u63A5\u80CC\u677F\u7684\u4E0B\u7F18\u3002",0,.93,.4),base:Se("\u5E95\u58F3","\u6258\u8D77\u5185\u90E8\u5E73\u53F0\uFF0C\u5E76\u4E0E\u4E24\u4FA7\u673A\u58F3\u76F8\u63A5\u3002",0,0,-.55),feet:Se("\u51CF\u632F\u811A\u57AB","\u56DB\u4E2A\u811A\u57AB\u5C06\u5E95\u58F3\u4E0E\u53F0\u9762\u9694\u5F00\uFF0C\u7528\u6765\u51CF\u5C11\u53F0\u9762\u632F\u52A8\u5411\u673A\u8EAB\u4F20\u9012\u3002",0,0,-1.35)}),tn("\u540E\u63A5\u53E3\u677F","Rear panel","\u80CC\u677F\u96C6\u4E2D\u5E03\u7F6E\u901A\u98CE\u533A\u57DF\u3001\u5916\u90E8\u63A5\u53E3\u548C\u7EBF\u7F06\u3002\u65CB\u8F6C\u89C6\u89D2\u53EF\u4EE5\u67E5\u770B\u80CC\u9762\u7684\u5E03\u5C40\u3002",[144,22],{cover:Se("\u540E\u76D6\u677F","\u8FDE\u63A5\u5DE6\u53F3\u4E24\u4FA7\u673A\u58F3\uFF0C\u8986\u76D6\u5185\u90E8\u5149\u5B66\u7EC4\u4EF6\u7684\u540E\u65B9\u3002",0,-.28,.71),intake:Se("\u901A\u98CE\u683C\u6805","\u80CC\u677F\u4E0A\u7684\u5E73\u884C\u5F00\u69FD\u8868\u793A\u7A7A\u6C14\u6D41\u901A\u533A\u57DF\u3002",0,.93,1.02),terminal:Se("\u63A5\u53E3\u5E95\u677F","\u4F4D\u4E8E\u540E\u76D6\u4E0B\u65B9\uFF0C\u652F\u6491\u5916\u90E8\u8FDE\u63A5\u5668\u3002\u4E0A\u7F18\u7684\u6DF1\u8272\u6761\u5E26\u8868\u793A\u677F\u95F4\u63A5\u7F1D\u3002",0,-.18,-.38),ports:Se("\u4FE1\u53F7\u63A5\u53E3","\u5305\u542B\u5706\u5F62\u4E0E\u77E9\u5F62\u8FDE\u63A5\u53E3\uFF0C\u793A\u610F\u4EEA\u5668\u4E0E\u5916\u90E8\u8BBE\u5907\u7684\u4FE1\u53F7\u8FDE\u63A5\u3002",0,1,-.23),power:Se("\u7535\u6E90\u7EBF\u7EC4","\u7531\u63D2\u5934\u3001\u62A4\u5957\u548C\u5F2F\u66F2\u7684\u5916\u63A5\u7EBF\u7EC4\u6210\u3002\u5206\u6BB5\u5957\u7BA1\u4FDD\u62A4\u8FDE\u63A5\u5904\u3002",0,1.52,-.63)}),tn("\u524D\u7A97\u9762\u677F","Front aperture","\u6DF1\u8272\u9762\u677F\u4F4D\u4E8E\u4E24\u4E2A\u628A\u624B\u4E4B\u95F4\u3002\u5706\u5F62\u524D\u7A97\u5BF9\u51C6\u805A\u5149\u955C\u5934\uFF0C\u662F\u7167\u660E\u5149\u548C\u56DE\u4F20\u5149\u5171\u7528\u7684\u51FA\u5165\u53E3\u3002",[51,19],{sapphire:Se("\u5149\u5B66\u4FDD\u62A4\u7A97","\u7A97\u53E3\u8986\u76D6\u5728\u5149\u8DEF\u5165\u53E3\u5904\uFF0C\u8BA9\u5149\u7EBF\u901A\u8FC7\uFF0C\u5E76\u5C06\u955C\u5934\u4E0E\u5916\u90E8\u73AF\u5883\u9694\u5F00\u3002",0,-2.15),window:Se("\u7A97\u53E3\u538B\u73AF","\u591A\u5C42\u540C\u5FC3\u5706\u73AF\u5939\u6301\u4FDD\u62A4\u7A97\uFF0C\u4E2D\u592E\u5F00\u53E3\u4E0E\u955C\u5934\u5BF9\u9F50\u3002",0,-1.44),indicators:Se("\u6307\u793A\u706F\u7EC4","\u4F4D\u4E8E\u7A97\u53E3\u4E0B\u65B9\uFF0C\u7528\u4E8E\u5C55\u793A\u8BBE\u5907\u72B6\u6001\u3002\u4EAE\u8D77\u7684\u989C\u8272\u662F\u793A\u610F\u6548\u679C\u3002",0,-1.12,-.32),inset:Se("\u5185\u5D4C\u9762\u677F","\u627F\u8F7D\u7A97\u53E3\u3001\u72B6\u6001\u706F\u548C\u9762\u677F\u6807\u8BC6\uFF0C\u5B89\u88C5\u5728\u5916\u5C42\u6846\u67B6\u5185\u3002",0,-.63),panel:Se("\u9762\u677F\u6846\u67B6","\u5C06\u4E2D\u592E\u7A97\u53E3\u7EC4\u4EF6\u56FA\u5B9A\u5728\u4E24\u4FA7\u673A\u58F3\u4E4B\u95F4\u3002")}),m0(-1),m0(1),tn("\u6837\u54C1\u9762","Sample plane","\u8FD9\u662F\u4EEA\u5668\u5916\u90E8\u7684\u53C2\u8003\u4F4D\u7F6E\u3002\u7EA2\u7EBF\u8868\u793A\u7167\u660E\u5149\u5230\u8FBE\u6837\u54C1\uFF0C\u84DD\u7EBF\u8868\u793A\u4ECE\u6837\u54C1\u8FD4\u56DE\u7684\u5149\u3002",[48,21],{frame:Se("\u5916\u6846","\u73AF\u5F62\u8FB9\u6846\u8868\u793A\u6837\u54C1\u9762\u652F\u627F\u7ED3\u6784\u3002",0,-.58),slide:Se("\u900F\u660E\u7247","\u7528\u4E8E\u6807\u793A\u6837\u54C1\u6240\u5728\u7684\u5E73\u9762\u3002"),field:Se("\u6837\u54C1\u533A","\u4E2D\u592E\u5706\u5F62\u533A\u57DF\u6807\u51FA\u5149\u675F\u7167\u5C04\u7684\u4F4D\u7F6E\uFF0C\u5468\u8FB9\u77ED\u7EBF\u5E2E\u52A9\u8FA8\u8BA4\u65B9\u5411\u3002",0,.56)})],_n=i=>String(i+1).padStart(2,"0"),$n=i=>Object.keys(Yt[i].items);function A0(i){let e=i/3.1,t=Math.floor(e),n=jt((e-t-.71)/.29);return{angle:-(t+n)*Math.PI/3,index:t%6,moving:n>0&&n<1}}function v0(i,e){return i<6?jt((e-.47)/.53):i===6?jt(e/.71):i===9?jt(e/.58):i===7?jt((e-.14)/.79):jt((e-.04)/.74)}function x0(i,e,[t,n,s],r,o){let a=0,l=0,c=0,f=/Captive screw|Hex socket/.test(e),d=Math.sign;switch(i){case"outlet":a=o*.164;break;case"face":a=f?.3:0;break;case"body":l=e==="Heat sink"?0:e==="Laser identification"?-.51:-.9;break;case"fins":a=t*1.3;break;case"post":c=e==="Dovetail foot"?-.33:e==="Locking collar"?d(s+.55)*.19:0,f&&(c=-.14,a=d(t-(r===3?.698:0))*.08);break;case"glass":break;case"cleats":a=t*.34,l=n*.34,c=f?.17:0;break;case"grip":e==="Index"&&(c=.16),e==="Focus grip"&&(c=s*.52,a=t*.52),e==="Lens | retaining ring"&&(l=n*2.65);break;case"frontRing":case"rearRing":case"mount":case"window":case"hub":l=o*.24;break;case"rings":a=t*.32,c=s*.32,l=o*.25;break;case"filters":a=t*.95,c=s*.95;break;case"disk":l=e==="Outer race"?.57:f?-.36:0;break;case"drive":l=e==="Motor controller"?.34:e==="Motor cover"?0:-.31;break;case"cold":l=f?-.43:0;break;case"chassis":a=e==="Sensor | enclosure"?0:(e==="Body | trim"?.37:.68)*d(t);break;case"roof":a=d(t)*.46,c=f?.72:0;break;case"support":a=d(t)*.39,l=d(n)*.57,c=e==="Edge of cover"?-.64:.1;break;case"probe":l=e==="Probe | grip"?(n-.54)*.84:0,c=e==="Probe | mount"?-.34:e==="Probe | knurling"?.32:0;break;case"tether":c=e==="Tether seat"?-.47:0;break;case"feet":c=e==="Support puck"?.59:0;break;case"plinth":a=t*.59;break;case"rails":a=t*.67,c=e==="T-slot"?.34:0;break;case"board":c=f?.71:0;break;case"power":l=e==="Power lead"?.67:(n-1.68)*1.49;break;case"ports":a=(t+.6)*.63;break;case"intake":a=(t-.8)*1.13;break;case"terminal":c=e==="Gasket"?.43:0;break;case"inset":l=f?-.58:e==="Marking"?-.24:0;break;case"indicators":a=t*1.3;break;case"upper":case"lower":a=f?r===10?-.71:.71:0;break;case"handle":l=e==="Folded pull"?-.5:0;break;case"cheek":a=e==="Vertical reveal"?d(t)*-.46:0;break;case"exhaust":l=(n-.8)*1.1;break;case"field":l=e==="Fiducial"?.27:0;break}return[a,l,c]}function y0(i,e){return Pg[i]||e}var Pg={"Captive screw":"\u7D27\u56FA\u87BA\u9489","Hex socket":"\u87BA\u9489\u5185\u516D\u89D2\u69FD","Dovetail foot":"\u71D5\u5C3E\u5E95\u811A","Locking collar":"\u9501\u7D27\u73AF","Pedestal sleeve":"\u7ACB\u67F1\u5957\u7B52","Heat sink":"\u6563\u70ED\u5757","Emitter ready":"\u72B6\u6001\u706F","Laser identification":"\u5149\u6E90\u6807\u724C",Marking:"\u6807\u8BC6","Emitter face":"\u51FA\u5149\u7AEF\u677F","Cooling fin":"\u6563\u70ED\u9CCD\u7247","Laser outlet":"\u51FA\u5149\u53E3\u5957\u4EF6","Cube | glass":"\u73BB\u7483\u68F1\u955C","Optical edge":"\u68F1\u955C\u8FB9\u7EBF","Corner cleat":"\u9650\u4F4D\u5757","Focus grip":"\u9632\u6ED1\u7EB9",Index:"\u5BF9\u4F4D\u6807\u8BB0","Lens | retaining ring":"\u955C\u7247\u56FA\u5B9A\u73AF",Bezel:"\u955C\u7247\u8FB9\u6846","Fine groove":"\u8FB9\u7F18\u7EC6\u73AF",Hub:"\u8F74\u5FC3\u5957\u73AF","Station ring":"\u5B54\u4F4D\u538B\u73AF","Band trim":"\u538B\u73AF\u9970\u8FB9","Interference filter":"\u5E72\u6D89\u6EE4\u5149\u7247","Outer race":"\u5916\u5708","Six-position turret":"\u516D\u5B54\u76D8\u4F53","Motor controller":"\u63A7\u5236\u5668\u5916\u58F3","Motor cover":"\u63A7\u5236\u5668\u76D6\u677F","Drive cooling":"\u6563\u70ED\u6761","Body | trim":"\u4FA7\u9762\u9970\u677F","Sensor | enclosure":"\u76F8\u673A\u5916\u58F3",Cooling:"\u6563\u70ED\u69FD","Sensor | cold plate":"\u524D\u56FA\u5B9A\u677F","Camera | lens mount":"\u63A5\u53E3\u5957\u73AF","Probe | mount":"\u63A2\u5934\u652F\u67B6","Probe | knurling":"\u9632\u6ED1\u5708","Probe | grip":"\u63A2\u5934\u63E1\u67C4","Tether seat":"\u7EBF\u7F06\u63D2\u5EA7","Probe | tether":"\u8FDE\u63A5\u7EBF","Roof slope":"\u659C\u76D6\u677F","Edge of cover":"\u5185\u886C\u677F","Pitched fascia":"\u7AEF\u677F","Lid interior rail":"\u5185\u652F\u6761","Optical rail":"\u5BFC\u8F68","T-slot":"\u5BFC\u8F68\u69FD","Optical breadboard":"\u5B89\u88C5\u5E73\u53F0","Support puck":"\u652F\u627F\u57AB\u7247","Isolation foot":"\u51CF\u632F\u811A","Rear plinth":"\u652F\u627F\u5757","Power lead":"\u7EBF\u7F06","Power connector":"\u63D2\u5934\u5957\u4EF6",Data:"\u77E9\u5F62\u63A5\u53E3","I/O":"\u5706\u5F62\u63A5\u53E3","Terminal panel":"\u63A5\u7EBF\u9762\u677F",Gasket:"\u5BC6\u5C01\u6761",Intake:"\u901A\u98CE\u5B54","Control inset":"\u9762\u677F\u5185\u886C",Indicator:"\u72B6\u6001\u6307\u793A\u706F","Optical window":"\u7A97\u53E3\u56FA\u5B9A\u73AF","Folded pull":"\u628A\u624B\u6746","Grip foot":"\u628A\u624B\u5EA7","Front cheek":"\u524D\u4FA7\u677F","Vertical reveal":"\u7AD6\u5411\u9970\u6761","Exhaust slot":"\u901A\u98CE\u5B54","Side | upper":"\u4E0A\u677F","Side | lower":"\u4E0B\u677F",Fiducial:"\u5B9A\u4F4D\u6807\u8BB0","Slide | sample field":"\u6837\u54C1\u533A\u57DF"};var st=(...i)=>new N(...i),P0=Math.PI/180,bg=`
  varying vec3 V;
  varying vec3 P;
  void main(){V=normalMatrix*normal;P=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(P,1.);}
`,Dg=`
  varying vec3 V;
  varying vec3 P;
  uniform vec3 albedo;
  uniform vec4 spec;
  uniform float accent;
  void main(){
    vec3 N=normalize(V); if(N.z<0.) N=-N;
    float face=clamp(N.z,0.,1.);
    float metal=spec.x,rough=spec.y;
    vec3 R=reflect(vec3(0.,0.,-1.),N);
    float key=max(0.,dot(N,normalize(vec3(-.57,.85,.48))));
    float rim=max(0.,dot(N,normalize(vec3(.87,.42,-.37))));
    float base=.44+.15*N.y+.43*key+.24*rim;
    vec2 p=vec2(P.x,P.y)*.32;
    float zone=smoothstep(-1.5,1.5,p.y-p.x*.32);
    R=normalize(R+.14*vec3(p,0.));
    float line=.29+.29*R.y+.23*smoothstep(-.09,.02,R.y);
    float top=smoothstep(.58,.90,R.y)*1.3;
    float left=(1.-smoothstep(.035,.09+rough,abs(R.x+.74)))*smoothstep(-.56,.07,R.y)*1.3;
    float side=(1.-smoothstep(.025,.10+rough*.56,abs(R.x-.83)))*smoothstep(-.8,.18,R.y)*.95;
    float soft=pow(max(0.,dot(R,normalize(vec3(-.46,.58,.72)))),28.)*1.68;
    float studio=max(.03,line+top+left+side+soft);
    float edge=pow(1.-face,4.);
    vec3 c=albedo*(base*(1.-.62*metal)+studio*metal*.76+min(spec.w,2.));
    c+=vec3(.90,.96,1.)*(.034*(top+side+soft+left)+edge*.19)*(.98-.32*rough);
    c*=mix(vec3(.76,.86,1.),vec3(1.,.993,.984),smoothstep(-.65,.69,N.y));
    c*=.78+.25*zone;
    float glossy=1.-smoothstep(.13,.20,rough);
    float band=pow(max(0.,dot(R,normalize(vec3(-.74,.7,.35)))),24.);
    c+=glossy*vec3(.16,.26,.42)*band;
    float lum=max(max(c.r,c.g),c.b);
    c*=min(1.,(.71+.18*(1.-exp(-max(0.,lum-.71)*1.92)))/max(.01,lum));
    c+=vec3(.012,.024,.047)*max(0.,N.x);
    c=mix(c,vec3(.038,.33,.995)+c*.53,accent);
    float a=spec.z;
    if(a<.98){c+=vec3(.006,.058,.12);a=min(1.,a+.36*edge);}
    gl_FragColor=vec4(c,a);
    #include <colorspace_fragment>
  }
`;function wg(i){let[e,t,n,s,r,o,a]=gi.materials[i];return new Ft({vertexShader:bg,fragmentShader:Dg,uniforms:{albedo:{value:st(e,t,n)},spec:{value:new pt(s,r,o,a)},accent:{value:0}},side:$t,transparent:o<1,depthWrite:o>=1})}async function Mg(){let i=await (window.__modelFetch||fetch(new URL("./model.mesh.gz", import.meta.url))).then(r=>{if(!r.ok)throw new Error("model");return r.arrayBuffer()}),n=new Uint8Array(i),e=n[0]===31&&n[1]===139?await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():i,t=new DataView(e);return gi.meshes.map(([n,s,r])=>{let o=new Rt,a=new Float32Array(s*3),l=new Float32Array(s*3),c=new Uint16Array(r);for(let f=0;f<s;f++,n+=9)for(let d=0;d<3;d++)a[f*3+d]=t.getInt16(n+2*d,!0)/8192,l[f*3+d]=t.getInt8(n+6+d)/127;for(let f=0;f<r;f++)c[f]=t.getUint16(n+2*f,!0);return o.setAttribute("position",new St(a,3)),o.setAttribute("normal",new St(l,3)),o.setIndex(new St(c,1)),o.computeBoundingBox(),o})}var b0=i=>{let e=[];for(let t of[i.min.x,i.max.x])for(let n of[i.min.y,i.max.y])for(let s of[i.min.z,i.max.z])e.push(st(t,n,s));return e},Eg={filters:[23,13],rings:[62,16],film:[3,19],objective:[38,21],rearOptic:[38,21],sapphire:[37,21],sensor:[38,21],outlet:[24,17],body:[58,23],fins:[27,31],disk:[41,20],power:[137,43]},dl=(i,e,t)=>i<0?e==="path"?[58,30]:e==="whole"?[33,23]:[44,22]:Eg[t]||Yt[i].view,yv=st(0,1,0);async function D0(i){let e=new Lo({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"}),t=new oi,n=new ci(-1,1,1,-1,.01,140);n.up.set(0,0,1);let s=await Mg(),r=[],o=gi.start.map(q=>st(...q)),a=gi.end.map(q=>st(...q));a[4].y+=.72,a[5].y+=1.35,a[8].y+=1.31,a[8].z+=.62,a[6].z+=.42,a[9].y-=.61,a[11].x+=.39;let l=Yt.map((q,z)=>{let O=new Kt;t.add(O);let te=new Kt;O.add(te);let Y={};for(let J of $n(z)){let ne=new Kt,me=gi.parts.filter(ee=>ee[0]===z&&ee[1]===J);if(!me.length)throw new Error("Missing "+z+" "+J);(me[0][6]?te:O).add(ne);let xe=J==="outlet"?3:7,Ne=[...new Set(me.map(ee=>Math.round(ee[5][xe]*1e4)))].sort((ee,se)=>ee-se),Ie=!1,Ve=me.map(([ee,se,Te,Je,Re,Qe,Ge],Oe)=>{let Xe=new Et(s[Je],wg(Re)),$e=new dt().set(...Qe,0,0,0,1);Xe.applyMatrix4($e),ne.add(Xe);let Pt=Xe.position.clone(),ot=Ne.indexOf(Math.round(Qe[xe]*1e4))-(Ne.length-1)/2,ft=st(...x0(J,Te,Pt.toArray(),z,ot));ft.lengthSq()>1e-5&&(Ie=!0);let T=s[Je].boundingBox.clone().applyMatrix4($e);return Xe.userData={i:z,key:J,n:Te,label:y0(Te,q.items[J].label),index:Oe,p:Pt,step:ft,box:T},r.push(Xe),Xe}),j=new cn;for(let ee of Ve)j.union(ee.userData.box);let $=j.getCenter(st()),U={rings:0,filters:2,cleats:1,rails:0,feet:0,plinth:0,ports:0,power:1,handle:2,tether:1,field:0,indicators:1}[J];U!=null&&Ve[U].userData.box.getCenter($),(J==="frontRing"||J==="rearRing")&&($.z-=j.getSize(st()).z*.43),(J==="grip"||J==="mount"||J==="window")&&($.z+=j.getSize(st()).z*.43),J==="rings"&&($.z+=.16),J==="frame"&&($.z-=.426),J==="disk"&&($.z+=.075),J==="probe"&&($.y-=.05),Y[J]={bits:Ve,group:ne,multi:Ie,box:j,pin:$,corners:b0(j),offset:st(...q.items[J].offset)}}return{root:O,spindle:te,items:Y}}),c=new Kt;t.add(c);let f=a[0].clone().add(st(.69,0,0)),d=a[12].clone().add(st(0,.04,0)),h=a[1],p=a[2],A=st(0,0,.101),P=[[f,h,p,d],[d,p.clone().add(A),h.clone().add(A),a[3].clone().add(st(-.482,0,0)),a[4],a[5].clone().add(st(0,-.445,0))]].map((q,z)=>{let O=[16009779,34046][z],te=new ms;q.forEach((J,ne)=>{if(ne===0)return;let me=q[ne-1],xe=J,Ne=new Qi(me,xe);te.add(Ne);for(let Ie=0;Ie<2;Ie++){let Ve=new vs(Ne,1,Ie?.044:.014,12,!1),j=new zn({color:O,transparent:!!Ie,opacity:Ie?.21:1,depthWrite:!Ie});c.add(new Et(Ve,j))}});let Y=Array.from({length:z?8:5},()=>{let J=new Et(new As(.036,12,10),new zn({color:O}));return c.add(J),J});return{route:te,dots:Y}}),g=new Ps,u=new Ue,E=[],B=1,y=1,D=1,b=null,H=null;function v(q,z,O){B=q,y=z,e.setPixelRatio(O||Math.min(window.devicePixelRatio*(matchMedia("(pointer:coarse)").matches||innerWidth<800?1:1.3),innerWidth<800?1.5:2,2120/Math.max(q,z))),e.setSize(q,z,!1)}function M(q,z=!1){let{id:O,key:te,amount:Y,angle:J,mode:ne,t:me,zoom:xe}=q,Ne=ne==="path"&&O===-1,Ie=A0(me),Ve=J[0]*P0,j=J[1]*P0,$=st(Math.sin(Ve)*Math.cos(j),-Math.cos(Ve)*Math.cos(j),Math.sin(j)),U=st(Math.cos(Ve),Math.sin(Ve),0),ee=st().crossVectors($,U),se=1/0,Te=-1/0,Je=1/0,Re=-1/0,Qe=1/0,Ge=-1/0;function Oe(F){let W=F.dot(U),oe=F.dot(ee),ae=F.dot($);se=Math.min(se,W),Te=Math.max(Te,W),Je=Math.min(Je,oe),Re=Math.max(Re,oe),Qe=Math.min(Qe,ae),Ge=Math.max(Ge,ae)}E.length=0;let Xe=new Map;for(let F=0;F<l.length;F++){let{root:W,spindle:oe,items:ae}=l[F];if(W.visible=O===-1?Ne?F<6||F===12:F!==12:O===F,!W.visible)continue;W.position.lerpVectors(o[F],a[F],O===-1?Ne?1:v0(F,Y):1),oe.rotation.y=Ne?Ie.angle:0;let K=new cn;for(let[_,le]of Object.entries(ae)){let{group:be,bits:he,offset:ce,corners:He}=le;if(be.visible=!te||te===_,!!be.visible){if(be.position.copy(ce).multiplyScalar(O!==-1&&!te?Y:0),be.updateWorldMatrix(!0,!1),!te)for(let Me of He){let Fe=Me.clone().applyMatrix4(be.matrixWorld);Oe(Fe),K.expandByPoint(Fe)}for(let Me of he){let Fe=Me.userData;if(Me.position.copy(Fe.p).addScaledVector(Fe.step,te?Y:0),te)for(let fe of b0(Fe.box))Oe(fe.addScaledVector(Fe.step,Y).applyMatrix4(be.matrixWorld));let I=O<0?F===q.hover:te?Me===q.hover||Me===q.picked:_===q.hover;Me.material.uniforms.accent.value=I?.45:0,E.push(Me)}!te&&O>=0&&Xe.set(_,le.pin.clone().applyMatrix4(be.matrixWorld))}}if(O<0){let _=F<6||F===12?W.position.clone():K.getCenter(st());F===3&&(_.x+=.03),F===6&&_.copy(W.position).add(st(.81,-.31,2.35)),F===7&&_.copy(W.position).add(st(0,-1.53,.22)),F===8&&_.copy(W.position).add(ne==="whole"?st(2.42,1.38,.045):st(1.9,1.62,1.59)),F===9&&_.copy(W.position).add(st(0,-1.69,1.21)),F===10&&_.copy(W.position).add(st(-1.46,-1.71,1.34)),F===11&&_.copy(W.position).add(st(2.1,-.31,1.45)),Xe.set(F,_)}}c.visible=Ne,Ne&&P.forEach(({route:F,dots:W},oe)=>{W.forEach((ae,K)=>ae.position.copy(F.getPoint((me/(oe?4.5:3.2)+K/W.length)%1)))});let $e=B<660,Pt=z?8:$e?Math.min(y*.18,68):Math.min(y*.145,94),ot=z?.98:$e?O<0&&ne==="explode"?.9:.83:O<0&&ne==="explode"?.88:O<0&&ne==="whole"?.83:te?.9:.8,ft=z?8:O<0&&ne==="explode"?10:$e?12:te?36:Math.min(117,B*.13),T=Math.min((B-2*ft)*ot/(Te-se),Math.max(y*.47,y-Pt*2)*(z?1:.96)/(Re-Je))*xe,gt=st().addScaledVector(U,(Te+se)*.5).addScaledVector(ee,(Re+Je)*.5).addScaledVector($,(Ge+Qe)*.5);z||gt.addScaledVector(ee,($e?6:7)/T),q.blend<1&&q.from&&(gt.lerp(q.from.center,1-q.blend),T=Math.exp(Yi(Math.log(q.from.scale),Math.log(T),q.blend))),H={center:gt,scale:T},D=T,n.position.copy(gt).addScaledVector($,55),n.lookAt(gt),n.left=-(n.right=B/(2*T)),n.bottom=-(n.top=y/(2*T)),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let et=F=>{let W=F.clone().project(n);return[(W.x+1)*.5*B,(1-W.y)*.5*y]},w=new Map([...Xe].map(([F,W])=>[F,et(W)])),m=[[1,0,0],[0,1,0],[0,0,1]].map(F=>[st(...F).dot(U),-st(...F).dot(ee)]),Q={w:(Te-se)*T,y:y*.5+(Re-Je)*.5*T};return{coords:w,axes:m,shadow:Q,state:Ie}}function S(q,z=!1){let O=M(q,z);return e.render(t,n),O}function L(q,z){return u.set(2*q/B-1,1-2*z/y),g.setFromCamera(u,n),g.intersectObjects(E,!1)[0]?.object}async function V(){n.position.set(3,-6,4),n.lookAt(0,0,0),await p0(e,n,[{scene:t}])}function G(){let q=[];v(168,132,1);for(let z=0;z<12;z++)S({id:z,mode:"whole",angle:z===3?[25,18]:z===8?[150,21]:z===9?[23,16]:[z===10?-40:40,25],amount:0,t:0,zoom:1},!0),q.push(i.toDataURL("image/webp",.95));return q}function R(q,z){let O=l[q];if(!H||!O.root.visible||z&&!O.items[z].group.visible)return null;let te=H.center.clone().add(a[q]).sub(O.root.position);return z&&te.sub(O.items[z].group.position),{center:te,scale:H.scale}}return{draw:S,resize:v,warm:V,hit:L,thumbs:G,modules:l,initialFrame:R}}var Hg={whole:"M12 2 2.8 7.2v9.6L12 22l9.2-5.2V7.2L12 2ZM3 7.3 12 12.5l9-5.2M12 12.5V22",explode:"M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",path:"M5 17 12 3l7 14H5ZM2 10h6l4 2 10-5M12 12l10 1M12 12l10 7",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9.2 9a2.8 2.8 0 1 1 4.4 2.3C12.3 12 12 12.4 12 14M12 17h.01",full:"M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5",exit:"M9 3v6H3m12-6v6h6m-6 12v-6h6m-12 6v-6H3",play:"M6 4c0-.8.8-1.2 1.6-.8l13 8c.6.4.6 1.2 0 1.6l-13 8c-.8.4-1.6 0-1.6-.8Z",pause:"M6 4h4v16H6ZM14 4h4v16h-4Z",down:"m6 9 6 6 6-6",right:"m9 6 6 6-6 6",left:"m15 6-6 6 6 6",back:"M20 12H4m7-7-7 7 7 7",tags:"M13 3H5a2 2 0 0 0-2 2v8l8.5 8.5a1 1 0 0 0 1.5 0l8.5-8.5a1 1 0 0 0 0-1.5L13 3ZM9 7.8A1.2 1.2 0 1 1 6.6 8 1.2 1.2 0 1 1 9 7.8Z",plus:"M5 12h14M12 5v14",minus:"M5 12h14",reset:"M3.5 5.5V11H9M3.5 11a8.7 8.7 0 1 1 2 7",spin:"M8 15 4 18l4 3M5 18c17 1 22-8 10-10M8 8c-5 .5-7 3-5 6M12 3v11",pick:"m6 4 14 6-6 2-2 7Z M2 9l2 1m-1 5 3-2m7-10-1 2",close:"M5 5l14 14M5 19 19 5",check:"m4 12 5 5L20 6",info:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5M12 7.7h.01",lists:"M8 5h13M8 12h13M8 19h13M3 5h.25M3 12h.25M3 19h.25",optic:"M16 7C3 3-2 15 6 17s18 1 16-7C20 3 7 0 7 12m10-1a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",camera:"M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",progress:"M2 8v8m20-8v8M7 6v12m10-12v12m-5-15v18",dot:"M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z"},yt=(i,e=19)=>'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="'+(["play","pause"].includes(i)?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(["play","pause"].includes(i)?0:1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Hg[i]+'"/></svg>',w0='<svg width="38" height="40" viewBox="0 0 38 40" fill="none"><path d="M19 1 37 10.4 19 20 1 10.4Z" fill="#2765F1"/><path d="M1 15 19 24.6 37 15V21.4L19 31 1 21.4Z" fill="#1748CC"/><path d="M1 25.6 19 35.2 37 25.6V30.6L19 40 1 30.6Z" fill="#6996FF"/><path d="M8 10.4 19 4.6 30 10.4 19 16.2Z" stroke="white" stroke-width="1.55"/></svg>';var Bg={"Captive screw":"\u87BA\u9489\u7A7F\u8FC7\u5B89\u88C5\u5B54\uFF0C\u5C06\u76F8\u90BB\u7684\u4E24\u4E2A\u90E8\u4EF6\u538B\u7D27\u5728\u4E00\u8D77\u3002","Hex socket":"\u8FD9\u662F\u87BA\u9489\u5934\u90E8\u7684\u516D\u89D2\u51F9\u69FD\uFF0C\u7528\u4E8E\u4F20\u9012\u65CB\u8F6C\u529B\u3002","Dovetail foot":"\u5E95\u811A\u5728\u652F\u6491\u5EA7\u4E0B\u7AEF\u5C55\u5F00\uFF0C\u4E3A\u7ACB\u67F1\u63D0\u4F9B\u7A33\u5B9A\u7684\u63A5\u89E6\u9762\u3002","Locking collar":"\u5957\u5728\u7ACB\u67F1\u5916\u4FA7\uFF0C\u9650\u5236\u8FDE\u63A5\u5904\u7684\u8F74\u5411\u79FB\u52A8\u3002","Pedestal sleeve":"\u8FDE\u63A5\u5E95\u811A\u548C\u4E0A\u65B9\u7684\u5149\u5B66\u7EC4\u4EF6\uFF0C\u652F\u627F\u5149\u8F74\u6240\u5728\u7684\u9AD8\u5EA6\u3002","Heat sink":"\u5757\u72B6\u91D1\u5C5E\u8868\u9762\u63A5\u6536\u5149\u6E90\u4EA7\u751F\u7684\u70ED\u91CF\uFF0C\u9876\u90E8\u4E0E\u6563\u70ED\u7247\u76F8\u63A5\u3002","Emitter ready":"\u53D1\u5149\u70B9\u6807\u793A\u5149\u6E90\u7684\u72B6\u6001\uFF0C\u989C\u8272\u4E3A\u793A\u610F\u3002","Laser identification":"\u4FA7\u9762\u7684\u94ED\u724C\u7528\u6765\u8FA8\u8BA4\u6FC0\u5149\u5149\u6E90\u3002",Marking:"\u6807\u51FA\u90E8\u4EF6\u7684\u7C7B\u578B\u6216\u5B54\u4F4D\uFF0C\u65B9\u4FBF\u8FA8\u8BA4\u671D\u5411\u548C\u4F4D\u7F6E\u3002","Emitter face":"\u7AEF\u677F\u4E2D\u592E\u5BF9\u51C6\u51FA\u5149\u8F74\uFF0C\u56DB\u89D2\u4E0E\u6563\u70ED\u4E3B\u4F53\u56FA\u5B9A\u3002","Cooling fin":"\u6BCF\u7247\u8584\u677F\u90FD\u589E\u52A0\u4E86\u4E00\u90E8\u5206\u4E0E\u7A7A\u6C14\u63A5\u89E6\u7684\u8868\u9762\u3002","Cube | glass":"\u627F\u8F7D\u659C\u5411\u5206\u5149\u754C\u9762\u7684\u900F\u660E\u5149\u5B66\u4F53\u3002","Optical edge":"\u7EC6\u7EBF\u6807\u660E\u900F\u660E\u68F1\u955C\u7684\u8FB9\u7F18\uFF0C\u5C5E\u4E8E\u793A\u610F\u8F6E\u5ED3\u3002","Corner cleat":"\u62B5\u4F4F\u68F1\u955C\u5E95\u90E8\u7684\u4E00\u89D2\uFF0C\u5E2E\u52A9\u4FDD\u6301\u68F1\u955C\u4F4D\u7F6E\u3002","Focus grip":"\u5916\u5708\u4E0A\u7684\u51F8\u7EB9\u589E\u52A0\u624B\u6307\u8F6C\u52A8\u8C03\u8282\u73AF\u65F6\u7684\u6469\u64E6\u529B\u3002",Index:"\u8FD9\u6761\u77ED\u7EBF\u63D0\u4F9B\u4E00\u4E2A\u89C2\u5BDF\u8C03\u8282\u4F4D\u7F6E\u7684\u53C2\u8003\u70B9\u3002","Lens | retaining ring":"\u73AF\u5F62\u96F6\u4EF6\u8D34\u5408\u955C\u7247\u5916\u7F18\uFF0C\u4E2D\u592E\u7684\u901A\u5B54\u8BA9\u5149\u7EBF\u901A\u8FC7\u3002",Bezel:"\u8D34\u5728\u955C\u7247\u5468\u56F4\uFF0C\u9650\u5B9A\u5149\u5B66\u7A97\u53E3\u8FB9\u7F18\u3002","Fine groove":"\u7A84\u73AF\u52FE\u52D2\u538B\u5708\u8FB9\u7F18\uFF0C\u4FBF\u4E8E\u770B\u6E05\u5957\u73AF\u7684\u5C42\u6B21\u3002",Hub:"\u5957\u5728\u8F6E\u76D8\u4E2D\u5FC3\u8F74\u4E0A\uFF0C\u4E0E\u5176\u4ED6\u540C\u5FC3\u73AF\u5171\u540C\u5B9A\u4F4D\u76D8\u4F53\u3002","Station ring":"\u4F4D\u4E8E\u6EE4\u5149\u7247\u7684\u4E00\u4FA7\uFF0C\u4E0E\u53E6\u4E00\u4FA7\u7684\u538B\u73AF\u6210\u5BF9\u5939\u6301\u6EE4\u5149\u7247\u8FB9\u7F18\u3002","Band trim":"\u7A84\u73AF\u6807\u51FA\u6EE4\u7247\u5B54\u7684\u8FB9\u754C\uFF0C\u91D1\u8272\u73AF\u6807\u8BB0\u9996\u4E2A\u5B54\u4F4D\u3002","Interference filter":"\u5141\u8BB8\u9009\u5B9A\u6CE2\u6BB5\u7684\u5149\u901A\u8FC7\u3002\u6BCF\u7247\u989C\u8272\u4EC5\u6807\u8BC6\u5B54\u4F4D\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u9645\u900F\u8FC7\u6CE2\u957F\u3002","Outer race":"\u6CBF\u76D8\u4F53\u5916\u7F18\u5E03\u7F6E\uFF0C\u5F62\u6210\u8F6E\u76D8\u5468\u56F4\u7684\u73AF\u5F62\u8FB9\u6846\u3002","Six-position turret":"\u5706\u76D8\u4E0A\u6709\u516D\u4E2A\u5F00\u5B54\u3002\u8F6C\u52A8\u76D8\u4F53\u4F1A\u6539\u53D8\u5149\u8F74\u6240\u7A7F\u8FC7\u7684\u5F00\u5B54\u3002","Motor controller":"\u9A71\u52A8\u63A7\u5236\u5668\u7684\u5916\u76D2\uFF0C\u4F4D\u4E8E\u8F6E\u76D8\u65C1\u8FB9\u3002","Motor cover":"\u8986\u76D6\u63A7\u5236\u76D2\u6B63\u9762\uFF0C\u628A\u5185\u90E8\u7535\u8DEF\u4E0E\u5916\u90E8\u9694\u5F00\u3002","Drive cooling":"\u8FD9\u4E9B\u51F8\u6761\u589E\u52A0\u63A7\u5236\u76D2\u7684\u5916\u8868\u9762\u79EF\uFF0C\u5E2E\u52A9\u6563\u70ED\u3002","Sensor | enclosure":"\u673A\u8EAB\u5916\u58F3\u6784\u6210\u8154\u4F53\uFF0C\u5185\u90E8\u7528\u4E8E\u5BB9\u7EB3\u63A2\u6D4B\u4E0E\u8BFB\u51FA\u7EC4\u4EF6\u3002","Body | trim":"\u4FA7\u9762\u5D4C\u677F\u627F\u8F7D\u901A\u98CE\u7ED3\u6784\u4E0E\u673A\u8EAB\u6807\u8BC6\u3002",Cooling:"\u4FA7\u9762\u7684\u7AD6\u5411\u5F00\u69FD\u6807\u793A\u901A\u98CE\u533A\u57DF\u3002","Sensor | cold plate":"\u4E3A\u5165\u5149\u53E3\u4E0E\u4E3B\u4F53\u63D0\u4F9B\u8FDE\u63A5\u9762\uFF0C\u56DB\u89D2\u7531\u87BA\u9489\u56FA\u5B9A\u3002","Camera | lens mount":"\u540C\u8F74\u7684\u5957\u73AF\u5C42\u5C42\u76F8\u63A5\uFF0C\u628A\u5149\u5B66\u63A5\u53E3\u5B9A\u4F4D\u5728\u76F8\u673A\u6B63\u9762\u3002","Probe | mount":"\u5C06\u63A2\u5934\u652F\u6491\u5728\u9876\u76D6\u4E0A\uFF0C\u4FDD\u6301\u63A2\u5934\u4E0E\u76D6\u677F\u7684\u95F4\u9699\u3002","Probe | knurling":"\u56F4\u7ED5\u63E1\u6301\u6BB5\u7684\u73AF\u7EB9\u8BA9\u624B\u6307\u66F4\u6613\u63E1\u7A33\u63A2\u5934\u3002","Probe | grip":"\u6784\u6210\u63A2\u5934\u7684\u5706\u67F1\u5F62\u4E3B\u4F53\u4E0E\u7AEF\u90E8\uFF0C\u6CBF\u957F\u8F74\u6392\u5217\u3002","Tether seat":"\u4F4D\u4E8E\u76D6\u677F\u4E0A\uFF0C\u4F5C\u4E3A\u8FDE\u63A5\u7EBF\u8FDB\u5165\u673A\u8EAB\u7684\u4F4D\u7F6E\u3002","Probe | tether":"\u5728\u63A2\u5934\u4E0E\u63D2\u5EA7\u4E4B\u95F4\u9884\u7559\u5F2F\u66F2\u4F59\u91CF\u3002","Roof slope":"\u5DE6\u53F3\u4E24\u7247\u9762\u677F\u503E\u659C\u76F8\u63A5\uFF0C\u8986\u76D6\u5149\u5B66\u7CFB\u7EDF\u4E0A\u65B9\u3002","Edge of cover":"\u5185\u886C\u677F\u4F4D\u4E8E\u659C\u76D6\u677F\u4E0B\u65B9\uFF0C\u9694\u5F00\u9876\u90E8\u4E0E\u5185\u90E8\u7EC4\u4EF6\u3002","Pitched fascia":"\u524D\u540E\u4E24\u5757\u7AEF\u677F\u968F\u9876\u76D6\u659C\u9762\u6536\u8FB9\u3002","Lid interior rail":"\u5E73\u884C\u7684\u957F\u6761\u652F\u6491\u76D6\u677F\u4E24\u4FA7\u5185\u7F18\u3002","Optical rail":"\u4E3A\u5149\u5B66\u7EC4\u4EF6\u63D0\u4F9B\u7EB5\u5411\u5B89\u88C5\u57FA\u51C6\u3002","T-slot":"\u5BFC\u8F68\u4E0A\u7684\u7EB5\u5411\u69FD\u53E3\u8868\u793A\u6ED1\u52A8\u4E0E\u5B9A\u4F4D\u533A\u57DF\u3002","Optical breadboard":"\u4E3A\u591A\u4E2A\u7EC4\u4EF6\u63D0\u4F9B\u5171\u540C\u7684\u5B89\u88C5\u5E73\u9762\u3002","Support puck":"\u4F4D\u4E8E\u811A\u57AB\u4E0A\u65B9\uFF0C\u8FDE\u63A5\u67D4\u6027\u811A\u57AB\u4E0E\u673A\u8EAB\u5E95\u58F3\u3002","Isolation foot":"\u4E0E\u53F0\u9762\u63A5\u89E6\uFF0C\u8D77\u5230\u652F\u627F\u548C\u7F13\u51B2\u7684\u4F5C\u7528\u3002","Rear plinth":"\u540E\u7AEF\u7684\u652F\u627F\u5757\u627F\u6258\u63A5\u53E3\u677F\u4E0B\u65B9\u3002","Power lead":"\u4ECE\u63A5\u5934\u5C3E\u90E8\u5F15\u51FA\u7684\u67D4\u6027\u7EBF\u7F06\u3002","Power connector":"\u4ECE\u63A5\u53E3\u5230\u62A4\u5957\u9010\u6BB5\u6536\u7A84\uFF0C\u4F7F\u7EBF\u7F06\u5728\u63D2\u5934\u9644\u8FD1\u83B7\u5F97\u652F\u627F\u3002",Data:"\u77E9\u5F62\u5F00\u53E3\u6807\u8BB0\u6570\u636E\u7EBF\u8FDE\u63A5\u4F4D\u7F6E\uFF0C\u5177\u4F53\u63A5\u53E3\u89C4\u683C\u672A\u6807\u660E\u3002","I/O":"\u5706\u5F62\u5F00\u53E3\u6807\u8BB0\u5916\u90E8\u4FE1\u53F7\u7EBF\u8FDE\u63A5\u4F4D\u7F6E\u3002","Terminal panel":"\u4E3A\u5404\u7C7B\u5916\u90E8\u63D2\u5EA7\u63D0\u4F9B\u7EDF\u4E00\u5B89\u88C5\u4F4D\u7F6E\u3002",Gasket:"\u5939\u5728\u4E24\u4E2A\u9762\u677F\u4E4B\u95F4\uFF0C\u6CBF\u63A5\u7F1D\u5EF6\u4F38\u3002",Intake:"\u7A84\u957F\u7684\u5F00\u69FD\u4E0E\u76F8\u90BB\u69FD\u53E3\u4E00\u8D77\u5F62\u6210\u901A\u98CE\u533A\u3002","Control inset":"\u6DF1\u8272\u886C\u677F\u627F\u8F7D\u524D\u7A97\u6807\u8BC6\u548C\u6307\u793A\u706F\u3002",Indicator:"\u524D\u9762\u677F\u4E0A\u7684\u72B6\u6001\u6307\u793A\u70B9\uFF0C\u989C\u8272\u4E3A\u793A\u610F\u3002","Optical window":"\u540C\u5FC3\u73AF\u56F4\u7ED5\u524D\u7A97\u6392\u5217\uFF0C\u5C06\u901A\u5149\u533A\u57DF\u4E0E\u5916\u4FA7\u9762\u677F\u5206\u5F00\u3002","Folded pull":"\u6298\u5F2F\u540E\u5728\u524D\u9762\u677F\u5916\u7559\u51FA\u63E1\u6301\u7A7A\u95F4\u3002","Grip foot":"\u5C06\u628A\u624B\u7684\u4E00\u7AEF\u56FA\u5B9A\u5728\u673A\u8EAB\u9762\u677F\u4E0A\u3002","Front cheek":"\u4FA7\u9762\u677F\u5EF6\u4F38\u5230\u673A\u8EAB\u6B63\u9762\u7684\u90E8\u5206\uFF0C\u652F\u627F\u5916\u4FA7\u628A\u624B\u3002","Vertical reveal":"\u6CBF\u524D\u9762\u677F\u5185\u7F18\u5EF6\u4F38\uFF0C\u6807\u793A\u4E0E\u4E2D\u592E\u6210\u50CF\u7A97\u7684\u8FB9\u754C\u3002","Exhaust slot":"\u4E00\u5217\u901A\u98CE\u69FD\u4E2D\u7684\u4E00\u4E2A\u5F00\u53E3\uFF0C\u7528\u6765\u793A\u610F\u7A7A\u6C14\u901A\u8FC7\u7684\u4F4D\u7F6E\u3002","Side | upper":"\u6CBF\u4E0B\u7F18\u7684\u659C\u7EBF\u4E0E\u4E0B\u4FA7\u677F\u8854\u63A5\uFF0C\u4E0A\u7F18\u4E0E\u9876\u76D6\u76F8\u8FDE\u3002","Side | lower":"\u4E0E\u5E95\u5EA7\u76F8\u63A5\uFF0C\u9760\u8FD1\u540E\u7AEF\u7684\u4E00\u4FA7\u8BBE\u6709\u901A\u98CE\u533A\u3002",Fiducial:"\u77ED\u7EBF\u6807\u660E\u6837\u54C1\u533A\u57DF\u7684\u65B9\u4F4D\uFF0C\u4FBF\u4E8E\u89C2\u5BDF\u5149\u675F\u843D\u70B9\u3002","Slide | sample field":"\u4E2D\u592E\u5706\u7247\u8868\u793A\u88AB\u7167\u660E\u548C\u89C2\u5BDF\u7684\u6837\u54C1\u533A\u57DF\u3002"};function pl(i){let{n:e,p:t,i:n}=i.userData;return e==="Laser outlet"?t.x>.685?["\u51FA\u5149\u7AEF\u9762","\u7EA2\u8272\u5706\u9762\u6807\u8BB0\u5149\u675F\u79BB\u5F00\u6FC0\u5149\u5668\u7684\u4F4D\u7F6E\u3002"]:t.x>.67?["\u5B54\u53E3\u5185\u886C","\u6DF1\u8272\u5185\u886C\u56F4\u4F4F\u51FA\u5149\u7AEF\u9762\u3002"]:t.x>.64?["\u5B9A\u4F4D\u73AF","\u4F4D\u4E8E\u51FA\u5149\u53E3\u524D\u7F18\uFF0C\u6807\u51FA\u5957\u73AF\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002"]:t.x>.58?["\u51FA\u5149\u5957\u7B52","\u8FDE\u63A5\u7AEF\u677F\u4E0E\u524D\u65B9\u7684\u5C0F\u53E3\u5F84\u5957\u73AF\u3002"]:["\u8FDE\u63A5\u5EA7","\u76F4\u5F84\u6700\u5927\u7684\u5E95\u5708\u4E0E\u6FC0\u5149\u5668\u524D\u7AEF\u677F\u76F8\u63A5\u3002"]:e==="Marking"&&n===3?["\u5B54\u4F4D\u7F16\u53F7","\u4E0E\u76F8\u90BB\u6EE4\u5149\u5B54\u4E00\u4E00\u5BF9\u5E94\uFF0C\u8F6E\u76D8\u8F6C\u52A8\u65F6\u53EF\u4EE5\u7528\u5B83\u8FA8\u8BA4\u9009\u4E2D\u7684\u901A\u9053\u3002"]:[i.userData.label,Bg[e]||""]}var qs=["./thumbs/00.webp","./thumbs/01.webp","./thumbs/02.webp","./thumbs/03.webp","./thumbs/04.webp","./thumbs/05.webp","./thumbs/06.webp","./thumbs/07.webp","./thumbs/08.webp","./thumbs/09.webp","./thumbs/10.webp","./thumbs/11.webp"];var Pe=i=>document.querySelector(i),ml=i=>[...document.querySelectorAll(i)],wn=(i,e,t,n=19)=>'<button id="'+i+'" aria-label="'+t+'" title="'+t+'">'+yt(e,n)+"</button>",Al=["\u9ED8\u8BA4\u89C6\u89D2","\u6B63\u89C6\u56FE","\u53F3\u89C6\u56FE","\u4FEF\u89C6\u56FE","\u540E\u89C6\u56FE","\u5DE6\u89C6\u56FE"],E0=[null,[0,0],[90,0],[0,89.999],[180,0],[-90,0]],gl=(i,e)=>'<button data-mode="'+i+'">'+yt(i,17)+e+"</button>";function H0(){document.documentElement.lang="zh-CN",document.title="\u7EA2\u5916\u6210\u50CF\u4EEA \xB7 \u4EA4\u4E92\u62C6\u89E3",Pe("#app").innerHTML=`
  <header><div class="brand">${w0}<strong>\u7EA2\u5916\u6210\u50CF\u4EEA</strong><span>IR IMAGING SYSTEM</span></div>
    <nav><button id="tour">${yt("play",16)}\u81EA\u52A8\u5BFC\u89C8</button><i></i>${wn("help","help","\u64CD\u4F5C\u8BF4\u660E",21)}${wn("full","full","\u5168\u5C4F",20)}</nav>
  </header>
  <main>
    <section id="studio">
      <div id="ground"></div><canvas id="viewer" aria-label="\u53EF\u62D6\u52A8\u65CB\u8F6C\u3001\u7F29\u653E\u548C\u9010\u5C42\u62C6\u89E3\u7684\u7EA2\u5916\u6210\u50CF\u4EEA\u6A21\u578B"></canvas>
      <div id="busy"><span></span>\u6B63\u5728\u8F7D\u5165\u4E09\u7EF4\u6A21\u578B</div>
      <svg id="lines" xmlns="http://www.w3.org/2000/svg"></svg><div id="tags"></div>
      <div class="left-top">
        <div id="modes" class="surface">${gl("whole","\u6574\u673A")}${gl("explode","\u62C6\u89E3")}${gl("path","\u5149\u8DEF")}</div>
        <button id="back" class="surface" hidden></button>
      </div>
      <div class="right-top">
        <div id="viewList" class="surface"><button id="views"></button><div id="menu" hidden></div></div>
        <div class="surface">${wn("labels","tags","\u663E\u793A\u6216\u9690\u85CF\u6807\u6CE8")}</div>
      </div>
      <div id="rail" class="surface">${wn("spin","spin","\u81EA\u52A8\u65CB\u8F6C",21)}<i></i>${wn("plus","plus","\u653E\u5927")}${wn("minus","minus","\u7F29\u5C0F")}<i></i>${wn("reset","reset","\u6062\u590D\u9ED8\u8BA4\u89C6\u89D2")}</div>
      <svg id="axes" viewBox="-45 -45 90 90"></svg>
      <div id="bottom">
        <div id="slider" class="surface"><label for="amount">\u62C6\u89E3\u7A0B\u5EA6</label><input id="amount" aria-label="\u62C6\u89E3\u7A0B\u5EA6" type="range" min="0" max="100" step="1" value="100"><output id="percent" for="amount">100%</output></div>
        <div id="legend" class="surface" hidden><span>\u7167\u660E\u5149</span><span>\u56DE\u4F20\u5149</span><i></i><strong id="band"></strong><button id="freeze" title="\u6682\u505C\u5149\u8DEF" aria-label="\u6682\u505C\u5149\u8DEF">${yt("pause",16)}</button></div>
        <div id="solo" class="surface" hidden></div>
      </div>
      <div id="tip" hidden></div>
    </section>
    <aside><div id="panel"></div></aside>
  </main>
  <dialog id="guide"><div class="gtitle">\u64CD\u4F5C\u8BF4\u660E${wn("close","close","\u5173\u95ED")}</div><dl>
    <dt>\u9010\u5C42\u62C6\u89E3</dt><dd>\u70B9\u51FB\u4E09\u7EF4\u6A21\u578B\u3001\u7F16\u53F7\u6807\u6CE8\u6216\u76EE\u5F55\u4E2D\u7684\u7EC4\u4EF6\uFF0C\u8FDB\u5165\u5185\u90E8\u62C6\u89E3\u3002\u518D\u70B9\u5B50\u4EF6\uFF0C\u53EF\u89C2\u5BDF\u72EC\u7ACB\u7ED3\u6784\u5E76\u9605\u8BFB\u4ECB\u7ECD\u3002\u5355\u4F53\u96F6\u4EF6\u53EF\u653E\u5927\u67E5\u770B\u3002</dd>
    <dt>\u89C2\u5BDF\u4E0E\u7EC4\u88C5</dt><dd>\u62D6\u52A8\u65CB\u8F6C\u6A21\u578B\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u62D6\u52A8\u5E95\u90E8\u6ED1\u5757\u67E5\u770B\u88C5\u914D\u8FC7\u7A0B\u3002\u53F3\u4E0A\u89D2\u53EF\u5207\u6362\u89C6\u89D2\u6216\u9690\u85CF\u6807\u6CE8\u3002</dd>
    <dt>\u5FEB\u6377\u64CD\u4F5C</dt><dd>\u6570\u5B57\u952E 1\u20136 \u9009\u62E9\u5F53\u524D\u76EE\u5F55\u7684\u7EC4\u4EF6\uFF0C\u65B9\u5411\u952E\u5207\u6362\u7EC4\u4EF6\uFF0CR \u6062\u590D\u89C6\u89D2\uFF0CEsc \u9010\u7EA7\u8FD4\u56DE\u3002\u624B\u52A8\u64CD\u4F5C\u53EF\u968F\u65F6\u63A5\u7BA1\u81EA\u52A8\u5BFC\u89C8\u3002</dd>
  </dl><p>\u672C\u6A21\u578B\u53C2\u7167\u6240\u7ED9\u56FE\u7247\u5236\u4F5C\u3002\u5185\u90E8\u7ED3\u6784\u3001\u5149\u8DEF\u4E0E\u8272\u5F69\u7528\u4E8E\u8BB2\u89E3\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u9645\u5C3A\u5BF8\u3001\u6CE2\u957F\u6216\u533B\u7597\u8BBE\u5907\u7684\u7EF4\u4FEE\u6B65\u9AA4\u3002</p></dialog>`}function B0(i,e){let{id:t,key:n,mode:s,page:r}=i,o=t===-1,a=s==="path"&&o,l=Yt[t];Pe("#modes").hidden=!o,Pe("#back").hidden=o,Pe("#back").innerHTML=yt("back",17)+(n?"\u8FD4\u56DE"+l.label:"\u8FD4\u56DE\u603B\u89C8");let c=!!n&&!e.modules[t].items[n].multi;Pe("#slider").hidden=a||c,Pe("#solo").hidden=!c,Pe("#legend").hidden=!a,c&&(Pe("#solo").innerHTML=yt("whole",17)+l.items[n].label+" \xB7 \u5355\u4EF6\u89C6\u56FE"),Pe("#labels").parentElement.hidden=!!n,Pe("#labels").classList.toggle("on",i.labels),Pe("#labels").setAttribute("aria-pressed",i.labels);for(let f of ml("[data-mode]"))f.setAttribute("aria-pressed",f.dataset.mode===s);if(o){qs.length!==12&&qs.splice(0,qs.length,...e.thumbs());let f=r*6,d=Array.from({length:6},(h,p)=>f+p);Pe("#panel").innerHTML=`
     <div class="ptitle"><h1>\u90E8\u4EF6\u76EE\u5F55</h1><span>\u5171 12 \u4E2A\u7EC4\u4EF6</span></div>
     <div id="tabs"><button data-page="0" aria-pressed="${!r}">\u5149\u5B66\u7EC4\u4EF6</button><button data-page="1" aria-pressed="${!!r}">\u673A\u8EAB\u7ED3\u6784</button></div>
     <div id="parts">${d.map(h=>`<button class="module" data-id="${h}">
        <span class="index">${_n(h)}</span>
        <div class="photo"><img width="84" height="66" alt="" draggable="false" src="${qs[h]}"></div>
        <div class="partname"><b>${Yt[h].label}</b><small>${Yt[h].en}</small></div>
        ${yt("right",16)}
     </button>`).join("")}</div>
     <div id="hint">${yt("pick",20)}<span>\u70B9\u51FB\u6A21\u578B\u6216\u90E8\u4EF6\u540D\u79F0\uFF0C\u9010\u5C42\u62C6\u89E3\u3002</span></div>`}else{let f=$n(t),d=n?l.items[n].label:l.label,h=n?l.items[n].desc:l.desc;Pe("#panel").innerHTML=`
      <div class="crumb"><button id="home">${yt("lists",17)}\u90E8\u4EF6\u76EE\u5F55</button>${yt("right",14)}<button id="parent" ${n?"":"disabled"}>${l.label}</button>
      <div>${wn("prev","left","\u4E0A\u4E00\u4E2A\u7EC4\u4EF6",17)}${wn("next","right","\u4E0B\u4E00\u4E2A\u7EC4\u4EF6",17)}</div></div>
      <section class="detail">
        <div class="supertitle">${t===12?"EXT":_n(t)} \u2002/\u2002 ${l.en.toUpperCase()}</div>
        <h1>${d}</h1>
        <p>${h}</p>
        ${n?'<div id="readout" hidden></div>':""}
      </section>
      <div class="subhead"><b>\u5185\u90E8\u96F6\u4EF6</b><span>${f.length} \u7EC4</span></div>
      <div id="children">${f.map((p,A)=>`<button class="sub" data-key="${p}" aria-pressed="${p===n}"><span class="index">${_n(A)}</span>${l.items[p].label}${yt(p===n?"back":"right",16)}</button>`).join("")}</div>
      <div class="tail">${n?"\u70B9\u9009\u6A21\u578B\u67E5\u770B\u7EC6\u8282\uFF0C\u70B9\u51FB\u5DE6\u4E0A\u89D2\u8FD4\u56DE\u3002":"\u70B9\u51FB\u4EFB\u4E00\u96F6\u4EF6\uFF0C\u5355\u72EC\u67E5\u770B\u5176\u7ED3\u6784\u3002"}</div>`}Pe("#panel").scrollTop=0}function T0(i){let{id:e,key:t,page:n,mode:s}=i,r=[];if(e===-1){let o=s==="whole"?6:n*6;r=Array.from({length:6},(a,l)=>o+l),s==="path"&&r.push(12)}else t||(r=$n(e));return Pe("#tags").innerHTML=r.map((o,a)=>`<button class="marker" data-${e<0?"id":"key"}="${o}"><span>${o===12?"S":_n(e<0?o:a)}</span><b>${e<0?Yt[o].label:Yt[e].items[o].label}</b></button>`).join(""),r.map((o,a)=>({k:o,el:Pe("#tags").children[a]}))}var M0=(i,e,t)=>Math.max(i,Math.min(e,t));function C0(i,e,{coords:t,axes:n,shadow:s,state:r},o,a){let l=o<660,c=i.mode==="path"&&i.id===-1,f=i.labels&&!i.key&&i.blend>.68&&(i.id!==-1||i.mode!=="explode"||i.amount>.48)&&(!l||i.zoom<1.8);if(Pe("#tags").hidden=!f,Pe("#lines").style.display=f?"":"none",f){let p=[];for(let g of e){let u=t.get(g.k),E=!u||u[0]<-1||u[0]>o||u[1]<0||u[1]>a;g.el.hidden=E,!E&&(g.x=u[0],g.y=u[1],g.el.classList.toggle("lit",i.hover===g.k),p.push(g))}p.sort((g,u)=>g.x-u.x);let A=i.id===3&&p.length===7?3:Math.ceil(p.length/2),P="";for(let g=0;g<2;g++){let u=(g?p.slice(A):p.slice(0,A)).sort((b,H)=>b.y-H.y),E=M0(l?36:48,a*(l?.123:.117),100),B=l?66:95,y=a-(l?73:127),D=B-E;u.forEach((b,H)=>{let v=b.y-a/2,M=a/2+v*1.25+(H-(u.length-1)/2)*E*.48;i.id<0&&i.page===0&&g&&b.k===4&&(M+=E*.71),i.id<0&&i.page===0&&!g&&b.k===2&&(M-=E*.32),i.id===3&&b.k==="rings"&&(M-=E*.36),b.ty=M0(Math.max(D+E,B),M,y-(u.length-H-1)*E),D=b.ty}),u.forEach((b,H)=>{let v=b.el.offsetWidth,M=l?12:Math.min(37,o*.034),S=b.ty,L=g?o-M-v:M;g&&S>a-(l?160:279)&&(L-=l?39:53);let V=g?L:L+v,G=S,R=b.x,q=b.y,z=V+(R-V)*.46,O=i.hover===b.k,te="M"+V+" "+G+" H"+z+" L"+R+" "+q;P+='<path d="'+te+'" stroke="white" stroke-width="2.9" opacity=".78" fill="none"/><path d="'+te+'" fill="none" stroke="'+(O?"#155aff":"#5875a5")+'" stroke-width="'+(O?2:1.15)+'"/><circle cx="'+R+'" cy="'+q+'" r="'+(O?6:4.1)+'" fill="#2466ff" stroke="white" stroke-width="1.7"/>',b.el.style.transform="translate3d("+Math.round(L)+"px,"+Math.round(S)+"px,0) translateY(-50%)"})}Pe("#lines").innerHTML=P}Pe("#axes").innerHTML=n.map(([p,A],P)=>{let g=["#e1625e","#299e87","#2863ee"][P];return`<path d="M0 0L${p*23} ${A*23}" stroke="${g}" stroke-width="1.6"/><circle cx="${p*23}" cy="${A*23}" r="2.3" fill="${g}"/><text x="${p*35}" y="${A*35+3.5}" text-anchor="middle" fill="${g}">${"XYZ"[P]}</text>`}).join("")+'<circle r="3.1" fill="#687795"/>';let d=Pe("#ground");d.style.top=Math.min(s.y-10,a-36)+"px",d.style.width=Math.min(s.w*.83,o*.84)+"px",d.style.opacity=i.mode==="whole"&&i.id<0||i.id>=0&&i.amount<.1?".29":".14",c&&(Pe("#band").textContent=r.moving?"\u5207\u6362\u4E2D":"\u5B54\u4F4D "+_n(r.index));let h=Math.round(i.amount*100);Pe("#amount").value=h,Pe("#amount").style.setProperty("--pc",h+"%"),Pe("#percent").textContent=h+"%"}async function S0(){H0();let i=Pe("#viewer"),e=Pe("#studio"),t=await D0(i);t.warm().catch(()=>{});let n={mode:"explode",id:-1,key:null,page:0,amount:1,labels:!0,zoom:1,angle:dl(-1,"explode"),hover:null,picked:null,blend:1,t:0},s,r,o=null,a=null,l=null,c,f=!0,d=0,h=!1,p=!1,A=0,P={mode:"explode",page:0,amount:1},g=1,u=()=>{f=!0},E=()=>dl(n.id,n.mode,n.key),B=(U,ee,se)=>U+(((ee-U)%360+540)%360-180)*se,y=U=>{A=U,Pe("#views").innerHTML=yt("whole",17)+"<span>"+(U<0?"\u81EA\u7531\u89C6\u89D2":Al[U])+"</span>"+yt("down",14),Pe("#menu").innerHTML=Al.map((ee,se)=>'<button data-view="'+se+'">'+ee+(U===se?yt("check",15):"")+"</button>").join(""),Pe("#menu").hidden=!0};function D(){let U=e.getBoundingClientRect();s=Math.max(1,U.width),r=Math.max(1,U.height),t.resize(s,r),u()}function b(U){if(U!==n.hover){n.hover=U;for(let ee of ml("#panel [data-id],#panel [data-key]"))ee.classList.toggle("hover",n.id===-1?Number(ee.dataset.id)===U:ee.dataset.key===U);u()}}function H(){b(null),Pe("#tip").hidden=!0,i.style.cursor=""}function v(){H(),n.picked=null,B0(n,t),c=T0(n),Pe("#spin").classList.toggle("on",h),Pe("#freeze").innerHTML=yt(p?"play":"pause",16),Pe("#freeze").setAttribute("aria-label",Pe("#freeze").title=p?"\u64AD\u653E\u5149\u8DEF":"\u6682\u505C\u5149\u8DEF"),u()}function M(){o&&(n.amount=o.to,n.blend=1,n.from=null,o=null,u()),a=null}function S(U,ee=860,se=!1){matchMedia("(prefers-reduced-motion: reduce)").matches&&(ee=1),o={start:performance.now(),duration:ee,a:n.amount,to:U},n.from=se?t.initialFrame(n.id,n.key):null,n.blend=0,u()}function L(U,ee=null){U<0||U>12||(n.id===-1&&(P={mode:n.mode,page:n.page,amount:n.amount}),ee&&!n.key&&(g=n.amount),ee||(g=1),M(),h=!1,n.id=U,n.key=ee,n.angle=E(),n.zoom=1,n.amount=0,y(0),v(),S(1,920,!0))}function V(U=P.mode,ee=P.page,se=P.amount){M(),n.id=-1,n.key=null,h=!1,n.mode=U,n.amount=se,n.page=ee,n.zoom=1,n.angle=E(),y(0),v()}function G(){if(n.key){let U=g;M(),n.key=null,n.amount=U,n.angle=E(),n.zoom=1,h=!1,y(0),v()}else n.id>=0&&V()}function R(U){let ee=n.mode,se=ee==="path"||n.id>=0?1:n.amount,Te=U==="whole"?0:1;V(U,U==="whole"?1:0,se),U!=="path"&&Te!==se?S(Te,1120):(n.amount=Te,n.t=0,p=!1,v())}function q(U){if(n.mode==="path"&&U===1){V("explode",1,1);return}if(n.mode==="whole"&&U===0){R("explode");return}n.page=U,v()}function z(U){if(o=null,n.from=null,n.blend=1,n.amount=Is(U),n.id===-1){let ee=n.amount===0?"whole":"explode";ee!==n.mode&&(n.mode=ee,n.page=ee==="whole"?1:0,v())}u()}function O(U){h=!1,Pe("#spin").classList.remove("on"),y(U),a={from:n.angle.slice(),to:E0[U]||E(),start:performance.now(),zoom:n.zoom},u()}function te(U,ee){a=null,n.angle=[(n.angle[0]+U)%360,Math.max(-89.99,Math.min(89.99,n.angle[1]+ee))],A!==-1&&y(-1),u()}function Y(U){a=null,n.zoom=Math.max(.46,Math.min(3.1,n.zoom*U)),u()}function J(U){if(n.id===12){L(0);return}let ee=n.id===-1?n.page*6:n.id;L((ee+(n.id===-1&&U===1?0:U)+12)%12)}function ne(){let U=[[0,()=>R("whole")],[3.4,()=>R("explode")],[7.7,()=>R("path")],...[0,1,2,3,4,5].map((ee,se)=>[15+6.8*se,()=>L(ee)]),[56,()=>{V("explode",1,1)}],[60,()=>{R("whole")}],[63,()=>{R("explode"),me()}]];l={start:performance.now(),steps:U},Pe("#tour").innerHTML=yt("pause",16)+"\u505C\u6B62\u5BFC\u89C8",u()}function me(){l&&(l=null,Pe("#tour").innerHTML=yt("play",16)+"\u81EA\u52A8\u5BFC\u89C8")}function xe(U){if(!U){n.picked=null,Pe("#readout")&&(Pe("#readout").hidden=!0),u();return}let{i:ee,key:se,label:Te,index:Je}=U.userData;if(n.id<0)L(ee);else if(!n.key)L(ee,se);else{n.picked=n.picked===U?null:U;let Re=Pe("#readout");if(Re.hidden=!n.picked,n.picked){let Qe=t.modules[ee].items[se].bits.filter($e=>$e.userData.label===Te),[Ge,Oe]=pl(U),Xe=document.createElement("b");if(Xe.textContent=Ge+(Qe.length>1&&Ge===Te?" \xB7 "+_n(Qe.indexOf(U)):""),Re.replaceChildren(Xe),Oe){let $e=document.createElement("div");$e.textContent=Oe,Re.append($e)}Pe("#panel").scrollTop>24&&(Pe("#panel").scrollTop=0)}u()}}document.addEventListener("click",async U=>{let ee=U.target.closest("button"),se=ee?.dataset;if(U.target.closest("#viewList")||(Pe("#menu").hidden=!0),!!ee){if(ee.id!=="tour"&&me(),se.id!==void 0){L(Number(se.id));return}if(se.key!==void 0){se.key===n.key?G():L(n.id,se.key);return}if(se.mode){R(se.mode);return}if(se.page!==void 0){q(+se.page);return}if(se.view!==void 0){O(+se.view);return}switch(ee.id){case"tour":l?me():ne();break;case"help":Pe("#guide").showModal();break;case"close":Pe("#guide").close();break;case"full":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("wide")}break;case"prev":J(-1);break;case"next":J(1);break;case"home":V();break;case"parent":case"back":G();break;case"views":Pe("#menu").hidden=!Pe("#menu").hidden;break;case"labels":n.labels=!n.labels,Pe("#labels").classList.toggle("on",n.labels),Pe("#labels").setAttribute("aria-pressed",n.labels),u();break;case"spin":h=!h,Pe("#spin").classList.toggle("on",h),u();break;case"plus":Y(1.17);break;case"minus":Y(1/1.17);break;case"reset":O(0);break;case"freeze":p=!p,v();break}}}),document.addEventListener("fullscreenchange",()=>{let U=!!document.fullscreenElement;Pe("#full").innerHTML=yt(U?"exit":"full",20),Pe("#full").setAttribute("aria-label",Pe("#full").title=U?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F")}),document.addEventListener("pointerover",U=>{let ee=U.target.closest("button[data-id],button[data-key]");ee&&!n.key&&b(ee.dataset.key??Number(ee.dataset.id))}),document.addEventListener("pointerout",U=>{let ee=U.target.closest("button[data-id],button[data-key]");ee&&!ee.contains(U.relatedTarget)&&H()}),Pe("#amount").addEventListener("input",U=>{me(),z(Number(U.target.value)/100)}),Pe("#guide").addEventListener("click",U=>{let ee=Pe("#guide").getBoundingClientRect();(U.clientX<ee.left||U.clientX>ee.right||U.clientY<ee.top||U.clientY>ee.bottom)&&Pe("#guide").close()}),document.addEventListener("keydown",U=>{if(!(Pe("#guide").open||U.altKey||U.metaKey||U.ctrlKey)){if(me(),U.key==="Escape"){Pe("#menu").hidden?n.picked?xe(null):G():Pe("#menu").hidden=!0;return}if(U.key.toLowerCase()==="r"&&O(0),U.target.tagName!=="INPUT"){if(/^[1-7]$/.test(U.key)){let ee=Number(U.key)-1;n.id===-1&&ee<6?L(n.page*6+ee):n.id>=0&&$n(n.id)[ee]&&L(n.id,$n(n.id)[ee])}U.key==="ArrowRight"&&J(1),U.key==="ArrowLeft"&&J(-1),(U.key==="+"||U.key==="=")&&Y(1.16),U.key==="-"&&Y(1/1.16)}}});let Ne=new Map,Ie=U=>{let ee=i.getBoundingClientRect();return[U.clientX-ee.left,U.clientY-ee.top]},Ve=()=>{let[U,ee]=[...Ne.values()];return Math.hypot(U.x-ee.x,U.y-ee.y)},j=!1;i.addEventListener("pointerdown",U=>{U.button===0&&(me(),H(),Pe("#menu").hidden=!0,h=!1,Pe("#spin").classList.remove("on"),Ne.size?j=!0:j=!1,Ne.set(U.pointerId,{x:U.clientX,y:U.clientY}),i.setPointerCapture(U.pointerId),i.style.cursor="grabbing")}),i.addEventListener("pointermove",U=>{let ee=Ne.get(U.pointerId);if(ee){let Ge=U.clientX-ee.x,Oe=U.clientY-ee.y,Xe=Ne.size===2?Ve():0;if(!j&&Math.hypot(Ge,Oe)<4)return;j=!0,ee.x=U.clientX,ee.y=U.clientY,Xe>2?Y(Ve()/Xe):Ne.size===1&&te(-Ge*.38,Oe*.31);return}if(U.pointerType!=="mouse"||l||n.blend<.82)return;let[se,Te]=Ie(U),Je=t.hit(se,Te);if(!Je){H();return}let Re=Je.userData;b(n.id===-1?Re.i:n.key?Je:Re.key),i.style.cursor="pointer";let Qe=Pe("#tip");Qe.textContent=n.id===-1?Yt[Re.i].label:n.key?pl(Je)[0]:Yt[Re.i].items[Re.key].label,Qe.hidden=!1,Qe.style.left=Math.min(s-Qe.offsetWidth-7,se+15)+"px",Qe.style.top=Math.max(8,Te-37)+"px"}),i.addEventListener("pointerup",U=>{Ne.has(U.pointerId)&&(Ne.delete(U.pointerId),i.style.cursor="",j||xe(t.hit(...Ie(U))))}),i.addEventListener("pointercancel",U=>{Ne.delete(U.pointerId),j=!0,H()}),i.addEventListener("pointerleave",H),i.addEventListener("wheel",U=>{U.preventDefault(),me(),H(),Y(Math.exp(Math.max(-.28,Math.min(.28,-U.deltaY*.0014))))},{passive:!1});function $(U){let ee=Math.min(.12,Math.max(0,(U-d)/1e3));if(d=U,l&&l.steps.length&&U>=l.start+l.steps[0][0]*1e3&&l.steps.shift()[1](),o){let se=Is((U-o.start)/o.duration);n.amount=Yi(o.a,o.to,jt(se)),n.blend=jt(se),se>=1&&(o=null,n.from=null),u()}if(a){let se=Is((U-a.start)/520);n.angle=[B(a.from[0],a.to[0],jt(se)),Yi(a.from[1],a.to[1],jt(se))],n.zoom=Yi(a.zoom,1,jt(se)),se>=1&&(a=null),u()}if(h&&te(ee*13,0),n.mode==="path"&&n.id===-1&&!p&&(n.t+=ee,u()),f){let se=t.draw(n);C0(n,c,se,s,r),f=!1}requestAnimationFrame($)}y(0),v(),D(),new ResizeObserver(D).observe(e),$(performance.now()),Pe("#busy").hidden=!0,document.body.dataset.ready=1}S0().catch(i=>{document.body.dataset.failure=1,console.error(i);let e=document.querySelector("#busy");e&&(e.textContent="\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248 Chrome \u6216 Edge \u6D4F\u89C8\u5668\u6253\u5F00\u3002")});

